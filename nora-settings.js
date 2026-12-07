window.NORA_SETTINGS_MOD = {
  _devTag: '<span style="font-size:10.5px;font-weight:800;padding:3px 9px;border-radius:99px;background:rgba(251,191,36,.16);border:1px solid rgba(251,191,36,.4);color:#fde68a;margin-right:4px;">Dalam Pengembangan</span>',
  _ic: {
    mode: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="2.1"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" fill="rgba(192,132,252,.22)"/></svg>',
    user: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#f472b6" stroke-width="2.1"><circle cx="12" cy="8" r="4" fill="rgba(244,114,182,.22)"/><path d="M5 20c0-3.8 3.1-7 7-7s7 3.2 7 7"/></svg>',
    av: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="2.1"><circle cx="12" cy="12" r="9" fill="rgba(251,146,60,.22)"/><circle cx="12" cy="10" r="3"/><path d="M7.5 18.5c1-2.2 2.7-3.3 4.5-3.3s3.5 1.1 4.5 3.3"/></svg>',
    bell: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.1"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" fill="rgba(56,189,248,.2)"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    lang: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.1"><circle cx="12" cy="12" r="9" fill="rgba(52,211,153,.2)"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    help: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" stroke-width="2.1"><circle cx="12" cy="12" r="9" fill="rgba(125,211,252,.2)"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2.5-2.5 4"/><circle cx="12" cy="17" r="1.1" fill="#7dd3fc"/></svg>',
    guide: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2.1"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" fill="rgba(167,139,250,.2)"/></svg>',
    shield: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.1"><path d="M12 2l8 4v6c0 5.2-3.4 9.7-8 11-4.6-1.3-8-5.8-8-11V6l8-4z" fill="rgba(52,211,153,.2)"/></svg>',
    doc: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="2.1"><rect x="5" y="3" width="14" height="18" rx="3" fill="rgba(203,213,225,.16)"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="12" y2="16"/></svg>',
    info: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2.1"><circle cx="12" cy="12" r="9" fill="rgba(253,230,138,.2)"/><line x1="12" y1="16" x2="12" y2="12"/><circle cx="12" cy="8" r="1.1" fill="#fde68a"/></svg>',
    block: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#fb7185" stroke-width="2.1"><circle cx="12" cy="12" r="9" fill="rgba(251,113,133,.18)"/><line x1="5.7" y1="5.7" x2="18.3" y2="18.3"/></svg>',
    trash: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.1"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" fill="rgba(245,158,11,.18)"/><path d="M10 11v6M14 11v6"/></svg>',
    lock: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#e879f9" stroke-width="2.1"><rect x="5" y="11" width="14" height="10" rx="3" fill="rgba(232,121,249,.2)"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
  },
  _row: (id, ic, label, rightHtml, isLast) =>
    '<div id="' + id + '" style="display:flex;align-items:center;gap:14px;padding:15px 16px;cursor:pointer;' + (isLast ? "" : "border-bottom:1px solid rgba(255,255,255,.07);") + '">' +
      '<div style="width:36px;height:36px;border-radius:11px;background:rgba(255,255,255,.05);display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + ic + '</div>' +
      '<div style="flex:1;font-weight:800;font-size:15.5px;color:#f4f1fa;">' + label + '</div>' +
      '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">' + rightHtml + '<span style="color:#8e87ad;font-size:19px;font-weight:800;">›</span></div>' +
    '</div>'
};
window.NORA_SETTINGS_MOD._bukaDokumenPutih = (judul, htmlIsi, isCredits) => {
  document.querySelectorAll(".nora-white-doc").forEach(e => e.remove());
  const pg = document.createElement("div");
  pg.className = "nora-white-doc";
  pg.style.cssText = "position:fixed;inset:0;max-width:440px;margin:0 auto;background:#ffffff;color:#0f172a;z-index:280;display:flex;flex-direction:column;animation:noraSlideChat .22s ease;";
  pg.innerHTML =
    '<div style="display:flex;align-items:center;justify-content:space-between;padding:13px 15px;background:#ffffff;border-bottom:1px solid #e2e8f0;flex-shrink:0;">' +
      '<button onclick="this.closest(\'.nora-white-doc\').remove()" style="background:#f1f5f9;border:none;color:#0f172a;width:36px;height:36px;border-radius:12px;font-size:21px;font-weight:900;cursor:pointer;">‹</button>' +
      '<div style="font-weight:900;font-size:17px;color:#0f172a;">' + judul + '</div>' +
      '<div style="width:36px;"></div>' +
    '</div>' +
    '<div id="nora-wdoc-scroll" style="flex:1;overflow-y:auto;padding:20px 18px 40px;background:#ffffff;color:#1e293b;font-size:14.5px;line-height:1.75;">' + htmlIsi + '</div>';
  document.body.appendChild(pg);
  if (isCredits) {
    const sc = document.getElementById("nora-wdoc-scroll");
    const iv = setInterval(() => {
      if (!document.body.contains(pg)) { clearInterval(iv); return; }
      if (sc.scrollTop + sc.clientHeight < sc.scrollHeight - 2) sc.scrollTop += 1;
    }, 32);
    sc.addEventListener("touchstart", () => clearInterval(iv), { once: true });
  }
};
window.NORA_SETTINGS_MOD._bukaTentangKami = () => {
  const cr = (role, name) => '<div style="margin-bottom:18px;"><div style="font-size:11px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;color:#64748b;">' + role + '</div><div style="font-size:17px;font-weight:900;color:#0f172a;margin-top:2px;">' + name + '</div></div>';
  const html =
    '<div style="text-align:center;padding:16px 0 24px;">' +
      '<div style="width:68px;height:68px;border-radius:22px;background:linear-gradient(135deg,#8b5cf6,#ec4899);margin:0 auto 14px;display:flex;align-items:center;justify-content:center;box-shadow:0 12px 28px rgba(139,92,246,.3);"><svg width="36" height="36" viewBox="0 0 64 64" fill="none"><rect x="12" y="12" width="8" height="40" rx="4" fill="#fff"/><line x1="25" y1="22" x2="25" y2="34" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><line x1="32" y1="20" x2="32" y2="44" stroke="#fff" stroke-width="5" stroke-linecap="round"/><line x1="39" y1="30" x2="39" y2="42" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><rect x="44" y="12" width="8" height="40" rx="4" fill="#fff"/></svg></div>' +
      '<div style="font-size:24px;font-weight:900;color:#0f172a;letter-spacing:-0.4px;">Nora</div>' +
      '<div style="font-size:13px;font-weight:800;color:#7c3aed;margin-top:2px;">Suara & Cerita Tanpa Batas • BETA v179</div>' +
      '<p style="margin-top:16px;font-size:14px;color:#475569;text-align:center;">Nora adalah ruang sosial interaktif generasi baru yang mempertemukan kehangatan percakapan teks real-time, panggung suara langsung, dan ekspresi visual dalam satu pengalaman tanpa batas.</p>' +
      '<div style="height:1px;background:#e2e8f0;margin:26px 24px;"></div>' +
      '<div style="font-size:12px;font-weight:900;letter-spacing:2.4px;color:#94a3b8;margin-bottom:24px;">PRODUKSI & KREDIT RESMI</div>' +
      cr("Desain Antarmuka & Estetika Visual", "M.A.Y") +
      cr("Direktur Seni & Tata Warna", "M.A.Y") +
      cr("Pencipta & Pengarah Eksekutif", "SuperG") +
      cr("Pengarang Konsep & Arsitek Cerita", "SuperG") +
      cr("Pengembang Utama (Lead Developer)", "SuperG") +
      cr("Arsitek Sistem & Infrastruktur Cloud", "SuperG") +
      cr("Rekayasa Mesin Audio & Suara Live", "SuperG") +
      cr("Pengarah Efek Visual & Animasi Sultan", "SuperG") +
      cr("Perancang Ekonomi Virtual & Katalog", "SuperG") +
      cr("Arsitek Keamanan & Perlindungan Data", "SuperG") +
      cr("Pengembang Sistem Pesan Real-Time", "SuperG") +
      cr("Pengelola Komunitas & Nora Herald", "SuperG") +
      cr("Jaminan Kualitas & Performa Aplikasi", "SuperG") +
      '<div style="height:1px;background:#e2e8f0;margin:26px 24px;"></div>' +
      '<div style="font-size:13px;font-weight:900;color:#0f172a;">SuperG X Nora Studio</div>' +
      '<div style="font-size:12px;color:#64748b;margin-top:4px;">Hak Cipta © 2026 • Seluruh Hak Dilindungi Undang-Undang</div>' +
      '<div style="height:90px;"></div>' +
    '</div>';
  NORA_SETTINGS_MOD._bukaDokumenPutih("Tentang Kami", html, true);
};
window.NORA_SETTINGS_MOD.bukaPengaturan = () => {
  document.querySelectorAll(".nora-settings-scr").forEach(e => e.remove());
  const u = NORA_APP.getUser(); if (!u) return;
  const ic = NORA_SETTINGS_MOD._ic, row = NORA_SETTINGS_MOD._row, dev = NORA_SETTINGS_MOD._devTag;
  const notifOn = localStorage.getItem("nora_notif_off") !== "1";
  let kb = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("nora_chat_cache_")) kb += (localStorage.getItem(k) || "").length; }
  const cacheTxt = (kb / 1024).toFixed(2) + " KB";
  const avDot = '<span style="width:26px;height:26px;border-radius:50%;background:' + (u.grad || "#8b5cf6") + ';display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:900;color:#fff;border:1.5px solid rgba(255,255,255,.3);">' + u.nama[0] + '</span>';

  const scr = document.createElement("div");
  scr.className = "nora-settings-scr";
  scr.style.cssText = "position:fixed;inset:0;max-width:440px;margin:0 auto;background:#13111e;z-index:260;display:flex;flex-direction:column;animation:noraSlideChat .22s ease;";
  scr.innerHTML =
    '<div style="display:flex;align-items:center;justify-content:space-between;padding:13px 15px;background:#181526;border-bottom:1px solid rgba(167,139,250,.15);flex-shrink:0;">' +
      '<button id="st-back" style="background:rgba(255,255,255,.08);border:none;color:#f4f1fa;width:38px;height:38px;border-radius:12px;font-size:21px;cursor:pointer;">‹</button>' +
      '<div style="font-weight:900;font-size:18px;color:#f4f1fa;">Pengaturan</div>' +
      '<div style="width:38px;"></div>' +
    '</div>' +
    '<div style="flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 12px 96px;display:flex;flex-direction:column;gap:12px;">' +
      '<div style="background:#1b1829;border:1px solid rgba(167,139,250,.15);border-radius:18px;overflow:hidden;flex-shrink:0;">' +
        row("st-mode", ic.mode, "Beralih mode", dev, false) +
        row("st-edit", ic.user, "Edit profil", '<span id="st-nm-lbl" style="font-size:13px;color:#a59ec2;font-weight:700;">' + u.nama + '</span>', false) + row("st-av", ic.av, "Ganti avatar", avDot, true) +
        row("st-av", ic.av, "Ganti avatar", avDot, true) +
      '</div>' +
      '<div style="background:#1b1829;border:1px solid rgba(167,139,250,.15);border-radius:18px;overflow:hidden;flex-shrink:0;">' +
        row("st-notif", ic.bell, "Notifikasi", '<span id="st-n-val" style="font-size:13px;font-weight:800;color:' + (notifOn ? "#34d399" : "#94a3b8") + ';">' + (notifOn ? "Aktif" : "Mati") + '</span>', false) +
        row("st-lang", ic.lang, "Bahasa", '<span style="font-size:13px;color:#cbd5e1;font-weight:700;">Indonesia</span>', false) + row("st-help", ic.help, "Pusat Bantuan", dev, true) +
        row("st-help", ic.help, "Pusat Bantuan", dev, true) +
      '</div>' +
      '<div style="background:#1b1829;border:1px solid rgba(167,139,250,.15);border-radius:18px;overflow:hidden;flex-shrink:0;">' +
        row("st-guide", ic.guide, "Pedoman Komunitas", "", false) +
        row("st-safe", ic.shield, "Pusat Keamanan", "", false) +
        row("st-terms", ic.doc, "Ketentuan Penggunaan", "", false) + row("st-about", ic.info, "Tentang kami", '<span style="font-size:12px;color:#fde68a;font-weight:800;">Nora BETA</span>', true) +
        row("st-about", ic.info, "Tentang kami", '<span style="font-size:12px;color:#fde68a;font-weight:800;">Nora BETA</span>', true) +
      '</div>' +
      '<div style="background:#1b1829;border:1px solid rgba(167,139,250,.15);border-radius:18px;overflow:hidden;flex-shrink:0;">' +
        row("st-block", ic.block, "Daftar blokir", dev, false) +
        row("st-cache", ic.trash, "Bersihkan data cache (" + cacheTxt + ")", "", false) + row("st-priv", ic.lock, "Kontrol Privasi", dev, true) +
        row("st-priv", ic.lock, "Kontrol Privasi", dev, true) +
      '</div>' +
    '</div>';
  document.body.appendChild(scr);

  document.getElementById("st-back").onclick = () => { scr.remove(); const cur = NORA_APP.getUser(); if (cur && window.NORA_PROFILE_MOD) NORA_PROFILE_MOD.renderProfil(cur); };
  document.getElementById("st-mode").onclick = () => NORA_APP.noraAlert("Beralih Mode", "Fitur pergantian tema gelap/terang sedang <b>Dalam Pengembangan</b>.", "🌙");
  document.getElementById("st-edit").onclick = () => { NORA_APP.daftarAkun(); const m = document.getElementById("nora-modal"); if (m) m.style.zIndex = "290"; };
  document.getElementById("st-av").onclick = () => { NORA_APP.daftarAkun(); const m = document.getElementById("nora-modal"); if (m) m.style.zIndex = "290"; };
  document.getElementById("st-notif").onclick = () => {
    const cur = localStorage.getItem("nora_notif_off") === "1";
    localStorage.setItem("nora_notif_off", cur ? "0" : "1");
    const v = document.getElementById("st-n-val");
    v.textContent = cur ? "Aktif" : "Mati";
    v.style.color = cur ? "#34d399" : "#94a3b8";
  };
  document.getElementById("st-lang").onclick = () => NORA_APP.noraAlert("Bahasa Aplikasi", "Bahasa aktif: <b>Indonesia</b>.<br>Dukungan <b>English (Global)</b> saat ini sedang <b>Dalam Pengembangan</b>.", "🌐");
  document.getElementById("st-help").onclick = () => NORA_APP.noraAlert("Pusat Bantuan", "Halaman Pusat Bantuan interaktif saat ini sedang <b>Dalam Pengembangan</b>.", "🎧");
  document.getElementById("st-guide").onclick = () => NORA_SETTINGS_MOD._bukaDokumenPutih("Pedoman Komunitas", "<h3>1. Saling Menghormati & Etika Obrolan</h3><p>Nora dibangun sebagai ruang interaksi yang hangat dan ramah. Setiap warga wajib menjaga tutur kata yang sopan baik saat mengobrol di Ruang Obrolan suara, pesan pribadi, maupun kolom komentar postingan.</p><br><h3>2. Larangan Konten Berbahaya & SARA</h3><p>Dilarang keras mengunggah atau menyebarkan ujaran kebencian, diskriminasi SARA, konten kekerasan, pelecehan, maupun materi yang melanggar hukum yang berlaku.</p><br><h3>3. Kejujuran & Anti-Penipuan</h3><p>Dilarang melakukan penipuan berkedok hadiah diamond, menyamar sebagai tim resmi Nora Herald, atau menyebarkan tautan berbahaya kepada warga lain.</p>", false);
  document.getElementById("st-safe").onclick = () => NORA_SETTINGS_MOD._bukaDokumenPutih("Pusat Keamanan", "<h3>1. Perlindungan Identitas & Kode Akses</h3><p>Jangan pernah memberikan informasi pribadi sensitif seperti alamat rumah, nomor rekening, atau kata sandi kepada orang yang baru dikenal di ruang obrolan.</p><br><h3>2. Verifikasi Saluran Resmi Nora Herald</h3><p>Pesan resmi dari sistem Nora hanya dikirim melalui akun <b>Nora Herald</b> yang memiliki lencana centang biru terverifikasi. Abaikan pihak mana pun yang mengaku sebagai admin tanpa lencana resmi.</p><br><h3>3. Pelaporan Pelanggaran</h3><p>Jika menemukan pelanggaran kenyamanan di dalam komunitas, segera laporkan melalui saluran resmi komunitas agar dapat ditindaklanjuti dengan cepat.</p>", false);
  document.getElementById("st-terms").onclick = () => NORA_SETTINGS_MOD._bukaDokumenPutih("Ketentuan Penggunaan", "<h3>1. Penerimaan Ketentuan</h3><p>Dengan mengakses dan menggunakan aplikasi Nora, pengguna menyatakan telah membaca, memahami, dan menyetujui seluruh ketentuan layanan yang berlaku.</p><br><h3>2. Akun Warga & Konten Pengguna</h3><p>Pengguna bertanggung jawab penuh atas setiap teks, foto, bio, maupun interaksi suara yang dibagikan melalui akun masing-masing.</p><br><h3>3. Item Virtual & Diamond</h3><p>Seluruh item virtual seperti Border Profil, Efek Masuk Sultan, dan Gift merupakan koleksi digital di dalam ekosistem Nora yang digunakan untuk memperkaya pengalaman interaksi sosial.</p>", false);
  document.getElementById("st-about").onclick = () => NORA_SETTINGS_MOD._bukaTentangKami();
  document.getElementById("st-block").onclick = () => NORA_APP.noraAlert("Daftar Blokir", "Fitur pengelolaan daftar blokir warga sedang <b>Dalam Pengembangan</b>.", "🚫");
  document.getElementById("st-cache").onclick = () => {
    Object.keys(localStorage).forEach(k => { if (k.startsWith("nora_chat_cache_")) localStorage.removeItem(k); });
    NORA_APP.noraAlert("Cache Dibersihkan", "Data cache sementara berhasil dibersihkan tanpa menghapus profil atau diamond kamu.", "✨");
  };
  document.getElementById("st-priv").onclick = () => NORA_APP.noraAlert("Kontrol Privasi", "Fitur kontrol privasi lanjutan sedang <b>Dalam Pengembangan</b>.", "🔒");
};
