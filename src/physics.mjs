// Pure, deterministic fixed-step shooting physics. SI units, goal plane z=0.
export const GOAL={half:3.66,height:2.44,radius:.11};
export const DT=1/120;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function launch({power=65,target=0,u=0,v=0,wind=.8,skill=65,energy=100,startX=0,distance=18,incomingVX=0,bounce=.47,groundDrag=.995}={}){
  power=clamp(power,0,100);u=clamp(u,-1,1);v=clamp(v,-1,1);
  const speed=(8+24*(power/100)**1.25)*(.75+.25*skill/100)*(.7+.3*energy/100);
  const elevation=clamp(10+30*v,1,45)*Math.PI/180, yaw=Math.atan2(target-startX,distance);
  return {x:startX,y:.11,z:distance,vx:speed*Math.cos(elevation)*Math.sin(yaw)+incomingVX*.35,vy:speed*Math.sin(elevation),vz:-speed*Math.cos(elevation)*Math.cos(yaw),spin:-u*(5+25*skill/100),wind,bounce,groundDrag,elapsed:0,speed,result:null};
}
export function advance(s,dt=DT){
 if(s.result)return s;
 const oldZ=s.z,oldX=s.x,oldY=s.y;
 const relativeX=s.vx-s.wind,mag=Math.hypot(relativeX,s.vy,s.vz),drag=.012;
 s.vx+=(-drag*mag*relativeX+.018*s.spin*-s.vz)*dt;
 s.vy+=(-9.81-drag*mag*s.vy)*dt;
 s.vz+=(-drag*mag*s.vz)*dt;
 s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.elapsed+=dt;
 if(s.y<GOAL.radius){s.y=GOAL.radius;s.vy=s.vy<-.6?-s.vy*(s.bounce??.47):0;s.vx*=s.groundDrag??.995;s.vz*=s.groundDrag??.995;}
 if(oldZ> -GOAL.radius && s.z<= -GOAL.radius){const a=(oldZ+GOAL.radius)/(oldZ-s.z);const x=oldX+(s.x-oldX)*a,y=oldY+(s.y-oldY)*a;
 s.result=(Math.abs(x)+GOAL.radius<GOAL.half && y+GOAL.radius<GOAL.height)?'goal':'miss';}
 if(s.elapsed>7||Math.abs(s.x)>30||s.z< -8)s.result??='miss';return s;
}
export function simulate(params){const s=launch(params);while(!s.result)advance(s);return s;}
export function keeperStep(k,s,oldZ,dt){if(s.elapsed>k.reaction){const time=Math.max(0,(s.z-.8)/Math.max(1,-s.vz));const predicted=s.x+s.vx*time;const delta=Math.max(-k.speed*dt,Math.min(k.speed*dt,predicted-k.x));k.x=Math.max(-3.1,Math.min(3.1,k.x+delta))}if(oldZ>.8&&s.z<=.8&&Math.abs(s.x-k.x)<k.reach&&s.y<2.05&&s.y>.02){s.result="saved"}return k}
export function checkPass(s,oldZ,receiverX){if(oldZ>1&&s.z<=1)s.result=Math.abs(s.x-receiverX)<.85&&s.y<1.1&&Math.hypot(s.vx,s.vz)<22?"pass":"badpass";else if(s.result)s.result="badpass";return s}
export function checkWall(s,oldZ){if(oldZ>9&&s.z<=9&&Math.abs(s.x)<1.65&&s.y<1.85)s.result="blocked";return s}
export function checkPost(s){if(s.result==="miss"&&s.z<0&&((Math.abs(Math.abs(s.x)-3.66)<.17&&s.y<2.6)||(Math.abs(s.y-2.44)<.17&&Math.abs(s.x)<3.83)))s.result="post";return s}
export function checkCross(s,oldZ,receiverX){if(oldZ>1&&s.z<=1)s.result=Math.abs(s.x-receiverX)<1.35&&s.y>=.45&&s.y<2.65&&Math.hypot(s.vx,s.vz)<29?"pass":"badpass";else if(s.result)s.result="badpass";return s}
