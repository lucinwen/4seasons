/* Quiet reading motion along exact paths from Figma History 646:2.
   Paths are decorative emphasis only; all original ribbons stay fixed. */
(()=>{
 'use strict';
 const NS='http://www.w3.org/2000/svg';
 const source=[
 [
  "646:172",
  "M0 2.62474C157.713 2.62474 157.713 0 315.426 0",
  "translate(219.598 604.899)",
  "#D1DB9C",
  -2
 ],
 [
  "646:629",
  "M0 1.80049C55.0635 1.80049 89.8405 0 144.904 0",
  "translate(581.752 618.438)",
  "#F5DE9E",
  -32
 ],
 [
  "646:320",
  "M0 70.9387C157.713 70.9387 157.713 0 315.426 0",
  "translate(219.598 752.353)",
  "#97C4B1",
  -26
 ],
 [
  "646:636",
  "M0 48.0236C55.0635 48.0236 89.8405 0 144.904 0",
  "translate(581.752 710.572)",
  "#F5DE9E",
  -20
 ],
 [
  "646:193",
  "M0 0C157.713 0 157.713 244.791 315.426 244.791",
  "translate(219.598 738.841)",
  "#8CC58F",
  -14
 ],
 [
  "646:649",
  "M0 50.7089C55.0635 50.7089 89.4824 0 144.546 0",
  "translate(582.249 943.45)",
  "#F5DE9E",
  -8
 ]
];
 function prepare(){
  const board=document.getElementById('history');
  if(!board||board.querySelector('.sankey-stream'))return;
  const overlay=document.createElementNS(NS,'svg');
  overlay.setAttribute('class','sankey-stream');
  overlay.setAttribute('viewBox','0 590 842 568');
  overlay.setAttribute('preserveAspectRatio','none');
  overlay.setAttribute('aria-hidden','true');
  overlay.setAttribute('focusable','false');
  overlay.inert=true;
  for(const [id,geometry,transform,ink,offset] of source){
   const mark=document.createElementNS(NS,'path');
   mark.dataset.sourceNode=id;
   mark.setAttribute('d',geometry);
   mark.setAttribute('transform',transform);
   mark.setAttribute('pathLength','1');
   mark.style.setProperty('--sankey-ink',ink);
   mark.style.setProperty('--sankey-delay',offset+'s');
   overlay.append(mark);
  }
  board.insertBefore(overlay,board.querySelector('.motion'));
  const observer=new IntersectionObserver(([entry])=>{
   board.toggleAttribute('data-sankey-visible',entry.intersectionRatio>=.08);
  },{threshold:[0,.08]});
  observer.observe(overlay);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prepare,{once:true});
 else prepare();
})();
