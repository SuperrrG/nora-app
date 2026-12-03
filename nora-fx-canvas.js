window.NORA_CANVAS_FX = {
  putarKupuNeon: function (userObj) {
    document.querySelectorAll(".nora-canvas-stage").forEach(e => e.remove());
    const wrap = document.createElement("div");
    wrap.className = "nora-canvas-stage";
    wrap.style.cssText = "position:fixed;top:0;left:50%;transform:translateX(-50%);width:100%;max-width:440px;height:88vh;z-index:99999;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:168px;background:radial-gradient(ellipse at 50% 34%,rgba(4,8,20,.9) 0%,rgba(6,10,24,.74) 56%,transparent 100%);-webkit-mask-image:linear-gradient(to bottom,#000 62%,transparent 100%);mask-image:linear-gradient(to bottom,#000 62%,transparent 100%);opacity:1;transition:opacity .65s ease;";

    const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === (userObj && userObj.eqBorder));
    const nama = (userObj && userObj.nama) || "Wizarddd";
    const grad = (userObj && userObj.grad) || "linear-gradient(135deg,#8b5cf6,#ec4899)";

    const topUser = document.createElement("div");
    topUser.style.cssText = "position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;margin-bottom:-104px;transform:translateY(-10px) scale(.9);transition:all .75s cubic-bezier(.22,1,.36,1);";
    topUser.innerHTML = `<div style="position:relative;width:118px;height:106px;display:flex;align-items:center;justify-content:center;margin-bottom:4px;">
        <svg viewBox="0 0 140 124" class="nb-rainbow" style="position:absolute;inset:-18px -56px;width:calc(100% + 112px);height:calc(100% + 36px);z-index:3;pointer-events:none;overflow:visible;">
          <g class="nb-bdr-wing-l">
            <path d="M40 62 C26 36 8 8 -14 14 C-32 20 -26 46 -18 56 C-24 66 -12 72 6 68 C20 65 32 64 40 62 Z" fill="rgba(0,238,255,.16)" stroke="#40f5ff" stroke-width="2" stroke-linejoin="round"/>
            <path d="M40 64 C24 72 10 82 -2 94 C-12 104 -18 116 -10 122 C-4 126 4 114 14 104 C26 94 34 80 40 64 Z" fill="rgba(165,106,255,.16)" stroke="#c084fc" stroke-width="1.9" stroke-linejoin="round"/>
            <path d="M-12 16 Q14 38 39 62 M-18 36 Q10 48 39 62 M-14 54 Q12 58 39 62 M-8 118 Q16 92 39 65 M2 106 Q20 86 39 65" stroke="#b3ffff" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          </g>
          <g class="nb-bdr-wing-r">
            <path d="M100 62 C114 36 132 8 154 14 C172 20 166 46 158 56 C164 66 152 72 134 68 C120 65 108 64 100 62 Z" fill="rgba(0,238,255,.16)" stroke="#40f5ff" stroke-width="2" stroke-linejoin="round"/>
            <path d="M100 64 C116 72 130 82 142 94 C152 104 158 116 150 122 C144 126 136 114 126 104 C114 94 106 80 100 64 Z" fill="rgba(165,106,255,.16)" stroke="#c084fc" stroke-width="1.9" stroke-linejoin="round"/>
            <path d="M152 16 Q126 38 101 62 M158 36 Q130 48 101 62 M154 54 Q128 58 101 62 M148 118 Q124 92 101 65 M138 106 Q120 86 101 65" stroke="#b3ffff" stroke-width="1.2" fill="none" stroke-linecap="round"/>
          </g>
          <path d="M64 25 Q56 12 48 7 M76 25 Q84 12 92 7" stroke="#fde047" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          <circle cx="48" cy="7" r="2.5" fill="#fff5b8"/><circle cx="92" cy="7" r="2.5" fill="#fff5b8"/>
          <circle cx="70" cy="64" r="39" fill="none" stroke="#40f5ff" stroke-width="2.2" stroke-dasharray="10 5"/>
        </svg>
        <div class="${bObj?.cls||""}" style="width:70px;height:70px;border-radius:50%;background:${grad};${bObj?.css||"border:2.5px solid #00ffff;"}display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#fff;position:relative;z-index:2;box-shadow:0 0 22px rgba(0,238,255,.55);">${nama[0]}</div>
      </div>
      <div style="background:rgba(6,12,30,.85);backdrop-filter:blur(8px);border:2px solid #fde047;border-radius:14px;padding:4px 20px;box-shadow:0 0 24px rgba(0,234,255,.55),inset 0 0 12px rgba(56,189,248,.35);">
        <span class="nb-name-glow" style="font-weight:900;font-size:21px;letter-spacing:.6px;">${nama}</span>
      </div>`;
    wrap.appendChild(topUser);

    const scene = document.createElement("div");
    scene.style.cssText = "position:relative;width:100%;flex:1;min-height:0;";
    const cvs = document.createElement("canvas");
    cvs.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";
    scene.appendChild(cvs);

    const svgWrap = document.createElement("div");
    svgWrap.style.cssText = "position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform:scaleX(0.95) scaleY(0.78);transform-origin:center 55%;";
    svgWrap.innerHTML = `<svg viewBox="0 0 720 900" style="width:100%;height:100%;overflow:visible;"><g class="nb-rainbow"><g class="nb-flap">
      <path pathLength="1000" class="nb-wing" style="animation-delay:0s" d="M45 190 C30 105 110 90 175 130 C255 175 305 325 360 460 C300 440 230 465 155 455 C80 450 55 400 75 340 C90 280 55 240 45 190 Z"/>
      <path pathLength="1000" class="nb-wing" style="animation-delay:1.0s" d="M675 190 C690 105 610 90 545 130 C465 175 415 325 360 460 C420 440 490 465 565 455 C640 450 665 400 645 340 C630 280 665 240 675 190 Z"/>
      <path pathLength="1000" class="nb-wing" style="animation-delay:2.0s" d="M360 460 C300 475 250 525 190 575 C130 625 105 675 120 740 C130 790 85 820 105 855 C125 880 155 840 185 800 C230 745 260 740 290 680 C325 610 345 530 360 460 Z"/>
      <path pathLength="1000" class="nb-wing" style="animation-delay:2.9s" d="M360 460 C420 475 470 525 530 575 C590 625 615 675 600 740 C590 790 635 820 615 855 C595 880 565 840 535 800 C490 745 460 740 430 680 C395 610 375 530 360 460 Z"/>
      <path pathLength="1000" class="nb-vein" style="animation-delay:3.8s" d="M45 190 Q200 260 360 460 M65 260 Q210 300 360 460 M75 330 Q220 350 360 460 M75 390 Q220 410 360 460"/>
      <path pathLength="1000" class="nb-vein" style="animation-delay:4.0s" d="M675 190 Q520 260 360 460 M655 260 Q510 300 360 460 M645 330 Q500 350 360 460 M645 390 Q500 410 360 460"/>
      <path pathLength="1000" class="nb-vein" style="animation-delay:4.2s" d="M360 460 Q250 600 105 855 M360 460 Q300 600 185 800 M360 460 Q320 570 290 680 M360 460 Q250 530 120 740"/>
      <path pathLength="1000" class="nb-vein" style="animation-delay:4.4s" d="M360 460 Q470 600 615 855 M360 460 Q420 600 535 800 M360 460 Q400 570 430 680 M360 460 Q470 530 600 740"/>
      <path pathLength="1000" class="nb-detail" style="animation-delay:4.6s" d="M125 145 Q130 230 155 310 M175 155 Q180 240 220 340 M225 220 Q225 300 270 385 M275 310 Q285 370 320 420"/>
      <path pathLength="1000" class="nb-detail" style="animation-delay:4.7s" d="M595 145 Q590 230 565 310 M545 155 Q540 240 500 340 M495 220 Q495 300 450 385 M445 310 Q435 370 400 420"/>
      <path pathLength="1000" class="nb-detail" style="animation-delay:4.8s" d="M315 500 Q260 620 210 700 M285 530 Q225 630 150 760 M405 500 Q460 620 510 700 M435 530 Q495 630 570 760"/>
      <g class="nb-spark" style="animation-delay:4.9s"><circle cx="55" cy="190" r="3.5"/><circle cx="120" cy="120" r="3"/><circle cx="240" cy="220" r="3"/><circle cx="665" cy="190" r="3.5"/><circle cx="600" cy="120" r="3"/><circle cx="480" cy="220" r="3"/><circle cx="105" cy="855" r="3.5"/><circle cx="615" cy="855" r="3.5"/></g>
      <path pathLength="1000" class="nb-body" style="animation-delay:5.0s" d="M360 405 C335 425 340 455 360 475 C380 455 385 425 360 405 M360 475 Q335 525 360 600 Q385 525 360 475 M350 510 L370 510 M350 545 L370 545 M353 575 L367 575"/>
      <path pathLength="1000" class="nb-ant" style="animation-delay:5.2s" d="M352 405 Q320 340 285 290 M368 405 Q400 340 435 290"/>
      <circle cx="285" cy="290" r="6" fill="#fff5b5"/><circle cx="435" cy="290" r="6" fill="#fff5b5"/>
      <circle cx="360" cy="450" r="12" fill="#fff" style="filter:drop-shadow(0 0 15px #00eeff)"/>
    </g></g></svg>`;
    scene.appendChild(svgWrap);
    wrap.appendChild(scene);
    document.body.appendChild(wrap);

    requestAnimationFrame(() => { wrap.style.opacity = "1"; topUser.style.transform = "translateY(0) scale(1)"; });

    const ctx = cvs.getContext("2d");
    cvs.width = 880; cvs.height = 1120;
    const pts = Array.from({length: 240}, () => ({
      x: Math.random()*cvs.width, y: Math.random()*cvs.height,
      size: Math.random()*2.5 + 0.5, speed: Math.random()*1.1 + 0.35, phase: Math.random()*6.28
    }));
    let rafId = null;
    const animate = () => {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
      pts.forEach(p => {
        p.y -= p.speed; p.x += Math.sin(p.phase)*0.45; p.phase += 0.045;
        if (p.y < 0) { p.y = cvs.height; p.x = Math.random()*cvs.width; }
        const alpha = 0.2 + Math.abs(Math.sin(p.phase)) * 0.8;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2);
        ctx.fillStyle = `rgba(80,245,255,${alpha})`;
        ctx.shadowBlur = 15; ctx.shadowColor = "#00efff"; ctx.fill();
      });
      rafId = requestAnimationFrame(animate);
    };
    animate();
    setTimeout(() => { wrap.style.opacity = "0"; }, 7100);
    setTimeout(() => { cancelAnimationFrame(rafId); wrap.remove(); }, 7850);
  }
  ,
  putarTerataiEmas: function (userObj) {
    document.querySelectorAll(".nora-canvas-stage").forEach(e => e.remove());
    const wrap = document.createElement("div");
    wrap.className = "nora-canvas-stage";
    wrap.style.cssText = "position:fixed;top:0;left:50%;transform:translateX(-50%);width:100%;max-width:440px;height:88vh;z-index:99999;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:92px;background:radial-gradient(ellipse at 50% 44%,rgba(20,9,18,.92) 0%,rgba(8,4,12,.78) 58%,transparent 100%);-webkit-mask-image:linear-gradient(to bottom,#000 66%,transparent 100%);mask-image:linear-gradient(to bottom,#000 66%,transparent 100%);opacity:1;transition:opacity .7s ease;";

    const bObj = (window.NORA_CATALOG?.BORDERS || []).find(b => b.id === (userObj && userObj.eqBorder));
    const nama = (userObj && userObj.nama) || "Wizarddd";
    const grad = (userObj && userObj.grad) || "linear-gradient(135deg,#8b5cf6,#ec4899)";

    let petalsSvg = "";
    for (let k = 0; k < 12; k++) {
      const deg = k * 30;
      petalsSvg += `<path d="M70 14 C62 28 62 42 70 50 C78 42 78 28 70 14 Z" fill="rgba(255,185,205,.28)" stroke="#ffd4a3" stroke-width="1.5" transform="rotate(${deg} 70 64)"/>`;
    }

    const topUser = document.createElement("div");
    topUser.style.cssText = "position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;margin-bottom:-44px;";
    topUser.innerHTML = `<div style="position:relative;width:118px;height:118px;display:flex;align-items:center;justify-content:center;margin-bottom:2px;">
        <svg viewBox="0 0 140 128" style="position:absolute;inset:-10px;width:calc(100% + 20px);height:calc(100% + 20px);z-index:3;pointer-events:none;overflow:visible;filter:drop-shadow(0 0 9px #ff9ec7);">
          ${petalsSvg}
          <circle cx="70" cy="64" r="39" fill="none" stroke="#ffd4a3" stroke-width="2.2"/>
        </svg>
        <div class="${bObj?.cls||""}" style="width:70px;height:70px;border-radius:50%;background:${grad};${bObj?.css||"border:2.5px solid #ffd4a3;"}display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#fff;position:relative;z-index:2;box-shadow:0 0 24px rgba(255,185,195,.65);">${nama[0]}</div>
      </div>
      <div style="background:rgba(24,10,22,.86);backdrop-filter:blur(8px);border:2px solid #ffd4a3;border-radius:14px;padding:4px 20px;box-shadow:0 0 24px rgba(255,158,199,.6);">
        <span style="background:linear-gradient(90deg,#fff5e1,#ffd4a3,#ff9ec7,#fde047);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-weight:900;font-size:21px;letter-spacing:.6px;">${nama}</span>
      </div>`;
    wrap.appendChild(topUser);

    const cvs = document.createElement("canvas");
    cvs.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;";
    wrap.appendChild(cvs);
    document.body.appendChild(wrap);

    const ctx = cvs.getContext("2d");
    const W = cvs.width = 440, H = cvs.height = 700, cx = W / 2, cy = H * 0.68;
    let progress = 0, time = 0, rafId = null;
    const pts = Array.from({length: 110}, () => ({
      x: Math.random()*W, y: Math.random()*H, r: Math.random()*2 + 0.5,
      vx: (Math.random()-0.5)*0.4, vy: -Math.random()*0.65 - 0.15, alpha: Math.random()
    }));
    const sc = Math.min(W, H) * 0.00245;

    const drawCrystalPetal = (ang, len, wid, alphaMul) => {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-wid, -len*0.32, -wid*0.92, -len*0.76, 0, -len);
      ctx.bezierCurveTo(wid*0.92, -len*0.76, wid, -len*0.32, 0, 0);
      const g = ctx.createLinearGradient(0, 0, 0, -len);
      g.addColorStop(0, `rgba(255,215,175,${0.55*alphaMul})`);
      g.addColorStop(0.45, `rgba(255,155,185,${0.26*alphaMul})`);
      g.addColorStop(0.85, `rgba(240,120,165,${0.14*alphaMul})`);
      g.addColorStop(1, `rgba(255,225,235,${0.42*alphaMul})`);
      ctx.fillStyle = g; ctx.fill();

      ctx.lineWidth = 1.5;
      ctx.strokeStyle = `rgba(255,220,235,${0.85*alphaMul})`;
      ctx.shadowColor = "#ff85b3"; ctx.shadowBlur = 12; ctx.stroke();

      // Serat urat kristal halus di dalam kelopak
      ctx.shadowBlur = 0; ctx.lineWidth = 0.75;
      ctx.strokeStyle = `rgba(255,240,245,${0.32*alphaMul})`;
      [-0.42, 0, 0.42].forEach(f => {
        ctx.beginPath(); ctx.moveTo(0, -len*0.08);
        ctx.quadraticCurveTo(wid*f, -len*0.52, wid*f*0.35, -len*0.9);
        ctx.stroke();
      });

      // Titik embun cahaya di ujung kelopak
      ctx.fillStyle = `rgba(255,245,230,${0.9*alphaMul})`;
      ctx.beginPath(); ctx.arc(0, -len, 2.2, 0, Math.PI*2); ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      time += 0.018;
      if (progress < 1) progress = Math.min(1, progress + 0.011);
      ctx.clearRect(0, 0, W, H);

      // Partikel cahaya melayang
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy; if (p.y < 0) p.y = H;
        const tw = 0.35 + Math.sin(time*3 + p.x)*0.45;
        ctx.fillStyle = `rgba(255,220,180,${p.alpha*tw})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2); ctx.fill();
      });

      // Kubah sulur emas melilit (tampak jelas di awal lalu memudar halus saat mekar)
      const vineFade = progress < 0.45 ? (progress / 0.45) : Math.max(0.12, 1 - (progress - 0.45) * 1.4);
      for (let st = 0; st < 8; st++) {
        ctx.beginPath(); const off = (st - 3.5) * 0.11;
        for (let t = -1; t <= 1; t += 0.025) {
          const ax = Math.sin(t*Math.PI*0.72)*180*sc, ay = -Math.cos(t*Math.PI*0.72)*195*sc + 35*sc;
          const wv = Math.sin(t*12 + st*1.4 + time*1.4)*(13*sc);
          const x = cx + ax + Math.cos(t*3 + off)*wv, y = cy + ay + Math.sin(t*3 + off)*wv;
          if (t === -1) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(255,195,110,${0.42*vineFade})`;
        ctx.lineWidth = (st % 2 === 0 ? 2.2 : 1.1)*sc; ctx.shadowColor = "#ffaa33"; ctx.shadowBlur = 16; ctx.stroke();
      }
      ctx.restore();

      // Batang bawah teratai
      const sg = ctx.createLinearGradient(cx, cy, cx, cy + 150*sc);
      sg.addColorStop(0, "#ffd4a3"); sg.addColorStop(0.5, "#8c6239"); sg.addColorStop(1, "rgba(20,12,8,0)");
      ctx.fillStyle = sg; ctx.fillRect(cx - 3.5*sc, cy, 7*sc, 150*sc);

      // Mekar bertahap dari kuncup -> kelopak luar terbuka lebar -> kelopak tengah -> kelopak dalam
      const bloom = 1 - Math.pow(1 - progress, 2.4);
      const br = Math.sin(time*2)*0.025*bloom;

      // Lapisan 1: 8 kelopak luar membuka lebar hingga mendekati horizontal
      for (let i = 0; i < 8; i++) {
        const s = i % 2 === 0 ? 1 : -1, tier = Math.floor(i/2) + 1;
        const ang = (0.08 + bloom * 0.34 + br) * tier * s;
        drawCrystalPetal(ang, (118 + bloom*48 - tier*6)*sc, (32 + bloom*11)*sc, 0.85);
      }
      // Lapisan 2: 6 kelopak tengah
      for (let i = 0; i < 6; i++) {
        const s = i % 2 === 0 ? 1 : -1, tier = Math.floor(i/2) + 0.6;
        const ang = (0.06 + bloom * 0.25 + br*0.7) * tier * s;
        drawCrystalPetal(ang, (124 + bloom*36 - tier*5)*sc, (30 + bloom*8)*sc, 0.92);
      }
      // Lapisan 3: 3 kelopak kuncup inti di tengah
      [-1, 0, 1].forEach(off => {
        drawCrystalPetal(off * (0.03 + bloom * 0.14), (128 + bloom*22)*sc, 27*sc, 1.0);
      });

      // Cahaya inti lembut di dasar kelopak
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      const cr = (32 + bloom*36)*sc;
      const gl = ctx.createRadialGradient(cx, cy - 22*sc, 2, cx, cy - 22*sc, cr);
      gl.addColorStop(0, "rgba(255,250,235,0.85)"); gl.addColorStop(0.45, "rgba(255,190,150,0.35)"); gl.addColorStop(1, "rgba(255,120,160,0)");
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(cx, cy - 22*sc, cr, 0, Math.PI*2); ctx.fill();
      ctx.restore();

      rafId = requestAnimationFrame(animate);
    };
    animate();
    setTimeout(() => { wrap.style.opacity = "0"; }, 7100);
    setTimeout(() => { cancelAnimationFrame(rafId); wrap.remove(); }, 7850);
  }
};
