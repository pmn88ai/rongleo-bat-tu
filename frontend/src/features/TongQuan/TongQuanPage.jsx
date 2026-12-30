import { useState } from 'react';
import { Link } from 'react-router-dom';
import { tinhTongQuan, baiChu } from './tongQuan';
import './TongQuan.css';

const The = ({ tua, children }) => (
  <section className="glass-card tq-the">
    <h3>{tua}</h3>
    {children}
  </section>
);

export default function TongQuanPage({ data }) {
  const [daChep, setDaChep] = useState(false);
  const q = tinhTongQuan(data);
  if (!q) return <div className="glass-card tq-the">Chưa đủ dữ liệu để giảng lá số này.</div>;

  const chep = async () => {
    try {
      await navigator.clipboard.writeText(baiChu(q));
      setDaChep(true);
    } catch {
      setDaChep(false);
    }
  };

  return (
    <div className="tab-pane fade-in tq">
      <section className="glass-card tq-the tq-dau">
        <p className="tq-nho">Giảng lá số bằng tiếng thường</p>
        <h2>{q.ten || 'Lá số của bạn'}</h2>
        <p className="tq-nho">Sinh {q.sinh} · {q.tuoi} tuổi ta</p>
        <p className="tq-tom">{q.tomTat}</p>
        <div className="tq-nut">
          <button type="button" className="premium-button small" onClick={chep}>
            {daChep ? 'Đã chép, dán vào Zalo được' : 'Chép cả bài'}
          </button>
          <Link to="/laso" className="tq-link">Xem lá số gốc</Link>
        </div>
      </section>

      <The tua="Hậu vận (tuổi về sau)">
        {q.hauVan.map((x) => <p key={x}>{x}</p>)}
      </The>

      <The tua="Ba năm trước mắt">
        {q.namToi.map((n) => (
          <p key={n.nam}>
            <b>{n.nam} ({n.canChi}): <span style={{ color: n.mau }}>{n.ten}.</span></b> {n.y}
            {n.xung ? ' Năm này dễ có xáo trộn, đi đứng và giấy tờ cẩn thận.' : ''}
          </p>
        ))}
      </The>

      {q.muc.map((m) => (
        <The key={m.tua} tua={m.tua}>
          {m.doan.map((x) => <p key={x}>{x}</p>)}
        </The>
      ))}

      <The tua="Cả đời, từng chặng 10 năm">
        {q.chang.filter((c) => c.tuTuoi <= 87).map((c) => (
          <div key={c.tu} className={`tq-chang${c.dang ? ' tq-dang' : ''}`} style={{ borderLeftColor: c.mau }}>
            <p>
              <b>{c.tu}–{c.den}</b> · {c.tuTuoi}–{c.denTuoi} tuổi · <b style={{ color: c.mau }}>{c.ten}</b>
              {c.dang ? ' · ĐANG ĐI' : ''}
            </p>
            <p>{c.y} Chuyện chính: {c.chuyen}. {c.xung}</p>
          </div>
        ))}
      </The>

      <The tua="Nên và tránh">
        {q.nenLam.map((x) => <p key={x}>{x}</p>)}
      </The>

      <p className="tq-nho tq-cuoi">
        Bài giảng tính từ lá số theo cách xem truyền thống, rút gọn cho dễ hiểu. Chỉ để tham khảo, đời mình do cách mình sống quyết.
      </p>
    </div>
  );
}
