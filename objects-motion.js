/* Transparent motion in each plate's own coordinate system. */
(() => {
  'use strict';
  const tau = 2 * Math.PI;
  // Printed tag, illustration bounds and cutout contour in board coordinates.
  const tools = [
    [571,240,554,287,108,121,"M555 345Q557 332 571 329Q574 289 601 287Q630 286 639 326Q670 334 657 363L650 390Q623 420 570 398L558 376Z"],
    [364,253,353,296,124,137,"M355 348Q358 322 397 314L428 296L476 317L467 332Q482 342 473 370L468 411Q432 449 360 420Z"],
    [158,261,150,303,124,170,"M151 333L174 328L224 304L272 324L272 438L207 472L151 452Z"],
    [99,489,44,566,172,115,"M45 615L127 567L213 603L213 632L134 680L46 635Z"],
    [268,517,227,562,191,163,"M228 680L273 655Q230 595 289 567Q349 546 359 613L360 632L400 610L412 617L417 685L380 725L246 709Z"],
    [454,532,438,594,135,141,"M442 618L462 594L478 594L481 607L531 612L550 600L567 607L565 681L573 683L572 700L540 735L438 725L438 702L450 687L451 631L442 628Z"],
    [630,559,608,605,121,147,"M608 675Q612 655 648 646L633 614Q635 600 651 607L707 708L718 710L729 732L692 752L678 741Q621 752 608 718Z"],
    [568,781,601,850,170,94,"M602 932Q651 867 749 852Q792 846 738 894Q675 944 611 941Z"],
    [294,804,257,811,326,289,"M258 987L313 950L317 862L414 835L486 811L550 821L548 893L578 899L583 1004L576 1047L545 1041L408 1100L382 1090L293 1066L287 1078L267 1071L266 1005L258 1001Z"],
    [69,866,58,930,185,116,"M60 1035L133 976Q145 928 189 933Q205 935 188 962Q230 964 189 996L232 959Q248 962 232 978L164 1027L153 1023L185 996L139 1000L69 1046Z"]
  ];
  const cutout = new Path2D();
  cutout.rect(0,0,842,1190);
  for (const item of tools) {
    const outline = new Path2D(item[6]);
    outline.closePath();
    item[6] = outline;
    cutout.addPath(outline);
  }
  // Use the printed ribbon's centreline, sampled by distance for even speed.
  const knots = [
    [716,375, 502,451, 254,394, 79,495],
    [79,495, -43,596, 139,690, 336,690],
    [336,690, 537,688, 737,719, 789,807],
    [789,807, 869,1011, 167,944, 43,1076]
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
  window.paintTools = (ctx,t,pointer,index) => {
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
    const current=tools[index];
    if (!current) return;
    const [tx,ty,l,top,w,h,outline] = current;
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
    ctx.globalAlpha=1;
    ctx.lineWidth=1.2;
    ctx.strokeStyle='#c38b34';
    ctx.beginPath();
    ctx.roundRect(tx-13,ty-47,26,94,7);
    ctx.stroke();
    highlight(ctx,tx,ty-37,8,.88);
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
