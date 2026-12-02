window.NORA_CANVAS_FX = {
  putarKupuNeon: function (userObj) {
    document.querySelectorAll(".nora-canvas-stage").forEach(e => e.remove());
    const wrap = document.createElement("div");
    wrap.className = "nora-canvas-stage";
    wrap.style.cssText = "position:fixed;inset:0;z-index:9995;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(15,10,32,.68) 0%,rgba(8,6,18,.86) 100%);animation:entranceZoom 4.4s ease forwards;";
    const cvs = document.createElement("canvas");
    cvs.width = 420; cvs.height = 680;
    cvs.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:contain;";
    wrap.appendChild(cvs);

    const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === (userObj && userObj.eqBorder));
    const nama = (userObj && userObj.nama) || "Warga Nora";
    const grad = (userObj && userObj.grad) || "linear-gradient(135deg,#8b5cf6,#ec4899)";
    const badge = document.createElement("div");
    badge.style.cssText = "position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;margin-top:-40px;";
    badge.innerHTML = `<div class="${bObj?.cls||""}" style="width:76px;height:76px;border-radius:50%;background:${grad};${bObj?.css||"border:3px solid #fde047;box-shadow:0 0 26px rgba(56,189,248,.8);"}display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;color:#fff;margin-bottom:10px;">${nama[0]}</div>
      <div style="background:linear-gradient(90deg,rgba(14,116,144,.9),rgba(109,40,217,.92),rgba(217,119,6,.9));border:1.5px solid #fde68a;border-radius:99px;padding:6px 18px;box-shadow:0 0 24px rgba(56,189,248,.65);font-weight:900;font-size:13.5px;color:#fff;">🦋 ${nama} memasuki ruang obrolan!</div>`;
    wrap.appendChild(badge);
    document.body.appendChild(wrap);

    const ctx = cvs.getContext("2d");
    const cx = cvs.width / 2, cy = cvs.height / 2 + 25;
    const cols = ["#27edff", "#20aaff", "#5865ff", "#a64aff", "#ff4bc8", "#ffad42", "#fff06a", "#65f5a0"];
    const bez = (p0, p1, p2, p3, t) => {
      const u = 1 - t;
      return {
        x: u*u*u*p0.x + 3*u*u*t*p1.x + 3*u*t*t*p2.x + t*t*t*p3.x,
        y: u*u*u*p0.y + 3*u*u*t*p1.y + 3*u*t*t*p2.y + t*t*t*p3.y
      };
    };
    const wings = [];
    [-1, 1].forEach(s => {
      wings.push([{x:cx,y:cy},{x:cx+s*65,y:cy-155},{x:cx+s*185,y:cy-145},{x:cx+s*155,y:cy-15}]);
      wings.push([{x:cx+s*155,y:cy-15},{x:cx+s*140,y:cy+45},{x:cx+s*75,y:cy+35},{x:cx,y:cy+12}]);
      wings.push([{x:cx,y:cy+12},{x:cx+s*110,y:cy+25},{x:cx+s*135,y:cy+135},{x:cx+s*55,y:cy+165}]);
      wings.push([{x:cx+s*55,y:cy+165},{x:cx+s*22,y:cy+140},{x:cx+s*12,y:cy+75},{x:cx,y:cy+24}]);
      wings.push([{x:cx,y:cy-10},{x:cx+s*18,y:cy-65},{x:cx+s*42,y:cy-95},{x:cx+s*55,y:cy-110}]);
    });
    const stars = Array.from({length: 55}, () => ({ x: cx + (Math.random()-0.5)*340, y: cy + (Math.random()-0.5)*340, r: Math.random()*2.2+0.6, a: Math.random() }));
    let prog = 0, rafId = null;
    const draw = () => {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      ctx.globalCompositeOperation = "lighter";
      stars.forEach(st => {
        st.a += 0.06;
        ctx.fillStyle = `rgba(125,211,252,${0.35 + 0.55*Math.abs(Math.sin(st.a))})`;
        ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI*2); ctx.fill();
      });
      prog = Math.min(1, prog + 0.022);
      wings.forEach((w, idx) => {
        const col = cols[idx % cols.length];
        ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.lineWidth = 2.6;
        ctx.beginPath();
        const steps = Math.floor(prog * 48);
        let lastPt = w[0];
        for (let i = 0; i <= steps; i++) {
          const pt = bez(w[0], w[1], w[2], w[3], i / 48);
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
          lastPt = pt;
        }
        ctx.stroke();
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(lastPt.x, lastPt.y, 3.2, 0, Math.PI*2); ctx.fill();
      });
      rafId = requestAnimationFrame(draw);
    };
    draw();
    setTimeout(() => { cancelAnimationFrame(rafId); wrap.remove(); }, 4350);
  }
};
