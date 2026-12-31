(() => {
  "use strict";
  const START_AT = Date.parse("2026-12-31T18:30:00Z");
  const EXPIRES_AT = Date.parse("2027-01-01T14:30:00Z");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const style = document.createElement("style");
  style.textContent = `
    #ashuNY2027{position:fixed;inset:0;width:100%;height:100vh;height:100dvh;min-height:100%;z-index:999999;display:flex;align-items:center;justify-content:center;overflow:hidden;overscroll-behavior:none;touch-action:none;padding:24px;color:#fff;background:radial-gradient(ellipse at 50% 75%,rgba(87,38,91,.25),transparent 55%),radial-gradient(ellipse at 15% 15%,rgba(30,65,112,.25),transparent 50%),#080b19;isolation:isolate}
    #ashuNY2027.ashu-ny-hidden{display:none}
    #ashuNY2027 canvas{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
    #ashuNY2027 .ashu-ny-ambient{position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(circle at 50% 50%,transparent 15%,rgba(0,0,0,.25) 100%)}
    #ashuNY2027 .ashu-ny-star{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff4d1;box-shadow:0 0 7px 2px rgba(255,231,174,.4);animation:ashuNYTwinkle 3s ease-in-out infinite alternate;pointer-events:none}
    @keyframes ashuNYTwinkle{from{opacity:.2;transform:scale(.7)}to{opacity:1;transform:scale(1.5)}}
    #ashuNY2027 .ashu-ny-shooting{position:absolute;width:130px;height:1px;opacity:0;background:linear-gradient(90deg,transparent,#fff,#ffe2a3,transparent);transform:rotate(-35deg);animation:ashuNYShooting 7s ease-in infinite;pointer-events:none}
    #ashuNY2027 .ashu-ny-shooting:nth-of-type(2){top:18%;left:8%;animation-delay:1s}
    #ashuNY2027 .ashu-ny-shooting:nth-of-type(3){top:35%;right:5%;animation-delay:4s}
    #ashuNY2027 .ashu-ny-shooting:nth-of-type(4){top:65%;left:20%;animation-delay:6s}
    @keyframes ashuNYShooting{0%,75%{opacity:0;transform:translate(0,0) rotate(-35deg)}78%{opacity:1}88%{opacity:0;transform:translate(260px,170px) rotate(-35deg)}100%{opacity:0}}
    #ashuNY2027 .ashu-ny-close{position:absolute;top:22px;right:22px;z-index:10;width:42px;height:42px;border:1px solid rgba(255,255,255,.24);border-radius:50%;background:rgba(255,255,255,.07);color:#fff;font-size:25px;font-weight:300;cursor:pointer;transition:background .25s,transform .25s}
    #ashuNY2027 .ashu-ny-close:hover{background:rgba(255,255,255,.18);transform:scale(1.06)}
    #ashuNY2027 .ashu-ny-content{width:100%;max-width:650px;text-align:center;position:relative;z-index:2;animation:ashuNYReveal 1.2s cubic-bezier(.16,1,.3,1) both}
    @keyframes ashuNYReveal{from{opacity:0;transform:translateY(28px);filter:blur(8px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}
    #ashuNY2027 .ashu-ny-brand{font-size:12px;font-weight:700;letter-spacing:5px;color:#f4d8a1;margin-bottom:45px}
    #ashuNY2027 .ashu-ny-eyebrow{font-size:11px;font-weight:600;letter-spacing:5px;text-transform:uppercase;color:#e9c99b;margin-bottom:22px}
    #ashuNY2027 .ashu-ny-title{margin:0;font-family:Georgia,'Times New Roman',serif;font-size:clamp(65px,13vw,116px);font-weight:400;line-height:.94;letter-spacing:-5px;color:#fff1cf;text-shadow:0 0 20px rgba(255,205,124,.15),0 0 65px rgba(255,205,124,.12)}
    #ashuNY2027 .ashu-ny-title .ashu-ny-year{display:block;font-size:clamp(100px,23vw,190px);line-height:1;font-weight:400;letter-spacing:-8px;background:linear-gradient(180deg,#fff9e9 5%,#ffe3a8 40%,#d99b50 100%);background-clip:text;-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 8px 30px rgba(255,190,100,.2))}
    #ashuNY2027 .ashu-ny-description{max-width:390px;margin:27px auto 36px;color:rgba(255,255,255,.76);font-size:15px;line-height:1.8;font-weight:300}
    #ashuNY2027 .ashu-ny-count-label{font-size:10px;letter-spacing:4px;color:#d9c5a4;margin-bottom:17px}
    #ashuNY2027 .ashu-ny-countdown{display:flex;justify-content:center;align-items:center;gap:0}
    #ashuNY2027 .ashu-ny-unit{min-width:90px;padding:0 17px}
    #ashuNY2027 .ashu-ny-unit strong{display:block;font-family:Georgia,serif;font-size:43px;line-height:1;font-weight:400;font-variant-numeric:tabular-nums;color:#fff0cf}
    #ashuNY2027 .ashu-ny-unit span{display:block;font-size:9px;letter-spacing:2px;color:rgba(255,255,255,.55);margin-top:11px}
    #ashuNY2027 .ashu-ny-separator{width:1px;height:42px;background:rgba(255,255,255,.22)}
    #ashuNY2027 .ashu-ny-celebration{display:none;animation:ashuNYMidnight 1.5s cubic-bezier(.16,1,.3,1) both}
    @keyframes ashuNYMidnight{from{opacity:0;transform:scale(.88);filter:blur(12px)}to{opacity:1;transform:scale(1);filter:blur(0)}}
    #ashuNY2027 .ashu-ny-happy{font-family:Georgia,serif;font-size:clamp(48px,10vw,78px);line-height:1.08;font-weight:400;color:#fff0cf;text-shadow:0 0 35px rgba(255,203,124,.3)}
    #ashuNY2027 .ashu-ny-year-text{display:block;font-family:Georgia,serif;font-size:clamp(80px,19vw,145px);line-height:1;background:linear-gradient(180deg,#fff8e8,#ffd78c,#d99b50);color:transparent;background-clip:text;-webkit-background-clip:text;filter:drop-shadow(0 5px 25px rgba(255,190,100,.22))}
    #ashuNY2027 .ashu-ny-celebration p{max-width:390px;margin:25px auto;font-size:15px;line-height:1.8;color:rgba(255,255,255,.78)}
    #ashuNY2027.ashu-ny-celebrating .ashu-ny-count-label,#ashuNY2027.ashu-ny-celebrating .ashu-ny-countdown{display:none}
    #ashuNY2027.ashu-ny-celebrating .ashu-ny-celebration{display:block}
    #ashuNY2027.ashu-ny-celebrating .ashu-ny-title,#ashuNY2027.ashu-ny-celebrating .ashu-ny-description{display:none}
    #ashuNY2027 .ashu-ny-signature{margin-top:52px;font-size:10px;letter-spacing:2px;color:rgba(255,255,255,.48)}
    #ashuNY2027 .ashu-ny-signature span{color:#e7c58e}
    @media(max-width:480px){#ashuNY2027{padding:18px}#ashuNY2027 .ashu-ny-brand{margin-bottom:42px}#ashuNY2027 .ashu-ny-title{letter-spacing:-3px}#ashuNY2027 .ashu-ny-title .ashu-ny-year{letter-spacing:-5px}#ashuNY2027 .ashu-ny-unit{min-width:76px;padding:0 11px}#ashuNY2027 .ashu-ny-unit strong{font-size:36px}#ashuNY2027 .ashu-ny-separator{height:34px}#ashuNY2027 .ashu-ny-description{font-size:14px;margin:23px auto 32px}#ashuNY2027 .ashu-ny-signature{margin-top:44px}#ashuNY2027 .ashu-ny-close{top:15px;right:15px}}
    @media(prefers-reduced-motion:reduce){#ashuNY2027 .ashu-ny-star,#ashuNY2027 .ashu-ny-shooting,#ashuNY2027 .ashu-ny-content{animation:none!important}}
  `;
  document.head.appendChild(style);

  const overlay = document.createElement("section");
  overlay.id = "ashuNY2027";
  overlay.setAttribute("aria-label", "ASHU.CAMPUS New Year celebration");
  overlay.innerHTML = '<canvas aria-hidden="true"></canvas><div class="ashu-ny-ambient"></div><button class="ashu-ny-close" type="button" aria-label="Close celebration">×</button><div class="ashu-ny-shooting"></div><div class="ashu-ny-shooting"></div><div class="ashu-ny-shooting"></div><main class="ashu-ny-content"><div class="ashu-ny-brand">ASHU.CAMPUS</div><div class="ashu-ny-eyebrow">One last countdown</div><h1 class="ashu-ny-title">Bye-bye,<span class="ashu-ny-year">2026</span></h1><p class="ashu-ny-description">One last countdown to a brand-new beginning. Make every moment count.</p><div class="ashu-ny-count-label">COUNTING DOWN TO MIDNIGHT</div><div class="ashu-ny-countdown"><div class="ashu-ny-unit"><strong data-hours>00</strong><span>HOURS</span></div><div class="ashu-ny-separator"></div><div class="ashu-ny-unit"><strong data-minutes>00</strong><span>MINUTES</span></div><div class="ashu-ny-separator"></div><div class="ashu-ny-unit"><strong data-seconds>00</strong><span>SECONDS</span></div></div><div class="ashu-ny-celebration"><div class="ashu-ny-happy">Happy New</div><span class="ashu-ny-year-text">2027</span><p>May this year bring you happiness, new opportunities and countless reasons to be proud of yourself.</p></div><div class="ashu-ny-signature">MADE WITH <span>LOVE</span> BY ASHU FOR STUDENTS</div></main>';
  document.body.appendChild(overlay);

  const canvas = overlay.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const hoursEl = overlay.querySelector("[data-hours]");
  const minutesEl = overlay.querySelector("[data-minutes]");
  const secondsEl = overlay.querySelector("[data-seconds]");

  let width = 0, height = 0, dpr = 1;
  let particles = [], rockets = [], stars = [];
  let animationId = null, lastFrame = 0, lastLaunch = 0;
  let celebrating = false, closed = false, timer = null;
  const pageScrollY = window.scrollY || window.pageYOffset || 0;
  const previousBodyStyles = {
    position: document.body.style.position,
    top: document.body.style.top,
    left: document.body.style.left,
    right: document.body.style.right,
    width: document.body.style.width,
    overflow: document.body.style.overflow
  };
  const previousHtmlOverflow = document.documentElement.style.overflow;
  function lockPageBehindOverlay() {
    document.documentElement.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = "-" + pageScrollY + "px";
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";
  }
  function unlockPageBehindOverlay() {
    document.documentElement.style.overflow = previousHtmlOverflow;
    Object.entries(previousBodyStyles).forEach(([key, value]) => {
      document.body.style[key] = value;
    });
    window.scrollTo(0, pageScrollY);
  }
  lockPageBehindOverlay();
  const random = (min, max) => Math.random() * (max - min) + min;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({length: Math.min(100, Math.floor(width / 5))}, () => ({
      x: random(0, width), y: random(0, height), radius: random(.4, 1.4), alpha: random(.2, .9)
    }));
  }

  function launchRocket() {
    if (rockets.length >= 5) return;
    rockets.push({x:random(width*.12,width*.88),y:height+5,targetY:random(height*.12,height*.55),speed:random(5,8),hue:random(25,55)});
  }

  function explode(x, y, hue) {
    for (let i = 0; i < 65; i++) {
      const angle = Math.PI * 2 / 65 * i + random(-.03, .03);
      const speed = random(1.1, 4.5);
      particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:1,decay:random(.009,.018),radius:random(1,2.4),hue:hue+random(-12,12)});
    }
  }

  function draw(now) {
    if (closed || document.hidden) { animationId = null; return; }
    if (now - lastFrame < 30) { animationId = requestAnimationFrame(draw); return; }
    lastFrame = now;
    ctx.clearRect(0, 0, width, height);
    stars.forEach(star => {
      ctx.globalAlpha = star.alpha * (.65 + .35 * Math.sin(now * .001 + star.x));
      ctx.fillStyle = "#fff2d1"; ctx.beginPath(); ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Fireworks continue throughout the 2026 countdown and the 2027 greeting.
    if (now - lastLaunch > (celebrating ? 650 : 1500)) { launchRocket(); lastLaunch = now; }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const rocket = rockets[i], previousY = rocket.y;
      rocket.y -= rocket.speed; rocket.speed *= .997;
      ctx.beginPath(); ctx.moveTo(rocket.x, previousY); ctx.lineTo(rocket.x, rocket.y);
      ctx.strokeStyle = "#ffdfaa"; ctx.lineWidth = 2; ctx.stroke();
      if (rocket.y <= rocket.targetY) { explode(rocket.x, rocket.y, rocket.hue); rockets.splice(i, 1); }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += .025; p.vx *= .989; p.vy *= .989; p.life -= p.decay;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = "hsl(" + p.hue + ",95%,75%)";
      ctx.shadowBlur = 8; ctx.shadowColor = "hsl(" + p.hue + ",100%,70%)";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill();
    }
    ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    animationId = requestAnimationFrame(draw);
  }

  function startAnimation() {
    if (reducedMotion || animationId !== null || closed || document.hidden) return;
    lastFrame = 0; animationId = requestAnimationFrame(draw);
  }

  function stopAnimation() {
    if (animationId !== null) cancelAnimationFrame(animationId);
    animationId = null;
  }

  function celebrate() {
    if (celebrating) return;
    celebrating = true;
    overlay.classList.add("ashu-ny-celebrating");
    overlay.querySelector(".ashu-ny-eyebrow").textContent = "A brand-new beginning";
    if (!reducedMotion) {
      for (let i = 0; i < 8; i++) {
        setTimeout(() => {
          if (!closed && !document.hidden) explode(random(width*.15,width*.85),random(height*.12,height*.48),random(25,55));
        }, i * 300);
      }
    }
  }

  function update() {
    const now = Date.now();
    if (now >= EXPIRES_AT) {
      closed = true; overlay.remove(); style.remove(); stopAnimation();
      unlockPageBehindOverlay();
      if (timer) clearInterval(timer);
      return;
    }
    if (now >= START_AT) {
      celebrate();
    } else {
      const remaining = START_AT - now;
      hoursEl.textContent = String(Math.floor(remaining / 3600000)).padStart(2, "0");
      minutesEl.textContent = String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0");
      secondsEl.textContent = String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");
    }
  }

  for (let i = 0; i < 35; i++) {
    const star = document.createElement("span");
    star.className = "ashu-ny-star";
    star.style.left = random(0,100) + "%"; star.style.top = random(0,100) + "%";
    star.style.animationDelay = random(0,4) + "s"; star.style.animationDuration = random(2,5) + "s";
    overlay.appendChild(star);
  }

  overlay.querySelector(".ashu-ny-close").addEventListener("click", () => {
    closed = true; overlay.remove(); style.remove(); stopAnimation();
    unlockPageBehindOverlay();
    if (timer) clearInterval(timer);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAnimation();
    else { update(); startAnimation(); }
  });

  window.addEventListener("resize", resize, {passive:true});
  resize(); update(); startAnimation();
  timer = setInterval(update, 1000);
})();