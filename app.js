(function () {
  const splash = document.getElementById("nora-splash");
  function jalankanSplash() {
    if (!splash) return;
    splash.classList.remove("hide");
    splash.querySelectorAll("rect, line, div").forEach(el => {
      el.style.animation = "none"; el.offsetHeight; el.style.animation = "";
    });
    setTimeout(() => splash.classList.add("hide"), 5000);
  }
  window.addEventListener("load", () => setTimeout(() => splash && splash.classList.add("hide"), 5000));
  document.getElementById("btn-replay-splash").onclick = jalankanSplash;

  const SARAN_ORANG = [
    { nama: "Alya", umur: 21, tag: "Musik & Malam", bio: "Suka obrolan santai tengah malam & lagu akustik 🌙", grad: "linear-gradient(135deg,#ec4899,#f472b6)" },
    { nama: "Dimas", umur: 23, tag: "Pendengar Baik", bio: "Nyari teman cerita habis kerja, pendengar setia 🎧", grad: "linear-gradient(135deg,#7c3aed,#a78bfa)" },
    { nama: "Nadia", umur: 20, tag: "Cerita Random", bio: "Bosan scrolling, yuk ngobrol suara atau tukar cerita ✨", grad: "linear-gradient(135deg,#d97706,#fbbf24)" }
  ];
  const DAFTAR_ROOM = [
    { id: "rm1", judul: "Ruang Curhat Malam", host: "Alya", isi: 7, maks: 10, topik: "Cerita bebas sebelum tidur" },
    { id: "rm2", judul: "Tebak Lagu & Santai", host: "Dimas", isi: 5, maks: 10, topik: "Ngobrol ringan sambil dengerin suara" },
    { id: "rm3", judul: "Kenalan Warga Baru Nora", host: "Nadia", isi: 8, maks: 10, topik: "Obrolan ramah & santai tanpa kamera" }
  ];
  const mainEl = document.getElementById("nora-main");
  function bukaModalNora(judul, pesan, tombolTeks, aksi) {
    let ov = document.getElementById("nora-modal");
    if (!ov) {
      ov = document.createElement("div"); ov.id = "nora-modal";
      ov.style.cssText = "position:fixed;inset:0;background:rgba(15,13,24,.82);backdrop-filter:blur(6px);z-index:999;display:flex;align-items:center;justify-content:center;padding:16px;";
      document.body.appendChild(ov);
    }
    ov.innerHTML = `<div class="card" style="width:100%;max-width:340px;text-align:center;border-color:rgba(244,114,182,.35);"><div style="font-weight:900;font-size:16px;margin-bottom:8px;">${judul}</div><div style="font-size:13px;color:#cbd5e1;line-height:1.5;margin-bottom:15px;">${pesan}</div><div style="display:flex;gap:8px;justify-content:center;"><button id="nm-ok" class="btn-soft">${tombolTeks}</button><button id="nm-close" style="background:rgba(255,255,255,.08);color:#cbd5e1;border:none;border-radius:99px;padding:9px 15px;font-weight:800;font-size:12px;cursor:pointer;">Tutup</button></div></div>`;
    document.getElementById("nm-close").onclick = () => ov.remove();
    document.getElementById("nm-ok").onclick = () => { ov.remove(); if (aksi) aksi(); };
  }
  window.NORA_APP = {
    noraAksara: () => bukaModalNora("💬 Nora Aksara", "Mencocokkanmu dengan 1 dari <b>128 pengguna online</b> untuk obrolan teks acak...", "Mulai Sapaan", () => renderTab("chat")),
    noraNada: () => bukaModalNora("🎙️ Nora Nada", "Menghubungkan jalur suara jernih dengan 1 dari <b>64 pengguna online</b>...", "Mulai Panggilan"),
    noraLingkar: () => { const acak = DAFTAR_ROOM[Math.floor(Math.random() * DAFTAR_ROOM.length)]; bukaModalNora("✨ Nora Lingkar", `Kamu diarahkan ke <b>${acak.judul}</b> (${acak.isi}/${acak.maks} peserta aktif).`, "Singgah Sekarang", () => renderTab("room")); },
    sapaOrang: (nama) => bukaModalNora(`💬 Sapa ${nama}`, `Kirim sapaan teks lembut pertama ke <b>${nama}</b> untuk membuka ruang obrolan.`, "Kirim Sapaan", () => renderTab("chat"))
  };
  function renderTab(tab) {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    if (tab === "beranda") {
      const saranHTML = SARAN_ORANG.map(u => `
        <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px;">
          <div style="display:flex;align-items:center;gap:11px;min-width:0;">
            <div style="width:46px;height:46px;border-radius:16px;background:${u.grad};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;color:#fff;flex-shrink:0;">${u.nama[0]}</div>
            <div style="min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;">
                <span style="font-weight:800;font-size:13.5px;">${u.nama}, ${u.umur}</span>
                <span style="background:rgba(167,139,250,.15);color:#d8b4fe;font-size:9.5px;font-weight:800;padding:2px 7px;border-radius:99px;">${u.tag}</span>
              </div>
              <div style="font-size:11.5px;color:#a59ec2;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${u.bio}</div>
            </div>
          </div>
          <button class="btn-soft" style="padding:7px 13px;font-size:11.5px;flex-shrink:0;" onclick="NORA_APP.sapaOrang('${u.nama}')">Sapa</button>
        </div>`).join("");
      mainEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span style="font-weight:900;font-size:14px;">✨ Jelajah Nora</span>
          <span style="font-size:11px;color:#a59ec2;font-weight:700;">211 Warga Aktif</span>
        </div>
        <div class="bento-top">
          <div class="bento-box" onclick="NORA_APP.noraAksara()" style="background:linear-gradient(155deg,#3b2667,#6d4aff);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
              <div style="width:38px;height:38px;border-radius:13px;background:rgba(255,255,255,.16);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/><path d="M9.5 11.5h.01M12.5 11.5h.01M15.5 11.5h.01" stroke="#FDE68A" stroke-width="2.6"/></svg></div>
              <span class="live-badge"><span class="live-dot"></span>128</span>
            </div>
            <div style="font-weight:900;font-size:14.5px;">Nora Aksara</div>
            <div style="font-size:11px;color:#e9d5ff;margin-top:3px;">Match obrolan teks acak berdua</div>
          </div>
          <div class="bento-box" onclick="NORA_APP.noraNada()" style="background:linear-gradient(155deg,#6b2146,#db5a94);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
              <div style="width:38px;height:38px;border-radius:13px;background:rgba(255,255,255,.16);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round"><line x1="4" y1="10" x2="4" y2="14" stroke="#FDE68A"/><line x1="8" y1="6" x2="8" y2="18"/><line x1="12" y1="3" x2="12" y2="21" stroke="#FDE68A"/><line x1="16" y1="7" x2="16" y2="17"/><line x1="20" y1="10" x2="20" y2="14"/></svg></div>
              <span class="live-badge"><span class="live-dot"></span>64</span>
            </div>
            <div style="font-weight:900;font-size:14.5px;">Nora Nada</div>
            <div style="font-size:11px;color:#fce7f3;margin-top:3px;">Match panggilan suara instan</div>
          </div>
        </div>
        <div class="bento-box" onclick="NORA_APP.noraLingkar()" style="background:linear-gradient(135deg,#25203b,#2e264d);border:1px solid rgba(167,139,250,.28);display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:11px;">
            <div style="display:flex;align-items:center;">
              <span style="width:28px;height:28px;border-radius:50%;background:#f472b6;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:11px;border:2px solid #25203b;">A</span>
              <span style="width:28px;height:28px;border-radius:50%;background:#8b5cf6;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:11px;border:2px solid #25203b;margin-left:-9px;">D</span>
              <span style="width:28px;height:28px;border-radius:50%;background:#38bdf8;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:11px;border:2px solid #25203b;margin-left:-9px;">N</span>
            </div>
            <div>
              <div style="display:flex;align-items:center;gap:6px;"><span style="font-weight:900;font-size:14px;">Nora Lingkar</span><span class="live-badge"><span class="live-dot"></span>19 Ruang</span></div>
              <div style="font-size:11px;color:#a59ec2;margin-top:2px;">Singgah ke ruang obrolan grup acak</div>
            </div>
          </div>
          <span style="background:rgba(244,114,182,.18);color:#f9a8d4;padding:6px 12px;border-radius:99px;font-size:11px;font-weight:900;">Singgah ›</span>
        </div>
        <div style="font-weight:900;font-size:13.5px;margin-bottom:9px;">💫 Rekomendasi Teman Ngobrol</div>${saranHTML}`;
    } else if (tab === "room") {
      mainEl.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="font-weight:900;font-size:14.5px;">🎙️ Ruang Obrolan Suara</span><span class="live-badge"><span class="live-dot"></span>19 Aktif</span></div>` +
        DAFTAR_ROOM.map(r => `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span style="font-weight:900;font-size:14px;">${r.judul}</span><span class="live-badge"><span class="live-dot"></span>${r.isi}/${r.maks} Kursi</span></div><div style="font-size:12px;color:#a59ec2;margin-bottom:10px;">Host: <b style="color:#d8b4fe;">${r.host}</b> • ${r.topik}</div><button class="btn-soft" style="width:100%;">Gabung ke Ruang Ini</button></div>`).join("");
    } else if (tab === "postingan") {
      mainEl.innerHTML = `
        <div class="card">
          <div style="font-weight:800;font-size:13.5px;margin-bottom:8px;">📝 Bagikan Cerita Teks (Tanpa Foto)</div>
          <textarea rows="2" placeholder="Apa yang sedang kamu pikirkan malam ini?" style="width:100%;background:rgba(15,13,24,.6);border:1px solid rgba(167,139,250,.22);border-radius:14px;padding:10px;color:#f4f1fa;font-family:inherit;font-size:13px;resize:none;"></textarea>
          <div style="display:flex;justify-content:flex-end;margin-top:8px;"><button class="btn-soft">Kirim Cerita</button></div>
        </div>
        <div class="card">
          <div style="display:flex;align-items:center;gap:9px;margin-bottom:8px;">
            <span style="background:linear-gradient(135deg,#8b5cf6,#f472b6);width:34px;height:34px;border-radius:12px;display:inline-flex;align-items:center;justify-content:center;font-weight:900;">R</span>
            <div><div style="font-weight:800;font-size:13px;">Raka • <span style="color:#f472b6;">#CeritaMalam</span></div><div style="font-size:10.5px;color:#a59ec2;">Baru saja</div></div>
          </div>
          <div style="font-size:13px;line-height:1.55;color:#e2e8f0;">Kadang obrolan suara tanpa tahu wajah justru bikin cerita terasa lebih jujur 🌙</div>
        </div>`;
    } else if (tab === "chat") {
      mainEl.innerHTML = `<div class="card" style="text-align:center;padding:28px 16px;"><div style="font-size:30px;margin-bottom:8px;">💬</div><div style="font-weight:900;font-size:14.5px;">Ruang Obrolan Pribadi</div><div style="font-size:12px;color:#a59ec2;margin-top:5px;line-height:1.45;">Gunakan <b>Nora Aksara</b> di Beranda atau sapa rekomendasi teman untuk memulai percakapan.</div></div>`;
    } else if (tab === "profil") {
      mainEl.innerHTML = `
        <div class="card" style="text-align:center;padding:24px 16px;">
          <div style="width:74px;height:74px;border-radius:24px;background:linear-gradient(135deg,#8b5cf6,#f472b6);padding:3px;margin:0 auto 12px;box-shadow:0 8px 22px rgba(244,114,182,.3);">
            <div style="width:100%;height:100%;border-radius:21px;background:#1e1a2e;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;">N</div>
          </div>
          <div style="font-weight:900;font-size:17px;">Warga Nora</div>
          <div style="font-size:12px;color:#a59ec2;margin-top:4px;">Suara &amp; Cerita Tanpa Batas</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:16px;padding-top:14px;border-top:1px solid rgba(167,139,250,.14);">
            <div><div style="font-weight:900;font-size:15px;">0</div><div style="font-size:10.5px;color:#a59ec2;">Obrolan</div></div>
            <div><div style="font-weight:900;font-size:15px;color:#f472b6;">0</div><div style="font-size:10.5px;color:#a59ec2;">Teman</div></div>
            <div><div style="font-weight:900;font-size:15px;color:#7dd3fc;">120</div><div style="font-size:10.5px;color:#a59ec2;">Diamond</div></div>
          </div>
        </div>`;
    }
  }
  renderTab("beranda");
  document.querySelectorAll(".nav-item").forEach(btn => { btn.onclick = () => renderTab(btn.dataset.tab); });
})();
