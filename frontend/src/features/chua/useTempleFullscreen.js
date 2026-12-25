import { useCallback, useEffect, useRef, useState } from 'react';

const FULLSCREEN_BODY_CLASS = 'temple-fullscreen-active';

/**
 * Đưa khung cảnh chùa lên toàn màn hình bằng Fullscreen API.
 * Nếu trình duyệt không hỗ trợ (hoặc chặn), tự chuyển sang chế độ "rạp"
 * bằng CSS: ẩn mọi phần giao diện, khung cảnh phủ kín viewport.
 */
const useTempleFullscreen = () => {
    const sceneRef = useRef(null);
    const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
    const [isFallback, setIsFallback] = useState(false);

    const active = isNativeFullscreen || isFallback;

    useEffect(() => {
        const syncFullscreenState = () => {
            const doc = document;
            const element = doc.fullscreenElement || doc.webkitFullscreenElement || doc.msFullscreenElement || null;
            setIsNativeFullscreen(Boolean(element) && element === sceneRef.current);
            if (element) setIsFallback(false);
        };

        document.addEventListener('fullscreenchange', syncFullscreenState);
        document.addEventListener('webkitfullscreenchange', syncFullscreenState);
        document.addEventListener('MSFullscreenChange', syncFullscreenState);

        return () => {
            document.removeEventListener('fullscreenchange', syncFullscreenState);
            document.removeEventListener('webkitfullscreenchange', syncFullscreenState);
            document.removeEventListener('MSFullscreenChange', syncFullscreenState);
        };
    }, []);

    useEffect(() => {
        document.body.classList.toggle(FULLSCREEN_BODY_CLASS, active);
        return () => document.body.classList.remove(FULLSCREEN_BODY_CLASS);
    }, [active]);

    useEffect(() => {
        if (!isFallback) return undefined;

        // Ve dau trang: che do "rap" dung position:fixed nam trong khung
        // cuon cua app — neu trang dang cuon do thi scene co the bi lech
        // theo vi tri cuon tren mot so trinh duyet dien thoai.
        window.scrollTo(0, 0);

        const onKeyDown = (event) => {
            if (event.key === 'Escape') setIsFallback(false);
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isFallback]);

    // Toàn màn hình: vuốt (hoặc kéo chuột, phím mũi tên) để nhìn sang trái, phải.
    // Nền (ảnh rộng nếu gian có, không thì video 16:9) rộng hơn khung nhìn ít nhất 25% rồi trượt ngang.
    useEffect(() => {
        const scene = sceneRef.current;
        if (!active || !scene) return undefined;

        let viTri = 0.5; // 0 = sát trái, 1 = sát phải
        let keo = null;
        const lop = () => {
            const anh = scene.querySelectorAll('img.temple-wide');
            return Array.from(anh.length ? anh : scene.querySelectorAll('video'));
        };
        // Ảnh chưa tải xong thì tạm tính theo cỡ ảnh chánh điện 4096x1152.
        const tiLe = (el) => (el.tagName === 'IMG' ? el.naturalWidth / el.naturalHeight || 4096 / 1152 : 16 / 9);

        const ve = () => {
            const vw = scene.clientWidth || window.innerWidth;
            const vh = scene.clientHeight || window.innerHeight;
            lop().forEach((v) => {
                const rong = Math.max(vw * 1.25, vh * tiLe(v));
                const cao = rong / tiLe(v);
                Object.assign(v.style, {
                    width: `${rong}px`,
                    height: `${cao}px`,
                    maxWidth: 'none',
                    left: `${-(rong - vw) * viTri}px`,
                    top: `${-(cao - vh) / 2}px`,
                    right: 'auto',
                    bottom: 'auto',
                });
            });
        };
        const dat = (x) => {
            viTri = Math.min(1, Math.max(0, x));
            ve();
        };
        const xuong = (e) => {
            if (e.target.closest('button')) return;
            keo = { x: e.clientX, dau: viTri };
            scene.setPointerCapture?.(e.pointerId);
        };
        const di = (e) => {
            if (!keo) return;
            const vw = scene.clientWidth || window.innerWidth;
            const du = (lop()[0]?.offsetWidth || vw * 1.25) - vw;
            if (du > 0) dat(keo.dau - (e.clientX - keo.x) / du);
        };
        const len = () => { keo = null; };
        const phim = (e) => {
            if (e.key === 'ArrowLeft') dat(viTri - 0.08);
            if (e.key === 'ArrowRight') dat(viTri + 0.08);
        };

        const cu = { pointerEvents: scene.style.pointerEvents, touchAction: scene.style.touchAction, cursor: scene.style.cursor };
        Object.assign(scene.style, { pointerEvents: 'auto', touchAction: 'none', cursor: 'grab' });
        scene.addEventListener('pointerdown', xuong);
        scene.addEventListener('pointermove', di);
        scene.addEventListener('pointerup', len);
        scene.addEventListener('pointercancel', len);
        window.addEventListener('keydown', phim);
        window.addEventListener('resize', ve);
        // Video của gian chùa có thể gắn sau, vẽ lại khi có thay đổi.
        const theoDoi = new MutationObserver(ve);
        theoDoi.observe(scene, { childList: true, subtree: true });
        const henVe = setTimeout(ve, 250);
        ve();

        return () => {
            clearTimeout(henVe);
            theoDoi.disconnect();
            scene.removeEventListener('pointerdown', xuong);
            scene.removeEventListener('pointermove', di);
            scene.removeEventListener('pointerup', len);
            scene.removeEventListener('pointercancel', len);
            window.removeEventListener('keydown', phim);
            window.removeEventListener('resize', ve);
            Object.assign(scene.style, cu);
            lop().forEach((v) => {
                ['width', 'height', 'maxWidth', 'left', 'top', 'right', 'bottom'].forEach((k) => { v.style[k] = ''; });
            });
        };
    }, [active, isFallback]);

    const enter = useCallback(() => {
        const element = sceneRef.current;
        if (!element) return;

        const request = element.requestFullscreen
            || element.webkitRequestFullscreen
            || element.msRequestFullscreen;

        if (!request) {
            setIsFallback(true);
            return;
        }

        try {
            const result = request.call(element);
            if (result && typeof result.catch === 'function') {
                result.catch(() => setIsFallback(true));
            }
        } catch (error) {
            setIsFallback(true);
        }
    }, []);

    const exit = useCallback(() => {
        setIsFallback(false);

        const doc = document;
        const fullscreenElement = doc.fullscreenElement || doc.webkitFullscreenElement || doc.msFullscreenElement;
        if (!fullscreenElement) return;

        const exitFullscreen = doc.exitFullscreen || doc.webkitExitFullscreen || doc.msExitFullscreen;
        if (!exitFullscreen) return;

        try {
            const result = exitFullscreen.call(doc);
            if (result && typeof result.catch === 'function') {
                result.catch(() => { /* already leaving */ });
            }
        } catch (error) {
            /* already leaving */
        }
    }, []);

    return { sceneRef, active, isNativeFullscreen, isFallback, enter, exit };
};

export default useTempleFullscreen;
