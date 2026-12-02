window.NORA_CANVAS_FX = {
  putarKupuNeon: function (userObj) {
    document.querySelectorAll(".nora-canvas-stage").forEach(e => e.remove());
    const wrap = document.createElement("div");
    wrap.className = "nora-canvas-stage";
    wrap.style.cssText = "position:fixed;inset:0;z-index:9995;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(14,8,30,.78) 0%,rgba(5,4,14,.92) 100%);transition:opacity .45s ease;";
    const cvs = document.createElement("canvas");
    cvs.width = 450; cvs.height = 760;
    cvs.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:contain;";
    wrap.appendChild(cvs);

    const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === (userObj && userObj.eqBorder));
    const nama = (userObj && userObj.nama) || "Wizarddd";
    const grad = (userObj && userObj.grad) || "linear-gradient(135deg,#8b5cf6,#ec4899)";
    const badge = document.createElement("div");
    badge.style.cssText = "position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;margin-top:-12px;opacity:0;transform:scale(.6);transition:all .55s cubic-bezier(.22,1,.36,1);";
    badge.innerHTML = `<div style="position:relative;width:102px;height:102px;display:flex;align-items:center;justify-content:center;margin-bottom:10px;">
        <div style="position:absolute;inset:0;border-radius:50%;border:2.5px dashed #fde047;box-shadow:0 0 28px rgba(56,189,248,.9),inset 0 0 18px rgba(244,114,182,.7);animation:ringSpin 4s linear infinite;"></div>
        <div style="position:absolute;inset:7px;border-radius:50%;border:2px solid #38bdf8;box-shadow:0 0 22px #a855f7;"></div>
        <div class="${bObj?.cls||""}" style="width:76px;height:76px;border-radius:50%;background:${grad};${bObj?.css||"border:2.5px solid #fde047;"}display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;color:#fff;position:relative;z-index:2;">${nama[0]}</div>
        <span style="position:absolute;top:-7px;font-size:19px;filter:drop-shadow(0 0 8px #fde047);">👑</span>
      </div>
      <div style="background:linear-gradient(90deg,rgba(14,116,144,.94),rgba(124,58,237,.95),rgba(219,39,119,.94));border:1.5px solid #fde68a;border-radius:99px;padding:7px 20px;box-shadow:0 0 28px rgba(56,189,248,.8);font-weight:900;font-size:13.5px;color:#fff;letter-spacing:.3px;">🦋 ${nama} memasuki ruang obrolan!</div>`;
    wrap.appendChild(badge);
    document.body.appendChild(wrap);

    const ctx = cvs.getContext("2d");
    const cx = cvs.width / 2, cy = cvs.height / 2 + 10;
    const cols = ["#27edff", "#38bdf8", "#818cf8", "#c084fc", "#f472b6", "#fbbf24", "#34d399"];
    const bez = (p0, p1, p2, p3, t) => {
      const u = 1 - t;
      return {
        x: u*u*u*p0.x + 3*u*u*t*p1.x + 3*u*t*t*p2.x + t*t*t*p3.x,
        y: u*u*u*p0.y + 3*u*u*t*p1.y + 3*u*t*t*p2.y + t*t*t*p3.y
      };
    };

    const outer = [], veins = [];
    [-1, 1].forEach(s => {
      outer.push([{x:cx,y:cy-12},{x:cx+s*72,y:cy-175},{x:cx+s*205,y:cy-165},{x:cx+s*182,y:cy-55}]);
      outer.push([{x:cx+s*182,y:cy-55},{x:cx+s*175,y:cy-15},{x:cx+s*148,y:cy+18},{x:cx+s*92,y:cy+16}]);
      outer.push([{x:cx+s*92,y:cy+16},{x:cx+s*155,y:cy+45},{x:cx+s*142,y:cy+128},{x:cx+s*96,y:cy+152}]);
      outer.push([{x:cx+s*96,y:cy+152},{x:cx+s*108,y:cy+195},{x:cx+s*88,y:cy+215},{x:cx+s*76,y:cy+175}]);
      outer.push([{x:cx+s*76,y:cy+175},{x:cx+s*48,y:cy+162},{x:cx+s*22,y:cy+112},{x:cx,y:cy+34}]);
      outer.push([{x:cx,y:cy-28},{x:cx+s*16,y:cy-85},{x:cx+s*38,y:cy-122},{x:cx+s*52,y:cy-132}]);
      for (let v = 1; v <= 7; v++) {
        const ang = (-1.15 + v * 0.34);
        const rx = cx + s * Math.cos(ang) * (135 - v * 5);
        const ry = cy + Math.sin(ang) * (135 + v * 6);
        veins.push([{x:cx+s*8,y:cy},{x:cx+s*55,y:cy+Math.sin(ang)*45},{x:rx*0.85+cx*0.15,y:ry*0.85+cy*0.15},{x:rx,y:ry}]);
      }
    });

    const stars = Array.from({length: 85}, () => ({
      x: cx + (Math.random()-0.5)*390, y: cy + (Math.random()-0.5)*430,
      r: Math.random()*2.4 + 0.6, a: Math.random()*6.28, sp: 0.04 + Math.random()*0.06
    }));

    const t0 = performance.now();
    let rafId = null, badgeShown = false;
    const draw = (now) => {
      const elap = (now - t0) / 1000;
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      ctx.globalCompositeOperation = "lighter";

      stars.forEach((st, i) => {
        st.a += st.sp;
        ctx.fillStyle = cols[i % cols.length];
        ctx.globalAlpha = 0.25 + 0.65 * Math.abs(Math.sin(st.a));
        ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI*2); ctx.fill();
      });
      ctx.globalAlpha = 1;

      const pOuter = Math.min(1, elap / 1.65);
      const pVein = Math.max(0, Math.min(1, (elap - 1.15) / 1.55));
      const hueShift = Math.floor(elap * 140);

      if (pVein > 0.2) {
        const gFill = ctx.createRadialGradient(cx, cy, 12, cx, cy, 195);
        gFill.addColorStop(0, `hsla(${(hueShift+190)%360},95%,60%,${0.28*pVein})`);
        gFill.addColorStop(0.55, `hsla(${(hueShift+285)%360},90%,58%,${0.22*pVein})`);
        gFill.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = gFill;
        ctx.beginPath(); ctx.arc(cx, cy, 195, 0, Math.PI*2); ctx.fill();
      }

      if (pVein > 0) {
        veins.forEach((w, idx) => {
          const cHue = (hueShift + idx * 28) % 360;
          ctx.strokeStyle = `hsla(${cHue},98%,68%,0.88)`;
          ctx.shadowColor = `hsl(${cHue},98%,60%)`;
          ctx.shadowBlur = 12; ctx.lineWidth = 1.6;
          ctx.beginPath();
          const stp = Math.floor(pVein * 32);
          for (let i = 0; i <= stp; i++) {
            const pt = bez(w[0], w[1], w[2], w[3], i / 32);
            if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
        });
      }

      outer.forEach((w, idx) => {
        const cHue = (hueShift + idx * 35 + 180) % 360;
        ctx.strokeStyle = `hsl(${cHue},100%,70%)`;
        ctx.shadowColor = `hsl(${cHue},100%,58%)`;
        ctx.shadowBlur = 18; ctx.lineWidth = 2.8;
        ctx.beginPath();
        const stp = Math.floor(pOuter * 44);
        let lastPt = w[0];
        for (let i = 0; i <= stp; i++) {
          const pt = bez(w[0], w[1], w[2], w[3], i / 44);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
          lastPt = pt;
        }
        ctx.stroke();
        if (pOuter < 1) {
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(lastPt.x, lastPt.y, 3.6, 0, Math.PI*2); ctx.fill();
        }
      });

      if (elap >= 2.2 && !badgeShown) {
        badgeShown = true;
        badge.style.opacity = "1";
        badge.style.transform = "scale(1)";
      }
      if (elap < 5.0) rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);
    setTimeout(() => { wrap.style.opacity = "0"; }, 4650);
    setTimeout(() => { cancelAnimationFrame(rafId); wrap.remove(); }, 5100);
  }
};
