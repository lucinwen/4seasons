/* Fine control for reading the original plate, without changing the artwork. */
window.initTouchReader = ({glass, large, zoomview, read, zoom, hit, activate, step}) => {
  const tools = zoomview.querySelector('.zoom-tools');
  const output=tools.querySelector('output');
  const dismiss=tools.querySelector('[data-dismiss]');
  const title=document.createElement('p');
  title.className='readerHeading';
  title.id='readerHeading';
  zoomview.prepend(title);
  zoomview.setAttribute('aria-labelledby',title.id);
  function stampTitle(){
    title.textContent=large.alt==='展板细节'?'原展板 · 放大细读':large.alt;
  }
  stampTitle();
  new MutationObserver(stampTitle).observe(large,{attributeFilter:['alt']});
  // The overview stays outside the plate, so it cannot cover a hotspot.
  const overview=document.createElement('button');
  overview.type='button';overview.className='readerOverview';
  overview.setAttribute('aria-label','点缩略图定位，按回车回到画面中央');
  overview.title='点按或拖动缩略图，定位原图';
  const map=document.createElement('span'),frame=document.createElement('i');
  map.setAttribute('aria-hidden','true');
  map.append(frame);overview.append(map);title.after(overview);
  function setOverviewImage(){
    if(zoomview.open&&large.getAttribute('src'))map.style.backgroundImage='url('+JSON.stringify(large.src)+')';
    else map.style.backgroundImage='';
  }
  new MutationObserver(setOverviewImage).observe(large,{attributeFilter:['src']});
  new MutationObserver(setOverviewImage).observe(zoomview,{attributeFilter:['open']});
  function updateOverview(){
    if(!zoomview.open)return;
    const {width,height}=large.getBoundingClientRect();
    if(!(width&&height))return;
    frame.style.width=Math.min(1,glass.clientWidth/width)*100+'%';
    frame.style.height=Math.min(1,glass.clientHeight/height)*100+'%';
    frame.style.left=Math.max(0,glass.scrollLeft/width)*100+'%';
    frame.style.top=Math.max(0,glass.scrollTop/height)*100+'%';
  }
  function locate(e){
    const area=map.getBoundingClientRect(),{level,width,height}=read();
    const x=e?(e.clientX-area.left)/area.width:.5;
    const y=e?(e.clientY-area.top)/area.height:.5;
    zoom(width*x,height*y,level);
  }
  overview.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary)return;
    overview.setPointerCapture(e.pointerId);locate(e);
  });
  overview.addEventListener('pointermove',e=>{
    if(overview.hasPointerCapture(e.pointerId))locate(e);
  });
  overview.addEventListener('click',e=>{if(e.detail===0)locate()});
  glass.addEventListener('scroll',updateOverview,{passive:true});
  const returnLabel=document.createElement('span');
  returnLabel.textContent='返回'; returnLabel.setAttribute('aria-hidden','true');
  returnLabel.className='readerReturn';
  dismiss.append(returnLabel);
  output.setAttribute('aria-live','off');
  const fit = document.createElement('button');
  fit.id = 'zoomFit'; fit.type = 'button'; fit.textContent = '适宽';
  fit.setAttribute('aria-label','适应屏幕宽度'); fit.title = '适应屏幕宽度（0）';
  dismiss.before(fit);
  const helper = document.createElement('p');
  helper.id = 'glassHelp'; helper.className = 'touchReaderHelp';
  const gestureMedia = matchMedia('(any-pointer: coarse)');
  function label(){helper.textContent = gestureMedia.matches ? '双指缩放 · 拖动移画 · 点图看细节' : '拖动或方向键平移 · 点击细节 · +／− 缩放 · 0 适宽';}
  label(); gestureMedia.addEventListener('change',label);
  glass.after(helper); glass.setAttribute('aria-describedby', helper.id);
  zoomview.classList.add('touchReaderReady');
  const fitWidth = () => {const {width}=read(); zoom(0,0,glass.clientWidth/width,0,0);};
  fit.addEventListener('click',fitWidth);
  let previousWidth=0;
  function syncFit(){
    if(!zoomview.open||!glass.clientWidth)return;
    const {level,width}=read();
    const vw=glass.clientWidth;
    if(previousWidth&&vw!==previousWidth&&Math.abs(level*width-previousWidth)<1){
      zoom(0,glass.scrollTop/level,vw/width,0,0);
    }
    previousWidth=vw;
    const pressed=String(Math.abs(read().level*width-vw)<1);
    if(fit.getAttribute('aria-pressed')!==pressed)fit.setAttribute('aria-pressed',pressed);
    updateOverview();
  }
  new ResizeObserver(syncFit).observe(glass);
  new MutationObserver(syncFit).observe(output,{childList:true,characterData:true,subtree:true});
  // Some touch browsers suppress compatibility clicks after a multi-touch gesture.
  // A deliberate toolbar tap still uses the button's existing click action.
  let toolTap=null,lastToolTap=null;
  tools.addEventListener('touchstart',e=>{
    const b=e.target.closest('button'), t=e.changedTouches[0];
    toolTap=b&&!b.disabled&&t&&e.touches.length===1?{b,id:t.identifier,x:t.clientX,y:t.clientY}:null;
  },{passive:true});
  tools.addEventListener('touchcancel',()=>{toolTap=null});
  tools.addEventListener('touchend',e=>{
    const at=toolTap;toolTap=null;
    if(!at||e.touches.length)return;
    const t=Array.from(e.changedTouches).find(t=>t.identifier===at.id);
    if(!t||Math.hypot(t.clientX-at.x,t.clientY-at.y)>10||
        !at.b.contains(document.elementFromPoint(t.clientX,t.clientY)))return;
    if(e.cancelable)e.preventDefault();
    lastToolTap={b:at.b,at:performance.now()};
    at.b.focus({preventScroll:true});at.b.click();
  },{passive:false});
  tools.addEventListener('click',e=>{
    if(e.isTrusted&&e.detail>0&&lastToolTap?.b===e.target.closest('button')&&
       performance.now()-lastToolTap.at<500&&(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents)){
      e.preventDefault();e.stopImmediatePropagation();
    }
  },true);
  glass.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    const dir={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(dir)glass.scrollBy(60*dir[0],60*dir[1]);
    else if(e.key==='+'||e.key==='=')step(1);
    else if(e.key==='-'||e.key==='−')step(-1);
    else if(e.key==='0')fitWidth();
    else if(e.key==='Home')glass.scrollTo(glass.scrollLeft,0);
    else if(e.key==='End')glass.scrollTo(glass.scrollLeft,glass.scrollHeight);
    else return;
    e.preventDefault();
  });
  const points = new Map();
  let drag, pinch, moved=false;
  const pair = () => {
    const [a,b]=points.values();
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
  };
  function rebase(){
    pinch=null; drag=null;
    if(points.size>1){
      const {x,y,d}=pair(), box=large.getBoundingClientRect(), {level}=read();
      pinch={x:(x-box.left)/level,y:(y-box.top)/level,d,level}; moved=true;
    }else if(points.size===1){
      const {x,y}=points.values().next().value;
      drag={x,y,sx:glass.scrollLeft,sy:glass.scrollTop};
    }
  }
  // CSS touch-action:none owns the glass gesture. Cancelling PointerEvents here
  // is unnecessary and can suppress the next compatibility click in Chromium.
  const consume=e=>e.stopImmediatePropagation();
  glass.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='touch')return;
    consume(e); if(!points.size)moved=false;
    points.set(e.pointerId,{x:e.clientX,y:e.clientY});
    glass.setPointerCapture(e.pointerId); rebase();
  },true);
  glass.addEventListener('pointermove',e=>{
    if(!points.has(e.pointerId)||e.pointerType!=='touch')return;
    consume(e); points.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pinch){
      const {x,y,d}=pair(), view=glass.getBoundingClientRect();
      zoom(pinch.x,pinch.y,pinch.level*d/pinch.d,x-view.left,y-view.top);
      const art=large.getBoundingClientRect(), {level}=read();
      glass.scrollBy(art.left+pinch.x*level-x,art.top+pinch.y*level-y);
    }else if(drag){
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.hypot(dx,dy)>7)moved=true;
      if(moved)glass.scrollTo(drag.sx-dx,drag.sy-dy);
    }
  },true);
  // A handled touch may still produce a trusted compatibility click after the
  // detail dialog opens. Consume only the release of that same touch, not a new tap.
  let handledRelease=null;
  const clearRelease=()=>{handledRelease=null};
  document.addEventListener('pointerdown',clearRelease,true);
  document.addEventListener('touchstart',clearRelease,{capture:true,passive:true});
  window.addEventListener('click',e=>{
    const at=handledRelease;
    if(!at||!e.isTrusted||!(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents))return;
    clearRelease();
    if(performance.now()-at.time<500&&Math.hypot(e.clientX-at.x,e.clientY-at.y)<=12){
      e.preventDefault();e.stopImmediatePropagation();
    }
  },true);
  const finish=e=>{
    if(e.pointerType!=='touch'||!points.has(e.pointerId))return;
    consume(e); points.delete(e.pointerId); rebase();
    if(points.size||moved||e.type!=='pointerup')return;
    const target=hit(e.clientX,e.clientY);
    if(target){
      handledRelease={x:e.clientX,y:e.clientY,time:performance.now()};
      activate(target);
    }
  };
  for(const event of ['pointerup','pointercancel','lostpointercapture'])glass.addEventListener(event,finish,true);
  zoomview.addEventListener('close',()=>{points.clear(); rebase();previousWidth=0;});
};
