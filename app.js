(function () {
  const splash = document.getElementById("nora-splash");
  function jalankanSplash() {
    if (!splash) return;
    splash.classList.remove("hide");
    splash.querySelectorAll("rect, line, div").forEach(el => { el.style.animation = "none"; el.offsetHeight; el.style.animation = ""; });
    setTimeout(() => splash.classList.add("hide"), 2200);
  }
  window.addEventListener("load", () => setTimeout(() => splash && splash.classList.add("hide"), 2100));
  document.getElementById("btn-replay-splash").onclick = jalankanSplash;

  const SARAN_ORANG = [
    { nama: "Alya", umur: 21, bio: "Suka obrolan santai tengah malam & musik akustik 🌙", warna: "#ec4899" },
    { nama: "Dimas", umur: 23, bio: "Nyari teman cerita habis kerja, pendengar yang baik 🎧", warna: "#7c3aed" },
    { nama: "Nadia", umur: 20, bio: "Bosan scrolling, yuk ngobrol suara atau tukar cerita ✨", warna: "#f59e0b" }
  ];
  const DAFTAR_ROOM = [
    { id: "rm1", judul: "🎙️ Ruang Curhat Malam", isi: 6, maks: 10, topik: "Cerita bebas sebelum tidur" },
    { id: "rm2", judul: "🎵 Tebak Lagu & Santai", isi: 4, maks: 10, topik: "Ngobrol ringan sambil dengerin suara" },
    { id: "rm3", judul: "☕ Kenalan & Cari Teman", isi: 8, maks: 10, topik: "Obrolan ramah pengguna baru Nora" }
  ];

  const mainEl = document.getElementById("nora-main");
  function bukaModalNora(judul, pesan, tombolTeks, aksi) {
    let ov = document.getElementById("nora-modal");
    if (!ov) { ov = document.createElement("div"); ov.id = "nora-modal"; ov.style.cssText = "position:fixed;inset:0;background:rgba(11,9,20,.82);backdrop-filter:blur(5px);z-index:999;display:flex;align-items:center;justify-content:center;padding:16px;"; document.body.appendChild(ov); }
    ov.innerHTML = `<div class="card" style="width:100%;max-width:340px;text-align:center;border-color:#ec4899;"><div style="font-weight:900;font-size:16px;margin-bottom:8px;">${judul}</div><div style="font-size:13px;color:#cbd5e1;line-height:1.5;margin-bottom:14px;">${pesan}</div><div style="display:flex;gap:8px;justify-content:center;"><button id="nm-ok" class="btn-grad">${tombolTeks}</button><button id="nm-close" style="background:#27233a;color:#cbd5e1;border:none;border-radius:99px;padding:9px 15px;font-weight:800;font-size:12.5px;cursor:pointer;">Tutup</button></div></div>`;
    document.getElementById("nm-close").onclick = () => ov.remove();
    document.getElementById("nm-ok").onclick = () => { ov.remove(); if (aksi) aksi(); };
  }

  window.NORA_APP = {
    matchChatPublik: () => bukaModalNora("💬 Match Chat Publik", "Mencari pasangan obrolan teks acak yang sedang online di Nora...", "Mulai Chat Acak", () => renderTab("chat")),
    matchCallPublik: () => bukaModalNora("📞 Match Call Publik", "Menghubungkan panggilan suara acak 1-on-1 tanpa kamera...", "Mulai Call Acak"),
    roomRandom: () => {
      const acak = DAFTAR_ROOM[Math.floor(Math.random() * DAFTAR_ROOM.length)];
      bukaModalNora("🎲 Masuk Room Random!", `Kamu otomatis diarahkan masuk ke <b>${acak.judul}</b> (${acak.isi}/${acak.maks} orang online).`, "Gabung Sekarang", () => renderTab("room"));
    },
    sapaOrang: (nama) => bukaModalNora(`💬 Sapa ${nama}`, `Kirim sapaan teks pertama ke <b>${nama}</b> untuk membuka ruang obrolan pribadi.`, "Kirim Sapaan", () => renderTab("chat"))
  };

  function renderTab(tab) {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    if (tab === "beranda") {
      const saranHTML = SARAN_ORANG.map(u => `<div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;"><div style="display:flex;align-items:center;gap:10px;min-width:0;"><div style="width:42px;height:42px;border-radius:50%;background:${u.warna};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:16px;flex-shrink:0;">${u.nama[0]}</div><div style="min-width:0;"><div style="font-weight:800;font-size:13.5px;">${u.nama}, ${u.umur} <span style="color:#10b981;font-size:10px;">● Online</span></div><div style="font-size:11.5px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${u.bio}</div></div></div><button class="btn-grad" style="padding:7px 13px;font-size:11.5px;flex-shrink:0;" onclick="NORA_APP.sapaOrang('${u.nama}')">Chat</button></div>`).join("");
      mainEl.innerHTML = `<div style="font-weight:900;font-size:13px;color:#cbd5e1;margin-bottom:8px;">✨ Temukan Teman Ngobrol</div>
        <div class="match-grid">
          <div class="match-card" onclick="NORA_APP.matchChatPublik()" style="background:linear-gradient(160deg,#4c1d95,#7c3aed);"><div style="font-size:24px;margin-bottom:5px;">💬</div><div style="font-weight:900;font-size:11.5px;">Chat Publik</div><div style="font-size:9.5px;color:#e9d5ff;margin-top:2px;">Match Teks</div></div>
          <div class="match-card" onclick="NORA_APP.matchCallPublik()" style="background:linear-gradient(160deg,#9d174d,#ec4899);"><div style="font-size:24px;margin-bottom:5px;">📞</div><div style="font-weight:900;font-size:11.5px;">Match Call</div><div style="font-size:9.5px;color:#fce7f3;margin-top:2px;">Suara Acak</div></div>
          <div class="match-card" onclick="NORA_APP.roomRandom()" style="background:linear-gradient(160deg,#1e3a8a,#0284c7);"><div style="font-size:24px;margin-bottom:5px;">🎲</div><div style="font-weight:900;font-size:11.5px;">Room Random</div><div style="font-size:9.5px;color:#e0f2fe;margin-top:2px;">Auto Masuk</div></div>
        </div>
        <div style="font-weight:900;font-size:13px;color:#cbd5e1;margin:6px 0 8px;">👥 Saran Orang untuk Di-chat</div>${saranHTML}`;
    } else if (tab === "room") {
      mainEl.innerHTML = `<div style="font-weight:900;font-size:14px;margin-bottom:10px;">🎙️ Ruang Obrolan Suara (Maks 10 Kursi)</div>` + DAFTAR_ROOM.map(r => `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span style="font-weight:900;font-size:14px;">${r.judul}</span><span style="background:rgba(16,185,129,.18);color:#34d399;font-size:11px;font-weight:800;padding:3px 9px;border-radius:99px;">● ${r.isi}/${r.maks}</span></div><div style="font-size:12px;color:#94a3b8;margin-bottom:10px;">${r.topik}</div><button class="btn-grad" style="width:100%;">Gabung ke Ruang Ini</button></div>`).join("");
    } else if (tab === "postingan") {
      mainEl.innerHTML = `<div class="card"><div style="font-weight:800;font-size:13.5px;margin-bottom:8px;">📝 Bagikan Status Teks (Tanpa Foto)</div><textarea rows="2" placeholder="Tulis cerita atau topik obrolanmu hari ini..." style="width:100%;background:#12101c;border:1px solid #2d2747;border-radius:12px;padding:10px;color:#fff;font-family:inherit;font-size:13px;resize:none;"></textarea><div style="display:flex;justify-content:flex-end;margin-top:8px;"><button class="btn-grad">Posting</button></div></div>
        <div class="card"><div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;"><span style="background:#7c3aed;width:32px;height:32px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:900;">R</span><div><div style="font-weight:800;font-size:13px;">Raka • <span style="color:#f472b6;">#NgobrolMalam</span></div><div style="font-size:10.5px;color:#94a3b8;">Baru saja</div></div></div><div style="font-size:13px;line-height:1.5;color:#e2e8f0;">Lagi nyari teman ngobrol santai sebelum tidur, siapa yang masih bangun? 🌙</div></div>`;
    } else if (tab === "chat") {
      mainEl.innerHTML = `<div class="card" style="text-align:center;padding:24px 14px;"><div style="font-size:28px;margin-bottom:8px;">💬</div><div style="font-weight:800;font-size:14px;">Daftar Chat Pribadi</div><div style="font-size:12px;color:#94a3b8;margin-top:4px;">Gunakan Match Chat Publik di Beranda atau sapa saran pengguna untuk memulai obrolan.</div></div>`;
    } else if (tab === "profil") {
      mainEl.innerHTML = `<div class="card" style="text-align:center;"><div style="width:68px;height:68px;border-radius:50%;border:3px solid #f59e0b;box-shadow:0 0 18px rgba(245,158,11,.45);margin:0 auto 10px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;background:#27233a;">N</div><div style="font-weight:900;font-size:16px;">Pengguna Nora</div><div style="font-size:12px;color:#94a3b8;margin-top:2px;">Saldo: <b style="color:#38bdf8;">💎 120 Diamond</b></div></div>
        <div class="card"><div style="font-weight:900;font-size:14px;margin-bottom:10px;">👑 Toko Border Avatar</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;"><div style="background:#12101c;border:2px solid #f59e0b;border-radius:14px;padding:12px;text-align:center;"><div style="font-weight:800;font-size:12.5px;">Aura Emas</div><div style="color:#38bdf8;font-size:12px;font-weight:800;margin-top:4px;">💎 50</div></div><div style="background:#12101c;border:2px solid #ec4899;border-radius:14px;padding:12px;text-align:center;"><div style="font-weight:800;font-size:12.5px;">Neon Koral</div><div style="color:#38bdf8;font-size:12px;font-weight:800;margin-top:4px;">💎 80</div></div></div></div>`;
    }
  }
  renderTab("beranda");
  document.querySelectorAll(".nav-item").forEach(btn => { btn.onclick = () => renderTab(btn.dataset.tab); });
})();
