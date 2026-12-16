// The host sets the canvas transform to the 1055 × 1491 plate and owns the clock.
(() => {
  'use strict';
  const { PI, sin, cos, abs } = Math, TAU = 2 * PI;
  const frac = n => n - Math.floor(n);
  const seed = n => frac(sin(n * 37.615 + 18.3) * 45127.41);

  // Keep the captions and the four seasonal cartouches clear, even at high zoom.
  const limits = new Path2D();
  limits.rect(306.5, 249, 442, 1127);
  for (const box of [
    [312,255,83,230], [417,262,69,38], [498,307,70,33], [664,305,67,36],
    [553,389,46,23], [405,438,50,23], [672,403,74,36],
    [654,527,89,210], [472,568,70,36], [361,674,68,36], [567,694,70,37],
    [309,752,89,267], [517,783,66,37], [627,826,69,35], [623,881,41,25], [647,917,74,38], [512,949,77,37],
    [646,1043,96,238], [373,1107,78,37], [523,1218,76,37]
  ]) limits.rect(...box);

  // Short centre lines fit the bends between the banks, footbridges and loom.
  // Last two basins are the cocoon kettle and the dyer's vat.
  const runs = [
    [[348,491],[332,501],[332,514],[350,523],[381,532]],
    [[526,473],[509,490],[486,510],[477,530],[476,542]],
    [[649,568],[631,577],[624,590]],
    [[626,607],[621,630],[625,654],[644,669],[644,684],[633,694]],
    [[566,720],[536,729],[514,743],[509,759],[523,773]],
    [[729,900],[736,914],[731,935],[719,945],[690,955],[661,961],[633,969],[615,980]],
    [[536,1014],[517,1026],[502,1042],[505,1051],[491,1061]],
    [[345,1135],[363,1143],[345,1150],[324,1156],[319,1168],[337,1179]],
    [[728,1241],[737,1259],[734,1275],[720,1283],[697,1292]]
  ];
  const pool = new Path2D(), glints = [];
  runs.forEach((points, i) => {
    const dots = [];
    for (let j=1; j<points.length; j++) {
      const [x,y] = points[j-1], dx = points[j][0]-x, dy = points[j][1]-y;
      const steps = Math.ceil(Math.hypot(dx,dy));
      for (let k=0;k<steps;k++) dots.push([x+dx*k/steps, y+dy*k/steps]);
    }
    for (let k=0;k<dots.length;k+=5) {
      const [x,y] = dots[k];
      pool.moveTo(x+9,y); pool.arc(x,y,9,0,TAU);
    }
    for (let j=0; j<Math.ceil(dots.length/48);j++) {
      glints.push({dots, phase: j/Math.ceil(dots.length/48)+seed(i), speed: 10+5*seed(i+5)});
    }
  });
  const tubs = [[484,637,40,12],[568,1032,34,10]];
  for (const [x,y,w,h] of tubs) {
    pool.moveTo(x+w,y); pool.ellipse(x,y,w,h,0,0,TAU);
  }
  const ripples = [];
  let lastTouch = null;
  function water(c,t,p) {
    c.save();
    c.clip(pool);
    c.strokeStyle = '#fffde3';
    c.lineWidth = 1.05;
    for (const {dots, phase, speed} of glints) {
      const f=frac(phase+t*speed/dots.length);
      const [x,y]=dots[Math.floor(f*dots.length)];
      const span=3+2*sin(TAU*f);
      c.globalAlpha=.65*sin(PI*f);
      c.beginPath();
      c.moveTo(x-span,y);
      c.quadraticCurveTo(x-1,y+1.3,x+span,y-.5);
      c.moveTo(x-1.5,y+2.7); c.lineTo(x+span*.7,y+2.35); c.stroke();
    }
    const ring = (x,y,f,w,a) => {
      c.globalAlpha=a*(1-f)*Math.min(1,f*12);
      c.beginPath(); c.ellipse(x,y,1+w*f,.5+w*f*.32,0,.13,5.6); c.stroke();
    };
    for (const [x,y] of tubs) for(let i=0;i<3;i++)
      ring(x+(i-1)*17,y+sin(i*6.9)*3,frac(t*.51+x*.72+i*.29),8,.67);
    if (p) {
      // isPointInPath takes backing-store coordinates, including on a zoomed plate.
      const m=c.getTransform(), x=p.x, y=p.y;
      if (c.isPointInPath(pool,m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f)) {
        if (!lastTouch || t<lastTouch.t || (t-lastTouch.t>.10 && Math.hypot(x-lastTouch.x,y-lastTouch.y)>4)) {
          lastTouch={x,y,t};
          ripples.push(lastTouch);
        }
      } else lastTouch=null;
    } else lastTouch=null;
    for(let k=ripples.length-1;k>=0;k--) {
      const r=ripples[k], f=(t-r.t)/1.2;
      if (f>1 || f<0) {ripples.splice(k,1); continue}
      ring(r.x,r.y,f,24,.93);
      if(f>.18)ring(r.x,r.y,(f-.18)/.82,16,.62);
    }
    c.restore();
  }

  const petal = new Path2D('M-4 0 Q-1 -3.4 3 -2 Q5 -1.4 3.4 0 Q5 1.7 2.8 2 Q0 3.5 -4 0Z');
  const leaf = new Path2D('M-5 0 Q-2 -4 1 -2.3 L5 0 Q1 3.8 -5 0Z');
  const particles = [];
  // x, y, horizontal span, drop and count. Separate drifts avoid the figures' faces.
  function drift(type, x,y,w,h,count) {
    for (let i=0;i<count;i++) {
      const n=particles.length*7;
      particles.push({
        type, x:x+w*seed(n), y:y+18*seed(n+1), h:h*(.7+.35*seed(n+2)),
        phase:seed(n+3), speed:(type===2?18:24)+seed(n+4)*14,
        size:.62+.57*seed(n+5), sway:9+18*seed(n+6)
      });
    }
  }
  drift(0, 401,279,63,220,8);
  drift(0, 546,269,164,215,11);
  drift(1, 404,738,48,221,6);
  drift(1, 565,724,159,234,9);
  // Autumn ends at the dye vat, above the snowy sewing room.
  drift(1, 401,773,42,157,4);
  drift(1, 672,808,52,204,6);
  drift(1, 505,937,52,108,4);
  drift(2, 366,979,116,147,14);
  drift(2, 570,1014,156,307,33);
  drift(2, 345,1161,243,194,29);
  function weather(c,t) {
    c.save();
    for (const q of particles) {
      const f=frac(q.phase+t*q.speed/q.h), p=TAU*q.phase;
      const x=q.x+q.sway*sin(7*f+p)+6*sin(1.65*t+p);
      const y=q.y+f*q.h+2*sin(t*2+p);
      const alpha=Math.min(1,5*f,4-4*f);
      if(q.type===2) {
        if(y<1098&&x>503 || x>444&&x<528&&y>1088&&y<1190)continue;
        c.globalAlpha=alpha*.9;
        c.fillStyle='#fffefa';
        c.beginPath(); c.arc(x,y,q.size*1.65,0,TAU); c.fill();
      } else {
        if((x>586 && x<644 && y>951 && y<1023)||(x>474 && x<528 && y>354 && y<421) || (x>458 && x<514 && y>827 && y<886) || (x>629 && x<684 && y>726 && y<779))continue;
        c.save(); c.translate(x,y); c.rotate(p+1.28*t+sin(10*f));
        c.scale(q.size,q.size*(.23+.77*abs(sin(p+2.4*t))));
        c.globalAlpha=alpha*.94;
        c.fillStyle=q.type ? (q.phase>.54?'#ffa846':'#eb8730') : (q.phase>.49?'#ffd7cb':'#fff1df');
        c.fill(q.type?leaf:petal);
        c.lineWidth=.48; c.strokeStyle=q.type?'#b3531a':'#c7836c';
        c.stroke(q.type?leaf:petal);
        c.restore();
      }
    }
    c.restore();
  }
  const wing = new Path2D('M0 0 C2 -3 8 -8 8 -4 C8 -1 6 .3 4 .6 C8 4 3 6 0 1Z');
  function flutter(c,t) {
    const x=434+22*sin(1.13*t)+10*sin(.64*t), y=356+18*sin(1.96*t)+7*cos(.77*t);
    c.save(); c.translate(x,y); c.rotate(.75*cos(1.13*t)+.18*sin(1.96*t));
    c.scale(.23+.77*abs(cos(12*t)),1);
    for(let i=0;i<2;i++) {
      c.scale(-1,1);
      c.fillStyle=i?'#fff2b0':'#ffe591'; c.fill(wing);
      c.strokeStyle='#8d5927'; c.lineWidth=.72; c.stroke(wing);
      c.fillStyle='#cf872c'; c.beginPath(); c.arc(5.4,-2.4,.85,0,TAU); c.fill();
    }
    c.restore();
    c.fillStyle='#5e4026'; c.beginPath(); c.ellipse(x,y,.75,2.75,.72*cos(1.13*t),0,TAU); c.fill();
  }
  function steam(c,t) {
    c.save(); c.strokeStyle='#fff9e5';
    for(let i=0;i<5;i++){
      const f=frac(i*.217+t*(.253+.012*i));
      const x=454+14*i-13*f+sin(t*2+i)*5, y=634-67*f;
      const s=sin(t*1.45+i)*7;
      c.beginPath(); c.moveTo(x,y);
      c.bezierCurveTo(x+14+s,y-10,x-13+s,y-17,x-1,y-29);
      for(const [width,alpha] of [[9,.11],[4,.19],[1.6,.43]]) {
        c.lineWidth=width; c.globalAlpha=alpha*sin(PI*f); c.stroke();
      }
    }
    c.restore();
  }
  function lamps(c,t) {
    c.save(); c.globalCompositeOperation='screen';
    for (const [x,y] of [[344,1036],[374,1051],[446,1084]]) {
      c.globalAlpha=.68+.19*sin(2.44*t+x)+.09*sin(5.4*t+y);
      const light=c.createRadialGradient(x,y,0,x,y,29);
      light.addColorStop(0,'#fff090'); light.addColorStop(.34,'#ff992889'); light.addColorStop(1,'#ea611000');
      c.fillStyle=light; c.fillRect(x-29,y-29,58,58);
    }
    c.restore();
  }
  window.paintScroll = function paintScroll(ctx,t,pointer) {
    ctx.save(); ctx.clip(limits,'evenodd'); ctx.lineCap='round';
    water(ctx,t,pointer);
    lamps(ctx,t);
    steam(ctx,t);
    weather(ctx,t);
    flutter(ctx,t);
    ctx.restore();
  };
})();
