(function () {
  const FB_URL = "https://" + ["creaz-visitor-default-rtdb", "asia-southeast1", "firebasedatabase", "app"].join(".") + "/nora_app";
  const LS_USER = "nora_user_profile_v1";
  const splash = document.getElementById("nora-splash");
  function jalankanSplash() {
    if (!splash) return;
    splash.classList.remove("hide");
    splash.querySelectorAll("rect, line, div").forEach(el => { el.style.animation = "none"; el.offsetHeight; el.style.animation = ""; });
    setTimeout(() => splash.classList.add("hide"), 5000);
  }
  window.addEventListener("load", () => setTimeout(() => splash && splash.classList.add("hide"), 5000));
  document.getElementById("btn-replay-splash").onclick = jalankanSplash;

  const GENRE_CFG = {
    game: { label: "Game", grad: "linear-gradient(135deg,#2563eb,#38bdf8)", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="20" height="12" rx="6" fill="#fff" fill-opacity=".22" stroke="#fff" stroke-width="2"/><path d="M7 10v4M5 12h4" stroke="#fde68a" stroke-width="2.2" stroke-linecap="round"/><circle cx="15.5" cy="11" r="1.2" fill="#fde68a"/><circle cx="18" cy="13" r="1.2" fill="#fff"/></svg>` },
    musik: { label: "Musik", grad: "linear-gradient(135deg,#7c3aed,#c084fc)", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9 18V6l11-2v12" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="6.5" cy="18" r="2.8" fill="#fde68a"/><circle cx="17.5" cy="16" r="2.8" fill="#fde68a"/></svg>` },
    kencan: { label: "Kencan", grad: "linear-gradient(135deg,#db2777,#fb7185)", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 21s-7-4.5-9-9.5C1.5 7.8 4.2 4.5 7.5 4.5c2 0 3.6 1 4.5 2.5.9-1.5 2.5-2.5 4.5-2.5 3.3 0 6 3.3 4.5 7-2 5-9 9.5-9 9.5z" fill="#fde68a" stroke="#fff" stroke-width="1.6"/></svg>` },
    santai: { label: "Santai", grad: "linear-gradient(135deg,#059669,#34d399)", svg: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 3l1.8 4.5L18.5 9l-4.7 1.5L12 15l-1.8-4.5L5.5 9l4.7-1.5L12 3z" fill="#fde68a" stroke="#fff" stroke-width="1.5"/></svg>` }
  };

  function getUser() { try { return JSON.parse(localStorage.getItem(LS_USER) || "null"); } catch (e) { return null; } }
  async function simpanUser(u) {
    localStorage.setItem(LS_USER, JSON.stringify(u));
    try { await fetch(`${FB_URL}/users/${u.id}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(u) }); } catch (e) {}
  }
  function genreBadgeHTML(key) {
    const g = GENRE_CFG[key] || GENRE_CFG.santai;
    return `<span class="genre-pill" style="background:${g.grad};color:#fff;">${g.svg}<span>${g.label}</span></span>`;
  }
  function tampilEfekMasuk(nama, grad) {
    const old = document.getElementById("nora-ent-fx"); if (old) old.remove();
    const el = document.createElement("div"); el.id = "nora-ent-fx"; el.className = "entrance-banner";
    el.innerHTML = `<div style="width:44px;height:44px;border-radius:50%;background:${grad};border:2px solid #fde68a;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;box-shadow:0 0 16px #fde68a;flex-shrink:0;">${nama[0]}</div>
      <div style="flex:1;min-width:0;"><div style="font-size:10px;font-weight:900;color:#fde68a;letter-spacing:1px;">✨ KEDATANGAN SPESIAL</div><div style="font-size:13.5px;font-weight:900;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${nama} memasuki ruang obrolan...</div></div>`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3700);
  }
  const mainEl = document.getElementById("nora-main");
  let activeRoomId = null, roomPoll = null;

  function bukaFormDaftar(selesaiCb) {
    let ov = document.getElementById("nora-modal");
    if (!ov) { ov = document.createElement("div"); ov.id = "nora-modal"; ov.style.cssText = "position:fixed;inset:0;background:rgba(15,13,24,.86);backdrop-filter:blur(6px);z-index:999;display:flex;align-items:center;justify-content:center;padding:16px;"; document.body.appendChild(ov); }
    ov.innerHTML = `<div class="card" style="width:100%;max-width:350px;border-color:rgba(244,114,182,.4);">
      <div style="font-weight:900;font-size:16px;margin-bottom:4px;">✨ Daftar Akun Nora</div>
      <div style="font-size:11.5px;color:#a59ec2;margin-bottom:12px;">Buat identitasmu agar bisa masuk &amp; ngobrol di Room Live.</div>
      <input id="reg-nama" type="text" maxlength="16" placeholder="Nama panggilan (misal: Wizarddd)" style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:10px;color:#fff;font-size:13px;margin-bottom:8px;">
      <div style="display:flex;gap:8px;margin-bottom:10px;">
        <input id="reg-umur" type="number" min="17" max="60" value="21" style="width:80px;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:10px;color:#fff;font-size:13px;">
        <select id="reg-gender" style="flex:1;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:10px;color:#fff;font-size:13px;"><option value="Pria">Pria</option><option value="Wanita">Wanita</option></select>
      </div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button id="reg-cancel" style="background:rgba(255,255,255,.08);color:#cbd5e1;border:none;border-radius:99px;padding:9px 14px;font-weight:800;font-size:12px;cursor:pointer;">Batal</button>
        <button id="reg-save" class="btn-soft">Simpan &amp; Masuk</button>
      </div>
    </div>`;
    document.getElementById("reg-cancel").onclick = () => ov.remove();
    document.getElementById("reg-save").onclick = async () => {
      const nama = document.getElementById("reg-nama").value.trim();
      if (!nama) return;
      const grads = ["linear-gradient(135deg,#8b5cf6,#ec4899)", "linear-gradient(135deg,#2563eb,#38bdf8)", "linear-gradient(135deg,#d97706,#fbbf24)"];
      const u = { id: "u_" + Date.now() + "_" + Math.floor(Math.random() * 999), nama, umur: Number(document.getElementById("reg-umur").value) || 20, gender: document.getElementById("reg-gender").value, grad: grads[Math.floor(Math.random() * grads.length)] };
      await simpanUser(u); ov.remove();
      if (selesaiCb) selesaiCb(u); else renderTab("profil");
    };
  }

  function bukaFormBuatRoom() {
    const u = getUser(); if (!u) { bukaFormDaftar(() => bukaFormBuatRoom()); return; }
    let ov = document.getElementById("nora-modal");
    if (!ov) { ov = document.createElement("div"); ov.id = "nora-modal"; ov.style.cssText = "position:fixed;inset:0;background:rgba(15,13,24,.86);backdrop-filter:blur(6px);z-index:999;display:flex;align-items:center;justify-content:center;padding:16px;"; document.body.appendChild(ov); }
    ov.innerHTML = `<div class="card" style="width:100%;max-width:350px;border-color:rgba(244,114,182,.4);">
      <div style="font-weight:900;font-size:16px;margin-bottom:10px;">🎙️ Buat Ruang Obrolan Baru</div>
      <input id="rm-title" type="text" maxlength="28" placeholder="Nama Room (misal: Mabar & Cerita)" style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:10px;color:#fff;font-size:13px;margin-bottom:10px;">
      <select id="rm-genre" style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:10px;color:#fff;font-size:13px;margin-bottom:12px;">
        <option value="kencan">💖 Genre: Kencan</option><option value="musik">🎵 Genre: Musik</option><option value="game">🎮 Genre: Game</option><option value="santai">✨ Genre: Santai</option>
      </select>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button id="rm-batal" style="background:rgba(255,255,255,.08);color:#cbd5e1;border:none;border-radius:99px;padding:9px 14px;font-weight:800;font-size:12px;cursor:pointer;">Batal</button>
        <button id="rm-buat" class="btn-soft">Buat &amp; Masuk</button>
      </div>
    </div>`;
    document.getElementById("rm-batal").onclick = () => ov.remove();
    document.getElementById("rm-buat").onclick = async () => {
      const judul = document.getElementById("rm-title").value.trim() || `Ruang ${u.nama}`;
      const genre = document.getElementById("rm-genre").value;
      const rmId = "rm_" + Date.now();
      const rmData = { id: rmId, judul, genre, hostId: u.id, hostNama: u.nama, seats: { s1: u }, chats: [{ sender: "sys", text: `✨ ${u.nama} membuka ruang obrolan (${GENRE_CFG[genre].label})` }], updatedAt: Date.now() };
      await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(rmData) });
      ov.remove(); masukKeRoom(rmId);
    };
  }
  async function masukKeRoom(rmId) {
    const u = getUser(); if (!u) { bukaFormDaftar(() => masukKeRoom(rmId)); return; }
    activeRoomId = rmId;
    tampilEfekMasuk(u.nama, u.grad);
    try {
      const r0 = await fetch(`${FB_URL}/rooms/${rmId}/chats.json?t=${Date.now()}`, { cache: "no-store" });
      const oldC = await r0.json();
      const arrC = Array.isArray(oldC) ? oldC : Object.values(oldC || {});
      arrC.push({ sender: "sys", text: `✨ ${u.nama} bergabung ke dalam room` });
      await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chats: arrC.slice(-30), updatedAt: Date.now() }) });
    } catch (e) {}

    const renderRoomLive = async () => {
      if (activeRoomId !== rmId) return;
      try {
        const res = await fetch(`${FB_URL}/rooms/${rmId}.json?t=${Date.now()}`, { cache: "no-store" });
        const rm = await res.json();
        if (!rm) { activeRoomId = null; renderTab("room"); return; }
        const seats = rm.seats || {};
        let kursiHTML = "";
        for (let i = 1; i <= 6; i++) {
          const p = seats["s" + i];
          kursiHTML += p
            ? `<div class="seat-item" onclick="NORA_APP.klikKursi('${rmId}',${i})"><div class="seat-circle occupied" style="background:${p.grad};"><span style="font-weight:900;font-size:20px;color:#fff;">${p.nama[0]}</span><span class="seat-num">${i}</span></div><span style="font-size:11px;font-weight:800;color:#fde68a;">${p.nama}</span></div>`
            : `<div class="seat-item" onclick="NORA_APP.klikKursi('${rmId}',${i})"><div class="seat-circle"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#f472b6" stroke-width="2.4" stroke-linecap="round"/></svg><span class="seat-num">${i}</span></div><span style="font-size:10.5px;color:#a59ec2;font-weight:700;">Naik</span></div>`;
        }
        const chats = Array.isArray(rm.chats) ? rm.chats : Object.values(rm.chats || {});
        const chatHTML = chats.map(c => c.sender === "sys"
          ? `<div style="text-align:center;font-size:11px;color:#fde68a;background:rgba(251,191,36,.12);padding:4px 10px;border-radius:99px;align-self:center;">${c.text}</div>`
          : `<div style="font-size:12.5px;line-height:1.4;"><b style="color:#f472b6;">${c.nama}:</b> <span style="color:#f4f1fa;">${c.text}</span></div>`).join("");
        const inpVal = document.getElementById("rm-chat-inp")?.value || "";
        const wasFocus = document.activeElement?.id === "rm-chat-inp";
        mainEl.innerHTML = `<div class="card" style="padding:13px;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;"><div><div style="font-weight:900;font-size:15px;">${rm.judul}</div><div style="margin-top:4px;">${genreBadgeHTML(rm.genre)}</div></div><button onclick="NORA_APP.keluarRoom()" style="background:rgba(239,68,68,.18);color:#fca5a5;border:1px solid rgba(239,68,68,.35);border-radius:99px;padding:6px 12px;font-size:11px;font-weight:800;cursor:pointer;">Keluar</button></div><div class="seat-grid">${kursiHTML}</div></div><div style="font-weight:800;font-size:12px;color:#a59ec2;margin:6px 0;">💬 Papan Obrolan Room</div><div id="rm-chat-scroll" class="room-chat-box">${chatHTML}</div><div style="display:flex;gap:8px;margin-top:8px;"><input id="rm-chat-inp" value="${inpVal}" placeholder="Tulis pesan di room..." style="flex:1;background:#1e1a2e;border:1px solid rgba(167,139,250,.28);border-radius:99px;padding:10px 14px;color:#fff;font-size:12.5px;"><button onclick="NORA_APP.kirimChatRoom('${rmId}')" class="btn-soft">Kirim</button></div>`;
        const sc = document.getElementById("rm-chat-scroll"); if (sc) sc.scrollTop = sc.scrollHeight;
        const inpEl = document.getElementById("rm-chat-inp");
        if (inpEl) { if (wasFocus) { inpEl.focus(); inpEl.setSelectionRange(inpVal.length, inpVal.length); } inpEl.onkeydown = e => { if (e.key === "Enter") window.NORA_APP.kirimChatRoom(rmId); }; }
      } catch (e) {}
    };
    await renderRoomLive();
    if (roomPoll) clearInterval(roomPoll);
    roomPoll = setInterval(renderRoomLive, 2200);
  }
  window.NORA_APP = {
    klikKursi: async (rmId, idx) => { const u = getUser(); if (!u) return; const res = await fetch(`${FB_URL}/rooms/${rmId}/seats.json?t=${Date.now()}`, { cache: "no-store" }); const seats = (await res.json()) || {}; const key = "s" + idx; if (seats[key] && seats[key].id === u.id) { await fetch(`${FB_URL}/rooms/${rmId}/seats/${key}.json`, { method: "DELETE" }); } else if (!seats[key]) { for (let k = 1; k <= 6; k++) { if (seats["s" + k]?.id === u.id) await fetch(`${FB_URL}/rooms/${rmId}/seats/s${k}.json`, { method: "DELETE" }); } await fetch(`${FB_URL}/rooms/${rmId}/seats/${key}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(u) }); } },
    kirimChatRoom: async (rmId) => { const u = getUser(), inp = document.getElementById("rm-chat-inp"), txt = (inp?.value || "").trim(); if (!u || !txt) return; inp.value = ""; const r = await fetch(`${FB_URL}/rooms/${rmId}/chats.json?t=${Date.now()}`, { cache: "no-store" }); const old = await r.json(); const arr = Array.isArray(old) ? old : Object.values(old || {}); arr.push({ sender: "user", nama: u.nama, text: txt }); await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chats: arr.slice(-30), updatedAt: Date.now() }) }); },
    keluarRoom: () => { activeRoomId = null; if (roomPoll) clearInterval(roomPoll); renderTab("room"); },
    masukRoom: (id) => masukKeRoom(id), buatRoom: () => bukaFormBuatRoom(), daftarAkun: () => bukaFormDaftar()
  };
  async function renderTab(tab) {
    activeRoomId = null; if (roomPoll) clearInterval(roomPoll);
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    const u = getUser();
    if (tab === "beranda") {
      mainEl.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="font-weight:900;font-size:14px;">✨ Jelajah Nora</span><span class="live-badge"><span class="live-dot"></span>Server Live</span></div><div class="bento-top"><div class="bento-box" onclick="NORA_APP.buatRoom()" style="background:linear-gradient(155deg,#3b2667,#6d4aff);"><div style="font-weight:900;font-size:14.5px;">Nora Aksara</div><div style="font-size:11px;color:#e9d5ff;margin-top:4px;">Match obrolan teks acak berdua</div></div><div class="bento-box" onclick="NORA_APP.buatRoom()" style="background:linear-gradient(155deg,#6b2146,#db5a94);"><div style="font-weight:900;font-size:14.5px;">Nora Nada</div><div style="font-size:11px;color:#fce7f3;margin-top:4px;">Match panggilan suara instan</div></div></div><div class="bento-box" onclick="NORA_APP.buatRoom()" style="background:linear-gradient(135deg,#25203b,#2e264d);border:1px solid rgba(167,139,250,.28);display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;"><div><div style="font-weight:900;font-size:14px;">Nora Lingkar</div><div style="font-size:11px;color:#a59ec2;margin-top:2px;">Singgah atau buat ruang obrolan 6 kursi</div></div><span class="btn-soft" style="padding:6px 12px;font-size:11px;">+ Buat</span></div>`;
    } else if (tab === "room") {
      mainEl.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><span style="font-weight:900;font-size:15px;">🎙️ Ruang Obrolan Live</span><button class="btn-soft" onclick="NORA_APP.buatRoom()">+ Buat Room</button></div><div id="room-list-slot" style="font-size:12px;color:#a59ec2;">Memuat daftar room live...</div>`;
      try {
        const res = await fetch(`${FB_URL}/rooms.json?t=${Date.now()}`, { cache: "no-store" });
        const obj = await res.json();
        const list = obj ? Object.values(obj).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)) : [];
        const slot = document.getElementById("room-list-slot");
        if (slot) slot.innerHTML = list.length === 0 ? `<div class="card" style="text-align:center;padding:24px;">Belum ada room aktif. Tekan <b>+ Buat Room</b> untuk memulai!</div>` : list.map(r => { const jml = r.seats ? Object.keys(r.seats).length : 0; return `<div class="card" onclick="NORA_APP.masukRoom('${r.id}')" style="cursor:pointer;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><span style="font-weight:900;font-size:14.5px;color:#f4f1fa;">${r.judul}</span><span class="live-badge"><span class="live-dot"></span>${jml}/6 Kursi</span></div><div style="display:flex;justify-content:space-between;align-items:center;">${genreBadgeHTML(r.genre)}<span style="font-size:11px;color:#a59ec2;">Host: <b style="color:#d8b4fe;">${r.hostNama}</b></span></div></div>`; }).join("");
      } catch (e) {}
    } else if (tab === "postingan") {
      mainEl.innerHTML = `<div class="card" style="text-align:center;padding:24px;">📝 Feed Postingan Cerita Teks</div>`;
    } else if (tab === "chat") {
      mainEl.innerHTML = `<div class="card" style="text-align:center;padding:24px;">💬 Obrolan Pribadi 1-on-1</div>`;
    } else if (tab === "profil") {
      mainEl.innerHTML = u ? `<div class="card" style="text-align:center;padding:24px 16px;"><div style="width:74px;height:74px;border-radius:50%;background:${u.grad};border:3px solid #fde68a;box-shadow:0 0 22px rgba(251,191,36,.35);margin:0 auto 12px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;">${u.nama[0]}</div><div style="font-weight:900;font-size:17px;">${u.nama}, ${u.umur}</div><div style="font-size:12px;color:#a59ec2;margin-top:3px;">${u.gender} • ID: ${u.id}</div><button class="btn-soft" style="margin-top:14px;" onclick="NORA_APP.daftarAkun()">Ganti / Edit Akun</button></div>` : `<div class="card" style="text-align:center;padding:26px 16px;"><div style="font-weight:900;font-size:15px;margin-bottom:6px;">Belum Memiliki Akun Nora</div><div style="font-size:12px;color:#a59ec2;margin-bottom:14px;">Daftar sekarang agar kamu bisa masuk ke Room 6 Slot bersama teman.</div><button class="btn-soft" onclick="NORA_APP.daftarAkun()">✨ Daftar Akun Sekarang</button></div>`;
    }
  }
  renderTab("beranda");
  document.querySelectorAll(".nav-item").forEach(btn => { btn.onclick = () => renderTab(btn.dataset.tab); });
})();
