// Giảng lá số bằng tiếng thường. Hàm thuần: nhận dữ liệu /api/analyze, trả các đoạn chữ.

const HANH_CAN = { Giáp: 'Mộc', Ất: 'Mộc', Bính: 'Hỏa', Đinh: 'Hỏa', Mậu: 'Thổ', Kỷ: 'Thổ', Canh: 'Kim', Tân: 'Kim', Nhâm: 'Thủy', Quý: 'Thủy' };
const HANH_CHI = { Tý: 'Thủy', Sửu: 'Thổ', Dần: 'Mộc', Mão: 'Mộc', Thìn: 'Thổ', Tỵ: 'Hỏa', Ngọ: 'Hỏa', Mùi: 'Thổ', Thân: 'Kim', Dậu: 'Kim', Tuất: 'Thổ', Hợi: 'Thủy' };
const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
const SINH = ['Mộc', 'Hỏa', 'Thổ', 'Kim', 'Thủy']; // hành đứng trước sinh hành đứng sau

const XUNG = [['Tý', 'Ngọ'], ['Sửu', 'Mùi'], ['Dần', 'Thân'], ['Mão', 'Dậu'], ['Thìn', 'Tuất'], ['Tỵ', 'Hợi']];
const laXung = (a, b) => XUNG.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

const CON_NGUOI = {
  Giáp: ['cây cổ thụ', 'thẳng tính, có chí, thích đứng ra gánh vác', 'cứng đầu, khó chịu cúi mình'],
  Ất: ['cây dây leo', 'mềm mỏng, khéo xoay xở, chịu đựng giỏi', 'hay nương theo người khác, ngại đối đầu'],
  Bính: ['mặt trời', 'nhiệt tình, rộng rãi, nói là làm', 'nóng vội, thích được chú ý'],
  Đinh: ['ngọn đèn', 'ấm áp, tinh tế, để ý từng chút, sống tình cảm', 'hay nghĩ nhiều, buồn để trong lòng'],
  Mậu: ['quả núi', 'chắc chắn, giữ lời, người ta dựa được', 'chậm đổi ý, ít nói chuyện lòng'],
  Kỷ: ['đất vườn', 'chu đáo, biết lo, khéo vun vén', 'hay ôm việc, lo xa quá'],
  Canh: ['thanh sắt', 'quyết đoán, trọng nghĩa khí, dám làm', 'nói thẳng dễ mích lòng'],
  Tân: ['món trang sức', 'kỹ tính, trọng thể diện, thích cái đẹp', 'dễ tự ái'],
  Nhâm: ['sông lớn', 'nhanh trí, rộng giao thiệp, ham đi', 'khó ngồi yên, dễ ôm nhiều thứ'],
  Quý: ['cơn mưa nhỏ', 'kín đáo, sâu sắc, nhẫn nại', 'đa nghi, hay giữ trong bụng'],
};

const VIEC = {
  Mộc: 'dạy học, sách vở, cây cối, gỗ, may mặc, chăm sóc người',
  Hỏa: 'ăn uống, điện, truyền thông, làm đẹp, việc cần ăn nói',
  Thổ: 'nhà đất, xây dựng, nông nghiệp, kho bãi, môi giới',
  Kim: 'cơ khí, kim loại, tài chính, việc cần kỷ luật',
  Thủy: 'buôn bán đi lại, vận tải, du lịch, việc liên quan sông nước',
};
const MAU = { Mộc: 'xanh lá', Hỏa: 'đỏ, hồng, cam', Thổ: 'vàng, nâu đất', Kim: 'trắng, xám bạc', Thủy: 'đen, xanh nước biển' };
const HUONG = { Mộc: 'Đông', Hỏa: 'Nam', Thổ: 'giữa nhà, Tây Nam', Kim: 'Tây', Thủy: 'Bắc' };
const CO_THE = {
  Mộc: 'gan, mật, gân cốt, mắt',
  Hỏa: 'tim, huyết áp, giấc ngủ',
  Thổ: 'dạ dày, tiêu hóa, đường huyết',
  Kim: 'phổi, họng, mũi, da',
  Thủy: 'thận, đường tiểu, tai, xương khớp',
};

