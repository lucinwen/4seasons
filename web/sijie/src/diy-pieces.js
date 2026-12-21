/* Vector fragments for the independent kaleidoscope piece library.
 * The paths have local centres at (0,0) and fit the 90 × 90 field. */
(()=>{
'use strict';
const I='var(--diyInk)',F='var(--diyFill)',L='var(--diyLight)';
const path=(d,fill=F,stroke=I,width=1.45)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
const detail=(d,color=L,w=1.25)=>path(d,'none',color,w);
const bead=(cx,cy,r,fill=L)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const turn=(a,x)=>`<g transform="rotate(${x})">${a}</g>`;
const m=(id,side=-1)=>`<g transform="scale(${side} 1)">${id}</g>`;
const leaf=path('M0 0C-17 -8 -18 -23 0 -34C12 -24 17 -10 0 0Z')+detail('M0 -3Q3 -17 0 -28M1 -13L-8 -19M1 -15L7 -22');
const petal=path('M0 0C-12 -11 -19 -22 -12 -29Q-8 -33 -4 -29Q0 -42 6 -32Q15 -37 16 -25C17 -16 10 -7 0 0Z')+detail('M0 -4Q-6 -14 -8 -25M1 -5Q5 -15 9 -25');
const drop=path('M0 -23Q3 -17 11 -8Q21 5 11 13Q0 22 -11 13Q-21 5 -11 -8Q-3 -17 0 -23Z')+detail('M-6 -9Q-15 2 -6 9',L,2.2)+bead(7,8,2.4);
const sprig=path('M-5 37Q-4 11 3 -8Q11 -28 34 -35Q28 -27 18 -22Q4 -8 1 37Z',I)+detail('M-2 33Q-1 9 9 -13');
window.KALEIDO_PIECES={
 bellflower:{name:'并蒂铃兰',type:'花枝',art:sprig+m(sprig)+detail('M-3 23Q-27 11 -24 -10M3 22Q25 12 25 -10',I,2)+[[-25,-10],[-16,6],[25,-10],[16,6]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i<2?12:-12})">`+path('M0 -7Q11 -9 12 8Q13 13 15 16L8 14L4 18L0 15L-5 18L-9 14L-14 16Q-9 9 -9 1Q-8 -7 0 -7Z',L)+detail('M-7 6Q0 11 9 7',I)+bead(0,-9,2,F)+'</g>').join('')},
 silkPeony:{name:'叠瓣西番莲',type:'花枝',art:[0,60,120,180,240,300].map(a=>turn(petal,a)).join('')+[30,90,150,210,270,330].map(a=>turn(`<g transform="scale(.56)">${petal}</g>`,a)).join('')+bead(0,0,6,I)+bead(0,0,2.8)},
 jade:{name:'蕉叶扣',type:'叶片',art:turn(leaf,15)+turn(leaf,145)+turn(leaf,264)+path('M-12 23Q9 7 15 -32Q22 -2 3 19Q-5 27 -12 23Z',I)+detail('M-11 20Q7 8 14 -19')+bead(-11,24,3)},
 swallow:{name:'衔枝雨燕',type:'物候',art:path('M14 0Q3 -16 -13 -22Q-27 -26 -40 -33Q-36 -19 -24 -12L-39 -14Q-36 -7 -23 2L-37 30L-19 24L-12 36L-8 19Q4 18 14 10Q21 0 38 2L26 -5L23 -12Q16 -14 14 0Z')+path('M-33 -27Q-4 -19 8 0Q-13 -5 -24 -12Z',I)+detail('M-27 -19Q-9 -15 0 -5M-27 11Q-18 7 -10 9M-31 21L-16 16')+bead(22,-4,2,I)+detail('M33 4Q32 12 18 22M28 11L35 19M24 15L17 16',I,1.6)},
 ribbon:{name:'流霞回带',type:'边饰',art:path('M-43 15Q-30 16 -21 0Q-9 -25 7 -26Q24 -26 30 -11Q39 2 43 -2Q38 16 22 14Q15 13 9 0Q5 -7 1 -2Q-13 27 -34 25Z')+path('M5 -8Q14 -9 19 1Q24 12 37 9Q33 15 22 14Q14 12 9 0Z',I)+detail('M-39 18Q-23 17 -14 2Q-5 -15 6 -17Q18 -17 22 -8M-32 21L-38 22')},
 crossing:{name:'双经穿纬',type:'织纹',art:[-29,-10,10,29].map((x,i)=>path(`M${x-5} -37H${x+5}L${x+13} -13L${x+5} 13L${x+5} 37H${x-5}V13L${x+3} -13Z`,i%2?L:F)).join('')+[-20,1,22].map((y,i)=>path(`M-40 ${y-4}Q-24 ${y-12} -8 ${y-2}T23 ${y-3}Q34 ${y-8} 40 ${y-2}V${y+6}Q28 ${y-1} 17 ${y+6}T-12 ${y+5}Q-29 ${y-2} -40 ${y+6}Z`,i%2?F:I)).join('')},
 rain:{name:'斜雨银梭',type:'物候',art:[-24,0,24].map((x,i)=>`<g transform="translate(${x} ${i===1?6:-6}) rotate(25) scale(${i===1?1.2:.68})">${drop}</g>`).join('')+detail('M-28 -43L-37 -23M9 -40L4 -29M33 -31L30 -25M-22 25L-26 34M17 32L13 40',I,1.7)},
 dewdrop:{name:'露心宝相',type:'织纹',art:path('M0 -42Q8 -23 28 -29Q23 -10 42 0Q24 7 29 28Q8 24 0 42Q-8 24 -28 29Q-24 8 -42 0Q-24 -8 -29 -28Q-8 -23 0 -42Z',I)+path('M0 -34Q9 -18 23 -24Q17 -9 34 0Q17 8 24 23Q7 17 0 34Q-9 17 -23 24Q-17 9 -34 0Q-17 -7 -24 -23Q-9 -17 0 -34Z',L)+drop+[0,90,180,270].map(a=>turn(bead(0,-28,2,I),a)).join('')},
 winter:{name:'松针迎霜',type:'叶片',art:detail('M-31 37Q-12 17 0 0Q14 -19 33 -35',I,3)+[-18,-3,12,26].map((x,i)=>`<g transform="translate(${x} ${20-15*i})">`+path('M0 0Q-10 -13 -21 -20L-7 0L-27 -9L-10 7L-19 8L0 12Z',i%2?L:F)+detail('M-17 -15L-6 -3M-16 0L-5 5')+'</g>').join('')+[[-14,21],[-8,15],[7,-3],[12,-9],[19,-12]].map(([x,y])=>bead(x,y,3.2)).join('')},
 edging:{name:'螺钿卷边',type:'边饰',art:path('M-42 29V-28H42V-13H-24V29Z',I)+path('M-38 25V-24H38V-18H-29V25Z',L)+[-32,-19,-6,7,20,33].map(x=>path(`M${x-4} -27Q${x} -37 ${x+4} -27Q${x} -17 ${x-4} -27Z`,F)).join('')+[-9,4,17].map(y=>path(`M-41 ${y}Q-29 ${y-4} -26 ${y}Q-30 ${y+6} -41 ${y}Z`,F)).join('')+detail('M-19 -11Q3 -4 17 -9T39 -12',F,1.8)},
 cloud:{name:'双卷如意云',type:'物候',art:path('M-43 10Q-28 11 -28 0Q-29 -12 -19 -18Q-7 -21 -2 -12Q1 -29 16 -23Q27 -21 29 -13Q36 -16 41 -8Q48 4 36 12Q17 22 0 14Q-20 22 -43 16Z')+detail('M-28 12Q-10 13 -9 4Q-8 -4 -15 -4Q-19 -4 -18 2M2 10Q19 14 27 7Q33 2 28 -3Q23 -7 20 -2',L,2.2)+detail('M-33 24Q-15 25 -5 22M6 24Q15 28 28 23',I,1.6)},
 ginkgo:{name:'银杏小扇',type:'叶片',art:path('M0 23Q-30 9 -39 -19Q-37 -35 -19 -30Q-8 -37 0 -29Q8 -37 19 -30Q37 -35 39 -19Q30 9 0 23Z',F)+detail('M0 23V-27M0 23L-10 -26M0 23L-22 -25M0 23L-33 -22M0 23L10 -26M0 23L22 -25M0 23L33 -22',L,1.4)+detail('M-1 19Q5 29 -4 37',I,3)}
};
})();
