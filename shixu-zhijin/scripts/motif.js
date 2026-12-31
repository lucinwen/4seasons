/* Figma plate coordinates, in original (1x) units. */
(() => {
  'use strict';
  const drawings = [[72.5,1124.5,95],[180,1124.8,101],[297.7,1124.8,101],[412.2,1124.8,101],[526.4,1125.4,100]];
  const css = `
    .silkCompare{container-type:inline-size;position:relative;width:100%;isolation:isolate;color:#33543d;font:16px/1.4 Wen,serif;white-space:normal;user-select:none;-webkit-user-select:none}
    .silkCompare *{box-sizing:border-box}
    .silkCompare button{cursor:pointer;appearance:none;border:none;background:none;color:inherit;font:inherit;padding:0;margin:0;border-radius:0;min-width:0;justify-content:center;align-items:center;display:flex}
    .silkCompare :is(button,[role=slider]):focus-visible{outline:2px solid #96542e;outline-offset:2px}
    .silkCompare .sc-field{position:relative;display:grid;place-items:center;padding:15px 0 19px}
    .silkCompare .sc-compare{position:relative;width:min(244px,80cqw);aspect-ratio:1;cursor:ew-resize;touch-action:none;-webkit-tap-highlight-color:transparent}
    .silkCompare .sc-compare:before,.silkCompare .sc-compare:after{content:"";border:1px solid #a78b495e;position:absolute;inset:-5px;border-radius:50%;pointer-events:none}
    .silkCompare .sc-compare:after{border:1px dotted #986b305c;inset:-9px}
    .silkCompare .sc-clip,.silkCompare .sc-paint,.silkCompare .sc-draft{position:absolute;inset:0;pointer-events:none}
    .silkCompare .sc-clip{clip-path:inset(0 calc(100% - var(--split)) 0 0)}
    .silkCompare .sc-sketch{clip-path:inset(0 0 0 var(--split));mix-blend-mode:multiply}
    .silkCompare .sc-draft{border-radius:50%;filter:grayscale(.45) brightness(.646) contrast(4.2)}
    .silkCompare .sc-draft.sc-dense{filter:grayscale(.45) brightness(.72) contrast(2.65)}
    .silkCompare .sc-rule{position:absolute;left:var(--split);top:-8px;bottom:-8px;width:2px;transform:translateX(-50%);background:#f8de9a;box-shadow:0 0 0 .65px #77511fbd;z-index:1;pointer-events:none}
    .silkCompare .sc-grip{position:absolute;left:50%;top:80%;transform:translate(-50%,-50%);display:grid;place-items:center;width:34px;height:34px;border:1px solid #fddea0;border-radius:50%;background:#294936;box-shadow:0 2px 6px #32281442,0 0 0 1px #284633}
    .silkCompare .sc-grip svg{display:block;width:22px;height:22px;fill:none;stroke:#fff3d3;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
    .silkCompare .sc-compare:active .sc-grip{background:#8c482e}
    .silkCompare .sc-end{position:absolute;top:calc(50% - 22px);min-height:44px;gap:9px;font-size:16px;letter-spacing:.12em;color:#78512c}
    .silkCompare .sc-end:first-child{left:1%}
    .silkCompare .sc-end:last-child{right:1%;flex-direction:row-reverse;color:#405a49}
    .silkCompare .sc-end:hover{text-decoration:underline;text-underline-offset:4px}
    .silkCompare .sc-end:after{content:"";width:max(0px,calc(49cqw - 194px));height:1px;background:#b0955f88}
    .silkCompare .sc-choices{position:relative;border-top:1px solid #9a763548;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));padding-top:4px}
    .silkCompare .sc-choice{position:relative;gap:5px;flex-direction:column;padding:9px 0 2px;color:#65593f;font-size:15px;letter-spacing:.06em}
    .silkCompare .sc-choice .sc-chip{position:relative;width:min(42px,13cqw);aspect-ratio:1;border-radius:50%}
    .silkCompare .sc-choice[aria-pressed=true]{color:#883f29;font-weight:600}
    .silkCompare .sc-choice[aria-pressed=true]:before{content:"";position:absolute;top:-7px;width:6px;height:6px;transform:rotate(45deg);background:#a65d38}
    .silkCompare .sc-choice[aria-pressed=true] .sc-chip{outline:1.4px solid #a65d38;outline-offset:2px}
    @media(hover:hover){.silkCompare .sc-choice:hover .sc-chip{outline:1px solid #a65d38;outline-offset:2px}}
    @container (max-width:390px){
      .silkCompare .sc-end{top:0;font-size:14px;letter-spacing:.02em;min-width:40px}
      .silkCompare .sc-end:after{display:none}
      .silkCompare .sc-choice{font-size:14px}
      .silkCompare .sc-compare{width:min(228px,78cqw)}
    }
  `;
  // Trim each petal tip to keep the adjacent captions out of the close-up.
  const petals = 'polygon(' + Array.from({length:96},(_,j)=>{
    const a = j*Math.PI/48, r=[48.6,46.5,43.4,46.5][j%4];
    return (50+r*Math.cos(a)).toFixed(3)+'% '+(50+r*Math.sin(a)).toFixed(3)+'%';
  }).join(',') + ')';
  function crop(node,src,x,y,size,painted) {
    node.style.backgroundImage = 'url(' + JSON.stringify(src) + ')';
    node.style.backgroundRepeat = 'no-repeat';
    node.style.backgroundSize = (84300/size)+'% '+(119000/size)+'%';
    node.style.backgroundPosition = ((x-size/2)/(843-size)*100)+'% '+((y-size/2)/(1190-size)*100)+'%';
    if (painted) node.style.clipPath=petals;
  }
  window.patternLab = (host,{src,draftSrc,flowers,index=0,onSelect}) => {
    const ui=document.createElement('div');
    ui.className='silkCompare';
    ui.innerHTML=`<style>${css}</style>
      <div class="sc-field">
        <button class="sc-end" type="button" aria-label="只看彩稿">彩稿</button>
        <div class="sc-compare" role="slider" aria-label="左右拖动对比彩稿和线稿" tabindex="0" aria-valuemin="0" aria-valuemax="100">
          <div class="sc-clip sc-sketch"><div class="sc-draft"></div></div>
          <div class="sc-clip"><div class="sc-paint"></div></div>
          <span class="sc-rule"><span class="sc-grip"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5m8 0 5-5-5-5M12 6v12"/></svg></span></span>
        </div>
        <button class="sc-end" type="button" aria-label="只看线稿">线稿</button>
      </div>
      <div class="sc-choices" role="group" aria-label="选择节气团花"></div>`;
    const get=s=>ui.querySelector(s);
    const slider=get('.sc-compare'), painted=get('.sc-paint'), draft=get('.sc-draft');
    const ends=ui.querySelectorAll('.sc-end');
    let split=50, active=-1, drag=null, grab=0;
    function setSplit(value) {
      split=Math.max(0,Math.min(value,100));
      slider.style.setProperty('--split',split+'%');
      const n=Math.round(split);
      ends[0].setAttribute('aria-pressed',split===100);
      ends[1].setAttribute('aria-pressed',split===0);
      slider.setAttribute('aria-valuenow',n);
      slider.setAttribute('aria-valuetext',flowers[active][1]+'，彩稿 '+n+'%，线稿 '+(100-n)+'%');
    }
    function choose(i,notify=true) {
      if (active===i) { setSplit(50); return; }
      active=i;
      const [,,,x,y]=flowers[i];
      crop(painted,src,x,y,160,true);
      crop(draft,draftSrc,...drawings[i],false);
      draft.classList.toggle('sc-dense',i===0);
      tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
      setSplit(split);
      if (notify) onSelect?.(i);
    }
    const tabs=flowers.map(([term,name,,x,y],i)=>{
      const b=document.createElement('button');
      b.type='button'; b.className='sc-choice';
      b.setAttribute('aria-label',term+' · '+name);
      b.innerHTML='<span class="sc-chip"><span class="sc-paint"></span></span>';
      crop(b.querySelector('.sc-paint'),src,x,y,160,true);
      b.append(term);
      b.onclick=()=>choose(i);
      get('.sc-choices').append(b);
      return b;
    });
    ends.forEach((b,i)=>b.onclick=()=>setSplit(split===(i?0:100)?50:i?0:100));
    const point=e=>{
      const rect=slider.getBoundingClientRect();
      return (e.clientX-rect.left)*100/rect.width;
    };
    slider.onpointerdown=e=>{
      if (e.button!==0 || drag!==null) return;
      drag={id:e.pointerId,initial:split};
      slider.setPointerCapture(drag.id);
      const x=point(e);
      grab=Math.abs(x-split)<6 ? x-split : 0;
      setSplit(x-grab);
    };
    slider.onpointermove=e=>{if (drag?.id===e.pointerId) setSplit(point(e)-grab)};
    slider.onlostpointercapture=slider.onpointercancel=slider.onpointerup=e=>{
      if (e.pointerId!==drag?.id) return;
      if(e.type!=='pointerup')setSplit(drag.initial);
      drag=null;
    };
    slider.ondblclick=()=>setSplit(50);
    slider.onkeydown=e=>{
      const keys={ArrowLeft:split-5,ArrowDown:split-5,ArrowRight:split+5,ArrowUp:split+5,Home:0,End:100,' ':50,Enter:50};
      if (!Object.hasOwn(keys,e.key)) return;
      e.stopPropagation();e.preventDefault();setSplit(keys[e.key]);
    };
    choose(index,false);
    host.append(ui);
    return ()=>{ui.remove()};
  };
})();
