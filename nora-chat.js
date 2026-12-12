if (!document.getElementById("nora-ce-ph-css")) { const s = document.createElement("style"); s.id = "nora-ce-ph-css"; s.textContent = "#dm-inp:empty::before{content:attr(data-ph);color:#8b84a8;pointer-events:none;}"; document.head.appendChild(s); }
window._noraRenderPeerSub = (peerId, act) => {
  const sub = document.getElementById("dm-sub");
  if (!sub || peerId === "nora_herald") return;
  const dSec = act ? Math.floor((Date.now() - Number(act)) / 1000) : 999999;
  const isOn = dSec < 55;
  window._noraPeerOn = window._noraPeerOn || {};
  window._noraPeerOn[peerId] = isOn;
  const jamSt = act ? new Date(Number(act)).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "";
  sub.textContent = isOn ? "● Online" : (act ? "Terakhir dilihat pukul " + jamSt : "Offline");
  sub.style.color = isOn ? "#34d399" : "#94a3b8";
};
if (localStorage.getItem("nora_cache_v") !== "277") { Object.keys(localStorage).forEach(k => { if (k.startsWith("nora_dm_room_") || k.startsWith("nora_dm_sig_")) localStorage.removeItem(k); }); localStorage.setItem("nora_cache_v", "277"); }
window._noraScrollChatBottom = (el) => { if (!el) return; const go = () => { el.scrollTop = el.scrollHeight + 9999; }; go(); requestAnimationFrame(go); setTimeout(go, 90); setTimeout(go, 240); el.querySelectorAll("img").forEach(im => { if (!im.complete) im.addEventListener("load", go, { once: true }); }); };
window._noraTickSvg = (st) => st === "read" ? `<svg width="15" height="11" viewBox="0 0 18 12" fill="none" stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;"><polyline points="1.5 6.5 5 10 11.5 2.5"/><polyline points="6.5 6.5 10 10 16.5 2.5"/></svg>` : (st === "deliv" ? `<svg width="15" height="11" viewBox="0 0 18 12" fill="none" stroke="rgba(255,255,255,0.58)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;"><polyline points="1.5 6.5 5 10 11.5 2.5"/><polyline points="6.5 6.5 10 10 16.5 2.5"/></svg>` : `<svg width="12" height="11" viewBox="0 0 14 12" fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;"><polyline points="2 6.5 5.5 10 12 2.5"/></svg>`);
window._noraRecentSent = window._noraRecentSent || {}; window._noraPendingDelPeers = window._noraPendingDelPeers || {};
window._noraSyncLobbyRow = (u, pid, pv, ts, st) => { delete window._noraPendingDelPeers[pid]; window._noraRecentSent[pid] = { lastText: pv, lastFrom: u.id, ts }; const cl = document.getElementById("ch-list"), r = cl?.querySelector(`.chat-row-item[data-pid="${pid}"]`); if (!r) return; const sub = r.querySelector(".ch-last-txt"), tm = r.querySelector(".ch-tm-txt"), bdg = r.querySelector(".ch-r-sub"); if (sub) { sub.textContent = pv; sub.style.fontStyle = "normal"; sub.style.color = "#a59ec2"; } if (tm) tm.textContent = new Date(ts).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }); if (bdg) bdg.innerHTML = window._noraTickSvg(st || "sent"); const hr = cl.querySelector(`.chat-row-item[data-pid="nora_herald"]`); if (hr && hr.nextElementSibling !== r) hr.insertAdjacentElement("afterend", r); try { localStorage.setItem("nora_chat_cache_" + u.id, cl.innerHTML); } catch (e) {} };
window._noraBumpInbox = async (toUid, fromId, fromName, lastText, ts) => { await fetch(`${FB_CHAT}/dm_inbox/${toUid}/${fromId}.json`, { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ nama: fromName, lastText, ts, unread: { ".sv": { "increment": 1 } } }) }).catch(() => {}); };
window._noraRoomHasVip = (rm) => { if (!rm) return false; const vip = "u_1796213310520"; const seats = Object.values(rm.seats || {}); return rm.hostId === vip || !!(rm.members && rm.members[vip]) || seats.some(s => s && s.id === vip); };
window._noraIsVipHidden = (tid) => { if (tid !== "u_1796213310520") return false; let u = (window.NORA_APP && NORA_APP._curU) || null; if (!u || !u.id) { try { u = JSON.parse(localStorage.getItem("nora_user_profile_v1") || "null"); } catch (e) {} } u = u || {}; const myIds = new Set(["u_1796200208597","u_1796198364148_861","u_1796200076695","u_1796216024962","u_1796450700006","u_1796663060331","u_1796213310520"]); const isOwn = new URLSearchParams(location.search).get("owner") === "0904" || myIds.has(u.id); return !isOwn; };
const FB_CHAT = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
const nora_svg = `<div class="nora-logo-shine" style="position:relative;overflow:hidden;width:46px;height:46px;border-radius:14px;background:linear-gradient(135deg,#8b5cf6,#f472b6);display:flex;align-items:center;justify-content:center;flex-shrink:0;border:1.5px solid rgba(253,230,138,.6);"><svg width="24" height="24" viewBox="0 0 64 64" fill="none"><rect x="12" y="12" width="8" height="40" rx="4" fill="#fff"/><line x1="25" y1="22" x2="25" y2="34" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><line x1="32" y1="20" x2="32" y2="44" stroke="#fff" stroke-width="5" stroke-linecap="round"/><line x1="39" y1="30" x2="39" y2="42" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/><rect x="44" y="12" width="8" height="40" rx="4" fill="#fff"/></svg></div>`;
window._noraChatPoll = null;
window._noraPreviewOpen = false;
window._noraChatQuery = "";
window.NORA_CHAT_MOD = {
  _hrTargetUser: null,
  _formatOnline: (ts) => {
    if (!ts) return "Offline";
    const d = Math.floor((Date.now() - Number(ts)) / 1000);
    if (d < 45) return "● Online";
    const m = Math.floor(d / 60);
    if (m < 1) return "Online baru saja";
    if (m < 60) return `Online ${m} menit yang lalu`;
    const j = Math.floor(m / 60);
    return j < 24 ? `Online ${j} jam yang lalu` : `Online ${Math.floor(j / 24)} hari yang lalu`;
  },
  salinIdWarga: (id) => {
    try { navigator.clipboard.writeText(id); } catch (e) {}
    NORA_APP.noraAlert("ID Warga Disalin", `ID <b>${id}</b> berhasil disalin!`, "📋");
  }
};
window.NORA_CHAT_MOD.renderChatHub = async (u) => {
  if (window._noraChatPoll) { clearInterval(window._noraChatPoll); window._noraChatPoll = null; } if (window._noraChatStream) { try { window._noraChatStream.close(); } catch (e) {} window._noraChatStream = null; } if (window._noraStatusStream) { try { window._noraStatusStream.close(); } catch (e) {} window._noraStatusStream = null; }
  document.querySelectorAll(".nora-chat-screen").forEach(e => e.remove());
  window.NORA_APP._curU = u;
  const mainEl = document.getElementById("nora-main");
  if (!mainEl) return;
  mainEl.innerHTML = `<div style="position:relative;margin-bottom:12px;">
    <div style="display:flex;align-items:center;justify-content:space-between;padding:4px 2px;">
      <button id="ch-menu-btn" style="background:rgba(32,29,48,.9);border:1px solid rgba(167,139,250,.22);color:#f4f1fa;width:38px;height:38px;border-radius:12px;font-size:20px;cursor:pointer;">≡</button>
      <div style="text-align:center;">
        <div style="font-weight:900;font-size:20px;color:#f4f1fa;">Chat</div>
        <div id="ch-prev-btn" style="font-size:13px;color:#f472b6;font-weight:800;cursor:pointer;">${window._noraPreviewOpen ? "Tutup pratinjau teman di Room ▴" : "Yuk intip teman yang di Room! ▾"}</div>
      </div><div style="width:38px;"></div>
    </div>
    <div id="ch-pop" style="display:none;position:absolute;top:46px;left:0;width:235px;background:#1c192b;border:1px solid rgba(167,139,250,.3);border-radius:16px;padding:6px;z-index:80;">
      <div id="ch-add" style="padding:11px;font-size:14.5px;font-weight:800;cursor:pointer;"><span style="display:inline-flex;align-items:center;gap:8px;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2"><circle cx="9" cy="8" r="3.5" fill="rgba(56,189,248,.2)"/><path d="M3 19c0-3.3 2.7-6 6-6s6 2.7 6 6"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="16" y1="11" x2="22" y2="11"/></svg> Tambahkan teman (ID)</span></div>
      <div id="ch-src" style="padding:11px;font-size:14.5px;font-weight:800;cursor:pointer;"><span style="display:inline-flex;align-items:center;gap:8px;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="2.2"><circle cx="11" cy="11" r="7" fill="rgba(192,132,252,.18)"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg> Mencari obrolan</span></div>
      <div id="ch-hlp" style="padding:11px;font-size:14.5px;font-weight:800;cursor:pointer;"><span style="display:inline-flex;align-items:center;gap:8px;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fde68a" stroke-width="2.2"><path d="M12 2l8 4v6c0 5.2-3.4 9.7-8 11-4.6-1.3-8-5.8-8-11V6l8-4z" fill="rgba(253,230,138,.2)"/></svg> Keluhan & Nora Herald <span style="font-size:9.5px;font-weight:800;padding:1px 6px;border-radius:99px;background:rgba(251,191,36,.16);border:1px solid rgba(251,191,36,.38);color:#fde68a;">Dalam Pengembangan</span></span></div>
    </div>
    <div id="ch-sbar" style="display:${window._noraChatQuery ? "flex" : "none"};gap:6px;margin-top:8px;">
      <input id="ch-sinp" value="${window._noraChatQuery}" placeholder="Cari nama atau pesan..." style="flex:1;background:#181526;border:1px solid rgba(167,139,250,.35);border-radius:12px;padding:10px;color:#fff;font-size:14.5px;outline:none;">
      <button id="ch-sclr" style="background:rgba(244,114,182,.2);border:1px solid #f472b6;color:#fbcfe8;border-radius:12px;padding:0 12px;font-weight:800;font-size:13px;">Tutup</button>
    </div>
    <div id="ch-strip" style="display:${window._noraPreviewOpen ? "flex" : "none"};gap:10px;overflow-x:auto;padding:10px 2px 4px;"></div>
  </div><div id="ch-list" style="display:flex;flex-direction:column;gap:4px;">${localStorage.getItem("nora_chat_cache_" + u.id) || '<div style="text-align:center;padding:20px;color:#a59ec2;font-size:14px;">Memuat obrolan...</div>'}</div>`;
  const pop = document.getElementById("ch-pop");
  document.getElementById("ch-menu-btn").onclick = (e) => { e.stopPropagation(); pop.style.display = pop.style.display === "none" ? "block" : "none"; };
  document.addEventListener("click", () => { if (pop) pop.style.display = "none"; }, { once: true });
  document.getElementById("ch-prev-btn").onclick = () => { window._noraPreviewOpen = !window._noraPreviewOpen; const pb = document.getElementById("ch-prev-btn"), st = document.getElementById("ch-strip"); if (pb) pb.textContent = window._noraPreviewOpen ? "Tutup pratinjau teman di Room ▴" : "Yuk intip teman yang di Room! ▾"; if (st) { st.style.display = window._noraPreviewOpen ? "flex" : "none"; if (window._noraPreviewOpen) { if (!st.innerHTML) st.innerHTML = '<div style="width:100%;text-align:center;font-size:13px;color:#a59ec2;padding:10px;">Memuat teman di Room...</div>'; NORA_CHAT_MOD.muatStrip(); } } };
  document.getElementById("ch-add").onclick = () => { const ov = NORA_APP.buatModalBase(); ov.innerHTML = `<div class="card" style="width:100%;max-width:340px;"><div style="font-weight:900;font-size:17px;margin-bottom:6px;">➕ Tambah Teman via ID</div><input id="nora-add-id" placeholder="Tempel ID Warga..." style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:11px;color:#fff;font-size:15px;margin:8px 0 12px;"><div style="display:flex;gap:8px;"><button onclick="document.getElementById('nora-modal').remove()" style="flex:1;background:rgba(255,255,255,.08);border:none;color:#cbd5e1;border-radius:12px;padding:10px;font-weight:800;">Batal</button><button id="nora-add-go" class="btn-soft" style="flex:1;border-radius:12px;">Mulai Chat</button></div></div>`; document.getElementById("nora-add-go").onclick = async () => { const tid = document.getElementById("nora-add-id").value.trim(); if (!tid || tid === u.id) return; if (window._noraIsVipHidden(tid)) { ov.remove(); return NORA_APP.noraAlert("Tidak Ditemukan", "ID warga tidak ditemukan atau bersifat privat.", "🔒"); } let p = { id: tid, nama: tid }; try { const r = await fetch(`${FB_CHAT}/users/${tid}.json`); const d = await r.json(); if (d && d.nama) p = d; } catch (e) {} ov.remove(); NORA_APP.bukaRuangChat(u, p); }; };
  document.getElementById("ch-src").onclick = () => { document.getElementById("ch-sbar").style.display = "flex"; document.getElementById("ch-sinp").focus(); };
  document.getElementById("ch-sinp").oninput = (e) => { window._noraChatQuery = e.target.value.toLowerCase(); NORA_CHAT_MOD.muatList(u); };
  document.getElementById("ch-sclr").onclick = () => { window._noraChatQuery = ""; document.getElementById("ch-sbar").style.display = "none"; NORA_CHAT_MOD.muatList(u); };
  document.getElementById("ch-hlp").onclick = () => NORA_APP.noraAlert("Keluhan & Bantuan", "Fitur layanan keluhan & pusat bantuan di tab Chat saat ini sedang <b>Dalam Pengembangan</b>.", "🎧");
  if (window._noraPreviewOpen) NORA_CHAT_MOD.muatStrip();
  NORA_CHAT_MOD.muatList(u);
};
window.NORA_CHAT_MOD.muatStrip = async () => {
  const strip = document.getElementById("ch-strip"); if (!strip) return;
  try {
    const r = await fetch(`${FB_CHAT}/rooms.json?t=${Date.now()}`, { cache: "no-store" });
    const rms = Object.values((await r.json()) || {}).filter(x => x && x.id && !(window._noraIsVipHidden("u_1796213310520") && window._noraRoomHasVip(x)));
    strip.innerHTML = rms.length ? rms.slice(0, 6).map(rm => {
      const s1 = (rm.seats && rm.seats.s1) || { nama: rm.hostNama || "Host", grad: "#8b5cf6" };
      return `<div onclick="NORA_APP.masukRoom('${rm.id}')" style="min-width:108px;background:rgba(32,29,48,.92);border:1px solid rgba(167,139,250,.25);border-radius:16px;padding:10px 8px;text-align:center;cursor:pointer;flex-shrink:0;"><div style="width:46px;height:46px;border-radius:50%;background:${s1.grad || "#8b5cf6"};margin:0 auto 6px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;color:#fff;border:2px solid #fde68a;">${(s1.nama || "N")[0]}</div><div style="font-size:13.5px;font-weight:900;color:#f4f1fa;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s1.nama || rm.hostNama}</div><div style="font-size:11.5px;color:#f472b6;font-weight:800;margin-top:2px;">🎙️ Gabung</div></div>`;
    }).join("") : `<div style="width:100%;text-align:center;font-size:13.5px;color:#a59ec2;padding:10px;background:rgba(32,29,48,.6);border-radius:14px;">Belum ada teman di Room saat ini</div>`;
  } catch (e) {}
};
window.NORA_CHAT_MOD.muatList = async (u) => {
  const wrap = document.getElementById("ch-list"); if (!wrap) return;
  const cKey = "nora_chat_cache_" + u.id;
  if (localStorage.getItem(cKey) && wrap.innerHTML.includes("Memuat obrolan...")) { wrap.innerHTML = localStorage.getItem(cKey); }
  if (window.NORA_CHAT_ACT && !wrap.dataset.heldBound) { wrap.dataset.heldBound = "1"; wrap.querySelectorAll(".chat-row-item[data-pid]").forEach(row => NORA_CHAT_ACT._bindHold(row, () => NORA_CHAT_ACT.bukaOpsiLobi(row.dataset.pid, row.dataset.pnama, row))); }
  if (window._noraLoadingList) return; window._noraLoadingList = true;
  const isOwn = new URLSearchParams(location.search).get("owner") === "0904";
  const selfIds = new Set([u.id, ...(isOwn ? ["u_1796200208597"] : []), ...(window._noraIsVipHidden("u_1796213310520") ? ["u_1796213310520"] : [])]);
  let users = {}, inbox = {};
  try {
    const [ru, ri] = await Promise.all([fetch(`${FB_CHAT}/users.json?t=${Date.now()}`, { cache: "no-store" }), fetch(`${FB_CHAT}/dm_inbox/${u.id}.json?t=${Date.now()}`, { cache: "no-store" })]);
    users = (await ru.json()) || {}; inbox = (await ri.json()) || {}; Object.entries(window._noraRecentSent || {}).forEach(([k, v]) => { if (v && !window._noraPendingDelPeers?.[k] && (!inbox[k] || Number(v.ts) >= Number(inbox[k].ts || 0))) inbox[k] = Object.assign({}, inbox[k] || {}, v); }); Object.keys(window._noraPendingDelPeers || {}).forEach(k => { delete inbox[k]; });
  } catch (e) {}
  const q = window._noraChatQuery || "", myGen = (u.gender || "").toLowerCase(), hrUnrd = Number((inbox["nora_herald"] && inbox["nora_herald"].unread) || 0);
  var hrTs = inbox["nora_herald"]?.ts ? new Date(Number(inbox["nora_herald"].ts)).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "";
  const herald = `<div class="chat-row-item" data-pid="nora_herald" onclick='NORA_APP.bukaRuangChat(NORA_APP._curU,{id:"nora_herald",nama:"Nora Herald",isHerald:true})' style="background:linear-gradient(90deg,rgba(139,92,246,.16),rgba(245,158,11,.1));border:1px solid rgba(253,230,138,.3);">${nora_svg}<div style="flex:1;min-width:0;"><div style="display:flex;align-items:center;gap:6px;"><span style="font-weight:900;font-size:16.5px;color:#fde68a;">Nora Herald</span><span title="Verified" style="display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;flex-shrink:0;margin-left:1px;"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="#0095F6" d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg></span></div><div style="font-size:14px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;">${(inbox["nora_herald"] && inbox["nora_herald"].lastText) || "Utusan Resmi & Bingkisan Kerajaan Nora"}</div></div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;">${hrTs ? `<span style="font-size:11px;font-weight:700;color:#94a3b8;">${hrTs}</span>` : ""}${hrUnrd > 0 ? `<span class="nora-row-badge">${hrUnrd > 99 ? "99+" : hrUnrd}</span>` : ""}</div></div>`;
  const pins = JSON.parse(localStorage.getItem("nora_pin_" + u.id) || "[]"), mutes = JSON.parse(localStorage.getItem("nora_mute_" + u.id) || "[]"), archs = JSON.parse(localStorage.getItem("nora_arch_" + u.id) || "[]"), dels = JSON.parse(localStorage.getItem("nora_del_chat_" + u.id) || "[]"), delMap = JSON.parse(localStorage.getItem("nora_del_map_" + u.id) || "{}");
  let delChanged = false;
  [...dels, ...Object.keys(delMap)].forEach(dp => {
    const dTs = Number(delMap[dp] || 0);
    if (inbox[dp] && dTs > 0 && Number(inbox[dp].ts || 0) > dTs) { delete delMap[dp]; delChanged = true; }
    else if (inbox[dp]) { delete inbox[dp]; fetch(`${FB_CHAT}/dm_inbox/${u.id}/${dp}.json`, { method: "DELETE", keepalive: true }).catch(() => {}); }
  });
  if (delChanged) try { localStorage.setItem("nora_del_map_" + u.id, JSON.stringify(delMap)); } catch (e) {}
  const validInbKeys = Object.keys(inbox).filter(k => k !== "nora_herald" && !selfIds.has(k) && inbox[k] && (inbox[k].lastText || inbox[k].ts)); const ids = [...new Set([...validInbKeys, ...Object.keys(users).filter(k => !selfIds.has(k))])].sort((a, b) => ((pins.includes(b) ? 1 : 0) - (pins.includes(a) ? 1 : 0)) || (Number(inbox[b]?.ts || 0) - Number(inbox[a]?.ts || 0)));
  let rows = "", archRows = "", archCnt = 0;
  ids.forEach(pid => {
    if (!pid || pid === "u" || pid.length < 4) { if (inbox[pid]) fetch(`${FB_CHAT}/dm_inbox/${u.id}/${pid}.json`, { method: "DELETE" }).catch(() => {}); return; }
    if (selfIds.has(pid) || window._noraPendingDelPeers?.[pid] || ((dels.includes(pid) || delMap[pid]) && !inbox[pid] && !q)) return;
    const p = users[pid] || { id: pid, nama: (inbox[pid] && inbox[pid].nama) || pid, grad: "#8b5cf6" };
    if ((p.nama || "").toLowerCase() === (u.nama || "").toLowerCase() && !inbox[pid]) return;
    const adaChat = !!inbox[pid], pGen = (p.gender || "").toLowerCase();
    if (!adaChat && u.id === "u_1796213310520" && pid !== "u_1796200208597") return;
    if (!adaChat && myGen && pGen && pGen === myGen) return;
    const unrd = Number((inbox[pid] && inbox[pid].unread) || 0); const last = (inbox[pid] && inbox[pid].lastText) || "Ketuk untuk menyapa 👋";
    if (q && !(p.nama || "").toLowerCase().includes(q) && !last.toLowerCase().includes(q) && !pid.toLowerCase().includes(q)) return;
    const isW = p.gender === "Wanita";
    const gBadge = p.gender ? `<span style="font-size:12px;font-weight:800;padding:1px 7px;border-radius:99px;background:${isW ? "rgba(244,114,182,.18)" : "rgba(56,189,248,.16)"};color:${isW ? "#f472b6" : "#38bdf8"};">${isW ? "♀" : "♂"} ${p.umur || ""}</span>` : "";
      var rowTs = inbox[pid]?.ts ? new Date(Number(inbox[pid].ts)).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : ""; var isPulledLast = last.includes("Pesan ini telah ditarik"); var isPhotoLast = /^🖼️|^📷/.test(last) || last === "Foto" || last.startsWith("Foto:") || last.includes("Foto Sekali Lihat"); var cleanLast = last.replace(/^(🚫|🖼️|📷)\s*/, ""); var photoSvg = (!isPulledLast && isPhotoLast) ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round" style="vertical-align:-2px;margin-right:4px;"><rect x="3" y="3" width="18" height="18" rx="4" fill="rgba(56,189,248,.16)"/><circle cx="8.5" cy="8.5" r="1.5" fill="#38bdf8"/><path d="M21 15l-5-5L5 21"/></svg>` : ""; var pulledSvg = isPulledLast ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#a59ec2" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>` : ""; var unrdTxt = unrd > 99 ? "99+" : unrd; var peerOn = (Date.now() - Number(p.lastActive || 0)) < 55000; var lastSt = inbox[pid]?.lastFrom === u.id ? (inbox[pid]?.lastRead ? "read" : (peerOn ? "deliv" : "sent")) : ""; var rightSub = unrd > 0 ? `<span class="nora-row-badge">${unrdTxt}</span>` : `<span class="ch-r-sub">${lastSt ? window._noraTickSvg(lastSt) : ""}</span>`;
    const _rItem = `<div class="chat-row-item" data-pid="${p.id}" data-pnama="${(p.nama || "").replace(/"/g, "")}" onclick='NORA_APP.bukaRuangChat(NORA_APP._curU,${JSON.stringify({ id: p.id, nama: p.nama, grad: p.grad || "linear-gradient(135deg,#8b5cf6,#ec4899)" })})'><div onclick="event.stopPropagation();if(window.NORA_PROFILE_MOD)NORA_PROFILE_MOD.bukaProfilWarga('${p.id}')" style="cursor:pointer;width:50px;height:50px;border-radius:50%;background:${p.grad || "#8b5cf6"};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:20px;color:#fff;flex-shrink:0;">${(p.nama || "W")[0]}</div><div style="flex:1;min-width:0;"><div style="display:flex;align-items:center;gap:6px;"><span style="font-weight:900;font-size:16.5px;color:#f4f1fa;">${p.nama}</span>${gBadge}${pins.includes(pid) ? (window.NORA_CHAT_IC?.pin || "") : ""}${mutes.includes(pid) ? (window.NORA_CHAT_IC?.mute || "") : ""}</div><div style="font-size:14px;color:${isPulledLast ? "#94a3b8" : "#a59ec2"};font-style:${isPulledLast ? "italic" : "normal"};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;" class="ch-last-txt">${pulledSvg}${photoSvg}${cleanLast}</div></div><div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;">${rowTs ? `<span class="ch-tm-txt" style="font-size:11px;font-weight:700;color:${unrd > 0 ? "#f472b6" : "#94a3b8"};">${rowTs}</span>` : ""}${rightSub}</div></div>`; if (archs.includes(pid) && !q) { archRows += _rItem; archCnt++; } else { rows += _rItem; }
  });
  const archBar = archCnt ? `<div onclick="const b=document.getElementById('ch-arch-box');if(b)b.style.display=b.style.display==='none'?'flex':'none';" style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(167,139,250,.1);border:1px solid rgba(167,139,250,.26);border-radius:14px;margin-bottom:4px;cursor:pointer;"><span style="display:inline-flex;align-items:center;gap:8px;font-weight:900;font-size:13.5px;color:#e9d5ff;">${window.NORA_CHAT_IC?.arch || ""} Obrolan Diarsipkan (${archCnt})</span><span style="font-size:12px;color:#a59ec2;font-weight:800;">▾</span></div><div id="ch-arch-box" style="display:none;flex-direction:column;gap:4px;padding-bottom:6px;border-bottom:1px dashed rgba(167,139,250,.2);margin-bottom:4px;">${archRows}</div>` : "";
  const finalHtml = archBar + herald + (rows || `<div style="text-align:center;padding:24px 12px;color:#a59ec2;font-size:14.5px;">Belum ada rekomendasi lawan jenis. Ketuk ikon <b>≡</b> di kiri atas untuk menambah teman lewat ID!</div>`);
  window._noraLoadingList = false;
  const tmpDiv = document.createElement("div"); tmpDiv.innerHTML = finalHtml;
  const oldRows = [...wrap.querySelectorAll(".chat-row-item[data-pid]")], newRows = [...tmpDiv.querySelectorAll(".chat-row-item[data-pid]")];
  const rowMap = {}; oldRows.forEach(el => { rowMap[el.dataset.pid] = el; });
  if (oldRows.length > 0 && oldRows.length === newRows.length && wrap.children.length === tmpDiv.children.length && newRows.every(nr => rowMap[nr.dataset.pid])) {
    newRows.forEach(nr => {
      const ex = rowMap[nr.dataset.pid];
      if (ex.innerHTML !== nr.innerHTML) ex.innerHTML = nr.innerHTML;
      wrap.appendChild(ex);
    });
  } else if (wrap.innerHTML !== finalHtml) {
    wrap.innerHTML = finalHtml;
  }
  try { localStorage.setItem(cKey, finalHtml); } catch (e) {}
  if (window.NORA_CHAT_ACT) { wrap.querySelectorAll(".chat-row-item[data-pid]").forEach(row => { NORA_CHAT_ACT._bindHold(row, () => NORA_CHAT_ACT.bukaOpsiLobi(row.dataset.pid, row.dataset.pnama, row)); }); }
};
window.NORA_CHAT_MOD.bukaRuangChat = (u, peer) => { if (peer && window._noraIsVipHidden(peer.id)) return NORA_APP.noraAlert("Privat", "Warga ini tidak dapat dihubungi.", "🔒");
  if (window._noraChatPoll) { clearInterval(window._noraChatPoll); window._noraChatPoll = null; } if (window._noraChatStream) { try { window._noraChatStream.close(); } catch (e) {} window._noraChatStream = null; } if (window._noraStatusStream) { try { window._noraStatusStream.close(); } catch (e) {} window._noraStatusStream = null; }
  document.querySelectorAll(".nora-chat-screen").forEach(e => e.remove());
  const isH = peer.id === "nora_herald" || peer.isHerald;
  const isOwn = new URLSearchParams(location.search).get("owner") === "0904" || u.id === "u_1796200208597";
  const fromChatHub = !!document.getElementById("ch-list");
  const pairId = isH ? `herald_${u.id}` : [u.id, peer.id].sort().join("_"); window._noraActivePeerId = peer.id;
  const scr = document.createElement("div"); scr.className = "nora-chat-screen";
  scr.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;padding:12px 14px;background:rgba(22,20,34,.98);border-bottom:1px solid rgba(167,139,250,.16);flex-shrink:0;">
      <button id="dm-bk" style="background:rgba(255,255,255,.08);border:none;color:#fff;width:38px;height:38px;border-radius:12px;font-size:22px;cursor:pointer;">‹</button>
      ${isH ? nora_svg : `<div onclick="if(window.NORA_PROFILE_MOD)NORA_PROFILE_MOD.bukaProfilWarga('${peer.id}')" style="cursor:pointer;width:42px;height:42px;border-radius:50%;background:${peer.grad || "#8b5cf6"};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;color:#fff;flex-shrink:0;">${(peer.nama || "W")[0]}</div>`}
      <div onclick="if(!${isH}&&window.NORA_PROFILE_MOD)NORA_PROFILE_MOD.bukaProfilWarga('${peer.id}')" style="flex:1;min-width:0;cursor:${isH ? "default" : "pointer"};"><div style="font-weight:900;font-size:17.5px;color:${isH ? "#fde68a" : "#f4f1fa"};">${peer.nama} ${isH ? `<span title="Verified" style="display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;flex-shrink:0;margin-left:1px;"><svg viewBox="0 0 24 24" width="16" height="16"><path fill="#0095F6" d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg></span>` : ""}</div><div id="dm-sub" style="font-size:12.5px;color:#94a3b8;font-weight:700;">${isH ? "● Utusan Resmi Nora" : "Memeriksa status..."}</div></div>${!isH ? `<button onclick="NORA_APP.noraAlert('Panggilan Suara 1-on-1','Fitur panggilan suara pribadi dengan <b>${peer.nama}</b> saat ini sedang <b>Dalam Pengembangan</b>.','📞')" title="Panggilan Suara" style="width:38px;height:38px;border-radius:12px;background:rgba(255,255,255,.08);border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" fill="rgba(56,189,248,.18)"/></svg></button><button onclick="if(window.NORA_CHAT_ACT)NORA_CHAT_ACT.bukaMenuHeaderChat('${pairId}',{id:'${peer.id}',nama:'${(peer.nama||"").replace(/'/g,"")}'})" title="Opsi Obrolan" style="width:38px;height:38px;border-radius:12px;background:rgba(255,255,255,.08);border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;"><svg width="18" height="18" viewBox="0 0 24 24" fill="#cbd5e1"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg></button>` : ""}
    </div>
    ${isH && isOwn ? `<div style="background:linear-gradient(135deg,rgba(139,92,246,.22),rgba(245,158,11,.18));border:1px solid rgba(253,230,138,.45);border-radius:14px;padding:10px;margin:10px 12px 0;flex-shrink:0;"><div style="font-size:13px;font-weight:900;color:#fde68a;margin-bottom:6px;">👑 Nora Herald — Kirim Hadiah Diamond ke ID</div><div style="display:flex;gap:6px;margin-bottom:6px;"><input id="hr-tid" oninput="NORA_CHAT_MOD.cekTargetHerald(this.value)" placeholder="Tempel ID Warga (u_...)" style="flex:1.3;background:#12101c;border:1px solid #3b335c;border-radius:10px;padding:9px;color:#fff;font-size:14px;outline:none;"><input id="hr-amt" type="number" value="500000" style="flex:1;background:#12101c;border:1px solid #3b335c;border-radius:10px;padding:9px;color:#7dd3fc;font-weight:900;font-size:14px;outline:none;"></div><div id="hr-info" style="font-size:12.5px;color:#cbd5e1;margin-bottom:7px;padding:5px 7px;background:rgba(18,16,28,.65);border-radius:8px;">Ketik ID Warga untuk melihat Nickname penerima...</div><button type="button" onclick="NORA_CHAT_MOD.kirimHadiahHerald()" style="width:100%;background:linear-gradient(135deg,#f59e0b,#ec4899);border:none;color:#fff;border-radius:10px;padding:10px;font-weight:900;font-size:14px;cursor:pointer;">🎁 Kirim Pesan Klaim Diamond</button></div>` : ""}
    <div id="dm-box" style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:14px 12px 28px;display:flex;flex-direction:column;gap:10px;">${localStorage.getItem("nora_dm_room_" + pairId) || ""}</div>
    <div id="dm-typ" style="min-height:24px;padding:0 14px;flex-shrink:0;"></div>
    ${!isH ? `<div id="dm-qbar" style="display:flex;gap:7px;padding:6px 12px 4px;overflow-x:auto;flex-shrink:0;">
      <button class="dm-qbtn" data-q="WAVE" style="display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);color:#f4f1fa;border-radius:99px;padding:7px 14px;font-size:13.5px;font-weight:800;white-space:nowrap;cursor:pointer;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2.2"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z" fill="rgba(251,191,36,.25)"/></svg> Lambai</button>
      <button class="dm-qbtn" data-q="❤️ Salam kenal ya!" style="display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);color:#f4f1fa;border-radius:99px;padding:7px 14px;font-size:13.5px;font-weight:800;white-space:nowrap;cursor:pointer;"><svg width="14" height="14" viewBox="0 0 24 24" fill="#f43f5e" stroke="#fb7185" stroke-width="1.8"><path d="M12 21s-7.5-4.8-9.5-9.2C1 8.3 3.4 4.5 7 4.5c2.1 0 3.9 1.1 5 2.7 1.1-1.6 2.9-2.7 5-2.7 3.6 0 6 3.8 4.5 7.3C19.5 16.2 12 21 12 21z"/></svg> Salam kenal</button>
      <button class="dm-qbtn" data-q="🥳 Apa kabar hari ini?" style="display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);color:#f4f1fa;border-radius:99px;padding:7px 14px;font-size:13.5px;font-weight:800;white-space:nowrap;cursor:pointer;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2"><path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 21l1.9-5.7A8.5 8.5 0 1 1 21 11.5z" fill="rgba(56,189,248,.2)"/></svg> Apa kabar</button>
    </div>` : ""}
    ${(!isH || isOwn) ? `<div id="dm-inbar" style="display:flex;align-items:flex-end;gap:7px;padding:8px 12px calc(6px + env(safe-area-inset-bottom, 0px));background:#161422;position:relative;z-index:20;border-top:1px solid rgba(167,139,250,.12);flex-shrink:0;">${!isH ? `<button id="dm-plus-btn" type="button" onclick="if(window.NORA_CHAT_MEDIA)NORA_CHAT_MEDIA.bukaLaciPlus('${pairId}',{id:'${peer.id}',nama:'${(peer.nama||"").replace(/'/g,"")}'})" title="Lampiran" style="width:46px;height:46px;border-radius:50%;background:rgba(167,139,250,.14);border:1px solid rgba(167,139,250,.28);display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;">${window.NORA_MEDIA_IC?.plus || "+"}</button>` : ""}<div id="dm-pill-box" style="flex:1;min-width:0;display:flex;flex-direction:column;background:#201d30;border:1px solid rgba(167,139,250,.28);border-radius:24px;padding:4px 10px 4px 14px;min-height:46px;justify-content:center;"><div style="display:flex;align-items:center;width:100%;"><div id="dm-inp" contenteditable="true" role="textbox" aria-multiline="true" enterkeyhint="send" data-ph="${isH ? "Tulis pengumuman resmi..." : "Ketik pesan..."}" style="flex:1;min-width:0;max-height:104px;overflow-y:auto;background:transparent;border:none;padding:7px 4px;color:#fff;font-size:15.5px;line-height:1.38;outline:none;word-break:break-word;white-space:pre-wrap;"></div></div></div><button id="dm-act-btn" data-mode="${isH ? "send" : "mic"}" type="button" class="btn-soft" style="width:48px;height:48px;padding:0;border-radius:50%;touch-action:none;user-select:none;display:flex;align-items:center;justify-content:center;flex-shrink:0;">${isH ? (window.NORA_MEDIA_IC?.send || "➤") : (window.NORA_MEDIA_IC?.mic || "🎤")}</button></div>` : `<div style="text-align:center;font-size:13px;color:#a59ec2;padding:12px;background:#161422;flex-shrink:0;">Saluran resmi satu arah dari Nora Herald ✦</div>`}`;
  document.body.appendChild(scr);
  const syncVV = () => { if (window.visualViewport && document.body.contains(scr)) { const btm = Math.max(0, window.innerHeight - window.visualViewport.height - window.visualViewport.offsetTop); scr.style.setProperty("bottom", (btm > 50 ? btm : 0) + "px", "important"); const bx = document.getElementById("dm-box"); if (bx) bx.scrollTop = bx.scrollHeight; } };
  if (window.visualViewport) { window.visualViewport.addEventListener("resize", syncVV); } const b0 = document.getElementById("dm-box"); if (b0) { if (window.NORA_MEDIA_DB) { b0.querySelectorAll(".nora-img-slot").forEach(sl => { const mid = sl.id.replace("img-slot-", ""); const hit = window.NORA_CHAT_MEDIA?._localImgs?.[mid]; if (hit) { sl.outerHTML = '<img onclick="event.stopPropagation();NORA_CHAT_MEDIA.lihatFotoPenuh(this.src)" src="' + hit + '" style="display:block;max-width:215px;max-height:245px;border-radius:12px;cursor:pointer;">'; } else { NORA_MEDIA_DB.get(mid).then(b => { if (b) { if (window.NORA_CHAT_MEDIA) NORA_CHAT_MEDIA._localImgs[mid] = b; const el = document.getElementById("img-slot-" + mid); if (el) el.outerHTML = '<img onclick="event.stopPropagation();NORA_CHAT_MEDIA.lihatFotoPenuh(this.src)" src="' + b + '" style="display:block;max-width:215px;max-height:245px;border-radius:12px;cursor:pointer;">'; } }); } }); } window._noraScrollChatBottom(b0); const qb0 = document.getElementById("dm-qbar"); if (qb0) qb0.style.display = b0.querySelectorAll(".dm-msg-row").length >= 10 ? "none" : "flex"; b0.dataset.sig = localStorage.getItem("nora_dm_sig_" + pairId) || ""; if (window.NORA_CHAT_ACT) b0.querySelectorAll(".dm-msg-row").forEach(el => { const txtEl = el.querySelector("div > div"); NORA_CHAT_ACT._bindHold(el, () => NORA_CHAT_ACT.bukaMenuBubble(pairId, { id: el.dataset.mid, from: el.style.justifyContent === "flex-end" ? u.id : peer.id, text: txtEl ? txtEl.textContent : "", ts: Date.now() }, peer.nama, el)); }); } void scr.offsetWidth; scr.classList.add("is-open");
  document.getElementById("dm-bk").onclick = () => { window._noraActivePeerId = null; if (window._noraChatPoll) { clearInterval(window._noraChatPoll); window._noraChatPoll = null; } if (window._noraChatStream) { try { window._noraChatStream.close(); } catch (e) {} window._noraChatStream = null; } if (window._noraStatusStream) { try { window._noraStatusStream.close(); } catch (e) {} window._noraStatusStream = null; } scr.classList.remove("is-open"); if (window.visualViewport) { window.visualViewport.removeEventListener("resize", syncVV); } setTimeout(() => { scr.remove(); if (fromChatHub && document.getElementById("ch-list")) NORA_CHAT_MOD.muatList(u); }, 190); };
  const kirimTeks = async (txt) => {
    if (!txt) return; const mid = "m_" + Date.now() + "_" + Math.floor(Math.random() * 999);
    fetch(`${FB_CHAT}/dm_typing/${pairId}/${u.id}.json`, { method: "DELETE" }).catch(() => {});
    const box = document.getElementById("dm-box"), nowTs = Date.now(), jamNow = new Date(nowTs).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    const pv = txt === "WAVE" ? "👋 Melambaikan tangan" : txt;
    if (!isH) window._noraSyncLobbyRow(u, peer.id, pv, nowTs, "sent");
    if (box && txt !== "WAVE") {
      if (box.innerHTML.includes("Mulai obrolan hangat")) box.innerHTML = "";
      box.insertAdjacentHTML("beforeend", '<div class="dm-msg-row nora-msg-pop-r" data-mid="' + mid + '" style="display:flex;align-items:flex-end;gap:8px;justify-content:flex-end;"><div style="max-width:76%;padding:9px 13px 7px;border-radius:18px 18px 5px 18px;background:linear-gradient(135deg,#7c3aed,#db2777);border:1px solid rgba(255,255,255,.14);color:#fff;font-size:14.5px;line-height:1.45;"><div>' + txt + '</div><div style="display:flex;align-items:center;justify-content:flex-end;gap:4px;font-size:10px;color:rgba(255,255,255,.72);margin-top:3px;"><span>' + jamNow + '</span><svg width="14" height="11" viewBox="0 0 18 12" fill="none" stroke="rgba(255,255,255,0.5)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="1.5 6.5 5 10 11.5 2.5"/><polyline points="6.5 6.5 10 10 16.5 2.5"/></svg></div></div></div>');
      box.scrollTop = box.scrollHeight; const newEl = box.lastElementChild; if (newEl && window.NORA_CHAT_ACT) NORA_CHAT_ACT._bindHold(newEl, () => NORA_CHAT_ACT.bukaMenuBubble(pairId, { id: mid, from: isH ? "nora_herald" : u.id, text: txt, ts: nowTs }, peer.nama, newEl));
      box.dataset.sig = (box.dataset.sig ? box.dataset.sig + "," : "") + mid + "_0_0_0_0_";
      const _sHtml = box.innerHTML.replace(/nora-msg-pop-[rl]/g, "");
      if (window._noraRoomHtmlCache) { window._noraRoomHtmlCache[pairId] = _sHtml; window._noraRoomSigCache[pairId] = box.dataset.sig; }
      try { localStorage.setItem("nora_dm_room_" + pairId, _sHtml); localStorage.setItem("nora_dm_sig_" + pairId, box.dataset.sig); } catch (e) {}
    }
    const repSnap = window.NORA_CHAT_ACT?._replyData || null; if (repSnap) { NORA_CHAT_ACT._replyData = null; document.getElementById("dm-reply-bar")?.remove(); const pb = document.getElementById("dm-pill-box"); if (pb) { pb.style.borderRadius = "24px"; pb.style.paddingTop = "4px"; } }
    const wasVo = !!(window.NORA_CHAT_MEDIA?._viewOnce && !isH); if (wasVo) { NORA_CHAT_MEDIA._viewOnce = false; const vb = document.getElementById("dm-vo-btn"); if (vb) { vb.style.color = "#94a3b8"; vb.style.background = "transparent"; } }
    const msgObj = wasVo ? { id: mid, from: u.id, text: "① Pesan Sekali Lihat", voText: txt, isVo: true, voOpened: false, ts: nowTs } : { id: mid, from: isH ? "nora_herald" : u.id, text: txt, replyTo: repSnap, ts: nowTs };
    window._noraPendingMsgs = window._noraPendingMsgs || {}; window._noraPendingMsgs[mid] = Object.assign({ _pairId: pairId }, msgObj);
    await Promise.all([
      fetch(`${FB_CHAT}/dm_chats/${pairId}/${mid}.json`, { method: "PUT", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify(msgObj) }),
      !isH ? fetch(`${FB_CHAT}/dm_inbox/${u.id}/${peer.id}.json`, { method: "PUT", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify({ nama: peer.nama, lastText: pv, lastFrom: u.id, lastRead: false, ts: nowTs }) }) : Promise.resolve(),
      !isH ? window._noraBumpInbox(peer.id, u.id, u.nama, pv, nowTs) : Promise.resolve()
    ]);
    setTimeout(() => { delete window._noraPendingMsgs[mid]; }, 2200);
    setTimeout(() => NORA_CHAT_MOD.syncPesan(u, peer, pairId), 900);
  };
  scr.querySelectorAll(".dm-qbtn").forEach(b => { b.onclick = () => kirimTeks(b.dataset.q); });
  const inp = document.getElementById("dm-inp"), snd = document.getElementById("dm-act-btn"); let lp = 0; if (inp) { Object.defineProperty(inp, "value", { get() { return (this.innerText || "").replace(/\u00a0/g, " "); }, set(v) { this.textContent = v || ""; } }); } if (window.NORA_CHAT_MEDIA) { NORA_CHAT_MEDIA._viewOnce = false; if (!isH) NORA_CHAT_MEDIA.bindMicButton(snd, u, peer, pairId); }
  if (inp && snd) {
    inp.oninput = () => { if (!isH && window.NORA_CHAT_MEDIA) NORA_CHAT_MEDIA.syncInputMode(); if (!isH && Date.now() - lp > 1800) { lp = Date.now(); fetch(`${FB_CHAT}/dm_typing/${pairId}/${u.id}.json`, { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(lp) }).catch(() => {}); } };
    snd.onmousedown = (e) => { if (snd.dataset.mode === "send") e.preventDefault(); };
    snd.onclick = () => { if (snd.dataset.mode === "mic") return; const t = inp.value.trim(); inp.value = ""; if (!isH && window.NORA_CHAT_MEDIA) NORA_CHAT_MEDIA.syncInputMode(); inp.focus(); kirimTeks(t); };
    inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); const t = inp.value.trim(); inp.value = ""; if (!isH && window.NORA_CHAT_MEDIA) NORA_CHAT_MEDIA.syncInputMode(); inp.focus(); kirimTeks(t); } };
    const dmBoxEl = document.getElementById("dm-box"); if (dmBoxEl) dmBoxEl.onclick = () => { if (document.activeElement === inp) inp.blur(); };
  }
  if (!isH) { fetch(`${FB_CHAT}/users/${peer.id}/lastActive.json?t=${Date.now()}`, { cache: "no-store" }).then(r => r.json()).then(act => window._noraRenderPeerSub(peer.id, act)).catch(() => {}); }
  NORA_CHAT_MOD.syncPesan(u, peer, pairId);
  window._noraChatPoll = setInterval(() => NORA_CHAT_MOD.syncPesan(u, peer, pairId), 2800);
  try { const es = new EventSource(`${FB_CHAT}/dm_chats/${pairId}.json`); es.addEventListener("put", () => NORA_CHAT_MOD.syncPesan(u, peer, pairId)); es.addEventListener("patch", () => NORA_CHAT_MOD.syncPesan(u, peer, pairId)); window._noraChatStream = es; } catch (e) {}
  if (!isH) { try { const esSt = new EventSource(`${FB_CHAT}/users/${peer.id}/lastActive.json`); esSt.addEventListener("put", (ev) => { try { const d = JSON.parse(ev.data); window._noraRenderPeerSub(peer.id, d.data); } catch (e) {} }); window._noraStatusStream = esSt; } catch (e) {} }
};
window.NORA_CHAT_MOD.syncPesan = async (u, peer, pairId) => {
  const box = document.getElementById("dm-box"), tRow = document.getElementById("dm-typ"), sub = document.getElementById("dm-sub");
  if (!box) return;
  const isH = peer.id === "nora_herald" || peer.isHerald;
  try {
    const [rm, rt, rp] = await Promise.all([fetch(`${FB_CHAT}/dm_chats/${pairId}.json?t=${Date.now()}`, { cache: "no-store" }), isH ? Promise.resolve(null) : fetch(`${FB_CHAT}/dm_typing/${pairId}/${peer.id}.json?t=${Date.now()}`, { cache: "no-store" }), isH ? Promise.resolve(null) : fetch(`${FB_CHAT}/users/${peer.id}/lastActive.json?t=${Date.now()}`, { cache: "no-store" })]);
    const rawMap = (await rm.json()) || {}; Object.values(window._noraPendingMsgs || {}).forEach(pm => { if (pm && pm._pairId === pairId && !rawMap[pm.id]) rawMap[pm.id] = pm; }); const msgs = Object.values(rawMap).filter(x => !(x && x.hidden && x.hidden[u.id])).sort((a, b) => (a.ts || 0) - (b.ts || 0));
    const typ = rt ? ((Date.now() - Number((await rt.json()) || 0)) < 3500) : false;
      const act = rp ? (await rp.json()) : null; if (!isH) window._noraRenderPeerSub(peer.id, act);
    if (tRow) tRow.innerHTML = typ ? `<div style="display:inline-flex;align-items:center;gap:8px;"><div class="nora-typing-dots"><span></span><span></span><span></span></div><span style="font-size:13px;color:#f472b6;font-weight:800;">${peer.nama} sedang mengetik...</span></div>` : "";
      if (isH || msgs.some(m => m.from === peer.id && !m.read)) fetch(`${FB_CHAT}/dm_inbox/${u.id}/${peer.id}/unread.json`, { method: "PUT", headers: {"Content-Type":"application/json"}, body: "0" }).catch(() => {}); if (msgs.length && !isH) { const lm = msgs[msgs.length - 1]; const exactLast = lm.pulled ? "Pesan ini telah ditarik" : (lm.text === "WAVE" ? "👋 Melambaikan tangan" : (lm.text || "Pesan")); const curRowTxt = document.querySelector(`.chat-row-item[data-pid="${peer.id}"] .ch-last-txt`)?.textContent || ""; if (curRowTxt !== exactLast) { if (window._noraSyncLobbyRow) window._noraSyncLobbyRow(u, peer.id, exactLast, lm.ts || Date.now(), lm.from === u.id ? (lm.read ? "read" : "sent") : ""); fetch(`${FB_CHAT}/dm_inbox/${u.id}/${peer.id}.json`, { method: "PATCH", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify({ nama: peer.nama, lastText: exactLast, lastFrom: lm.from, ts: lm.ts || Date.now() }) }).catch(() => {}); } }
    if (!isH) { const unreadFromPeer = msgs.filter(m => m.from === peer.id && !m.read); if (unreadFromPeer.length) { const patchObj = {}; unreadFromPeer.forEach(m => { patchObj[m.id + "/read"] = true; }); fetch(FB_CHAT + "/dm_chats/" + pairId + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify(patchObj) }).catch(() => {}); fetch(FB_CHAT + "/dm_inbox/" + peer.id + "/" + u.id + "/lastRead.json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: "true" }).catch(() => {}); } }
      const qb = document.getElementById("dm-qbar"); if (qb) qb.style.display = msgs.length >= 10 ? "none" : "flex";
      const sig = msgs.map(m => m.id + "_" + (m.claimed ? 1 : 0) + "_" + (m.read ? 1 : 0) + "_" + (m.pulled ? 1 : 0) + "_" + (m.voOpened ? 1 : 0) + "_" + Object.values(m.reactions || {}).join("")).join(",");
      if (box.dataset.sig === sig) return;
      box.dataset.sig = sig;
      box.innerHTML = msgs.length ? msgs.map(m => {
        const mine = m.from === u.id;
        const jam = m.ts ? new Date(m.ts).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "";
        const svgCk = (clr) => '<svg width="14" height="11" viewBox="0 0 18 12" fill="none" stroke="' + clr + '" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;"><polyline points="1.5 6.5 5 10 11.5 2.5"/><polyline points="6.5 6.5 10 10 16.5 2.5"/></svg>';
        const rVals = Object.values(m.reactions || {}).filter(Boolean); const rCounts = {}; rVals.forEach(e => { rCounts[e] = (rCounts[e] || 0) + 1; }); const rHtml = rVals.length ? '<div onclick="event.stopPropagation();if(window.NORA_CHAT_ACT)NORA_CHAT_ACT.beriReaksi(\'' + pairId + '\',\'' + m.id + '\',\'' + rVals[0] + '\')" style="display:inline-flex;align-items:center;gap:4px;background:#26213b;border:1px solid rgba(167,139,250,.45);border-radius:99px;padding:2px 8px;font-size:12px;margin-top:-7px;margin-bottom:2px;box-shadow:0 3px 10px rgba(0,0,0,.35);cursor:pointer;">' + Object.entries(rCounts).map(([em, cn]) => '<span>' + em + (cn > 1 ? ' <b style="font-size:10px;color:#e9d5ff;">' + cn + '</b>' : '') + '</span>').join("") + '</div>' : ""; const pOn = !!(window._noraPeerOn && window._noraPeerOn[peer.id]); const stCk = m.read ? "read" : (pOn ? "deliv" : "sent"); const tick = mine ? ' <span title="' + (m.read ? "Dibaca" : (pOn ? "Terkirim" : "Menunggu penerima aktif")) + '">' + (window._noraTickSvg ? window._noraTickSvg(stCk) : svgCk("#94a3b8")) + '</span>' : "";
        const isNew = !box.querySelector('[data-mid="' + m.id + '"]'); const popCls = isNew ? (mine ? " nora-msg-pop-r" : " nora-msg-pop-l") : ""; const av = !mine ? '<div onclick="if(window.NORA_PROFILE_MOD)NORA_PROFILE_MOD.bukaProfilWarga(\'' + peer.id + '\')" style="cursor:pointer;width:32px;height:32px;border-radius:50%;background:' + (isH ? "linear-gradient(135deg,#8b5cf6,#f59e0b)" : (peer.grad || "#8b5cf6")) + ';display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;color:#fff;flex-shrink:0;">' + (isH ? "✦" : (peer.nama || "W")[0]) + '</div>' : "";
        if (m.text === "WAVE") return '<div class="dm-msg-row' + popCls + '" data-mid="' + m.id + '" style="display:flex;align-items:flex-end;gap:8px;justify-content:' + (mine ? "flex-end" : "flex-start") + ';">' + av + '<div><span class="nora-wave-anim">👋</span><div style="font-size:11px;color:#94a3b8;">' + jam + tick + '</div></div></div>';
        const shopBtn = m.openShop ? '<button onclick="document.querySelectorAll(\'.nora-chat-screen\').forEach(e=>e.remove());NORA_APP.bukaToko()" style="width:100%;margin-top:8px;padding:9px;border-radius:10px;background:linear-gradient(135deg,#8b5cf6,#ec4899);border:none;color:#fff;font-size:13.5px;font-weight:900;cursor:pointer;">🛍️ Intip Efek di Toko</button>' : "";
        const gBtn = m.giftDm ? (m.claimed ? '<div style="margin-top:8px;padding:8px;border-radius:10px;background:rgba(52,211,153,.16);border:1px solid #34d399;color:#6ee7b7;font-size:13px;font-weight:900;text-align:center;">✅ Sudah Diklaim (+' + Number(m.giftDm).toLocaleString("id-ID") + ' 💎)</div>' : '<button onclick="NORA_CHAT_MOD.klaimDm(NORA_APP._curU,\'' + m.id + '\',' + m.giftDm + ')" style="width:100%;margin-top:8px;padding:10px;border-radius:10px;background:linear-gradient(135deg,#f59e0b,#ec4899);border:none;color:#fff;font-size:14px;font-weight:900;cursor:pointer;">🎁 Klaim ' + Number(m.giftDm).toLocaleString("id-ID") + ' 💎 Diamond</button>') : "";
        return '<div class="dm-msg-row' + popCls + '" data-mid="' + m.id + '" style="display:flex;align-items:flex-end;gap:8px;justify-content:' + (mine ? "flex-end" : "flex-start") + ';">' + av + '<div style="max-width:76%;padding:9px 13px 7px;border-radius:' + (mine ? "18px 18px 5px 18px" : "18px 18px 18px 5px") + ';background:' + (mine ? "linear-gradient(135deg,#7c3aed,#db2777)" : (isH ? "linear-gradient(135deg,#251d3a,#352136)" : "#211d33")) + ';border:1px solid ' + (mine ? "rgba(255,255,255,.14)" : (isH ? "rgba(253,230,138,.42)" : "rgba(167,139,250,.18)")) + ';box-shadow:0 3px 12px rgba(0,0,0,.22);color:#fff;font-size:14.5px;line-height:1.45;word-break:break-word;">' + (m.replyTo ? '<div style="background:rgba(0,0,0,.24);border-left:3px solid #38bdf8;border-radius:8px;padding:4px 8px;margin-bottom:5px;font-size:12px;"><div style="font-weight:900;color:#7dd3fc;">' + m.replyTo.nama + '</div><div style="opacity:.85;">' + m.replyTo.text + '</div></div>' : '') + (window.NORA_CHAT_MEDIA ? NORA_CHAT_MEDIA.renderIsiPesan(m, mine, pairId, peer.nama) : m.text) + gBtn + shopBtn + '<div style="display:flex;align-items:center;justify-content:flex-end;gap:4px;font-size:10px;color:rgba(255,255,255,.72);margin-top:3px;"><span>' + jam + '</span>' + tick + '</div></div></div>' + (rHtml ? '<div style="display:flex;justify-content:' + (mine ? "flex-end" : "flex-start;padding-left:40px") + ';">' + rHtml + '</div>' : "");
      }).join("") : '<div style="text-align:center;color:#a59ec2;font-size:14.5px;margin-top:40px;">Mulai obrolan hangat dengan <b>' + peer.nama + '</b> 👋</div>';
      box.scrollTop = box.scrollHeight; try { localStorage.setItem("nora_dm_room_" + pairId, box.innerHTML.replace(/nora-msg-pop-[rl]/g, "")); localStorage.setItem("nora_dm_sig_" + pairId, sig); } catch (e) {} if (window.NORA_CHAT_ACT) { box.querySelectorAll(".dm-msg-row").forEach(el => { const mo = msgs.find(x => x.id === el.dataset.mid); if (mo) NORA_CHAT_ACT._bindHold(el, () => NORA_CHAT_ACT.bukaMenuBubble(pairId, mo, peer.nama, el)); }); }
    } catch (e) {}
  };
  window.NORA_CHAT_MOD.klaimDm = async (u, mid, amt) => {
    const ch = "herald_" + u.id;
    const r = await fetch(FB_CHAT + "/dm_chats/" + ch + "/" + mid + ".json?t=" + Date.now(), { cache: "no-store" });
    const m = await r.json();
    if (!m || m.claimed) return NORA_APP.noraAlert("Sudah Diklaim", "Hadiah diamond ini sudah pernah kamu klaim.", "✅");
    await fetch(FB_CHAT + "/dm_chats/" + ch + "/" + mid + ".json", { method: "PATCH", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ claimed: true }) });
    const freshU = (window.NORA_APP && NORA_APP.getUser ? NORA_APP.getUser() : null) || u;
    freshU.dm = Number(freshU.dm || 0) + Number(amt || 0);
    if (window.NORA_APP && NORA_APP.simpanUser) { await NORA_APP.simpanUser(freshU); }
    else { localStorage.setItem("nora_user_profile_v1", JSON.stringify(freshU)); await fetch(FB_CHAT + "/users/" + freshU.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify(freshU) }); }
    const dv = document.getElementById("nora-diamond-val"); if (dv) dv.textContent = Number(u.dm).toLocaleString("id-ID");
    NORA_APP.noraAlert("Hadiah Berhasil Diklaim!", "Saldo bertambah <b>+" + Number(amt).toLocaleString("id-ID") + " 💎 Diamond</b>.", "🎉");
    NORA_CHAT_MOD.syncPesan(u, { id: "nora_herald", nama: "Nora Herald", isHerald: true }, ch);
  };
  window.NORA_CHAT_MOD.cekTargetHerald = async (val) => {
    const info = document.getElementById("hr-info"), tid = (val || "").trim(); window.NORA_CHAT_MOD._hrTargetUser = null;
    if (!info) return; if (tid.length < 4) { info.innerHTML = "Ketik ID Warga untuk melihat Nickname penerima..."; return; }
    info.innerHTML = "⏳ Mencari Nickname warga...";
    try {
      const r = await fetch(FB_CHAT + "/users/" + tid + ".json?t=" + Date.now(), { cache: "no-store" });
      const d = await r.json();
      if (d && d.nama) { window.NORA_CHAT_MOD._hrTargetUser = d; info.innerHTML = '<span style="color:#34d399;font-weight:900;">✅ Penerima: ' + d.nama + '</span> <span style="color:#7dd3fc;">(Saldo: ' + Number(d.dm || 0).toLocaleString("id-ID") + ' 💎)</span>'; }
      else { info.innerHTML = '<span style="color:#fb7185;font-weight:800;">❌ ID Warga tidak ditemukan</span>'; }
    } catch (e) { info.innerHTML = "⚠️ Gagal mengecek ID"; }
  };
  window.NORA_CHAT_MOD.kirimHadiahHerald = async () => {
    const tid = (document.getElementById("hr-tid")?.value || "").trim(), amt = Number(document.getElementById("hr-amt")?.value || 0);
    if (!tid || amt <= 0) return NORA_APP.noraAlert("Data Belum Lengkap", "Masukkan ID Warga dan jumlah diamond yang valid.", "⚠️");
    let target = window.NORA_CHAT_MOD._hrTargetUser;
    if (!target || target.id !== tid) { try { const r = await fetch(FB_CHAT + "/users/" + tid + ".json?t=" + Date.now(), { cache: "no-store" }); target = await r.json(); } catch (e) {} }
    if (!target || !target.nama) return NORA_APP.noraAlert("ID Tidak Ditemukan", "Warga dengan ID <b>" + tid + "</b> belum terdaftar.", "❌");
    const ov = NORA_APP.buatModalBase();
    ov.innerHTML = '<div class="card" style="width:100%;max-width:350px;border-color:rgba(253,230,138,.55);text-align:center;"><div style="display:inline-block;background:rgba(245,158,11,.18);border:1px solid #f59e0b;color:#fde68a;font-size:11px;font-weight:900;padding:3px 10px;border-radius:99px;margin-bottom:8px;">🛡️ VERIFIKASI 2 LANGKAH OWNER</div><div style="font-weight:900;font-size:17.5px;color:#f4f1fa;">Otorisasi Pengiriman Berlian</div><div style="background:#12101c;border:1px solid #322b4d;border-radius:14px;padding:11px;margin:10px 0;text-align:left;"><div style="display:flex;align-items:center;gap:10px;margin-bottom:9px;padding-bottom:8px;border-bottom:1px dashed #2e284a;"><div style="width:40px;height:40px;border-radius:50%;background:' + (target.grad || "#8b5cf6") + ';display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff;">' + target.nama[0] + '</div><div><div style="font-weight:900;font-size:15.5px;color:#fff;">' + target.nama + '</div><div style="font-size:12px;color:#a59ec2;">' + tid + '</div></div></div><div style="background:rgba(56,189,248,.1);border:1px solid rgba(56,189,248,.35);border-radius:10px;padding:8px;text-align:center;"><div style="font-size:11.5px;color:#a59ec2;font-weight:800;">TOTAL BINGKISAN DIKIRIM</div><div style="font-size:21px;font-weight:900;color:#7dd3fc;">💎 ' + amt.toLocaleString("id-ID") + ' DM</div><div style="font-size:11.5px;color:#94a3b8;">Saldo: ' + Number(target.dm || 0).toLocaleString("id-ID") + ' → <b style="color:#34d399;">' + (Number(target.dm || 0) + amt).toLocaleString("id-ID") + ' 💎</b></div></div></div><div style="font-size:13px;color:#cbd5e1;margin-bottom:6px;">Masukkan <b>4 Digit PIN Owner</b>:</div><input id="hr-2fa-pin" type="password" inputmode="numeric" maxlength="4" placeholder="• • • •" style="width:140px;text-align:center;letter-spacing:8px;font-size:20px;font-weight:900;background:#12101c;border:1.5px solid #f59e0b;border-radius:12px;padding:8px;color:#fde68a;outline:none;margin-bottom:12px;"><div style="display:flex;gap:8px;"><button onclick="document.getElementById(\'nora-modal\').remove()" style="flex:1;background:rgba(255,255,255,.08);border:none;color:#cbd5e1;border-radius:12px;padding:10px;font-weight:800;">Batal</button><button id="hr-2fa-ok" style="flex:1.4;background:linear-gradient(135deg,#f59e0b,#ec4899);border:none;color:#fff;border-radius:12px;padding:10px;font-weight:900;font-size:14px;">🔐 Sahkan & Kirim</button></div></div>';
    document.getElementById("hr-2fa-pin").focus();
    document.getElementById("hr-2fa-ok").onclick = async () => {
      if (document.getElementById("hr-2fa-pin").value.trim() !== "0507") { const i = document.getElementById("hr-2fa-pin"); i.style.borderColor = "#ef4444"; i.value = ""; i.style.animation = "pinShake .35s"; setTimeout(() => i.style.animation = "", 360); return; }
      ov.remove(); const mid = "g_" + Date.now();
      await fetch(FB_CHAT + "/dm_chats/herald_" + tid + "/" + mid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ id: mid, from: "nora_herald", text: "Halo " + target.nama + "! Kamu menerima bingkisan resmi sebesar " + amt.toLocaleString("id-ID") + " Diamond dari Nora Herald.", giftDm: amt, claimed: false, ts: Date.now() }) });
      await fetch(FB_CHAT + "/dm_inbox/" + tid + "/nora_herald.json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ lastText: "🎁 Bingkisan " + amt.toLocaleString("id-ID") + " 💎 menunggumu!", ts: Date.now(), unread: 1 }) });
      NORA_APP.noraAlert("Segel Disahkan & Terkirim!", "Bingkisan <b>" + amt.toLocaleString("id-ID") + " 💎</b> telah masuk ke saluran <b>Nora Herald</b> milik <b>" + target.nama + "</b>.", "👑");
    };
  };
Object.assign(window.NORA_APP, window.NORA_CHAT_MOD);
window._noraLastNotifTs = Date.now();
window.NORA_CHAT_MOD.kirimBalasToast = async (tid, tnama) => {
  const inp = document.getElementById("wa-toast-inp");
  const txt = (inp ? inp.value : "").trim();
  if (!txt) return;
  const u = window.NORA_APP && window.NORA_APP._curU ? window.NORA_APP._curU : JSON.parse(localStorage.getItem("nora_user_profile_v1") || "null");
  if (!u || !u.id) return;
  document.querySelectorAll(".nora-wa-toast").forEach(e => e.remove());
  const pairId = [u.id, tid].sort().join("_"), mid = "m_" + Date.now(), ts = Date.now(), mObj = { id: mid, from: u.id, text: txt, ts };
  window._noraPendingMsgs = window._noraPendingMsgs || {}; window._noraPendingMsgs[mid] = Object.assign({ _pairId: pairId }, mObj);
  if (window._noraSyncLobbyRow) window._noraSyncLobbyRow(u, tid, txt, ts, "sent");
  await fetch(FB_CHAT + "/dm_chats/" + pairId + "/" + mid + ".json", { method: "PUT", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify(mObj) });
  setTimeout(() => { delete window._noraPendingMsgs[mid]; }, 2200);
  await Promise.all([
    fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + tid + ".json", { method: "PUT", keepalive: true, headers: {"Content-Type":"application/json"}, body: JSON.stringify({ nama: tnama, lastText: txt, lastFrom: u.id, lastRead: false, ts, unread: 0 }) }),
    window._noraBumpInbox(tid, u.id, u.nama, txt, ts)
  ]);
};
window.NORA_CHAT_MOD.tampilToastWA = (u, pid, nama, text) => {
  if (document.body.classList.contains("in-room-mode")) return;
  const nowT = Date.now();
  if (window._noraLastToastPid === pid && (nowT - (window._noraLastToastAt || 0)) < 1200) {
    const prevTxt = document.querySelector(".nora-wa-toast #wa-open-area div:last-child");
    if (prevTxt) prevTxt.textContent = text;
    return;
  }
  window._noraLastToastPid = pid; window._noraLastToastAt = nowT;
  document.querySelectorAll(".nora-wa-toast").forEach(e => e.remove());
  const el = document.createElement("div"); el.className = "nora-wa-toast";
  const isH = pid === "nora_herald";
  el.innerHTML = '<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">' +
    '<div style="width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#8b5cf6,#ec4899);display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff;flex-shrink:0;">' + (isH ? "✦" : (nama || "W")[0]) + '</div>' +
    '<div style="flex:1;min-width:0;cursor:pointer;" id="wa-open-area"><div style="font-weight:900;font-size:14px;color:' + (isH ? "#fde68a" : "#fff") + ';">' + nama + ' <span style="font-size:10px;color:#34d399;">• Baru saja</span></div><div style="font-size:13px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + text + '</div></div>' +
    '<button onclick="this.closest(\'.nora-wa-toast\').remove()" style="background:none;border:none;color:#94a3b8;font-size:16px;cursor:pointer;">✕</button></div>' +
    (!isH ? '<div style="display:flex;gap:6px;"><input id="wa-toast-inp" placeholder="Balas cepat ke ' + nama + '..." style="flex:1;background:#12101c;border:1px solid #3b335c;border-radius:99px;padding:7px 12px;color:#fff;font-size:13px;outline:none;"><button onclick="NORA_CHAT_MOD.kirimBalasToast(\'' + pid + '\',\'' + nama.replace(/'/g, "") + '\')" style="background:linear-gradient(135deg,#8b5cf6,#ec4899);border:none;color:#fff;border-radius:99px;padding:0 14px;font-size:12.5px;font-weight:900;cursor:pointer;">Balas</button></div>' : '');
  document.body.appendChild(el);
  const oa = document.getElementById("wa-open-area");
  if (oa) oa.onclick = () => { el.remove(); NORA_APP.bukaRuangChat(u, { id: pid, nama: nama, isHerald: isH }); };
  setTimeout(() => { if (el.parentNode && document.activeElement?.id !== "wa-toast-inp") el.remove(); }, 7500);
};
const _noraCheckNotifLive = async () => {
  const u = (window.NORA_APP && window.NORA_APP._curU) || JSON.parse(localStorage.getItem("nora_user_profile_v1") || "null");
  if (!u || !u.id) return;
  if (window._noraInboxStreamUid !== u.id) {
    window._noraInboxStreamUid = u.id;
    if (window._noraInboxStream) { try { window._noraInboxStream.close(); } catch (e) {} }
    try {
      const esInb = new EventSource(FB_CHAT + "/dm_inbox/" + u.id + ".json");
      esInb.addEventListener("put", () => _noraCheckNotifLive());
      esInb.addEventListener("patch", () => _noraCheckNotifLive());
      window._noraInboxStream = esInb;
    } catch (e) {}
  }
  try {
    const r = await fetch(FB_CHAT + "/dm_inbox/" + u.id + ".json?t=" + Date.now(), { cache: "no-store" });
    const inb = (await r.json()) || {};
    const tsKey = "nora_last_notif_ts_" + u.id, lastSeenTs = Number(localStorage.getItem(tsKey) || 0), mutes = JSON.parse(localStorage.getItem("nora_mute_" + u.id) || "[]");
    let tot = 0, newest = null;
    Object.keys(inb).forEach(k => {
      const it = inb[k] || {}, un = Number(it.unread || 0);
      tot += un;
      const its = Number(it.ts || 0);
      if (k === window._noraActivePeerId && its > lastSeenTs) { localStorage.setItem(tsKey, String(its)); } else if (un > 0 && its > lastSeenTs && !mutes.includes(k)) {
        if (!newest || (k !== "nora_herald" && newest.pid === "nora_herald") || its > newest.ts) newest = { pid: k, nama: k === "nora_herald" ? "Nora Herald" : (it.nama || k), text: it.lastText || "Pesan baru", ts: its };
      }
    });
    const nav = document.querySelector('.nav-item[data-tab="chat"]');
    if (nav) {
      let b = nav.querySelector(".nora-nav-badge");
      if (tot > 0) { if (!b) { b = document.createElement("span"); b.className = "nora-nav-badge"; nav.appendChild(b); } b.textContent = tot > 99 ? "99+" : tot; }
      else if (b) b.remove();
    }
    const inbSig = JSON.stringify(inb); if (inbSig !== window._noraLastInbSig) { window._noraLastInbSig = inbSig; if (document.getElementById("ch-list") && !document.querySelector(".nora-chat-screen")) NORA_CHAT_MOD.muatList(u); }
    const sp = document.getElementById("nora-splash"), pl = document.getElementById("nora-pin-lock");
    const locked = (sp && !sp.classList.contains("hide")) || (pl && pl.style.display !== "none");
    if (newest && !document.querySelector(".nora-chat-screen") && !document.body.classList.contains("in-room-mode")) {
      localStorage.setItem(tsKey, String(newest.ts));
      if (locked) { window._noraPendingToast = { u, pid: newest.pid, nama: newest.nama, text: newest.text }; } else { NORA_CHAT_MOD.tampilToastWA(u, newest.pid, newest.nama, newest.text); }
    }
  } catch (e) {}
};
setTimeout(_noraCheckNotifLive, 400);
setInterval(_noraCheckNotifLive, 3500);
const _origBukaChat = window.NORA_CHAT_MOD.bukaRuangChat;
window.NORA_CHAT_MOD.bukaRuangChat = (u, peer) => { if (peer && window._noraIsVipHidden(peer.id)) return NORA_APP.noraAlert("Privat", "Warga ini tidak dapat dihubungi.", "🔒");
  const rowEl = document.querySelector(`.chat-row-item[data-pid="${peer.id}"]`); const hadBadge = !!(rowEl && rowEl.querySelector(".nora-row-badge")); if (hadBadge) { rowEl.querySelector(".nora-row-badge").remove(); const chEl = document.getElementById("ch-list"); if (chEl && !chEl.innerHTML.includes("Memuat obrolan...")) { try { localStorage.setItem("nora_chat_cache_" + u.id, chEl.innerHTML); } catch (e) {} } fetch(FB_CHAT + "/dm_inbox/" + u.id + "/" + peer.id + "/unread.json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: "0" }).catch(() => {}); }
  _origBukaChat(u, peer);
};
Object.assign(window.NORA_APP, window.NORA_CHAT_MOD);
window.NORA_CHAT_MOD.cekAutoHerald = async () => {
  const u = (window.NORA_APP && window.NORA_APP._curU) || JSON.parse(localStorage.getItem("nora_user_profile_v1") || "null");
  if (!u || !u.id) return;
  const pl = document.getElementById("nora-pin-lock"); if (pl && getComputedStyle(pl).display !== "none") return;
  const now = new Date(), jam = now.getHours();
  const tgl = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
  const idx = now.getDate() % 4;
  const tipsList = [
    "💡 Tips Pagi Nora: Ketuk tombol '📋 Salin' di halaman Profil untuk membagikan ID Nora kamu ke teman baru agar bisa langsung chat 1-on-1!",
    "💡 Tips Pagi Nora: Lagi bosan sendirian? Masuk ke tab 'Ruang Obrolan' dan gabung obrolan suara santai bareng warga Nora lainnya!",
    "💡 Tips Pagi Nora: Kamu bisa mengintip siapa saja yang mengunjungi profilmu lewat angka 'Dikunjungi' di halaman Profil lho!",
    "💡 Tips Pagi Nora: Gunakan tombol sapaan cepat '👋 Lambai' di ruang obrolan untuk menyapa kenalan baru dengan animasi seru!"
  ];
  const promoList = [
    "✨ Sorotan Efek Baru: Tampil memukau saat masuk room dengan 'Pangeran Pegasus & Putri Mawar' — lengkap dengan sayap mengepak dan hujan kelopak mawar!",
    "🔥 Efek Sultan Populer: 'Harimau Api & Supercar' hadir dengan auman garang dan bingkai mahkota emas menyala setiap kali kamu memasuki room!",
    "🪷 Koleksi Estetik: Coba efek masuk 'Teratai Emas Bercahaya' atau 'Kupu-Kupu Neon Kosmik' di Toko untuk membuat kehadiranmu makin berkelas!",
    "👑 Gaya Sultan Nora: Lengkapi profilmu dengan Border Eksklusif dan Efek Masuk Sultan di Toko agar namamu bersinar di setiap obrolan!"
  ];
  const tugas = [];
  if (jam >= 9) tugas.push({ key: tgl + "_09", text: tipsList[idx], shop: false });
  if (jam >= 15) tugas.push({ key: tgl + "_15", text: promoList[idx], shop: true });
  for (const t of tugas) {
    const lsKey = "nora_hr_sent_" + u.id + "_" + t.key;
    if (localStorage.getItem(lsKey)) continue;
    localStorage.setItem(lsKey, "1");
    const mid = "auto_" + t.key;
    try {
      const chk = await fetch(FB_CHAT + "/dm_chats/herald_" + u.id + "/" + mid + ".json?t=" + Date.now(), { cache: "no-store" });
      if (await chk.json()) continue;
      await fetch(FB_CHAT + "/dm_chats/herald_" + u.id + "/" + mid + ".json", {
        method: "PUT", headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ id: mid, from: "nora_herald", text: t.text, openShop: t.shop, ts: Date.now() })
      });
      await fetch(FB_CHAT + "/dm_inbox/" + u.id + "/nora_herald.json", {
        method: "PUT", headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ nama: "Nora Herald", lastText: t.text, ts: Date.now(), unread: 1 })
      });
    } catch (e) {}
  }
};
setTimeout(() => { if (window.NORA_CHAT_MOD) NORA_CHAT_MOD.cekAutoHerald(); }, 2500);
setInterval(() => { if (window.NORA_CHAT_MOD) NORA_CHAT_MOD.cekAutoHerald(); }, 60000);
