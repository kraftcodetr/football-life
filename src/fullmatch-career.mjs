export function startFull(m){m.mode='full';m.phase='full';m.fullHalf=1;m.fullMinutes=0;m.fullYellow=0;m.fullRed=0;m.fullCards=Array(22).fill(0);m.tackles=0;m.fouls=0;m.offsides=0;m.chances=[];return m}
export function applyFullHalf(m,r,player){if(!m||m.mode!=='full'||m.phase!=='full'||!r||r.half!==m.fullHalf)throw Error('Geçersiz veya daha önce kaydedilmiş devre.');
 const limits={my:60,opp:60,goals:60,assists:60,passes:1000,shots:1000,tackles:1000,fouls:1000,offsides:1000,yellow:2,red:1,minutes:45,seed:4294967295};
 for(const [key,max] of Object.entries(limits))if(!Number.isInteger(r[key])||r[key]<0||r[key]>max)throw Error('Geçersiz devre istatistiği.');
 const available=m.role==='starter'?45:m.role==='bench'&&r.half===2?35:0;
 if(r.goals+r.assists>r.my||r.goals>r.shots||r.minutes>available||m.fullRed&&r.minutes>0||r.red>0&&m.fullRed>0||r.minutes===0&&(r.goals+r.assists+r.passes+r.shots+r.tackles+r.fouls+r.offsides+r.yellow+r.red)>0)throw Error('Tutarsız devre istatistiği.');
 if(!Array.isArray(r.cards)||r.cards.length!==22||r.cards.some(n=>!Number.isInteger(n)||n<0||n>2)||r.cards.some((n,i)=>n<(m.fullCards[i]||0)))throw Error('Geçersiz kart kaydı.');
 const start=(r.half-1)*45,end=r.half*45;
 if(!Array.isArray(r.log)||r.log.length>80||r.log.some(x=>!x||!Number.isInteger(x.minute)||x.minute<start||x.minute>end||typeof x.text!=='string'||x.text.length>100||/[<>]/.test(x.text)))throw Error('Geçersiz maç olayları.');
 for(const k of ['my','opp','goals','assists','passes','shots','tackles','fouls','offsides'])m[k]=(m[k]||0)+r[k];
 m.fullMinutes+=r.minutes;m.fullYellow+=r.yellow;m.fullRed+=r.red;m.fullCards=r.cards.slice();m.log.push(...r.log);m.minute=end;m.fullSeed=r.seed;
 player.energy=Math.max(0,player.energy-Math.round(r.minutes*(player.work==='high'?.33:player.work==='low'?.16:.24)));
 m.phase=r.half===1?'half':'done';return m}
export function nextFullHalf(m,p){if(m?.mode!=='full'||m.phase!=='half'||m.fullHalf!==1)throw Error('Devre arası değil.');m.fullHalf=2;m.halftime=true;m.phase='full';if(m.role==='starter'&&!m.fullRed)p.energy=Math.min(100,p.energy+8);return m}