const CHU_DE = {
  'Tỷ': 'bạn bè, anh em chen vào nhiều, làm chung dễ, tiền cũng dễ chia năm xẻ bảy',
  'Kiếp': 'phải cạnh tranh, tiền ra vào mạnh, cẩn thận cho vay và hùn hạp',
  'Thực': 'làm ra được bằng tay nghề, ăn uống vui vẻ, đầu óc thoải mái',
  'Thương': 'nhiều ý mới, muốn làm theo ý mình, dễ va chạm cấp trên và thị phi',
  'Tài+': 'cơ hội kiếm tiền ngoài lương, buôn bán, tiền vào cũng nhanh ra cũng nhanh',
  'Tài-': 'kiếm tiền đều bằng công sức, lo nhà cửa, gia đình',
  'Sát': 'áp lực lớn, việc khó tới dồn, gan thì lên, ẩu thì vấp',
  'Quan': 'trách nhiệm, chức phận, giấy tờ, phép tắc; được giao việc và cũng bị soi',
  'Kiêu': 'học thêm, đổi hướng, hay suy nghĩ một mình',
  'Ấn': 'có người lớn đỡ đầu, học hành, nhà cửa yên, tiếng tăm tốt',
};

const CHU_DE_TRE = {
  'Tỷ': 'bạn bè, anh em là chính', 'Kiếp': 'hiếu thắng, ganh đua với bạn', 'Thực': 'vui chơi, khéo tay', 'Thương': 'lanh lợi, bướng, thích làm theo ý mình',
  'Tài+': 'nhà cửa nhiều việc, sớm biết đến đồng tiền', 'Tài-': 'sớm phụ việc nhà, biết lo', 'Sát': 'bị ép, bị rèn nhiều', 'Quan': 'vào khuôn phép, học hành thi cử',
  'Kiêu': 'học thêm, hay nghĩ một mình', 'Ấn': 'được người lớn che chở, thuận học hành',
};

const CHU_DE_GIA = {
  'Tỷ': 'vui với bạn già, anh em; tiền cho mượn khó đòi', 'Kiếp': 'người quanh hỏi mượn, rủ góp vốn; nên từ chối khéo', 'Thực': 'ăn ngon ngủ yên, làm vườn, vui với cháu',
  'Thương': 'trong lòng hay không vừa ý, bớt nói thẳng thì nhà êm', 'Tài+': 'còn việc ra tiền, nhưng chỉ làm nhỏ', 'Tài-': 'lo nhà cửa, con cháu, của để lại',
  'Sát': 'sức khỏe cần để mắt, đi đứng cẩn thận', 'Quan': 'được con cháu, chòm xóm nể trọng; lo giấy tờ cho rõ', 'Kiêu': 'thích yên tĩnh, đọc sách, đi chùa; đừng thu mình quá',
  'Ấn': 'được chăm sóc, lòng an',
};

const MUC = {
  thuan: { ten: 'Thuận', mau: '#4ade80', y: 'Thời dễ thở, làm gì cũng có đà. Nên tranh thủ.' },
  kha: { ten: 'Khá', mau: '#a3e635', y: 'Được nhiều hơn mất, chịu khó là có.' },
  lenxuong: { ten: 'Lên xuống', mau: '#fbbf24', y: 'Có được có mất. Làm chắc, đừng ham lớn.' },
  vat: { ten: 'Phải giữ', mau: '#fb923c', y: 'Tốn sức, dễ hao. Giữ sức, giữ tiền, việc lớn thì bàn với người nhà.' },
};

