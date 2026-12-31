// Artwork and interaction use the same 500 × 256 loom coordinates.
(() => {
  'use strict';
  const palettes = [
    ['孔雀青','#14635e','#b24c35','#f3bc57'],
    ['胭脂红','#a23a2b','#155954','#f6c55f'],
    ['秋香金','#ce8b2d','#a63425','#1c5956']
  ];
  const picks=12, threads=60, left=85, dx=5.5, dy=9.5, right=415;
  const styles = [
    '.silkLab{font:16px/1.4 Wen,serif;color:#51442f;max-width:530px;margin:auto;container-type:inline-size;user-select:none;-webkit-user-select:none}',
    '.silkLab canvas{display:block;width:100%;height:auto;touch-action:none;cursor:grab;outline-offset:1px}',
    '.silkLab canvas:focus-visible{outline:2px solid #b97535}',
    '.silkLab canvas:active{cursor:grabbing}',
    '.silkLab button{display:inline-flex;align-items:center;justify-content:center;min-height:36px;white-space:nowrap;border-radius:4px;font:16px Wen,serif;padding:0 12px;background:transparent;color:#33543d;transition:background .18s}',
    '.silkLab button:focus-visible{outline:2px solid #b97535;outline-offset:1px}',
    '.silkLab button:hover{background:#33543d0c}',
    '.silkLab .wlStatus,.silkLab .wlActions,.silkLab .wlPalette{display:flex;align-items:center;justify-content:space-between;gap:5px}',
    '.silkLab .wlPalette{justify-content:center;padding-bottom:4px;gap:12px}',
    '.silkLab .wlPalette button{gap:7px;border:1px solid transparent;font-size:15px}',
    '.silkLab .wlPalette button[aria-pressed=true]{background:#33543d0c;border-color:#637957}',
    '.silkLab .wlPalette i{width:23px;height:18px;display:block;border-radius:2px 6px;box-shadow:inset 0 0 0 1px #0002}',
    '.silkLab .wlStatus{min-height:29px;margin-top:3px;font-size:15px;color:#384d39}',
    '.silkLab .wlStatus output{flex:none;font:15px Wen,serif;font-variant-numeric:tabular-nums;color:#966139}',
    '.silkLab .wlTrack{background:#dcd2b7;height:3px;margin:3px 0 10px}',
    '.silkLab .wlTrack i{height:100%;background:#b57837;transition:width .2s;display:block}',
    '.silkLab .wlActions button{border:1px solid #a19b73;gap:5px;flex:1}',
    '.silkLab button.wlNext{background:#33543d;border-color:#33543d;color:#fff9e9;flex:1.6}',
    '.silkLab button.wlNext:hover{background:#446b51}',
    '.silkLab button.wlSave:enabled{color:#fff9e9;background:#964d30;border-color:#964d30}',
    '.silkLab .wlSave:disabled{opacity:.55}',
    '.silkLab button[hidden]{display:none}',
    '@container (max-width:392px){.silkLab .wlPalette{gap:3px}.silkLab button,.silkLab .wlPalette button{font-size:14px;padding:0 5px}.silkLab .wlPalette button{gap:4px;flex:1}.silkLab .wlPalette i{width:17px;height:15px}.silkLab .wlStatus,.silkLab .wlStatus output{font-size:14px}}'
  ].join('');
  const lin=(c,x,y,X,Y,...colors)=>{
    const g=c.createLinearGradient(x,y,X,Y);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v)); return g;
  };
  function box(c,x,y,w,h,r,fill,stroke) {
    c.beginPath(); c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();
    if(stroke){c.strokeStyle=stroke;c.lineWidth=.9;c.stroke()}
  }
  function stroke(c,d,color,width=1) {
    c.strokeStyle=color;c.lineWidth=width;c.stroke(typeof d==='string'?new Path2D(d):d);
  }
  function disk(c,x,y,r,color) {
    c.beginPath(); c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();
  }
  function pin(c,x,y) {
    disk(c,x,y+.7,4.3,'#694423');
    disk(c,x,y,3.55,lin(c,x-2,y-2,x+2,y+3,'#fff4c2','#b79250','#634f32'));
    disk(c,x-.8,y-.8,1.32,'#f7e9bc');
  }
  function beam(c,x,y,w,h) {
    box(c,x,y+2,w,h,4,'#714426');
    box(c,x,y,w,h,4,lin(c,x,y,x,y+h,'#b67943','#ffdf9e','#deb079','#cf9154','#a76a35'),'#89582c');
    for(let i=0;i<7;i++) {
      const yy=y+2.1+i*(h-4)/7;
      stroke(c,'M'+(x+4)+' '+yy+'q'+(w*.26)+' '+(i%2?3:-2)+' '+(w*.48)+' 0t'+(w*.485-4)+' 0',i%2?'#813d102b':'#fff5cb72',.6);
    }
  }
  function layer(w,h,scale=2) {
    const a=document.createElement('canvas');a.width=w*scale;a.height=h*scale;
    const c=a.getContext('2d');c.scale(scale,scale);return c;
  }
  function makeLoom() {
    const c=layer(500,256,3);
    box(c,30,9,440,236,9,'#713e191b');
    box(c,35,10,430,227,9,lin(c,0,18,0,236,'#7e5635','#a67949','#8c613d','#725039'));
    box(c,71,17,358,212,3,lin(c,0,19,0,222,'#331f14','#79583d','#63402b','#38261d'));
    for(let x of [33,443]) {
      c.save(); c.translate(x+22,6);c.rotate(Math.PI/2);beam(c,0,0,239,23);c.restore();
      for(const y of [48,198])pin(c,x+11,y);
    }
    for(let i=0;i<threads;i++){
      const x=left+dx*i+dx/2;
      box(c,x-1.65,26,3.4,196,1,lin(c,x-1.7,0,x+1.7,0,'#967954','#fae8be','#c8a571','#87643f'));
      c.fillStyle='#fffbda4a';c.fillRect(x-.7,29,.56,192);
    }
    for(let y of [8,220]){
      beam(c,17,y,466,21);
      for(const x of [29,44,456,471])pin(c,x,y+10);
      for(let x=left+dx/2;x<right;x+=dx){
        box(c,x-1.9,y-1,3.8,24,1.2,lin(c,0,y,0,y+22,'#936f45','#f7e9c9','#f0d5a2','#8a6747'));
        c.fillStyle='#ffffe959';c.fillRect(x-.6,y+2,.8,16);
      }
    }
    for(const x of [5,418])beam(c,x,84,77,12);
    for(const x of [12,74,426,488])pin(c,x,90);
    return c.canvas;
  }

  // A repeating stepped lozenge. Alternating tie-downs break long weft floats.
  function makeCloth(palette) {
    const c=layer(330,114,6);
    c.fillStyle='#6e5032';c.fillRect(0,0,330,114);
    for(let j=0;j<picks;j++) {
      for(let i=0;i<threads;i++) {
        const x=i*dx,y=j*dy;
        const a=Math.abs(i%20-9.5), b=Math.abs(j-5.5), r=a+1.55*b;
        const tone=(j===0||j===11) ? (i%4<2?3:1) : (r<1.8||r>6.1&&r<7.7||a>8&&b<1 ? 3 : r<4.4||r>10.6&&r<12.6 ? 2:1);
        const color=palette[tone];
        const over=(i+j)%5===1 && tone!==3;
        // A pick consists of three twisted filaments, crossed by a raised warp.
        for(let k=0;k<3;k++) {
          const v=y+k*dy/3;
          c.fillStyle=color;c.fillRect(x,v,dx+.15,3.15);
          c.fillStyle=lin(c,0,v,0,v+3.15,'#260f066a','#fff8ce3c','#ffedd809','#1c100e6c');
          c.fillRect(x,v,dx+.15,3.15);
          stroke(c,'M'+x+' '+(v+2.7)+'l2.8 -2.4M'+(x+2.6)+' '+(v+2.7)+'l2.7 -2.4','#fff6cd31',.43);
        }
        if(over) {
          box(c,x+.64,y-.1,dx-1.3,dy+.2,1.65,lin(c,x+.6,0,x+dx-.6,0,'#775637','#f1d59d','#fff0ca','#ab875f','#704d2f'));
          c.fillStyle=lin(c,0,y,0,y+dy,'#29130070','#fff5ea00','#29130061');
          c.fillRect(x+.9,y,dx-1.8,dy);
        }
      }
    }
    return c.canvas;
  }
  const hull=new Path2D('M-41 0 Q-23 -14 0 -13 Q23 -14 41 0 Q20 13 0 13 Q-22 13 -41 0Z');
  function shuttle(c,x,y,color,tilt){
    c.save(); c.translate(x,y);c.rotate(tilt);
    c.shadowColor='#2715079e'; c.shadowOffsetY=5;c.shadowBlur=5;
    c.fillStyle=lin(c,0,-13,0,13,'#9c5323','#ffd18b','#efb665','#be6f35','#75351c');c.fill(hull);
    c.shadowColor='transparent';stroke(c,hull,'#6d3619',1.2);
    stroke(c,'M-34 -1 Q-2 -21 34 -1','#ffefba',1.1);
    box(c,-20,-6.8,40,13.6,6,'#693817','#ffe09d');
    box(c,-18,-1,36,2,1,'#e0b36b');
    box(c,-13,-6,26,12,2,color);
    for(let i=-12;i<13;i+=1.85)stroke(c,'M'+i+' -5.6l1 11.2','#ffefb783',.83);
    box(c,-13,-6,26,12,2,lin(c,0,-6,0,6,'#25100077','#ffffe625','#1c140680'));
    for(const j of [-27,27]){disk(c,j,0,2.4,'#744123');disk(c,j,-.4,1.2,'#ffe395')}
    c.restore();
  }

  window.weaveLab = function weaveLab(host,options={}) {
    const root=document.createElement('div');
    root.className='silkLab';
    root.innerHTML='<style>'+styles+'</style><div class="wlPalette" role="group" aria-label="织锦配色">'+
      palettes.map(([n,a,b,d],i)=>'<button type="button" aria-label="'+n+'" aria-pressed="'+(i===0)+'"><i style="background:repeating-linear-gradient(45deg,'+a+' 0 5px,'+d+' 5px 7px,'+b+' 7px 10px)"></i>'+n+'</button>').join('')+
      '</div><canvas width="1500" height="768" role="button" tabindex="0" aria-label="拖动梭子织布，按空格或方向键穿梭"></canvas>'+
      '<div class="wlStatus" aria-live="polite"><span></span><output></output></div><div class="wlTrack"><i></i></div>'+
      '<div class="wlActions"><button type="button" class="wlReset" aria-label="重新织布">重织</button>'+
      '<button type="button" class="wlAuto" aria-pressed="false">自动织</button>'+
      '<button type="button" class="wlNext">向右穿梭</button><button type="button" class="wlSave" disabled aria-label="保存织纹 PNG">保存纹样</button></div>';
    host.replaceChildren(root);
    const el=s=>root.querySelector(s);
    const canvas=el('canvas'),c=canvas.getContext('2d');
    const next=el('.wlNext'),save=el('.wlSave'),auto=el('.wlAuto'),status=el('.wlStatus span');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let running=false, timer=0;
    function setAuto(on){
      clearTimeout(timer);
      running=on;
      auto.setAttribute('aria-pressed',String(on));
      auto.textContent=on?'暂停':'自动织';
    }
    const paletteBtns=[...root.querySelectorAll('.wlPalette button')];
    c.scale(3,3);
    let n=0, tone=0, pos=0, pack=0, frame=0, drag=null, dead=false;
    const loom=makeLoom(), cloth=palettes.map(makeCloth);
    function render(){
      const pal=palettes[tone], rev=n%2===1;
      const x=rev?456-412*pos:44+412*pos;
      const y=69-Math.sin(pos*Math.PI)*5;
      c.clearRect(0,0,500,256);
      c.drawImage(loom,0,0,500,256);
      if(n){
        const tile=cloth[tone],h=n*dy;
        c.drawImage(tile,0,(114-h)*6,1980,h*6,left,104+pack*dy,330,h);
      }
      if(n===picks)return;
      c.fillStyle='rgba(48,27,14,.18)';
      c.fillRect(left,30,330,73);
      c.save();
      const dest=rev?44:456;
      c.translate(dest,69);
      c.fillStyle='#fff5ce40';c.fill(hull);c.setLineDash([3,2]);stroke(c,hull,'#fff6c6',1.1);
      c.restore();
      // The new thread drops from the shed to the woven edge at the end of the pass.
      const from=rev?right:left, end=Math.max(left,Math.min(right,x));
      const d='M'+from+' 103 Q'+(from+end)/2+' '+(92-16*pos+12*pack)+' '+end+' '+(y+(104-y)*pack);
      if(pos>0){
        stroke(c,d,'#502819',4.8);stroke(c,d,pal[1],3.8);stroke(c,d,'#fff7b568',1);
      }
      for(let i=n%2;i<threads;i+=2){
        const u=left+(i+.5)*dx;
        const r='M'+u+' 30 q'+(.6*Math.sin(i+pos*3))+' 35 0 74';
        stroke(c,r,'#3b1e1285',4);stroke(c,r,'#ebcd97',2.5);stroke(c,r,'#fff7dc',1);
      }
      if(pack>0){
        const tile=cloth[tone], sy=(11-n)*dy*6;
        c.drawImage(tile,0,sy,1980,dy*6,left,75+pack*29,330,dy);
      }
      shuttle(c,x,y,pal[1],(rev?-1:1)*Math.sin(pos*Math.PI)*.07);
    }
    function ui(){
      const done=n===picks,dir=n%2?'左':'右';
      status.textContent=done?palettes[tone][0]+'菱纹已织成':running?'自动穿梭中，可随时暂停':n?'经线上下交替，向'+dir+'回梭':'右拖梭子，或点织机穿梭';
      el('output').textContent=n+' / '+picks+' 梭';
      el('.wlTrack i').style.width=n/picks*100+'%';
      next.textContent='向'+dir+'穿梭';next.hidden=auto.hidden=done;save.disabled=!done;
      next.disabled=running;
      canvas.style.cursor=done?'default':'grab';
      canvas.tabIndex=done?-1:0;
      canvas.setAttribute('aria-disabled',String(done));
      render();
    }
    function settle(commit) {
      if(frame||dead||n>=picks)return;
      const start=performance.now(),old=pos,span=(commit?1-pos:pos)*285+50;
      const duration=span+(commit?138:0);
      function travel(now){
        if(dead)return;
        const t=reduced.matches||document.body.classList.contains('noMotion')?duration:Math.max(0,now-start);
        const f=Math.min(1,t/span);
        pos=old+((commit?1:0)-old)*(.5-.5*Math.cos(Math.PI*f));
        pack=commit?Math.max(0,Math.min(1,(t-span)/138)):0;
        if(t>=duration){
          frame=0;pack=pos=0;
          if(commit)n++;
          const moveFocus=n===picks&&[next,auto,canvas].includes(document.activeElement);
          if(n===picks)setAuto(false);
          ui();
          if(n===picks){
            if(moveFocus)save.focus({preventScroll:true});
            options.onComplete?.(palettes[tone][0]);
          } else if(running)timer=setTimeout(()=>settle(true),Math.max(90,565-(now-start)));
        } else {render();frame=requestAnimationFrame(travel)}
      }
      frame=requestAnimationFrame(travel);
    }
    const coord=e=>(e.clientX-canvas.getBoundingClientRect().left)/canvas.clientWidth*500;
    canvas.onpointerdown=e=>{
      if(n>=picks||drag||e.button!==0)return;
      if(running){setAuto(false);ui();return}
      if(frame)return;
      drag={id:e.pointerId,x:coord(e),moved:false};
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove=e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const delta=(coord(e)-drag.x)*(n%2?-1:1);
      if(Math.abs(delta)>5)drag.moved=true;
      if(drag.moved){
        pos=Math.max(0,Math.min(1,delta/412));
        status.textContent=pos>=.68?'松手，压紧这一梭':'牵着纬线，继续向'+(n%2?'左':'右')+'拖';
        render();
      }
    };
    canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const ok=e.type==='pointerup'&&(!drag.moved||pos>=.68);
      drag=null;settle(ok);
    };
    function send(){
      if(running){setAuto(false);ui();return}
      if(!drag)settle(true);
    }
    canvas.onkeydown=e=>{
      if([' ','Enter','ArrowRight','ArrowLeft'].includes(e.key)){
        e.preventDefault();
        if(!e.repeat)send();
      }
    };
    canvas.onclick=e=>{if(!e.detail)send()};
    next.onclick=send;
    auto.onclick=()=>{
      if(drag||dead||n===picks)return;
      setAuto(!running);ui();
      if(running)settle(true);
    };
    el('.wlReset').onclick=()=>{
      cancelAnimationFrame(frame);frame=0;drag=null;pos=pack=n=0;setAuto(false);ui();
    };
    paletteBtns.forEach((btn,i)=>btn.onclick=()=>{
      tone=i; paletteBtns.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));ui();
    });
    save.onclick=()=>{
      if(n!==picks)return;
      const a=document.createElement('a');
      a.download='时序织锦-'+palettes[tone][0]+'菱纹.png';
      a.href=cloth[tone].toDataURL('image/png');
      a.click();
    };
    ui();
    return ()=>{dead=true;clearTimeout(timer);cancelAnimationFrame(frame);drag=null;root.remove()};
  };
})();
