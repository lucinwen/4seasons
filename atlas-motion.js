(() => {
  'use strict';
  // Original 842 × 1190 plate coordinates, in the same order as the map hotspots.
  const pins = [
    [0,457,698], [1,354,618], [2,289,694],
    [5,664,606], [8,430,581], [9,414,634]
  ];
  const formatter = new Intl.NumberFormat('zh-CN');
  const clamp = (v,min,max) => Math.max(min,Math.min(max,v));
  const tau = 2*Math.PI;
  const gold = '#b17a2e';
  const silk = '#ffe5a2';

  function hit(point) {
    if (!point) return -1;
    const {x,y}=point;
    if (y>=961 && y<=1107 && x>=30 && x<800) {
      const column=(x-30)/38.5;
      if ((column%1)*38.5<=38) return Math.floor(column);
    }
    for (const [id,cx,cy] of pins) {
      if (Math.abs(x-cx)<=25 && Math.abs(y-cy)<=14) return id;
    }
    return -1;
  }

  function box(c,x,y,w,h,r) {
    c.beginPath();
    c.roundRect(x,y,w,h,r);
  }

  function glint(c,x,y,r) {
    const glow=c.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,'rgba(255,255,233,1)');
    glow.addColorStop(.23,'rgba(255,228,141,.93)');
    glow.addColorStop(1,'rgba(246,173,47,0)');
    c.fillStyle=glow;
    c.fillRect(x-r,y-r,2*r,2*r);
  }

  function tracePin(c,pin,t) {
    const [,x,y]=pin;
    const wave=.5-.5*Math.cos(t*tau/1.8);
    const offset=2+wave*5;
    c.strokeStyle='rgba(176,114,35,'+(.55-.45*wave)+')';
    c.lineWidth=1.4;
    box(c,x-20-offset,y-10-offset,40+2*offset,20+2*offset,9+offset);
    c.stroke();
    box(c,x-20,y-10,40,20,8);
    c.strokeStyle=gold; c.lineWidth=3; c.stroke();
    c.strokeStyle=silk; c.lineWidth=1.5; c.stroke();
    c.save();
    c.clip();
    const dx=x-35+70*((t%2.5)/2.5);
    const gleam=c.createLinearGradient(dx-13,y-5,dx+13,y+5);
    gleam.addColorStop(0,'rgba(255,237,186,0)');
    gleam.addColorStop(.5,'rgba(255,237,186,.32)');
    gleam.addColorStop(1,'rgba(255,237,186,0)');
    c.fillStyle=gleam;
    c.fillRect(x-20,y-10,40,20);
    c.restore();
    glint(c,x-13+26*wave,y-10,8);
  }

  function traceColumn(c,i,row,largest,t) {
    // The source uses square-root scaling for tonnes and a signed linear scale for change.
    const x=52.4+i*38.78;
    const height=50.7*Math.sqrt(row[1]/largest);
    const top=1034.5-height;
    const delta=Number(row[2])*.62;
    const sweep=.5+.5*Math.cos(t*tau/2.8);
    const wash=c.createLinearGradient(x,top-17,x,1109);
    wash.addColorStop(0,'rgba(255,203,97,0)');
    wash.addColorStop(.32,'rgba(255,203,97,.23)');
    wash.addColorStop(.9,'rgba(255,203,97,.16)');
    wash.addColorStop(1,'rgba(255,203,97,0)');
    c.fillStyle=wash;
    c.fillRect(x-17,top-17,34,1126-top);
    c.strokeStyle=gold; c.lineWidth=1.4;
    box(c,x-9.3,top-1.5,18.6,height+2.5,1.8);
    c.stroke();
    c.strokeStyle='rgba(164,111,37,.87)';
    box(c,x-5.6,1075.5-Math.max(0,delta)-1.5,11.2,Math.abs(delta)+3,1.5);
    c.stroke();
    glint(c,x-8+16*sweep,top-1.5,8);
    // Follow the three rows of the printed legend without repainting the chart.
    if (i<3) {
      c.lineWidth=1.2; c.strokeStyle='rgba(171,118,42,.74)';
      c.beginPath();
      c.moveTo(217,225+i*36.7); c.lineTo(295,225+i*36.7);
      c.stroke();
      glint(c,217+78*sweep,225+i*36.7,6);
    }
  }

  function caption(c,row,anchor,bar) {
    const [name,tons,yoy]=row;
    const value=formatter.format(tons)+' 吨';
    const change='同比 '+yoy+'%';
    c.font='600 17px Wen, "Microsoft YaHei", sans-serif';
    const w=Math.ceil(c.measureText(name+value+change).width)+59;
    const h=35;
    // Leave the actual bar, its value and all six place names legible.
    const beside=anchor[1]===634;
    const left=clamp(beside?492:anchor[0]-w/2,bar?475:235,819-w);
    const y=bar?878:(beside?654:(anchor[1]>650?anchor[1]+27:anchor[1]-88));
    c.fillStyle='#293f35';
    c.strokeStyle='#e1bf7b';
    c.lineWidth=1.2;
    box(c,left,y,w,h,6);
    c.fill(); c.stroke();
    c.textAlign='left'; c.textBaseline='middle';
    const mid=y+h/2+1;
    c.fillStyle=silk;
    c.fillText(name,left+13,mid);
    c.fillStyle='#fff9e9';
    c.fillText(value,left+30+c.measureText(name).width,mid);
    c.textAlign='right';
    c.fillStyle='#f9e0af';
    c.fillText(change,left+w-13,mid);
  }

  window.paintAtlas = (ctx,t,pointer,regions) => {
    const over=hit(pointer);
    const phase=Math.max(0,t)/3.2+.17;
    const idle=pins[Math.floor(phase)%pins.length];
    const i=over<0?idle[0]:over;
    const row=regions[i];
    if (!row) return;
    const pin=pins.find(p=>p[0]===i);
    ctx.save();
    if (over<0) {
      const u=phase%1;
      const fade=Math.min(1,u*5,(1-u)*5);
      ctx.globalAlpha*=.86*fade*fade*(3-2*fade);
    }
    if (pin) tracePin(ctx,pin,t);
    traceColumn(ctx,i,row,regions[0][1],t);
    if (over>=0) {
      const bar=pointer.y>=961;
      caption(ctx,row,bar?[52.4+i*38.78,961]:[pin[1],pin[2]],bar);
    }
    ctx.restore();
  };
})();