export function tinhTongQuan(data, namNay = new Date().getFullYear()) {
  const tt = data?.thong_tin_co_ban;
  const diem = data?.diem_so?.ngu_hanh_vn;
  if (!tt?.bat_tu || !diem) return null;
  const { nam, thang, ngay, gio } = tt.bat_tu;
  const nhat = ngay[0];
  const hanhMinh = HANH_CAN[nhat];
  const i = SINH.indexOf(hanhMinh);
  const hanh = (k) => SINH[(i + k + 5) % 5];
  const nuoiMinh = hanh(-1);
  const taoRa = hanh(1);
  const tien = hanh(2);
  const apLuc = hanh(3);

  const tong = Object.values(diem).reduce((a, b) => a + b, 0) || 1;
  const tyLe = (diem[hanhMinh] + diem[nuoiMinh]) / tong;
  const suc = tyLe < 0.45 ? 'yeu' : tyLe > 0.55 ? 'manh' : 'vua';
  const tot = suc === 'manh' ? [taoRa, tien, apLuc] : [nuoiMinh, hanhMinh];
  const xep = Object.entries(diem).sort((a, b) => b[1] - a[1]);
  const [nhieu, it] = [xep[0][0], xep[xep.length - 1][0]];

  const tuoi = namNay - tt.nam_sinh + 1;
  const goi = tuoi >= 55 ? 'bác' : tt.gioi_tinh === 'Nữ' ? 'chị' : 'anh';
  const Goi = goi[0].toUpperCase() + goi.slice(1);
  const [hinh, hay, do_] = CON_NGUOI[nhat];

  const sucChu = {
    yeu: `Sức riêng của ${goi} mỏng hơn những thứ phải gánh. Hợp đi cùng người tin được, làm vừa sức; một mình ôm hết thì mau mệt.`,
    vua: `Sức mình và việc phải gánh khá cân. ${Goi} tự đứng được, biết nhờ đúng lúc thì đi xa.`,
    manh: `${Goi} dư sức, ngồi yên là bứt rứt. Càng có việc để làm, có người để lo thì càng khá.`,
  }[suc];

  const tienNhieu = diem[tien] / tong;
  const tienBac = tienNhieu > 0.3
    ? (suc === 'yeu'
      ? `Quanh ${goi} nhiều mối tiền, nhưng ôm hết thì đuối. Tiền kiếm được mà giữ mới khó. Đừng hùn hạp lớn, đừng đứng tên bảo lãnh, cho vay thì coi như có thể mất.`
      : `Đường tiền rộng, ${goi} đủ sức nắm. Dám làm thì có, chỉ cần ghi sổ rõ ràng.`)
    : tienNhieu < 0.12
      ? `Tiền không tự tới, phải đi bằng tay nghề và uy tín. Để dành đều đặn hơn là chờ trúng đậm.`
      : `Tiền bạc ở mức đủ dùng và khá lên theo công sức. Không nên đánh lớn một cửa.`;

  const chiCha = [nam[1], thang[1], gio[1]];
  const honNhan = [];
  if (chiCha.some((c) => laXung(c, ngay[1]))) {
    honNhan.push(`Chỗ nói về vợ chồng trong lá số bị va chạm: trong nhà dễ cãi vì chuyện nhỏ, hoặc có lúc xa nhau. Nhường nhau một câu là qua.`);
  } else {
    honNhan.push('Chỗ nói về vợ chồng trong lá số khá yên, ít bị xáo trộn. Có chuyện thì ngồi nói là gỡ được.');
  }
  if (chiCha.includes('Sửu') && chiCha.includes('Tuất')) {
    honNhan.push('Người thân trong nhà đôi khi làm mình phiền lòng dù mình tốt với họ. Giúp thì giúp, nhưng rõ ràng tiền bạc.');
  }
  honNhan.push(laXung(gio[1], ngay[1])
    ? 'Với con cháu: mỗi người một tính, ở gần dễ va, ở riêng mà qua lại thì ấm.'
    : 'Với con cháu: nói chuyện được, về già có chỗ dựa nếu giữ lời ăn tiếng nói.');

  const chang = (data.dai_van || [])
    .filter((d) => d.tuoi_bat_dau <= 100)
    .map((d) => {
      const [c, h] = String(d.can_chi).split(' ');
      const diemC = tot.includes(HANH_CAN[c]) ? 1 : -1;
      const diemH = tot.includes(HANH_CHI[h]) ? 1.5 : -1.5;
      const s = diemC + diemH;
      let muc = s >= 2 ? 'thuan' : s > 0 ? 'kha' : s > -2 ? 'lenxuong' : 'vat';
      const xung = laXung(h, ngay[1]);
      if (xung && muc === 'thuan') muc = 'kha';
      const tu = d.start ?? d.nam;
      const den = d.end ?? tu + 9;
      return {
        tuTuoi: d.tuoi_bat_dau,
        denTuoi: d.tuoi_ket_thuc,
        tu,
        den,
        muc,
        ...MUC[muc],
        chuyen: (d.tuoi_ket_thuc <= 22 ? CHU_DE_TRE : d.tuoi_bat_dau >= 62 ? CHU_DE_GIA : CHU_DE)[d.thap_than] || '',
        xung: xung ? 'Chặng này hay có thay đổi: dời chỗ ở, đổi việc, chuyện trong nhà.' : '',
        dang: namNay >= tu && namNay <= den,
      };
    });

  const namXem = (y) => {
    const c = CAN[(((y - 4) % 10) + 10) % 10];
    const h = CHI[(((y - 4) % 12) + 12) % 12];
    const s = (tot.includes(HANH_CAN[c]) ? 1 : -1) + (tot.includes(HANH_CHI[h]) ? 1.5 : -1.5);
    const muc = s >= 2 ? 'thuan' : s > 0 ? 'kha' : s > -2 ? 'lenxuong' : 'vat';
    return { nam: y, canChi: `${c} ${h}`, ...MUC[muc], xung: laXung(h, ngay[1]) || laXung(h, nam[1]) };
  };

  const ve = chang.filter((c) => c.denTuoi >= 57 && c.tuTuoi <= 80);
  const soTot = ve.filter((c) => c.muc === 'thuan' || c.muc === 'kha').length;
  const soXau = ve.filter((c) => c.muc === 'vat').length;
  const hauVan = [
    soTot > soXau
      ? 'Về già nhìn chung dễ chịu hơn: được nhiều hơn mất, có người qua lại đỡ đần.'
      : soXau > soTot
        ? 'Về già nên sống gọn: bớt ôm việc, giữ sẵn một khoản riêng, giữ sức khỏe là giữ được tất cả.'
        : 'Về già có lúc thong thả, có lúc phải lo. Giữ nếp sống đều, đừng đem tiền dưỡng già đi đánh cược.',
    ...ve.map((c) => `${c.tu}–${c.den} (khoảng ${c.tuTuoi}–${c.denTuoi} tuổi): ${c.ten}. ${c.chuyen.charAt(0).toUpperCase()}${c.chuyen.slice(1)}.`),
  ];
  const thanSat = (data.chi_tiet_tru || []).find((t) => t.tru === 'Giờ')?.than_sat || [];
  if (thanSat.includes('Quả Tú')) {
    hauVan.push('Lá số có dấu hay thấy lẻ loi lúc tuổi cao, dù quanh vẫn có người. Đừng thu mình: giữ bạn, giữ hội hè, siêng gọi cho con cháu.');
  }

  const dangO = chang.find((c) => c.dang);
  const tomTat = `${Goi} là người như ${hinh}: ${hay}. ${suc === 'yeu' ? 'Sức mình vừa phải mà việc và tiền quanh mình nhiều, nên biết lượng sức là chìa khóa.' : suc === 'manh' ? 'Sức dư, cần việc để làm và người để lo.' : 'Sức và gánh khá cân bằng.'}${dangO ? ` Chặng đang đi (${dangO.tu}–${dangO.den}): ${dangO.ten.toLowerCase()}.` : ''}`;

  return {
    ten: tt.ten,
    sinh: `${tt.ngay_sinh}/${tt.thang_sinh}/${tt.nam_sinh}, giờ ${tt.gio_chi}`,
    tuoi,
    tomTat,
    muc: [
      { tua: 'Con người', doan: [`Điểm hay: ${hay}.`, `Điểm cần để ý: ${do_}.`, sucChu] },
      { tua: 'Tiền bạc', doan: [tienBac] },
      { tua: 'Công việc', doan: [`Việc hợp: ${[...new Set(tot.slice(0, 2).flatMap((h) => [VIEC[h]]))].join('; ')}.`, 'Đang làm nghề khác mà sống ổn thì cứ làm, đây chỉ là chỗ thuận tay hơn.'] },
      { tua: 'Vợ chồng, con cháu', doan: honNhan },
      { tua: 'Sức khỏe', doan: [`Nên để ý: ${CO_THE[it]}; và ${CO_THE[nhieu]}.`, `Đi khám định kỳ. Lá số không thay được bác sĩ.`] },
    ],
    hauVan,
    chang,
    namToi: [namXem(namNay), namXem(namNay + 1), namXem(namNay + 2)],
    nenLam: [
      `Màu hợp: ${tot.slice(0, 2).map((h) => MAU[h]).join('; ')}.`,
      `Hướng hợp: ${tot.slice(0, 2).map((h) => HUONG[h]).join(', ')}.`,
      suc === 'manh' ? 'Nên: làm việc, giúp người, vận động.' : 'Nên: ngủ đủ, học thêm, đi cùng người đáng tin.',
      suc === 'manh' ? 'Tránh: ngồi không, ôm bực trong người.' : 'Tránh: vay mượn lớn, bảo lãnh, ôm nhiều việc một lúc.',
    ],
  };
}

export function baiChu(q) {
  const d = [`GIẢNG LÁ SỐ: ${q.ten || ''} (${q.sinh})`, '', q.tomTat, ''];
  q.muc.forEach((m) => d.push(m.tua.toUpperCase(), ...m.doan, ''));
  d.push('HẬU VẬN', ...q.hauVan, '', 'TỪNG CHẶNG ĐỜI');
  q.chang.filter((c) => c.tuTuoi <= 87).forEach((c) => d.push(`${c.tu}–${c.den}${c.dang ? ' (đang đi)' : ''}: ${c.ten}. ${c.y}`));
  d.push('', 'NÊN VÀ TRÁNH', ...q.nenLam, '', 'Chỉ để tham khảo. Đời mình do cách mình sống quyết.');
  return d.join('\n');
}
