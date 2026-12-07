window.NORA_SETTINGS_MOD = {
  _devTag: '<span style="font-size:10px;font-weight:800;padding:2px 8px;border-radius:99px;background:rgba(251,191,36,.16);border:1px solid rgba(251,191,36,.38);color:#fde68a;margin-right:4px;">Dalam Pengembangan</span>',
  _ic: {
    mode: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="2.1"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" fill="rgba(192,132,252,.2)"/></svg>',
    user: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#f472b6" stroke-width="2.1"><circle cx="12" cy="8" r="4" fill="rgba(244,114,182,.2)"/><path d="M5 20c0-3.8 3.1-7 7-7s7 3.2 7 7"/></svg>',
    av: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fb923c" stroke-width="2.1"><circle cx="12" cy="12" r="9" fill="rgba(251,146,60,.2)"/><circle cx="12" cy="10" r="3"/><path d="M7.5 18.5c1-2.2 2.7-3.3 4.5-3.3s3.5 1.1 4.5 3.3"/></svg>',
    bell: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.1"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" fill="rgba(56,189,248,.18)"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    lang: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.1"><circle cx="12" cy="12" r="9" fill="rgba(52,211,153,.18)"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    help: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#7dd3fc" stroke-width="2.1"><circle cx="12" cy="12" r="9" fill="rgba(125,211,252,.18)"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2.5-2.5 4"/><circle cx="12" cy="17" r="1" fill="#7dd3fc"/></svg>',
    guide: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2.1"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" fill="rgba(167,139,250,.18)"/></svg>',
    shield: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.1"><path d="M12 2l8 4v6c0 5.2-3.4 9.7-8 11-4.6-1.3-8-5.8-8-11V6l8-4z" fill="rgba(52,211,153,.18)"/></svg>',
    doc: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="2.1"><rect x="5" y="3" width="14" height="18" rx="3" fill="rgba(203,213,225,.14)"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="12" y2="16"/></svg>',
    info: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2.1"><circle cx="12" cy="12" r="9" fill="rgba(253,230,138,.18)"/><line x1="12" y1="16" x2="12" y2="12"/><circle cx="12" cy="8" r="1" fill="#fde68a"/></svg>',
    block: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fb7185" stroke-width="2.1"><circle cx="12" cy="12" r="9" fill="rgba(251,113,133,.16)"/><line x1="5.7" y1="5.7" x2="18.3" y2="18.3"/></svg>',
    trash: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.1"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" fill="rgba(245,158,11,.16)"/><path d="M10 11v6M14 11v6"/></svg>',
    lock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#e879f9" stroke-width="2.1"><rect x="5" y="11" width="14" height="10" rx="3" fill="rgba(232,121,249,.18)"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
  },
  _row: (id, ic, label, rightHtml, isLast) =>
    '<div id="' + id + '" style="display:flex;align-items:center;gap:12px;padding:13px 14px;cursor:pointer;' + (isLast ? "" : "border-bottom:1px solid rgba(255,255,255,.06);") + '">' +
      '<div style="width:24px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + ic + '</div>' +
      '<div style="flex:1;font-weight:800;font-size:14.5px;color:#f4f1fa;">' + label + '</div>' +
      '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">' + rightHtml + '<span style="color:#8e87ad;font-size:17px;font-weight:800;">›</span></div>' +
    '</div>'
};
window.NORA_SETTINGS_MOD.bukaPengaturan = () => {
  document.querySelectorAll(".nora-settings-scr").forEach(e => e.remove());
  const u = NORA_APP.getUser(); if (!u) return;
  const ic = NORA_SETTINGS_MOD._ic, row = NORA_SETTINGS_MOD._row, dev = NORA_SETTINGS_MOD._devTag;
  const notifOn = localStorage.getItem("nora_notif_off") !== "1";
  let kb = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("nora_chat_cache_")) kb += (localStorage.getItem(k) || "").length; }
  const cacheTxt = (kb / 1024).toFixed(2) + " KB";
  const avDot = '<span style="width:24px;height:24px;border-radius:50%;background:' + (u.grad || "#8b5cf6") + ';display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:900;color:#fff;border:1.5px solid rgba(255,255,255,.3);">' + u.nama[0] + '</span>';

  const scr = document.createElement("div");
  scr.className = "nora-settings-scr";
  scr.style.cssText = "position:fixed;inset:0;max-width:440px;margin:0 auto;background:#13111e;z-index:260;display:flex;flex-direction:column;animation:noraSlideChat .22s ease;";
  scr.innerHTML =
    '<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:#181526;border-bottom:1px solid rgba(167,139,250,.15);flex-shrink:0;">' +
      '<button id="st-back" style="background:rgba(255,255,255,.07);border:none;color:#f4f1fa;width:36px;height:36px;border-radius:12px;font-size:20px;cursor:pointer;">‹</button>' +
      '<div style="font-weight:900;font-size:17.5px;color:#f4f1fa;">Pengaturan</div>' +
      '<div style="width:36px;"></div>' +
    '</div>' +
    '<div style="flex:1;overflow-y:auto;padding:12px 12px 28px;display:flex;flex-direction:column;gap:11px;">' +
      '<div style="background:#1b1829;border:1px solid rgba(167,139,250,.14);border-radius:16px;overflow:hidden;">' +
        row("st-mode", ic.mode, "Beralih mode", dev, false) +
        row("st-edit", ic.user, "Edit profil", '<span style="font-size:12px;color:#a59ec2;">' + u.nama + '</span>', false) +
        row("st-av", ic.av, "Ganti avatar", avDot, true) +
      '</div>' +
      '<div style="background:#1b1829;border:1px solid rgba(167,139,250,.14);border-radius:16px;overflow:hidden;">' +
        row("st-notif", ic.bell, "Notifikasi", '<span id="st-n-val" style="font-size:12px;font-weight:800;color:' + (notifOn ? "#34d399" : "#94a3b8") + ';">' + (notifOn ? "Aktif" : "Mati") + '</span>', false) +
        row("st-lang", ic.lang, "Bahasa", '<span style="font-size:12px;color:#cbd5e1;">Indonesia</span>', false) +
        row("st-help", ic.help, "Pusat Bantuan", "", true) +
      '</div>' +
      '<div style="background:#1b1829;border:1px solid rgba(167,139,250,.14);border-radius:16px;overflow:hidden;">' +
        row("st-guide", ic.guide, "Pedoman Komunitas", "", false) +
        row("st-safe", ic.shield, "Pusat Keamanan", "", false) +
        row("st-terms", ic.doc, "Ketentuan Penggunaan", "", false) +
        row("st-about", ic.info, "Tentang kami", '<span style="font-size:11.5px;color:#fde68a;font-weight:800;">Nora BETA</span>', true) +
      '</div>' +
      '<div style="background:#1b1829;border:1px solid rgba(167,139,250,.14);border-radius:16px;overflow:hidden;">' +
        row("st-block", ic.block, "Daftar blokir", dev, false) +
        row("st-cache", ic.trash, "Bersihkan data cache (" + cacheTxt + ")", "", false) +
        row("st-priv", ic.lock, "Kontrol Privasi", dev, true) +
      '</div>' +
    '</div>';
  document.body.appendChild(scr);

  document.getElementById("st-back").onclick = () => scr.remove();
  document.getElementById("st-mode").onclick = () => NORA_APP.noraAlert("Beralih Mode", "Fitur pergantian tema gelap/terang sedang <b>Dalam Pengembangan</b>.", "🌙");
  document.getElementById("st-edit").onclick = () => { scr.remove(); NORA_APP.daftarAkun(); };
  document.getElementById("st-av").onclick = () => { scr.remove(); NORA_APP.daftarAkun(); };
  document.getElementById("st-notif").onclick = () => {
    const cur = localStorage.getItem("nora_notif_off") === "1";
    localStorage.setItem("nora_notif_off", cur ? "0" : "1");
    const v = document.getElementById("st-n-val");
    v.textContent = cur ? "Aktif" : "Mati";
    v.style.color = cur ? "#34d399" : "#94a3b8";
  };
  document.getElementById("st-lang").onclick = () => NORA_APP.noraAlert("Bahasa Aplikasi", "Bahasa aktif: <b>Indonesia</b>.<br>Dukungan <b>English (Global)</b> saat ini sedang <b>Dalam Pengembangan</b>.", "🌐");
  document.getElementById("st-help").onclick = () => { scr.remove(); NORA_APP.bukaRuangChat(u, { id: "nora_herald", nama: "Nora Herald", isHerald: true }); };
  document.getElementById("st-guide").onclick = () => NORA_APP.noraAlert("Pedoman Komunitas Nora", "1. Saling menghargai antar warga saat mengobrol di Room maupun Chat.<br>2. Dilarang mengirim konten SARA, penipuan, atau pelecehan.<br>3. Jaga suasana hangat dan ramah di komunitas Nora.", "📘");
  document.getElementById("st-safe").onclick = () => NORA_APP.noraAlert("Pusat Keamanan", "Jangan pernah membagikan kode akses atau informasi pribadi sensitif kepada orang asing. Gunakan saluran resmi <b>Nora Herald</b> untuk laporan keamanan.", "🛡️");
  document.getElementById("st-terms").onclick = () => NORA_APP.noraAlert("Ketentuan Penggunaan", "Dengan menggunakan Nora, pengguna setuju untuk mematuhi aturan komunitas dan menggunakan fitur obrolan, postingan, serta item virtual secara bijak.", "📄");
  document.getElementById("st-about").onclick = () => NORA_APP.noraAlert("Tentang Nora", "<div style='text-align:left;line-height:1.65;'><b>Nora — Suara & Cerita Tanpa Batas</b><br>Versi Aplikasi: <b>BETA v176</b><br><br>🎨 <b>Desain Antarmuka:</b> M.A.Y<br>⚙️ <b>Sistem, Audio & Pengembangan Utama:</b> SuperG</div>", "✦");
  document.getElementById("st-block").onclick = () => NORA_APP.noraAlert("Daftar Blokir", "Fitur pengelolaan daftar blokir warga sedang <b>Dalam Pengembangan</b>.", "🚫");
  document.getElementById("st-cache").onclick = () => {
    Object.keys(localStorage).forEach(k => { if (k.startsWith("nora_chat_cache_")) localStorage.removeItem(k); });
    NORA_APP.noraAlert("Cache Dibersihkan", "Data cache sementara berhasil dibersihkan tanpa menghapus profil atau diamond kamu.", "✨");
  };
  document.getElementById("st-priv").onclick = () => NORA_APP.noraAlert("Kontrol Privasi", "Fitur kontrol privasi lanjutan & mode tersembunyi sedang <b>Dalam Pengembangan</b>.", "🔒");
};
