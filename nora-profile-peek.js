window.NORA_PROFILE_MOD.bukaProfilWarga = async (tid) => {
  const me = NORA_APP.getUser(); if (!me || !tid || tid === "nora_herald") return;
  if (tid === me.id) { NORA_PROFILE_MOD.renderProfil(me); return; }
  const ov = NORA_APP.buatModalBase();
  ov.innerHTML = '<div class="card" style="width:100%;max-width:340px;text-align:center;padding:22px;color:#a59ec2;">Mengintip profil...</div>';
  try {
    await fetch(FB_PROF + "/social/" + tid + "/visitors/" + me.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ id: me.id, nama: me.nama, grad: me.grad, ts: Date.now() }) }).catch(() => {});
    const [ru, rs, rp] = await Promise.all([
      fetch(FB_PROF + "/users/" + tid + ".json?t=" + Date.now(), { cache: "no-store" }),
      fetch(FB_PROF + "/social/" + tid + ".json?t=" + Date.now(), { cache: "no-store" }),
      fetch(FB_PROF + "/posts.json?t=" + Date.now(), { cache: "no-store" })
    ]);
    const p = await ru.json(), soc = (await rs.json()) || {}, allPosts = (await rp.json()) || {};
    if (!p || !p.nama) { ov.remove(); return; }
    const isFlw = !!(soc.followers && soc.followers[me.id]);
    const isW = p.gender === "Wanita";
    const gBadge = p.gender ? '<span style="font-size:12px;font-weight:900;color:' + (isW ? "#f472b6" : "#38bdf8") + ';">' + (isW ? "♀" : "♂") + ' ' + (p.umur || "") + '</span>' : "";
    const myPosts = Object.values(allPosts).filter(x => x && x.uid === tid).sort((a, b) => (b.ts || 0) - (a.ts || 0));

    ov.innerHTML =
      '<div class="card" style="width:100%;max-width:345px;padding:0;overflow:hidden;border-color:rgba(244,114,182,.45);box-shadow:0 16px 40px rgba(0,0,0,.65);">' +
        '<div style="height:68px;background:linear-gradient(135deg,#3b1d6e,#be185d);position:relative;">' +
          '<button onclick="document.getElementById(\'nora-modal\').remove()" style="position:absolute;top:8px;right:10px;background:rgba(0,0,0,.45);border:none;color:#fff;width:28px;height:28px;border-radius:50%;cursor:pointer;z-index:5;">✕</button>' +
        '</div>' +
        '<div style="padding:0 16px 16px;text-align:center;">' +
          '<div id="peek-expand-area" style="cursor:pointer;">' +
            '<div style="width:72px;height:72px;border-radius:50%;background:' + (p.grad || "#8b5cf6") + ';border:3.5px solid #161422;margin:-36px auto 8px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#fff;position:relative;z-index:3;box-shadow:0 6px 18px rgba(0,0,0,.5);">' + p.nama[0] + '</div>' +
            '<div style="font-weight:900;font-size:18.5px;color:#fff;">' + p.nama + ' ' + gBadge + '</div>' +
            '<div style="font-size:11.5px;color:#a59ec2;margin-top:2px;">ID: ' + p.id + '</div>' +
            (p.bio ? '<div style="margin-top:7px;font-size:12.5px;color:#e2e8f0;">💬 ' + p.bio + '</div>' : '') +
            '<div style="margin-top:8px;font-size:11.5px;color:#f472b6;font-weight:800;">Ketuk kartu profil untuk layar penuh ›</div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;margin-top:13px;">' +
            '<button id="peek-flw-btn" style="flex:1;background:' + (isFlw ? "rgba(52,211,153,.2)" : "linear-gradient(135deg,#8b5cf6,#ec4899)") + ';border:' + (isFlw ? "1px solid #34d399" : "none") + ';color:' + (isFlw ? "#6ee7b7" : "#fff") + ';border-radius:99px;padding:10px;font-weight:900;font-size:13px;cursor:pointer;">' + (isFlw ? "✓ Mengikuti" : "+ Ikuti") + '</button>' +
            '<button onclick="document.getElementById(\'nora-modal\').remove();NORA_APP.bukaRuangChat(NORA_APP.getUser(),{id:\'' + p.id + '\',nama:\'' + p.nama.replace(/'/g, "") + '\',grad:\'' + (p.grad || "#8b5cf6") + '\'})" style="flex:1;background:rgba(56,189,248,.18);border:1px solid #38bdf8;color:#7dd3fc;border-radius:99px;padding:10px;font-weight:900;font-size:13px;cursor:pointer;">💬 Chat</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.getElementById("peek-flw-btn").onclick = async () => {
      if (isFlw) { await Promise.all([fetch(FB_PROF + "/social/" + tid + "/followers/" + me.id + ".json", { method: "DELETE" }), fetch(FB_PROF + "/social/" + me.id + "/following/" + tid + ".json", { method: "DELETE" })]); }
      else { await Promise.all([fetch(FB_PROF + "/social/" + tid + "/followers/" + me.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ id: me.id, nama: me.nama, grad: me.grad }) }), fetch(FB_PROF + "/social/" + me.id + "/following/" + tid + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ id: p.id, nama: p.nama, grad: p.grad }) })]); }
      NORA_PROFILE_MOD.bukaProfilWarga(tid);
    };

    document.getElementById("peek-expand-area").onclick = () => {
      ov.remove();
      NORA_PROFILE_MOD.bukaProfilPenuh(p, soc, myPosts, isFlw);
    };
  } catch (e) {}
};
window.NORA_PROFILE_MOD.bukaProfilPenuh = (p, soc, posts, isFlw) => {
  document.querySelectorAll(".nora-full-prof").forEach(e => e.remove());
  const me = NORA_APP.getUser();
  const isW = p.gender === "Wanita";
  const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === p.eqBorder);
  const fs = document.createElement("div");
  fs.className = "nora-full-prof";
  fs.style.cssText = "position:fixed;inset:0;max-width:440px;margin:0 auto;background:#13111e;z-index:250;display:flex;flex-direction:column;overflow-y:auto;animation:noraSlideChat .22s ease;";
  const postsHtml = posts.length ? posts.map(pt => '<div class="card" style="margin-bottom:8px;padding:12px;"><div style="font-size:14px;color:#f4f1fa;">' + (pt.text || "") + '</div><div style="font-size:11px;color:#8e87ad;margin-top:6px;">' + new Date(pt.ts || Date.now()).toLocaleDateString("id-ID") + '</div></div>').join("") : '<div style="text-align:center;padding:34px 16px;color:#8e87ad;font-size:13.5px;background:rgba(255,255,255,.03);border-radius:16px;border:1px dashed rgba(167,139,250,.2);">📭 Belum ada postingan dari ' + p.nama + '</div>';

  fs.innerHTML =
    '<div style="height:125px;background:linear-gradient(135deg,#3b1d6e 0%,#6d28d9 50%,#be185d 100%);position:relative;flex-shrink:0;">' +
      '<button onclick="this.closest(\'.nora-full-prof\').remove()" style="position:absolute;top:12px;left:12px;background:rgba(0,0,0,.45);border:none;color:#fff;width:36px;height:36px;border-radius:12px;font-size:20px;cursor:pointer;">‹</button>' +
    '</div>' +
    '<div style="padding:0 16px 24px;flex:1;">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:-42px;margin-bottom:10px;position:relative;z-index:3;">' +
        '<div class="' + (bObj?.cls || "") + '" style="width:82px;height:82px;border-radius:50%;background:' + (p.grad || "#8b5cf6") + ';' + (bObj?.css || "border:3.5px solid #13111e;") + 'display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.6);">' + p.nama[0] + '</div>' +
        '<div style="display:flex;gap:8px;">' +
          '<button id="fs-flw-btn" style="background:' + (isFlw ? "rgba(52,211,153,.2)" : "linear-gradient(135deg,#8b5cf6,#ec4899)") + ';border:' + (isFlw ? "1px solid #34d399" : "none") + ';color:' + (isFlw ? "#6ee7b7" : "#fff") + ';border-radius:99px;padding:9px 16px;font-weight:900;font-size:13px;cursor:pointer;">' + (isFlw ? "✓ Mengikuti" : "+ Ikuti") + '</button>' +
          '<button onclick="this.closest(\'.nora-full-prof\').remove();NORA_APP.bukaRuangChat(NORA_APP.getUser(),{id:\'' + p.id + '\',nama:\'' + p.nama.replace(/'/g, "") + '\',grad:\'' + (p.grad || "#8b5cf6") + '\'})" style="background:rgba(56,189,248,.18);border:1px solid #38bdf8;color:#7dd3fc;border-radius:99px;padding:9px 15px;font-weight:900;font-size:13px;cursor:pointer;">💬 Chat</button>' +
        '</div>' +
      '</div>' +
      '<div style="font-weight:900;font-size:21px;color:#fff;">' + p.nama + ' <span style="font-size:13px;color:' + (isW ? "#f472b6" : "#38bdf8") + ';">' + (isW ? "♀" : "♂") + ' ' + (p.umur || "") + '</span></div>' +
      '<div style="font-size:12px;color:#a59ec2;margin-top:2px;">ID Nora: ' + p.id + '</div>' +
      '<div style="margin-top:8px;font-size:13px;color:#cbd5e1;">' + (p.bio ? "💬 " + p.bio : "Belum ada bio status.") + '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:15px 0;padding:12px 0;border-top:1px solid rgba(167,139,250,.15);border-bottom:1px solid rgba(167,139,250,.15);text-align:center;">' +
        '<div><b style="font-size:16px;">' + Object.keys(soc.following || {}).length + '</b> <span style="font-size:12px;color:#a59ec2;">Mengikuti</span></div>' +
        '<div><b style="font-size:16px;">' + Object.keys(soc.followers || {}).length + '</b> <span style="font-size:12px;color:#a59ec2;">Pengikut</span></div>' +
        '<div><b style="font-size:16px;">' + Object.keys(soc.visitors || {}).length + '</b> <span style="font-size:12px;color:#a59ec2;">Dikunjungi</span></div>' +
      '</div>' +
      '<div style="font-weight:900;font-size:15px;color:#f4f1fa;margin-bottom:10px;">📝 Postingan (' + posts.length + ')</div>' +
      postsHtml +
    '</div>';
  document.body.appendChild(fs);
  document.getElementById("fs-flw-btn").onclick = async () => {
    if (isFlw) { await Promise.all([fetch(FB_PROF + "/social/" + p.id + "/followers/" + me.id + ".json", { method: "DELETE" }), fetch(FB_PROF + "/social/" + me.id + "/following/" + p.id + ".json", { method: "DELETE" })]); }
    else { await Promise.all([fetch(FB_PROF + "/social/" + p.id + "/followers/" + me.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ id: me.id, nama: me.nama, grad: me.grad }) }), fetch(FB_PROF + "/social/" + me.id + "/following/" + p.id + ".json", { method: "PUT", headers: {"Content-Type":"application/json"}, body: JSON.stringify({ id: p.id, nama: p.nama, grad: p.grad }) })]); }
    fs.remove();
    NORA_PROFILE_MOD.bukaProfilWarga(p.id);
  };
};
