const nora_svg = `<div class="nora-logo-shine" style="position:relative;overflow:hidden;width:44px;height:44px;border-radius:14px;background:linear-gradient(135deg,#8b5cf6,#f472b6);display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 14px rgba(244,114,182,.38);border:1.5px solid rgba(253,230,138,.6);"><svg width="24" height="24" viewBox="0 0 64 64" fill="none"><rect x="12" y="12" width="8" height="40" rx="4" fill="#fff"/><line x1="25" y1="22" x2="25" y2="34" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><line x1="32" y1="20" x2="32" y2="44" stroke="#fff" stroke-width="5" stroke-linecap="round"/><line x1="39" y1="30" x2="39" y2="42" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><rect x="44" y="12" width="8" height="40" rx="4" fill="#fff"/></svg></div>`;
window._noraChatPoll = null;
window._noraPreviewOpen = false;
window._noraChatQuery = "";
window.NORA_CHAT_MOD = {
  salinIdWarga: (id) => {
    try { navigator.clipboard.writeText(id); } catch (e) {}
    NORA_APP.noraAlert("ID Warga Disalin", `ID <b>${id}</b> berhasil disalin ke papan klip!`, "📋");
  },
  renderChatHub: async (u) => {
    if (window._noraChatPoll) { clearInterval(window._noraChatPoll); window._noraChatPoll = null; }
    window.NORA_APP._curU = u;
    const FB = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
    const mainEl = document.getElementById("nora-main");
    if (!mainEl) return;
    mainEl.innerHTML = `
      <div style="position:relative;margin-bottom:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 2px;">
          <button id="ch-menu-btn" style="background:rgba(32,29,48,.9);border:1px solid rgba(167,139,250,.22);color:#f4f1fa;width:36px;height:36px;border-radius:12px;font-size:18px;cursor:pointer;">≡</button>
          <div style="text-align:center;">
            <div style="font-weight:900;font-size:19px;color:#f4f1fa;">Chat</div>
            <div id="ch-prev-btn" style="font-size:12px;color:#f472b6;font-weight:800;cursor:pointer;">${window._noraPreviewOpen ? "Tutup pratinjau teman di Room ▴" : "Yuk intip teman yang di Room! ▾"}</div>
          </div>
          <div style="width:36px;"></div>
        </div>
        <div id="ch-pop" style="display:none;position:absolute;top:44px;left:0;width:230px;background:#1c192b;border:1px solid rgba(167,139,250,.3);border-radius:16px;padding:6px;z-index:80;box-shadow:0 14px 32px rgba(0,0,0,.65);">
          <div id="ch-add" style="padding:11px 12px;border-radius:11px;font-size:13.5px;font-weight:800;cursor:pointer;">➕ Tambahkan teman (ID)</div>
          <div id="ch-src" style="padding:11px 12px;border-radius:11px;font-size:13.5px;font-weight:800;cursor:pointer;">🔍 Mencari obrolan</div>
          <div id="ch-cnt" style="padding:11px 12px;border-radius:11px;font-size:13.5px;font-weight:800;cursor:pointer;">👥 Kontak Warga Nora</div>
          <div id="ch-hlp" style="padding:11px 12px;border-radius:11px;font-size:13.5px;font-weight:800;cursor:pointer;">🎧 Keluhan & Nora Herald</div>
        </div>
        <div id="ch-sbar" style="display:${window._noraChatQuery ? "flex" : "none"};gap:6px;margin-top:8px;">
          <input id="ch-sinp" value="${window._noraChatQuery}" placeholder="Cari nama atau pesan..." style="flex:1;background:#181526;border:1px solid rgba(167,139,250,.35);border-radius:12px;padding:9px 12px;color:#fff;font-size:13.5px;outline:none;">
          <button id="ch-sclr" style="background:rgba(244,114,182,.2);border:1px solid #f472b6;color:#fbcfe8;border-radius:12px;padding:0 12px;font-weight:800;font-size:12px;cursor:pointer;">Tutup</button>
        </div>
        <div id="ch-strip" style="display:${window._noraPreviewOpen ? "flex" : "none"};gap:10px;overflow-x:auto;padding:10px 2px 4px;margin-top:6px;"></div>
      </div>
      <div id="ch-list" style="display:flex;flex-direction:column;gap:4px;"><div style="text-align:center;padding:20px;color:#a59ec2;font-size:13px;">Memuat obrolan...</div></div>`;
    const pop = document.getElementById("ch-pop");
    document.getElementById("ch-menu-btn").onclick = (e) => { e.stopPropagation(); pop.style.display = pop.style.display === "none" ? "block" : "none"; };
    document.addEventListener("click", () => { if (pop) pop.style.display = "none"; }, { once: true });
    document.getElementById("ch-prev-btn").onclick = () => { window._noraPreviewOpen = !window._noraPreviewOpen; window.NORA_APP.renderChatHub(u); };
    document.getElementById("ch-add").onclick = async () => { const ov = NORA_APP.buatModalBase(); ov.innerHTML = `<div class="card" style="width:100%;max-width:340px;border-color:rgba(244,114,182,.45);"><div style="font-weight:900;font-size:16px;margin-bottom:6px;">➕ Tambah Teman via ID</div><div style="font-size:12.5px;color:#a59ec2;margin-bottom:10px;">Masukkan ID Warga tujuan (contoh: <b>u_1796...</b>)</div><input id="nora-add-id" placeholder="Tempel ID Warga..." style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:10px 12px;color:#fff;font-size:14px;outline:none;margin-bottom:12px;"><div style="display:flex;gap:8px;"><button onclick="document.getElementById('nora-modal').remove()" style="flex:1;background:rgba(255,255,255,.08);border:none;color:#cbd5e1;border-radius:12px;padding:10px;font-weight:800;cursor:pointer;">Batal</button><button id="nora-add-go" class="btn-soft" style="flex:1;border-radius:12px;padding:10px;">Mulai Chat</button></div></div>`; document.getElementById("nora-add-go").onclick = async () => { const tid = document.getElementById("nora-add-id").value.trim(); if (!tid) return; let p = { id: tid, nama: tid }; try { const r = await fetch(`${FB}/users/${tid}.json`); const d = await r.json(); if (d && d.nama) p = d; } catch (e) {} ov.remove(); window.NORA_APP.bukaRuangChat(u, p); }; };
    document.getElementById("ch-src").onclick = () => { document.getElementById("ch-sbar").style.display = "flex"; document.getElementById("ch-sinp").focus(); };
    document.getElementById("ch-sinp").oninput = (e) => { window._noraChatQuery = e.target.value.toLowerCase(); window.NORA_CHAT_MOD.muatList(u); };
    document.getElementById("ch-sclr").onclick = () => { window._noraChatQuery = ""; document.getElementById("ch-sbar").style.display = "none"; window.NORA_CHAT_MOD.muatList(u); };
    document.getElementById("ch-cnt").onclick = () => { window._noraChatQuery = ""; window.NORA_CHAT_MOD.muatList(u, true); };
    document.getElementById("ch-hlp").onclick = () => window.NORA_APP.bukaRuangChat(u, { id: "nora_herald", nama: "Nora Herald", isHerald: true });
    if (window._noraPreviewOpen) window.NORA_CHAT_MOD.muatStrip();
    window.NORA_CHAT_MOD.muatList(u);
  }
};
window.NORA_CHAT_MOD.muatStrip = async () => {
  const strip = document.getElementById("ch-strip"); if (!strip) return;
  const FB = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
  try {
    const r = await fetch(`${FB}/rooms.json?t=${Date.now()}`, { cache: "no-store" });
    const rms = Object.values((await r.json()) || {}).filter(x => x && x.id);
    strip.innerHTML = rms.length ? rms.slice(0, 6).map(rm => {
      const s1 = (rm.seats && rm.seats.s1) || { nama: rm.hostNama || "Host", grad: "linear-gradient(135deg,#8b5cf6,#ec4899)" };
      return `<div onclick="NORA_APP.gabungRoom('${rm.id}')" style="min-width:104px;background:rgba(32,29,48,.92);border:1px solid rgba(167,139,250,.25);border-radius:16px;padding:10px 8px;text-align:center;cursor:pointer;flex-shrink:0;"><div style="width:46px;height:46px;border-radius:50%;background:${s1.grad || "#8b5cf6"};margin:0 auto 6px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;color:#fff;border:2px solid #fde68a;">${(s1.nama || "N")[0]}</div><div style="font-size:12.5px;font-weight:900;color:#f4f1fa;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s1.nama || rm.hostNama}</div><div style="font-size:10.5px;color:#f472b6;font-weight:800;margin-top:2px;">🎙️ Gabung Room</div></div>`;
    }).join("") : `<div style="width:100%;text-align:center;font-size:12.5px;color:#a59ec2;padding:10px;background:rgba(32,29,48,.6);border-radius:14px;">Belum ada teman di Room saat ini</div>`;
  } catch (e) {}
};
window.NORA_CHAT_MOD.muatList = async (u) => {
  const wrap = document.getElementById("ch-list"); if (!wrap) return;
  const FB = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
  let users = {}, inbox = {};
  try {
    const [ru, ri] = await Promise.all([fetch(`${FB}/users.json?t=${Date.now()}`, { cache: "no-store" }), fetch(`${FB}/dm_inbox/${u.id}.json?t=${Date.now()}`, { cache: "no-store" })]);
    users = (await ru.json()) || {}; inbox = (await ri.json()) || {};
  } catch (e) {}
  const q = window._noraChatQuery || "";
  const herald = `<div class="chat-row-item" onclick='NORA_APP.bukaRuangChat(NORA_APP._curU,{id:"nora_herald",nama:"Nora Herald",isHerald:true})' style="background:linear-gradient(90deg,rgba(139,92,246,.16),rgba(245,158,11,.1));border:1px solid rgba(253,230,138,.3);"><div class="nora-logo-shine" style="position:relative;overflow:hidden;width:46px;height:46px;border-radius:15px;background:linear-gradient(135deg,#8b5cf6,#f472b6);display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 14px rgba(244,114,182,.38);border:1.5px solid rgba(253,230,138,.6);"><svg width="26" height="26" viewBox="0 0 64 64" fill="none"><rect x="12" y="12" width="8" height="40" rx="4" fill="#fff"/><line x1="25" y1="22" x2="25" y2="34" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><line x1="32" y1="20" x2="32" y2="44" stroke="#fff" stroke-width="5" stroke-linecap="round"/><line x1="39" y1="30" x2="39" y2="42" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><rect x="44" y="12" width="8" height="40" rx="4" fill="#fff"/></svg></div><div style="flex:1;min-width:0;"><div style="display:flex;align-items:center;gap:5px;"><span style="font-weight:900;font-size:15.5px;color:#fde68a;">Nora Herald</span><span style="background:#f59e0b;color:#120d1d;font-size:10px;font-weight:900;padding:1px 5px;border-radius:99px;">✦ RESMI</span></div><div style="font-size:13px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${(inbox["nora_herald"] && inbox["nora_herald"].lastText) || "Utusan Resmi & Bingkisan Kerajaan Nora"}</div></div><div style="font-size:11px;color:#fde68a;font-weight:800;">VIP</div></div>`;
  const ids = new Set([...Object.keys(inbox).filter(k => k !== "nora_herald"), ...Object.keys(users).filter(k => k !== u.id)]);
  let rows = "";
  ids.forEach(pid => {
    const p = users[pid] || { id: pid, nama: (inbox[pid] && inbox[pid].nama) || pid, grad: "linear-gradient(135deg,#8b5cf6,#ec4899)" };
    const last = (inbox[pid] && inbox[pid].lastText) || `ID: ${pid} • Ketuk untuk mulai mengobrol`;
    if (q && !(p.nama || "").toLowerCase().includes(q) && !last.toLowerCase().includes(q) && !pid.toLowerCase().includes(q)) return;
    rows += `<div class="chat-row-item" onclick='NORA_APP.bukaRuangChat(NORA_APP._curU,${JSON.stringify({ id: p.id, nama: p.nama, grad: p.grad || "linear-gradient(135deg,#8b5cf6,#ec4899)" })})'><div style="width:48px;height:48px;border-radius:50%;background:${p.grad || "#8b5cf6"};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:19px;color:#fff;flex-shrink:0;">${(p.nama || "W")[0]}</div><div style="flex:1;min-width:0;"><div style="font-weight:900;font-size:15.5px;color:#f4f1fa;">${p.nama}</div><div style="font-size:13px;color:#a59ec2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${last}</div></div><div style="font-size:12px;color:#f472b6;font-weight:800;">Chat ›</div></div>`;
  });
  wrap.innerHTML = herald + (rows || `<div style="text-align:center;padding:24px 12px;color:#a59ec2;font-size:13.5px;">Belum ada warga lain. Ketuk ikon <b>≡</b> di kiri atas untuk menambah teman lewat ID!</div>`);
};
window.NORA_CHAT_MOD.bukaRuangChat = (u, peer) => {
  if (window._noraChatPoll) { clearInterval(window._noraChatPoll); window._noraChatPoll = null; }
  const FB = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
  const isH = peer.id === "nora_herald" || peer.isHerald;
  const isOwn = new URLSearchParams(location.search).get("owner") === "0904" || u.id === "u_1796200208597";
  const pairId = isH ? `herald_${u.id}` : [u.id, peer.id].sort().join("_");
  const mainEl = document.getElementById("nora-main");
  mainEl.innerHTML = `<div style="display:flex;flex-direction:column;height:calc(100vh - 142px);">
    <div style="display:flex;align-items:center;gap:10px;padding:8px 4px 12px;border-bottom:1px solid rgba(167,139,250,.16);">
      <button id="dm-bk" style="background:rgba(32,29,48,.9);border:1px solid rgba(167,139,250,.25);color:#fff;width:36px;height:36px;border-radius:12px;font-size:18px;cursor:pointer;">‹</button>
      ${isH ? nora_svg : `<div style="width:40px;height:40px;border-radius:50%;background:${peer.grad || "#8b5cf6"};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:17px;color:#fff;">${(peer.nama || "W")[0]}</div>`}
      <div style="flex:1;"><div style="font-weight:900;font-size:16px;color:${isH ? "#fde68a" : "#f4f1fa"};">${peer.nama} ${isH ? "✦" : ""}</div><div id="dm-sub" style="font-size:12px;color:#34d399;font-weight:700;">● Aktif di Nora</div></div>
    </div>
    ${isH && isOwn ? `<div style="background:linear-gradient(135deg,rgba(139,92,246,.22),rgba(245,158,11,.18));border:1px solid rgba(253,230,138,.45);border-radius:14px;padding:10px;margin:8px 0;"><div style="font-size:12.5px;font-weight:900;color:#fde68a;margin-bottom:6px;">👑 Nora Herald — Kirim Hadiah Diamond ke ID</div><div style="display:flex;gap:6px;margin-bottom:6px;"><input id="hr-tid" oninput="NORA_CHAT_MOD.cekTargetHerald(this.value)" placeholder="Tempel ID Warga (u_...)" style="flex:1.3;background:#12101c;border:1px solid #3b335c;border-radius:10px;padding:8px;color:#fff;font-size:13px;outline:none;"><input id="hr-amt" type="number" value="500000" style="flex:1;background:#12101c;border:1px solid #3b335c;border-radius:10px;padding:8px;color:#7dd3fc;font-weight:900;font-size:13px;outline:none;"></div><div id="hr-info" style="font-size:12px;color:#cbd5e1;margin-bottom:7px;padding:4px 6px;background:rgba(18,16,28,.65);border-radius:8px;">Ketik ID Warga untuk melihat Nickname penerima...</div><button type="button" onclick="NORA_CHAT_MOD.kirimHadiahHerald()" id="hr-go" style="width:100%;background:linear-gradient(135deg,#f59e0b,#ec4899);border:none;color:#fff;border-radius:10px;padding:9px;font-weight:900;font-size:13px;cursor:pointer;">🎁 Kirim Pesan Klaim Diamond</button></div>` : ""}
    <div id="dm-box" style="flex:1;overflow-y:auto;padding:12px 4px;display:flex;flex-direction:column;gap:10px;"></div>
    <div id="dm-typ" style="min-height:26px;padding:2px 6px;"></div>
    ${(!isH || isOwn) ? `<div style="display:flex;gap:8px;padding-top:8px;border-top:1px solid rgba(167,139,250,.14);"><input id="dm-inp" placeholder="${isH ? "Tulis info resmi..." : "Ketik pesan ke " + peer.nama + "..."}" style="flex:1;background:#181526;border:1px solid rgba(167,139,250,.32);border-radius:99px;padding:11px 16px;color:#fff;font-size:15px;outline:none;"><button id="dm-snd" class="btn-soft" style="padding:0 18px;font-size:14.5px;">Kirim</button></div>` : `<div style="text-align:center;font-size:12.5px;color:#a59ec2;padding:8px;">Saluran resmi satu arah dari Nora Herald ✦</div>`}
  </div>`;
  document.getElementById("dm-bk").onclick = () => window.NORA_APP.renderChatHub(u);
  if (isH && isOwn) document.getElementById("hr-go").onclick = async () => { const tid = document.getElementById("hr-tid").value.trim(), amt = Number(document.getElementById("hr-amt").value || 0); if (!tid || amt <= 0) return NORA_APP.noraAlert("Data Belum Lengkap", "Isi ID Warga tujuan dan jumlah diamond yang valid.", "⚠️"); const mid = "g_" + Date.now(); await fetch(`${FB}/dm_chats/herald_${tid}/${mid}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: mid, from: "nora_herald", text: `Selamat! Kamu menerima bingkisan resmi sebesar ${amt.toLocaleString("id-ID")} Diamond dari Nora Herald.`, giftDm: amt, claimed: false, ts: Date.now() }) }); await fetch(`${FB}/dm_inbox/${tid}/nora_herald.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lastText: `🎁 Bingkisan ${amt.toLocaleString("id-ID")} 💎 menunggumu!`, ts: Date.now() }) }); NORA_APP.noraAlert("Bingkisan Terkirim!", `Pesan resmi berisi <b>${amt.toLocaleString("id-ID")} 💎</b> telah dikirim ke saluran <b>Nora Herald</b> milik <b>${tid}</b>.`, "🎁"); };
  const inp = document.getElementById("dm-inp"), snd = document.getElementById("dm-snd"); let lp = 0;
  if (inp && snd) {
    inp.oninput = () => { if (!isH && Date.now() - lp > 1800) { lp = Date.now(); fetch(`${FB}/dm_typing/${pairId}/${u.id}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lp) }).catch(() => {}); } };
    const kirim = async () => { const txt = inp.value.trim(); if (!txt) return; inp.value = ""; const mid = "m_" + Date.now(); fetch(`${FB}/dm_typing/${pairId}/${u.id}.json`, { method: "DELETE" }).catch(() => {}); await fetch(`${FB}/dm_chats/${pairId}/${mid}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: mid, from: isH ? "nora_herald" : u.id, text: txt, ts: Date.now() }) }); if (!isH) { const ts = Date.now(); await Promise.all([fetch(`${FB}/dm_inbox/${u.id}/${peer.id}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nama: peer.nama, lastText: txt, ts }) }), fetch(`${FB}/dm_inbox/${peer.id}/${u.id}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nama: u.nama, lastText: txt, ts }) })]); } window.NORA_CHAT_MOD.syncPesan(u, peer, pairId); };
    snd.onclick = kirim; inp.onkeydown = (e) => { if (e.key === "Enter") kirim(); };
  }
  window.NORA_CHAT_MOD.syncPesan(u, peer, pairId);
  window._noraChatPoll = setInterval(() => window.NORA_CHAT_MOD.syncPesan(u, peer, pairId), 2200);
};
window.NORA_CHAT_MOD.klaimDm = async (u, mid, amt) => {
  const FB = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
  const ch = `herald_${u.id}`;
  const r = await fetch(`${FB}/dm_chats/${ch}/${mid}.json?t=${Date.now()}`, { cache: "no-store" });
  const m = await r.json();
  if (!m || m.claimed) return NORA_APP.noraAlert("Sudah Diklaim", "Hadiah diamond ini sudah pernah kamu klaim sebelumnya.", "✅");
  await fetch(`${FB}/dm_chats/${ch}/${mid}.json`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ claimed: true }) });
  u.dm = (u.dm || 0) + Number(amt || 0);
  localStorage.setItem("nora_user_v1", JSON.stringify(u));
  await fetch(`${FB}/users/${u.id}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(u) });
  const dv = document.getElementById("nora-diamond-val"); if (dv) dv.textContent = Number(u.dm).toLocaleString("id-ID");
  NORA_APP.noraAlert("Hadiah Berhasil Diklaim!", `Selamat! Saldo bertambah <b>+${Number(amt).toLocaleString("id-ID")} 💎 Diamond</b>.`, "🎉");
  window.NORA_CHAT_MOD.syncPesan(u, { id: "nora_herald", nama: "Nora Herald", isHerald: true }, ch);
};
window.NORA_CHAT_MOD.syncPesan = async (u, peer, pairId) => {
  const box = document.getElementById("dm-box"), tRow = document.getElementById("dm-typ"), sub = document.getElementById("dm-sub");
  if (!box) return;
  const FB = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
  const isH = peer.id === "nora_herald" || peer.isHerald;
  try {
    const [rm, rt] = await Promise.all([fetch(`${FB}/dm_chats/${pairId}.json?t=${Date.now()}`, { cache: "no-store" }), isH ? Promise.resolve(null) : fetch(`${FB}/dm_typing/${pairId}/${peer.id}.json?t=${Date.now()}`, { cache: "no-store" })]);
    const msgs = Object.values((await rm.json()) || {}).sort((a, b) => (a.ts || 0) - (b.ts || 0));
    const typ = rt ? ((Date.now() - Number((await rt.json()) || 0)) < 3500) : false;
    if (tRow) tRow.innerHTML = typ ? `<div style="display:inline-flex;align-items:center;gap:8px;"><div class="nora-typing-dots"><span></span><span></span><span></span></div><span style="font-size:12.5px;color:#f472b6;font-weight:800;">${peer.nama} sedang mengetik...</span></div>` : "";
    if (sub && !isH) { sub.textContent = typ ? "✍️ Sedang mengetik..." : "● Aktif di Nora"; sub.style.color = typ ? "#f472b6" : "#34d399"; }
    const prev = Number(box.dataset.cnt || 0);
    box.innerHTML = msgs.length ? msgs.map(m => {
      const mine = m.from === u.id;
      const jam = m.ts ? new Date(m.ts).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "";
      const gBtn = m.giftDm ? (m.claimed ? `<div style="margin-top:8px;padding:7px;border-radius:10px;background:rgba(52,211,153,.16);border:1px solid #34d399;color:#6ee7b7;font-size:12.5px;font-weight:900;text-align:center;">✅ Sudah Diklaim (+${Number(m.giftDm).toLocaleString("id-ID")} 💎)</div>` : `<button onclick="NORA_CHAT_MOD.klaimDm(NORA_APP._curU,'${m.id}',${m.giftDm})" style="width:100%;margin-top:8px;padding:9px;border-radius:10px;background:linear-gradient(135deg,#f59e0b,#ec4899);border:none;color:#fff;font-size:13.5px;font-weight:900;cursor:pointer;">🎁 Klaim ${Number(m.giftDm).toLocaleString("id-ID")} 💎 Diamond</button>`) : "";
      return `<div style="display:flex;flex-direction:column;align-items:${mine ? "flex-end" : "flex-start"};"><div style="max-width:80%;padding:10px 14px;border-radius:${mine ? "18px 18px 4px 18px" : "18px 18px 18px 4px"};background:${mine ? "linear-gradient(135deg,#8b5cf6,#ec4899)" : (isH ? "linear-gradient(135deg,#251d3a,#352136)" : "#1f1c30")};border:1px solid ${mine ? "rgba(255,255,255,.18)" : (isH ? "rgba(253,230,138,.45)" : "rgba(167,139,250,.2)")};color:#fff;font-size:15px;line-height:1.4;"><div>${m.text}</div>${gBtn}<div style="font-size:11px;opacity:.72;text-align:right;margin-top:4px;">${jam}</div></div></div>`;
    }).join("") : `<div style="text-align:center;color:#a59ec2;font-size:14px;margin-top:30px;">Mulai obrolan hangat dengan <b>${peer.nama}</b> 👋</div>`;
    if (msgs.length !== prev) { box.dataset.cnt = msgs.length; box.scrollTop = box.scrollHeight; }
  } catch (e) {}
};
Object.assign(window.NORA_APP, window.NORA_CHAT_MOD);
window.NORA_CHAT_MOD._hrTargetUser = null;
window.NORA_CHAT_MOD.cekTargetHerald = async (val) => {
  const info = document.getElementById("hr-info"), tid = (val || "").trim();
  window.NORA_CHAT_MOD._hrTargetUser = null;
  if (!info) return;
  if (tid.length < 4) { info.innerHTML = "Ketik ID Warga untuk melihat Nickname penerima..."; return; }
  info.innerHTML = "⏳ Mencari Nickname warga...";
  const FB = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
  try {
    const r = await fetch(`${FB}/users/${tid}.json?t=${Date.now()}`, { cache: "no-store" });
    const d = await r.json();
    if (d && d.nama) { window.NORA_CHAT_MOD._hrTargetUser = d; info.innerHTML = `<span style="color:#34d399;font-weight:900;">✅ Penerima: ${d.nama}</span> <span style="color:#7dd3fc;">(Saldo: ${Number(d.dm || 0).toLocaleString("id-ID")} 💎)</span>`; }
    else { info.innerHTML = `<span style="color:#fb7185;font-weight:800;">❌ ID Warga tidak ditemukan</span>`; }
  } catch (e) { info.innerHTML = "⚠️ Gagal mengecek ID"; }
};
window.NORA_CHAT_MOD.kirimHadiahHerald = async () => {
  const tid = (document.getElementById("hr-tid")?.value || "").trim(), amt = Number(document.getElementById("hr-amt")?.value || 0);
  if (!tid || amt <= 0) return NORA_APP.noraAlert("Data Belum Lengkap", "Masukkan ID Warga tujuan dan jumlah diamond yang valid.", "⚠️");
  const FB = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
  let target = window.NORA_CHAT_MOD._hrTargetUser;
  if (!target || target.id !== tid) { try { const r = await fetch(`${FB}/users/${tid}.json?t=${Date.now()}`, { cache: "no-store" }); target = await r.json(); } catch (e) {} }
  if (!target || !target.nama) return NORA_APP.noraAlert("ID Tidak Ditemukan", `Warga dengan ID <b>${tid}</b> belum terdaftar.`, "❌");
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = `<div class="card" style="width:100%;max-width:350px;border-color:rgba(253,230,138,.55);box-shadow:0 14px 36px rgba(245,158,11,.28);text-align:center;">
    <div style="display:inline-block;background:rgba(245,158,11,.18);border:1px solid #f59e0b;color:#fde68a;font-size:10.5px;font-weight:900;padding:3px 10px;border-radius:99px;letter-spacing:.6px;margin-bottom:8px;">🛡️ VERIFIKASI 2 LANGKAH OWNER</div>
    <div style="font-weight:900;font-size:16.5px;color:#f4f1fa;">Otorisasi Pengiriman Berlian</div>
    <div style="background:#12101c;border:1px solid #322b4d;border-radius:14px;padding:11px;margin:10px 0;text-align:left;">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:9px;padding-bottom:8px;border-bottom:1px dashed #2e284a;">
        <div style="width:38px;height:38px;border-radius:50%;background:${target.grad || "linear-gradient(135deg,#8b5cf6,#ec4899)"};display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff;">${target.nama[0]}</div>
        <div><div style="font-weight:900;font-size:14.5px;color:#fff;">${target.nama}</div><div style="font-size:11px;color:#a59ec2;">${tid}</div></div>
      </div>
      <div style="background:rgba(56,189,248,.1);border:1px solid rgba(56,189,248,.35);border-radius:10px;padding:8px 10px;text-align:center;">
        <div style="font-size:11px;color:#a59ec2;font-weight:800;margin-bottom:2px;">TOTAL BINGKISAN DIKIRIM</div>
        <div style="font-size:20px;font-weight:900;color:#7dd3fc;text-shadow:0 0 10px rgba(56,189,248,.45);">💎 ${amt.toLocaleString("id-ID")} DM</div>
        <div style="font-size:11px;color:#94a3b8;margin-top:2px;">Saldo penerima: ${Number(target.dm || 0).toLocaleString("id-ID")} → <b style="color:#34d399;">${(Number(target.dm || 0) + amt).toLocaleString("id-ID")} 💎</b></div>
      </div>
    </div>
    <div style="font-size:12px;color:#cbd5e1;margin-bottom:6px;">Masukkan <b>4 Digit PIN Otorisasi Owner</b> untuk menyegel & mengirim:</div>
    <input id="hr-2fa-pin" type="password" inputmode="numeric" maxlength="4" placeholder="• • • •" style="width:140px;text-align:center;letter-spacing:8px;font-size:20px;font-weight:900;background:#12101c;border:1.5px solid #f59e0b;border-radius:12px;padding:8px;color:#fde68a;outline:none;margin-bottom:12px;">
    <div style="display:flex;gap:8px;"><button onclick="document.getElementById('nora-modal').remove()" style="flex:1;background:rgba(255,255,255,.08);border:none;color:#cbd5e1;border-radius:12px;padding:10px;font-weight:800;cursor:pointer;">Batal</button><button id="hr-2fa-ok" style="flex:1.4;background:linear-gradient(135deg,#f59e0b,#ec4899);border:none;color:#fff;border-radius:12px;padding:10px;font-weight:900;font-size:13px;cursor:pointer;">🔐 Sahkan & Kirim</button></div>
  </div>`;
  document.getElementById("hr-2fa-pin").focus();
  document.getElementById("hr-2fa-ok").onclick = async () => {
    if (document.getElementById("hr-2fa-pin").value.trim() !== "0904") { const i = document.getElementById("hr-2fa-pin"); i.style.borderColor = "#ef4444"; i.value = ""; i.style.animation = "pinShake .35s"; setTimeout(() => i.style.animation = "", 360); return; }
    ov.remove(); const mid = "g_" + Date.now();
    await fetch(`${FB}/dm_chats/herald_${tid}/${mid}.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: mid, from: "nora_herald", text: `Halo ${target.nama}! Kamu menerima bingkisan resmi sebesar ${amt.toLocaleString("id-ID")} Diamond dari Nora Herald.`, giftDm: amt, claimed: false, ts: Date.now() }) });
    await fetch(`${FB}/dm_inbox/${tid}/nora_herald.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lastText: `🎁 Bingkisan ${amt.toLocaleString("id-ID")} 💎 menunggumu!`, ts: Date.now() }) });
    NORA_APP.noraAlert("Segel Disahkan & Terkirim!", `Bingkisan resmi <b>${amt.toLocaleString("id-ID")} 💎</b> telah masuk ke saluran <b>Nora Herald</b> milik <b>${target.nama}</b>.`, "👑");
  };
};
Object.assign(window.NORA_APP, window.NORA_CHAT_MOD);
