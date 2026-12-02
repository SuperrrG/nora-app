window.NORA_CANVAS_FX = {
  putarKupuNeon: function (userObj) {
    document.querySelectorAll(".nora-canvas-stage").forEach(e => e.remove());
    const wrap = document.createElement("div");
    wrap.className = "nora-canvas-stage";
    wrap.style.cssText = "position:fixed;inset:0;z-index:9995;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(10,8,24,.82) 0%,rgba(2,2,8,.94) 100%);transition:opacity .5s ease;";
    const cvs = document.createElement("canvas");
    cvs.width = 450; cvs.height = 780;
    cvs.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:contain;";
    wrap.appendChild(cvs);

    const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === (userObj && userObj.eqBorder));
    const nama = (userObj && userObj.nama) || "Wizarddd";
    const grad = (userObj && userObj.grad) || "linear-gradient(135deg,#8b5cf6,#ec4899)";
    const badge = document.createElement("div");
    badge.style.cssText = "position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;margin-top:165px;opacity:0;transform:scale(.65);transition:all .6s cubic-bezier(.22,1,.36,1);";
    badge.innerHTML = `<div style="position:relative;width:86px;height:86px;display:flex;align-items:center;justify-content:center;margin-bottom:8px;">
        <div style="position:absolute;inset:0;border-radius:50%;border:2px dashed #fde047;box-shadow:0 0 24px #38bdf8,inset 0 0 14px #f472b6;animation:ringSpin 4s linear infinite;"></div>
        <div class="${bObj?.cls||""}" style="width:66px;height:66px;border-radius:50%;background:${grad};${bObj?.css||"border:2.5px solid #fde047;"}display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;color:#fff;position:relative;z-index:2;">${nama[0]}</div>
        <span style="position:absolute;top:-7px;font-size:17px;">👑</span>
      </div>
      <div style="background:linear-gradient(90deg,rgba(14,116,144,.94),rgba(124,58,237,.95),rgba(219,39,119,.94));border:1.5px solid #fde68a;border-radius:99px;padding:6px 18px;box-shadow:0 0 24px rgba(56,189,248,.85);font-weight:900;font-size:13px;color:#fff;">🦋 ${nama} memasuki ruang obrolan!</div>`;
    wrap.appendChild(badge);
    document.body.appendChild(wrap);

    const ctx = cvs.getContext("2d");
    const cx = cvs.width / 2, cy = cvs.height / 2 - 35;
    const cols = ["#27edff", "#20aaff", "#5865ff", "#a64aff", "#ff4bc8", "#ffad42", "#fff06a", "#65f5a0"];
    const bez = (p0, p1, p2, p3, t) => {
      const u = 1 - t;
      return {
        x: u*u*u*p0.x + 3*u*u*t*p1.x + 3*u*t*t*p2.x + t*t*t*p3.x,
        y: u*u*u*p0.y + 3*u*u*t*p1.y + 3*u*t*t*p2.y + t*t*t*p3.y
      };
    };

    const wingSide = (s) => [
      [{x:cx,y:cy-18},{x:cx+s*68,y:cy-195},{x:cx+s*212,y:cy-190},{x:cx+s*195,y:cy-75}],
      [{x:cx+s*195,y:cy-75},{x:cx+s*182,y:cy-22},{x:cx+s*158,y:cy+12},{x:cx+s*112,y:cy+22}],
      [{x:cx+s*112,y:cy+22},{x:cx+s*162,y:cy+52},{x:cx+s*148,y:cy+135},{x:cx+s*102,y:cy+165}],
      [{x:cx+s*102,y:cy+165},{x:cx+s*115,y:cy+215},{x:cx+s*92,y:cy+235},{x:cx+s*80,y:cy+190}],
      [{x:cx+s*80,y:cy+190},{x:cx+s*48,y:cy+175},{x:cx+s*22,y:cy+118},{x:cx,y:cy+42}]
    ];
    const leftWing = wingSide(-1), rightWing = wingSide(1);
    const ribs = [];
    [-1, 1].forEach(s => {
      ribs.push([{x:cx+s*6,y:cy+32},{x:cx+s*45,y:cy+110},{x:cx+s*72,y:cy+155},{x:cx+s*88,y:cy+182}]);
      ribs.push([{x:cx+s*6,y:cy+18},{x:cx+s*65,y:cy+65},{x:cx+s*110,y:cy+95},{x:cx+s*135,y:cy+112}]);
      ribs.push([{x:cx+s*6,y:cy+4},{x:cx+s*75,y:cy+18},{x:cx+s*125,y:cy+32},{x:cx+s*152,y:cy+45}]);
      ribs.push([{x:cx+s*6,y:cy-8},{x:cx+s*85,y:cy-28},{x:cx+s*142,y:cy-42},{x:cx+s*176,y:cy-52}]);
      ribs.push([{x:cx+s*6,y:cy-16},{x:cx+s*78,y:cy-78},{x:cx+s*138,y:cy-118},{x:cx+s*182,y:cy-135}]);
      ribs.push([{x:cx+s*6,y:cy-22},{x:cx+s*55,y:cy-110},{x:cx+s*98,y:cy-155},{x:cx+s*132,y:cy-175}]);
    });
    const bodyPaths = [
      [{x:cx,y:cy+48},{x:cx-7,y:cy+10},{x:cx-7,y:cy-28},{x:cx,y:cy-52}],
      [{x:cx,y:cy+48},{x:cx+7,y:cy+10},{x:cx+7,y:cy-28},{x:cx,y:cy-52}],
      [{x:cx,y:cy-52},{x:cx-18,y:cy-105},{x:cx-38,y:cy-145},{x:cx-54,y:cy-156}],
      [{x:cx,y:cy-52},{x:cx+18,y:cy-105},{x:cx+38,y:cy-145},{x:cx+54,y:cy-156}]
    ];

    const sparks = [];
    const spawnSpark = (x, y, c) => {
      if (sparks.length < 220) sparks.push({ x, y, vx: (Math.random()-0.5)*0.9, vy: 0.4 + Math.random()*1.2, r: Math.random()*2+0.7, life: 1, c });
    };

    const drawSeq = (segs, prog, multiCol, elap) => {
      const total = segs.length, cur = prog * total;
      segs.forEach((w, idx) => {
        const localP = Math.max(0, Math.min(1, cur - idx));
        if (localP <= 0) return;
        const c = multiCol ? cols[(idx + Math.floor(elap * 4)) % cols.length] : "#38bdf8";
        ctx.strokeStyle = c; ctx.shadowColor = c; ctx.shadowBlur = 16; ctx.lineWidth = 2.5;
        ctx.beginPath();
        const stp = Math.floor(localP * 40);
        let lp = w[0];
        for (let i = 0; i <= stp; i++) {
          const pt = bez(w[0], w[1], w[2], w[3], i / 40);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
          lp = pt;
        }
        ctx.stroke();
        if (localP < 1) {
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(lp.x, lp.y, 4.2, 0, Math.PI*2); ctx.fill();
          if (Math.random() < 0.65) spawnSpark(lp.x, lp.y, c);
        }
      });
    };

    const t0 = performance.now();
    let rafId = null, badgeShown = false;
    const draw = (now) => {
      const elap = (now - t0) / 1000;
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      ctx.globalCompositeOperation = "lighter";

      const pLeft = Math.min(1, elap / 1.5);
      const pRight = Math.max(0, Math.min(1, (elap - 1.5) / 1.5));
      const pRibs = Math.max(0, Math.min(1, (elap - 3.0) / 1.8));
      const pBody = Math.max(0, Math.min(1, (elap - 4.7) / 1.0));
      const isRainbow = elap > 4.6;

      if (pLeft > 0) drawSeq(leftWing, pLeft, isRainbow, elap);
      if (pRight > 0) drawSeq(rightWing, pRight, isRainbow, elap);
      if (pRibs > 0) drawSeq(ribs, pRibs, isRainbow, elap);
      if (pBody > 0) drawSeq(bodyPaths, pBody, true, elap);

      if (isRainbow && Math.random() < 0.7) {
        spawnSpark(cx + (Math.random()-0.5)*360, cy + (Math.random()-0.5)*360, cols[Math.floor(Math.random()*cols.length)]);
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.life -= 0.014;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.fillStyle = s.c; ctx.globalAlpha = s.life;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (elap >= 5.2 && !badgeShown) {
        badgeShown = true;
        badge.style.opacity = "1";
        badge.style.transform = "scale(1)";
      }
      if (elap < 7.0) rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);
    setTimeout(() => { wrap.style.opacity = "0"; }, 6550);
    setTimeout(() => { cancelAnimationFrame(rafId); wrap.remove(); }, 7050);
  }
};
