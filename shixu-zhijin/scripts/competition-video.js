// Keep the reader transport API while playing the competition exports locally.
window.mountFigmaNative=async ({id,node,canvas},{signal})=>{
 const root=document.createElement('video');
 root.className='figma-native-layer';
 root.muted=true;root.playsInline=true;root.preload='auto';
 root.setAttribute('aria-hidden','true');
 const index=['dial','history','map','pattern','tools','goods'].indexOf(id)+1;
 const src=tone=>'assets/competition/比赛'+index+(tone==='dark'?'深色版':'')+'动态.mp4';
 let tone=document.documentElement.dataset.tone, disposed=false,playing=false;
 const dispose=()=>{disposed=true;root.pause();root.remove();root.removeAttribute('src');root.load()};
 const play=()=>{playing=true;root.play().catch(e=>{if(!disposed&&playing&&e.name!=='AbortError')window.plateMotion.skipVisible()})};
 node.insertBefore(root,canvas);
 try{
  await new Promise((resolve,reject)=>{
   root.onloadeddata=resolve;root.onerror=reject;signal.addEventListener('abort',reject,{once:true});
   root.src=src(tone);
  });
 }catch(e){dispose();throw e}
 root.onerror=()=>{if(!disposed)window.plateMotion.skipVisible()};
 return {root,play,dispose,duration:root.duration,pause(){playing=false;root.pause()},
  currentTime:()=>root.currentTime,seek:t=>{root.currentTime=t},
  setTone(next){
   if(next===tone||disposed)return;
   const pos=root.currentTime;tone=next;root.src=src(next);
   root.currentTime=pos;if(playing)play();
  }};
};

