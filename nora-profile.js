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
  ov.innerHTML = '<div class="card" style="width:100%;max-width:340px;"><div style="font-weight:900;font-size:16px;margin-bottom:8px;">✏️ Ubah Status / Bio Profil</div><input id="nora-bio-inp" maxlength="60" value="' + (u.bio || "").replace(/"/g, "&quot;") + '" placeholder="Tulis status singkat..." style="width:100%;background:#12101c;border:1px solid #3b335c;border-radius:12px;padding:11px;color:#fff;font-size:14px;margin-bottom:12px;"><div style="display:flex;gap:8px;"><button onclick="document.getElementById(\'nora-modal\').remove()" style="flex:1;background:rgba(255,255,255,.08);border:none;color:#cbd5e1;border-radius:12px;padding:10px;font-weight:800;">Batal</button><button id="nora-bio-save" class="btn-soft" style="flex:1;border-radius:12px;">Simpan</button></div></div>';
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
    ov.innerHTML = '<div class="card" style="width:100%;max-width:350px;padding:0;overflow:hidden;"><div style="height:74px;background:linear-gradient(135deg,#3b1d6e,#be185d);position:relative;"><button onclick="document.getElementById(\'nora-modal\').remove()" style="position:absolute;top:8px;right:10px;background:rgba(0,0,0,.45);border:none;color:#fff;width:28px;height:28px;border-radius:50%;">✕</button></div><div style="padding:0 16px 16px;text-align:center;"><div style="width:68px;height:68px;border-radius:50%;background:' + (p.grad || "#8b5cf6") + ';border:3px solid #161422;margin:-34px auto 8px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;color:#fff;">' + p.nama[0] + '</div><div style="font-weight:900;font-size:18px;">' + p.nama + '</div><div style="font-size:11.5px;color:#a59ec2;">ID: ' + p.id + '</div>' + (p.bio ? '<div style="margin-top:8px;font-size:12.5px;background:rgba(255,255,255,.06);padding:6px 10px;border-radius:10px;">💬 ' + p.bio + '</div>' : '') + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:12px 0;padding:10px 0;border-top:1px solid rgba(167,139,250,.15);border-bottom:1px solid rgba(167,139,250,.15);"><div><b>' + Object.keys(soc.following || {}).length + '</b><div style="font-size:11px;color:#a59ec2;">Mengikuti</div></div><div><b>' + Object.keys(soc.followers || {}).length + '</b><div style="font-size:11px;color:#a59ec2;">Pengikut</div></div><div><b>' + Object.keys(soc.visitors || {}).length + '</b><div style="font-size:11px;color:#a59ec2;">Dikunjungi</div></div></div><div style="display:flex;gap:8px;"><button id="peer-flw-btn" style="flex:1;background:' + (isFlw ? "rgba(52,211,153,.2)" : "linear-gradient(135deg,#8b5cf6,#ec4899)") + ';border:' + (isFlw ? "1px solid #34d399" : "none") + ';color:' + (isFlw ? "#6ee7b7" : "#fff") + ';border-radius:99px;padding:10px;font-weight:900;">' + (isFlw ? "✓ Mengikuti" : "+ Ikuti") + '</button><button onclick="document.getElementById(\'nora-modal\').remove();NORA_APP.bukaRuangChat(NORA_APP.getUser(),{id:\'' + p.id + '\',nama:\'' + p.nama.replace(/'/g, "") + '\',grad:\'' + (p.grad || "#8b5cf6") + '\'})" style="flex:1;background:rgba(56,189,248,.18);border:1px solid #38bdf8;color:#7dd3fc;border-radius:99px;padding:10px;font-weight:900;">💬 Chat</button></div></div></div>';
    document.getElementById("peer-flw-btn").onclick = async () => {
      if (isFlw) { await Promise.all([fetch(FB_PROF + "/social/" + tid + "/followers/" + me.id + ".json", { method: "DELETE" }), fetch(FB_PROF + "/social/" + me.id + "/following/" + tid + ".json", { method: "DELETE" })]); }
      else { await Promise.all([fetch(FB_PROF + "/social/" + tid + "/followers/" + me.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ id: me.id, nama: me.nama, grad: me.grad }) }), fetch(FB_PROF + "/social/" + me.id + "/following/" + tid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ id: p.id, nama: p.nama, grad: p.grad }) })]); }
      NORA_PROFILE_MOD.bukaProfilWarga(tid);
    };
  } catch (e) {}
};
