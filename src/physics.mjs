// Pure, deterministic fixed-step shooting physics. SI units, goal plane z=0.
export const GOAL={half:3.66,height:2.44,radius:.11};
export const DT=1/120;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function launch({power=65,target=0,u=0,v=0,wind=.8,skill=65,energy=100}={}){
  power=clamp(power,0,100);u=clamp(u,-1,1);v=clamp(v,-1,1);
  const speed=(8+24*(power/100)**1.25)*(.75+.25*skill/100)*(.7+.3*energy/100);
  const elevation=clamp(10+30*v,1,45)*Math.PI/180, yaw=Math.atan2(target,18);
  return {x:0,y:.11,z:18,vx:speed*Math.cos(elevation)*Math.sin(yaw),vy:speed*Math.sin(elevation),vz:-speed*Math.cos(elevation)*Math.cos(yaw),spin:-u*(5+25*skill/100),wind,elapsed:0,speed,result:null};
}
export function advance(s,dt=DT){
 if(s.result)return s;
 const oldZ=s.z,oldX=s.x,oldY=s.y;
 const relativeX=s.vx-s.wind,mag=Math.hypot(relativeX,s.vy,s.vz),drag=.012;
 s.vx+=(-drag*mag*relativeX+.018*s.spin*-s.vz)*dt;
 s.vy+=(-9.81-drag*mag*s.vy)*dt;
 s.vz+=(-drag*mag*s.vz)*dt;
 s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;s.elapsed+=dt;
 if(s.y<GOAL.radius){s.y=GOAL.radius;s.vy=s.vy<-.6?-s.vy*.47:0;s.vx*=.995;s.vz*=.995;}
 if(oldZ> -GOAL.radius && s.z<= -GOAL.radius){const a=(oldZ+GOAL.radius)/(oldZ-s.z);const x=oldX+(s.x-oldX)*a,y=oldY+(s.y-oldY)*a;
 s.result=(Math.abs(x)+GOAL.radius<GOAL.half && y+GOAL.radius<GOAL.height)?'goal':'miss';}
 if(s.elapsed>7||Math.abs(s.x)>30||s.z< -8)s.result??='miss';return s;
}
export function simulate(params){const s=launch(params);while(!s.result)advance(s);return s;}