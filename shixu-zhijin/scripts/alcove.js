/* Retain the game artwork at its natural proportions. Extra height is added
   along a separate blank strip on each side, clear of the tassel and reel. */
(()=>{
 'use strict';
 const frames={
  story:{source:'card', paper:[223,252,1232,750], top:[425,1051], bottom:[590,869], sides:[644,359]},
  album:{source:'news', paper:[226,269,1324,690], top:[583,957], bottom:[422,969], sides:[621,630]}
 };
 frames.atelier=frames.story;
 frames.almanac=frames.album;
 frames['game-film']=frames.story;
 for(const [id,art] of Object.entries(frames)){
  const modal=document.getElementById(id);
  if(!modal)continue;
  const canvas=document.createElement('canvas'),image=new Image();
  canvas.className='alcove-trim';canvas.setAttribute('aria-hidden','true');
  const c=canvas.getContext('2d');
  if(!c)continue;
  function draw(){
   if(!modal.open||!image.naturalWidth)return;
   const rect=modal.getBoundingClientRect();
   if(!rect.width||!rect.height)return;
   const [l,t,r,b]=art.paper,w=image.naturalWidth,h=image.naturalHeight;
   const unit=Math.min(parseFloat(getComputedStyle(canvas).letterSpacing),rect.width/(r-l),rect.height/(b-t));
   if(!unit)return;
   const width=rect.width+(w-r+l)*unit,height=rect.height+(h-b+t)*unit;
   const scale=Math.min(devicePixelRatio||1,2);
   Object.assign(canvas.style,{
    left:(rect.left-l*unit)+'px',top:(rect.top-t*unit)+'px',width:width+'px',height:height+'px'
   });
   canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
   const W=width/unit,H=height/unit,dx=W-w,dy=H-h;
   c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
   c.imageSmoothingQuality='high';
   const part=(x,y,a,d,X,Y,A,D)=>{
    if(a<=0||d<=0||A<=0||D<=0)return;
    c.drawImage(image,x,y,a,d,X,Y,A+.9,D+.9);
   };
   // Preserve the entire crest in the centre and stretch only plain rails.
   function beam(y,end,Y,[p,q]){
    const k=dx/2,d=end-y;
    part(0,y,p,d,0,Y,p,d);
    part(p,y,5,d,p,Y,k+5,d);
    part(p+5,y,q-p-5,d,p+5+k,Y,q-p-5,d);
    part(q,y,5,d,q+k,Y,k+5,d);
    part(q+5,y,w-q-5,d,q+5+dx,Y,w-q-5,d);
   }
   beam(0,t,0,art.top);beam(b,h,b+dy,art.bottom);
   const edges=[[0,l,0,art.sides[0]],[r,w-r,r+dx,art.sides[1]]];
   // The tassel and the bobbin overlap vertically on the right of the directory.
   if(art.source==='news'){
    edges[1][1]=1440-r;
    edges.push([1440,w-1440,1440+dx,671]);
   }
   for(const [x,a,X,j] of edges){
    part(x,t,a,j-t,X,t,a,j-t);
    part(x,j,a,3,X,j,a,3+dy);
    part(x,j+3,a,b-j-3,X,j+3+dy,a,b-j-3);
   }
   if(document.documentElement.dataset.tone==='dark'&&id!=='atelier'){
    c.fillStyle='#142e2b';
    c.fillRect(l-1,t-1,r-l+dx+2,b-t+dy+2);
   }else{
    c.fillStyle=art.source==='news'?'#fbe9c7':'#fff0d9';
    c.fillRect(l-1,t-1,r-l+dx+2,b-t+dy+2);
    c.globalAlpha=.36;
    part(482,330,474,261,l,t,r-l+dx,b-t+dy);
   }
  }
  image.addEventListener('load',()=>{
   modal.append(canvas);modal.dataset.trim=art.source;
   new ResizeObserver(draw).observe(modal);
   new MutationObserver(draw).observe(modal,{attributes:true,attributeFilter:['open']});
   new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-tone']});
   window.addEventListener('resize',draw);
   draw();
  },{once:true});
  image.src='assets/workshop/'+art.source+'.webp';
 }
})();

