(() => {
  'use strict';

  const css = `
  .silk-cmp{--moss:#33543d;--rust:#9b482b;--rule:#baaa8069;container-type:inline-size;color:#51442f;line-height:1.45;white-space:normal;font-family:Wen,serif;font-size:15px;font-variant-numeric:tabular-nums}
  .silk-cmp *{box-sizing:border-box}
  .silk-cmp button,.silk-cmp select{cursor:pointer;font:inherit;min-width:0;touch-action:manipulation}
  .silk-cmp button{display:flex;align-items:center;justify-content:center;border:none;background:none;color:inherit;margin:0;padding:0}
  .silk-cmp :is(button,select):focus-visible{outline:2px solid #a7642d;outline-offset:2px;z-index:3}
  .silk-cmp .sc-top,.silk-cmp .sc-tabs,.silk-cmp .sc-fast,.silk-cmp .sc-charthead,.silk-cmp .sc-key{display:flex;align-items:center}
  .silk-cmp .sc-top,.silk-cmp .sc-charthead,.silk-cmp .sc-key{justify-content:space-between;gap:8px}
  .silk-cmp .sc-tabs{border:1px solid #33543d66;border-radius:4px;color:var(--moss)}
  .silk-cmp .sc-tabs button{padding:5px 15px;min-height:35px;white-space:nowrap}
  .silk-cmp .sc-tabs button[aria-pressed=true]{background:var(--moss);color:#fff9e7;border-radius:3px;box-shadow:0 0 0 1px var(--moss)}
  .silk-cmp .sc-fast{font-size:14px;gap:9px;color:#745422}
  .silk-cmp .sc-fast:before{content:"快捷对比";color:#75684e}
  .silk-cmp .sc-fast button{min-height:36px;white-space:nowrap;text-decoration:underline;text-decoration-color:#99723f70;text-underline-offset:4px}
  .silk-cmp .sc-fast button:hover{color:var(--rust);text-decoration-color:currentColor}
  .silk-cmp .sc-pair{margin-top:17px;display:grid;grid-template-columns:1fr 40px 1fr;align-items:start}
  .silk-cmp .sc-side{min-width:0;color:var(--accent);text-align:center}
  .silk-cmp .sc-side:first-child{--accent:var(--moss)}
  .silk-cmp .sc-side:last-child{--accent:var(--rust)}
  .silk-cmp .sc-pick{display:flex;position:relative;align-items:center;justify-content:center;isolation:isolate}
  .silk-cmp .sc-pick:before,.silk-cmp .sc-pick:after{content:'';pointer-events:none;position:absolute}
  .silk-cmp .sc-pick:before{height:8px;width:8px;left:10%;transform:rotate(45deg);background:currentColor;outline:1px solid currentColor;outline-offset:2px}
  .silk-cmp .sc-pick:after{height:6px;width:6px;right:10%;top:40%;transform:rotate(45deg);border-bottom:1.5px solid;border-right:1.5px solid}
  .silk-cmp .sc-pick select{padding:1px 16px 2px;text-align:center;text-align-last:center;width:100%;height:41px;font:normal 23px/1 Brush,Wen,serif;letter-spacing:.08em;border:0;border-block:1px solid var(--rule);color:inherit;appearance:none;background:#dcca9340;border-radius:0;transition:background .25s}
  .silk-cmp .sc-pick select:hover{background:#dcca9365}
  .silk-cmp .sc-pick option{font:16px Wen,serif;background:#faf6ea;color:#33543d}
  .silk-cmp .sc-swap{height:41px;min-width:40px;color:#866132}
  .silk-cmp .sc-swap svg{fill:none;stroke:currentColor;stroke-width:1.5;width:22px;height:22px;transition:transform .3s}
  .silk-cmp .sc-swap:hover svg{transform:rotate(180deg)}
  .silk-cmp .sc-value{display:flex;align-items:baseline;justify-content:center;font:normal clamp(25px,7cqw,34px)/1.2 Wen,serif;gap:3px;white-space:nowrap;margin:10px 0 1px}
  .silk-cmp .sc-value span,.silk-cmp .sc-rank,.silk-cmp .sc-extra{font:normal 14px/1.55 Wen,serif}
  .silk-cmp .sc-extra{color:#62563f}
  .silk-cmp .sc-delta{min-height:42px;display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;margin:10px 0 12px;border-block:1px solid var(--rule);padding:5px 0;line-height:1.25;color:var(--moss)}
  .silk-cmp .sc-delta strong{font-weight:normal;color:#91431e;font-size:1.22em;white-space:nowrap}
  .silk-cmp .sc-charthead{font-size:14px;min-height:23px;}
  .silk-cmp .sc-charthead b{color:var(--moss);font-weight:normal;white-space:nowrap}
  .silk-cmp .sc-charthead output{color:#765724;text-align:right}
  .silk-cmp .sc-chart{position:relative;display:grid;grid-template-columns:repeat(20,minmax(0,1fr));margin:8px 0 0;height:78px;isolation:isolate;background:linear-gradient(to bottom,transparent 49%,#bdae8533 50%,transparent 51%)}
  .silk-cmp .sc-chart:before{content:"";position:absolute;left:0;right:0;bottom:var(--zero);height:1px;background-color:#796b4780}
  .silk-cmp .sc-bar{position:relative;display:block;height:100%;width:100%;font-size:14px;--bar:#9ca98b;--tip:#778965}
  .silk-cmp .sc-bar[data-negative]{--bar:#c7a48d;--tip:#ab7855}
  .silk-cmp .sc-bar[data-picked="0"]{--bar:var(--moss);--tip:#203d2a}
  .silk-cmp .sc-bar[data-picked="1"]{--bar:var(--rust);--tip:#8f3617}
  .silk-cmp .sc-bar[data-picked]{background:#d9ca964a}
  .silk-cmp .sc-bar i{position:absolute;left:22%;right:22%;bottom:var(--base);height:var(--size);background:linear-gradient(to right,var(--bar) 0 72%,var(--tip) 72%);transition:height .45s ease,bottom .45s ease}
  .silk-cmp .sc-bar[data-flat] i{height:2px}
  .silk-cmp .sc-bar[data-picked][data-flat] i{height:7px;width:7px;left:50%;transform:translate(-50%,50%) rotate(45deg);outline:1px solid #faf6ea}
  .silk-cmp .sc-bar:hover,.silk-cmp .sc-bar:focus-visible{background-color:#d8b15b52}
  .silk-cmp .sc-axis{display:grid;grid-template-columns:repeat(20,minmax(0,1fr));text-align:center;font-size:14px;color:#736a55;margin-top:2px}
  .silk-cmp .sc-axis span:last-child{justify-self:end;margin-right:max(0px,calc(50% - 9px))}
  .silk-cmp .sc-key{margin-top:6px;font-size:14px;color:#736247;flex-wrap:wrap;gap:3px}
  @container (max-width:444px){
    .silk-cmp .sc-fast:before{display:none}
    .silk-cmp .sc-tabs button{padding:5px 9px}
    .silk-cmp .sc-fast{gap:10px}
    .silk-cmp .sc-pick select{font-size:20px;letter-spacing:.025em}
    .silk-cmp .sc-delta{font-size:14px;gap:4px}
    .silk-cmp .sc-pick:before{width:6px;height:6px}
    .silk-cmp .sc-pair{margin-top:14px;grid-template-columns:1fr 36px 1fr}
    .silk-cmp .sc-swap{min-width:36px}
    .silk-cmp .sc-chart{height:93px}
    .silk-cmp .sc-charthead{align-items:baseline;min-height:41px;flex-direction:column;gap:0}
    .silk-cmp .sc-charthead output{text-align:left}
    .silk-cmp .sc-key{display:grid;gap:1px}
  }
  @container (max-width:326px){
    .silk-cmp .sc-tabs button{padding:4px 7px;font-size:14px}
    .silk-cmp .sc-fast{gap:6px}
    .silk-cmp .sc-pick select{font-size:19px}
    .silk-cmp .sc-value{font-size:23px}
    .silk-cmp .sc-rank{display:grid}
    .silk-cmp .sc-pick:before{left:8%}
    .silk-cmp .sc-pick:after{right:8%}
  }
  @media (prefers-reduced-motion:reduce){.silk-cmp *{transition:none!important}}
  `;

  const tons=new Intl.NumberFormat('zh-CN');
  const sign=n=>(n>0?'+':'')+n.toFixed(1);
  const axis=[1,5,10,15,20];
  window.mapLab=function mapLab(host,regions,index=0){
    const rows=regions.map(([name,amount,change],i)=>({name,amount,change:Number(change),i}));
    const total=rows.reduce((result,row)=>result+row.amount,0);
    const production=rows.slice().sort((a,b)=>b.amount-a.amount);
    const growth=rows.slice().sort((a,b)=>b.change-a.change);
    const chosen=[rows[index]||production[0],production[0]];
    if(chosen[0]===chosen[1])chosen[1]=production[1];
    let yearly=false;
    let sorted=production;
    const view=document.createElement('div');
    view.className='silk-cmp';
    const side=i=>`
      <div class="sc-side">
        <label class="sc-pick"><select aria-label="选择第${i?'二':'一'}个产地"></select></label>
        <div class="sc-value"></div>
        <div class="sc-rank"></div>
        <div class="sc-extra"></div>
      </div>`;
    view.innerHTML=`<style>${css}</style>
      <div class="sc-top">
        <div class="sc-tabs" role="group" aria-label="对比指标">
          <button type="button" aria-label="按产量对比">产量</button>
          <button type="button" aria-label="按同比对比">同比</button>
        </div>
        <div class="sc-fast">
          <button type="button" aria-label="对比产量前两位">产量前二</button>
          <button type="button" aria-label="对比同比最高与最低">涨跌两端</button>
        </div>
      </div>
      <div class="sc-pair">${side(0)}
        <button type="button" class="sc-swap" aria-label="交换两个产地">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h17l-4-4M21 16H4l4 4"/></svg>
        </button>${side(1)}
      </div>
      <div class="sc-delta" role="status" aria-atomic="true"></div>
      <div class="sc-charthead"><b></b><output></output></div>
      <div class="sc-chart" role="group" aria-label="二十地产茧量分布，方向键浏览，回车选择对比地"></div>
      <div class="sc-axis" aria-hidden="true">${axis.map(n=>`<span style="grid-column:${n}">${n}</span>`).join('')}</div>
      <div class="sc-key"><span></span><span>点按或横拖柱形，换右侧产地</span></div>`;
    host.replaceChildren(view);
    const get=s=>view.querySelector(s);
    const all=s=>Array.from(view.querySelectorAll(s));
    const selects=all('select'), sections=all('.sc-side'), tabs=all('.sc-tabs button');
    const chart=get('.sc-chart'), detail=get('output');
    const value=r=>yearly?r.change:r.amount;
    const label=r=>yearly?sign(r.change)+'%':tons.format(r.amount)+' 吨';
    const rank=r=>sorted.findIndex(other=>value(other)===value(r))+1;
    const tied=r=>sorted.some(other=>other!==r&&value(other)===value(r));
    const position=r=>(tied(r)?'并列':'')+'第 '+rank(r)+' 位';
    const describe=r=>r.name+'　'+label(r)+'　'+position(r);
    const summary=()=>{detail.textContent=describe(chosen[1])};
    function pick(side,row){
      if(row===chosen[1-side])chosen.reverse();
      else chosen[side]=row;
      render();
    }
    selects.forEach((s,i)=>{
      rows.forEach(r=>s.add(new Option(r.name,r.i)));
      s.onchange=()=>pick(i,rows[+s.value]);
    });
    tabs.forEach((b,i)=>{b.onclick=()=>{yearly=!!i;render()}});
    all('.sc-fast button').forEach((b,i)=>{
      b.onclick=()=>{
        yearly=!!i;
        chosen[0]=i?growth[0]:production[0];
        chosen[1]=i?growth[growth.length-1]:production[1];
        render();
      };
    });
    get('.sc-swap').onclick=()=>{chosen.reverse();render()};

    const bars=rows.map((_,i)=>{
      const btn=document.createElement('button');
      btn.className='sc-bar';
      btn.type='button';
      btn.append(document.createElement('i'));
      btn.onfocus=btn.onpointerenter=()=>{detail.textContent=describe(sorted[i])};
      btn.onblur=btn.onpointerleave=summary;
      btn.onclick=()=>pick(1,sorted[i]);
      btn.onkeydown=e=>{
        const target={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:bars.length-1}[e.key];
        if(target===undefined)return;
        e.preventDefault();e.stopPropagation();
        if(bars[target])bars[target].focus({preventScroll:true});
      };
      chart.append(btn);
      return btn;
    });
    // Preview a narrow bar under the pointer, committing only on horizontal release.
    let gesture=null, preview=null;
    chart.addEventListener('pointerdown',e=>{
      if(gesture||!e.isPrimary||e.button!==0)return;
      gesture={id:e.pointerId,x:e.clientX,y:e.clientY};
    });
    chart.addEventListener('pointermove',e=>{
      if(gesture?.id!==e.pointerId)return;
      if(!preview){
        const dx=Math.abs(e.clientX-gesture.x);
        if(dx<7||dx<Math.abs(e.clientY-gesture.y))return;
        chart.setPointerCapture(e.pointerId);
      }
      const rect=chart.getBoundingClientRect();
      const index=Math.max(0,Math.min(bars.length-1,Math.floor((e.clientX-rect.left)*bars.length/rect.width)));
      if(preview===bars[index])return;
      preview?.removeAttribute('data-preview');
      preview=bars[index];preview.toggleAttribute('data-preview',true);
      detail.textContent=describe(sorted[index]);
    });
    function finishPreview(e) {
      if(e.type==='lostpointercapture'&&e.target!==chart)return;
      if(gesture?.id!==e.pointerId)return;
      gesture=null;
      if(!preview)return;
      const index=bars.indexOf(preview);
      preview.removeAttribute('data-preview');preview=null;
      if(e.type==='pointerup')pick(1,sorted[index]);
      else summary();
    }
    chart.addEventListener('pointerleave',()=>{if(!preview)gesture=null});
    for(const event of ['pointerup','pointercancel','lostpointercapture']){
      chart.addEventListener(event,finishPreview);
    }
    function render(){
      sorted=yearly?growth:production;
      tabs.forEach((btn,i)=>btn.setAttribute('aria-pressed',yearly===!!i));
      sections.forEach((side,i)=>{
        const row=chosen[i];
        selects[i].value=row.i;
        const pct=100*row.amount/total;
        side.querySelector('.sc-value').innerHTML=yearly?sign(row.change)+'<span>%</span>':tons.format(row.amount)+'<span>吨</span>';
        side.querySelector('.sc-rank').textContent=position(row);
        side.querySelector('.sc-extra').textContent=yearly?'产量 '+tons.format(row.amount)+' 吨':'占二十地 '+pct.toFixed(pct<.1?3:2)+'%';
      });
      const [a,b]=chosen, diff=value(a)-value(b);
      const summaryBox=get('.sc-delta');
      const gap=yearly?Math.abs(diff).toFixed(1)+' 个百分点':tons.format(Math.abs(diff))+' 吨';
      const measure=yearly?'同比':'产量';
      const direction=diff>0?(yearly?'高':'多'):(yearly?'低':'少');
      summaryBox.textContent=diff?a.name+'比'+b.name+direction:a.name+'与'+b.name+measure+'相同';
      if(diff){
        const strong=document.createElement('strong');strong.textContent=gap;
        summaryBox.append(strong);
      }
      const min=yearly?Math.min(0,sorted[sorted.length-1].change):0;
      const max=yearly?Math.max(0,sorted[0].change):Math.sqrt(sorted[0].amount);
      const range=max-min||1;
      const zero=-min/range*100;
      chart.style.setProperty('--zero',zero+'%');
      chart.setAttribute('aria-label','二十地'+measure+'分布，方向键浏览，回车选择对比地');
      get('.sc-charthead b').textContent='二十地'+measure+'排序';
      get('.sc-key span').textContent=yearly?'零线上方为正，下方为负':'柱高按产量平方根缩放';
      sorted.forEach((r,i)=>{
        const btn=bars[i], amount=yearly?r.change:Math.sqrt(r.amount);
        const who=chosen.indexOf(r);
        if(who<0)delete btn.dataset.picked;
        else btn.dataset.picked=who;
        btn.toggleAttribute('data-flat',amount===0);
        btn.toggleAttribute('data-negative',amount<0);
        btn.style.setProperty('--base',(zero+Math.min(0,amount)*100/range)+'%');
        btn.style.setProperty('--size',Math.abs(amount)*100/range+'%');
        btn.tabIndex=who===1?0:-1;
        btn.setAttribute('aria-pressed',who===1);
        btn.setAttribute('aria-label',describe(r)+'，设为右侧产地');
      });
      summary();
    }
    render();
    return ()=>view.remove();
  };
})();
