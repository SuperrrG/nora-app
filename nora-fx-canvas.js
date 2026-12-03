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
        <svg viewBox="0 0 140 124" class="nb-rainbow" style="position:absolute;inset:-14px -34px;width:calc(100% + 68px);height:calc(100% + 28px);z-index:3;pointer-events:none;overflow:visible;">
          <g class="nb-bdr-wing-l">
            <path d="M40 62 C6 42 -6 10 18 6 C34 4 46 28 44 54 Z" fill="rgba(0,238,255,.22)" stroke="#40f5ff" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M38 66 C10 74 8 106 28 110 C42 112 48 92 44 74 Z" fill="rgba(165,106,255,.22)" stroke="#c084fc" stroke-width="2" stroke-linejoin="round"/>
            <path d="M16 14 Q30 36 42 56 M12 34 Q28 46 42 60 M24 98 Q34 84 43 72" stroke="#b3ffff" stroke-width="1.3" fill="none" stroke-linecap="round"/>
          </g>
          <g class="nb-bdr-wing-r">
            <path d="M100 62 C134 42 146 10 122 6 C106 4 94 28 96 54 Z" fill="rgba(0,238,255,.22)" stroke="#40f5ff" stroke-width="2.2" stroke-linejoin="round"/>
            <path d="M102 66 C130 74 132 106 112 110 C98 112 92 92 96 74 Z" fill="rgba(165,106,255,.22)" stroke="#c084fc" stroke-width="2" stroke-linejoin="round"/>
            <path d="M124 14 Q110 36 98 56 M128 34 Q112 46 98 60 M116 98 Q106 84 97 72" stroke="#b3ffff" stroke-width="1.3" fill="none" stroke-linecap="round"/>
          </g>
          <path d="M62 24 Q52 6 42 2 M78 24 Q88 6 98 2" stroke="#fde047" stroke-width="2" fill="none" stroke-linecap="round"/>
          <circle cx="42" cy="2" r="3" fill="#fff5b8"/><circle cx="98" cy="2" r="3" fill="#fff5b8"/>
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
};
