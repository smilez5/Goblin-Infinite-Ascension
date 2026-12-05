const assert=require("node:assert/strict");
let turnArmed=false,turnActive=false,turnNeutral=0,turnSource=null;
function resetVRTurn(){turnArmed=false;turnActive=false;turnNeutral=0;turnSource=null;}
function stableTurn(source,dt){const g=source?.gamepad;if(!g||source.handedness!=='right'||g.mapping!=='xr-standard'||g.axes.length<4){resetVRTurn();return 0;}if(turnSource!==source){resetVRTurn();turnSource=source;}const x=g.axes[2],y=g.axes[3];if(!Number.isFinite(x)||!Number.isFinite(y)){resetVRTurn();return 0;}if(!turnArmed){if(Math.abs(x)<=.20&&Math.abs(y)<=.25)turnArmed=true;return 0;}const magnitude=Math.min(1,Math.abs(x));if(magnitude<=.20||Math.abs(y)>magnitude*1.5)return 0;return Math.sign(x)*(magnitude-.20)/.80;}
function tickVRPerf(now){const session=renderer.xr.isPresenting?renderer.xr.getSession():null;if(session!==vrPerf.session){Object.assign(vrPerf,{session,tier:session?1:0,fps:0,start:now,count:0,bad:0,good:0});applyVRPerf();}if(!session)return;if(vrPerf.start===null||now<vrPerf.start||now-vrPerf.start>5000){vrPerf.start=now;vrPerf.count=0;vrPerf.good=0;return;}vrPerf.count++;const elapsed=now-vrPerf.start;if(elapsed<750)return;vrPerf.fps=1000*vrPerf.count/elapsed;vrPerf.target=Number(session.frameRate)||72;vrPerf.start=now;vrPerf.count=0;const ratio=vrPerf.fps/vrPerf.target;let next=vrPerf.tier;if(ratio<.55){next=3;vrPerf.good=vrPerf.bad=0;}else if(ratio<.88){vrPerf.good=0;if(++vrPerf.bad>=2){next=Math.min(3,next+1);vrPerf.bad=0;}}else if(ratio>=.98){vrPerf.bad=0;if(++vrPerf.good>=16){next=Math.max(0,next-1);vrPerf.good=0;}}else{vrPerf.bad=vrPerf.good=0;}if(next!==vrPerf.tier){vrPerf.tier=next;applyVRPerf();}}
function environmentLevel(p,x,z,prev,entry,tier,i){
 const dx=p.x-x,dz=p.z-z,d2=dx*dx+dz*dz;
 const factor=vrPerfRanges[tier],structural=entry.key==='wall',small=entry.key==='fern'||entry.key==='mushroom';
 const limit=Math.max(structural?48:entry.key==='tree'?[42,34,26,20][tier]:[18,14,10,8][tier],entry.cullDistance*factor),lod=Math.max(10,entry.threshold*factor);
 const outer=limit*(prev===2?.9:1.1),inner=lod*(prev===1?.85:1.15);
 if(d2>outer*outer)return 2;
 if(small&&tier>=2&&i%(tier===3?3:2)!==0&&d2>(prev===2?18:22)**2)return 2;
 return d2>inner*inner?1:0;
}
function groundHeight(x,z){if(!terrainSurfaceReady||x< -240||x>240||z< -240||z>240)return analyticGroundHeight(x,z);const ix=Math.min(479,Math.floor(x+240)),iz=Math.min(479,Math.floor(z+240)),u=x+240-ix,v=z+240-iz,i=iz*481+ix,a=tp.getY(i),b=tp.getY(i+481),c=tp.getY(i+482),d=tp.getY(i+1);return u+v<=1?a+(d-a)*u+(b-a)*v:c+(b-c)*(1-u)+(d-c)*(1-v);}

const source={handedness:'right',gamepad:{mapping:'xr-standard',axes:[0,0,0,0]}}; assert.equal(stableTurn(source,.01),0);source.gamepad.axes[2]=1;assert.equal(stableTurn(source,.01),1);source.gamepad.axes[2]=-.6;assert.ok(Math.abs(stableTurn(source,.01)+.5)<1e-9);source.gamepad.axes[2]=0;assert.equal(stableTurn(source,.01),0);
const session={frameRate:90};const renderer={xr:{isPresenting:true,getSession:()=>session}};const vrPerf={tier:0,session:null};let applied=0;function applyVRPerf(){applied++};tickVRPerf(0);assert.equal(vrPerf.tier,1);for(let t=50;t<=750;t+=50)tickVRPerf(t);assert.equal(vrPerf.tier,3);for(let t=760;t<=12750;t+=10)tickVRPerf(t);assert.equal(vrPerf.tier,2);
const vrPerfRanges=[1,.72,.48,.30];const entry={key:'tree',cullDistance:60,threshold:20};assert.equal(environmentLevel({x:0,z:0},0,0,0,entry,3,0),0);assert.equal(environmentLevel({x:100,z:0},0,0,0,entry,3,0),2);
let terrainSurfaceReady=true;const tp={getY:i=>i%481+2*Math.floor(i/481)};function analyticGroundHeight(){return -99};assert.equal(groundHeight(-239.5,-239.5),1.5);assert.equal(groundHeight(-239.25,-239.25),2.25);assert.equal(groundHeight(241,0),-99);console.log('12 assertions passed');

function astraGait(g,d,dt){const speed=d>1?0:d/Math.max(dt,.001);const a=1-Math.exp(-dt*10);g.speed+=(Math.min(4,speed)-g.speed)*a;g.blend+=(Math.min(1,g.speed/.7)-g.blend)*a;g.phase=(g.phase+(d>1?0:d)*Math.PI*2/(.95+.12*g.speed))%(Math.PI*2);return g;}

let gait={speed:0,blend:0,phase:0};for(let i=0;i<60;i++)astraGait(gait,.04,1/60);assert.ok(gait.blend>.95);assert.ok(gait.speed>2);const phase=gait.phase;for(let i=0;i<60;i++)astraGait(gait,0,1/60);assert.ok(gait.blend<.01);assert.equal(gait.phase,phase);astraGait(gait,20,1/60);assert.equal(gait.phase,phase);console.log('5 gait assertions passed');

function astraDamageAmount(raw,shield){return Math.max(0,raw)*(shield>0?.25:1);}
assert.equal(astraDamageAmount(20,5),5);assert.equal(astraDamageAmount(20,0),20);assert.equal(astraDamageAmount(-1,0),0);console.log("3 shield assertions passed");

function astraBlendFactor(dt){return 1-Math.exp(-Math.max(0,Math.min(.05,dt))*18);}
assert.equal(astraBlendFactor(0),0);assert.ok(astraBlendFactor(.016)>0&&astraBlendFactor(.016)<1);assert.equal(astraBlendFactor(1),astraBlendFactor(.05));assert.ok(Math.abs((1-astraBlendFactor(.02))**2-(1-astraBlendFactor(.04)))<1e-9);console.log("4 blend assertions passed");
