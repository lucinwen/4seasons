/* Transparent motion in each plate's own coordinate system. */
(() => {
  'use strict';
  const tau = 2 * Math.PI;
  // Short name, centre of the blank paper tag, hit area, and object contour.
  const tools = [
    ['采桑篓',571,238,553,281,105,120,'M553 349Q553 331 565 327Q596 244 645 320Q665 323 658 351L646 383Q620 417 564 392Z'],
    ['浴蚕桶',364,251,353,310,120,120,'M353 346Q367 304 416 311Q475 319 473 353L467 409Q435 448 361 419Z'],
    ['蚕架',158,259,150,302,122,169,'M151 336L175 334L212 307L262 326L269 441L212 472L150 450Z'],
    ['蚕簇',99,487,49,569,168,115,'M50 620L126 570L216 605L215 632L133 685L49 644Z'],
    ['缫丝车',268,521,228,560,189,186,'M230 694L276 667Q236 638 264 595Q305 545 347 603L355 647L400 617L411 636L415 710L371 744L277 713L241 718Z'],
    ['线轴',454,530,438,583,134,161,'M438 620L451 605L474 607L493 591L565 603L571 698L550 735L509 730L448 723L438 707Z'],
    ['染具',630,540,608,590,117,145,'M609 660Q613 643 647 633L631 602Q637 583 651 596L709 671L726 708L695 735Q626 733 609 711Z'],
    ['织梭',580,778,615,851,166,89,'M616 932Q636 874 762 854Q802 852 758 890Q700 945 616 938Z'],
    ['花楼机',294,802,258,811,322,291,'M261 1044L268 989L310 960L321 909L350 892L353 837L411 816L491 825L519 816L542 891L570 904L574 1016L526 1049L504 1043L438 1086L417 1100L365 1090L359 1061L297 1056L287 1078L267 1071Z'],
    ['裁布剪',80,877,39,948,215,106,'M39 1042L101 1010L112 982L143 954L179 948L192 958L187 982L156 998L211 979Q265 962 248 997L199 1023L172 1014L80 1048Z']
  ];
  const cutout = new Path2D();
  cutout.rect(0,0,842,1190);
  for (const item of tools) {
    const outline = new Path2D(item[7]);
    outline.closePath();
    item[7] = outline;
    cutout.addPath(outline);
  }
  // Use the printed ribbon's centreline, sampled by distance for even speed.
  const knots = [
    [811,325, 718,443, 300,372, 79,495],
    [79,495, -74,598, 130,659, 336,659],
    [336,659, 537,661, 737,676, 798,791],
    [798,791, 900,1008, 171,912, 28,1076]
  ];
  const silk = [];
  let last, length = 0;
  for (const k of knots) {
    for (let i = 0; i <= 260; ++i) {
      const a = i/260, b = 1-a;
      const value = j => b*b*b*k[j]+3*a*b*b*k[j+2]+3*a*a*b*k[j+4]+a*a*a*k[j+6];
      const x = value(0), y = value(1);
      if (last) length += Math.hypot(x-last.x,y-last.y);
      last = {x,y,s:length};
      silk.push(last);
    }
  }
  for (let i=0;i<silk.length;i++) {
    const before=silk[i-1] || silk[i], after=silk[i+1] || silk[i];
    const d=Math.hypot(after.x-before.x,after.y-before.y) || 1;
    silk[i].nx = (before.y-after.y)/d;
    silk[i].ny = (after.x-before.x)/d;
  }
  function bead(ctx,x,y,r,opacity) {
    ctx.globalAlpha = opacity;
    ctx.fillStyle = '#ffe289';
    ctx.beginPath(); ctx.arc(x,y,r*2.1,0,tau); ctx.fill();
    ctx.fillStyle = '#fffce4';
    ctx.beginPath(); ctx.arc(x,y,r,0,tau); ctx.fill();
  }
  function highlight(ctx,x,y,r,alpha) {
    const glow = ctx.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,'rgba(255,248,204,.85)');
    glow.addColorStop(.48,'rgba(255,217,105,.52)');
    glow.addColorStop(1,'rgba(255,195,71,0)');
    ctx.globalAlpha = alpha;
    ctx.fillStyle = glow;
    ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  window.paintTools = (ctx,t,pointer) => {
    ctx.save();
    ctx.clip(cutout,'evenodd');
    ctx.lineCap = 'round';
    for (let j=-1; j<=1; ++j) {
      ctx.beginPath();
      const shift = (t*(69+j*8)+400*(j+1)) % length;
      for (let i=0; i<silk.length; i++) {
        const {x,y,s,nx,ny} = silk[i];
        const taper = Math.min(1,s/120,(length-s)/115);
        const wave = taper*(j*4.3+2.4*Math.sin(s/48-t*1.3+j*.86));
        ctx.lineTo(x+wave*nx,y+wave*ny);
      }
      ctx.strokeStyle = j ? '#ffedba' : '#fffbe4';
      ctx.globalAlpha = j ? .62 : .83;
      ctx.lineWidth = j ? .82 : 1.15;
      ctx.setLineDash([66,19,12,29,94,36]);
      ctx.lineDashOffset = -shift;
      ctx.stroke();
    }
    ctx.setLineDash([]);
    for (let j=0; j<15; j++) {
      const distance = (t*78+j*length/15)%length;
      let lo=0, hi=silk.length-1;
      while (hi-lo>1) {
        const m=(lo+hi)>>1;
        if (silk[m].s<distance) lo=m;
        else hi=m;
      }
      const {x,y,nx,ny} = silk[lo];
      const fade = Math.min(1,distance/75,(length-distance)/75);
      const wave = Math.sin(distance/48-t*1.3)*2.4*fade;
      highlight(ctx,x+wave*nx,y+wave*ny,9,fade*.65);
      bead(ctx,x+wave*nx,y+wave*ny,1+.38*Math.cos(t*1.8+j),fade*.95);
    }
    ctx.restore();
    if (!pointer) return;
    const {x,y} = pointer;
    const current = tools.find(([,tx,ty,l,top,w,h]) =>
      Math.abs(x-tx)<=13 && Math.abs(y-ty)<=46 || x>=l && x<=l+w && y>=top && y<=top+h);
    if (!current) return;
    const [name,tx,ty,l,top,w,h,outline] = current;
    ctx.save();
    ctx.strokeStyle = '#fbce73';
    ctx.shadowColor = '#d28b2b';
    ctx.shadowBlur = 6;
    ctx.lineWidth = 1.9;
    ctx.lineJoin = 'round';
    ctx.globalAlpha = .86+.1*Math.sin(t*3);
    ctx.stroke(outline);
    ctx.shadowBlur = 0;
    ctx.save();
    ctx.clip(outline);
    highlight(ctx,Math.max(l,Math.min(l+w,x)),Math.max(top,Math.min(top+h,y)),Math.min(75,w*.6),.29);
    ctx.restore();
    ctx.fillStyle = '#344f33';
    ctx.globalAlpha = 1;
    ctx.font = '600 15px Wen,STKaiti,KaiTi,serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    [...name].forEach((ch,i) => ctx.fillText(ch,tx,ty+18*(i-(name.length-1)/2)));
    ctx.restore();
  };

  const flowers = [[187,755],[431,894],[691,763],[691,495],[431,352]];
  window.paintFlowers = (ctx,t,pointer) => {
    const active = !pointer ? -1 : flowers.findIndex(([x,y],i) =>
      Math.hypot(pointer.x-x,pointer.y-y)<=82 ||
      (pointer.y>=1072 && pointer.y<=1178 && Math.abs(pointer.x-[74,182,300,414,529][i])<=52));
    ctx.save();
    for (const [i,[x,y]] of flowers.entries()) {
      const hover = active===i;
      const pulse = Math.max(0,Math.cos((t/1.85-i)*tau/5))**3;
      const weight = hover ? 1 : active<0 ? pulse : .13*pulse;
      if (weight<.004) continue;
      ctx.save();
      ctx.translate(x,y);
      const spin = t*.86+i*.7;
      const phi = hover ? Math.atan2(pointer.y-y,pointer.x-x) : spin;
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = '#ffdb80';
      ctx.globalAlpha = weight*.65;
      ctx.beginPath();
      ctx.arc(0,0,76.5,0,tau); ctx.stroke();
      for (let k=0; k<5; k++) {
        const a = tau*k/5+phi;
        const px = Math.cos(a)*76.5, py = Math.sin(a)*76.5;
        highlight(ctx,px,py,12,weight*.86);
        for (let m=0; m<5; m++) {
          const q = a-.088*m;
          bead(ctx,Math.cos(q)*76.5,Math.sin(q)*76.5,1.46-.19*m,weight*(1-.14*m));
        }
        ctx.save();
        ctx.rotate(tau*k/5+Math.sin(t*.65)*.085);
        ctx.beginPath();
        ctx.moveTo(0,-31); ctx.bezierCurveTo(-12,-43,-8,-57,0,-65);
        ctx.bezierCurveTo(8,-57,12,-43,0,-31);
        ctx.globalAlpha = weight*(.13+.06*Math.cos(t*2-k));
        ctx.fillStyle = '#fff0a4';
        ctx.fill();
        ctx.restore();
      }
      if (hover) {
        const d = Math.min(62,Math.hypot(pointer.x-x,pointer.y-y));
        highlight(ctx,d*Math.cos(phi),d*Math.sin(phi),35,.44);
      }
      ctx.restore();
    }
    ctx.restore();
  };
})();
