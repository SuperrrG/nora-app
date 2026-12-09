(function () {
  const FB_URL = "https://" + ["creaz-visitor-default-rtdb", "asia-southeast1", "firebasedatabase", "app"].join(".") + "/nora_app";
  const LS_USER = "nora_user_profile_v1";
  const CAT = window.NORA_CATALOG || { TOPUP_PKGS: [], GIFTS: [], BORDERS: [], ENTRANCES: [] };
  const PIN_BENAR = "0507";
  let pinInput = "";
  const IS_OWNER_LINK = new URLSearchParams(window.location.search).get("owner") === "0904";
  try { localStorage.removeItem("nora_owner_key"); } catch (e) {}
  async function initOwnerLink() {
    if (!IS_OWNER_LINK) return;
    try {
      const res = await fetch(`${FB_URL}/users/u_1796200208597.json?t=${Date.now()}`, { cache: "no-store" });
      const srv = await res.json();
      const cur = getUser();
      const base = (srv && srv.id === "u_1796200208597") ? srv : (cur || {});
      const ownerObj = {
        id: "u_1796200208597",
        nama: "Nora",
        umur: base.umur || 21,
        gender: base.gender || "Wanita",
        grad: base.grad || "linear-gradient(135deg,#8b5cf6,#ec4899)",
        dm: Number(base.dm) || 0,
        owned: Array.isArray(base.owned) ? base.owned : [],
        eqBorder: base.eqBorder || "",
        eqEntrance: base.eqEntrance || ""
      };
      await simpanUser(ownerObj);
      if (!activeRoomId && !minimizedRoom) setInterval(() => {
  const cu = getUser();
    if (cu && cu.id) fetch(`${FB_URL}/users/${cu.id}/lastActive.json`, {
    method: "PUT", headers: {"Content-Type":"application/json"},
    body: JSON.stringify(Date.now())
  }).catch(() => {});
}, 20000);
    async function syncUserServer() {
    const u = getUser();
    if (!u || !u.id || IS_OWNER_LINK) return;
    try {
      const r = await fetch(`${FB_URL}/users/${u.id}.json?t=${Date.now()}`, { cache: "no-store" });
      const srv = await r.json();
      if (srv && srv.id && (Number(srv.dm || 0) !== Number(u.dm || 0) || (srv.owned || []).length !== (u.owned || []).length)) {
        const merged = { ...u, ...srv, dm: Number(srv.dm || 0), owned: srv.owned || u.owned || [] };
        localStorage.setItem(LS_USER, JSON.stringify(merged));
        animasiAngkaDM(merged.dm);
      }
    } catch (e) {}
  }
  syncUserServer();
  setInterval(syncUserServer, 12000);
  renderTab("beranda");
    } catch (e) {}
  }
  if (IS_OWNER_LINK) {
    const lk0 = document.getElementById("nora-pin-lock"); if (lk0) lk0.style.display = "none";
    document.querySelectorAll(".superg-owner-badge").forEach(el => { el.style.display = "inline-flex"; });
  }
  function tampilkanPinLock() {
    if (IS_OWNER_LINK) { const lk = document.getElementById("nora-pin-lock"); if (lk) lk.style.display = "none"; return; }
    const lockEl = document.getElementById("nora-pin-lock");
    if (!lockEl) return;
    pinInput = ""; updatePinDots(false);
    lockEl.style.display = "flex";
  }
  function updatePinDots(isErr) {
    const dots = document.querySelectorAll("#pin-dots-wrap .pin-dot");
    dots.forEach((d, idx) => {
      d.classList.toggle("filled", !isErr && idx < pinInput.length);
      d.classList.toggle("err", isErr);
    });
  }
  document.querySelectorAll(".pin-key").forEach(btn => {
    btn.onclick = () => {
      const k = btn.dataset.k;
      if (k === "C") { pinInput = ""; updatePinDots(false); return; }
      if (k === "B") { pinInput = pinInput.slice(0, -1); updatePinDots(false); return; }
      if (pinInput.length >= 4) return;
      pinInput += k; updatePinDots(false);
      if (pinInput.length === 4) {
        if (pinInput === PIN_BENAR) {
          setTimeout(() => { document.getElementById("nora-pin-lock").style.display = "none"; if (window._noraPendingToast && window.NORA_CHAT_MOD) { const pt = window._noraPendingToast; window._noraPendingToast = null; setTimeout(() => NORA_CHAT_MOD.tampilToastWA(pt.u, pt.pid, pt.nama, pt.text), 420); } }, 180);
        } else {
          updatePinDots(true);
          const wrap = document.getElementById("pin-dots-wrap");
          const hint = document.getElementById("pin-hint");
          if (hint) { hint.innerText = "PIN salah! Coba lagi"; hint.style.color = "#fca5a5"; }
          if (wrap) { wrap.style.animation = "none"; void wrap.offsetWidth; wrap.style.animation = "pinShake .4s ease"; }
          setTimeout(() => { pinInput = ""; updatePinDots(false); if (hint) { hint.innerText = "Masukkan PIN keamanan 4 digit"; hint.style.color = "#a59ec2"; } }, 650);
        }
      }
    };
  });
  const splash = document.getElementById("nora-splash");
  let splashTimer = null;
  function jalankanSplash() {
    if (!splash) return;
    if (splashTimer) clearTimeout(splashTimer);
    splash.style.transition = "none";
    splash.style.opacity = "0";
    splash.style.display = "flex";
    splash.classList.remove("hide");
    splash.querySelectorAll("rect, line, div, span").forEach(el => {
      el.style.animation = "none";
    });
    splash.offsetHeight;
    splash.querySelectorAll("rect, line, div, span").forEach(el => {
      el.style.animation = "";
    });
    requestAnimationFrame(() => {
      splash.style.opacity = "1";
    });
    splashTimer = setTimeout(() => {
      splash.style.transition = "opacity .55s ease";
      splash.style.opacity = "0";
      splash.classList.add("hide");
      setTimeout(() => { splash.style.display = "none"; }, 560);
      tampilkanPinLock();
    }, 2400);
  }
  function tutupSplashCepat() {
    const sp = document.getElementById("nora-splash");
    if (sp && sp.style.display !== "none") {
      sp.style.transition = "opacity .45s ease";
      sp.style.opacity = "0";
      sp.classList.add("hide");
      setTimeout(() => { sp.style.display = "none"; }, 460);
    }
    tampilkanPinLock();
  }
  setTimeout(tutupSplashCepat, 2400);
  if(document.getElementById("btn-replay-splash"))document.getElementById("btn-replay-splash").onclick = jalankanSplash;

  const GENRE_CFG = {
    game: { label: "Game", grad: "linear-gradient(135deg,#2563eb,#38bdf8)" },
    musik: { label: "Musik", grad: "linear-gradient(135deg,#7c3aed,#c084fc)" },
    kencan: { label: "Kencan", grad: "linear-gradient(135deg,#db2777,#fb7185)" },
    santai: { label: "Santai", grad: "linear-gradient(135deg,#059669,#34d399)" }
  };
  let _lastShownDm = 0;
  function animasiAngkaDM(targetVal) {
    const el = document.getElementById("nora-diamond-val");
    if (!el) return;
    const tujuan = Number(targetVal) || 0;
    const awal = _lastShownDm;
    _lastShownDm = tujuan;
    if (awal === tujuan) { el.innerText = tujuan.toLocaleString("id-ID"); return; }
    const dur = 480, t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      el.innerText = Math.round(awal + (tujuan - awal) * ease).toLocaleString("id-ID");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
    function infoKasta(item) {
    const k = item.kasta || (item.dm >= 300000 ? "Sultan" : item.dm >= 100000 ? "Legenda" : item.dm >= 30000 ? "Epik" : "Spesial");
    const map = {
      Sultan: { cls: "nora-kasta-sultan", bg: "linear-gradient(90deg,#f59e0b,#dc2626)", clr: "#fff7ed", ikon: "👑" },
      Legenda: { cls: "nora-kasta-legenda", bg: "linear-gradient(90deg,#d97706,#eab308)", clr: "#181526", ikon: "✨" },
      Epik: { cls: "nora-kasta-epik", bg: "linear-gradient(90deg,#7c3aed,#ec4899)", clr: "#fff", ikon: "💎" },
      Spesial: { cls: "nora-kasta-spesial", bg: "rgba(56,189,248,.25)", clr: "#bae6fd", ikon: "✦" }
    };
    return { nama: k, ...(map[k] || map.Spesial) };
  }
  
  async function noraSyncAllUsers() {
    const u = getUser();
    if (!u || !u.id) return;
    try {
      const r = await fetch(`${FB_URL}/users/${u.id}.json?t=${Date.now()}`, { cache: "no-store" });
      const srv = await r.json();
      if (srv && srv.id && Number(srv.dm || 0) !== Number(u.dm || 0)) {
        const merged = { ...u, ...srv, dm: Number(srv.dm || 0) };
        localStorage.setItem(LS_USER, JSON.stringify(merged));
        animasiAngkaDM(merged.dm);
      }
    } catch (e) {}
  }
  noraSyncAllUsers();
  setInterval(noraSyncAllUsers, 6000);

  function getUser() {
    try {
      const u = JSON.parse(localStorage.getItem(LS_USER) || "null");
      if (u && typeof u.dm !== "number") u.dm = 0;
      if (u && !u.owned) u.owned = [];
      return u;
    } catch (e) { return null; }
  }
  async function simpanUser(u) {
    localStorage.setItem(LS_USER, JSON.stringify(u));
    animasiAngkaDM(u.dm || 0);
    try {
      await fetch(`${FB_URL}/users/${u.id}.json`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(u)
      });
    } catch (e) {}
  }
  function putarEfekTengah(judul, sub, ikon, tipe) {
    document.querySelectorAll(".center-fx-stage,.vehicle-fx").forEach(e => e.remove());
    if (tipe === "car" || tipe === "ship") {
      const v = document.createElement("div"); v.className = "vehicle-fx"; v.innerText = ikon;
      document.body.appendChild(v); setTimeout(() => v.remove(), 3500);
    }
    const c = document.createElement("div"); c.className = "center-fx-stage";
    const bg = tipe === "tiger"
      ? "linear-gradient(135deg,#1e3a8a,#7c3aed,#d97706)"
      : "linear-gradient(135deg,rgba(76,29,149,.95),rgba(190,24,93,.95))";
    c.innerHTML = `<div style="background:${bg};border:2px solid #fde68a;border-radius:24px;padding:18px 16px;box-shadow:0 0 36px rgba(251,191,36,.55);">
      <div style="font-size:44px;margin-bottom:6px;">${ikon}</div>
      <div style="font-weight:900;font-size:15px;color:#fde68a;">${judul}</div>
      <div style="font-size:12.5px;color:#fff;font-weight:700;margin-top:4px;">${sub}</div>
    </div>`;
    document.body.appendChild(c); setTimeout(() => c.remove(), 3850);
  }
  const mainEl = document.getElementById("nora-main");
  let activeRoomId = null, roomPoll = null, isMuted = false, lastFxId = "";

  function buatModalBase() {
    let ov = document.getElementById("nora-modal");
    if (!ov) {
      ov = document.createElement("div"); ov.id = "nora-modal";
      ov.style.cssText = "position:fixed;inset:0;background:rgba(15,13,24,.86);backdrop-filter:blur(6px);z-index:999;display:flex;align-items:center;justify-content:center;padding:16px;";
      document.body.appendChild(ov);
    }
    return ov;
  }
  let localMicStream = null, micGranted = localStorage.getItem("nora_mic_ok") === "1";
  function noraAlert(judul, pesan, ikon = "✨") {
    const ov = buatModalBase();
    ov.innerHTML = `<div class="card" style="width:100%;max-width:340px;text-align:center;border-color:rgba(244,114,182,.45);box-shadow:0 12px 32px rgba(139,92,246,.35);">
      <div style="width:52px;height:52px;border-radius:18px;background:linear-gradient(135deg,#8b5cf6,#ec4899);margin:0 auto 10px;display:flex;align-items:center;justify-content:center;font-size:24px;box-shadow:0 6px 18px rgba(244,114,182,.35);">${ikon}</div>
      <div style="font-weight:900;font-size:15.5px;color:#f4f1fa;">${judul}</div>
      <div style="font-size:12.5px;color:#cbd5e1;line-height:1.5;margin:6px 0 15px;">${pesan}</div>
      <button onclick="document.getElementById('nora-modal').remove()" class="btn-soft" style="width:100%;">Mengerti</button>
    </div>`;
  }
  async function ensureMicOnce() {
    if (localMicStream && localMicStream.getAudioTracks().some(t => t.readyState === "live")) return true;
    try {
      localMicStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: false });
      micGranted = true; localStorage.setItem("nora_mic_ok", "1");
      return true;
    } catch (e) {
      noraAlert("Izin Mikrofon Diperlukan", "Aktifkan izin mikrofon di browser agar kamu bisa naik ke kursi dan berbicara di dalam room.", "🎙️");
      return false;
    }
  }
  let minimizedRoom = null;
  function updateMiniOrb(rm) {
    let orb = document.getElementById("nora-mini-orb");
    if (!minimizedRoom || !rm) { if (orb) orb.remove(); return; }
    if (!orb) { orb = document.createElement("div"); orb.id = "nora-mini-orb"; orb.className = "room-mini-orb"; document.body.appendChild(orb); }
    const count = Math.max(1, Object.keys(rm.members || rm.seats || {}).length);
    orb.innerHTML = `<div style="font-size:16px;line-height:1;">🎙️</div><div style="font-size:10px;font-weight:900;color:#fde68a;margin-top:2px;">👥 ${count}</div>`;
    orb.onclick = () => { const id = minimizedRoom; minimizedRoom = null; orb.remove(); masukKeRoom(id, true); };
  }
  async function verifikasiMasukRoom(rmId) {
    const u = getUser(); if (!u) { bukaFormDaftar(() => verifikasiMasukRoom(rmId)); return; }
    try {
      const r0 = await fetch(`${FB_URL}/rooms/${rmId}.json?t=${Date.now()}`, { cache: "no-store" });
      const rm0 = await r0.json();
      if (!rm0) { noraAlert("Room Tidak Ditemukan", "Ruang obrolan ini sudah ditutup.", "🎙️"); return; }
      if (window._noraIsVipHidden && window._noraIsVipHidden("u_1796213310520") && window._noraRoomHasVip && window._noraRoomHasVip(rm0)) { noraAlert("Room Privat", "Ruang obrolan ini bersifat privat.", "🔒"); return; }
      if (rm0.kicked && rm0.kicked[u.id] && !IS_OWNER_LINK && u.id !== "u_1796200208597" && rm0.hostId !== u.id) {
        noraAlert("Akses Diblokir Host", "Anda telah diblokir dari ruang obrolan ini oleh Host.", "🚫");
        return;
      }
      if (IS_OWNER_LINK || u.id === "u_1796200208597" || rm0.hostId === u.id) { masukKeRoom(rmId); return; }
      if (rm0.hostOnline === false) {
        noraAlert("Room Terkunci", "Host sedang keluar dari ruangan. Pengunjung baru tidak dapat masuk untuk sementara.", "🔒");
        return;
      }
    } catch (e) {}
    const ov = buatModalBase();
    ov.innerHTML = `<div class="card" style="width:100%;max-width:350px;border-color:rgba(244,114,182,.45);">
      <div style="font-weight:900;font-size:15.5px;margin-bottom:4px;">🛡️ Verifikasi 2 Langkah Room</div>
      <div style="font-size:11.5px;color:#a59ec2;margin-bottom:12px;">Pastikan kenyamanan bersama sebelum memasuki ruang obrolan.</div>
      <div style="background:#12101c;border:1px solid #3b335c;border-radius:14px;padding:10px;margin-bottom:8px;">
        <label style="display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;cursor:pointer;"><input type="checkbox" id="vrf-1" style="accent-color:#ec4899;width:16px;height:16px;"> <span>1. Saya setuju menjaga kesopanan &amp; etika obrolan</span></label>
      </div>
      <div style="background:#12101c;border:1px solid #3b335c;border-radius:14px;padding:10px;margin-bottom:12px;">
        <label style="display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;cursor:pointer;"><input type="checkbox" id="vrf-2" style="accent-color:#8b5cf6;width:16px;height:16px;"> <span>2. Konfirmasi identitas warga <b>${u.nama}</b></span></label>
      </div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button onclick="document.getElementById('nora-modal').remove()" style="background:rgba(255,255,255,.08);color:#cbd5e1;border:none;border-radius:99px;padding:9px 14px;font-weight:800;font-size:12px;">Batal</button>
        <button id="vrf-go" class="btn-soft">✨ Verifikasi &amp; Masuk</button>
      </div>
    </div>`;
    document.getElementById("vrf-go").onclick = () => {
      if (!document.getElementById("vrf-1").checked || !document.getElementById("vrf-2").checked) {
        noraAlert("Verifikasi Belum Lengkap", "Centang kedua langkah verifikasi terlebih dahulu untuk memasuki room.", "🛡️");
        return;
      }
      ov.remove();
      if (initFx) { lastFxId = initFx.id; if (initFx.tipe === "pegasusrose" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarPegasusMawar(initFx.user || u);
        else if (initFx.tipe === "tigercar" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarHarimauSupercar(initFx.user || u);
        else if (initFx.tipe === "lotus" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarTerataiEmas(initFx.user || u);
        else if (initFx.tipe === "butterfly" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarKupuNeon(initFx.user || u); else putarEfekTengah(initFx.judul, initFx.sub, initFx.ikon, initFx.tipe); }
      masukKeRoom(rmId);
    };
  }
  function bukaFormDaftar(cb) {
    const ov = buatModalBase();
    ov.innerHTML = `<div class="card" style="width:100%;max-width:350px;border-color:rgba(244,114,182,.4);">
      <div style="font-weight:900;font-size:16px;margin-bottom:8px;">✨ Daftar Akun Nora</div>
      <input id="reg-nama" maxlength="16" placeholder="Nama panggilan..." style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:10px;color:#fff;font-size:13px;margin-bottom:8px;">
      <div style="display:flex;gap:8px;margin-bottom:10px;">
        <input id="reg-umur" type="number" value="21" style="width:80px;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:10px;color:#fff;font-size:13px;">
        <select id="reg-gender" style="flex:1;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:10px;color:#fff;font-size:13px;"><option value="Pria">Pria</option><option value="Wanita">Wanita</option></select>
      </div>
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button id="reg-batal" style="background:rgba(255,255,255,.08);color:#cbd5e1;border:none;border-radius:99px;padding:9px 14px;font-weight:800;font-size:12px;">Batal</button>
        <button id="reg-ok" class="btn-soft">Simpan</button>
      </div>
    </div>`;
    document.getElementById("reg-batal").onclick = () => ov.remove();
    document.getElementById("reg-ok").onclick = async () => {
      const nama = document.getElementById("reg-nama").value.trim(); if (!nama) return;
      const old = getUser();
      const u = {
        id: old?.id || ("u_" + Date.now()), nama, umur: Number(document.getElementById("reg-umur").value) || 21,
        gender: document.getElementById("reg-gender").value, grad: "linear-gradient(135deg,#8b5cf6,#ec4899)",
        dm: old?.dm || 0, owned: old?.owned || [], eqBorder: old?.eqBorder || "", eqEntrance: old?.eqEntrance || ""
      };
      await simpanUser(u); ov.remove(); if (cb) cb(u); else renderTab("profil");
    };
  }
  function bukaFormBuatRoom() {
    const u = getUser(); if (!u) { bukaFormDaftar(() => bukaFormBuatRoom()); return; }
    const ov = buatModalBase();
    ov.innerHTML = `<div class="card" style="width:100%;max-width:350px;border-color:rgba(244,114,182,.4);">
      <div style="font-weight:900;font-size:16px;margin-bottom:8px;">🎙️ Buat Ruang Obrolan</div>
      <input id="rm-title" maxlength="26" placeholder="Nama Room..." style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:9px;color:#fff;font-size:13px;margin-bottom:7px;">
      <select id="rm-genre" style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:9px;color:#fff;font-size:13px;margin-bottom:7px;">
        <option value="kencan">💖 Genre: Kencan</option><option value="musik">🎵 Genre: Musik</option><option value="game">🎮 Genre: Game</option><option value="santai">✨ Genre: Santai</option>
      </select>
      <input id="rm-desc" maxlength="60" placeholder="Deskripsi singkat room..." style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:9px;color:#fff;font-size:12.5px;margin-bottom:7px;">
      <input id="rm-welcome" maxlength="60" placeholder="Sapaan masuk (misal: Selamat datang {nama}!)" style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:9px;color:#fff;font-size:12.5px;margin-bottom:10px;">
      <div style="display:flex;gap:8px;justify-content:flex-end;">
        <button id="rm-batal" style="background:rgba(255,255,255,.08);color:#cbd5e1;border:none;border-radius:99px;padding:9px 14px;font-weight:800;font-size:12px;">Batal</button>
        <button id="rm-buat" class="btn-soft">Buat Room</button>
      </div>
    </div>`;
    document.getElementById("rm-batal").onclick = () => ov.remove();
    document.getElementById("rm-buat").onclick = async () => {
      const micHostOk = await ensureMicOnce();
      if (!micHostOk) return;
      const judul = document.getElementById("rm-title").value.trim() || `Ruang ${u.nama}`;
      const genre = document.getElementById("rm-genre").value;
      const desc = document.getElementById("rm-desc").value.trim() || "Obrolan suara & teks santai bersama";
      const welcome = document.getElementById("rm-welcome").value.trim() || "Selamat datang {nama} di ruang obrolan!";
      const rmId = "rm_" + Date.now();
      const entHost = u.eqEntrance ? CAT.ENTRANCES.find(x => x.id === u.eqEntrance) : null;
      const initFx = entHost ? { id: "fx_" + Date.now(), ts: Date.now(), judul: `${u.nama} Memasuki Room!`, sub: `Efek Masuk: ${entHost.nama}`, ikon: entHost.ic, tipe: entHost.id === "e14" ? "pegasusrose" : entHost.id === "e13" ? "tigercar" : entHost.id === "e12" ? "lotus" : (entHost.id === "e11" ? "butterfly" : (entHost.id === "e10" ? "tiger" : "vip")), user: { nama: u.nama, grad: u.grad, eqBorder: u.eqBorder } } : null;
      const rmData = { id: rmId, judul, genre, desc, welcome, hostId: u.id, hostNama: u.nama, members: { [u.id]: { id: u.id, nama: u.nama } }, seats: { s1: { ...u, muted: false } }, chats: [{ sender: "sys", text: `🎙️ ${desc}` }], updatedAt: Date.now() };
      if (initFx) rmData.liveFx = initFx;
      await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(rmData) });
      ov.remove();
      if (initFx) { lastFxId = initFx.id; if (initFx.tipe === "pegasusrose" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarPegasusMawar(initFx.user || u);
        else if (initFx.tipe === "tigercar" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarHarimauSupercar(initFx.user || u);
        else if (initFx.tipe === "lotus" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarTerataiEmas(initFx.user || u);
        else if (initFx.tipe === "butterfly" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarKupuNeon(initFx.user || u); else putarEfekTengah(initFx.judul, initFx.sub, initFx.ikon, initFx.tipe); }
      masukKeRoom(rmId);
    };
  }
  async function masukKeRoom(rmId, dariMinimize) {
    if (window._listPoll) { clearInterval(window._listPoll); window._listPoll = null; }
    minimizedRoom = null;
    const oldOrb = document.getElementById("nora-mini-orb"); if (oldOrb) oldOrb.remove();
    const u = getUser(); if (!u) { bukaFormDaftar(() => masukKeRoom(rmId)); return; }
    activeRoomId = rmId; isMuted = false;
    document.body.classList.add("in-room-mode");
    mainEl.innerHTML = `<div class="card" style="text-align:center;padding:32px 16px;"><div style="font-size:28px;margin-bottom:8px;">🎙️</div><div style="font-weight:900;font-size:15px;">Memasuki Ruang Obrolan...</div></div>`;
    try {
      const r0 = await fetch(`${FB_URL}/rooms/${rmId}.json?t=${Date.now()}`, { cache: "no-store" });
      const rm0 = await r0.json();
      if (rm0) {
        if (rm0.kicked && rm0.kicked[u.id] && !IS_OWNER_LINK && u.id !== "u_1796200208597" && rm0.hostId !== u.id) {
          activeRoomId = null; renderTab("room");
          noraAlert("Akses Diblokir Host", "Anda telah diblokir dari ruang obrolan ini oleh Host.", "🚫");
          return;
        }
        const sapa = (rm0.welcome || "Selamat datang {nama}!").replace("{nama}", u.nama);
        const arrC = Array.isArray(rm0.chats) ? rm0.chats : Object.values(rm0.chats || {});
        arrC.push({ sender: "sys", text: `👋 ${sapa}` });
        const mems = { ...(rm0.members || {}), [u.id]: { id: u.id, nama: u.nama, ts: Date.now() } };
        const patchBody = { members: mems, chats: arrC.slice(-35), updatedAt: Date.now() };
        if (rm0.hostId === u.id) patchBody.hostOnline = true;
        if (u.eqEntrance) {
          const ent = CAT.ENTRANCES.find(x => x.id === u.eqEntrance);
          if (ent) patchBody.liveFx = { id: "fx_" + Date.now(), ts: Date.now(), judul: `${u.nama} Memasuki Room!`, sub: `Efek Masuk: ${ent.nama}`, ikon: ent.ic, tipe: ent.id === "e14" ? "pegasusrose" : ent.id === "e13" ? "tigercar" : ent.id === "e12" ? "lotus" : (ent.id === "e11" ? "butterfly" : (ent.id === "e10" ? "tiger" : "vip")), user: { nama: u.nama, grad: u.grad, eqBorder: u.eqBorder } };
        }
        await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patchBody) });
      }
    } catch (e) {}
    const renderRoomLive = async () => {
      const targetRm = activeRoomId || minimizedRoom;
      if (!targetRm) return;
      const uNow = getUser(); if (uNow && rmId) fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ updatedAt: Date.now() }) }).catch(()=>{});
      try {
        const res = await fetch(`${FB_URL}/rooms/${targetRm}.json?t=${Date.now()}`, { cache: "no-store" });
        const rm = await res.json();
        if (!rm) { document.body.classList.remove("in-room-mode");
      document.body.classList.toggle("in-profil-mode", tab === "profil");
      document.body.classList.toggle("in-beranda-mode", tab === "beranda");
      document.body.classList.toggle("in-clean-tab", tab === "chat" || tab === "postingan" || tab === "room");
        activeRoomId = null; minimizedRoom = null; updateMiniOrb(null); if (window.NORA_RTC) window.NORA_RTC.cleanup(); renderTab("room"); noraAlert("Room Ditutup", "Ruang obrolan ini sudah berakhir atau ditutup oleh Host.", "🎙️"); return; }
        if (rm.kicked && rm.kicked[u.id]) { document.body.classList.remove("in-room-mode");
        activeRoomId = null; minimizedRoom = null; updateMiniOrb(null); if (window.NORA_RTC) window.NORA_RTC.cleanup(); renderTab("room"); noraAlert("Dikeluarkan Host", "Anda telah dikeluarkan dari ruang obrolan oleh Host.", "🚫"); return; }
        setTimeout(() => { if (window.NORA_RTC) { window.NORA_RTC.syncMesh(FB_URL, targetRm, u.id, rm.seats || {}, localMicStream).catch(()=>{}); window.NORA_RTC.unlockAudio(); } }, 50);
        window._lastRoomObj = rm;
        if (minimizedRoom) { updateMiniOrb(rm); return; }
        if (rm.liveFx && rm.liveFx.id !== lastFxId && (!rm.liveFx.ts || (Date.now() - rm.liveFx.ts) < 7500)) {
          lastFxId = rm.liveFx.id;
          if (rm.liveFx.tipe === "pegasusrose" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarPegasusMawar(rm.liveFx.user || u);
          else if (rm.liveFx.tipe === "tigercar" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarHarimauSupercar(rm.liveFx.user || u);
          else if (rm.liveFx.tipe === "lotus" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarTerataiEmas(rm.liveFx.user || u);
          else if (rm.liveFx.tipe === "butterfly" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarKupuNeon(rm.liveFx.user || u);
          else putarEfekTengah(rm.liveFx.judul, rm.liveFx.sub, rm.liveFx.ikon, rm.liveFx.tipe);
        }
        const seats = rm.seats || {}; let mySeatKey = null, kursiHTML = "";
        for (let i = 1; i <= 6; i++) {
          const p = seats["s" + i];
          if (p) {
            if (p.id === u.id) mySeatKey = "s" + i;
            const bObj = CAT.BORDERS.find(b => b.id === p.eqBorder);
            const micTag = p.muted ? `<span class="seat-muted">🔇</span>` : `<span class="seat-mic-on">🎙️</span>`;
            const speakCls = p.muted ? "" : "seat-speaking";
            const hostBadge = p.id === rm.hostId ? `<span style="position:absolute;top:-7px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;font-size:8.5px;font-weight:900;padding:1px 6px;border-radius:99px;border:1px solid #fde68a;white-space:nowrap;">👑 HOST</span>` : ``;
            kursiHTML += `<div class="seat-item" onclick="${p.id !== u.id && window.NORA_PROFILE_MOD ? `NORA_PROFILE_MOD.bukaProfilWarga('${p.id}')` : `NORA_APP.klikKursi('${rmId}',${i})`}"><div class="seat-circle occupied ${speakCls} ${bObj?.cls||""}" style="background:${p.grad};${bObj?.css||"border:2px solid #a78bfa;"}">${hostBadge}<span style="font-weight:900;font-size:20px;color:#fff;">${(p.nama || "W")[0]}</span><span class="seat-num">${i}</span>${micTag}</div><span style="font-size:11px;font-weight:800;color:#fde68a;">${p.nama || "Warga"}</span></div>`;
          } else {
            kursiHTML += `<div class="seat-item" onclick="NORA_APP.klikKursi('${rmId}',${i})"><div class="seat-circle"><svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="#f472b6" stroke-width="2.4" stroke-linecap="round"/></svg><span class="seat-num">${i}</span></div><span style="font-size:10px;color:#a59ec2;">Naik</span></div>`;
          }
        }
        const chats = Array.isArray(rm.chats) ? rm.chats : Object.values(rm.chats || {});
        const chatHTML = chats.map(c => c.sender === "sys"
          ? `<div style="font-size:13.5px;font-weight:800;color:#e2e8f0;background:rgba(255,255,255,.06);padding:6px 12px;border-radius:10px;align-self:flex-start;line-height:1.45;">${c.text}</div>`
          : `<div style="font-size:14px;line-height:1.5;"><span onclick="${c.uid && c.uid !== u.id && window.NORA_PROFILE_MOD ? `NORA_PROFILE_MOD.bukaProfilWarga('${c.uid}')` : ``}" style="cursor:pointer;font-weight:900;color:#f472b6;">${c.nama}</span> <span style="color:#f8fafc;background:rgba(255,255,255,.07);padding:4px 11px;border-radius:14px;display:inline-block;margin-top:2px;">${c.text}</span></div>`
        ).join("");
        const inpVal = document.getElementById("rm-chat-inp")?.value || "", wasFocus = document.activeElement?.id === "rm-chat-inp";
        const onlineJml = Math.max(1, new Set([...Object.keys(rm.members || {}), ...Object.values(rm.seats || {}).map(s => s && s.id).filter(Boolean)]).size);
        const welcomeBanner = `<div style="background:rgba(255,255,255,.05);border-radius:14px;padding:11px 13px;font-size:13.5px;line-height:1.55;color:#cbd5e1;">Selamat datang di ruang obrolan <b style="color:#f472b6;">Nora</b>. Kami mempromosikan obrolan yang ramah, setara, dan tulus. Jaga saling menghargai selama berbincang bersama.</div>
          <div style="background:rgba(255,255,255,.05);border-radius:14px;padding:10px 13px;font-size:13.5px;line-height:1.5;color:#e2e8f0;"><div style="font-weight:900;color:#fde68a;margin-bottom:2px;">📜 Aturan Grup:</div><div>${rm.desc || "Selamat datang semuanya! Mari mengobrol bersama dan semoga Anda dapat bersenang-senang di sini."}</div></div>`;
        mainEl.innerHTML = `<div class="nora-fs-room">
          <div class="fs-room-hdr">
            <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
              <button onclick="NORA_APP.minimizeRoom()" title="Perkecil" style="background:none;border:none;padding:4px;display:flex;align-items:center;justify-content:center;cursor:pointer;">${window.NORA_ICONS.back}</button>
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:6px;">
                  <span style="font-weight:900;font-size:16px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${rm.judul || "Ruang Obrolan"}</span>
                  <span style="background:linear-gradient(135deg,#fb923c,#ec4899);color:#fff;width:19px;height:19px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;flex-shrink:0;">+</span>
                </div>
                <div style="font-size:11px;color:#94a3b8;margin-top:1px;">ID: ${rm.id}</div>
              </div>
            </div>
            <div style="display:flex;gap:7px;align-items:center;flex-shrink:0;">
              <span style="background:rgba(255,255,255,.1);color:#f8fafc;border-radius:99px;padding:5px 12px;font-size:12px;font-weight:800;">${onlineJml}</span>
              <button onclick="NORA_APP.bukaMenuRoom('${rmId}','${mySeatKey||""}')" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.1);border:none;color:#f8fafc;font-weight:900;font-size:14px;cursor:pointer;">•••</button>
            </div>
          </div>
          <div class="fs-stage"><div class="seat-grid">${kursiHTML}</div></div>
          <div class="fs-chat-wrap"><div id="rm-chat-scroll" class="fs-chat-box">${welcomeBanner}${chatHTML}</div></div>
          <div class="fs-dock">
            <button onclick="window.NORA_RTC && window.NORA_RTC.unlockAudio()" style="background:none;border:none;padding:4px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">${window.NORA_ICONS.spk}</button>
            <button onclick="${mySeatKey ? `NORA_APP.toggleMuteRoom('${rmId}','${mySeatKey}')` : `NORA_APP.klikKursi('${rmId}',1)`}" style="background:none;border:none;padding:4px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">${mySeatKey && !isMuted ? window.NORA_ICONS.micOn : window.NORA_ICONS.micOff}</button>
            <div style="flex:1;min-width:0;height:38px;background:rgba(255,255,255,.08);border-radius:99px;display:flex;align-items:center;padding:0 6px 0 14px;">
              <input id="rm-chat-inp" value="${inpVal}" placeholder="masukan" style="flex:1;min-width:0;background:transparent;border:none;outline:none;color:#fff;font-size:13.5px;">
              <button onclick="NORA_APP.kirimChatRoom('${rmId}')" style="background:rgba(244,114,182,.25);border:none;color:#f9a8d4;border-radius:99px;padding:5px 11px;font-size:11.5px;font-weight:900;cursor:pointer;">Kirim</button>
            </div>
            <button onclick="NORA_APP.bukaGiftRoom('${rmId}')" style="background:none;border:none;padding:3px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">${window.NORA_ICONS.gift}</button>
            <button onclick="NORA_APP.bukaMenuRoom('${rmId}','${mySeatKey||""}')" style="background:none;border:none;padding:4px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">${window.NORA_ICONS.menu}</button>
          </div>
        </div>`;
        const sc = document.getElementById("rm-chat-scroll"); if (sc) sc.scrollTop = sc.scrollHeight;
        const inpEl = document.getElementById("rm-chat-inp");
        if (inpEl) { if (wasFocus) { inpEl.focus(); inpEl.setSelectionRange(inpVal.length, inpVal.length); } inpEl.onkeydown = e => { if (e.key === "Enter") window.NORA_APP.kirimChatRoom(rmId); }; }
      } catch (e) { mainEl.innerHTML = `<div class="card" style="text-align:center;padding:24px;"><div style="font-weight:900;color:#fca5a5;margin-bottom:6px;">Gagal memuat ruang obrolan</div><div style="font-size:11.5px;color:#94a3b8;margin-bottom:12px;">${e && e.message ? e.message : "Koneksi terputus"}</div><button onclick="NORA_APP.keluarRoom()" class="btn-soft">Kembali</button></div>`; }
    };
    window._forceRoomSync = renderRoomLive;
    await renderRoomLive();
    if (roomPoll) clearInterval(roomPoll);
    roomPoll = setInterval(renderRoomLive, 2200);
  }
  window.NORA_APP = { noraAlert, buatModalBase, simpanUser, getUser, noraAlert, buatModalBase,
    klikKursi: async (rmId, idx) => {
      const u = getUser(); if (!u) return;
      const micOk = await ensureMicOnce();
      if (!micOk) return;
      const key = "s" + idx;
      const curEl = document.querySelectorAll(".seat-item")[idx - 1];
      if (curEl) {
        curEl.style.transform = "scale(0.92)";
        setTimeout(() => { if (curEl) curEl.style.transform = ""; }, 180);
      }
      const r = await fetch(`${FB_URL}/rooms/${rmId}/seats.json?t=${Date.now()}`, { cache: "no-store" });
      const seats = (await r.json()) || {};
      if (seats[key] && seats[key].id !== u.id) {
        const rInfo = await fetch(`${FB_URL}/rooms/${rmId}.json?t=${Date.now()}`, { cache: "no-store" });
        const rmInfo = await rInfo.json();
        const isHostOrOwner = (rmInfo && rmInfo.hostId === u.id) || u.id === "u_1796200208597";
        if (isHostOrOwner) {
          const targetP = seats[key];
          const ov = buatModalBase();
          ov.innerHTML = `<div class="card" style="width:100%;max-width:330px;text-align:center;border-color:rgba(253,230,138,.45);">
            <div style="font-weight:900;font-size:15px;color:#fde68a;margin-bottom:4px;">👑 Kontrol Host</div>
            <div style="font-size:12.5px;color:#cbd5e1;margin-bottom:14px;">Kelola peserta <b>${targetP.nama}</b> di Kursi #${idx}</div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <button onclick="document.getElementById('nora-modal').remove();NORA_APP.hostTurunkan('${rmId}','${key}','${targetP.nama}')" class="btn-soft">⬇️ Turunkan dari Kursi</button>
              <button onclick="document.getElementById('nora-modal').remove();NORA_APP.hostKick('${rmId}','${key}','${targetP.id}','${targetP.nama}')" style="background:rgba(239,68,68,.22);color:#fca5a5;border:1px solid rgba(239,68,68,.45);border-radius:99px;padding:9px;font-weight:800;font-size:12px;cursor:pointer;">🚫 Keluarkan dari Room</button>
              <button onclick="document.getElementById('nora-modal').remove()" style="background:none;border:none;color:#94a3b8;font-size:12px;padding:4px;">Batal</button>
            </div>
          </div>`;
        } else {
          noraAlert("Kursi Sudah Terisi", "Silakan pilih kursi kosong bertanda <b>+</b> lainnya.", "💺");
        }
        return;
      }
      if (!seats[key]) {
        const nextSeats = { ...seats };
        for (let k = 1; k <= 6; k++) { if (nextSeats["s" + k]?.id === u.id) delete nextSeats["s" + k]; }
        nextSeats[key] = { ...u, muted: isMuted };
        await fetch(`${FB_URL}/rooms/${rmId}/seats.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(nextSeats) });
        await fetch(`${FB_URL}/rooms/${rmId}/members/${u.id}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: u.id, nama: u.nama, ts: Date.now() }) });
        await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ rtcEpoch: Date.now(), updatedAt: Date.now() }) });
        const rc = await fetch(`${FB_URL}/rooms/${rmId}/chats.json?t=${Date.now()}`, { cache: "no-store" }); const oc = await rc.json(), ac = Array.isArray(oc) ? oc : Object.values(oc || {}); ac.push({ sender: "sys", text: `🎙️ ${u.nama} naik ke Kursi #${idx} (Mic Aktif)` }); await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chats: ac.slice(-35), updatedAt: Date.now() }) });
        if (typeof window._forceRoomSync === "function") window._forceRoomSync();
      }
    },
    bukaDaftarBan: async (rmId) => {
      const ov = buatModalBase();
      const r = await fetch(`${FB_URL}/rooms/${rmId}/kicked.json?t=${Date.now()}`, { cache: "no-store" });
      const kd = (await r.json()) || {};
      const list = Object.entries(kd).map(([k, v]) => ({ id: k, nama: (v && v.nama) ? v.nama : k }));
      const rows = list.length === 0
        ? `<div style="text-align:center;font-size:12px;color:#94a3b8;padding:16px 0;">Tidak ada pengguna yang diblokir.</div>`
        : list.map(x => `<div style="display:flex;justify-content:space-between;align-items:center;background:#12101c;border:1px solid #2e284a;border-radius:12px;padding:8px 12px;margin-bottom:6px;"><span style="font-size:12.5px;font-weight:800;color:#fca5a5;">🚫 ${x.nama}</span><button onclick="NORA_APP.unbanUser('${rmId}','${x.id}','${x.nama}')" class="btn-soft" style="padding:5px 12px;font-size:11px;">Pulihkan</button></div>`).join("");
      ov.innerHTML = `<div class="card" style="width:100%;max-width:350px;border-color:rgba(239,68,68,.4);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="font-weight:900;font-size:14.5px;color:#fca5a5;">🚫 Daftar Banned Room</span><button onclick="document.getElementById('nora-modal').remove()" style="background:rgba(255,255,255,.08);border:none;color:#cbd5e1;width:28px;height:28px;border-radius:50%;cursor:pointer;">✕</button></div>
        ${rows}
      </div>`;
    },
    unbanUser: async (rmId, targetId, nama) => {
      await fetch(`${FB_URL}/rooms/${rmId}/kicked/${targetId}.json`, { method: "DELETE" });
      const r = await fetch(`${FB_URL}/rooms/${rmId}/chats.json?t=${Date.now()}`, { cache: "no-store" });
      const old = await r.json(), arr = Array.isArray(old) ? old : Object.values(old || {});
      arr.push({ sender: "sys", text: `✅ Host memulihkan akses masuk untuk ${nama}` });
      await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chats: arr.slice(-35), updatedAt: Date.now() }) });
      window.NORA_APP.bukaDaftarBan(rmId);
    },
    hostTurunkan: async (rmId, key, nama) => {
      await fetch(`${FB_URL}/rooms/${rmId}/seats/${key}.json`, { method: "DELETE" });
      const r = await fetch(`${FB_URL}/rooms/${rmId}/chats.json?t=${Date.now()}`, { cache: "no-store" });
      const old = await r.json(), arr = Array.isArray(old) ? old : Object.values(old || {});
      arr.push({ sender: "sys", text: `👑 Host menurunkan ${nama} dari kursi` });
      await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chats: arr.slice(-35), updatedAt: Date.now() }) });
      if (typeof window._forceRoomSync === "function") window._forceRoomSync();
    },
    hostKick: async (rmId, key, targetId, nama) => {
      await fetch(`${FB_URL}/rooms/${rmId}/seats/${key}.json`, { method: "DELETE" });
      await fetch(`${FB_URL}/rooms/${rmId}/members/${targetId}.json`, { method: "DELETE" });
      await fetch(`${FB_URL}/rooms/${rmId}/kicked/${targetId}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: targetId, nama: nama }) });
      const r = await fetch(`${FB_URL}/rooms/${rmId}/chats.json?t=${Date.now()}`, { cache: "no-store" });
      const old = await r.json(), arr = Array.isArray(old) ? old : Object.values(old || {});
      arr.push({ sender: "sys", text: `🚫 Host mengeluarkan ${nama} dari room` });
      await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chats: arr.slice(-35), updatedAt: Date.now() }) });
      if (typeof window._forceRoomSync === "function") window._forceRoomSync();
    },
    turunKursi: async (rmId, key) => {
      const u = getUser();
      await fetch(`${FB_URL}/rooms/${rmId}/seats/${key}.json`, { method: "DELETE" });
      if (u) {
        const r = await fetch(`${FB_URL}/rooms/${rmId}/chats.json?t=${Date.now()}`, { cache: "no-store" });
        const old = await r.json(), arr = Array.isArray(old) ? old : Object.values(old || {});
        arr.push({ sender: "sys", text: `⬇️ ${u.nama} turun dari kursi ke bangku pendengar` });
        await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chats: arr.slice(-35), updatedAt: Date.now() }) });
      }
      if (typeof window._forceRoomSync === "function") window._forceRoomSync();
    },
    toggleMuteRoom: async (rmId, key) => {
      isMuted = !isMuted;
      if (localMicStream) localMicStream.getAudioTracks().forEach(t => { t.enabled = !isMuted; });
      await fetch(`${FB_URL}/rooms/${rmId}/seats/${key}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ muted: isMuted }) });
      if (typeof window._forceRoomSync === "function") window._forceRoomSync();
    },
    kirimChatRoom: async (rmId) => {
      const u = getUser(), inp = document.getElementById("rm-chat-inp"), txt = (inp?.value || "").trim(); if (!u || !txt) return;
      inp.value = "";
      const r = await fetch(`${FB_URL}/rooms/${rmId}/chats.json?t=${Date.now()}`, { cache: "no-store" });
      const old = await r.json(), arr = Array.isArray(old) ? old : Object.values(old || {});
      arr.push({ sender: "user", nama: u.nama, text: txt });
      await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chats: arr.slice(-35), updatedAt: Date.now() }) });
    },
    bukaGiftRoom: (rmId) => {
      const u = getUser(); if (!u) return;
      const ov = buatModalBase();
      ov.style.alignItems = "flex-end"; ov.style.padding = "0";
      let selGift = CAT.GIFTS[0]?.id || "g1";
      const renderSheet = () => {
        const grid = CAT.GIFTS.map(g => {
          const akt = selGift === g.id;
          return `<div data-gid="${g.id}" class="nora-gf-item" style="background:${akt ? "rgba(139,92,246,.26)" : "#181526"};border:1.5px solid ${akt ? "#c084fc" : "#2b2542"};border-radius:14px;padding:9px 5px;text-align:center;cursor:pointer;">
            <div style="font-size:26px;">${g.ic}</div>
            <div style="font-size:10.5px;font-weight:800;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${g.nama}</div>
            <div style="font-size:10px;color:#7dd3fc;font-weight:900;margin-top:2px;">💎 ${g.dm.toLocaleString("id-ID")}</div>
          </div>`;
        }).join("");
        ov.innerHTML = `<div style="width:100%;max-width:440px;background:#1e1a2e;border-top:1px solid rgba(167,139,250,.28);border-radius:24px 24px 0 0;padding:14px 14px 18px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span style="font-weight:900;font-size:14px;color:#f4f1fa;">🎁 Hadiah Room</span>
            <button id="gf-x" style="background:rgba(255,255,255,.08);border:none;color:#cbd5e1;width:28px;height:28px;border-radius:50%;font-size:13px;cursor:pointer;">✕</button>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:7px;max-height:44vh;overflow-y:auto;padding-bottom:6px;">${grid}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:10px;border-top:1px solid rgba(167,139,250,.15);">
            <div id="gf-dm-pill" style="display:inline-flex;align-items:center;gap:6px;background:#12101c;border:1px solid rgba(56,189,248,.35);padding:7px 13px;border-radius:99px;font-size:12.5px;font-weight:900;color:#7dd3fc;cursor:pointer;"><span>💎</span><span class="dm-digit">${(u.dm||0).toLocaleString("id-ID")}</span><span style="color:#a59ec2;">›</span></div>
            <button id="gf-send" class="btn-soft" style="padding:9px 26px;font-size:13px;">Kirim</button>
          </div>
        </div>`;
        ov.querySelectorAll(".nora-gf-item").forEach(el => { el.onclick = () => { selGift = el.dataset.gid; renderSheet(); }; });
        document.getElementById("gf-x").onclick = () => { ov.style.alignItems = "center"; ov.style.padding = "16px"; ov.remove(); };
        document.getElementById("gf-send").onclick = () => { ov.style.alignItems = "center"; ov.style.padding = "16px"; window.NORA_APP.kirimGift(rmId, selGift); };
        document.getElementById("gf-dm-pill").onclick = () => { ov.style.alignItems = "center"; ov.style.padding = "16px"; window.NORA_APP.bukaTopup(); };
      };
      renderSheet();
    },
    kirimGift: async (rmId, gId) => {
      const u = getUser(), g = CAT.GIFTS.find(x => x.id === gId); if (!u || !g) return;
      if ((u.dm || 0) < g.dm) { noraAlert("Saldo DM Tidak Cukup", "Klaim paket <b>Top Up DM Gratis (Beta)</b> terlebih dahulu di menu Profil.", "💎"); return; }
      u.dm -= g.dm; await simpanUser(u);
      const ov = document.getElementById("nora-modal"); if (ov) ov.remove();
      const r = await fetch(`${FB_URL}/rooms/${rmId}/chats.json?t=${Date.now()}`, { cache: "no-store" });
      const old = await r.json(), arr = Array.isArray(old) ? old : Object.values(old || {});
      arr.push({ sender: "sys", text: `🎁 ${u.nama} mengirim ${g.ic} ${g.nama} (💎 ${g.dm.toLocaleString("id-ID")})` });
      const patch = { chats: arr.slice(-35), updatedAt: Date.now() };
      if (g.dm >= 155) patch.liveFx = { id: "fx_" + Date.now(), ts: Date.now(), judul: `${g.ic} ${g.nama}!`, sub: `Dikirim oleh ${u.nama} (💎 ${g.dm.toLocaleString("id-ID")})`, ikon: g.ic, tipe: g.tier };
      await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(patch) });
    },
    bukaTopup: (kembaliKeToko) => {
      const u = getUser(); if (!u) { bukaFormDaftar(() => window.NORA_APP.bukaTopup(kembaliKeToko)); return; }
      const isOwner = u.id === "u_1796200208597";
      const ov = buatModalBase();
      const pkgs = CAT.TOPUP_PKGS.map(p => {
        const total = p.dm + p.bonus;
        const aksi = isOwner
          ? `NORA_APP.topupGratis(${total},${kembaliKeToko ? "true" : "false"})`
          : `NORA_APP.bukaRuangTF(${p.dm},${p.bonus},${p.rp},${kembaliKeToko ? "true" : "false"})`;
        const lbl = isOwner ? "👑 Klaim Owner" : `Rp ${p.rp.toLocaleString("id-ID")}`;
        return `<div onclick="${aksi}" style="background:#181526;border:1px solid rgba(244,114,182,.25);border-radius:16px;padding:10px 6px 11px;text-align:center;cursor:pointer;">
          <div style="display:inline-block;background:rgba(56,189,248,.16);color:#7dd3fc;font-size:9.5px;font-weight:900;padding:2px 7px;border-radius:99px;margin-bottom:5px;">+${p.bonus.toLocaleString("id-ID")} 💎</div>
          <div style="font-size:20px;margin-bottom:3px;">💎</div>
          <div style="font-weight:900;font-size:13px;color:#7dd3fc;margin-bottom:6px;">${p.dm.toLocaleString("id-ID")}</div>
          <div style="background:linear-gradient(135deg,#ec4899,#f59e0b);color:#fff;font-size:10px;font-weight:900;padding:4px 0;border-radius:99px;">${lbl}</div>
        </div>`;
      }).join("");
      ov.innerHTML = `<div class="card" style="width:100%;max-width:365px;border-color:rgba(56,189,248,.42);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <div style="display:inline-flex;align-items:center;gap:7px;background:linear-gradient(135deg,rgba(14,116,144,.32),rgba(109,40,217,.36));border:1.5px solid rgba(125,211,252,.5);box-shadow:0 4px 14px rgba(56,189,248,.22);padding:5px 13px;border-radius:99px;font-weight:900;font-size:14px;"><span class="dm-gem">💎</span><span class="dm-digit">${(u.dm || 0).toLocaleString("id-ID")}</span></div>
          <button id="tp-close-btn" style="background:rgba(255,255,255,.08);border:none;color:#cbd5e1;width:28px;height:28px;border-radius:50%;cursor:pointer;">✕</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">${pkgs}</div>
        <div style="margin-top:11px;padding-top:9px;border-top:1px solid rgba(167,139,250,.15);font-size:10.5px;line-height:1.45;color:#94a3b8;text-align:center;">${isOwner ? "Mode Pengembang aktif untuk ID <b style='color:#fde68a;'>u_1796200208597</b> (Klaim Berlian gratis aktif)." : "Pilih paket Berlian di atas untuk melanjutkan ke <b style='color:#7dd3fc;'>Ruang Pembayaran Transfer / QRIS</b>."}</div>
      </div>`;
      document.getElementById("tp-close-btn").onclick = () => { if (kembaliKeToko) window.NORA_APP.bukaToko(); else ov.remove(); };
    },
    bukaRuangTF: (dm, bonus, rp, kembaliKeToko) => {
      const ov = buatModalBase();
      let metode = "QRIS Instan";
      const invId = "NR-" + String(Date.now()).slice(-6);
      const renderTF = () => {
        const mBtns = ["QRIS Instan", "DANA / GoPay", "Transfer Bank VA"].map(m => `<button data-m="${m}" class="tf-m-btn" style="background:${metode===m?"rgba(56,189,248,.24)":"#12101c"};color:${metode===m?"#7dd3fc":"#94a3b8"};border:1px solid ${metode===m?"#38bdf8":"#2d2747"};border-radius:10px;padding:7px 4px;font-size:10.5px;font-weight:800;cursor:pointer;">${m}</button>`).join("");
        ov.innerHTML = `<div class="card" style="width:100%;max-width:360px;border-color:rgba(56,189,248,.45);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span style="font-weight:900;font-size:14.5px;color:#f4f1fa;">💳 Ruang Pembayaran TF</span>
            <button id="tf-back" style="background:rgba(255,255,255,.08);border:none;color:#cbd5e1;border-radius:99px;padding:5px 10px;font-size:11px;font-weight:800;cursor:pointer;">‹ Kembali</button>
          </div>
          <div style="background:#12101c;border:1px solid #2e284a;border-radius:14px;padding:11px;margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;font-size:11.5px;color:#a59ec2;"><span>No. Tagihan</span><b style="color:#fff;">${invId}</b></div>
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-top:4px;"><span>Paket Berlian</span><b style="color:#7dd3fc;">💎 ${(dm+bonus).toLocaleString("id-ID")} DM</b></div>
            <div style="display:flex;justify-content:space-between;font-size:13.5px;margin-top:6px;padding-top:6px;border-top:1px dashed #2e284a;"><span>Total Transfer</span><b style="color:#fde68a;">Rp ${rp.toLocaleString("id-ID")}</b></div>
          </div>
          <div style="font-size:11px;font-weight:800;color:#cbd5e1;margin-bottom:6px;">Pilih Metode Pembayaran:</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;">${mBtns}</div>
          <div style="background:rgba(56,189,248,.08);border:1px dashed rgba(56,189,248,.4);border-radius:12px;padding:10px;text-align:center;margin-bottom:10px;">
            <div style="font-size:11px;font-weight:800;color:#7dd3fc;">${metode} • Menunggu Pembayaran</div>
            <div style="font-size:10.5px;color:#94a3b8;margin-top:3px;">Kode Bayar: <b style="color:#fff;">8801-${invId.replace("NR-","")}</b></div>
          </div>
          <button id="tf-cek" class="btn-soft" style="width:100%;">Konfirmasi Status Pembayaran</button>
        </div>`;
        ov.querySelectorAll(".tf-m-btn").forEach(b => { b.onclick = () => { metode = b.dataset.m; renderTF(); }; });
        document.getElementById("tf-back").onclick = () => window.NORA_APP.bukaTopup(kembaliKeToko);
        document.getElementById("tf-cek").onclick = () => noraAlert("Menunggu Integrasi Bank", "Gerbang pembayaran otomatis (QRIS / Bank VA) sedang disambungkan ke rekening Owner. Isi ulang gratis hanya aktif untuk ID pengembang.", "🏦");
      };
      renderTF();
    },
    pratinjauEfek: async (id, btnEl) => {
      let u = getUser();
      if (id === "e14" && window.NORA_CANVAS_FX) { window.NORA_CANVAS_FX.putarPegasusMawar(u || { nama: "Tamu" }); return; }
      if (id === "e13" && window.NORA_CANVAS_FX) { window.NORA_CANVAS_FX.putarHarimauSupercar(u || { nama: "Tamu" }); return; }
      if (!u && IS_OWNER_LINK) { try { const r = await fetch(`${FB_URL}/users/u_1796200208597.json`); u = await r.json(); } catch (e) {} }
      u = u || { nama: "Wizarddd", grad: "linear-gradient(135deg,#8b5cf6,#ec4899)", eqBorder: "" };
      const ent = CAT.ENTRANCES.find(x => x.id === id);
      if (!ent) return;
      if (id === "e14" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarPegasusMawar(u);
      else if (id === "e13" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarHarimauSupercar(u, btnEl || (typeof event !== "undefined" ? event.currentTarget : null));
      else if (id === "e12" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarTerataiEmas(u);
      else if (id === "e11" && window.NORA_CANVAS_FX) window.NORA_CANVAS_FX.putarKupuNeon(u);
      else putarEfekTengah(`${u.nama} Memasuki Room!`, `Pratinjau Efek: ${ent.nama}`, ent.ic, id === "e10" ? "tiger" : "vip");
    },
    bukaTas: () => {
      const u = getUser(); if (!u) return;
      const ov = buatModalBase();
      const myBdr = CAT.BORDERS.filter(b => u.owned.includes(b.id));
      const myEnt = CAT.ENTRANCES.filter(e => u.owned.includes(e.id));
      const bCards = myBdr.map(b => {
        const pakai = u.eqBorder === b.id;
        return `<div onclick="NORA_APP.beliItem('border','${b.id}',0,true)" style="height:102px;background:#181526;border:1.5px solid ${pakai ? "#fde047" : "#2d2747"};border-radius:16px;padding:9px 6px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;cursor:pointer;">
          <div style="height:42px;display:flex;align-items:center;justify-content:center;"><div class="${b.cls||""}" style="width:36px;height:36px;border-radius:50%;background:${u.grad};${b.css}"></div></div>
          <div style="font-size:11px;font-weight:800;text-align:center;">${b.nama}</div>
          <div style="font-size:10px;color:${pakai ? "#fde047" : "#6ee7b7"};font-weight:900;">${pakai ? "✓ Dipakai (Lepas)" : "Pakai"}</div>
        </div>`;
      }).join("");
      const eCards = myEnt.map(e => {
        const pakai = u.eqEntrance === e.id;
        return `<div style="background:#181526;border:1.5px solid ${pakai ? "#fde047" : "#2d2747"};border-radius:16px;padding:9px 6px;display:flex;flex-direction:column;align-items:center;gap:5px;">
          <div class="nora-ic-float" style="height:44px;font-size:25px;">${e.ic}</div>
          <div style="font-size:11px;font-weight:800;text-align:center;line-height:1.2;">${e.nama}</div>
          <div style="display:flex;gap:4px;width:100%;margin-top:2px;">
            <button onclick="NORA_APP.pratinjauEfek('${e.id}')" style="flex:1;background:rgba(56,189,248,.18);border:1px solid rgba(56,189,248,.42);color:#7dd3fc;border-radius:99px;padding:4px 0;font-size:10px;font-weight:900;cursor:pointer;">${e.id === "e14" && window._pegasusRingHtml ? window._pegasusRingHtml(window._pegasusDlPct || 0) : (e.id === "e13" && window._tigerRingHtml ? window._tigerRingHtml(window._tigerDlPct || 0) : "👁️ Tes")}</button>
            <button onclick="NORA_APP.beliItem('entrance','${e.id}',0,true)" style="flex:1;background:${pakai ? "rgba(253,224,71,.2)" : "rgba(52,211,153,.18)"};border:1px solid ${pakai ? "#fde047" : "#34d399"};color:${pakai ? "#fde047" : "#6ee7b7"};border-radius:99px;padding:4px 0;font-size:10px;font-weight:900;cursor:pointer;">${pakai ? "Lepas" : "Pakai"}</button>
          </div>
        </div>`;
      }).join("");
      const isi = (bCards + eCards) || `<div style="grid-column:1/-1;text-align:center;font-size:12px;color:#94a3b8;padding:22px 0;">Tas penyimpanan masih kosong. Yuk beli Border atau Efek Masuk di Toko!</div>`;
      ov.innerHTML = `<div class="card" style="width:100%;max-width:370px;max-height:82vh;display:flex;flex-direction:column;border-color:rgba(167,139,250,.45);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span style="font-weight:900;font-size:15px;color:#fde68a;">🎒 Tas Penyimpanan (${myBdr.length + myEnt.length})</span>
          <button onclick="document.getElementById('nora-modal').remove()" style="background:rgba(255,255,255,.08);border:none;color:#cbd5e1;width:28px;height:28px;border-radius:50%;cursor:pointer;">✕</button>
        </div>
        <div style="overflow-y:auto;display:grid;grid-template-columns:repeat(2,1fr);gap:8px;padding-right:2px;">${isi}</div>
      </div>`;
    },
    bukaToko: () => {
      const u = getUser(); if (!u) { bukaFormDaftar(() => window.NORA_APP.bukaToko()); return; }
      const tabToko = window._noraTokoTab || "border";
      const ov = buatModalBase();
      const tokoSvg = `<svg class="dm-gem" width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M6 7h12l1 13H5L6 7z" fill="#ec4899" fill-opacity=".45" stroke="#fde68a" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 7V5a3 3 0 0 1 6 0v2" stroke="#fde68a" stroke-width="1.8" stroke-linecap="round"/><path d="M12 11l1.2 2.2L15.5 14l-2.3.8L12 17l-1.2-2.2L8.5 14l2.3-.8L12 11z" fill="#fff"/></svg>`;
      const bdrHTML = CAT.BORDERS.map(b => {
        const punya = u.owned.includes(b.id), pakai = u.eqBorder === b.id;
        return `<div onclick="NORA_APP.beliItem('border','${b.id}',${b.dm})" style="height:104px;background:#181526;border:1.5px solid ${pakai ? "#fde047" : "#2d2747"};border-radius:16px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;cursor:pointer;">
          <div style="height:44px;display:flex;align-items:center;justify-content:center;"><div class="${b.cls||""}" style="width:38px;height:38px;border-radius:50%;background:${u.grad};${b.css}"></div></div>
          <div style="font-size:11px;font-weight:800;line-height:1.2;">${b.nama}</div>
          <div style="font-size:10px;color:${pakai ? "#fde047" : "#7dd3fc"};font-weight:900;">${pakai ? "✓ Dipakai" : (punya ? "Pakai" : "💎 " + b.dm.toLocaleString("id-ID"))}</div>
        </div>`;
      }).join("");
      const entHTML = CAT.ENTRANCES.map(e => {
        const punya = u.owned.includes(e.id), pakai = u.eqEntrance === e.id;
        const ks = infoKasta(e); return `<div class="nora-rarity-card ${ks.cls}" style="position:relative;height:112px;border-radius:16px;padding:18px 6px 8px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;"><span style="position:absolute;top:5px;left:6px;background:${ks.bg};color:${ks.clr};font-size:8.5px;font-weight:900;padding:1.5px 6px;border-radius:6px;letter-spacing:.3px;z-index:4;">${ks.ikon} ${ks.nama}</span>
          <button onclick="event.stopPropagation();NORA_APP.pratinjauEfek('${e.id}')" style="position:absolute;top:5px;right:5px;background:rgba(56,189,248,.18);border:1px solid rgba(56,189,248,.4);color:#7dd3fc;border-radius:99px;padding:4px 8px;font-size:10px;z-index:5;font-weight:900;cursor:pointer;">${e.id === "e14" && window._pegasusRingHtml ? window._pegasusRingHtml(window._pegasusDlPct || 0) : (e.id === "e13" && window._tigerRingHtml ? window._tigerRingHtml(window._tigerDlPct || 0) : "👁️ Tes")}</button>
          <div onclick="NORA_APP.beliItem('entrance','${e.id}',${e.dm})" style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:space-between;cursor:pointer;">
            <div class="nora-ic-float" style="height:46px;font-size:28px;">${e.ic}</div>
            <div style="font-size:11px;font-weight:800;line-height:1.2;text-align:center;">${e.nama}</div>
            <div style="font-size:10px;color:${pakai ? "#fde047" : "#7dd3fc"};font-weight:900;">${pakai ? "✓ Dipakai" : (punya ? "Pakai" : "💎 " + e.dm.toLocaleString("id-ID"))}</div>
          </div>
        </div>`;
      }).join("");
      ov.innerHTML = `<div class="card" style="width:100%;max-width:370px;max-height:82vh;display:flex;flex-direction:column;border-color:rgba(253,230,138,.4);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <div style="display:inline-flex;align-items:center;gap:6px;font-weight:900;font-size:15px;color:#fde68a;">${tokoSvg}<span>Toko Nora</span></div>
          <div style="display:flex;align-items:center;gap:8px;">
            <div class="dm-luxe-pill" onclick="NORA_APP.bukaTopup(true)"><span class="dm-gem">💎</span><span class="dm-digit">${(u.dm || 0).toLocaleString("id-ID")}</span><span class="dm-plus">+</span></div>
            <button onclick="document.getElementById('nora-modal').remove()" style="background:rgba(255,255,255,.08);border:none;color:#cbd5e1;width:28px;height:28px;border-radius:50%;cursor:pointer;">✕</button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px;">
          <button onclick="window._noraTokoTab='border';NORA_APP.bukaToko()" style="background:${tabToko==="border"?"rgba(139,92,246,.3)":"#12101c"};color:${tabToko==="border"?"#fff":"#8e87ad"};border:1px solid ${tabToko==="border"?"#a855f7":"#2d2747"};border-radius:12px;padding:7px;font-weight:800;font-size:12px;cursor:pointer;">Border Avatar</button>
          <button onclick="window._noraTokoTab='entrance';NORA_APP.bukaToko()" style="background:${tabToko==="entrance"?"rgba(244,114,182,.3)":"#12101c"};color:${tabToko==="entrance"?"#fff":"#8e87ad"};border:1px solid ${tabToko==="entrance"?"#f472b6":"#2d2747"};border-radius:12px;padding:7px;font-weight:800;font-size:12px;cursor:pointer;">Efek Masuk</button>
        </div>
        <div style="overflow-y:auto;display:grid;grid-template-columns:repeat(2,1fr);gap:8px;padding-right:2px;">${tabToko === "border" ? bdrHTML : entHTML}</div>
      </div>`;
    },
    topupGratis: async (jml, kembaliKeToko) => {
      const u = getUser(); if (!u || u.id !== "u_1796200208597") return;
      u.dm = (u.dm || 0) + jml; await simpanUser(u);
      if (kembaliKeToko) { window.NORA_APP.bukaTopup(true); return; }
      if (document.getElementById("tp-close-btn")) { window.NORA_APP.bukaTopup(false); return; }
      renderTab("profil");
    },
    beliItem: async (jenis, id, harga, dariTas) => {
      const u = getUser(); if (!u) return;
      if (!u.owned.includes(id)) {
        if ((u.dm || 0) < harga) { noraAlert("Saldo DM Kurang", "Silakan klaim paket <b>Top Up DM Gratis (Beta)</b> di bagian atas Profil.", "💎"); return; }
        u.dm -= harga; u.owned.push(id);
      }
      if (jenis === "border") u.eqBorder = (u.eqBorder === id) ? "" : id;
      if (jenis === "entrance") u.eqEntrance = (u.eqEntrance === id) ? "" : id;
      await simpanUser(u); if (dariTas) window.NORA_APP.bukaTas(); else if (document.getElementById("nora-modal")) window.NORA_APP.bukaToko(); else renderTab("profil");
    },
    bukaMenuRoom: (rmId, mySeat) => {
      const ov = buatModalBase();
      const rm = window._lastRoomObj || {};
      const u = getUser() || {};
      const isHostOrOwn = (rm.hostId === u.id || u.id === "u_1796200208597");
      ov.innerHTML = `<div class="card" style="width:100%;max-width:340px;border-color:rgba(167,139,250,.4);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <span style="font-weight:900;font-size:15px;color:#fde68a;">⚙️ Pengaturan Ruang Obrolan</span>
          <button onclick="document.getElementById('nora-modal').remove()" style="background:rgba(255,255,255,.08);border:none;color:#cbd5e1;width:28px;height:28px;border-radius:50%;cursor:pointer;">✕</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${mySeat ? `<button onclick="document.getElementById('nora-modal').remove();NORA_APP.turunKursi('${rmId}','${mySeat}')" style="width:100%;background:rgba(139,92,246,.22);border:1px solid rgba(167,139,250,.4);color:#e9d5ff;border-radius:12px;padding:11px;font-weight:800;font-size:13px;cursor:pointer;">⬇️ Turun dari Kursi</button>` : ``}
          ${isHostOrOwn ? `<button onclick="document.getElementById('nora-modal').remove();NORA_APP.bukaDaftarBan('${rmId}')" style="width:100%;background:rgba(251,191,36,.15);border:1px solid rgba(251,191,36,.4);color:#fde68a;border-radius:12px;padding:11px;font-weight:800;font-size:13px;cursor:pointer;">🚫 Daftar Warga Diblokir (${Object.keys(rm.kicked || {}).length})</button>` : ``}
          <button onclick="document.getElementById('nora-modal').remove();NORA_APP.minimizeRoom()" style="width:100%;background:rgba(56,189,248,.15);border:1px solid rgba(56,189,248,.4);color:#7dd3fc;border-radius:12px;padding:11px;font-weight:800;font-size:13px;cursor:pointer;">— Perkecil Ruang Obrolan</button>
          <button onclick="document.getElementById('nora-modal').remove();NORA_APP.keluarRoom()" style="width:100%;background:rgba(239,68,68,.22);border:1px solid rgba(239,68,68,.45);color:#fca5a5;border-radius:12px;padding:11px;font-weight:800;font-size:13px;cursor:pointer;">🚪 Keluar dari Room</button>
        </div>
      </div>`;
    },
    minimizeRoom: () => { if (!activeRoomId) return; document.body.classList.remove("in-room-mode"); minimizedRoom = activeRoomId; activeRoomId = null; updateMiniOrb(window._lastRoomObj || { members: { 1: 1 } }); renderTab("beranda"); },
    keluarRoom: async () => {
      const rmId = activeRoomId || minimizedRoom, u = getUser();
      document.body.classList.remove("in-room-mode");
        activeRoomId = null; minimizedRoom = null; updateMiniOrb(null); if (roomPoll) clearInterval(roomPoll); if (window.NORA_RTC) window.NORA_RTC.cleanup();
      if (rmId && u) {
        try {
          const res = await fetch(`${FB_URL}/rooms/${rmId}.json?t=${Date.now()}`, { cache: "no-store" });
          const rm = await res.json();
          if (rm) {
            const mems = { ...(rm.members || {}) }; delete mems[u.id];
            const seats = { ...(rm.seats || {}) };
            for (let k = 1; k <= 6; k++) { if (seats["s" + k]?.id === u.id) { delete seats["s" + k]; await fetch(`${FB_URL}/rooms/${rmId}/seats/s${k}.json`, { method: "DELETE" }); } }
            await fetch(`${FB_URL}/rooms/${rmId}/members/${u.id}.json`, { method: "DELETE" });
            if (Object.keys(mems).length === 0) {
              await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "DELETE" });
            } else {
              const arr = Array.isArray(rm.chats) ? rm.chats : Object.values(rm.chats || {});
              const isHostOut = rm.hostId === u.id;
              arr.push({ sender: "sys", text: isHostOut ? `🔒 Host ${u.nama} keluar sementara (Room terkunci untuk pengunjung baru)` : `👋 ${u.nama} meninggalkan ruang obrolan` });
              const nextRm = { ...rm, members: mems, seats, chats: arr.slice(-35), updatedAt: Date.now() };
              if (isHostOut) nextRm.hostOnline = false;
              await fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(nextRm) });
            }
          }
        } catch (e) {}
      }
      renderTab("room");
    },
    masukRoom: (id) => verifikasiMasukRoom(id), buatRoom: () => bukaFormBuatRoom(), daftarAkun: () => bukaFormDaftar(), refreshProfil: () => renderTab("profil")
  };

  async function renderTab(tab) {
    document.body.classList.remove("in-room-mode");
    document.body.classList.toggle("in-profil-mode", tab === "profil");
    document.body.classList.toggle("in-beranda-mode", tab === "beranda");
    document.body.classList.toggle("in-clean-tab", tab === "chat" || tab === "postingan" || tab === "room");
    document.body.classList.toggle("in-profil-mode", tab === "profil");
    document.body.classList.toggle("in-beranda-mode", tab === "beranda");
    document.body.classList.toggle("in-clean-tab", tab === "chat" || tab === "postingan" || tab === "room");
    activeRoomId = null; if (window._listPoll) clearInterval(window._listPoll); if (!minimizedRoom && roomPoll) clearInterval(roomPoll);
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    const u = getUser();
    if (!u) document.body.classList.add("in-clean-tab");
    animasiAngkaDM((u && u.dm) || 0);
    if (tab === "beranda") {
      mainEl.innerHTML = `<div style="font-weight:900;font-size:14px;margin-bottom:10px;">✨ Jelajah Nora</div><div class="bento-top"><div class="bento-box" onclick="NORA_APP.buatRoom()" style="background:linear-gradient(155deg,#3b2667,#6d4aff);"><div style="font-weight:900;font-size:14.5px;">Nora Aksara</div><div style="font-size:11px;color:#e9d5ff;margin-top:4px;">Match obrolan teks acak berdua</div></div><div class="bento-box" onclick="NORA_APP.buatRoom()" style="background:linear-gradient(155deg,#6b2146,#db5a94);"><div style="font-weight:900;font-size:14.5px;">Nora Nada</div><div style="font-size:11px;color:#fce7f3;margin-top:4px;">Match panggilan suara instan</div></div></div><div class="bento-box" onclick="NORA_APP.buatRoom()" style="background:linear-gradient(135deg,#25203b,#2e264d);border:1px solid rgba(167,139,250,.28);display:flex;align-items:center;justify-content:space-between;"><div><div style="font-weight:900;font-size:14px;">Nora Lingkar</div><div style="font-size:11px;color:#a59ec2;margin-top:2px;">Singgah atau buat ruang obrolan 6 kursi</div></div><span class="btn-soft" style="padding:6px 12px;font-size:11px;">+ Buat</span></div>`;
    } else if (tab === "room") {
      mainEl.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;"><span style="font-weight:900;font-size:15px;">🎙️ Ruang Obrolan Live</span><button class="btn-soft" onclick="NORA_APP.buatRoom()">+ Buat Room</button></div><div id="room-list-slot">${window._cachedRoomsHTML || "<div class=\"card\" style=\"text-align:center;padding:20px;color:#a59ec2;\">Menyinkronkan ruang...</div>"}</div>`;
      const muatDaftarRoom = async () => {
        const slot = document.getElementById("room-list-slot");
        if (!slot || activeRoomId) return;
        try {
          const res = await fetch(`${FB_URL}/rooms.json?t=${Date.now()}`, { cache: "no-store" }), obj = await res.json();
          const nowMs = Date.now(), list = [];
          if (obj) {
            for (const [k, r] of Object.entries(obj)) {
              if (!r || !r.id || !r.judul) continue;
              if (window._noraIsVipHidden && window._noraIsVipHidden("u_1796213310520") && window._noraRoomHasVip && window._noraRoomHasVip(r)) continue;
              if (r.updatedAt && (nowMs - r.updatedAt) > 600000) {
                fetch(`${FB_URL}/rooms/${k}.json`, { method: "DELETE" }).catch(() => {});
                continue;
              }
              list.push(r);
            }
            list.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
          }
          window._cachedRoomsHTML = list.length === 0
            ? `<div class="card" style="text-align:center;padding:24px;">Belum ada room aktif. Tekan <b>+ Buat Room</b>!</div>`
            : list.map(r => { const jml = Math.max(1, Object.keys(r.members || r.seats || {}).length), g = GENRE_CFG[r.genre] || GENRE_CFG.santai; return `<div class="card" onclick="NORA_APP.masukRoom('${r.id}')" style="cursor:pointer;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;"><span style="font-weight:900;font-size:14.5px;">${r.judul}</span><span class="live-badge"><span class="live-dot"></span>👥 ${jml} Online</span></div><div style="font-size:11.5px;color:#a59ec2;margin-bottom:6px;">${r.desc || ""}</div><div style="display:flex;justify-content:space-between;align-items:center;"><span class="genre-pill" style="background:${g.grad};color:#fff;">${g.label}</span><span style="font-size:11px;color:#d8b4fe;">Host: ${r.hostNama}</span></div></div>`; }).join("");
          slot.innerHTML = window._cachedRoomsHTML;
        } catch (e) {}
      };
      await muatDaftarRoom();
      if (window._listPoll) clearInterval(window._listPoll);
      window._listPoll = setInterval(muatDaftarRoom, 3000);
    } else if (tab === "postingan") {
      mainEl.innerHTML = `<div class="card" style="text-align:center;padding:24px;">📝 Feed Postingan Cerita Teks</div>`;
    } else if (tab === "chat") {
      if (!u) { mainEl.innerHTML = `<div style="min-height:66vh;display:flex;align-items:center;justify-content:center;padding:12px;"><div class="card" style="width:100%;max-width:340px;text-align:center;padding:30px 20px;margin:0;border-color:rgba(167,139,250,.28);"><div style="width:58px;height:58px;border-radius:18px;background:linear-gradient(135deg,#8b5cf6,#ec4899);margin:0 auto 14px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 26px rgba(236,72,153,.3);"><svg width="28" height="28" viewBox="0 0 64 64" fill="none"><rect x="12" y="12" width="8" height="40" rx="4" fill="#fff"/><line x1="25" y1="22" x2="25" y2="34" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><line x1="32" y1="20" x2="32" y2="44" stroke="#fff" stroke-width="5" stroke-linecap="round"/><line x1="39" y1="30" x2="39" y2="42" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><rect x="44" y="12" width="8" height="40" rx="4" fill="#fff"/></svg></div><div style="font-weight:900;font-size:17px;color:#f4f1fa;margin-bottom:6px;">Belum Memiliki Akun Nora</div><div style="font-size:13px;color:#a59ec2;line-height:1.45;margin-bottom:16px;">Buat akun warga Nora dalam hitungan detik untuk mulai mengobrol & menjelajah.</div><button class="btn-soft" style="width:100%;padding:12px 18px;font-size:14.5px;" onclick="NORA_APP.daftarAkun()">✨ Daftar Akun Sekarang</button></div></div>`; return; }
      if (window.NORA_APP.renderChatHub) { window.NORA_APP.renderChatHub(u); } else if (window.NORA_CHAT_MOD) { window.NORA_CHAT_MOD.renderChatHub(u); }
    } else if (tab === "profil") {
      if (!u) { mainEl.innerHTML = `<div style="min-height:66vh;display:flex;align-items:center;justify-content:center;padding:12px;"><div class="card" style="width:100%;max-width:340px;text-align:center;padding:30px 20px;margin:0;border-color:rgba(167,139,250,.28);"><div style="width:58px;height:58px;border-radius:18px;background:linear-gradient(135deg,#8b5cf6,#ec4899);margin:0 auto 14px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 26px rgba(236,72,153,.3);"><svg width="28" height="28" viewBox="0 0 64 64" fill="none"><rect x="12" y="12" width="8" height="40" rx="4" fill="#fff"/><line x1="25" y1="22" x2="25" y2="34" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><line x1="32" y1="20" x2="32" y2="44" stroke="#fff" stroke-width="5" stroke-linecap="round"/><line x1="39" y1="30" x2="39" y2="42" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><rect x="44" y="12" width="8" height="40" rx="4" fill="#fff"/></svg></div><div style="font-weight:900;font-size:17px;color:#f4f1fa;margin-bottom:6px;">Belum Memiliki Akun Nora</div><div style="font-size:13px;color:#a59ec2;line-height:1.45;margin-bottom:16px;">Buat akun warga Nora dalam hitungan detik untuk mulai mengobrol & menjelajah.</div><button class="btn-soft" style="width:100%;padding:12px 18px;font-size:14.5px;" onclick="NORA_APP.daftarAkun()">✨ Daftar Akun Sekarang</button></div></div>`; return; }
      if (window.NORA_PROFILE_MOD) { window.NORA_PROFILE_MOD.renderProfil(u); return; }
      const bObj = CAT.BORDERS.find(b => b.id === u.eqBorder);
      mainEl.innerHTML = `<div class="card" style="padding:20px 16px;text-align:center;">
        <div class="${bObj?.cls||""}" style="width:74px;height:74px;border-radius:50%;background:${u.grad};${bObj?.css||"border:2px solid #a78bfa;"}margin:0 auto 12px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;">${u.nama[0]}</div>
        <div style="font-weight:900;font-size:17px;">${u.nama} <span style="font-size:12px;color:#38bdf8;">${u.gender === "Wanita" ? "♀" : "♂"} ${u.umur}</span></div>
        <div style="font-size:11px;color:#a59ec2;margin-top:3px;">ID Warga: ${u.id} <button onclick="NORA_APP.salinIdWarga('${u.id}')" style="background:rgba(139,92,246,.25);border:1px solid #a78bfa;color:#e9d5ff;border-radius:99px;padding:2px 8px;font-size:11px;font-weight:800;cursor:pointer;margin-left:4px;">📋 Salin</button></div>
        <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:10px;">
          <span style="background:rgba(139,92,246,.16);border:1px solid rgba(167,139,250,.32);color:#e9d5ff;font-size:10.5px;font-weight:800;padding:4px 10px;border-radius:99px;">✨ Border: ${bObj ? bObj.nama : "Polos"}</span>
          <span style="background:rgba(56,189,248,.14);border:1px solid rgba(56,189,248,.35);color:#7dd3fc;font-size:10.5px;font-weight:800;padding:4px 10px;border-radius:99px;">🦋 Efek Masuk: ${(CAT.ENTRANCES.find(x => x.id === u.eqEntrance)?.nama) || "Tidak Ada"}</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:15px;">
          <button class="btn-soft" style="padding:9px 4px!important;font-size:12px!important;white-space:nowrap;" onclick="NORA_APP.daftarAkun()">Edit Profil</button>
          <button onclick="NORA_APP.bukaTas()" style="background:rgba(139,92,246,.24);border:1px solid rgba(167,139,250,.5);color:#e9d5ff;border-radius:99px;padding:9px 4px;font-size:12px;font-weight:900;white-space:nowrap;cursor:pointer;">🎒 Tas (${(u.owned||[]).length})</button>
          <button onclick="NORA_APP.bukaToko()" style="background:rgba(253,230,138,.15);border:1px solid rgba(253,230,138,.45);color:#fde68a;border-radius:99px;padding:9px 4px;font-size:12px;font-weight:900;white-space:nowrap;cursor:pointer;">🛍️ Toko</button>
        </div>
      </div>`;
    }
  }
  document.addEventListener("pointerdown", (e) => {
    if (window.NORA_RTC) window.NORA_RTC.unlockAudio();
    const dot = document.createElement("span");
    dot.className = "nora-ripple-dot";
    dot.style.left = e.clientX + "px";
    dot.style.top = e.clientY + "px";
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 500);
    const target = e.target.closest("button,[onclick],.nav-item,.bento-box,.seat-item,.pin-key,.dm-luxe-pill");
    if (target) {
      if (navigator.vibrate) try { navigator.vibrate(14); } catch (err) {}
      target.classList.add("nora-pressed");
      setTimeout(() => target.classList.remove("nora-pressed"), 140);
    }
  }, { passive: true });
  window.addEventListener("pagehide", () => {
    const rmId = activeRoomId, u = getUser();
    if (rmId && u) fetch(`${FB_URL}/rooms/${rmId}.json`, { method: "DELETE", keepalive: true }).catch(()=>{});
  });

  if (typeof initOwnerLink === "function") initOwnerLink();
  renderTab("beranda");
  document.querySelectorAll(".nav-item").forEach(btn => { btn.onclick = () => renderTab(btn.dataset.tab); });
})();




const _noraPingOnline = () => { try { const u = window.NORA_APP && NORA_APP.getUser(); if (u && u.id) fetch(FB_CHAT + "/users/" + u.id + "/lastActive.json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(Date.now()) }).catch(() => {}); } catch (e) {} };
setTimeout(_noraPingOnline, 800);
setInterval(_noraPingOnline, 15000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) _noraPingOnline(); });

window._noraLastTouchPing = 0; document.addEventListener("pointerdown", () => { if (Date.now() - window._noraLastTouchPing > 5000) { window._noraLastTouchPing = Date.now(); _noraPingOnline(); } }, { passive: true }); window.addEventListener("pagehide", () => { const u = window.NORA_APP && NORA_APP.getUser(); if (u && u.id) fetch(FB_CHAT + "/users/" + u.id + "/lastActive.json", { method: "PUT", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify(Date.now() - 65000) }).catch(() => {}); });
