const FB_PROF = "https://" + ["creaz-visitor-default-rtdb","asia-southeast1","firebasedatabase","app"].join(".") + "/nora_app";
window.NORA_PROFILE_MOD = {
  renderProfil: async (u) => {
    const mainEl = document.getElementById("nora-main");
    if (!mainEl) return;
    const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === u.eqBorder);
    const isW = u.gender === "Wanita";
    const gClr = isW ? "#f472b6" : "#38bdf8";
    const tgl = new Date(Number(String(u.id).replace(/\D/g, "").slice(0, 13)) || Date.now());
    const bln = tgl.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
    mainEl.innerHTML =
      '<div class="card" style="padding:0;overflow:hidden;border-color:rgba(167,139,250,.28);">' +
        '<div style="height:96px;background:linear-gradient(135deg,#3b1d6e 0%,#6d28d9 48%,#be185d 100%);position:relative;"><div style="position:absolute;inset:0;background:radial-gradient(circle at 80% 25%,rgba(253,230,138,.3),transparent 55%);"></div><button onclick="if(window.NORA_SETTINGS_MOD)NORA_SETTINGS_MOD.bukaPengaturan()" title="Pengaturan" style="position:absolute;top:11px;left:11px;width:36px;height:36px;border-radius:12px;background:rgba(15,13,24,.58);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.22);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:6;"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f4f1fa" stroke-width="2.3" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg></button></div>' +
        '<div style="padding:0 16px 18px;position:relative;">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:-40px;margin-bottom:10px;">' +
            '<div class="' + (bObj?.cls || "") + '" style="width:78px;height:78px;border-radius:50%;background:' + u.grad + ';' + (bObj?.css || "border:3px solid #161422;") + 'display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;color:#fff;box-shadow:0 8px 22px rgba(0,0,0,.55);">' + u.nama[0] + '</div>' +
            '' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:6px;"><span style="font-weight:900;font-size:20px;color:#f4f1fa;">' + u.nama + '</span><span style="font-size:12.5px;font-weight:900;color:' + gClr + ';">' + (isW ? "♀" : "♂") + ' ' + u.umur + '</span></div>' +
          '<div style="font-size:12px;color:#a59ec2;margin-top:3px;display:flex;align-items:center;gap:6px;"><span>ID Nora: <b style="color:#cbd5e1;">' + u.id + '</b></span><button onclick="NORA_APP.salinIdWarga(\'' + u.id + '\')" style="background:rgba(255,255,255,.08);border:none;color:#e9d5ff;border-radius:6px;padding:2px 7px;font-size:11px;font-weight:800;cursor:pointer;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#e9d5ff" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="3"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Salin</button></div>' +
          '<div onclick="NORA_PROFILE_MOD.bukaEditBio()" style="margin-top:9px;display:inline-block;background:rgba(255,255,255,.06);border:1px solid rgba(167,139,250,.2);border-radius:99px;padding:5px 12px;font-size:12.5px;color:' + (u.bio ? "#f4f1fa" : "#a59ec2") + ';cursor:pointer;">' + (u.bio ? u.bio + "  ✏️" : "+ Tambah Bio") + '</div>' +
          '<div style="font-size:12px;color:#8e87ad;margin-top:9px;"><span style="display:inline-flex;align-items:center;gap:5px;"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" stroke-width="2.1"><rect x="3" y="4" width="18" height="18" rx="4" fill="rgba(167,139,250,.16)"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> Bergabung ' + bln + '</span></div>' +
          '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:9px;"><span style="background:rgba(139,92,246,.16);border:1px solid rgba(167,139,250,.3);color:#e9d5ff;font-size:11px;font-weight:800;display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:99px;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c084fc" stroke-width="2.2"><polygon points="12 2 19 9 12 22 5 9" fill="rgba(192,132,252,.22)"/></svg> ' + (bObj ? bObj.nama : "Border Polos") + '</span><span style="background:rgba(56,189,248,.14);border:1px solid rgba(56,189,248,.32);color:#7dd3fc;font-size:11px;font-weight:800;display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:99px;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2.2"><path d="M12 3l2.2 6.5L21 12l-6.8 2.5L12 21l-2.2-6.5L3 12l6.8-2.5z" fill="rgba(56,189,248,.22)"/></svg> ' + ((window.NORA_CATALOG?.ENTRANCES || []).find(x => x.id === u.eqEntrance)?.nama || "Tanpa Efek Masuk") + '</span></div>' +
          '<div id="prof-stats-row" style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:15px;padding-top:13px;border-top:1px solid rgba(167,139,250,.15);text-align:center;"><div onclick="NORA_PROFILE_MOD.lihatDaftar(\'following\')" style="cursor:pointer;"><b id="st-ing" style="font-size:16px;color:#fff;">0</b> <span style="font-size:11.5px;color:#a59ec2;">Mengikuti</span></div><div onclick="NORA_PROFILE_MOD.lihatDaftar(\'followers\')" style="cursor:pointer;"><b id="st-ers" style="font-size:16px;color:#fff;">0</b> <span style="font-size:11.5px;color:#a59ec2;">Pengikut</span></div><div onclick="NORA_PROFILE_MOD.lihatDaftar(\'visitors\')" style="position:relative;cursor:pointer;"><span id="st-vis-new" style="display:none;position:absolute;top:-13px;left:50%;transform:translateX(-50%);background:#7c3aed;color:#fff;font-size:9.5px;font-weight:900;padding:1px 6px;border-radius:99px;">+0</span><b id="st-vis" style="font-size:16px;color:#fff;">0</b> <span style="font-size:11.5px;color:#a59ec2;">Dikunjungi</span></div><div><b id="st-rm" style="font-size:16px;color:#fff;">0</b> <span style="font-size:11.5px;color:#a59ec2;">Room</span></div></div>' +
          '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;margin-top:15px;"><button class="btn-soft" style="padding:9px 4px!important;font-size:12px!important;white-space:nowrap;" onclick="NORA_APP.daftarAkun()">Edit Profil</button><button onclick="NORA_APP.bukaTas()" style="background:rgba(139,92,246,.24);border:1px solid rgba(167,139,250,.5);color:#e9d5ff;border-radius:99px;display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:9px 4px;font-size:12px;font-weight:900;white-space:nowrap;cursor:pointer;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e9d5ff" stroke-width="2.2"><path d="M6 7h12l1 13H5L6 7z" fill="rgba(233,213,255,.18)"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg> Tas (' + (u.owned || []).length + ')</button></div>' +
        '</div>' +
      '</div><div id="prof-my-posts" style="margin-top:14px;"></div>';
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
  ov.innerHTML = '<div class="card" style="width:100%;max-width:350px;max-height:72vh;display:flex;flex-direction:column;"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;"><span style="font-weight:900;font-size:16px;">👥 ' + jdl + '</span><button onclick="document.getElementById(\'nora-modal\').remove()" style="background:none;border:none;color:#a59ec2;font-size:18px;">✕</button></div><div id="soc-list-box" style="overflow-y:auto;display:flex;flex-direction:column;gap:7px;">Memuat...</div></div>';
  try {
    const r = await fetch(FB_PROF + "/social/" + u.id + "/" + jenis + ".json?t=" + Date.now(), { cache: "no-store" });
    const arr = Object.values((await r.json()) || {}).filter(x => x && x.nama);
    document.getElementById("soc-list-box").innerHTML = arr.length ? arr.map(p => '<div onclick="document.getElementById(\'nora-modal\').remove();NORA_PROFILE_MOD.bukaProfilWarga(\'' + p.id + '\')" style="display:flex;align-items:center;gap:10px;padding:9px;background:#181526;border-radius:12px;cursor:pointer;"><div style="width:38px;height:38px;border-radius:50%;background:' + (p.grad || "#8b5cf6") + ';display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff;">' + p.nama[0] + '</div><div style="flex:1;font-weight:900;font-size:14px;">' + p.nama + '</div><span style="font-size:12px;color:#f472b6;">Lihat ›</span></div>').join("") : '<div style="text-align:center;padding:18px;color:#a59ec2;">Belum ada data.</div>';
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
