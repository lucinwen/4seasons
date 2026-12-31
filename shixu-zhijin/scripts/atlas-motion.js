/* Mark the printed data in the original 1190 × 842 coordinate space. */
(()=>{
  'use strict';
  const pins = new Map([
    [0,[792,402]], [1,[686,316]], [2,[618,400]],
    [5,[1006,304]], [8,[766,280]], [9,[748,334]]
  ]);
  const turns = new WeakMap();
  const tau = 2*Math.PI;

  // One short stroke on entry. A stationary pointer leaves a quiet mark.
  function entry(ctx,target,t){
    let turn=turns.get(ctx);
    if(!turn || turn.target!==target || t<turn.last || t-turn.last>.22){
      turn={target,start:t};
      turns.set(ctx,turn);
    }
    turn.last=t;
    return 1-Math.pow(1-Math.min(1,(t-turn.start)/.32),3);
  }

  function knot(c,x,y,dark,r=2.1){
    c.save();
    c.shadowColor='#e4a547a0';c.shadowBlur=5;
    c.strokeStyle=dark?'#83582e':'#865122';
    c.lineWidth=.95;c.fillStyle=dark?'#ffe3a0':'#ffe7a0';
    c.beginPath();c.arc(x,y,r,0,tau);c.fill();c.stroke();
    c.restore();
  }

  function thread(c,x,y,length,f,dark){
    const dx=length*(.28+.72*f);
    const ink=dark?'#ffdb8c':'#a66122';
    const fade=c.createLinearGradient(x,y,x+dx,y);
    fade.addColorStop(0,ink+'00');fade.addColorStop(.62,ink);
    c.beginPath();c.moveTo(x,y);
    c.quadraticCurveTo(x+dx*.55,y+2,x+dx,y);
    c.lineWidth=1.4;c.strokeStyle=fade;c.stroke();
    knot(c,x+dx,y,dark);
  }

  function pinMark(c,[x,y],f,dark){
    thread(c,x-17,y+10.5,32,f,dark);
    // A small glint rests immediately to the left of the printed place name.
    knot(c,x-22,y,dark,2.7);
  }

  function columnMark(c,i,row,largest,f,dark){
    // Tonnes use a square-root scale. Change uses a signed linear scale.
    const x=40.55+i*33.1;
    const top=698-93*Math.sqrt(row[1]/largest);
    const changeY=759-Number(row[2])*1.35;
    const ink=dark?'#ffda85':'#9f5c22';
    c.lineCap='round';
    // Keep the marker fixed on the real bar height, including near-zero values.
    c.strokeStyle=ink;
    c.lineWidth=1.4;
    c.beginPath();c.moveTo(x-7*f,top);c.lineTo(x+7*f,top);c.stroke();
    knot(c,x,top,dark,2.5);
    knot(c,x,changeY,dark,1.9);
    thread(c,x-13,731,26,f,dark);
    if(i<3)thread(c,218,229+i*36,74,f,dark);
  }

  window.paintAtlas=(ctx,t,pointer,regions,target,dark=false)=>{
    if(!pointer||!target)return;
    const f=entry(ctx,target,t);
    if(target.atlasPoint){
      const [x,baseY]=target.atlasPoint.split(',').map(Number);
      const y=baseY;
      ctx.save();
      knot(ctx,x,y,dark,2.8);
      thread(ctx,x-20,y+27,40,f,dark);
      ctx.restore();
      return;
    }
    const i=Number(target.atlasPin??target.atlasBar);
    if(!regions[i])return;
    ctx.save();
    if(pins.has(i))pinMark(ctx,pins.get(i),f,dark);
    columnMark(ctx,i,regions[i],regions[0][1],f,dark);
    ctx.restore();
  };
})();
