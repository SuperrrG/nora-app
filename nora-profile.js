const FB_PROF = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
window.NORA_PROFILE_MOD = {
  renderProfil: async (u) => {
    const mainEl = document.getElementById("nora-main"); if (!mainEl) return;
    const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === u.eqBorder);
    const isW = u.gender === "Wanita", gClr = isW ? "#f472b6" : "#38bdf8";
    const tgl = new Date(Number(String(u.id).replace(/\D/g, "").slice(0, 13)) || Date.now());
    const bln = tgl.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
    let cs = { ing: 0, ers: 0, vis: 0, rm: 0 }; try { cs = JSON.parse(localStorage.getItem("nora_prof_stats_" + u.id)) || cs; } catch (e) {}
    const icCopy = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#e9d5ff" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="3"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
    const icCal = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2.1"><rect x="3" y="4" width="18" height="18" rx="4" fill="rgba(167,139,250,.16)"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
    const icBag = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#e9d5ff" stroke-width="2.2"><path d="M6 7h12l1 13H5L6 7z" fill="rgba(233,213,255,.18)"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>';
    mainEl.innerHTML =
      '<div style="position:relative;margin:0 -10px 12px;border-bottom:1px solid rgba(167,139,250,.18);background:rgba(24,21,38,.65);">' +
        '<div style="height:94px;background:linear-gradient(135deg,#3b1d6e 0%,#6d28d9 48%,#be185d 100%);position:relative;">' +
          '<button onclick="if(window.NORA_SETTINGS_MOD)NORA_SETTINGS_MOD.bukaPengaturan()" style="position:absolute;top:10px;left:12px;width:34px;height:34px;border-radius:11px;background:rgba(15,13,24,.55);border:1px solid rgba(255,255,255,.2);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:6;"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#f4f1fa" stroke-width="2.3" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg></button>' +
        '</div>' +
        '<div style="padding:0 14px 12px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:-34px;margin-bottom:8px;">' +
            '<div class="' + (bObj?.cls || "") + '" style="width:68px;height:68px;border-radius:50%;background:' + u.grad + ';' + (bObj?.css || "border:3px solid #161422;") + 'display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;color:#fff;position:relative;z-index:3;">' + u.nama[0] + '</div>' +
            '<div style="display:flex;gap:6px;"><button onclick="NORA_APP.daftarAkun()" style="background:rgba(255,255,255,.08);border:1px solid rgba(167,139,250,.35);color:#f4f1fa;border-radius:99px;padding:6px 12px;font-size:11.5px;font-weight:800;cursor:pointer;">Edit Profil</button><button onclick="NORA_APP.bukaTas()" style="display:inline-flex;align-items:center;gap:4px;background:rgba(139,92,246,.24);border:1px solid rgba(167,139,250,.48);color:#e9d5ff;border-radius:99px;padding:6px 12px;font-size:11.5px;font-weight:800;cursor:pointer;">' + icBag + ' Tas (' + (u.owned || []).length + ')</button></div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px;"><span style="font-weight:900;font-size:19px;color:#fff;">' + u.nama + '</span><span style="font-size:12px;font-weight:900;color:' + gClr + ';">' + (isW ? "♀" : "♂") + ' ' + u.umur + '</span></div>' +
          '<div style="font-size:11.5px;color:#a59ec2;margin-top:2px;display:flex;align-items:center;gap:6px;"><span>ID Nora: <b style="color:#cbd5e1;">' + u.id + '</b></span><button onclick="NORA_APP.salinIdWarga(\'' + u.id + '\')" style="display:inline-flex;align-items:center;gap:3px;background:rgba(255,255,255,.08);border:none;color:#e9d5ff;border-radius:6px;padding:2px 6px;font-size:10.5px;font-weight:800;">' + icCopy + ' Salin</button></div>' +
          '<div onclick="NORA_PROFILE_MOD.bukaEditBio()" style="margin-top:7px;display:inline-block;background:rgba(255,255,255,.07);border-radius:99px;padding:4px 11px;font-size:12px;color:' + (u.bio ? "#f4f1fa" : "#a59ec2") + ';cursor:pointer;">' + (u.bio ? u.bio + " ✏️" : "+ Tambah Bio") + '</div>' +
          '<div style="font-size:11.5px;color:#8e87ad;margin-top:7px;display:flex;align-items:center;gap:5px;">' + icCal + ' Bergabung ' + bln + '</div>' +
          '<div id="prof-stats-row" style="display:flex;align-items:center;gap:14px;margin-top:11px;padding-bottom:10px;border-bottom:1px solid rgba(167,139,250,.14);">' +
            '<div onclick="NORA_PROFILE_MOD.lihatDaftar(\'following\')" style="cursor:pointer;"><b id="st-ing" style="font-size:14.5px;color:#fff;">' + (cs.ing || 0) + '</b> <span style="font-size:11.5px;color:#a59ec2;">Mengikuti</span></div>' +
            '<div onclick="NORA_PROFILE_MOD.lihatDaftar(\'followers\')" style="cursor:pointer;"><b id="st-ers" style="font-size:14.5px;color:#fff;">' + (cs.ers || 0) + '</b> <span style="font-size:11.5px;color:#a59ec2;">Pengikut</span></div>' +
            '<div onclick="NORA_PROFILE_MOD.lihatDaftar(\'visitors\')" style="position:relative;cursor:pointer;"><span id="st-vis-new" style="display:none;position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:#7c3aed;color:#fff;font-size:9px;font-weight:900;padding:1px 5px;border-radius:99px;">+0</span><b id="st-vis" style="font-size:14.5px;color:#fff;">' + (cs.vis || 0) + '</b> <span style="font-size:11.5px;color:#a59ec2;">Dikunjungi</span></div>' +
            '<div><b id="st-rm" style="font-size:14.5px;color:#fff;">' + (cs.rm || 0) + '</b> <span style="font-size:11.5px;color:#a59ec2;">Room</span></div>' +
          '</div>' +
        '</div>' +
      '</div><div id="prof-my-posts"></div>';
    NORA_PROFILE_MOD.muatStatistik(u.id);
    if (window.NORA_POSTS_MOD) NORA_POSTS_MOD.renderProfilSlot(u);
  }
};
window.NORA_PROFILE_MOD.muatStatistik = async (uid) => {
  try {
    const [rSoc, rRm] = await Promise.all([
      fetch(FB_PROF + "/social/" + uid + ".json?t=" + Date.now(), { cache: "no-store" }),
      fetch(FB_PROF + "/rooms.json?t=" + Date.now(), { cache: "no-store" })
    ]);
    const soc = (await rSoc.json()) || {};
    const rms = Object.values((await rRm.json()) || {}).filter(x => x && x.hostId === uid);
    const vis = Object.keys(soc.visitors || {}).length;
    const diff = Math.max(0, vis - Number(localStorage.getItem("nora_vis_seen_" + uid) || 0));
    if (document.getElementById("st-ing")) document.getElementById("st-ing").textContent = Object.keys(soc.following || {}).length;
    if (document.getElementById("st-ers")) document.getElementById("st-ers").textContent = Object.keys(soc.followers || {}).length;
    if (document.getElementById("st-vis")) document.getElementById("st-vis").textContent = vis;
    if (document.getElementById("st-rm")) document.getElementById("st-rm").textContent = rms.length;
    try { localStorage.setItem("nora_prof_stats_" + uid, JSON.stringify({ ing: Object.keys(soc.following || {}).length, ers: Object.keys(soc.followers || {}).length, vis: vis, rm: rms.length })); } catch (e) {}
    const b = document.getElementById("st-vis-new");
    if (b && diff > 0) { b.style.display = "inline-block"; b.textContent = "+" + diff; }
  } catch (e) {}
};
window.NORA_PROFILE_MOD.bukaEditBio = () => {
  const u = NORA_APP.getUser(); if (!u) return;
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:340px;"><div style="font-weight:900;font-size:16px;margin-bottom:8px;">✏️ Edit Bio Profil</div><input id="nora-bio-inp" maxlength="60" value="' + (u.bio || "").replace(/"/g, "&quot;") + '" placeholder="Tulis status singkat..." style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:11px;color:#fff;font-size:14px;margin-bottom:12px;"><div style="display:flex;gap:8px;"><button onclick="document.getElementById(\'nora-modal\').remove()" style="flex:1;background:rgba(255,255,255,.08);border:none;color:#cbd5e1;border-radius:12px;padding:10px;font-weight:800;">Batal</button><button id="nora-bio-save" class="btn-soft" style="flex:1;border-radius:12px;">Simpan</button></div></div>';
  document.getElementById("nora-bio-save").onclick = async () => { u.bio = document.getElementById("nora-bio-inp").value.trim(); await NORA_APP.simpanUser(u); ov.remove(); NORA_PROFILE_MOD.renderProfil(u); };
};
window.NORA_PROFILE_MOD.lihatDaftar = async (jenis) => {
  const u = NORA_APP.getUser(); if (!u) return;
  if (jenis === "visitors") {
    localStorage.setItem("nora_vis_seen_" + u.id, String(Number(document.getElementById("st-vis")?.textContent || 0)));
    const b = document.getElementById("st-vis-new"); if (b) b.style.display = "none";
  }
  const jdl = jenis === "following" ? "Mengikuti" : (jenis === "followers" ? "Pengikut" : "Pengunjung Profil");
  const ov = NORA_APP.buatModalBase();
  const cKey = "nora_soc_" + u.id + "_" + jenis;
  ov.innerHTML = '<div class="card" style="width:100%;max-width:350px;max-height:72vh;display:flex;flex-direction:column;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="display:inline-flex;align-items:center;gap:7px;font-weight:900;font-size:16px;">' + '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2"><circle cx="9" cy="8" r="3.5" fill="rgba(56,189,248,.2)"/><path d="M3 19c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4.5 1.8 4.5 4.5"/></svg>' + ' ' + jdl + '</span><button onclick="document.getElementById(\'nora-modal\').remove()" style="background:none;border:none;color:#a59ec2;font-size:18px;">✕</button></div><div id="soc-list-box" style="overflow-y:auto;display:flex;flex-direction:column;gap:7px;">' + (localStorage.getItem(cKey) || '<div style="text-align:center;padding:18px;color:#a59ec2;font-size:13px;">Belum ada data.</div>') + '</div></div>';
  try {
    const r = await fetch(FB_PROF + "/social/" + u.id + "/" + jenis + ".json?t=" + Date.now(), { cache: "no-store" });
    const arr = Object.values((await r.json()) || {}).filter(x => x && x.nama);
    const htmS = arr.length ? arr.map(p => '<div onclick="document.getElementById(\'nora-modal\').remove();NORA_PROFILE_MOD.bukaProfilWarga(\'' + p.id + '\')" style="display:flex;align-items:center;gap:10px;padding:9px;background:#181526;border-radius:12px;cursor:pointer;"><div style="width:38px;height:38px;border-radius:50%;background:' + (p.grad || "#8b5cf6") + ';display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff;">' + p.nama[0] + '</div><div style="flex:1;font-weight:900;font-size:14px;">' + p.nama + '</div><span style="font-size:12px;color:#f472b6;">Lihat ›</span></div>').join("") : '<div style="text-align:center;padding:18px;color:#a59ec2;font-size:13px;">Belum ada data.</div>';
    const boxS = document.getElementById("soc-list-box"); if (boxS && boxS.innerHTML !== htmS) boxS.innerHTML = htmS;
    try { localStorage.setItem(cKey, htmS); } catch (e) {}
  } catch (e) {}
};
window.NORA_PROFILE_MOD.bukaProfilWarga = async (tid) => {
  const me = NORA_APP.getUser(); if (!me || !tid || tid === "nora_herald") return;
  if (tid === me.id) { NORA_PROFILE_MOD.renderProfil(me); return; }
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:350px;text-align:center;padding:24px;">Memuat profil...</div>';
  try {
    await fetch(FB_PROF + "/social/" + tid + "/visitors/" + me.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ id: me.id, nama: me.nama, grad: me.grad, ts: Date.now() }) }).catch(() => {});
    const [ru, rs] = await Promise.all([fetch(FB_PROF + "/users/" + tid + ".json?t=" + Date.now(), { cache: "no-store" }), fetch(FB_PROF + "/social/" + tid + ".json?t=" + Date.now(), { cache: "no-store" })]);
    const p = await ru.json(), soc = (await rs.json()) || {}; if (!p || !p.nama) { ov.remove(); return; }
    const isFlw = !!(soc.followers && soc.followers[me.id]);
    ov.innerHTML = '<div class="card" style="width:100%;max-width:350px;padding:0;overflow:hidden;"><div style="height:74px;background:linear-gradient(135deg,#3b1d6e,#be185d);position:relative;"><button onclick="document.getElementById(\'nora-modal\').remove()" style="position:absolute;top:8px;right:10px;background:rgba(0,0,0,.45);border:none;color:#fff;width:28px;height:28px;border-radius:50%;">✕</button></div><div style="padding:0 16px 16px;text-align:center;"><div style="width:68px;height:68px;border-radius:50%;background:' + (p.grad || "#8b5cf6") + ';border:3px solid #161422;margin:-34px auto 8px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;color:#fff;">' + p.nama[0] + '</div><div style="font-weight:900;font-size:18px;">' + p.nama + '</div><div style="font-size:11.5px;color:#a59ec2;">ID: ' + p.id + '</div>' + (p.bio ? '<div style="margin-top:8px;font-size:12.5px;background:rgba(255,255,255,.06);padding:6px 10px;border-radius:10px;">💬 ' + p.bio + '</div>' : '') + '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:12px 0;padding:10px 0;border-top:1px solid rgba(167,139,250,.15);border-bottom:1px solid rgba(167,139,250,.15);"><div><b>' + Object.keys(soc.following || {}).length + '</b><div style="font-size:11px;color:#a59ec2;">Mengikuti</div></div><div><b>' + Object.keys(soc.followers || {}).length + '</b><div style="font-size:11px;color:#a59ec2;">Pengikut</div></div><div><b>' + Object.keys(soc.visitors || {}).length + '</b><div style="font-size:11px;color:#a59ec2;">Dikunjungi</div></div></div><div style="display:flex;gap:8px;"><button id="peer-flw-btn" style="flex:1;background:' + (isFlw ? "rgba(52,211,153,.2)" : "linear-gradient(135deg,#8b5cf6,#ec4899)") + ';border:' + (isFlw ? "1px solid #34d399" : "none") + ';color:' + (isFlw ? "#6ee7b7" : "#fff") + ';border-radius:99px;padding:10px;font-weight:900;">' + (isFlw ? "✓ Mengikuti" : "+ Ikuti") + '</button><button onclick="document.getElementById(\'nora-modal\').remove();NORA_APP.bukaRuangChat(NORA_APP.getUser(),{id:\'' + p.id + '\',nama:\'' + p.nama.replace(/'/g, "") + '\',grad:\'' + (p.grad || "#8b5cf6") + '\'})" style="flex:1;background:rgba(56,189,248,.18);border:1px solid #38bdf8;color:#7dd3fc;border-radius:99px;padding:10px;font-weight:900;">💬 Chat</button></div></div></div>';
    document.getElementById("peer-flw-btn").onclick = async () => {
      if (isFlw) { await Promise.all([fetch(FB_PROF + "/social/" + tid + "/followers/" + me.id + ".json", { method: "DELETE" }), fetch(FB_PROF + "/social/" + me.id + "/following/" + tid + ".json", { method: "DELETE" })]); }
      else { await Promise.all([fetch(FB_PROF + "/social/" + tid + "/followers/" + me.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ id: me.id, nama: me.nama, grad: me.grad }) }), fetch(FB_PROF + "/social/" + me.id + "/following/" + tid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ id: p.id, nama: p.nama, grad: p.grad }) })]); }
      NORA_PROFILE_MOD.bukaProfilWarga(tid);
    };
  } catch (e) {}
};
