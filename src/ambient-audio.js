// Original procedural soundscape; no external samples or network dependency.
export function makeAmbient(){
 let ctx,master,windGain,cricketGain,frogGain,windPan,cricketPan,frogPan,enabled=false,nextCricket=0,nextFrog=0;
 const rand=(a,b)=>a+Math.random()*(b-a);
 function init(){if(ctx)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
 const group=()=>{const g=ctx.createGain();g.gain.value=0;const p=ctx.createStereoPanner?.();if(p){g.connect(p);p.connect(master);}else g.connect(master);return [g,p];};
 [windGain,windPan]=group();[cricketGain,cricketPan]=group();[frogGain,frogPan]=group();
 const buf=ctx.createBuffer(1,ctx.sampleRate*8,ctx.sampleRate),d=buf.getChannelData(0);let a=0;for(let i=0;i<d.length;i++){a=.96*a+.04*(Math.random()*2-1);d[i]=a*2.5;}const noise=ctx.createBufferSource();noise.buffer=buf;noise.loop=true;const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=650;noise.connect(filter);filter.connect(windGain);noise.start();}
 function note(group,t,f,dur,amp,kind='sine',end=f){const o=ctx.createOscillator(),g=ctx.createGain();o.type=kind;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amp,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(group);o.start(t);o.stop(t+dur+.01);o.onended=()=>{o.disconnect();g.disconnect();};}
 function setEnabled(on){enabled=on;try{if(on){init();if(ctx)void ctx.resume().catch(()=>{});}if(ctx)master.gain.setTargetAtTime(on?.7:0,ctx.currentTime,.12);}catch(e){console.warn('Ambient audio unavailable',e);}}
 function update(progress,gust,final,eyeX=0){if(!ctx||!enabled||ctx.state!=='running')return;const t=ctx.currentTime,fade=final?.38:1,near=Math.max(0,Math.min(1,(progress-.48)/.52));windGain.gain.setTargetAtTime((.10+.035*gust)*fade,t,.4);cricketGain.gain.setTargetAtTime((.06+.075*Math.sin(progress*Math.PI))*fade,t,.4);frogGain.gain.setTargetAtTime(.14*near*fade,t,.4);if(windPan)windPan.pan.setTargetAtTime(Math.sin(t*.11)*.22,t,.4);if(cricketPan)cricketPan.pan.setTargetAtTime(Math.sin(t*.18)*.65,t,.4);if(frogPan)frogPan.pan.setTargetAtTime(Math.max(-.7,Math.min(.7,-eyeX/14)),t,.4);
 if(t>=nextCricket){const n=3+Math.floor(Math.random()*3),f=rand(2750,3500);for(let i=0;i<n;i++)note(cricketGain,t+i*.063,f,.046,.11,'sine',f*.95);nextCricket=t+rand(.65,1.9);}
 if(t>=nextFrog){if(near>.05){const f=rand(105,160);for(let i=0;i<2;i++)note(frogGain,t+i*.21,f,.16,.20,'triangle',f*.66);}nextFrog=t+rand(1.8,4.8);}}
 return {setEnabled,update};
}
