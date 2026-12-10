const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Modals-eowC6WDf.js","./index-BqFSKlVT.js","./telegramShare-blfvx5go.js","./PhaseUnbox-IzPny5DX.js","./PhaseRestore-nprUlnl2.js","./PhaseTrade-_gNRi-R7.js","./Panels-CamBbYfQ.js"])))=>i.map(i=>d[i]);
var ko=Object.defineProperty;var fo=(e,t,i)=>t in e?ko(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var S=(e,t,i)=>fo(e,typeof t!="symbol"?t+"":t,i);import{p as A,i as yo,g as Tt,w as Me,r as Ae,a as tt,b as mo,c as go,l as re,_ as ie}from"./index-BqFSKlVT.js";import{c as po,T as ii,a as bo,i as $o,b as wo,r as So}from"./telegramShare-blfvx5go.js";const Di={click:"./audio/click.mp3",skip:"./audio/skip.mp3",error:"./audio/error.mp3",rattle_glass:"./audio/rattle_glass.mp3",rattle_metal:"./audio/rattle_metal.mp3",rattle_tick:"./audio/rattle_tick.mp3",rattle_rustle:"./audio/rattle_rustle.mp3",rattle_mystery:"./audio/rattle_mystery.mp3",xray:"./audio/xray.mp3",tape_rip:"./audio/tape_rip.mp3",buckle_snap:"./audio/buckle_snap.mp3",latch_pop:"./audio/latch_pop.mp3",dial_tick:"./audio/dial_tick.mp3",vault_unlock:"./audio/vault_unlock.mp3",box_open:"./audio/box_open.mp3",scrub:"./audio/scrub.mp3",scrub_squeak:"./audio/scrub_squeak.mp3",spray:"./audio/spray.mp3",crust_pop:"./audio/crust_pop.mp3",milestone:"./audio/milestone.mp3",reveal:"./audio/reveal.mp3",shine:"./audio/shine.mp3",stamp_reveal:"./audio/stamp_reveal.mp3",fanfare_common:"./audio/fanfare_common.mp3",fanfare_rare:"./audio/fanfare_rare.mp3",fanfare_epic:"./audio/fanfare_epic.mp3",fanfare_legendary:"./audio/fanfare_legendary.mp3",fanfare_mythic:"./audio/fanfare_mythic.mp3",coins:"./audio/coins.mp3",upgrade:"./audio/upgrade.mp3",bid_tick:"./audio/bid_tick.mp3",gavel:"./audio/gavel.mp3"},Li=["click","skip","error","rattle_glass","rattle_metal","rattle_tick","rattle_rustle","rattle_mystery","tape_rip","box_open","coins","xray"],oi=Object.keys(Di).filter(e=>!Li.includes(e)),Co=new Set(["scrub","scrub_squeak","spray","dial_tick","bid_tick"]);class To{constructor(){S(this,"ctx",null);S(this,"masterGain",null);S(this,"sfxBuffers",new Map);S(this,"sfxRawCache",new Map);S(this,"sfxLoading",new Map);S(this,"bgmUrl",null);S(this,"bgmPlayingUrl",null);S(this,"bgmVolume",.3);S(this,"bgmRawPromise",null);S(this,"bgmRawCache",new Map);S(this,"bgmBufferCache",new Map);S(this,"bgmBuffer",null);S(this,"bgmSource",null);S(this,"bgmGain",null);S(this,"bgmFadingOut",null);S(this,"bgmFadeOutTimer",null);S(this,"bgmStartedAt",0);S(this,"bgmLoading",!1);S(this,"bgmAudioFallback",null);S(this,"userMuted",!1);S(this,"systemMuted",!1);S(this,"suspendTimer",null);S(this,"bgmDeferTimer",null);S(this,"corePreloaded",!1);S(this,"secondaryPreloaded",!1);S(this,"iosSessionUnlocked",!1);S(this,"wasInterrupted",!1);S(this,"bgmNeedsRebind",!1);S(this,"lastClockTime",-1);S(this,"lastClockWallMs",0);S(this,"resumeInFlight",null);S(this,"resumeInFlightFromGesture",!1);S(this,"needsGestureRebuild",!1);S(this,"lastRecreateAt",0);S(this,"ctxGen",0);S(this,"hasPlayedSound",!1);S(this,"audioIssuesReported",0);S(this,"lastScrubAt",0);S(this,"lastSprayAt",0)}isAudioBlocked(){return this.userMuted||this.systemMuted||typeof document<"u"&&document.hidden||A.isPaused||A.isAdOpen}get isMuted(){return this.userMuted}setMusicTrack(t,i=.3){const o=Math.max(0,Math.min(1,i));if(this.bgmUrl===t){if(Math.abs(this.bgmVolume-o)>.001){if(this.bgmVolume=o,this.bgmGain&&this.ctx&&this.ctx.state==="running")try{const a=this.ctx.currentTime;this.bgmGain.gain.cancelScheduledValues(0),this.bgmGain.gain.setValueAtTime(this.bgmGain.gain.value,a),this.bgmGain.gain.linearRampToValueAtTime(this.bgmVolume,a+.15)}catch{this.bgmGain.gain.value=this.bgmVolume}this.bgmAudioFallback&&(this.bgmAudioFallback.volume=this.bgmVolume*.6)}return}if(this.bgmUrl=t,this.bgmVolume=o,this.bgmLoading=!1,!t){this.bgmRawPromise=null,this.bgmBuffer=null,this.stopBgmNodes();return}const r=!!this.bgmAudioFallback;this.bgmAudioFallback&&(this.bgmAudioFallback.pause(),this.bgmAudioFallback.src="",this.bgmAudioFallback=null),this.bgmRawPromise=this.bgmRawCache.get(t)??null,this.bgmBuffer=this.bgmBufferCache.get(t)??null,this.ctx&&!this.isAudioBlocked()?this.bgmBuffer?this.ensureBgmPlaying(!0):this.preloadBgmBuffer(this.ctx):r&&!this.ctx&&!this.isAudioBlocked()&&this.startFallbackAudio(t)}stopFadingBgm(){if(this.bgmFadeOutTimer!==null&&(window.clearTimeout(this.bgmFadeOutTimer),this.bgmFadeOutTimer=null),this.bgmFadingOut){try{this.bgmFadingOut.src.onended=null,this.bgmFadingOut.src.stop(),this.bgmFadingOut.src.disconnect(),this.bgmFadingOut.gain.disconnect()}catch{}this.bgmFadingOut=null}}stopBgmNodes(){if(this.bgmDeferTimer!==null&&(window.clearTimeout(this.bgmDeferTimer),this.bgmDeferTimer=null),this.stopFadingBgm(),this.bgmSource){try{this.bgmSource.onended=null,this.bgmSource.stop(),this.bgmSource.disconnect()}catch{}this.bgmSource=null}if(this.bgmPlayingUrl=null,this.bgmGain){try{this.bgmGain.disconnect()}catch{}this.bgmGain=null}this.bgmAudioFallback&&(this.bgmAudioFallback.pause(),this.bgmAudioFallback.src="",this.bgmAudioFallback=null)}startFallbackAudio(t){if(this.bgmAudioFallback||typeof Audio>"u")return;const i=new Audio(t);i.loop=!0,i.preload="auto",i.volume=this.bgmVolume*.6,this.bgmAudioFallback=i,this.isAudioBlocked()||i.play().catch(()=>{})}prefetchMusicBytes(){if(!this.bgmUrl||this.bgmBuffer||this.bgmAudioFallback)return;const t=this.bgmUrl,i=this.bgmRawCache.get(t);if(i){this.bgmRawPromise=i;return}const o=fetch(t).then(r=>{if(!r.ok)throw new Error(`HTTP ${r.status}`);return r.arrayBuffer()}).catch(()=>(this.bgmRawCache.delete(t),this.bgmUrl===t&&(this.bgmRawPromise=null),null));this.bgmRawCache.set(t,o),this.bgmRawPromise=o}preloadAndTryAutoplay(t=0){if(typeof window>"u")return;this.prefetchMusicBytes(),this.bgmDeferTimer!==null&&(window.clearTimeout(this.bgmDeferTimer),this.bgmDeferTimer=null);const i=()=>{if(this.bgmDeferTimer=null,this.userMuted||this.systemMuted||document.hidden||A.isPaused||A.isAdOpen)return;const o=this.ensureContext();o&&(this.preloadBgmBuffer(o),this.preloadAllSfx())};t<=0?i():this.bgmDeferTimer=window.setTimeout(i,t)}reportAudioIssue(t,i){this.audioIssuesReported>=3||(this.audioIssuesReported+=1,A.trackEvent("audio_issue",i?{kind:t,detail:i}:{kind:t}))}resetClockWatchdog(){this.lastClockTime=this.ctx?this.ctx.currentTime:-1,this.lastClockWallMs=typeof performance<"u"?performance.now():0}isContextClockStalled(t){if(t.state!=="running"||this.isAudioBlocked()||!this.hasPlayedSound&&!this.bgmSource&&t.currentTime===0)return!1;const i=performance.now(),o=t.currentTime;return this.lastClockTime<0||this.lastClockWallMs===0?(this.lastClockTime=o,this.lastClockWallMs=i,!1):o>this.lastClockTime+.002?(this.lastClockTime=o,this.lastClockWallMs=i,!1):i-this.lastClockWallMs>=650}setMasterGainSmooth(t,i,o=.035){if(!this.masterGain||this.ctx!==t)return;const r=t.currentTime,a=this.masterGain.gain,l=Number.isFinite(a.value)?Math.max(0,Math.min(1,a.value)):i;try{a.cancelScheduledValues(0),t.state==="running"&&o>0?(a.setValueAtTime(l,r),a.linearRampToValueAtTime(i,r+o)):a.setValueAtTime(i,r)}catch{a.value=i}}pokeIosAudioUnlock(t){if(!(this.iosSessionUnlocked&&!this.wasInterrupted&&t.state==="running"))try{const i=t.createBuffer(1,1,22050),o=t.createBufferSource();o.buffer=i,o.connect(t.destination),o.start(0),this.iosSessionUnlocked=!0}catch{}}recreateContext(t=!1){const i=this.ctx;this.ctxGen+=1,this.lastRecreateAt=typeof performance<"u"?performance.now():Date.now(),this.needsGestureRebuild=!1,this.stopBgmNodes(),this.ctx=null,this.masterGain=null,this.sfxBuffers.clear(),this.sfxLoading.clear(),this.bgmBufferCache.clear(),this.bgmBuffer=null,this.bgmLoading=!1,this.iosSessionUnlocked=!1,this.wasInterrupted=!1,this.bgmNeedsRebind=!1,this.resumeInFlight=null,this.resumeInFlightFromGesture=!1,this.lastClockTime=-1,this.lastClockWallMs=0,this.corePreloaded=!1,this.secondaryPreloaded=!1,i&&i.state!=="closed"&&(i.onstatechange=null,i.close().catch(()=>{}));const o=this.ensureContext(t);return o&&(t&&this.pokeIosAudioUnlock(o),this.preloadBgmBuffer(o),this.preloadAllSfx()),o}preloadAllSfx(){const t=this.ctxGen;if(!this.corePreloaded){this.corePreloaded=!0;for(const i of Li)this.loadSfxBuffer(i)}this.secondaryPreloaded||(this.secondaryPreloaded=!0,this.preloadSecondaryBatched(t))}async preloadSecondaryBatched(t){for(let o=0;o<oi.length;o+=4){if(this.ctxGen!==t||!this.ctx||this.ctx.state==="closed"){this.ctxGen===t&&(this.secondaryPreloaded=!1);return}const r=oi.slice(o,o+4);await Promise.all(r.map(a=>this.loadSfxBuffer(a)))}}preloadBgmBuffer(t){if(!this.bgmUrl||this.bgmBuffer||this.bgmLoading||this.bgmAudioFallback)return;this.bgmLoading=!0;const i=this.bgmUrl;this.prefetchMusicBytes();const o=this.bgmRawPromise;if(!o){this.bgmLoading=!1;return}o.then(r=>{if(this.ctx!==t)return null;if(!r)throw new Error("BGM fetch failed");return t.decodeAudioData(r.slice(0))}).then(r=>{!r||this.ctx!==t||(this.bgmBufferCache.set(i,r),this.bgmUrl===i&&(this.bgmLoading=!1,this.bgmBuffer=r,t.state==="running"&&!this.isAudioBlocked()&&this.ensureBgmPlaying(this.bgmPlayingUrl!==i)))}).catch(()=>{this.ctx===t&&this.bgmUrl===i&&(this.bgmLoading=!1,t.state==="running"&&!this.isAudioBlocked()&&!this.bgmSource&&this.startFallbackAudio(i))})}ensureBgmPlaying(t=!1){if(!this.bgmUrl||this.userMuted||this.systemMuted||!this.ctx||!this.masterGain||(!this.bgmBuffer&&!this.bgmAudioFallback&&this.preloadBgmBuffer(this.ctx),this.ctx.state!=="running"))return;if(this.bgmAudioFallback){this.bgmAudioFallback.paused&&this.bgmAudioFallback.play().catch(()=>{});return}const i=!!(this.bgmSource&&this.bgmPlayingUrl!==this.bgmUrl);if(i&&!this.bgmBuffer)return;let o=.12;if(this.bgmSource&&(t||i))if(i&&this.bgmGain){this.stopFadingBgm();const r=this.bgmSource,a=this.bgmGain,l=this.ctx.currentTime;try{a.gain.cancelScheduledValues(0),a.gain.setValueAtTime(Math.max(1e-4,a.gain.value),l),a.gain.linearRampToValueAtTime(1e-4,l+.45)}catch{}this.bgmFadingOut={src:r,gain:a},this.bgmFadeOutTimer=window.setTimeout(()=>this.stopFadingBgm(),500),this.bgmSource=null,this.bgmGain=null,this.bgmPlayingUrl=null,o=.45}else{try{this.bgmSource.onended=null,this.bgmSource.stop(),this.bgmSource.disconnect()}catch{}if(this.bgmSource=null,this.bgmPlayingUrl=null,this.bgmGain){try{this.bgmGain.disconnect()}catch{}this.bgmGain=null}}if(this.bgmSource){if(this.bgmGain&&this.ctx.currentTime-this.bgmStartedAt>.6&&this.bgmGain.gain.value<this.bgmVolume*.5)try{this.bgmGain.gain.cancelScheduledValues(0),this.bgmGain.gain.setValueAtTime(this.bgmVolume,this.ctx.currentTime)}catch{this.bgmGain.gain.value=this.bgmVolume}return}if(this.bgmBuffer){const r=this.ctx,a=r.createBufferSource();a.buffer=this.bgmBuffer,a.loop=!0;const l=this.bgmBuffer.duration>.25;l&&(a.loopStart=.03,a.loopEnd=this.bgmBuffer.duration-.03);const n=r.createGain(),d=r.currentTime;n.gain.setValueAtTime(1e-4,d),n.gain.linearRampToValueAtTime(this.bgmVolume,d+o),a.connect(n),n.connect(this.masterGain),a.onended=()=>{this.bgmSource===a&&(this.bgmSource=null,this.bgmPlayingUrl=null,this.bgmGain===n&&(this.bgmGain=null));try{a.disconnect(),n.disconnect()}catch{}},a.start(d,l?.03:0),this.bgmSource=a,this.bgmGain=n,this.bgmPlayingUrl=this.bgmUrl,this.bgmStartedAt=d,this.bgmNeedsRebind=!1}}restoreGainAndResume(t=!1){if(!this.ctx||!this.masterGain||this.userMuted||this.systemMuted)return Promise.resolve(!1);const i=this.ctx;i.state==="interrupted"&&(this.wasInterrupted=!0,this.bgmNeedsRebind=!0);const o=(a=!1)=>{if(this.userMuted||this.systemMuted||!this.ctx||!this.masterGain||this.ctx!==i)return;this.setMasterGainSmooth(i,.72,.03);const l=a||this.wasInterrupted||this.bgmNeedsRebind;i.state==="running"&&(this.resetClockWatchdog(),this.wasInterrupted=!1,this.bgmNeedsRebind=!1,this.ensureBgmPlaying(l))};if(o(!1),i.state==="running")return t&&this.pokeIosAudioUnlock(i),Promise.resolve(!0);if(t&&this.pokeIosAudioUnlock(i),this.resumeInFlight)return t&&!this.resumeInFlightFromGesture&&(this.resumeInFlightFromGesture=!0,i.resume().then(()=>{o(!0)}).catch(()=>{})),this.resumeInFlight;this.resumeInFlightFromGesture=t;const r=new Promise(a=>{let l=!1;const n=h=>{l||(l=!0,window.clearTimeout(d),this.resumeInFlight===r&&(this.resumeInFlight=null,this.resumeInFlightFromGesture=!1),a(h))},d=window.setTimeout(()=>{const h=this.ctx===i&&i.state==="running";!h&&this.resumeInFlightFromGesture&&this.ctx===i&&!this.isAudioBlocked()&&(this.needsGestureRebuild=!0,this.reportAudioIssue("ctx_resume_stuck",String(i.state))),n(h)},450);i.resume().then(()=>{o(this.wasInterrupted||this.bgmNeedsRebind);const h=this.ctx===i&&i.state==="running";h&&(this.needsGestureRebuild=!1),n(h)}).catch(()=>{this.resumeInFlightFromGesture&&this.ctx===i&&!this.isAudioBlocked()&&(this.needsGestureRebuild=!0,this.reportAudioIssue("ctx_resume_err",String(i.state))),n(!1)})});return this.resumeInFlight=r,r}resumeFromGesture(){if(this.userMuted||this.systemMuted)return;if(!this.ctx||this.ctx.state==="closed"){const i=this.ensureContext(!0);i&&(this.pokeIosAudioUnlock(i),this.preloadAllSfx());return}const t=typeof performance<"u"?performance.now():Date.now();if(this.needsGestureRebuild&&this.ctx.state!=="running"&&t-this.lastRecreateAt>=2e3){this.recreateContext(!0);return}if(this.preloadAllSfx(),this.ctx.state!=="running"){this.restoreGainAndResume(!0);return}if(this.isContextClockStalled(this.ctx)&&t-this.lastRecreateAt>=5e3){this.reportAudioIssue("ctx_clock_stalled",this.ctx.currentTime.toFixed(2)),this.recreateContext(!0);return}if(this.pokeIosAudioUnlock(this.ctx),this.masterGain&&this.masterGain.gain.value<.68&&this.setMasterGainSmooth(this.ctx,.72,.025),this.bgmAudioFallback&&this.bgmAudioFallback.paused)this.bgmAudioFallback.play().catch(()=>{});else if(this.bgmUrl&&(this.wasInterrupted||this.bgmNeedsRebind||!this.bgmSource&&!this.bgmLoading)){const i=this.wasInterrupted||this.bgmNeedsRebind;this.wasInterrupted=!1,this.bgmNeedsRebind=!1,this.ensureBgmPlaying(i)}}ensureContext(t=!1){if(this.userMuted||this.systemMuted||typeof window>"u")return null;if(this.ctx&&this.ctx.state==="closed"&&(this.stopBgmNodes(),this.ctx=null,this.masterGain=null,this.sfxBuffers.clear(),this.sfxLoading.clear()),!this.ctx){const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;const o=new i;this.ctx=o,this.masterGain=o.createGain(),this.masterGain.gain.value=.72,this.masterGain.connect(o.destination),this.resetClockWatchdog(),o.onstatechange=()=>{if(this.ctx!==o)return;const r=o.state;if(r==="interrupted"&&(this.wasInterrupted=!0,this.iosSessionUnlocked=!1,this.bgmNeedsRebind=!0),!this.isAudioBlocked())if(r==="running"){this.needsGestureRebuild=!1,this.resetClockWatchdog();const a=this.wasInterrupted||this.bgmNeedsRebind;this.wasInterrupted=!1,this.bgmNeedsRebind=!1,this.setMasterGainSmooth(o,.72,.03),this.ensureBgmPlaying(a)}else r!=="closed"&&this.restoreGainAndResume(!1)}}return this.ctx.state!=="running"?this.restoreGainAndResume(t):this.ensureBgmPlaying(),this.ctx}syncGain(t=!1){const i=this.userMuted||this.systemMuted;this.bgmAudioFallback&&(i?this.bgmAudioFallback.pause():this.bgmAudioFallback.play().catch(()=>{})),!(!this.ctx||!this.masterGain)&&(this.suspendTimer!==null&&(window.clearTimeout(this.suspendTimer),this.suspendTimer=null),i?(this.setMasterGainSmooth(this.ctx,0,.045),this.lastClockTime=-1,this.lastClockWallMs=0,this.ctx.state==="running"&&(this.suspendTimer=window.setTimeout(()=>{this.suspendTimer=null,(this.userMuted||this.systemMuted)&&this.ctx?.state==="running"&&this.ctx.suspend().catch(()=>{})},70))):(this.resetClockWatchdog(),this.restoreGainAndResume(t)))}setUserMuted(t){this.userMuted=t,this.syncGain(!1)}toggleMute(){return this.userMuted=!this.userMuted,this.userMuted?this.syncGain(!1):(!this.ctx||this.ctx.state==="closed"?this.resumeFromGesture():this.syncGain(!0),this.playClick()),this.userMuted}setSystemMuted(t){this.systemMuted=t,this.syncGain(!1)}loadSfxBuffer(t){const i=this.sfxBuffers.get(t);if(i)return Promise.resolve(i);const o=this.sfxLoading.get(t);if(o)return o;const r=this.ctx;if(!r)return Promise.resolve(null);let a=null;return a=(async()=>{try{let l=this.sfxRawCache.get(t);if(!l){const d=await fetch(Di[t]);if(!d.ok)return null;l=await d.arrayBuffer(),this.sfxRawCache.set(t,l)}const n=await r.decodeAudioData(l.slice(0));return this.ctx!==r?null:(this.sfxBuffers.set(t,n),n)}catch{return this.ctx===r&&r.state!=="closed"&&this.reportAudioIssue("sfx_load_fail",t),null}finally{this.sfxLoading.get(t)===a&&this.sfxLoading.delete(t)}})(),this.sfxLoading.set(t,a),a}playBuffer(t,i=.65,o=1,r=0){const a=this.ctx,l=this.masterGain;if(!(!a||!l||this.userMuted||this.systemMuted)){l.gain.value<.68&&this.setMasterGainSmooth(a,.72,.02);try{const n=a.createBufferSource();n.buffer=t,n.playbackRate.value=Math.max(.5,Math.min(2,o));const d=a.createGain(),h=a.currentTime+Math.max(0,r);d.gain.setValueAtTime(Math.max(.01,Math.min(1.5,i)),h),n.connect(d),d.connect(l),n.onended=()=>{try{n.disconnect(),d.disconnect()}catch{}},n.start(h),this.hasPlayedSound=!0}catch{this.reportAudioIssue("sfx_start_err")}}}playSample(t,i=.65,o=1,r=0){if(!this.ensureContext(!1)||!this.masterGain)return;const l=performance.now(),n=Co.has(t)?220:650,d=c=>{if(!(this.userMuted||this.systemMuted||!this.ctx)){if(this.ctx.state==="running"){this.playBuffer(c,i,o,r);return}this.restoreGainAndResume(!1).then(f=>{if(!f||performance.now()-l>n)return;const y=this.sfxBuffers.get(t)||c;this.playBuffer(y,i,o,r)})}},h=this.sfxBuffers.get(t);if(h){d(h);return}this.loadSfxBuffer(t).then(c=>{c&&performance.now()-l<n&&d(c)})}playClick(){this.playSample("click",.55,.98+Math.random()*.06)}playSkip(){this.playSample("skip",.55,1)}playError(){A.haptic("error"),this.playSample("error",.55,1)}playRattle(t){switch(A.haptic("light"),t){case"glass":this.playSample("rattle_glass",.68,1.05,0),this.playSample("rattle_glass",.45,1.24,.085);break;case"metal":this.playSample("rattle_metal",.72,.94,0),this.playSample("rattle_metal",.48,1.08,.1);break;case"ticking":this.playSample("rattle_tick",.58,1,0),this.playSample("rattle_tick",.52,.88,.11),this.playSample("rattle_tick",.58,1,.22);break;case"rustle":this.playSample("rattle_rustle",.72,.96+Math.random()*.1,0);break;case"mystery":this.playSample("rattle_mystery",.62,.92,0),this.playSample("rattle_mystery",.4,1.18,.09);break}}playXray(){this.playSample("xray",.58,1)}playTapeRip(t=.5){const i=.92+Math.max(0,Math.min(1,t))*.34;this.playSample("tape_rip",.65,i)}playBuckleSnap(t=1){this.playSample("buckle_snap",.72,t)}playLatchPop(t=1){this.playSample("latch_pop",.74,t)}playDialTick(t=0){const i=.9+Math.max(0,Math.min(1,t))*.35;this.playSample("dial_tick",.52,i)}playVaultUnlock(){A.haptic("success"),this.playSample("vault_unlock",.72,1)}playBoxOpen(){A.haptic("medium"),this.playSample("box_open",.72,1)}playScrub(t=0){const i=performance.now();if(i-this.lastScrubAt<65)return;this.lastScrubAt=i;const o=Math.max(0,Math.min(1,t)),r=o>.55&&Math.random()<.48,a=.88+o*.44+(Math.random()-.5)*.08;this.playSample(r?"scrub_squeak":"scrub",.52-o*.08,a)}playSpray(){const t=performance.now();t-this.lastSprayAt<95||(this.lastSprayAt=t,this.playSample("spray",.56,.96+Math.random()*.08))}playCrustPop(){this.playSample("crust_pop",.62,1)}playCleanMilestone(){this.playSample("milestone",.62,1)}playMysteryReveal(){this.playSample("reveal",.65,1)}playPerfectShine(){this.playSample("shine",.68,1)}playStampReveal(){A.haptic("success"),this.playSample("stamp_reveal",.72,1)}playRarityFanfare(t){if(t==="common"){this.playSample("fanfare_common",.58,1);return}if(t==="rare"){this.playSample("fanfare_rare",.64,1);return}if(t==="epic"){this.playSample("fanfare_epic",.68,1);return}if(t==="legendary"){this.playSample("fanfare_legendary",.72,1);return}this.playSample("fanfare_mythic",.74,1)}playCoins(){A.haptic("success"),this.playSample("coins",.68,1)}playUpgrade(){this.playSample("upgrade",.64,1)}playBidTick(){this.playSample("bid_tick",.56,1)}playGavel(){this.playSample("gavel",.72,1,0),this.playSample("coins",.66,1,.14)}}const K=new To,Ya=[{id:"london",icon:"bigben",name:{ru:"Лондон",en:"London",tr:"Londra",es:"Londres",de:"London",fr:"Londres",pt:"Londres",ko:"런던"}},{id:"tokyo",icon:"torii",name:{ru:"Токио",en:"Tokyo",tr:"Tokyo",es:"Tokio",de:"Tokio",fr:"Tokyo",pt:"Tóquio",ko:"도쿄"}}],Ye=[{id:"garage",cityId:"london",order:0,unlockCost:0,valueMultiplier:1,costMultiplier:1,parcelWeights:{cardboard:38,fragile:32,suitcase:20,customs:10,safe:0,lacquer:0,gacha_box:0,furoshiki:0,shogun_vault:0},rarityBonus:0,themeBg:"linear-gradient(170deg, #FFF5DF 0%, #FFDCA0 58%, #EEB562 100%)",themeAccent:"#FF8C1A",name:{ru:"Гараж",en:"Garage",tr:"Garaj",es:"Garaje",de:"Garage",fr:"Garage",pt:"Garagem",ko:"차고"},shortName:{ru:"Гараж",en:"Garage",tr:"Garaj",es:"Garaje",de:"Garage",fr:"Garage",pt:"Garagem",ko:"차고"},subtitle:{ru:"Твоя первая точка приёма",en:"Your first parcel table",tr:"İlk paket masan",es:"Tu primera mesa de envíos",de:"Dein erster Packtisch",fr:"Ta première table de tri",pt:"Sua primeira bancada",ko:"나만의 첫 택배 작업대"}},{id:"pickup",cityId:"london",order:1,unlockCost:800,valueMultiplier:1.45,costMultiplier:1.65,parcelWeights:{cardboard:18,fragile:30,suitcase:28,customs:17,safe:7,lacquer:0,gacha_box:0,furoshiki:0,shogun_vault:0},rarityBonus:.1,themeBg:"linear-gradient(170deg, #E8F6FF 0%, #C0E4FA 58%, #8DCBF0 100%)",themeAccent:"#0284C7",name:{ru:"Пункт выдачи",en:"District Pickup",tr:"Mahalle Şubesi",es:"Punto de Barrio",de:"Paketfiliale",fr:"Point Relais",pt:"Ponto de Retirada",ko:"동네 택배 보관소"},shortName:{ru:"Пункт",en:"Pickup",tr:"Şube",es:"Barrio",de:"Filiale",fr:"Relais",pt:"Ponto",ko:"보관소"},subtitle:{ru:"Поток невостребованных посылок",en:"Steady unclaimed deliveries",tr:"Sahipsiz kargo akışı",es:"Flujo de paquetes sin reclamar",de:"Strom herrenloser Pakete",fr:"Flux de colis non réclamés",pt:"Fluxo de pacotes sem dono",ko:"주인 없는 택배가 끊임없이 도착"}},{id:"customs",cityId:"london",order:2,unlockCost:15e3,valueMultiplier:2.15,costMultiplier:2.8,parcelWeights:{cardboard:12,fragile:22,suitcase:28,customs:26,safe:12,lacquer:0,gacha_box:0,furoshiki:0,shogun_vault:0},rarityBonus:.18,themeBg:"linear-gradient(170deg, #E5EBF5 0%, #C2D0E6 58%, #98AFD1 100%)",themeAccent:"#5A97E8",name:{ru:"Таможенный склад",en:"Customs Depot",tr:"Gümrük Deposu",es:"Aduana Central",de:"Zolllager",fr:"Entrepôt Douane",pt:"Galpão da Alfândega",ko:"세관 물류 창고"},shortName:{ru:"Таможня",en:"Customs",tr:"Gümrük",es:"Aduana",de:"Zoll",fr:"Douane",pt:"Alfândega",ko:"세관"},subtitle:{ru:"Конфискат со всех континентов",en:"Seized cargo from worldwide ports",tr:"Dünya limanlarından el konulan kargolar",es:"Carga confiscada internacional",de:"Zollgut aus aller Welt",fr:"Saisies des ports du monde",pt:"Cargas apreendidas do mundo",ko:"전 세계 항구에서 압수된 화물"}},{id:"auction_house",cityId:"london",order:3,unlockCost:85e3,valueMultiplier:3.25,costMultiplier:4.6,parcelWeights:{cardboard:4,fragile:12,suitcase:25,customs:33,safe:26,lacquer:0,gacha_box:0,furoshiki:0,shogun_vault:0},rarityBonus:.3,themeBg:"linear-gradient(170deg, #FCEAF0 0%, #F1C4D5 58%, #DC9AB6 100%)",themeAccent:"#C81E68",name:{ru:"Аукционный дом",en:"Auction House",tr:"Müzayede Evi",es:"Casa de Subastas",de:"Auktionshaus",fr:"Salle des Ventes",pt:"Casa de Leilões",ko:"경매 하우스"},shortName:{ru:"Аукцион",en:"Auction",tr:"Müzayede",es:"Subasta",de:"Auktion",fr:"Enchères",pt:"Leilão",ko:"경매장"},subtitle:{ru:"Элитные лоты и богатые клиенты",en:"Elite crates & wealthy buyers",tr:"Seçkin sandıklar ve zengin alıcılar",es:"Lotes de lujo y clientes VIP",de:"Edle Lose & reiche Käufer",fr:"Lots d'élite et clients fortunés",pt:"Lotes de luxo e clientes VIP",ko:"고급 화물과 부유한 VIP 고객"}},{id:"secret_vault",cityId:"london",order:4,unlockCost:45e4,valueMultiplier:5,costMultiplier:14,parcelWeights:{cardboard:0,fragile:8,suitcase:18,customs:34,safe:40,lacquer:0,gacha_box:0,furoshiki:0,shogun_vault:0},rarityBonus:.45,themeBg:"linear-gradient(170deg, #E2F5EC 0%, #B0E2CC 58%, #77C5A5 100%)",themeAccent:"#059669",name:{ru:"Секретное хранилище",en:"Secret Vault",tr:"Gizli Kasa",es:"Bóveda Secreta",de:"Geheimtresor",fr:"Coffre Secret",pt:"Cofre Secreto",ko:"비밀 금고"},shortName:{ru:"Хранилище",en:"Vault",tr:"Kasa",es:"Bóveda",de:"Tresor",fr:"Coffre",pt:"Cofre",ko:"금고"},subtitle:{ru:"Мифические сейфы и артефакты",en:"Mythic safes & lost relics",tr:"Mitik kasalar ve kadim eserler",es:"Cajas míticas y reliquias",de:"Mythische Tresore & Relikte",fr:"Coffres mythiques et reliques",pt:"Cofres míticos e relíquias",ko:"신화 등급 금고와 잃어버린 유물"}},{id:"akihabara",cityId:"tokyo",order:5,unlockCost:15e5,valueMultiplier:7.5,costMultiplier:48,parcelWeights:{cardboard:18,fragile:0,suitcase:0,customs:0,safe:0,gacha_box:25,furoshiki:25,lacquer:22,shogun_vault:10},rarityBonus:.55,themeBg:"linear-gradient(170deg, #FFF2F6 0%, #F7D4E0 58%, #E5B0C4 100%)",themeAccent:"#D44872",name:{ru:"Лавка Акихабары",en:"Akihabara Alley",tr:"Akihabara Dükkanı",es:"Tienda Akihabara",de:"Akihabara-Laden",fr:"Boutique Akihabara",pt:"Loja de Akihabara",ko:"아키하바라 상점"},shortName:{ru:"Акихабара",en:"Akihabara",tr:"Akihabara",es:"Akihabara",de:"Akihabara",fr:"Akihabara",pt:"Akihabara",ko:"아키하바라"},subtitle:{ru:"Ретро, манга и токийские находки",en:"Retro gear, manga & Tokyo finds",tr:"Retro cihazlar, manga ve Tokyo klasikleri",es:"Consolas retro, manga y joyas de Tokio",de:"Retro-Technik, Manga & Tokio-Funde",fr:"Rétro, manga et trésors de Tokyo",pt:"Retrô, mangá e achados de Tóquio",ko:"레트로 게임기, 만화, 도쿄 한정 보물"}},{id:"shibuya",cityId:"tokyo",order:6,unlockCost:45e5,valueMultiplier:12,costMultiplier:92,parcelWeights:{cardboard:0,fragile:12,suitcase:0,customs:0,safe:0,gacha_box:20,furoshiki:26,lacquer:26,shogun_vault:16},rarityBonus:.65,themeBg:"linear-gradient(170deg, #ECF1FC 0%, #CDD9F4 58%, #A8BAE6 100%)",themeAccent:"#5B62C4",name:{ru:"Почтомат Сибуи",en:"Shibuya Lockers",tr:"Shibuya Dolapları",es:"Taquillas Shibuya",de:"Shibuya-Station",fr:"Casiers Shibuya",pt:"Armários Shibuya",ko:"시부야 스마트 락커"},shortName:{ru:"Сибуя",en:"Shibuya",tr:"Shibuya",es:"Shibuya",de:"Shibuya",fr:"Shibuya",pt:"Shibuya",ko:"시부야"},subtitle:{ru:"Неоновые ячейки мегаполиса",en:"Neon smart lockers & street drops",tr:"Neon dolaplar ve şehir kolileri",es:"Taquillas de neón y envíos de moda",de:"Neon-Fächer voller Großstadt-Pakete",fr:"Casiers néon et colis tendance",pt:"Armários neon e entregas raras",ko:"네온 스마트 락커의 희귀 화물"}},{id:"yokohama",cityId:"tokyo",order:7,unlockCost:14e6,valueMultiplier:19.5,costMultiplier:160,parcelWeights:{cardboard:0,fragile:8,suitcase:0,customs:0,safe:0,gacha_box:12,furoshiki:22,lacquer:32,shogun_vault:26},rarityBonus:.78,themeBg:"linear-gradient(170deg, #E3F7F5 0%, #B2E7E1 58%, #77CCC3 100%)",themeAccent:"#0D9488",name:{ru:"Порт Йокогамы",en:"Yokohama Port",tr:"Yokohama Limanı",es:"Puerto Yokohama",de:"Hafen Yokohama",fr:"Port de Yokohama",pt:"Porto Yokohama",ko:"요코하마 항구"},shortName:{ru:"Йокогама",en:"Yokohama",tr:"Yokohama",es:"Yokohama",de:"Yokohama",fr:"Yokohama",pt:"Yokohama",ko:"요코하마"},subtitle:{ru:"Контейнеры залива и редкий импорт",en:"Bay cargo containers & rare imports",tr:"Körfez konteynerleri ve nadir ithalat",es:"Contenedores y carga internacional",de:"Container aus der Bucht von Tokio",fr:"Conteneurs de la baie et imports",pt:"Contêineres da baía e importados",ko:"도쿄만 컨테이너와 희귀 수입품"}},{id:"ginza",cityId:"tokyo",order:8,unlockCost:42e6,valueMultiplier:32,costMultiplier:275,parcelWeights:{cardboard:0,fragile:0,suitcase:0,customs:0,safe:0,gacha_box:10,furoshiki:18,lacquer:38,shogun_vault:34},rarityBonus:.92,themeBg:"linear-gradient(170deg, #FFF3DF 0%, #F7D4A0 58%, #E4A85F 100%)",themeAccent:"#C2410C",name:{ru:"Галерея Гинзы",en:"Ginza Gallery",tr:"Ginza Galerisi",es:"Galería Ginza",de:"Ginza-Galerie",fr:"Galerie Ginza",pt:"Galeria Ginza",ko:"긴자 갤러리"},shortName:{ru:"Гинза",en:"Ginza",tr:"Ginza",es:"Ginza",de:"Ginza",fr:"Ginza",pt:"Ginza",ko:"긴자"},subtitle:{ru:"Антиквариат, шёлк и редкие торги",en:"Antique silk, armor & private bids",tr:"Antika ipek, zırh ve özel teklifler",es:"Seda, arte antiguo y ventas privadas",de:"Antiquitäten, Seide & Privat-Lose",fr:"Antiquités, soie et ventes privées",pt:"Seda, antiguidades e vendas VIP",ko:"명품 골동품과 비단 프라이빗 갤러리"}},{id:"imperial_archive",cityId:"tokyo",order:9,unlockCost:12e7,valueMultiplier:54,costMultiplier:470,parcelWeights:{cardboard:0,fragile:0,suitcase:0,customs:0,safe:0,gacha_box:6,furoshiki:12,lacquer:40,shogun_vault:42},rarityBonus:1.1,themeBg:"linear-gradient(170deg, #FDEAF0 0%, #E9BED0 58%, #C889A5 100%)",themeAccent:"#BE123C",name:{ru:"Архив императора",en:"Imperial Archive",tr:"İmparatorluk Arşivi",es:"Archivo Imperial",de:"Kaiserliches Archiv",fr:"Archives Impériales",pt:"Arquivo Imperial",ko:"황실 아카이브"},shortName:{ru:"Архив",en:"Archive",tr:"Arşiv",es:"Archivo",de:"Archiv",fr:"Archives",pt:"Arquivo",ko:"아카이브"},subtitle:{ru:"Реликвии и сейфы Сёгуната",en:"Shogunate relics & royal vaults",tr:"Şogunluk eserleri ve kraliyet kasaları",es:"Reliquias y bóvedas del Shogunato",de:"Schogunat-Relikte & geheime Tresore",fr:"Reliques et coffres du Shogunat",pt:"Relíquias e cofres do Xogunato",ko:"쇼군 시대의 유물과 비밀 금고"}}];function ae(e){return Ye.find(t=>t.id===e)||Ye[0]}function Mo(e){const t=ae(e);return t.order<=0?null:Ye.find(i=>i.order===t.order-1)||null}function vo(e){return Ye.filter(t=>t.cityId===e)}function bt(e){return ae(e).cityId}const Ut=[{id:"gadgets",icon:"gadget",color:"#24A0F2",setBonusPct:18,name:{ru:"Техника",en:"Gadgets",tr:"Cihazlar",es:"Tecnología",de:"Technik",fr:"High-Tech",pt:"Tecnologia",ko:"전자기기"}},{id:"retro",icon:"retro",color:"#F08A4B",setBonusPct:18,name:{ru:"Ретро",en:"Retro",tr:"Retro",es:"Retro",de:"Retro",fr:"Rétro",pt:"Retrô",ko:"레트로"}},{id:"antiques",icon:"antique",color:"#F5A63B",setBonusPct:22,name:{ru:"Антиквариат",en:"Antiques",tr:"Antikalar",es:"Antigüedades",de:"Antiquitäten",fr:"Antiquités",pt:"Antiguidades",ko:"골동품"}},{id:"luxury",icon:"luxury",color:"#9E6AF2",setBonusPct:22,name:{ru:"Люкс и стиль",en:"Luxury & Style",tr:"Lüks ve Stil",es:"Lujo y Estilo",de:"Luxus & Stil",fr:"Luxe & Style",pt:"Luxo e Estilo",ko:"명품 & 스타일"}},{id:"art",icon:"art",color:"#D65860",setBonusPct:25,name:{ru:"Искусство",en:"Fine Art",tr:"Sanat",es:"Arte",de:"Kunst",fr:"Beaux-Arts",pt:"Arte",ko:"예술품"}},{id:"secret",icon:"secret",color:"#16BA52",setBonusPct:30,name:{ru:"Артефакты",en:"Artifacts",tr:"Eserler",es:"Artefactos",de:"Artefakte",fr:"Artefacts",pt:"Artefatos",ko:"유물"}},{id:"tokyo",icon:"kabuto",color:"#C81E3A",setBonusPct:35,cityId:"tokyo",name:{ru:"Эдо",en:"Edo",tr:"Edo",es:"Edo",de:"Edo",fr:"Edo",pt:"Edo",ko:"에도"}},{id:"tokyo_pop",icon:"gacha",color:"#EC4899",setBonusPct:35,cityId:"tokyo",name:{ru:"Акихабара",en:"Akihabara",tr:"Akihabara",es:"Akihabara",de:"Akihabara",fr:"Akihabara",pt:"Akihabara",ko:"아키하바라"}}],It={common:{color:"#717B8A",glow:"rgba(113, 123, 138, 0.35)",multiplier:1,name:{ru:"Обычный",en:"Common",tr:"Sıradan",es:"Común",de:"Gewöhnlich",fr:"Commun",pt:"Comum",ko:"일반"}},rare:{color:"#1D8CF8",glow:"rgba(29, 140, 248, 0.50)",multiplier:1.75,name:{ru:"Редкий",en:"Rare",tr:"Nadir",es:"Raro",de:"Selten",fr:"Rare",pt:"Raro",ko:"희귀"}},epic:{color:"#9344F5",glow:"rgba(147, 68, 245, 0.58)",multiplier:3.1,name:{ru:"Эпический",en:"Epic",tr:"Epik",es:"Épico",de:"Episch",fr:"Épique",pt:"Épico",ko:"에픽"}},legendary:{color:"#FFAE14",glow:"rgba(255, 174, 20, 0.68)",darkText:!0,multiplier:6.2,name:{ru:"Легендарный",en:"Legendary",tr:"Efsanevi",es:"Legendario",de:"Legendär",fr:"Légendaire",pt:"Lendário",ko:"전설"}},mythic:{color:"#F42A58",glow:"rgba(244, 42, 88, 0.72)",multiplier:12.5,name:{ru:"Мифический",en:"Mythic",tr:"Mitik",es:"Mítico",de:"Mythisch",fr:"Mythique",pt:"Mítico",ko:"신화"}}},Se=["common","rare","epic","legendary","mythic"];function Po(e){const t=Se.indexOf(e);return Se[Math.min(Se.length-1,t+1)]}const ge=[{id:"g_powerbank",collection:"gadgets",rarity:"common",baseValue:48,weightKg:.4,rattle:"metal",accent:"#38BDF8",accent2:"#0284C7",name:{ru:"Солнечный аккумулятор",en:"Solar Powerbank",tr:"Güneş Enerjili Batarya",es:"Batería Solar",de:"Solar-Akku",fr:"Batterie solaire",pt:"Carregador Solar",ko:"태양광 보조배터리"}},{id:"g_earbuds",collection:"gadgets",rarity:"common",baseValue:55,weightKg:.2,rattle:"rustle",accent:"#60A5FA",accent2:"#1E40AF",name:{ru:"Капсульные наушники",en:"Capsule Earbuds",tr:"Kapsül Kulaklık",es:"Auriculares Cápsula",de:"Kapsel-Kopfhörer",fr:"Écouteurs capsule",pt:"Fones Cápsula",ko:"캡슐 무선 이어폰"}},{id:"g_lamp",collection:"gadgets",rarity:"common",baseValue:62,weightKg:.7,rattle:"glass",accent:"#FACC15",accent2:"#0EA5E9",name:{ru:"Неоновая умная лампа",en:"Neon Smart Lamp",tr:"Neon Akıllı Lamba",es:"Lámpara Neón Inteligente",de:"Intelligente Neonlampe",fr:"Lampe néon connectée",pt:"Luminária Neon Smart",ko:"네온 스마트 램프"}},{id:"g_actioncam",collection:"gadgets",rarity:"rare",baseValue:115,weightKg:.5,rattle:"glass",accent:"#22D3EE",accent2:"#0F172A",name:{ru:"Спортивная камера 4К",en:"4K Action Camera",tr:"4K Aksiyon Kamerası",es:"Cámara de Acción 4K",de:"4K-Sportkamera",fr:"Caméra d'action 4K",pt:"Câmera de Ação 4K",ko:"4K 액션캠"}},{id:"g_minidrone",collection:"gadgets",rarity:"rare",baseValue:140,weightKg:.9,rattle:"metal",accent:"#38BDF8",accent2:"#334155",name:{ru:"Складной мини-дрон",en:"Foldable Mini Drone",tr:"Katlanır Mini Dron",es:"Mini Dron Plegable",de:"Faltbare Mini-Drohne",fr:"Mini-drone pliable",pt:"Mini Drone Dobrável",ko:"접이식 미니 드론"}},{id:"g_smartring",collection:"gadgets",rarity:"rare",baseValue:155,weightKg:.1,rattle:"mystery",accent:"#67E8F9",accent2:"#1E293B",name:{ru:"Умное титановое кольцо",en:"Titanium Smart Ring",tr:"Titanyum Akıllı Yüzük",es:"Anillo Inteligente de Titanio",de:"Intelligenter Titanring",fr:"Bague connectée titane",pt:"Anel Smart de Titânio",ko:"티타늄 스마트 링"}},{id:"g_holoprojector",collection:"gadgets",rarity:"epic",baseValue:295,weightKg:1.3,rattle:"mystery",accent:"#818CF8",accent2:"#06B6D4",name:{ru:"Карманный голопроектор",en:"Pocket Holoprojector",tr:"Cep Holoprojektörü",es:"Holoproyector de Bolsillo",de:"Taschen-Holoprojektor",fr:"Holoprojecteur de poche",pt:"Holoprojetor de Bolso",ko:"포켓 홀로 프로젝터"}},{id:"g_cyberdeck",collection:"gadgets",rarity:"epic",baseValue:340,weightKg:1.8,rattle:"metal",accent:"#34D399",accent2:"#1E293B",name:{ru:"Механическая киберконсоль",en:"Mechanical Cyberdeck",tr:"Mekanik Siberkonsol",es:"Ciberconsola Mecánica",de:"Mechanische Cyberkonsole",fr:"Cyberconsole mécanique",pt:"Cyberconsole Mecânico",ko:"기계식 사이버덱"}},{id:"g_vrvisor",collection:"gadgets",rarity:"legendary",baseValue:640,weightKg:1.1,rattle:"glass",accent:"#F59E0B",accent2:"#0EA5E9",name:{ru:"Нейровизор «Горизонт»",en:"Horizon Neuro-Visor",tr:"Ufuk Nöro-Vizörü",es:"Neurovisor Horizonte",de:"Neurovisier „Horizont“",fr:"Neuro-visière Horizon",pt:"Neurovisor Horizonte",ko:"호라이즌 뉴로 바이저"}},{id:"g_quantumwatch",collection:"gadgets",rarity:"legendary",baseValue:740,weightKg:.4,rattle:"ticking",accent:"#38BDF8",accent2:"#F59E0B",name:{ru:"Квантовый хронограф",en:"Quantum Chronograph",tr:"Kuantum Kronograf",es:"Cronógrafo Cuántico",de:"Quanten-Chronograph",fr:"Chronographe quantique",pt:"Cronógrafo Quântico",ko:"양자 크로노그래프"}},{id:"g_ai_core",collection:"gadgets",rarity:"mythic",baseValue:1550,weightKg:2.2,rattle:"mystery",accent:"#22D3EE",accent2:"#F43F5E",name:{ru:"Прототип ИИ-ядра «Аврора»",en:"Aurora AI Core Prototype",tr:"Aurora YZ Çekirdeği",es:"Núcleo IA Aurora",de:"KI-Kern-Prototyp „Aurora“",fr:"Noyau IA Aurora",pt:"Núcleo de IA Aurora",ko:"오로라 AI 코어 시제품"}},{id:"r_cassette",collection:"retro",rarity:"common",baseValue:45,weightKg:.2,rattle:"rustle",accent:"#FB7185",accent2:"#1E293B",name:{ru:"Хромовая аудиокассета",en:"Chrome Audio Cassette",tr:"Krom Kaset",es:"Casete de Cromo",de:"Chrom-Kassette",fr:"Cassette audio chrome",pt:"Fita Cassete Cromo",ko:"크롬 카세트테이프"}},{id:"r_tamapets",collection:"retro",rarity:"common",baseValue:58,weightKg:.2,rattle:"ticking",accent:"#F472B6",accent2:"#FEF08A",name:{ru:"Пиксельный питомец 1997",en:"Pixel Pet 1997",tr:"Sanal Bebek 1997",es:"Mascota Píxel 1997",de:"Pixel-Haustier 1997",fr:"Animal pixel 1997",pt:"Bichinho Pixel 1997",ko:"1997 픽셀 펫"}},{id:"r_floppy",collection:"retro",rarity:"common",baseValue:52,weightKg:.3,rattle:"rustle",accent:"#6366F1",accent2:"#E2E8F0",name:{ru:"Коробка редких дискет",en:"Box of Rare Floppies",tr:"Nadir Disket Kutusu",es:"Caja de Disquetes Raros",de:"Kiste seltener Disketten",fr:"Boîte de disquettes rares",pt:"Caixa de Disquetes Raros",ko:"희귀 플로피 디스크 상자"}},{id:"r_walkplayer",collection:"retro",rarity:"rare",baseValue:125,weightKg:.6,rattle:"metal",accent:"#FB923C",accent2:"#334155",name:{ru:"Кассетный проигрыватель «Волна»",en:"Wave Cassette Player",tr:"Dalga Kasetçalar",es:"Reproductor Ola",de:"Kassettenspieler „Welle“",fr:"Baladeur cassette Vague",pt:"Toca-Fitas Portátil Onda",ko:"웨이브 카세트 플레이어"}},{id:"r_polaroid",collection:"retro",rarity:"rare",baseValue:145,weightKg:.8,rattle:"glass",accent:"#F8FAFC",accent2:"#EF4444",name:{ru:"Моментальная фотокамера",en:"Instant Film Camera",tr:"Anlık Film Kamerası",es:"Cámara Instantánea",de:"Sofortbildkamera",fr:"Appareil photo instantané",pt:"Câmera Instantânea",ko:"즉석 필름 카메라"}},{id:"r_vinyl",collection:"retro",rarity:"rare",baseValue:160,weightKg:.7,rattle:"rustle",accent:"#1E1B4B",accent2:"#F59E0B",name:{ru:"Золотая виниловая пластинка",en:"Gold Vinyl Record",tr:"Altın Plak",es:"Vinilo Dorado",de:"Goldene Schallplatte",fr:"Disque vinyle doré",pt:"Vinil Dourado",ko:"골드 LP 레코드"}},{id:"r_handheld",collection:"retro",rarity:"epic",baseValue:310,weightKg:.6,rattle:"metal",accent:"#A855F7",accent2:"#CBD5E1",name:{ru:"Карманная 8-битная приставка",en:"Pocket 8-Bit Console",tr:"8-Bit El Konsolu",es:"Consola Portátil de 8 Bits",de:"8-Bit-Taschenkonsole",fr:"Console portable 8 bits",pt:"Console Portátil 8 Bits",ko:"포켓 8비트 게임기"}},{id:"r_boombox",collection:"retro",rarity:"epic",baseValue:355,weightKg:3.4,rattle:"metal",accent:"#EF4444",accent2:"#94A3B8",name:{ru:"Хромированный магнитофон 1984",en:"Chrome Boombox 1984",tr:"Krom Radyo Teyp 1984",es:"Radiocasete Cromado 1984",de:"Chrom-Radiorekorder 1984",fr:"Radiocassette chromé 1984",pt:"Boombox Cromado 1984",ko:"1984 크롬 붐박스"}},{id:"r_synth",collection:"retro",rarity:"legendary",baseValue:670,weightKg:2.9,rattle:"metal",accent:"#EC4899",accent2:"#38BDF8",name:{ru:"Аналоговый синтезатор 80-х",en:"80s Analog Synth",tr:"80’ler Analog Sentezleyici",es:"Sintetizador Analógico años 80",de:"80er Analog-Synthesizer",fr:"Synthétiseur années 80",pt:"Sintetizador Anos 80",ko:"80년대 아날로그 신디사이저"}},{id:"r_cartridge",collection:"retro",rarity:"legendary",baseValue:780,weightKg:.4,rattle:"rustle",accent:"#FBBF24",accent2:"#92400E",name:{ru:"Турнирный золотой картридж",en:"Gold Tournament Cartridge",tr:"Altın Turnuva Kartuşu",es:"Cartucho Dorado de Torneo",de:"Goldenes Turnier-Modul",fr:"Cartouche dorée de tournoi",pt:"Cartucho Dourado de Torneio",ko:"토너먼트 골드 카트리지"}},{id:"r_arcadecab",collection:"retro",rarity:"mythic",baseValue:1620,weightKg:4.8,rattle:"mystery",accent:"#F43F5E",accent2:"#FACC15",name:{ru:"Игровой мини-автомат 1982",en:"Sealed Mini Arcade 1982",tr:"Mühürlü Mini Oyun Kabini 1982",es:"Mini Recreativa Sellada 1982",de:"Versiegelter Mini-Spielautomat 1982",fr:"Mini borne d'arcade 1982",pt:"Mini Fliperama Lacrado 1982",ko:"1982 미개봉 미니 오락기"}},{id:"a_key",collection:"antiques",rarity:"common",baseValue:50,weightKg:.3,rattle:"metal",accent:"#D97706",accent2:"#78350F",name:{ru:"Кованый ключ особняка",en:"Forged Manor Key",tr:"Dövme Konak Anahtarı",es:"Llave de Mansión",de:"Schmiedeschlüssel",fr:"Clé forgée de manoir",pt:"Chave Forjada de Mansão",ko:"단조 저택 열쇠"}},{id:"a_compass",collection:"antiques",rarity:"common",baseValue:64,weightKg:.4,rattle:"ticking",accent:"#F59E0B",accent2:"#92400E",name:{ru:"Латунный морской компас",en:"Brass Naval Compass",tr:"Pirinç Deniz Pusulası",es:"Brújula Naval de Latón",de:"Messing-Seekompass",fr:"Boussole marine en laiton",pt:"Bússola Naval de Latão",ko:"황동 항해 나침반"}},{id:"a_teapot",collection:"antiques",rarity:"common",baseValue:68,weightKg:1.1,rattle:"glass",accent:"#60A5FA",accent2:"#F8FAFC",name:{ru:"Фарфоровый чайник",en:"Porcelain Teapot",tr:"Porselen Çaydanlık",es:"Tetera de Porcelana",de:"Porzellan-Teekanne",fr:"Théière en porcelaine",pt:"Bule de Porcelana",ko:"도자기 찻주전자"}},{id:"a_pocketwatch",collection:"antiques",rarity:"rare",baseValue:135,weightKg:.3,rattle:"ticking",accent:"#FBBF24",accent2:"#78350F",name:{ru:"Карманные часы 1912 года",en:"1912 Pocket Watch",tr:"1912 Cep Saati",es:"Reloj de Bolsillo 1912",de:"Taschenuhr von 1912",fr:"Montre à gousset 1912",pt:"Relógio de Bolso 1912",ko:"1912년 회중시계"}},{id:"a_spyglass",collection:"antiques",rarity:"rare",baseValue:155,weightKg:.9,rattle:"glass",accent:"#D97706",accent2:"#451A03",name:{ru:"Подзорная труба капитана",en:"Captain’s Brass Spyglass",tr:"Kaptan Dürbünü",es:"Catalejo de Capitán",de:"Kapitäns-Fernrohr",fr:"Longue-vue de capitaine",pt:"Luneta de Capitão",ko:"선장의 황동 망원경"}},{id:"a_gramophone",collection:"antiques",rarity:"rare",baseValue:175,weightKg:2.6,rattle:"metal",accent:"#F59E0B",accent2:"#7C2D12",name:{ru:"Дорожный граммофон",en:"Travel Gramophone",tr:"Seyahat Gramofonu",es:"Gramófono de Viaje",de:"Reise-Grammophon",fr:"Gramophone de voyage",pt:"Gramofone de Viagem",ko:"휴대용 축음기"}},{id:"a_musicbox",collection:"antiques",rarity:"epic",baseValue:320,weightKg:1.4,rattle:"ticking",accent:"#EA580C",accent2:"#FDE047",name:{ru:"Заводная шкатулка Вены",en:"Vienna Wind-Up Music Box",tr:"Viyana Müzik Kutusu",es:"Caja Musical de Viena",de:"Wiener Spieluhr",fr:"Boîte à musique de Vienne",pt:"Caixa de Música de Viena",ko:"빈 태엽 오르골"}},{id:"a_vase",collection:"antiques",rarity:"epic",baseValue:375,weightKg:2.4,rattle:"glass",accent:"#2563EB",accent2:"#FDE68A",name:{ru:"Императорская кобальтовая ваза",en:"Cobalt Imperial Vase",tr:"Kobalt İmparator Vazosu",es:"Jarrón Imperial Cobalto",de:"Kaiserliche Kobaltvase",fr:"Vase impérial cobalt",pt:"Vaso Imperial Cobalto",ko:"황실 코발트 화병"}},{id:"a_astrolabe",collection:"antiques",rarity:"legendary",baseValue:720,weightKg:1.9,rattle:"metal",accent:"#FACC15",accent2:"#B45309",name:{ru:"Звёздная астролябия XVI в.",en:"16th-Century Astrolabe",tr:"16. Yüzyıl Usturlabı",es:"Astrolabio del Siglo XVI",de:"Astrolabium 16. Jh.",fr:"Astrolabe du XVIe siècle",pt:"Astrolábio do Século XVI",ko:"16세기 아스트롤라베"}},{id:"a_samurai",collection:"antiques",rarity:"legendary",baseValue:820,weightKg:3.1,rattle:"metal",accent:"#DC2626",accent2:"#FBBF24",name:{ru:"Парадный шлем сёгуна",en:"Ceremonial Shogun Helm",tr:"Tören Şogun Miğferi",es:"Yelmo Ceremonial de Shogun",de:"Zeremonieller Shogun-Helm",fr:"Casque cérémoniel de shogun",pt:"Elmo Cerimonial de Shogun",ko:"의전용 쇼군 투구"}},{id:"a_faberge",collection:"antiques",rarity:"mythic",baseValue:1750,weightKg:1.2,rattle:"mystery",accent:"#F59E0B",accent2:"#EC4899",name:{ru:"Ювелирное яйцо с секретом",en:"Jeweled Surprise Egg",tr:"Mücevherli Sürpriz Yumurta",es:"Huevo Joya con Secreto",de:"Juwelen-Überraschungsei",fr:"Œuf joyau à secret",pt:"Ovo Joia com Segredo",ko:"보석 장식 비밀 알"}},{id:"l_shades",collection:"luxury",rarity:"common",baseValue:54,weightKg:.2,rattle:"glass",accent:"#1E293B",accent2:"#F59E0B",name:{ru:"Авторские очки «Авиатор»",en:"Designer Aviator Shades",tr:"Tasarım Pilot Gözlüğü",es:"Gafas de Diseño Aviador",de:"Designer-Fliegerbrille",fr:"Solaires Aviator de luxe",pt:"Óculos Aviador de Grife",ko:"디자이너 파일럿 선글라스"}},{id:"l_scarf",collection:"luxury",rarity:"common",baseValue:58,weightKg:.3,rattle:"rustle",accent:"#E879F9",accent2:"#FDE047",name:{ru:"Шёлковый платок Милана",en:"Milan Silk Scarf",tr:"Milano İpek Eşarp",es:"Pañuelo de Seda de Milán",de:"Mailänder Seidenschal",fr:"Foulard en soie de Milan",pt:"Lenço de Seda de Milão",ko:"밀라노 실크 스카프"}},{id:"l_perfume",collection:"luxury",rarity:"common",baseValue:66,weightKg:.5,rattle:"glass",accent:"#F472B6",accent2:"#FDE68A",name:{ru:"Хрустальный флакон духов",en:"Crystal Perfume Flacon",tr:"Kristal Parfüm Şişesi",es:"Frasco de Perfume de Cristal",de:"Kristall-Parfümflakon",fr:"Flacon de parfum en cristal",pt:"Frasco de Perfume de Cristal",ko:"크리스탈 향수병"}},{id:"l_sneakers",collection:"luxury",rarity:"rare",baseValue:140,weightKg:1.1,rattle:"rustle",accent:"#F43F5E",accent2:"#F8FAFC",name:{ru:"Коллекционные кроссовки",en:"Limited Drop Sneakers",tr:"Özel Seri Spor Ayakkabı",es:"Zapatillas Edición Limitada",de:"Limitierte Sportschuhe",fr:"Baskets édition limitée",pt:"Tênis Edição Limitada",ko:"한정판 스니커즈"}},{id:"l_handbag",collection:"luxury",rarity:"rare",baseValue:165,weightKg:.9,rattle:"rustle",accent:"#B91C1C",accent2:"#FBBF24",name:{ru:"Вечерняя кожаная сумочка",en:"Boutique Leather Clutch",tr:"Butik Deri Çanta",es:"Bolso de Mano de Lujo",de:"Edle Lederhandtasche",fr:"Pochette en cuir de luxe",pt:"Bolsa de Couro de Luxo",ko:"부티크 가죽 클러치"}},{id:"l_cufflinks",collection:"luxury",rarity:"rare",baseValue:170,weightKg:.2,rattle:"metal",accent:"#38BDF8",accent2:"#E2E8F0",name:{ru:"Сапфировые запонки",en:"Sapphire Cufflinks",tr:"Safir Kol Düğmeleri",es:"Gemelos de Zafiro",de:"Saphir-Manschettenknöpfe",fr:"Boutons de manchette saphir",pt:"Abotoaduras de Safira",ko:"사파이어 커프스 버튼"}},{id:"l_tourbillon",collection:"luxury",rarity:"epic",baseValue:350,weightKg:.4,rattle:"ticking",accent:"#C084FC",accent2:"#FACC15",name:{ru:"Часы с турбийоном Женевы",en:"Geneva Tourbillon Watch",tr:"Cenevre Tourbillon Saat",es:"Reloj Tourbillon de Ginebra",de:"Genfer Tourbillon-Uhr",fr:"Montre tourbillon de Genève",pt:"Relógio Tourbillon de Genebra",ko:"제네바 뚜르비옹 시계"}},{id:"l_fountainpen",collection:"luxury",rarity:"epic",baseValue:330,weightKg:.3,rattle:"metal",accent:"#1E293B",accent2:"#F59E0B",name:{ru:"Золотое перо дипломата",en:"Diplomat Gold Fountain Pen",tr:"Diplomat Altın Dolma Kalem",es:"Pluma de Oro Diplomática",de:"Goldener Diplomaten-Füller",fr:"Stylo-plume en or Diplomate",pt:"Caneta-Tinteiro de Ouro",ko:"외교관 황금 만년필"}},{id:"l_emerald",collection:"luxury",rarity:"legendary",baseValue:760,weightKg:.3,rattle:"glass",accent:"#10B981",accent2:"#FDE047",name:{ru:"Изумрудное колье Монте-Карло",en:"Emerald Gala Necklace",tr:"Zümrüt Gala Kolyesi",es:"Collar Esmeralda de Gala",de:"Smaragd-Galacollier",fr:"Collier émeraude de gala",pt:"Colar de Esmeralda de Gala",ko:"에메랄드 갈라 목걸이"}},{id:"l_goldbar",collection:"luxury",rarity:"legendary",baseValue:860,weightKg:3.5,rattle:"metal",accent:"#FACC15",accent2:"#B45309",name:{ru:"Банковский слиток 999,9",en:"Fine 999.9 Gold Ingot",tr:"999,9 Saf Altın Külçe",es:"Lingote de Oro 999,9",de:"Feingoldbarren 999,9",fr:"Lingot d'or fin 999,9",pt:"Barra de Ouro 999,9",ko:"순도 999.9 골드바"}},{id:"l_crown",collection:"luxury",rarity:"mythic",baseValue:1850,weightKg:1.4,rattle:"mystery",accent:"#FACC15",accent2:"#A855F7",name:{ru:"Диадема «Северное сияние»",en:"Aurora Diamond Tiara",tr:"Aurora Elmas Taç",es:"Tiara de Diamantes Aurora",de:"Diamant-Diadem „Aurora“",fr:"Diadème de diamants Aurora",pt:"Tiara de Diamantes Aurora",ko:"오로라 다이아 티아라"}},{id:"art_sketch",collection:"art",rarity:"common",baseValue:56,weightKg:.4,rattle:"rustle",accent:"#FDBA74",accent2:"#7C2D12",name:{ru:"Угольный этюд Монмартра",en:"Montmartre Charcoal Sketch",tr:"Montmartre Karakalem Çizim",es:"Boceto de Montmartre",de:"Montmartre-Kohleskizze",fr:"Fusain de Montmartre",pt:"Esboço de Montmartre",ko:"몽마르트 목탄 스케치"}},{id:"art_figurine",collection:"art",rarity:"common",baseValue:64,weightKg:.9,rattle:"glass",accent:"#FDA4AF",accent2:"#881337",name:{ru:"Керамический кот удачи",en:"Glazed Ceramic Lucky Cat",tr:"Seramik Şans Kedisi",es:"Gato Cerámico de la Suerte",de:"Keramik-Glückskatze",fr:"Chat porte-bonheur céramique",pt:"Gato da Sorte de Cerâmica",ko:"도자기 복고양이"}},{id:"art_poster",collection:"art",rarity:"common",baseValue:60,weightKg:.3,rattle:"rustle",accent:"#38BDF8",accent2:"#F43F5E",name:{ru:"Старинная афиша фестиваля",en:"Vintage Festival Poster",tr:"Nostaljik Festival Afişi",es:"Cartel Clásico de Festival",de:"Retro-Festivalplakat",fr:"Affiche vintage de festival",pt:"Pôster Vintage de Festival",ko:"빈티지 페스티벌 포스터"}},{id:"art_mask",collection:"art",rarity:"rare",baseValue:150,weightKg:.8,rattle:"glass",accent:"#F59E0B",accent2:"#7E22CE",name:{ru:"Венецианская маска карнавала",en:"Venetian Carnival Mask",tr:"Venedik Karnaval Maskesi",es:"Máscara Veneciana",de:"Venezianische Maske",fr:"Masque vénitien",pt:"Máscara Veneziana",ko:"베네치아 카니발 가면"}},{id:"art_bronze",collection:"art",rarity:"rare",baseValue:175,weightKg:2.3,rattle:"metal",accent:"#B45309",accent2:"#FDE68A",name:{ru:"Бронзовая статуэтка балерины",en:"Bronze Dancer Figurine",tr:"Bronz Dansçı Heykelciği",es:"Figura de Bronce Bailarina",de:"Bronze-Tänzerin",fr:"Statuette danseuse en bronze",pt:"Bailarina de Bronze",ko:"청동 발레리나 조각상"}},{id:"art_murano",collection:"art",rarity:"rare",baseValue:185,weightKg:1.6,rattle:"glass",accent:"#06B6D4",accent2:"#F43F5E",name:{ru:"Скульптура муранского стекла",en:"Murano Glass Sculpture",tr:"Murano Cam Heykel",es:"Escultura de Cristal de Murano",de:"Murano-Glasskulptur",fr:"Sculpture en verre de Murano",pt:"Escultura de Vidro Murano",ko:"무라노 유리 조각품"}},{id:"art_ukiyoe",collection:"art",rarity:"epic",baseValue:365,weightKg:.7,rattle:"rustle",accent:"#1D4ED8",accent2:"#FDE047",name:{ru:"Гравюра «Большая волна»",en:"Woodblock Wave Print",tr:"Ahşap Baskı Dalga Tablosu",es:"Grabado «Gran Ola»",de:"Holzschnitt „Große Welle“",fr:"Estampe « Grande Vague »",pt:'Gravura "Grande Onda"',ko:'목판화 "거대한 파도"'}},{id:"art_mosaic",collection:"art",rarity:"epic",baseValue:390,weightKg:2.7,rattle:"glass",accent:"#EC4899",accent2:"#10B981",name:{ru:"Витражное панно ар-нуво",en:"Art Nouveau Stained Panel",tr:"Art Nouveau Vitray Panel",es:"Vitral Art Nouveau",de:"Jugendstil-Glasbild",fr:"Vitrail Art nouveau",pt:"Vitral Art Nouveau",ko:"아르누보 스테인드글라스"}},{id:"art_canvas",collection:"art",rarity:"legendary",baseValue:820,weightKg:1.9,rattle:"rustle",accent:"#F59E0B",accent2:"#2563EB",name:{ru:"Потерянный холст «Звёздный порт»",en:"Lost Oil Canvas “Starry Port”",tr:"Kayıp Tablo “Yıldızlı Liman”",es:"Óleo Perdido «Puerto Estelar»",de:"Ölgemälde „Sternenhafen“",fr:"Toile « Port Étoilé »",pt:'Tela "Porto Estrelado"',ko:'유화 "별빛 항구"'}},{id:"art_jade",collection:"art",rarity:"legendary",baseValue:890,weightKg:2.8,rattle:"glass",accent:"#10B981",accent2:"#6EE7B7",name:{ru:"Нефритовый дракон династии",en:"Imperial Jade Dragon",tr:"İmparatorluk Yeşim Ejderhası",es:"Dragón de Jade Imperial",de:"Kaiserlicher Jadedrache",fr:"Dragon de jade impérial",pt:"Dragão de Jade Imperial",ko:"황실 비취 용 조각"}},{id:"art_masterpiece",collection:"art",rarity:"mythic",baseValue:1950,weightKg:2.1,rattle:"mystery",accent:"#F43F5E",accent2:"#FACC15",name:{ru:"Загадочный портрет «Улыбка Луны»",en:"Enigma Portrait “Lunar Smile”",tr:"Gizemli Portre “Ay Gülüşü”",es:"Retrato Misterioso «Sonrisa Lunar»",de:"Rätselporträt „Mondlächeln“",fr:"Portrait « Sourire Lunaire »",pt:'Retrato "Sorriso Lunar"',ko:'미스터리 초상화 "달의 미소"'}},{id:"s_cipher",collection:"secret",rarity:"common",baseValue:65,weightKg:.4,rattle:"mystery",accent:"#10B981",accent2:"#064E3B",name:{ru:"Шифровальный диск агента",en:"Agent Cipher Wheel",tr:"Ajan Şifre Çarkı",es:"Disco Cifrado de Agente",de:"Agenten-Chiffrierscheibe",fr:"Disque chiffré d'agent",pt:"Disco Cifrado de Agente",ko:"요원의 암호 원판"}},{id:"s_amber",collection:"secret",rarity:"common",baseValue:74,weightKg:.5,rattle:"mystery",accent:"#F59E0B",accent2:"#78350F",name:{ru:"Янтарь с древним жуком",en:"Ancient Fossil Amber",tr:"Fosilli Antik Kehribar",es:"Ámbar Fósil Antiguo",de:"Bernstein mit Urzeitkäfer",fr:"Ambre fossile antique",pt:"Âmbar Fóssil Antigo",ko:"고대 화석 호박"}},{id:"s_passport",collection:"secret",rarity:"common",baseValue:70,weightKg:.2,rattle:"rustle",accent:"#0F766E",accent2:"#FDE047",name:{ru:"Паспорт несуществующей страны",en:"Passport of a Phantom State",tr:"Hayalet Ülke Pasaportu",es:"Pasaporte de País Fantasma",de:"Pass eines Phantomstaats",fr:"Passeport d'État fantôme",pt:"Passaporte de País Fantasma",ko:"유령 국가의 여권"}},{id:"s_meteorite",collection:"secret",rarity:"rare",baseValue:185,weightKg:3.2,rattle:"metal",accent:"#6366F1",accent2:"#38BDF8",name:{ru:"Осколок железного метеорита",en:"Iron Meteorite Fragment",tr:"Demir Meteor Parçası",es:"Fragmento de Meteorito",de:"Eisenmeteorit-Splitter",fr:"Fragment de météorite",pt:"Fragmento de Meteorito",ko:"철운석 파편"}},{id:"s_spycamera",collection:"secret",rarity:"rare",baseValue:195,weightKg:.3,rattle:"mystery",accent:"#10B981",accent2:"#1E293B",name:{ru:"Микрокамера-зажигалка",en:"Lighter Micro-Camera",tr:"Çakmak Mikro Kamera",es:"Microcámara Encendedor",de:"Feuerzeug-Mikrokamera",fr:"Briquet micro-caméra",pt:"Isqueiro Microcâmera",ko:"라이터 초소형 카메라"}},{id:"s_blueprint",collection:"secret",rarity:"rare",baseValue:210,weightKg:.5,rattle:"rustle",accent:"#2563EB",accent2:"#E0F2FE",name:{ru:"Чертежи летающего корабля",en:"Airship Blueprint Tube",tr:"Uçan Gemi Planları",es:"Planos de Nave Voladora",de:"Luftschiff-Baupläne",fr:"Plans de dirigeable",pt:"Plantas de Dirigível",ko:"비행선 설계도 통"}},{id:"s_cryptex",collection:"secret",rarity:"epic",baseValue:410,weightKg:1.5,rattle:"mystery",accent:"#F59E0B",accent2:"#10B981",name:{ru:"Золотой криптекс тамплиеров",en:"Gilded Templar Cryptex",tr:"Altın Tapınak Kripteksi",es:"Críptex Dorado Templario",de:"Vergoldeter Templer-Kryptex",fr:"Cryptex doré des Templiers",pt:"Cryptex Dourado Templário",ko:"기사단 황금 크립텍스"}},{id:"s_moonrock",collection:"secret",rarity:"epic",baseValue:450,weightKg:1.8,rattle:"mystery",accent:"#CBD5E1",accent2:"#38BDF8",name:{ru:"Капсула лунного грунта",en:"Sealed Lunar Soil Capsule",tr:"Ay Toprağı Kapsülü",es:"Cápsula de Suelo Lunar",de:"Mondgestein-Kapsel",fr:"Capsule de sol lunaire",pt:"Cápsula de Solo Lunar",ko:"월면토 밀봉 캡슐"}},{id:"s_chronokey",collection:"secret",rarity:"legendary",baseValue:920,weightKg:.8,rattle:"mystery",accent:"#10B981",accent2:"#FACC15",name:{ru:"Ключ от Хранилища времени",en:"Key to the Time Vault",tr:"Zaman Kasası Anahtarı",es:"Llave de la Bóveda Temporal",de:"Schlüssel zum Zeittresor",fr:"Clé du Coffre du Temps",pt:"Chave do Cofre do Tempo",ko:"시간의 금고 열쇠"}},{id:"s_starcrystal",collection:"secret",rarity:"legendary",baseValue:990,weightKg:1.6,rattle:"mystery",accent:"#06B6D4",accent2:"#A855F7",name:{ru:"Поющий кристалл Атлантиды",en:"Singing Crystal of Atlantis",tr:"Tınlayan Atlantis Kristali",es:"Cristal Cantor de Atlántida",de:"Singender Atlantis-Kristall",fr:"Cristal chantant d'Atlantide",pt:"Cristal Cantor de Atlântida",ko:"아틀란티스의 노래하는 수정"}},{id:"s_blackbox",collection:"secret",rarity:"mythic",baseValue:2250,weightKg:2.5,rattle:"mystery",accent:"#10B981",accent2:"#F43F5E",name:{ru:"Куб резонанса «Омега-9»",en:"Omega-9 Resonance Cube",tr:"Omega-9 Rezonans Küpü",es:"Cubo de Resonancia Omega-9",de:"Resonanzwürfel „Omega-9“",fr:"Cube de résonance Oméga-9",pt:"Cubo de Ressonância Ômega-9",ko:"오메가-9 공명 큐브"}},{id:"t_maneki",collection:"tokyo",rarity:"common",baseValue:125,weightKg:.9,rattle:"glass",accent:"#FFF6E8",accent2:"#E11D48",name:{ru:"Фарфоровый Манэки-нэко",en:"Porcelain Maneki-Neko",tr:"Porselen Maneki-Neko",es:"Maneki-Neko de porcelana",de:"Porzellan-Maneki-Neko",fr:"Maneki-Neko en porcelaine",pt:"Maneki-Neko de porcelana",ko:"도자기 마네키네코"}},{id:"t_daruma",collection:"tokyo",rarity:"common",baseValue:135,weightKg:.7,rattle:"rustle",accent:"#D94848",accent2:"#F2B63D",name:{ru:"Алая кукла Дарума",en:"Crimson Daruma Doll",tr:"Kızıl Daruma Bebeği",es:"Muñeco Daruma carmesí",de:"Purpurrote Daruma-Figur",fr:"Poupée Daruma cramoisie",pt:"Boneco Daruma carmesim",ko:"붉은 다루마 인형"}},{id:"t_teapot",collection:"tokyo",rarity:"rare",baseValue:245,weightKg:1.5,rattle:"metal",accent:"#374151",accent2:"#D97706",name:{ru:"Чугунный чайник Тэцубин",en:"Cast-Iron Tetsubin Teapot",tr:"Döküm Tetsubin Demlik",es:"Tetera Tetsubin de hierro",de:"Gusseiserne Tetsubin-Kanne",fr:"Théière Tetsubin en fonte",pt:"Bule Tetsubin de ferro",ko:"무쇠 테츠빈 주전자"}},{id:"t_manga",collection:"tokyo",rarity:"rare",baseValue:270,weightKg:.5,rattle:"rustle",accent:"#F43F5E",accent2:"#FACC15",name:{ru:"Первый том манги 1978",en:"1978 First-Edition Manga",tr:"1978 İlk Baskı Manga",es:"Manga primera edición 1978",de:"Erstausgabe Manga 1978",fr:"Manga première édition 1978",pt:"Mangá primeira edição 1978",ko:"1978년 초판 만화책"}},{id:"t_famicom",collection:"tokyo",rarity:"rare",baseValue:295,weightKg:1.3,rattle:"ticking",accent:"#F5E9D3",accent2:"#B91C1C",name:{ru:"Картриджная консоль 1983",en:"1983 Cartridge Console",tr:"1983 Kartuşlu Konsol",es:"Consola de cartuchos 1983",de:"Kassetten-Konsole 1983",fr:"Console à cartouches 1983",pt:"Console de cartuchos 1983",ko:"1983년 카트리지 게임기"}},{id:"t_kitsune",collection:"tokyo",rarity:"epic",baseValue:520,weightKg:.6,rattle:"glass",accent:"#FFF8F0",accent2:"#E11D48",name:{ru:"Фестивальная маска Кицунэ",en:"Festival Kitsune Mask",tr:"Festival Kitsune Maskesi",es:"Máscara Kitsune de festival",de:"Fest-Kitsune-Maske",fr:"Masque Kitsune de festival",pt:"Máscara Kitsune de festival",ko:"축제용 여우 가면"}},{id:"t_kaiju",collection:"tokyo",rarity:"epic",baseValue:560,weightKg:1.1,rattle:"rustle",accent:"#10B981",accent2:"#F43F5E",name:{ru:"Виниловый кайдзю 1966",en:"1966 Vinyl Kaiju Figure",tr:"1966 Vinil Kaiju Figürü",es:"Figura Kaiju de vinilo 1966",de:"Vinyl-Kaiju-Figur 1966",fr:"Figurine Kaiju vinyle 1966",pt:"Figura Kaiju de vinil 1966",ko:"1966년 소프비 괴수 피규어"}},{id:"t_bonsai",collection:"tokyo",rarity:"epic",baseValue:610,weightKg:3.2,rattle:"glass",accent:"#F472B6",accent2:"#2563EB",name:{ru:"Сакура-бонсай в фарфоре",en:"Porcelain Sakura Bonsai",tr:"Porselen Sakura Bonsai",es:"Bonsái de sakura en porcelana",de:"Porzellan-Sakura-Bonsai",fr:"Bonsaï sakura en porcelaine",pt:"Bonsai de sakura em porcelana",ko:"도자기 벚꽃 분재"}},{id:"t_kimono",collection:"tokyo",rarity:"legendary",baseValue:1050,weightKg:1.7,rattle:"rustle",accent:"#312E81",accent2:"#F59E0B",name:{ru:"Шёлковое кимоно",en:"Crane Silk Kimono",tr:"Turnalı İpek Kimono",es:"Kimono de seda con grullas",de:"Seidenkimono mit Kranichen",fr:"Kimono en soie aux grues",pt:"Quimono de seda com grous",ko:"학 무늬 비단 기모노"}},{id:"t_kabuto",collection:"tokyo",rarity:"legendary",baseValue:1180,weightKg:4.1,rattle:"metal",accent:"#1E293B",accent2:"#F59E0B",name:{ru:"Самурайский шлем Кабуто",en:"Samurai Kabuto Helmet",tr:"Samuray Kabuto Miğferi",es:"Yelmo Kabuto samurái",de:"Samurai-Kabuto-Helm",fr:"Casque Kabuto de samouraï",pt:"Elmo Kabuto samurai",ko:"사무라이 카부토 투구"}},{id:"t_katana",collection:"tokyo",rarity:"mythic",baseValue:2450,weightKg:2.3,rattle:"metal",accent:"#D4425E",accent2:"#F5C443",name:{ru:"Клинок мастера Мурамасы",en:"Muramasa Katana Blade",tr:"Usta İşi Katana Kılıcı",es:"Katana de maestro forjador",de:"Meister-Katana-Klinge",fr:"Katana de maître forgeron",pt:"Katana de mestre ferreiro",ko:"명장의 카타나 명검"}},{id:"t_dragon",collection:"tokyo",rarity:"mythic",baseValue:2650,weightKg:3.6,rattle:"mystery",accent:"#059669",accent2:"#FACC15",name:{ru:"Дракон Сёгуна",en:"Shogun's Dragon",tr:"Şogun'un Ejderhası",es:"Dragón del Shogun",de:"Drache des Shoguns",fr:"Dragon du Shogun",pt:"Dragão do Xogum",ko:"쇼군의 용 조각상"}},{id:"tp_omamori",collection:"tokyo_pop",rarity:"common",baseValue:130,weightKg:.2,rattle:"rustle",accent:"#F43F5E",accent2:"#FACC15",name:{ru:"Талисман Омамори",en:"Lucky Omamori Charm",tr:"Şanslı Omamori Tılsımı",es:"Amuleto Omamori",de:"Glücks-Omamori",fr:"Talisman Omamori",pt:"Amuleto Omamori",ko:"행운의 오마모리 부적"}},{id:"tp_kendama",collection:"tokyo_pop",rarity:"common",baseValue:140,weightKg:.4,rattle:"metal",accent:"#E11D48",accent2:"#F59E0B",name:{ru:"Деревянная кэндама",en:"Wooden Kendama Toy",tr:"Ahşap Kendama Oyuncağı",es:"Kendama de madera",de:"Holz-Kendama",fr:"Kendama en bois",pt:"Kendama de madeira",ko:"나무 켄다마"}},{id:"tp_tamagotchi",collection:"tokyo_pop",rarity:"rare",baseValue:255,weightKg:.2,rattle:"ticking",accent:"#38BDF8",accent2:"#FACC15",name:{ru:"Карманный тамагочи 1996",en:"1996 Pocket Virtual Pet",tr:"1996 Cep Sanal Bebek",es:"Mascota virtual 1996",de:"Taschen-Haustier 1996",fr:"Animal de poche 1996",pt:"Bichinho virtual 1996",ko:"1996년 포켓 다마고치"}},{id:"tp_ramen_bowl",collection:"tokyo_pop",rarity:"rare",baseValue:275,weightKg:1.1,rattle:"glass",accent:"#DC2626",accent2:"#FACC15",name:{ru:"Фарфоровая пиала рамена",en:"Porcelain Ramen Bowl",tr:"Porselen Ramen Kâsesi",es:"Cuenco de ramen",de:"Porzellan-Ramenschale",fr:"Bol à ramen en porcelaine",pt:"Tigela de lámen",ko:"도자기 라멘 그릇"}},{id:"tp_sensu",collection:"tokyo_pop",rarity:"rare",baseValue:290,weightKg:.3,rattle:"rustle",accent:"#F59E0B",accent2:"#BE123C",name:{ru:"Золотой веер Сэнсу",en:"Golden Sensu Fan",tr:"Altın Sensu Yelpaze",es:"Abanico Sensu dorado",de:"Goldener Sensu-Fächer",fr:"Éventail Sensu doré",pt:"Leque Sensu dourado",ko:"황금 센스 부채"}},{id:"tp_gacha",collection:"tokyo_pop",rarity:"epic",baseValue:540,weightKg:.5,rattle:"glass",accent:"#EC4899",accent2:"#38BDF8",name:{ru:"Коллекционный шар Гача",en:"Golden Gacha Capsule",tr:"Koleksiyon Gacha Kapsülü",es:"Cápsula Gacha dorada",de:"Goldene Gacha-Kapsel",fr:"Capsule Gacha dorée",pt:"Cápsula Gacha dourada",ko:"황금 가챠 캡슐"}},{id:"tp_shinkansen",collection:"tokyo_pop",rarity:"epic",baseValue:580,weightKg:1.8,rattle:"metal",accent:"#F8FAFC",accent2:"#2563EB",name:{ru:"Модель синкансэна 1964",en:"1964 Bullet Train Model",tr:"1964 Hızlı Tren Maketi",es:"Maqueta Shinkansen 1964",de:"Shinkansen-Modell 1964",fr:"Maquette Shinkansen 1964",pt:"Miniatura Shinkansen 1964",ko:"1964년 신칸센 모형"}},{id:"tp_kokeshi",collection:"tokyo_pop",rarity:"epic",baseValue:620,weightKg:.8,rattle:"rustle",accent:"#BE123C",accent2:"#F472B6",name:{ru:"Авторская кукла Кокэси",en:"Artisan Kokeshi Doll",tr:"El Yapımı Kokeshi Bebek",es:"Muñeca Kokeshi artesanal",de:"Künstler-Kokeshi-Puppe",fr:"Poupée Kokeshi artisanale",pt:"Boneca Kokeshi artesanal",ko:"수제 코케시 인형"}},{id:"tp_mecha",collection:"tokyo_pop",rarity:"legendary",baseValue:1120,weightKg:2.9,rattle:"metal",accent:"#2563EB",accent2:"#EF4444",name:{ru:"Меха-робот «Титан-01»",en:"Titan-01 Die-Cast Mecha",tr:"Titan-01 Metal Meka",es:"Mecha Titan-01 metálico",de:"Titan-01 Metall-Mecha",fr:"Mecha Titan-01 en métal",pt:"Mecha Titan-01 metálico",ko:"타이탄-01 초합금 메카"}},{id:"tp_synth",collection:"tokyo_pop",rarity:"legendary",baseValue:1220,weightKg:3.4,rattle:"ticking",accent:"#7C3AED",accent2:"#06B6D4",name:{ru:"Токийский синтезатор 1984",en:"1984 Tokyo Keytar Synth",tr:"1984 Tokyo Keytar Synth",es:"Sintetizador Tokio 1984",de:"Tokio-Keytar-Synth 1984",fr:"Synthé Keytar Tokyo 1984",pt:"Sintetizador Tóquio 1984",ko:"1984년 도쿄 키타 신스"}},{id:"tp_golden_koi",collection:"tokyo_pop",rarity:"mythic",baseValue:2550,weightKg:4.2,rattle:"mystery",accent:"#F59E0B",accent2:"#EF4444",name:{ru:"Императорский карп Кои",en:"Imperial Golden Koi",tr:"İmparatorluk Altın Koi",es:"Koi Imperial dorado",de:"Kaiserlicher Gold-Koi",fr:"Koï Impérial doré",pt:"Carpa Koi Imperial",ko:"황실 황금 비단잉어"}}],Ge=Object.fromEntries(ge.map(e=>[e.id,e]));function Qa(e){return ge.filter(t=>t.collection===e)}const wt=[{id:"first_unbox",icon:"parcel",titleKey:"missionFirstUnbox",rewardCoins:60,getProgress:e=>({current:Math.min(1,e.parcelsOpened),target:1,done:e.parcelsOpened>=1})},{id:"first_xray",icon:"xray",titleKey:"missionFirstXray",rewardCoins:80,getProgress:e=>{const t=e.missionStats?.xrays||0;return{current:Math.min(1,t),target:1,done:t>=1}}},{id:"first_upgrade",icon:"upgrade",titleKey:"missionFirstUpgrade",rewardCoins:100,goTab:"upgrades",getProgress:e=>{const t=Object.values(e.upgrades).reduce((i,o)=>i+o,0);return{current:Math.min(1,t),target:1,done:t>=1}}},{id:"first_auction",icon:"gavel",titleKey:"missionFirstAuction",rewardCoins:140,getProgress:e=>{const t=e.missionStats?.auctions||0;return{current:Math.min(1,t),target:1,done:t>=1}}},{id:"first_museum",icon:"museum",titleKey:"missionFirstMuseum",rewardCoins:180,goTab:"museum",getProgress:e=>({current:Math.min(5,e.collectionIds.length),target:5,done:e.collectionIds.length>=5})},{id:"unlock_pickup",icon:"map",titleKey:"missionUnlockPickup",rewardCoins:220,rewardGolden:!0,goTab:"locations",isMoneyProgress:!0,getProgress:e=>{const t=ae("pickup").unlockCost,i=e.unlockedLocations.includes("pickup");return{current:i?t:Math.min(t,e.money),target:t,done:i}}},{id:"crack_heavy",icon:"sparkle",titleKey:"missionCrackHeavy",rewardCoins:400,getProgress:e=>{const t=e.missionStats?.heavyBoxes||0;return{current:Math.min(1,t),target:1,done:t>=1}}},{id:"museum_five",icon:"trophy",titleKey:"missionMuseumFive",rewardCoins:800,goTab:"museum",getProgress:e=>({current:Math.min(10,e.collectionIds.length),target:10,done:e.collectionIds.length>=10})},{id:"unlock_customs",icon:"map",titleKey:"missionUnlockCustoms",rewardCoins:2500,goTab:"locations",isMoneyProgress:!0,getProgress:e=>{const t=ae("customs").unlockCost,i=e.unlockedLocations.includes("customs");return{current:i?t:Math.min(t,e.money),target:t,done:i}}},{id:"museum_twenty_five",icon:"museum",titleKey:"missionMuseumTwentyFive",rewardCoins:12e3,goTab:"museum",getProgress:e=>({current:Math.min(25,e.collectionIds.length),target:25,done:e.collectionIds.length>=25})},{id:"unlock_auction",icon:"map",titleKey:"missionUnlockAuction",rewardCoins:18e3,goTab:"locations",isMoneyProgress:!0,getProgress:e=>{const t=ae("auction_house").unlockCost,i=e.unlockedLocations.includes("auction_house");return{current:i?t:Math.min(t,e.money),target:t,done:i}}},{id:"unlock_vault",icon:"map",titleKey:"missionUnlockVault",rewardCoins:65e3,goTab:"locations",isMoneyProgress:!0,getProgress:e=>{const t=ae("secret_vault").unlockCost,i=e.unlockedLocations.includes("secret_vault");return{current:i?t:Math.min(t,e.money),target:t,done:i}}},{id:"unlock_tokyo",icon:"torii",titleKey:"missionUnlockTokyo",rewardCoins:2e5,rewardGolden:!0,goTab:"locations",isMoneyProgress:!0,getProgress:e=>{const t=ae("akihabara").unlockCost,i=e.unlockedLocations.includes("akihabara");return{current:i?t:Math.min(t,e.money),target:t,done:i}}},{id:"tokyo_museum_six",icon:"museum",titleKey:"missionTokyoMuseum",rewardCoins:6e5,goTab:"museum",getProgress:e=>{const t=e.collectionIds.filter(i=>{const o=Ge[i]?.collection;return o==="tokyo"||o==="tokyo_pop"}).length;return{current:Math.min(6,t),target:6,done:t>=6}}},{id:"unlock_yokohama",icon:"map",titleKey:"missionUnlockYokohama",rewardCoins:2e6,goTab:"locations",isMoneyProgress:!0,getProgress:e=>{const t=ae("yokohama").unlockCost,i=e.unlockedLocations.includes("yokohama");return{current:i?t:Math.min(t,e.money),target:t,done:i}}},{id:"unlock_imperial",icon:"crown",titleKey:"missionUnlockImperial",rewardCoins:12e6,rewardGolden:!0,goTab:"locations",isMoneyProgress:!0,getProgress:e=>{const t=ae("imperial_archive").unlockCost,i=e.unlockedLocations.includes("imperial_archive");return{current:i?t:Math.min(t,e.money),target:t,done:i}}}];function Mt(e){const t=e.missionStep||0;return t<0||t>=wt.length?null:wt[t]}const pe={cardboard:{id:"cardboard",basePrice:70,minItems:1,maxItems:2,rarityBoost:0,dudChance:.22,colorMain:"#F4AE6B",colorDark:"#D9803B",tapeColor:"#FFE66D",badgeColor:"#F5A63B",name:{ru:"Картонная коробка",en:"Cardboard Box",tr:"Karton Kutu",es:"Caja de Cartón",de:"Kartonpaket",fr:"Carton",pt:"Caixa de Papelão",ko:"골판지 상자"}},fragile:{id:"fragile",basePrice:135,minItems:2,maxItems:2,rarityBoost:.16,dudChance:.17,colorMain:"#F59E6C",colorDark:"#CC6237",tapeColor:"#FF4D6D",badgeColor:"#D65860",name:{ru:"Хрупкий экспресс",en:"Fragile Express",tr:"Kırılabilir Ekspres",es:"Expreso Frágil",de:"Zerbrechlich-Express",fr:"Colis Fragile",pt:"Expresso Frágil",ko:"취급주의 특급"}},suitcase:{id:"suitcase",basePrice:265,minItems:2,maxItems:3,rarityBoost:.34,dudChance:.14,guaranteedRarity:"rare",colorMain:"#C85A32",colorDark:"#8F3618",tapeColor:"#FACC15",badgeColor:"#D4602A",name:{ru:"Старинный чемодан",en:"Vintage Suitcase",tr:"Nostaljik Bavul",es:"Maleta Clásica",de:"Retro-Koffer",fr:"Valise Vintage",pt:"Mala Vintage",ko:"빈티지 여행가방"}},customs:{id:"customs",basePrice:490,minItems:3,maxItems:3,rarityBoost:.56,dudChance:.11,guaranteedRarity:"rare",colorMain:"#60A5FA",colorDark:"#2563EB",tapeColor:"#FACC15",badgeColor:"#24A0F2",name:{ru:"Таможенный ящик",en:"Customs Crate",tr:"Gümrük Sandığı",es:"Cajón de Aduana",de:"Zollkiste",fr:"Caisse Douane",pt:"Caixa Aduaneira",ko:"세관 화물 상자"}},safe:{id:"safe",basePrice:760,minItems:3,maxItems:3,rarityBoost:1.08,dudChance:.07,guaranteedRarity:"epic",colorMain:"#64748B",colorDark:"#334155",tapeColor:"#38BDF8",badgeColor:"#6287AA",name:{ru:"Бронированный сейф",en:"Armored Safe",tr:"Zırhlı Kasa",es:"Caja Fuerte",de:"Panzertresor",fr:"Coffre Blindé",pt:"Cofre Blindado",ko:"강철 금고"}},lacquer:{id:"lacquer",basePrice:620,minItems:3,maxItems:3,rarityBoost:.92,dudChance:.06,guaranteedRarity:"epic",colorMain:"#A61B38",colorDark:"#6B0F23",tapeColor:"#F5B316",badgeColor:"#C81E4C",name:{ru:"Лаковая шкатулка",en:"Lacquer Chest",tr:"Lake Sandık",es:"Cofre Lacado",de:"Lacktruhe",fr:"Coffre Laqué",pt:"Baú Laqueado",ko:"옻칠 보물함"}},gacha_box:{id:"gacha_box",basePrice:155,minItems:2,maxItems:2,rarityBoost:.24,dudChance:.14,colorMain:"#38BDF8",colorDark:"#0284C7",tapeColor:"#F472B6",badgeColor:"#0EA5E9",name:{ru:"Капсульный бокс",en:"Capsule Box",tr:"Kapsül Kutusu",es:"Caja Cápsula",de:"Kapselbox",fr:"Boîte Capsule",pt:"Caixa Cápsula",ko:"가챠 캡슐 박스"}},furoshiki:{id:"furoshiki",basePrice:310,minItems:2,maxItems:3,rarityBoost:.48,dudChance:.1,guaranteedRarity:"rare",colorMain:"#4F46E5",colorDark:"#312E81",tapeColor:"#F472B6",badgeColor:"#6366F1",name:{ru:"Свёрток Фуросики",en:"Furoshiki Wrap",tr:"Furoshiki Bohçası",es:"Paquete Furoshiki",de:"Furoshiki-Tuch",fr:"Paquet Furoshiki",pt:"Pacote Furoshiki",ko:"후로시키 보자기"}},shogun_vault:{id:"shogun_vault",basePrice:840,minItems:3,maxItems:3,rarityBoost:1.24,dudChance:.04,guaranteedRarity:"legendary",colorMain:"#2E2A33",colorDark:"#17141B",tapeColor:"#F5B316",badgeColor:"#D97706",name:{ru:"Сундук Сёгуна",en:"Shogun Chest",tr:"Şogun Sandığı",es:"Cofre del Shogun",de:"Shogun-Truhe",fr:"Coffre du Shogun",pt:"Baú do Xogum",ko:"쇼군 봉인함"}},golden:{id:"golden",basePrice:0,minItems:3,maxItems:3,rarityBoost:1.5,dudChance:0,guaranteedRarity:"legendary",colorMain:"#FDE047",colorDark:"#F59E0B",tapeColor:"#FFFBEB",badgeColor:"#FFE44D",name:{ru:"Золотой ящик",en:"Golden Box",tr:"Altın Kutu",es:"Caja Dorada",de:"Gold-Box",fr:"Boîte Dorée",pt:"Caixa Dourada",ko:"황금 상자"}}},vt=[{originCode:"TYO-88",hintCollection:"retro",text:{ru:"Хрупкое • Токио",en:"Fragile • Tokyo",tr:"Kırılabilir • Tokyo",es:"Frágil • Tokio",de:"Zerbrechlich • Tokio",fr:"Fragile • Tokyo",pt:"Frágil • Tóquio",ko:"취급주의 • 도쿄"}},{originCode:"CUS-98",hintCollection:"retro",text:{ru:"Таможня 1998",en:"Customs 1998",tr:"Gümrük 1998",es:"Aduana 1998",de:"Zoll 1998",fr:"Douane 1998",pt:"Alfândega 1998",ko:"세관 1998"}},{originCode:"MIL-04",hintCollection:"luxury",text:{ru:"Люкс • Милан",en:"Boutique • Milan",tr:"Butik • Milano",es:"Lujo • Milán",de:"Luxus • Mailand",fr:"Luxe • Milan",pt:"Luxo • Milão",ko:"명품 • 밀라노"}},{originCode:"LON-74",hintCollection:"antiques",text:{ru:"Архив • Лондон",en:"Archive • London",tr:"Arşiv • Londra",es:"Archivo • Londres",de:"Archiv • London",fr:"Archive • Londres",pt:"Arquivo • Londres",ko:"아카이브 • 런던"}},{originCode:"GVA-21",hintCollection:"luxury",text:{ru:"Срочно • Женева",en:"Priority • Geneva",tr:"Acil • Cenevre",es:"Urgente • Ginebra",de:"Eilig • Genf",fr:"Priorité • Genève",pt:"Urgente • Genebra",ko:"특급 • 제네바"}},{originCode:"PAR-69",hintCollection:"art",text:{ru:"Галерея • Париж",en:"Gallery • Paris",tr:"Galeri • Paris",es:"Galería • París",de:"Galerie • Paris",fr:"Galerie • Paris",pt:"Galeria • Paris",ko:"갤러리 • 파리"}},{originCode:"SEL-19",hintCollection:"gadgets",text:{ru:"Электроника • Сеул",en:"Tech • Seoul",tr:"Teknoloji • Seul",es:"Tecnología • Seúl",de:"Technik • Seoul",fr:"Tech • Séoul",pt:"Tech • Seul",ko:"테크 • 서울"}},{originCode:"X-007",hintCollection:"secret",text:{ru:"СЕКРЕТНО • Сектор 9",en:"CLASSIFIED • Sector 9",tr:"GİZLİ • Sektör 9",es:"SECRETO • Sector 9",de:"GEHEIM • Sektor 9",fr:"SECRET • Secteur 9",pt:"SECRETO • Setor 9",ko:"기밀 • 제9구역"}},{originCode:"AKB-42",hintCollection:"tokyo",text:{ru:"Токио • Акихабара",en:"Tokyo • Akihabara",tr:"Tokyo • Akihabara",es:"Tokio • Akihabara",de:"Tokio • Akihabara",fr:"Tokyo • Akihabara",pt:"Tóquio • Akihabara",ko:"도쿄 • 아키하바라"}},{originCode:"SHB-19",hintCollection:"tokyo",text:{ru:"Экспресс • Сибуя",en:"Express • Shibuya",tr:"Ekspres • Shibuya",es:"Exprés • Shibuya",de:"Express • Shibuya",fr:"Express • Shibuya",pt:"Expresso • Shibuya",ko:"특급 • 시부야"}},{originCode:"YKH-07",hintCollection:"tokyo",text:{ru:"Порт • Йокогама",en:"Port • Yokohama",tr:"Liman • Yokohama",es:"Puerto • Yokohama",de:"Hafen • Yokohama",fr:"Port • Yokohama",pt:"Porto • Yokohama",ko:"항구 • 요코하마"}},{originCode:"GNZ-88",hintCollection:"tokyo",text:{ru:"Антиквариат • Гинза",en:"Antiques • Ginza",tr:"Antika • Ginza",es:"Antigüedades • Ginza",de:"Antiquitäten • Ginza",fr:"Antiquités • Ginza",pt:"Antiguidades • Ginza",ko:"골동품 • 긴자"}},{originCode:"IMP-01",hintCollection:"tokyo",text:{ru:"АРХИВ • ТОКИО VIP",en:"ARCHIVE • TOKYO VIP",tr:"ARŞİV • TOKYO VIP",es:"ARCHIVO • TOKIO VIP",de:"ARCHIV • TOKIO VIP",fr:"ARCHIVES • TOKYO VIP",pt:"ARQUIVO • TÓQUIO VIP",ko:"아카이브 • 도쿄 VIP"}},{originCode:"AKB-99",hintCollection:"tokyo_pop",text:{ru:"Гача • Акихабара",en:"Gacha • Akihabara",tr:"Gacha • Akihabara",es:"Gacha • Akihabara",de:"Gacha • Akihabara",fr:"Gacha • Akihabara",pt:"Gacha • Akihabara",ko:"가챠 • 아키하바라"}},{originCode:"SHB-77",hintCollection:"tokyo_pop",text:{ru:"Неон • Сибуя",en:"Neon • Shibuya",tr:"Neon • Shibuya",es:"Neón • Shibuya",de:"Neon • Shibuya",fr:"Néon • Shibuya",pt:"Neon • Shibuya",ko:"네온 • 시부야"}},{originCode:"TKY-84",hintCollection:"tokyo_pop",text:{ru:"Ретро • Токио 84",en:"Retro • Tokyo 84",tr:"Retro • Tokyo 84",es:"Retro • Tokio 84",de:"Retro • Tokio 84",fr:"Rétro • Tokyo 84",pt:"Retrô • Tóquio 84",ko:"레트로 • 도쿄 84"}}],Ei=["dented","dusty","wax_sealed","no_address","inspected"],rt=[{id:"luck",maxLevel:20,baseCost:95,costGrowth:1.56,icon:"clover",name:{ru:"Удача поставок",en:"Supply Luck",tr:"Teslimat Şansı",es:"Suerte de Envíos",de:"Lieferglück",fr:"Chance aux colis",pt:"Sorte nas Entregas",ko:"배송 행운"},desc:{ru:"Выше шанс эпических, легендарных и мифических находок",en:"Higher chance of Epic, Legendary & Mythic drops",tr:"Epik, Efsanevi ve Mitik eşya şansını artırır",es:"Mayor probabilidad de hallazgos épicos, legendarios y míticos",de:"Höhere Chance auf epische, legendäre & mythische Funde",fr:"Plus de chances de trouver Épique, Légendaire et Mythique",pt:"Maior chance de itens Épicos, Lendários e Míticos",ko:"에픽, 전설, 신화 아이템 등장 확률 증가"},milestones:[{level:5,label:{ru:"Заначка в коробке",en:"Hidden cash stash",tr:"Gizli nakit zula",es:"Dinero oculto",de:"Geheimes Bargeld",fr:"Cash caché",pt:"Dinheiro oculto",ko:"상자 속 비상금"}},{level:10,label:{ru:"Шанс апгрейда редкости",en:"Lucky rarity bump",tr:"Şanslı nadirlik artışı",es:"Salto de rareza",de:"Seltenheits-Sprung",fr:"Saut de rareté",pt:"Salto de raridade",ko:"등급 업그레이드"}}]},{id:"xray",maxLevel:10,baseCost:100,costGrowth:1.56,icon:"xray",name:{ru:"Сканер рентгена",en:"X-Ray Scanner",tr:"Röntgen Tarayıcı",es:"Escáner de Rayos X",de:"Röntgen-Scanner",fr:"Scanner rayons X",pt:"Scanner Raio-X",ko:"엑스레이 스캐너"},desc:{ru:"+1 заряд, быстрее зарядка и умные метки на экране рентгена",en:"+1 charge, faster recharge & smart X-Ray scanner readouts",tr:"+1 şarj, hızlı dolum ve akıllı röntgen etiketleri",es:"+1 carga, recarga rápida y lecturas inteligentes de rayos X",de:"+1 Ladung, schnelles Laden & smarte Scanner-Infos",fr:"+1 charge, recharge rapide et infos futées au scanner X",pt:"+1 carga, recarga rápida e dados extras no Raio-X",ko:"충전 +1, 재충전 가속 및 스마트 엑스레이 정보 표시"},milestones:[{level:3,label:{ru:"Метка «НОВЫЙ» в музей",en:"NEW museum tag",tr:"Müze YENİ etiketi",es:"Etiqueta NUEVO museo",de:"NEU-Museumsmarke",fr:"Tag NOUVEAU",pt:"Tag NOVO museu",ko:"박물관 NEW 표시"}},{level:6,label:{ru:"Видно чистку",en:"Shows dirty items",tr:"Kirli eşya görünür",es:"Muestra limpieza",de:"Zeigt Politur",fr:"Voir saleté",pt:"Mostra sujeira",ko:"오염 여부 표시"}},{level:10,label:{ru:"Оценка выгоды",en:"Profit verdict",tr:"Kâr tahmini",es:"Cálculo de ganancia",de:"Gewinn-Check",fr:"Voir profit",pt:"Ver lucro",ko:"수익성 예측"}}]},{id:"charisma",maxLevel:20,baseCost:100,costGrowth:1.56,icon:"mask",name:{ru:"Харизма торговца",en:"Merchant Charisma",tr:"Tüccar Karizması",es:"Carisma Comercial",de:"Händler-Charisma",fr:"Charisme marchand",pt:"Carisma Comercial",ko:"상인의 카리스마"},desc:{ru:"Выше шанс «Легенды» (+35%) и щедрее стартовые цены",en:"Higher “Legend” (+35%) chance & better offers",tr:"“Efsane” (+%35) şansı ve daha yüksek teklifler",es:"Más éxito en «Leyenda» (+35%) y mejores ofertas",de:"Höhere „Legende“-Chance (+35%) & bessere Gebote",fr:"Plus de succès en « Légende » (+35%) et meilleures offres",pt:'Mais sucesso em "Lenda" (+35%) e ofertas melhores',ko:'"전설" (+35%) 성공률 증가 및 제시가 상승'},milestones:[{level:5,label:{ru:"1-й промах без штрафа",en:"1st fail keeps patience",tr:"İlk hata sabır almaz",es:"1.er fallo sin penalización",de:"1. Fehlversuch frei",fr:"1er échec gratuit",pt:"1º erro grátis",ko:"첫 실패 면제"}},{level:10,label:{ru:"+1 терпение и чаевые",en:"+1 patience & tips",tr:"+1 sabır ve bahşiş",es:"+1 paciencia y propina",de:"+1 Geduld & Trinkgeld",fr:"+1 patience & pourboire",pt:"+1 paciência e gorjeta",ko:"인내심 +1 & 팁"}}]},{id:"speed",maxLevel:10,baseCost:85,costGrowth:1.52,icon:"bolt",name:{ru:"Скорость конвейера",en:"Conveyor Speed",tr:"Bant Hızı",es:"Velocidad de Cinta",de:"Bandtempo",fr:"Vitesse du tapis",pt:"Velocidade da Esteira",ko:"컨베이어 속도"},desc:{ru:"Посылки едут быстрее + скидка на покупку коробок",en:"Faster parcel arrival & box purchase discount",tr:"Daha hızlı kargo gelişi ve kutu indirimi",es:"Envíos más rápidos y descuento en cajas",de:"Schnellere Pakete & Rabatt beim Einkauf",fr:"Colis plus rapides et remise sur l'achat des boîtes",pt:"Pacotes mais rápidos e desconto ao comprar caixas",ko:"택배 도착 속도 증가 및 상자 구매 할인"},milestones:[{level:5,label:{ru:"Умная подсветка весов",en:"Smart weight LCD",tr:"Akıllı terazi rengi",es:"Báscula inteligente",de:"Smarte Waagen-LED",fr:"Balance futée",pt:"Balança smart",ko:"스마트 무게 표시"}},{level:10,label:{ru:"4 пропуска: Элитный ящик",en:"4 skips: Elite box",tr:"4 geçiş: Seçkin kutu",es:"4 saltos: Caja élite",de:"4× Weiter: Top-Paket",fr:"4 passés: Colis élite",pt:"4 pulos: Caixa elite",ko:"4회 패스: 고급 상자"}}]},{id:"restore",maxLevel:10,baseCost:110,costGrowth:1.72,icon:"sponge",name:{ru:"Мастерская чистки",en:"Restoration Workshop",tr:"Restorasyon Atölyesi",es:"Taller de Limpieza",de:"Restaurier-Werkstatt",fr:"Atelier de nettoyage",pt:"Oficina de Limpeza",ko:"복원 작업실"},desc:{ru:"Мощнее инструмент, до +125% к цене, чаще апгрейд редкости и авточистка",en:"Better tools, up to +125% value, more rarity upgrades & auto-clean",tr:"Güçlü araçlar, +%125’e kadar değer, daha sık nadirlik artışı ve oto temizlik",es:"Mejor herramienta, hasta +125% de valor, más subidas de rareza y autolimpieza",de:"Besseres Werkzeug, bis +125% Wert, öfter höhere Seltenheit & Auto-Putz",fr:"Meilleurs outils, jusqu'à +125% de valeur, plus de bonus rareté et auto-nettoyage",pt:"Ferramentas melhores, até +125% de valor, mais upgrades de raridade e autolimpeza",ko:"도구 강화, 최대 +125% 가치 상승, 등급 상승 확률 UP 및 자동 복원"},milestones:[{level:3,label:{ru:"Микрофибра",en:"Microfiber",tr:"Mikrofiber",es:"Microfibra",de:"Mikrofaser",fr:"Microfibre",pt:"Microfibra",ko:"극세사 천"}},{level:5,label:{ru:"Авточистка (Ур.10: все)",en:"Auto-clean (Lv.10: all)",tr:"Oto temizlik (Sv.10: tümü)",es:"Autolimpieza (Nv.10: todo)",de:"Auto-Putz (St.10: alle)",fr:"Auto-clean (Nv.10 : tout)",pt:"Autolimpeza (Nv.10: tudo)",ko:"자동 복원 (Lv.10: 전체)"}},{level:7,label:{ru:"Полировщик",en:"Polisher",tr:"Parlatıcı",es:"Pulidora",de:"Polierer",fr:"Polisseuse",pt:"Polidora",ko:"광택기"}}]},{id:"procurement",maxLevel:10,baseCost:120,costGrowth:1.62,icon:"shield",name:{ru:"Контроль качества",en:"Quality Control",tr:"Kalite Kontrol",es:"Control de Calidad",de:"Einkaufskontrolle",fr:"Contrôle qualité",pt:"Controle de Qualidade",ko:"품질 관리"},desc:{ru:"Меньше посылок-пустышек и шанс «двойного дна» (+1 предмет)",en:"Fewer dud parcels & chance of an extra bonus item inside",tr:"Daha az boş kargo ve kutuda +1 ekstra eşya şansı",es:"Menos cajas vacías y opción de +1 objeto extra",de:"Weniger Nieten & Chance auf +1 Bonus-Fund im Paket",fr:"Moins de colis vides et chance de +1 objet bonus",pt:"Menos caixas ruins e chance de +1 item bônus",ko:"꽝 택배 확률 감소 및 추가 보너스 아이템 (+1) 확률"},milestones:[{level:5,label:{ru:"Ломбард 80%",en:"80% wholesale floor",tr:"%80 toptan satış",es:"Reventa al 80%",de:"80% Restankauf",fr:"Revente à 80%",pt:"Revenda a 80%",ko:"도매가 80% 보장"}},{level:10,label:{ru:"0% пустышек",en:"Zero dud boxes",tr:"%0 boş kargo",es:"0% cajas malas",de:"Keine Nieten mehr",fr:"0% colis vides",pt:"0% caixas ruins",ko:"꽝 상자 0%"}}]},{id:"auction",maxLevel:10,baseCost:130,costGrowth:1.64,icon:"gavel",name:{ru:"Аукционный брокер",en:"Auction Broker",tr:"Müzayede Simsarı",es:"Agente de Subastas",de:"Auktionsmakler",fr:"Courtier d'enchères",pt:"Corretor de Leilões",ko:"경매 브로커"},desc:{ru:"Выше стартовая ставка и азартнее торги на аукционе",en:"Higher opening bids & fiercer bidding wars in Auctions",tr:"Müzayedede daha yüksek açılış ve hızlı teklifler",es:"Pujas iniciales más altas y Subastas más intensas",de:"Höhere Startgebote & hitzigere Auktionen",fr:"Mises de départ plus hautes et enchères plus intenses",pt:"Lances iniciais maiores e disputas intensas no Leilão",ko:"경매 시작가 상승 및 더욱 치열한 입찰 경쟁"},milestones:[{level:4,label:{ru:"4-й участник торгов",en:"4th bidder",tr:"4. katılımcı",es:"4.º postor",de:"4. Bieter",fr:"4e enchérisseur",pt:"4º comprador",ko:"4번째 입찰자"}},{level:7,label:{ru:"Редкие бесплатно",en:"Free for Rare+",tr:"Nadir+ ücretsiz",es:"Gratis desde Raro+",de:"Gratis ab Selten+",fr:"Gratuit dès Rare+",pt:"Grátis em Raro+",ko:"희귀+ 무료 경매"}}]},{id:"collector",maxLevel:10,baseCost:125,costGrowth:1.62,icon:"compass",name:{ru:"Каталог коллекционера",en:"Collector’s Catalog",tr:"Koleksiyon Kataloğu",es:"Catálogo de Museo",de:"Sammlerkatalog",fr:"Catalogue du musée",pt:"Catálogo do Museu",ko:"컬렉터 도감"},desc:{ru:"Чаще выпадают новые экспонаты для музея и быстрее Золотой ящик",en:"Higher chance of missing Museum items & faster Golden Box",tr:"Eksik müze eşyası şansını artırır ve Altın Kutu süresini kısaltır",es:"Más piezas nuevas para el museo y Caja Dorada más frecuente",de:"Öfter fehlende Museumsstücke & schnellere Gold-Box",fr:"Plus de pièces inédites pour le musée et Boîte dorée plus vite",pt:"Mais itens novos para o museu e Caixa Dourada mais rápida",ko:"미보유 박물관 전시품 등장률 증가 및 황금 상자 가속"},milestones:[{level:5,label:{ru:"Чаще ценители",en:"More fan buyers",tr:"Daha sık koleksiyoncu",es:"Más fans de categoría",de:"Öfter Lieblingskäufer",fr:"Plus de passionnés",pt:"Mais clientes fãs",ko:"단골 마니아 증가"}},{level:10,label:{ru:"Золотой ящик ×1,6 чаще",en:"Golden Box 1.6× faster",tr:"Altın Kutu 1,6× hızlı",es:"Caja Dorada 1,6× rápida",de:"Gold-Box 1,6× öfter",fr:"Boîte dorée ×1,6",pt:"Caixa Dourada ×1,6",ko:"황금 상자 1.6× 가속"}}]},{id:"managers",maxLevel:20,baseCost:120,costGrowth:1.56,icon:"manager",name:{ru:"Управляющие склада",en:"Warehouse Managers",tr:"Depo Yöneticileri",es:"Gerentes de Almacén",de:"Lagerleiter",fr:"Gérants d'entrepôt",pt:"Gerentes do Depósito",ko:"창고 매니저"},desc:{ru:"Пассивный доход оффлайн + смены прямо во время игры",en:"Passive offline income + live shift payouts while playing",tr:"Çevrimdışı pasif gelir + oyundayken düzenli vardiya kazancı",es:"Ingresos pasivos offline + pagos en vivo mientras juegas",de:"Passives Offline-Einkommen + Live-Schichtbonus im Spiel",fr:"Revenus passifs hors ligne + primes en direct en jeu",pt:"Renda passiva offline + bônus de turno enquanto joga",ko:"오프라인 방치 수익 + 플레이 중 실시간 근무 수당"},milestones:[{level:1,label:{ru:"Выплата каждые 5 мин",en:"Live payout every 5m",tr:"5 dk’da canlı kazanç",es:"Pago en vivo cada 5m",de:"Live-Bonus alle 5 Min",fr:"Prime toutes les 5 min",pt:"Bônus ao vivo (5 min)",ko:"5분마다 실시간 수익"}},{level:10,label:{ru:"Оффлайн до 24 часов",en:"24h offline cap",tr:"24 saat çevrimdışı",es:"Hasta 24h offline",de:"24h Offline-Limit",fr:"Max 24h hors ligne",pt:"Até 24h offline",ko:"최대 24시간 방치"}}]}];function Ri(e,t){const i=rt.find(o=>o.id===e);if(t>=15){const o=i.baseCost*Math.pow(i.costGrowth,14);return Math.round(o*3.5*Math.pow(2.75,t-15)/1e3)*1e3}return Math.round(i.baseCost*Math.pow(i.costGrowth,t))}const qe=[{day:1,coins:120,xrayCharges:1},{day:2,coins:220,xrayCharges:2},{day:3,coins:380,xrayCharges:2},{day:4,coins:620,xrayCharges:3},{day:5,coins:1e3,xrayCharges:3},{day:6,coins:1600,xrayCharges:4},{day:7,coins:2600,xrayCharges:5,freeGolden:!0}],Bo=60,Fo=3e4,Ao=5e3,Do=10,_i="1.3.10";function dt(e){return e<=0?"0":e===1?"1":e===2?"2":e<=5?"3_5":e<=10?"6_10":e<=25?"11_25":"26_plus"}function De(e){return Math.round(e*10)/10}function ht(e,t){const i=e.length;if(i===0)return 0;if(i===1)return e[0];const o=(i-1)*t,r=Math.floor(o),a=Math.min(i-1,Math.ceil(o));if(r===a)return e[r];const l=o-r;return e[r]+(e[a]-e[r])*l}function Lo(e){A.trackEvent("performance_sample",e)}class Eo{constructor(){S(this,"started",!1);S(this,"windowStartTs",0);S(this,"lastFrameTs",null);S(this,"activeMs",0);S(this,"frameTimes",[]);S(this,"framesOver50",0);S(this,"framesOver100",0);S(this,"framesOver250",0);S(this,"framesOver500",0);S(this,"framesOver1000",0);S(this,"jsErrorCount",0);S(this,"unhandledRejectionCount",0);S(this,"reportedClientErrors",0);S(this,"longTaskSupported",!1);S(this,"longTaskCount",0);S(this,"longTaskTotalMs",0);S(this,"longTaskMaxMs",0);S(this,"onFrame",t=>{if(!this.started)return;if(this.windowStartTs===0&&(this.windowStartTs=t),!(!document.hidden&&A.isActiveGameplay))this.lastFrameTs=null;else if(this.lastFrameTs===null)this.lastFrameTs=t;else{const o=t-this.lastFrameTs;this.lastFrameTs=t,Number.isFinite(o)&&o>0&&(this.activeMs+=o,this.frameTimes.push(o),o>50&&(this.framesOver50+=1),o>100&&(this.framesOver100+=1),o>250&&(this.framesOver250+=1),o>500&&(this.framesOver500+=1),o>1e3&&(this.framesOver1000+=1))}t-this.windowStartTs>=Fo&&this.flushWindow(t),requestAnimationFrame(this.onFrame)})}start(){if(this.started||typeof window>"u"||typeof performance>"u")return;this.started=!0,this.resetWindow(0,!0);const t=()=>{this.lastFrameTs=null};document.addEventListener("visibilitychange",t),window.addEventListener("pagehide",t),window.addEventListener("blur",t),A.onLifecycle({onPause:t,onResume:t}),window.addEventListener("error",i=>{this.jsErrorCount+=1,this.emitClientError("js_error",i.message||String(i.error||"error"),i.filename,i.lineno)}),window.addEventListener("unhandledrejection",i=>{this.unhandledRejectionCount+=1;const o=i.reason,r=o instanceof Error?o.message:typeof o=="string"?o:String(o||"rejection");this.emitClientError("rejection",r)}),this.initLongTaskObserver(),requestAnimationFrame(this.onFrame)}emitClientError(t,i,o,r){if(this.reportedClientErrors>=5)return;this.reportedClientErrors+=1;const a=i.replace(/https?:\/\/[^\s)]+/g,d=>{try{return new URL(d).pathname.split("/").pop()||"url"}catch{return"url"}}).replace(/\s+/g," ").trim().slice(0,64)||t;let l="";o&&(l=`${o.split("?")[0].split("#")[0].split("/").pop()||""}${r?`:${r}`:""}`.slice(0,48));const n={kind:t,msg:a,build_version:_i};l&&(n.src=l),A.trackEvent("client_error",n)}initLongTaskObserver(){if(typeof PerformanceObserver>"u")return;const t=PerformanceObserver.supportedEntryTypes;if(!(!Array.isArray(t)||!t.includes("longtask")))try{new PerformanceObserver(o=>{if(!(document.hidden||!A.isActiveGameplay))for(const r of o.getEntries()){const a=r.duration;!Number.isFinite(a)||a<=0||(this.longTaskCount+=1,this.longTaskTotalMs+=a,a>this.longTaskMaxMs&&(this.longTaskMaxMs=a))}}).observe({type:"longtask",buffered:!1}),this.longTaskSupported=!0}catch{this.longTaskSupported=!1}}resetWindow(t,i){this.windowStartTs=t,this.activeMs=0,this.frameTimes.length=0,this.framesOver50=0,this.framesOver100=0,this.framesOver250=0,this.framesOver500=0,this.framesOver1000=0,i&&(this.jsErrorCount=0,this.unhandledRejectionCount=0),this.longTaskCount=0,this.longTaskTotalMs=0,this.longTaskMaxMs=0}flushWindow(t){const i=Math.max(0,Math.round(t-this.windowStartTs)),o=this.frameTimes.length;let r=!1;if(o>=Do&&this.activeMs>=Ao){const a=this.frameTimes.slice().sort((s,m)=>s-m),l=ht(a,.5),n=ht(a,.9),d=ht(a,.95),h=ht(a,.99),c=a[a.length-1]??0,f=Math.min(240,De(o*1e3/Math.max(1,this.activeMs))),y=Math.min(240,De(1e3/Math.max(1,n))),k={target_fps:Bo,window_ms:i,active_ms:Math.round(this.activeMs),frame_count:o,fps_avg:f,fps_p10:y,frame_time_p50_ms:De(l),frame_time_p95_ms:De(d),frame_time_p99_ms:De(h),frame_time_max_ms:De(c),frames_over_50ms:this.framesOver50,frames_over_100ms:this.framesOver100,frames_over_250ms:this.framesOver250,frames_over_500ms:this.framesOver500,frames_over_1000ms:this.framesOver1000,js_error_count:this.jsErrorCount,unhandled_rejection_count:this.unhandledRejectionCount};this.longTaskSupported&&(k.long_task_count=this.longTaskCount,k.long_task_total_ms=De(this.longTaskTotalMs),k.long_task_max_ms=De(this.longTaskMaxMs));const u=performance.memory?.usedJSHeapSize;typeof u=="number"&&Number.isFinite(u)&&u>0&&(k.memory_used_mb=De(u/(1024*1024)),k.memory_measurement_supported=!0,k.memory_measurement_type="js_heap_used"),Lo(k),r=!0}this.resetWindow(t,r)}}class Ro{constructor(){S(this,"readyAt",0);S(this,"sentTutorialSteps",new Set);S(this,"stepStartedAt",new Map);S(this,"lastTrackedPhaseKey","");S(this,"perfMonitor",new Eo)}markReady(){this.readyAt===0&&(this.readyAt=typeof performance<"u"?performance.now():Date.now()),this.perfMonitor.start()}trackTutorialStep(t,i){if(this.sentTutorialSteps.has(t))return;this.sentTutorialSteps.add(t);const o=typeof performance<"u"?performance.now():Date.now(),r=this.readyAt>0?Math.min(3600,Math.max(0,Math.round((o-this.readyAt)/1e3))):0;A.trackEvent("tutorial_step",{step_id:t,step_index:i,elapsed_sec:r,build_version:_i})}trackProgressionStart(t,i,o,r){const a=`${r}:${t}`;if(a===this.lastTrackedPhaseKey)return;this.lastTrackedPhaseKey=a;const l=typeof performance<"u"?performance.now():Date.now();this.stepStartedAt.set(t,l),t==="conveyor"&&this.stepStartedAt.set("parcel_cycle",l),A.trackEvent("progression_started",{step_id:t,step_index:i,parcel_tier:o.parcelTier,location_id:o.locationId,parcel_bucket:dt(o.parcelsOpened),tutorial_done:o.tutorialDone})}trackProgressionComplete(t,i,o,r){const a=typeof performance<"u"?performance.now():Date.now(),l=t==="conveyor_buy"?"conveyor":t,n=this.stepStartedAt.get(l),d=n!==void 0?Math.min(3600,Math.max(0,Math.round((a-n)/1e3))):0;this.stepStartedAt.delete(l);const h={step_id:t,step_index:i,parcel_tier:o.parcelTier,location_id:o.locationId,parcel_bucket:dt(o.parcelsOpened),duration_sec:d};r&&(h.outcome=r),A.trackEvent("progression_completed",h)}trackMilestone(t,i,o,r){A.trackEvent("milestone_reached",{milestone_id:t,target_id:i,location_id:o,parcel_bucket:dt(r)})}trackTabOpened(t,i){A.trackEvent("ui_tab_opened",{tab_id:t,parcel_bucket:dt(i)})}}const J=new Ro,_o=3,Ho=75,Hi=35,Go=1.25,Io=72e5,ri=3e5,Oo=Ut.map(e=>({setBonusPct:e.setBonusPct,itemIds:ge.filter(t=>t.collection===e.id).map(t=>t.id)}));function We(e){return _o+e.upgrades.xray}function ai(e){return Math.max(30,Math.round(Ho-e.upgrades.xray*4.5))*1e3}function Vo(e){return e.upgrades.xray>=3}function Wo(e){return e.upgrades.xray>=6}function qo(e){return e.upgrades.xray>=10}function No(e,t=Date.now()){return(e.boosters?.happyHourUntil||0)>t}function Ko(e,t=Date.now()){const i=(e.boosters?.happyHourUntil||0)-t;return i>0?Math.ceil(i/1e3):0}function st(e){const t=new Set(e);let i=t.size*1,o=0;for(const r of Oo)r.itemIds.length>0&&r.itemIds.every(a=>t.has(a))&&(o++,i+=r.setBonusPct);return{multiplier:1+i/100,totalPct:Math.round(i*10)/10,completedSets:o}}function Uo(e){const t=ae(e.currentLocation),i=st(e.collectionIds),o=No(e)?Go:1,r=A.hasPurchase("vip_pass")?1.25:1;return Math.max(1,t.valueMultiplier*i.multiplier*o*r)}function Gi(e,t){const i=Ge[e.templateId];let o=1;i&&e.rarity!==i.rarity&&(o=It[e.rarity].multiplier/It[i.rarity].multiplier);const r=e.restored?1+e.restoreBonusPct/100:1,a=e.authenticStamp?e.rarityUpgraded?1.12:1.25:1;return Math.round(e.baseValue*o*r*a*Uo(t))}function zo(e,t){const i=Gi(e,t),o=e.isDirty?1+er(t)*.8/100:1,r=xo(e.rarity,t)?1.4+(t.upgrades.auction||0)*.035:1.08+Math.min(20,t.upgrades.charisma||0)*.016;return Math.round(i*o*r)}function Ja(e,t,i){const o=Ge[e.templateId],r=Gi(e,i),a=!!(o&&t.favoriteCollections.includes(o.collection)),l=1+i.upgrades.charisma*.018,n=a?1.16:1,d=.96+Math.random()*.08;return{offer:Math.max(10,Math.round(r*t.startOfferMult*n*l*d)),isFavorite:a}}function xa(e){let t=0;return e.upgrades.charisma>=10&&(t+=1),A.hasPurchase("master_pass")&&(t+=1),t}function el(e){return e.upgrades.charisma>=5}function tl(e){return e.upgrades.charisma>=10?1.1:1}function il(e){return(e.upgrades.procurement||0)>=5?.8:.65}function ol(e,t,i){const o=i.upgrades.charisma*.02,r=.8-e.greedFactor*.35-t*.28+o;return Math.max(.12,Math.min(.92,r))}function rl(e,t){const i=t.upgrades.charisma*.028,o=.38-e.greedFactor*.2+i;return Math.max(.22,Math.min(.85,o))}function Ii(e){return Math.max(.7,1-e.upgrades.speed*.025)}function Oi(e){const t=ae(e),i=Object.entries(t.parcelWeights).filter(([,o])=>o>0);return i.length===0?"cardboard":i.reduce((o,r)=>pe[r[0]].basePrice<pe[o[0]].basePrice?r:o)[0]}function Ot(e){const t=ae(e.currentLocation),i=Oi(e.currentLocation),o=Ii(e);return Math.max(Hi,Math.round(pe[i].basePrice*t.costMultiplier*o*.95))}function Zo(e){return e.upgrades.speed>=5}function jo(e){return e.upgrades.speed>=10}function Xo(e,t){const i=e.upgrades.procurement||0;if(i>=10)return 0;const o=t?pe[t].dudChance:.18;return o<=0?0:Math.max(.015,o*(1-i*.09))}function Yo(e){return Math.min(.35,(e.upgrades.procurement||0)*.035)}function Qo(e){return Math.min(.45,(e.upgrades.collector||0)*.045)}function Ft(e){const t=e.upgrades.collector||0,i=A.hasPurchase("vip_pass")?.5:1;return Math.round(24e4/(1+t*.06)*i)}function Jo(e){return(e.missionStats?.auctions||0)>0?!1:e.parcelsOpened>=2||Mt(e)?.id==="first_auction"}function xo(e,t){if(Jo(t))return!0;const o=(t.upgrades.auction||0)>=7||A.hasPurchase("vip_pass")?1:2;return Se.indexOf(e)>=o}function al(e){const t=e.upgrades.auction||0;return{startMult:.9+t*.015,bidderCount:t>=4?4:3,minJump:1.055+t*.002,maxJump:1.11+t*.0025,tickIntervalMs:Math.max(600,690-t*9)}}function er(e){return 45+(e.upgrades.restore||0)*8}function ll(e){const t=A.hasPurchase("master_pass")?.2:0,i=t>0?.85:.5;return Math.min(i,.22+e.upgrades.luck*.01+(e.upgrades.restore||0)*.016+t)}function sl(e){return 33+(e.upgrades.restore||0)*2.2}function nl(e){const t=e.upgrades.restore||0;return t>=7?3:t>=3?2:1}function dl(e,t){if(A.hasPurchase("master_pass"))return!0;const i=t.upgrades.restore||0;return i<5?!1:i>=10?!0:i>=9?e.rarity!=="legendary"&&e.rarity!=="mythic":i>=7?e.rarity==="common"||e.rarity==="rare":e.rarity==="common"}function zt(e){let t=ae(e.currentLocation);for(const i of e.unlockedLocations){const o=ae(i);o.valueMultiplier>t.valueMultiplier&&(t=o)}return t}function Vi(e,t){const i=qe[(e%qe.length+qe.length)%qe.length],o=zt(t),r=st(t.collectionIds),a=o.rarityBonus+(t.upgrades.luck||0)*.065,l=o.cityId==="tokyo"?1.65:1,n=(1+a*1.9+a*a*1.15)*l,d=Math.round(i.coins*o.valueMultiplier*r.multiplier*n/10)*10;return{day:i.day,coins:Math.max(i.coins,d),xrayCharges:i.xrayCharges,freeGolden:!!i.freeGolden}}function Zt(e){const t=e.upgrades.managers;if(t<=0)return 0;const i=zt(e).valueMultiplier,o=st(e.collectionIds),r=A.hasPurchase("vip_pass")?2:1;return .85*(t<=15?Math.pow(1.34,t-1):Math.pow(1.34,14)*Math.pow(1.24,t-15))*i*o.multiplier*r}function li(e,t){if(e.upgrades.managers<=0||!Number.isFinite(e.lastSeenAt)||!Number.isFinite(t))return 0;const i=Math.floor((t-e.lastSeenAt)/1e3);if(i<45)return 0;const o=e.upgrades.managers>=10?24:12,r=Math.min(i,o*3600),a=Zt(e);return Math.max(15,Math.round(r/60*a))}function tr(e){const t=e.upgrades.managers;if(t<1)return 0;const i=Zt(e),o=zt(e),r=st(e.collectionIds),a=A.hasPurchase("vip_pass")?2:1,l=o.cityId==="tokyo"?1.2:1,n=Math.round((50+t*32)*o.valueMultiplier*r.multiplier*(1+o.rarityBonus*2.2)*l*a);return Math.max(n,Math.round(i*15))}const ir=["student","collector","grandma","blogger","businessman","agent","dj","jeweler","curator","professor","gamer","mechanic","captain","baroness","yuki","mika","kenji"],or="lpe_save_v1",rr=6e5,si=4e3,ar=new Set(Ye.map(e=>e.id)),lr=new Set(["unbox","restore","trade"]),sr=new Set(Se),nr=new Set(Ei),dr=new Set(ir),hr=new Set(["glass","metal","ticking","rustle","mystery"]),Le=Object.fromEntries(rt.map(e=>[e.id,e.maxLevel])),St=999;function x(e,t,i=0,o=999){return typeof e!="number"||!Number.isFinite(e)?t:Math.max(i,Math.min(o,Math.floor(e)))}function At(e,t,i){if(typeof e!="number"||!Number.isFinite(e)||e<=0)return t;const o=Math.round(e);return i!==void 0?Math.min(i,o):o}function Wi(){return{happyHourUntil:0}}function cr(e){const t=Wi();if(!e||typeof e!="object")return t;const i=e;return{happyHourUntil:typeof i.happyHourUntil=="number"&&Number.isFinite(i.happyHourUntil)?Math.max(0,Math.round(i.happyHourUntil)):0}}function ot(){return{auctions:0,xrays:0,heavyBoxes:0}}function ur(e){const t=ot();if(!e||typeof e!="object")return t;const i=e;return{auctions:x(i.auctions,0,0,1e6),xrays:x(i.xrays,0,0,1e6),heavyBoxes:x(i.heavyBoxes,0,0,1e6)}}function kr(e,t){if(!e||typeof e!="object")return null;const i=e;if(typeof i.itemUid!="string"||!t.has(i.itemUid)||typeof i.customerId!="string"||!dr.has(i.customerId))return null;const o=x(i.maxPatience,3,1,12);return{itemUid:i.itemUid,customerId:i.customerId,offer:x(i.offer,10,10,1e9),isFavorite:!!i.isFavorite,patience:x(i.patience,o,0,o),maxPatience:o,raiseAttempts:x(i.raiseAttempts,0,0,50),legendUsed:!!i.legendUsed,legendSucceeded:!!i.legendSucceeded,firstMissShieldReady:!!i.firstMissShieldReady,customerLeft:!!i.customerLeft,callbackUsed:!!i.callbackUsed}}function fr(e){if(!e||typeof e!="object")return null;const t=e;if(typeof t.phase!="string"||!lr.has(t.phase))return null;const i=t.parcel;if(!i||typeof i!="object"||typeof i.tier!="string"||!(i.tier in pe)||!Array.isArray(i.items)||i.items.length===0)return null;const o=[];for(let h=0;h<i.items.length;h++){const c=i.items[h];if(!c||typeof c!="object"||typeof c.templateId!="string")continue;const f=Ge[c.templateId];if(!f)continue;const y=typeof c.rarity=="string"&&sr.has(c.rarity)?c.rarity:f.rarity;o.push({uid:typeof c.uid=="string"&&c.uid?c.uid:`itm_restored_${h}`,templateId:f.id,rarity:y,baseValue:x(c.baseValue,f.baseValue,1,1e7),isDirty:!!c.isDirty,isMystery:!!c.isMystery,guaranteedStamp:!!c.guaranteedStamp,restored:!!c.restored,restoreSkipped:!!c.restoreSkipped||void 0,restoreBonusPct:x(c.restoreBonusPct,0,0,300),authenticStamp:!!c.authenticStamp,rarityUpgraded:!!c.rarityUpgraded,soldPrice:typeof c.soldPrice=="number"&&Number.isFinite(c.soldPrice)?Math.max(0,Math.round(c.soldPrice)):void 0,duelScore:typeof c.duelScore=="number"&&Number.isFinite(c.duelScore)&&c.duelScore>0?Math.round(c.duelScore):void 0})}if(o.length===0)return null;const r=vt[0],a=i.stickerText&&typeof i.stickerText=="object"&&typeof i.stickerText.ru=="string"&&typeof i.stickerText.en=="string",l={uid:typeof i.uid=="string"&&i.uid?i.uid:"pcl_restored",tier:i.tier,price:x(i.price,0,0,1e8),weightKg:typeof i.weightKg=="number"&&Number.isFinite(i.weightKg)&&i.weightKg>0?Math.min(99,Math.round(i.weightKg*10)/10):1.2,stickerText:a?i.stickerText:r.text,originCode:typeof i.originCode=="string"&&i.originCode?i.originCode:r.originCode,conditionId:typeof i.conditionId=="string"&&nr.has(i.conditionId)?i.conditionId:"dented",rattle:typeof i.rattle=="string"&&hr.has(i.rattle)?i.rattle:"rustle",isGoldenFree:!!i.isGoldenFree||i.tier==="golden",dailyChallengeDate:typeof i.dailyChallengeDate=="string"&&/^\d{4}-\d{2}-\d{2}$/.test(i.dailyChallengeDate)?i.dailyChallengeDate:void 0,duelSeed:typeof i.duelSeed=="string"&&/^[a-z0-9]{2,12}$/i.test(i.duelSeed)?i.duelSeed.toLowerCase():void 0,duelTargetScore:typeof i.duelTargetScore=="number"&&Number.isFinite(i.duelTargetScore)&&i.duelTargetScore>0?Math.min(99999999,Math.round(i.duelTargetScore)):void 0,hiddenStashCoins:x(i.hiddenStashCoins,0,0,1e7),unboxed:!!i.unboxed,items:o,xrayRevealed:!!i.xrayRevealed},n=new Set(o.map(h=>h.uid)),d=kr(t.tradeState,n);return{phase:t.phase,parcel:l,tradeState:d}}function ni(){return Tt()}function at(e=Date.now()){const t=new Date(e),i=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())),o=i.getUTCDay()||7;i.setUTCDate(i.getUTCDate()+4-o);const r=new Date(Date.UTC(i.getUTCFullYear(),0,1)),a=Math.ceil(((i.getTime()-r.getTime())/864e5+1)/7);return`${i.getUTCFullYear()}-W${String(a).padStart(2,"0")}`}function hl(e=Date.now()){const t=new Date(e),i=t.getUTCDay(),o=i===0?1:8-i,r=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+o,0,0,0,0);return Math.max(0,r-e)}function $t(){const e=Date.now();return{money:220,totalEarned:220,weeklyEarned:0,weeklyEarnedWeek:at(e),parcelsOpened:0,currentLocation:"garage",unlockedLocations:["garage"],upgrades:{luck:0,xray:0,charisma:0,speed:0,managers:0,restore:0,procurement:0,auction:0,collector:0},boosters:Wi(),collectionIds:[],xrayCharges:3,lastXrayRegenAt:e,lastSeenAt:e,dailyStreak:0,lastDailyClaimDate:"",tutorialStep:0,muted:!1,goldenEventNextAt:e+15e4,pendingGoldenCrates:0,pendingOfflineCoins:0,missionStep:0,missionStats:ot(),activeSession:null}}function ct(e){const t=$t();if(!e||typeof e!="object")return t;const i=e,o=Date.now(),r=Array.isArray(i.unlockedLocations)?i.unlockedLocations.filter(m=>typeof m=="string"&&ar.has(m)):[],a=new Set(["garage",...r]),l=[...a],n=typeof i.currentLocation=="string"&&a.has(i.currentLocation)?i.currentLocation:"garage",d=i.upgrades&&typeof i.upgrades=="object"?i.upgrades:{},h={luck:x(d.luck,0,0,Le.luck),xray:x(d.xray,0,0,Le.xray),charisma:x(d.charisma,0,0,Le.charisma),speed:x(d.speed,0,0,Le.speed),managers:x(d.managers,0,0,Le.managers),restore:x(d.restore,0,0,Le.restore),procurement:x(d.procurement,0,0,Le.procurement),auction:x(d.auction,0,0,Le.auction),collector:x(d.collector,0,0,Le.collector)},c=Array.isArray(i.collectionIds)?[...new Set(i.collectionIds.filter(m=>typeof m=="string"&&!!Ge[m]))]:[],f=i.boosters&&typeof i.boosters=="object"?x(i.boosters.auctionTickets,0,0,15):0,y=x(i.xrayCharges,t.xrayCharges,0,St),k=at(o),s=(typeof i.weeklyEarnedWeek=="string"?i.weeklyEarnedWeek:"")===k&&typeof i.weeklyEarned=="number"&&Number.isFinite(i.weeklyEarned)?Math.max(0,Math.round(i.weeklyEarned)):0;return{money:typeof i.money=="number"&&Number.isFinite(i.money)?Math.max(0,Math.round(i.money)):t.money,totalEarned:typeof i.totalEarned=="number"&&Number.isFinite(i.totalEarned)?Math.max(0,Math.round(i.totalEarned)):t.totalEarned,weeklyEarned:s,weeklyEarnedWeek:k,parcelsOpened:typeof i.parcelsOpened=="number"&&Number.isFinite(i.parcelsOpened)?Math.max(0,Math.floor(i.parcelsOpened)):t.parcelsOpened,currentLocation:n,unlockedLocations:l,upgrades:h,boosters:cr(i.boosters),collectionIds:c,xrayCharges:Math.min(St,y+f*2),lastXrayRegenAt:At(i.lastXrayRegenAt,o,o),lastSeenAt:At(i.lastSeenAt,o,o),dailyStreak:x(i.dailyStreak,0,0,qe.length-1),lastDailyClaimDate:typeof i.lastDailyClaimDate=="string"?i.lastDailyClaimDate:"",tutorialStep:x(i.tutorialStep,0,0,3),muted:!!i.muted,goldenEventNextAt:At(i.goldenEventNextAt,t.goldenEventNextAt,o+864e5),pendingGoldenCrates:x(i.pendingGoldenCrates,0,0,20),pendingOfflineCoins:x(i.pendingOfflineCoins,0,0,1e9),missionStep:x(i.missionStep,0,0,wt.length),missionStats:ur(i.missionStats),activeSession:fr(i.activeSession)}}function yr(e,t){const i=k=>Object.values(k.upgrades).reduce((u,s)=>u+s,0),o=k=>[k.totalEarned,k.collectionIds.length,k.unlockedLocations.length,i(k),k.parcelsOpened,k.lastSeenAt],r=o(e),a=o(t);let l=!0;for(let k=0;k<r.length;k++)if(r[k]!==a[k]){l=r[k]>a[k];break}const n=l?e:t,d=l?t:e,h={...n.upgrades};for(const k of Object.keys(h))h[k]=Math.max(n.upgrades[k],d.upgrades[k]);const c=at(),f=n.weeklyEarnedWeek===c&&n.weeklyEarned||0,y=d.weeklyEarnedWeek===c&&d.weeklyEarned||0;return{...n,totalEarned:Math.max(n.totalEarned,d.totalEarned),weeklyEarned:Math.max(f,y),weeklyEarnedWeek:c,parcelsOpened:Math.max(n.parcelsOpened,d.parcelsOpened),tutorialStep:Math.max(n.tutorialStep,d.tutorialStep),lastSeenAt:Math.max(n.lastSeenAt,d.lastSeenAt),xrayCharges:Math.min(St,Math.max(n.xrayCharges,d.xrayCharges)),pendingGoldenCrates:Math.min(20,Math.max(n.pendingGoldenCrates,d.pendingGoldenCrates)),pendingOfflineCoins:Math.min(1e9,Math.max(n.pendingOfflineCoins,d.pendingOfflineCoins)),boosters:{happyHourUntil:Math.max(n.boosters.happyHourUntil,d.boosters.happyHourUntil)},activeSession:n.activeSession??d.activeSession??null,unlockedLocations:[...new Set([...n.unlockedLocations,...d.unlockedLocations])],collectionIds:[...new Set([...n.collectionIds,...d.collectionIds])],upgrades:h,missionStep:Math.max(n.missionStep||0,d.missionStep||0),missionStats:{auctions:Math.max(n.missionStats?.auctions||0,d.missionStats?.auctions||0),xrays:Math.max(n.missionStats?.xrays||0,d.missionStats?.xrays||0),heavyBoxes:Math.max(n.missionStats?.heavyBoxes||0,d.missionStats?.heavyBoxes||0)}}}class mr{constructor(){S(this,"data",$t());S(this,"goldenEventReady",!1);S(this,"loaded",!1);S(this,"listeners",new Set);S(this,"saveTimer",null);S(this,"cloudFlushTimer",null);S(this,"cloudDirty",!1);S(this,"hasPendingProgress",!1);S(this,"lastCloudSaveAt",0);S(this,"lastSubmittedScore",0);S(this,"lastScoreSubmitAt",0);S(this,"lastOnlinePayoutAt",Date.now());S(this,"lastHappyHourActive",!1)}get pendingOfflineCoins(){return this.data.pendingOfflineCoins}getLocalSaveKey(){return`${or}_${A.getStorageScope()}`}readScopedLocalSave(){try{const t=localStorage.getItem(this.getLocalSaveKey());if(t)return JSON.parse(t)}catch{return null}return null}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){this.listeners.forEach(t=>t())}addWeeklyEarned(t){const i=Math.max(0,Math.round(t));if(i<=0)return;const o=at();this.data.weeklyEarnedWeek!==o&&(this.data.weeklyEarnedWeek=o,this.data.weeklyEarned=0),this.data.weeklyEarned=Math.min(999999999,(this.data.weeklyEarned||0)+i)}getWeeklyEarned(){const t=at();return this.data.weeklyEarnedWeek!==t?0:Math.max(0,Math.floor(this.data.weeklyEarned||0))}maybeSubmitScore(t=!1){if(!this.loaded)return;const i=Math.max(0,Math.floor(this.data.totalEarned)),o=this.getWeeklyEarned();if(i<=this.lastSubmittedScore&&o<=0)return;const r=Date.now();!t&&r-this.lastScoreSubmitAt<rr||(this.lastScoreSubmitAt=r,i>this.lastSubmittedScore&&A.submitWealthScore(i,t).then(a=>{a&&i>this.lastSubmittedScore&&(this.lastSubmittedScore=i)}),o>0&&A.submitWeeklyWealthScore(o,t))}async load(){const t=this.readScopedLocalSave(),i=await A.loadCloudData();i&&t?this.data=yr(ct(i),ct(t)):i?this.data=ct(i):t?this.data=ct(t):this.data=$t();const o=Date.now(),r=li(this.data,o);r>0&&(this.data.pendingOfflineCoins=Math.min(1e9,this.data.pendingOfflineCoins+r)),this.data.lastSeenAt=o,this.lastOnlinePayoutAt=o,this.lastHappyHourActive=this.data.boosters.happyHourUntil>o;const a=this.regenXrayCharges(o,!1),l=!!(i&&t);this.loaded=!0,K.setUserMuted(!!this.data.muted),(r>0||a||l)&&this.saveSoon(),this.emit()}claimOfflineCoins(t=1){const i=this.data.pendingOfflineCoins;if(i<=0)return 0;const o=Math.max(0,Math.round(i*t));return this.data.pendingOfflineCoins=0,this.data.money+=o,this.data.totalEarned+=o,this.addWeeklyEarned(o),this.saveNow(!0),this.maybeSubmitScore(!1),this.emit(),o}checkBackgroundReturnOffline(){if(!this.loaded)return 0;const t=Date.now(),i=li(this.data,t);let o=!1;return i>0&&(this.data.pendingOfflineCoins=Math.min(1e9,this.data.pendingOfflineCoins+i),this.data.lastSeenAt=t,this.lastOnlinePayoutAt=t,o=!0),this.regenXrayCharges(t,!1)&&(o=!0),o&&(this.saveNow(!1),this.emit()),this.data.pendingOfflineCoins}tick(){if(typeof document<"u"&&document.hidden||A.isPaused)return;const t=Date.now();this.loaded&&t-this.data.lastSeenAt>=45e3&&this.checkBackgroundReturnOffline();let i=!1;this.regenXrayCharges(t,!0)&&(i=!0),!this.goldenEventReady&&t>=this.data.goldenEventNextAt&&this.data.parcelsOpened>=4&&(this.goldenEventReady=!0,i=!0);const o=this.data.boosters.happyHourUntil>t;o!==this.lastHappyHourActive&&(this.lastHappyHourActive=o,o||(this.data.boosters.happyHourUntil=0,this.saveSoon()),i=!0),this.data.lastSeenAt=t,i&&this.emit()}collectOnlineManagerTick(){const t=tr(this.data);if(t<=0)return this.lastOnlinePayoutAt=Date.now(),0;const i=Date.now();return i-this.lastOnlinePayoutAt<ri?0:(this.lastOnlinePayoutAt=i,this.addMoney(t),t)}regenXrayCharges(t,i=!0){if(A.hasPurchase("unlimited_xray")){const l=We(this.data);return this.data.xrayCharges<l?(this.data.xrayCharges=l,!0):!1}const o=We(this.data);if(this.data.xrayCharges>=o)return this.data.lastXrayRegenAt=t,!1;const r=ai(this.data),a=t-this.data.lastXrayRegenAt;if(a>=r){const l=Math.floor(a/r);return this.data.xrayCharges=Math.min(o,this.data.xrayCharges+l),this.data.lastXrayRegenAt=t-a%r,i&&this.saveSoon(),!0}return!1}getXrayNextRegenSec(){if(A.hasPurchase("unlimited_xray"))return 0;const t=We(this.data);if(this.data.xrayCharges>=t)return 0;const i=ai(this.data),o=Math.max(0,i-(Date.now()-this.data.lastXrayRegenAt));return Math.ceil(o/1e3)}addMoney(t){if(typeof t!="number"||!Number.isFinite(t))return;const i=Math.max(0,Math.round(t));i!==0&&(this.data.money+=i,this.data.totalEarned+=i,this.addWeeklyEarned(i),this.saveSoon(),this.maybeSubmitScore(),this.emit())}spendMoney(t){if(typeof t!="number"||!Number.isFinite(t)||t<0)return!1;const i=Math.max(0,Math.round(t));return this.data.money<i?!1:(this.data.money-=i,this.saveSoon(),this.emit(),!0)}useXrayCharge(){const t=()=>{this.data.missionStats||(this.data.missionStats=ot()),this.data.missionStats.xrays+=1};if(A.hasPurchase("unlimited_xray"))return t(),this.saveSoon(),this.emit(),!0;if(this.data.xrayCharges<=0)return!1;const i=We(this.data),o=this.data.xrayCharges;return this.data.xrayCharges-=1,o>=i&&this.data.xrayCharges<i&&(this.data.lastXrayRegenAt=Date.now()),t(),this.saveSoon(),this.emit(),!0}recordAuctionCompleted(){this.data.missionStats||(this.data.missionStats=ot()),this.data.missionStats.auctions+=1,this.saveSoon(),this.emit()}recordHeavyBoxOpened(){this.data.missionStats||(this.data.missionStats=ot()),this.data.missionStats.heavyBoxes+=1,this.saveSoon(),this.emit()}claimCurrentMission(){const t=Mt(this.data);if(!t||!t.getProgress(this.data).done)return null;this.data.missionStep=Math.min(wt.length,(this.data.missionStep||0)+1);const i=Math.max(0,Math.round(t.rewardCoins));i>0&&(this.data.money+=i,this.data.totalEarned+=i,this.addWeeklyEarned(i));const o=!!t.rewardGolden;return o&&(this.data.pendingGoldenCrates=Math.min(20,(this.data.pendingGoldenCrates||0)+1)),K.playRarityFanfare(o?"legendary":"rare"),J.trackMilestone("mission_claimed",t.id,this.data.currentLocation,this.data.parcelsOpened),this.saveNow(!0),this.maybeSubmitScore(),this.emit(),{id:t.id,coins:i,freeGolden:o}}refillXray(t=3){if(typeof t!="number"||!Number.isFinite(t))return;const i=Math.max(0,Math.round(t));if(i===0)return;const o=We(this.data);this.data.xrayCharges=Math.min(St,this.data.xrayCharges+i),this.data.xrayCharges>=o&&(this.data.lastXrayRegenAt=Date.now()),this.saveSoon(),this.emit()}discoverItemsForMuseum(t){const i=[];for(const o of t){const r=Ge[o];!r||this.data.collectionIds.includes(o)||(this.data.collectionIds.push(o),i.push(r),J.trackMilestone("museum_donated",r.rarity,this.data.currentLocation,this.data.parcelsOpened))}return i.length>0&&(this.saveNow(!0),this.emit()),i}buyUpgrade(t){const i=rt.find(a=>a.id===t);if(!i)return!1;const o=this.data.upgrades[t];if(o>=i.maxLevel)return!1;const r=Math.max(0,Math.round(Ri(t,o)));if(this.data.money<r)return!1;if(this.data.money-=r,this.data.upgrades[t]=o+1,t==="xray"&&(this.data.xrayCharges+=1),t==="managers"&&o+1===1&&(this.lastOnlinePayoutAt=Date.now()-Math.max(0,ri-2e4)),t==="collector"&&!this.goldenEventReady){const a=Ft(this.data),l=Date.now();this.data.goldenEventNextAt-l>a&&(this.data.goldenEventNextAt=l+a)}return K.playUpgrade(),J.trackMilestone("upgrade_bought",t,this.data.currentLocation,this.data.parcelsOpened),this.saveNow(!0),this.emit(),!0}onIapPurchased(){this.syncStoreEntitlements(!0)}syncStoreEntitlements(t=!1){if(!this.loaded)return;let i=!1;const o=Date.now();if(this.regenXrayCharges(o,!1)&&(i=!0),A.hasPurchase("vip_pass")&&!this.goldenEventReady){const r=Ft(this.data);this.data.goldenEventNextAt-o>r&&(this.data.goldenEventNextAt=o+r,i=!0)}t?this.saveNow(!0):i&&this.saveSoon(),this.emit()}activateHappyHour(t){if(typeof t!="number"||!Number.isFinite(t)||t<=0)return;const i=Date.now(),o=Math.max(i,this.data.boosters.happyHourUntil||0);this.data.boosters.happyHourUntil=Math.min(i+Io,o+Math.round(t)),this.lastHappyHourActive=!0,this.saveNow(!1),this.emit()}queueGoldenCrate(t=1){if(typeof t!="number"||!Number.isFinite(t))return;const i=Math.max(0,Math.round(t));i!==0&&(this.data.pendingGoldenCrates=Math.min(20,(this.data.pendingGoldenCrates||0)+i),this.saveNow(!1),this.emit())}consumeQueuedGoldenCrate(){return(this.data.pendingGoldenCrates||0)<=0?!1:(this.data.pendingGoldenCrates-=1,this.saveNow(!1),this.emit(),!0)}canUnlockLocation(t){if(this.data.unlockedLocations.includes(t))return!0;const i=Mo(t);return i?this.data.unlockedLocations.includes(i.id):!0}getNextAffordableLocation(t){const i=t?vo(t):Ye;for(const o of i)if(!this.data.unlockedLocations.includes(o.id)&&this.canUnlockLocation(o.id)&&this.data.money>=o.unlockCost)return o.id;return null}unlockOrSelectLocation(t){if(this.data.unlockedLocations.includes(t))return this.data.currentLocation=t,K.playClick(),this.saveSoon(),this.emit(),!0;if(!this.canUnlockLocation(t))return!1;const i=ae(t),o=Math.max(0,Math.round(i.unlockCost));if(this.data.money<o)return!1;const r=this.data.unlockedLocations.some(a=>ae(a).cityId===i.cityId);return this.data.money-=o,this.data.unlockedLocations.push(t),this.data.currentLocation=t,K.playRarityFanfare(r?"legendary":"mythic"),J.trackMilestone("location_unlocked",t,t,this.data.parcelsOpened),!r&&i.cityId!=="london"&&J.trackMilestone("city_unlocked",i.cityId,t,this.data.parcelsOpened),this.saveNow(!0),this.emit(),!0}canClaimDaily(){return this.data.lastDailyClaimDate!==ni()}claimDaily(t=1){if(!this.canClaimDaily())return null;const i=this.data.dailyStreak%qe.length,o=Vi(i,this.data),r=Math.max(0,Math.round(o.coins*t)),a=Math.max(0,Math.round(o.xrayCharges*t));return this.data.dailyStreak=(this.data.dailyStreak+1)%qe.length,this.data.lastDailyClaimDate=ni(),this.data.money+=r,this.data.totalEarned+=r,this.addWeeklyEarned(r),this.data.xrayCharges+=a,this.data.xrayCharges>=We(this.data)&&(this.data.lastXrayRegenAt=Date.now()),o.freeGolden&&(this.data.pendingGoldenCrates=Math.min(20,(this.data.pendingGoldenCrates||0)+1)),K.playRarityFanfare(o.freeGolden||t===2?"legendary":"rare"),J.trackMilestone("daily_claimed",t===2?"daily_2x":"daily_1x",this.data.currentLocation,this.data.parcelsOpened),this.saveNow(!0),this.maybeSubmitScore(),this.emit(),{coins:r,xrayCharges:a,freeGolden:!!o.freeGolden}}consumeGoldenEvent(){this.goldenEventReady=!1,this.data.goldenEventNextAt=Date.now()+Ft(this.data),this.data.pendingGoldenCrates=Math.min(20,(this.data.pendingGoldenCrates||0)+1),this.saveNow(!0),this.emit()}advanceTutorial(t){this.data.tutorialStep<t&&(this.data.tutorialStep=t,this.saveSoon(),this.emit())}toggleMute(){const t=K.toggleMute();this.data.muted=t,this.saveSoon(),this.emit()}setActiveSession(t,i=!0){this.data.activeSession=t,i?this.saveNow(!1):this.saveSoon()}updateTradeState(t){!this.data.activeSession||this.data.activeSession.phase!=="trade"||(this.data.activeSession.tradeState=t,this.saveNow(!1))}writeLocalStorage(){const t=Date.now();this.data.lastSeenAt=t;try{localStorage.setItem(this.getLocalSaveKey(),JSON.stringify(this.data))}catch{}}saveNow(t=!1,i=!1){if(!this.loaded)return;const o=this.data.upgrades.managers>0&&this.data.parcelsOpened>0;if(i&&!this.hasPendingProgress&&!this.cloudDirty&&!o)return;this.saveTimer!==null&&(window.clearTimeout(this.saveTimer),this.saveTimer=null),this.writeLocalStorage(),this.hasPendingProgress=!0,this.cloudDirty=!0;const r=this.data.lastSeenAt,a=r-this.lastCloudSaveAt;if(t||a>=si)this.cloudFlushTimer!==null&&(window.clearTimeout(this.cloudFlushTimer),this.cloudFlushTimer=null),this.cloudDirty=!1,this.hasPendingProgress=!1,this.lastCloudSaveAt=r,A.saveCloudData(this.data);else if(this.cloudFlushTimer===null){const l=Math.max(250,si-a);this.cloudFlushTimer=window.setTimeout(()=>{this.cloudFlushTimer=null,this.cloudDirty&&this.loaded&&this.saveNow(!0)},l)}this.maybeSubmitScore(!1)}saveSoon(){this.loaded&&(this.hasPendingProgress=!0,this.writeLocalStorage(),this.saveTimer===null&&(this.saveTimer=window.setTimeout(()=>{this.saveTimer=null,this.saveNow(!1)},600)))}devMutate(t){t(this.data),this.saveNow(!0),this.emit()}devResetDailyAndDuel(){this.data.lastDailyClaimDate="";try{const t=[];for(let i=0;i<localStorage.length;i++){const o=localStorage.key(i);o&&(o.startsWith("lpe_daily_")||o.startsWith("lpe_duel_")||o.startsWith("lpe_tg_share_")||o.startsWith("lpe_tg_task_"))&&t.push(o)}t.forEach(i=>localStorage.removeItem(i))}catch{}this.saveNow(!0),this.emit()}async resetProgressForDev(){this.saveTimer!==null&&(window.clearTimeout(this.saveTimer),this.saveTimer=null),this.cloudFlushTimer!==null&&(window.clearTimeout(this.cloudFlushTimer),this.cloudFlushTimer=null),this.loaded=!1,this.cloudDirty=!1,this.hasPendingProgress=!1,this.data=$t();try{const t=[this.getLocalSaveKey()];for(let i=0;i<localStorage.length;i++){const o=localStorage.key(i);o&&yo(o)&&t.push(o)}t.forEach(i=>localStorage.removeItem(i))}catch{}await A.clearCloudData()}}const $=new mr,Ct={ru:{gameTitle:"Забытые посылки",tabWarehouse:"Склад",tabMuseum:"Музей",tabUpgrades:"Прокачка",tabLocations:"Карта",buyParcel:"Купить",openParcelFree:"Открыть",skipParcel:"Пропустить",xrayScan:"Рентген",shakeHint:"Коснись посылки, чтобы встряхнуть",shakeHintDesktop:"Нажми на посылку, чтобы встряхнуть",firstBoxHint:"Коснись и открой бесплатно!",firstBoxHintDesktop:"Нажми и открой бесплатно!",goldenBoxHint:"Коснись Золотого ящика!",goldenBoxHintDesktop:"Нажми на Золотой ящик!",weightUnit:"кг",secUnit:"сек",numThousandShort:"тыс.",numMillionShort:"млн",customsBayPlate:"ДОК-04",tapeLabelFragile:"ХРУПКОЕ",tapeLabelSale:"УЦЕНКА",tapeLabelOk:"ОК",stepUnbox:"Вскрытие",stepRestore:"Чистка",stepTrade:"Прилавок",goldenShort:"Золотой ящик",marketFair:"По рынку",rattleGlass:"Звон стекла!",rattleMetal:"Глухой металл!",rattleTicking:"Тик-так внутри!",rattleRustle:"Мягкий шорох…",rattleMystery:"Странный гул…",swipeToCut:"Проведи или кликай по скотчу",swipeToCutTouch:"Проведи по скотчу",unboxSuitcase:"Кликни или потяни пряжки",unboxSuitcaseTouch:"Потяни или коснись пряжек",unboxCustoms:"Кликни или потяни защёлки",unboxCustomsTouch:"Потяни или коснись защёлок",unboxSafe:"Крути или кликай замок",unboxSafeTouch:"Крути или коснись замка",unboxLacquer:"Кликай или сдвигай створки",unboxLacquerTouch:"Сдвигай или коснись створок",unboxGacha:"Крути ручку или кликай",unboxGachaTouch:"Крути ручку или коснись",unboxFuroshiki:"Тяни концы узла или кликай",unboxFuroshikiTouch:"Тяни узел или коснись",unboxShogun:"Сорви 3 печати (свайп/клик)",unboxShogunTouch:"Сорви 3 печати (свайп/тап)",unboxedTitle:"Внутри нашлось:",scrubTitle:"На чистку",scrubHint:"Сотри пыль и ржавчину!",scrubDone:"Сияет как новый!",rarityUpgraded:"Редкость повышена!",skipScrub:"Оставить так",continueBtn:"На прилавок",restoreHintSpray:"Пшикни очистителем на корки!",restoreHintPolish:"Дочисти до 100% за лучшую цену!",restoreMysteryItem:"Тайная находка",restoreToolSpray:"Очиститель",restoreToolSponge:"Губка",restoreToolMicrofiber:"Микрофибра",restoreToolPolisher:"Полировщик",restoreTakeClean:"Забрать",restoreAutoClean:"Авточистка",sellNow:"Продать за",raisePrice:"+20% к цене",tellLegend:"Легенда +35%",vipAuction:"VIP-аукцион",museumAutoAddedOne:"Новый предмет в музее!",museumAutoAddedMany:"Новых в музее: {n}!",patience:"Терпение",favoriteBonus:"Любит это!",callBackAd:"Вернуть",nextItem:"Дальше",sellCheap:"В ломбард",auctionTitle:"АУКЦИОН",auctionEndsIn:"До удара молотка",auctionLeading:"Лидирует",auctionSold:"ПРОДАНО!",auctionHypeBtn:"Подогреть зал!",auctionHypedMax:"Зал на пике!",museumTitle:"Музей коллекций",museumAll:"Все залы",museumSetReward:"Полный зал: {pct} к ценам",museumMasterpiece:"Шедевр зала",museumItemBonus:"+1% к цене всех продаж навсегда",museumHintCommon:"Выпадает из любых посылок с самого начала.",museumHintCommonLondon:"Чаще выпадает в Лондоне (Гараж, Пункт выдачи) или с «Каталогом коллекционера».",museumHintMid:"Чаще в чемоданах, таможенных ящиках и с прокачкой удачи.",museumHintHigh:"Ищи в сейфах, Золотых ящиках и дорогих районах.",museumHintTokyo:"Выпадает в посылках Токио. Открой второй город на Карте!",museumTokyoLockTag:"Доступно в Токио",upgradesTitle:"Улучшения склада",levelShort:"Ур.",maxLevel:"МАКС",locationsTitle:"Карта районов",locActive:"Вы здесь",locSelect:"Перейти",locLockedPrev:"Сначала открой:",dailyTitle:"Ежедневные награды",dailySubtitle:"На 7-й день ждёт Золотой ящик!",dailyTodayTag:"Сегодня",dailyNextIn:"Следующая через",dailyVipShort:"Золотой ящик",dayLabel:"День",claimBtn:"Забрать",claimedToday:"Награда получена!",offlineTitle:"Доход управляющих",offlineDesc:"Пока тебя не было, склад заработал:",collectNormal:"Забрать",collectDoubleAd:"Забрать ×2",leaderboardTitle:"Таблица лидеров",leaderboardEmpty:"Пока пусто. Стань первым!",lbTabWeekly:"Неделя",lbTabAllTime:"За все время",lbWeeklyResetIn:"Сброс через",lbWeeklyEmpty:"Продай пару находок, чтобы открыть рейтинг недели!",lbLoadError:"Не удалось загрузить рейтинг. Проверь интернет.",retryBtn:"Повторить",hourShortSuffix:" ч",dailyTabRewards:"Подарки",dailyTabTasks:"Задания",dailyQuestsSecTitle:"Задания дня",dqOpenParcels:"Открой 3 посылки",dqCleanItems:"Отмой 2 находки до 100%",dqSellItems:"Продай 5 находок",dqBonusTitle:"Бонус за все 3 задания",dqDoneLabel:"Готово",dqClaimShort:"Забрать",iapPackStarterTitle:"Старт-пак",iapPackStarterDesc:"1 Золотой ящик (Легенд.+), 6 рентгенов, +25% к продажам (10 мин)",iapPackStarterBadge:"-70%",shopTitle:"Магазин",iapNoAdsTitle:"Без рекламы",iapNoAdsDesc:"Навсегда убирает рекламу между посылками",iapXrayTitle:"Безлимитный рентген",iapXrayDesc:"Бесконечный рентген навсегда",iapMasterPassTitle:"Пропуск мастера",iapMasterPassDesc:"Авточистка вещей, чаще апгрейд редкости и +1 ход торга",iapVipPassTitle:"VIP-пропуск",iapVipPassDesc:"+25% к продажам, ×2 доход и Золотой ящик чаще",iapPackBoostTitle:"Буст-пак",iapPackBoostDesc:"8 рентгенов и +25% к продажам (10 мин)",iapPackBoostBadge:"Хит",iapPackGoldenTitle:"Золотой пак",iapPackGoldenDesc:"2 Золотых ящика (Легенд.+), 12 рентгенов, +25% (20 мин)",iapPackGoldenBadge:"×2",iapPackMegaTitle:"Мега-сейф",iapPackMegaDesc:"5 Золотых ящиков (Легенд.+), 25 рентгенов, +25% (60 мин)",iapPackMegaBadge:"×5",iapTycoonBundleTitle:"Пак магната",iapTycoonBundleDesc:"Все 4 пропуска навсегда в одном наборе",iapBundleBadge:"-43%",tycoonOfferTitle:"Готов к высшей лиге?",tycoonOfferSub:"Ускорь доход и убери всю рекламу навсегда",locReadyToast:"Можно открыть новый район",purchased:"Куплено",goldenBanner:"ЗОЛОТОЙ ЯЩИК! Бесплатно!",notEnoughCoins:"Недостаточно монет!",freeGoldenBadge:"БЕСПЛАТНО",itemCounter:"Предмет",estValue:"Цена",closeBtn:"Закрыть",newCollectionItem:"НОВЫЙ В МУЗЕЙ!",dealClosed:"Сделка закрыта!",legendSuccess:"Легенда сработала! +35%",legendFail:"Не поверил в легенду…",soundOn:"Звук вкл.",soundOff:"Звук выкл.",playerYou:"ТЫ",playerGuest:"Игрок",xrayNewShort:"НОВЫЙ",xrayVerdictProfit:"Выгодно",xrayVerdictFair:"В ноль",xrayVerdictRisk:"Риск",hiddenStashFound:"Заначка в коробке:",charismaShieldSaved:"Харизма спасла терпение!",charismaShieldHint:"1-й промах не тратит терпение",managerShiftToast:"Смена управляющих:",expressPityToast:"Элитный ящик на ленте!",shopSecFreeTask:"Бесплатное задание",shopSecQuickPacks:"Быстрые наборы",shopSecBonuses:"Бесплатные бонусы",shopSecPremium:"Премиум",shopTaskGo:"Открыть",shopTaskClaim:"Забрать",shopTaskDone:"Готово",shopTaskToast:"Награда за задание",shopTaskRewardGolden:"Золотой ящик (Легенд.+)",starterOfferTitle:"Стартовый буст",starterOfferSub:"Отличный старт! Ускорь поиск редких находок:",starterOfferBadge:"Старт",starterOfferOrFree:"Или забери бесплатно:",starterOfferLater:"Позже",shopHappyHourTitle:"Счастливый час",tgShareBtn:"Поделиться",tgShareInviteTitle:"Друзьям",tgShareInviteDescBonus:"Пригласи в чат: обоим по +2 рентгена",tgShareInviteDesc:"Друг получит +2 рентгена по ссылке",tgInviteWelcomeToast:"Подарок от друга!",tgStoryBtn:"В сторис",tgStoryTitle:"Сторис",tgStoryDescBonus:"Выложи карточку игры: +2 рентгена",tgStoryDesc:"Поделись игрой в Telegram Stories",tgStoryWidgetName:"Играть",tgHomeTitle:"На экран",tgHomeDescBonus:"Иконка на телефон: +3 рентгена",tgHomeDesc:"Быстрый запуск с экрана телефона",tgHomeBtn:"Добавить",tgRemindBtn:"Напомнить завтра (+1 рентген)",tgRemindEnabledToast:"Напоминания включены! +1 рентген",tgHomeAddedToast:"Ярлык добавлен: +3 рентгена!",dailyBoxTitle:"Посылка дня",dailyBoxDesc:"Одна коробка на всех",dailyBoxOpenBtn:"Открыть",dailyBoxDoneTitle:"Посылка дня открыта",dailyBoxResultSub:"Поделись результатом с друзьями без спойлеров",dailyBoxBusyToast:"Сначала закончи текущую посылку",dailyBoxStreakBadge:"Серия",dailyBoxStreakReward:"Бонус за серию",dayShortSuffix:" дн.",dailyBoxTomorrowHint:"Завтра",duelCardTitle:"Дуэль",duelCardDesc:"Одна коробка с другом. Скинь в чат!",duelCardBtn:"Вызвать",duelCardEmpty:"На сегодня всё",duelInviteTitle:"Вызов от друга",duelInviteSub:"Открой ту же самую коробку и выторгуй больше!",duelInviteTarget:"Цель друга",duelInviteAccept:"Принять и открыть",duelResultNewTitle:"Дуэль готова",duelResultWinTitle:"Победа в дуэли!",duelResultTieTitle:"Ничья!",duelResultLossTitle:"Почти обогнал!",duelResultYou:"Ты",duelResultFriend:"Друг",duelResultNewSub:"Отправь ссылку другу в чат - у него выпадут те же 3 предмета",duelResultWinBonus:"Бонус за победу",duelShareBtn:"Бросить вызов",duelRematchBtn:"Новая коробка",duelDoneToast:"Ты уже проходил эту дуэль",adUnavailable:"Реклама сейчас недоступна",missionFirstUnbox:"Открой первую посылку",missionFirstAuction:"Продай находку на аукционе",missionFirstXray:"Просканируй рентгеном",missionFirstUpgrade:"Купи первое улучшение склада",missionFirstMuseum:"Собери 5 экспонатов в музее",missionUnlockPickup:"Открой Пункт выдачи",missionCrackHeavy:"Вскрой Таможенный ящик или Сейф",missionMuseumFive:"Собери 10 экспонатов в музее",missionUnlockCustoms:"Открой Таможню",missionMuseumTwentyFive:"Собери 25 экспонатов",missionUnlockAuction:"Открой Аукционный дом",missionUnlockVault:"Открой Хранилище",missionUnlockTokyo:"Открой Токио",missionTokyoMuseum:"6 экспонатов Токио",missionUnlockYokohama:"Открой Йокогаму",missionUnlockImperial:"Открой Архив",tokyoWelcomeTitle:"Добро пожаловать в Токио!",tokyoWelcomeSub:"Второй город открыт. Все твои улучшения и Музей с тобой!",tokyoWelcomeRow1:"5 районов: от Акихабары до Архива императора (до ×54)",tokyoWelcomeRow2:"23 находки Токио, 4 японские посылки и 2 зала Музея по +35%",tokyoWelcomeRow3:"Местные покупатели Токио и редкие лаковые шкатулки",tokyoWelcomeBtn:"К конвейеру!",missionClaimedToast:"Цель выполнена!",sessionExpiredToast:"Сессия истекла: закройте и откройте игру заново"},en:{gameTitle:"Lost Parcels",tabWarehouse:"Warehouse",tabMuseum:"Museum",tabUpgrades:"Upgrades",tabLocations:"Map",buyParcel:"Buy",openParcelFree:"Open",skipParcel:"Skip",xrayScan:"X-Ray",shakeHint:"Tap parcel to shake & listen",shakeHintDesktop:"Click parcel to shake & listen",firstBoxHint:"Tap to open your FREE box!",firstBoxHintDesktop:"Click to open your FREE box!",goldenBoxHint:"Tap to open Golden Box!",goldenBoxHintDesktop:"Click to open Golden Box!",weightUnit:"kg",secUnit:"s",numThousandShort:"K",numMillionShort:"M",customsBayPlate:"BAY-04",tapeLabelFragile:"FRAGILE",tapeLabelSale:"SALE",tapeLabelOk:"OK",stepUnbox:"Unbox",stepRestore:"Restore",stepTrade:"Counter",goldenShort:"Golden Box",marketFair:"Fair price",rattleGlass:"Glass clinking!",rattleMetal:"Heavy metal thud!",rattleTicking:"Tick-tock inside!",rattleRustle:"Soft rustling…",rattleMystery:"Strange hum…",swipeToCut:"Drag or click tape",swipeToCutTouch:"Swipe across tape",unboxSuitcase:"Click or pull buckles down",unboxSuitcaseTouch:"Pull or tap buckles down",unboxCustoms:"Click or pull latches up",unboxCustomsTouch:"Pull or tap latches up",unboxSafe:"Spin or click safe dial",unboxSafeTouch:"Spin or tap safe dial",unboxLacquer:"Click or slide doors open",unboxLacquerTouch:"Tap or slide doors open",unboxGacha:"Spin crank or click twice",unboxGachaTouch:"Spin crank or tap twice",unboxFuroshiki:"Pull knot ends or click",unboxFuroshikiTouch:"Pull knot ends or tap",unboxShogun:"Break all 3 seals",unboxShogunTouch:"Swipe or tap 3 seals",unboxedTitle:"Found inside:",scrubTitle:"To Restore",scrubHint:"Scrub off dust & rust!",scrubDone:"Good as new!",rarityUpgraded:"Rarity Upgraded!",skipScrub:"Keep as is",continueBtn:"To Counter",restoreHintSpray:"Spray the stubborn crusts!",restoreHintPolish:"Polish to 100% for max value!",restoreMysteryItem:"Mystery Item",restoreToolSpray:"Spray",restoreToolSponge:"Sponge",restoreToolMicrofiber:"Microfiber",restoreToolPolisher:"Polisher",restoreTakeClean:"Claim",restoreAutoClean:"Auto-Clean",sellNow:"Sell for",raisePrice:"+20% Price",tellLegend:"Legend +35%",vipAuction:"VIP Auction",museumAutoAddedOne:"New exhibit in Museum!",museumAutoAddedMany:"{n} new exhibits in Museum!",patience:"Patience",favoriteBonus:"Loves it!",callBackAd:"Call Back",nextItem:"Next",sellCheap:"Quick Pawn",auctionTitle:"AUCTION",auctionEndsIn:"Gavel drops in",auctionLeading:"Leading bid",auctionSold:"SOLD!",auctionHypeBtn:"Hype the room!",auctionHypedMax:"Max hype!",museumTitle:"Collection Museum",museumAll:"All Halls",museumSetReward:"Full hall: {pct} to sales",museumMasterpiece:"Hall Masterpiece",museumItemBonus:"+1% to all sale prices forever",museumHintCommon:"Found in any parcel right from the start.",museumHintCommonLondon:"Most common in London (Garage, District Pickup), or with Collector’s Catalog upgrades.",museumHintMid:"More common in suitcases, customs crates & with Luck upgrades.",museumHintHigh:"Found in armored safes, Golden Boxes & top locations.",museumHintTokyo:"Found inside Tokyo parcels. Unlock City 2 on the Map!",museumTokyoLockTag:"Unlocks in Tokyo",upgradesTitle:"Warehouse Upgrades",levelShort:"Lv.",maxLevel:"MAX",locationsTitle:"Location Map",locActive:"Active",locSelect:"Travel",locLockedPrev:"Unlock first:",dailyTitle:"Daily Rewards",dailySubtitle:"Free Golden Box on Day 7!",dailyTodayTag:"Today",dailyNextIn:"Next reward in",dailyVipShort:"Golden Box",dayLabel:"Day",claimBtn:"Claim",claimedToday:"Claimed today!",offlineTitle:"Manager Earnings",offlineDesc:"While you were away, your warehouse earned:",collectNormal:"Collect",collectDoubleAd:"Collect ×2",leaderboardTitle:"Leaderboard",leaderboardEmpty:"No scores yet. Be the first!",lbTabWeekly:"This Week",lbTabAllTime:"All Time",lbWeeklyResetIn:"Resets in",lbWeeklyEmpty:"Sell a few finds to join this week's league!",lbLoadError:"Could not load leaderboard. Check your connection.",retryBtn:"Retry",hourShortSuffix:"h",dailyTabRewards:"Rewards",dailyTabTasks:"Tasks",dailyQuestsSecTitle:"Daily Quests",dqOpenParcels:"Open 3 parcels",dqCleanItems:"Clean 2 finds to 100%",dqSellItems:"Sell 5 finds",dqBonusTitle:"All 3 Quests Bonus",dqDoneLabel:"Done",dqClaimShort:"Claim",iapPackStarterTitle:"Starter Pack",iapPackStarterDesc:"1 Golden Box (Legendary+), 6 X-Ray scans, +25% sales (10 min)",iapPackStarterBadge:"-70%",shopTitle:"Shop",iapNoAdsTitle:"No Ads",iapNoAdsDesc:"No popup ads between boxes forever",iapXrayTitle:"Unlimited X-Ray",iapXrayDesc:"Unlimited X-Ray scans forever",iapMasterPassTitle:"Master Pass",iapMasterPassDesc:"Auto-clean all items, more rarity upgrades, +1 haggle",iapVipPassTitle:"VIP Pass",iapVipPassDesc:"+25% sales, 2× income, more Golden Boxes",iapPackBoostTitle:"Boost Pack",iapPackBoostDesc:"8 X-Ray scans and +25% sales (10 min)",iapPackBoostBadge:"Hot",iapPackGoldenTitle:"Golden Pack",iapPackGoldenDesc:"2 Golden Boxes (Legendary+), 12 X-Ray, +25% sales (20 min)",iapPackGoldenBadge:"×2",iapPackMegaTitle:"Mega Vault Pack",iapPackMegaDesc:"5 Golden Boxes (Legendary+), 25 X-Ray, +25% sales (60 min)",iapPackMegaBadge:"×5",iapTycoonBundleTitle:"Tycoon Pack",iapTycoonBundleDesc:"All 4 permanent passes in one pack",iapBundleBadge:"-43%",tycoonOfferTitle:"Ready for the Big Leagues?",tycoonOfferSub:"Boost profits forever and remove every popup ad",locReadyToast:"New district ready",purchased:"Owned",goldenBanner:"GOLDEN BOX! Free Crate!",notEnoughCoins:"Not enough coins!",freeGoldenBadge:"FREE",itemCounter:"Item",estValue:"Value",closeBtn:"Close",newCollectionItem:"NEW FOR MUSEUM!",dealClosed:"Deal closed!",legendSuccess:"Legend worked! +35%",legendFail:"Didn’t buy the story…",soundOn:"Sound On",soundOff:"Sound Off",playerYou:"YOU",playerGuest:"Player",xrayNewShort:"NEW",xrayVerdictProfit:"Profit",xrayVerdictFair:"Fair",xrayVerdictRisk:"Risky",hiddenStashFound:"Hidden cash stash:",charismaShieldSaved:"Charisma saved patience!",charismaShieldHint:"1st failed haggle keeps patience",managerShiftToast:"Manager shift payout:",expressPityToast:"Elite crate on the belt!",shopSecFreeTask:"Free Bonus Task",shopSecQuickPacks:"Quick Packs",shopSecBonuses:"Free Bonuses",shopSecPremium:"Premium",shopTaskGo:"Open",shopTaskClaim:"Claim",shopTaskDone:"Done",shopTaskToast:"Task reward",shopTaskRewardGolden:"Golden Box (Legendary+)",starterOfferTitle:"Starter Boost",starterOfferSub:"Great start! Power up your rare loot hunt:",starterOfferBadge:"Starter",starterOfferOrFree:"Or grab for free:",starterOfferLater:"Maybe later",shopHappyHourTitle:"Happy Hour",tgShareBtn:"Share",tgShareInviteTitle:"Invite",tgShareInviteDescBonus:"+2 X-Ray for you and your friend",tgShareInviteDesc:"Your friend gets +2 X-Ray from your link",tgInviteWelcomeToast:"Friend invite bonus!",tgStoryBtn:"Story",tgStoryTitle:"Story",tgStoryDescBonus:"Post to Stories: +2 X-Ray",tgStoryDesc:"Share the game to Telegram Stories",tgStoryWidgetName:"Play Lost Parcels",tgHomeTitle:"Home Icon",tgHomeDescBonus:"Shortcut on your phone: +3 X-Ray",tgHomeDesc:"Quick launch from your home screen",tgHomeBtn:"Add",tgRemindBtn:"Remind me tomorrow (+1 X-Ray)",tgRemindEnabledToast:"Reminders enabled! +1 X-Ray",tgHomeAddedToast:"Shortcut added: +3 X-Ray!",dailyBoxTitle:"Daily Box",dailyBoxDesc:"Same box for everyone today",dailyBoxOpenBtn:"Open",dailyBoxDoneTitle:"Daily Box Complete",dailyBoxResultSub:"Share your spoiler-free score with friends",dailyBoxBusyToast:"Finish your current parcel first",dailyBoxStreakBadge:"Streak",dailyBoxStreakReward:"Streak bonus",dayShortSuffix:"d",dailyBoxTomorrowHint:"Tomorrow",duelCardTitle:"Duel",duelCardDesc:"Same 3-item box for two. Send link to a chat!",duelCardBtn:"Duel",duelCardEmpty:"Done for today",duelInviteTitle:"Friend Challenge",duelInviteSub:"Open the exact same 3-item box and beat their deal!",duelInviteTarget:"Score to beat",duelInviteAccept:"Open Free Box",duelResultNewTitle:"Duel Box Ready",duelResultWinTitle:"You Won!",duelResultTieTitle:"Dead Tie!",duelResultLossTitle:"So Close!",duelResultYou:"You",duelResultFriend:"Friend",duelResultNewSub:"Send this link in chat - your friend gets the exact same items",duelResultWinBonus:"Win bonus",duelShareBtn:"Challenge friend",duelRematchBtn:"New duel box",duelDoneToast:"You already played this challenge",adUnavailable:"Ad unavailable right now",missionFirstUnbox:"Open your first parcel",missionFirstAuction:"Sell a find at an Auction",missionFirstXray:"Scan a parcel with X-Ray",missionFirstUpgrade:"Buy your 1st Warehouse Upgrade",missionFirstMuseum:"Discover 5 Museum exhibits",missionUnlockPickup:"Unlock District Pickup",missionCrackHeavy:"Crack a Customs Crate or Safe",missionMuseumFive:"Discover 10 Museum exhibits",missionUnlockCustoms:"Unlock Customs Depot",missionMuseumTwentyFive:"Discover 25 Museum exhibits",missionUnlockAuction:"Unlock Auction House",missionUnlockVault:"Unlock Secret Vault",missionUnlockTokyo:"Unlock Tokyo",missionTokyoMuseum:"Collect 6 Tokyo items",missionUnlockYokohama:"Unlock Yokohama Port",missionUnlockImperial:"Unlock Imperial Archive",tokyoWelcomeTitle:"Welcome to Tokyo!",tokyoWelcomeSub:"City 2 is open. All your upgrades and Museum stay with you!",tokyoWelcomeRow1:"5 districts: from Akihabara to Imperial Archive (up to ×54)",tokyoWelcomeRow2:"23 Tokyo relics, 4 Japanese parcels & two +35% Museum Halls",tokyoWelcomeRow3:"Local Tokyo buyers and exclusive Lacquer Chests",tokyoWelcomeBtn:"Start Unboxing!",missionClaimedToast:"Goal complete!",sessionExpiredToast:"Session expired: reopen the Mini App"},tr:{gameTitle:"Kayıp Kargolar",tabWarehouse:"Depo",tabMuseum:"Müze",tabUpgrades:"Geliştir",tabLocations:"Harita",buyParcel:"Satın Al",openParcelFree:"Aç",skipParcel:"Geç",xrayScan:"Röntgen",shakeHint:"Sallamak için pakete dokun",shakeHintDesktop:"Sallamak için pakete tıkla",firstBoxHint:"Ücretsiz açmak için dokun!",firstBoxHintDesktop:"Ücretsiz açmak için tıkla!",goldenBoxHint:"Altın Kutuyu açmak için dokun!",goldenBoxHintDesktop:"Altın Kutuyu açmak için tıkla!",weightUnit:"kg",secUnit:"sn",numThousandShort:"bin",numMillionShort:"Mn",customsBayPlate:"KAPI-04",tapeLabelFragile:"KIRILIR",tapeLabelSale:"İNDİRİM",tapeLabelOk:"TAMAM",stepUnbox:"Aç",stepRestore:"Temizle",stepTrade:"Tezgah",goldenShort:"Altın Kutu",marketFair:"Piyasa",rattleGlass:"Cam şıngırtısı!",rattleMetal:"Ağır metal sesi!",rattleTicking:"İçeride tık-tak!",rattleRustle:"Yumuşak hışırtı…",rattleMystery:"Gizemli uğultu…",swipeToCut:"Kaydır veya tıkla",swipeToCutTouch:"Bandı kaydır",unboxSuitcase:"Tokalara tıkla veya aşağı çek",unboxSuitcaseTouch:"Tokaları aşağı çek veya dokun",unboxCustoms:"Mandallara tıkla veya yukarı çek",unboxCustomsTouch:"Mandalları yukarı çek veya dokun",unboxSafe:"Kilidi çevir veya tıkla",unboxSafeTouch:"Kilidi çevir veya dokun",unboxLacquer:"Tıkla veya kapakları kaydır",unboxLacquerTouch:"Dokun veya kapakları kaydır",unboxGacha:"Kolu çevir veya tıkla",unboxGachaTouch:"Kolu çevir veya dokun",unboxFuroshiki:"Düğümü çek veya tıkla",unboxFuroshikiTouch:"Düğümü çek veya dokun",unboxShogun:"3 mührü kır",unboxShogunTouch:"3 mührü kaydır veya dokun",unboxedTitle:"İçinden çıkanlar:",scrubTitle:"Temizle",scrubHint:"Tozu ve pası kaydırarak temizle!",scrubDone:"Yepyeni parlıyor!",rarityUpgraded:"Nadirlik Arttı!",skipScrub:"Böyle kalsın",continueBtn:"Tezgaha",restoreHintSpray:"Sert lekeleri temizleyiciyle yumuşat!",restoreHintPolish:"En yüksek fiyat için %100 parlat!",restoreMysteryItem:"Bilinmeyen Eşya",restoreToolSpray:"Temizleyici",restoreToolSponge:"Sünger",restoreToolMicrofiber:"Mikrofiber",restoreToolPolisher:"Parlatıcı",restoreTakeClean:"Al",restoreAutoClean:"Oto Temizlik",sellNow:"Sat",raisePrice:"+%20 Fiyat",tellLegend:"Efsane +%35",vipAuction:"VIP Müzayede",museumAutoAddedOne:"Müzede yeni eser!",museumAutoAddedMany:"Müzede {n} yeni eser!",patience:"Sabır",favoriteBonus:"Bayıldı!",callBackAd:"Geri Çağır",nextItem:"Sonraki",sellCheap:"Hızlı Sat",auctionTitle:"MÜZAYEDE",auctionEndsIn:"Kalan süre",auctionLeading:"Lider teklif",auctionSold:"SATILDI!",auctionHypeBtn:"Salonu coştur!",auctionHypedMax:"Maksimum coşku!",museumTitle:"Koleksiyon Müzesi",museumAll:"Tüm Salonlar",museumSetReward:"Tam salon: {pct} satışa",museumMasterpiece:"Salon Şaheseri",museumItemBonus:"Tüm satışlara kalıcı +%1",museumHintCommon:"Başlangıçtan itibaren her paketten çıkabilir.",museumHintCommonLondon:"En çok Londra’da (Garaj, Mahalle Şubesi) veya Koleksiyon Kataloğu ile çıkar.",museumHintMid:"Bavul, gümrük sandığı ve Şans geliştirmeleriyle daha sık çıkar.",museumHintHigh:"Zırhlı kasalarda, Altın Kutularda ve üst konumlarda ara.",museumHintTokyo:"Tokyo kolilerinden çıkar. Haritadan ikinci şehri aç!",museumTokyoLockTag:"Tokyo’da açılır",upgradesTitle:"Depo Geliştirmeleri",levelShort:"Sv.",maxLevel:"MAKS",locationsTitle:"Konum Haritası",locActive:"Aktif",locSelect:"Git",locLockedPrev:"Önce aç:",dailyTitle:"Günlük Ödüller",dailySubtitle:"7. günde ücretsiz Altın Kutu!",dailyTodayTag:"Bugün",dailyNextIn:"Sonraki ödül:",dailyVipShort:"Altın Kutu",dayLabel:"Gün",claimBtn:"Al",claimedToday:"Bugünün ödülü alındı!",offlineTitle:"Yönetici Geliri",offlineDesc:"Sen yokken deponun kazandığı:",collectNormal:"Topla",collectDoubleAd:"×2 Topla",leaderboardTitle:"Lider Tablosu",leaderboardEmpty:"Henüz kimse yok. İlk sen ol!",lbTabWeekly:"Bu Hafta",lbTabAllTime:"Tüm Zamanlar",lbWeeklyResetIn:"Sıfırlanma",lbWeeklyEmpty:"Haftalık lige girmek için birkaç eşya sat!",lbLoadError:"Sıralama yüklenemedi. İnternetini kontrol et.",retryBtn:"Tekrar Dene",hourShortSuffix:" sa",dailyTabRewards:"Ödüller",dailyTabTasks:"Görevler",dailyQuestsSecTitle:"Günlük Görevler",dqOpenParcels:"3 koli aç",dqCleanItems:"2 eşyayı %100 parlat",dqSellItems:"5 eşya sat",dqBonusTitle:"3 Görev Bonusu",dqDoneLabel:"Tamam",dqClaimShort:"Al",iapPackStarterTitle:"Başlangıç",iapPackStarterDesc:"1 Altın Kutu (Efsanevi+), 6 Röntgen, 10 dk +%25 satış",iapPackStarterBadge:"-70%",shopTitle:"Mağaza",iapNoAdsTitle:"Reklamsız",iapNoAdsDesc:"Kutular arası reklamları kalıcı kapatır",iapXrayTitle:"Sınırsız Röntgen",iapXrayDesc:"Sonsuz röntgen taraması",iapMasterPassTitle:"Usta Bileti",iapMasterPassDesc:"Oto-temizlik, daha sık nadirlik artışı ve +1 pazarlık",iapVipPassTitle:"VIP Bilet",iapVipPassDesc:"+%25 satış, 2× gelir, daha sık Altın Kutu",iapPackBoostTitle:"Hız Paketi",iapPackBoostDesc:"8 Röntgen ve 10 dk +%25 satış geliri",iapPackBoostBadge:"Popüler",iapPackGoldenTitle:"Altın Paket",iapPackGoldenDesc:"2 Altın Kutu (Efsanevi+), 12 Röntgen, 20 dk +%25 satış",iapPackGoldenBadge:"×2",iapPackMegaTitle:"Mega Kasa Paketi",iapPackMegaDesc:"5 Altın Kutu (Efsanevi+), 25 Röntgen, 60 dk +%25 satış",iapPackMegaBadge:"×5",iapTycoonBundleTitle:"Patron Paketi",iapTycoonBundleDesc:"4 kalıcı geçiş tek pakette",iapBundleBadge:"-43%",tycoonOfferTitle:"Büyük Lige Hazır mısın?",tycoonOfferSub:"Gelirini kalıcı artır ve tüm reklamları kaldır",locReadyToast:"Yeni bölge açılabilir",purchased:"Alındı",goldenBanner:"ALTIN KUTU! Ücretsiz!",notEnoughCoins:"Yetersiz altın!",freeGoldenBadge:"ÜCRETSİZ",itemCounter:"Eşya",estValue:"Değer",closeBtn:"Kapat",newCollectionItem:"MÜZE İÇİN YENİ!",dealClosed:"Satış tamam!",legendSuccess:"Efsane tuttu! +%35",legendFail:"Hikâyeye inanmadı…",soundOn:"Ses Açık",soundOff:"Ses Kapalı",playerYou:"SEN",playerGuest:"Oyuncu",xrayNewShort:"YENİ",xrayVerdictProfit:"Kârlı",xrayVerdictFair:"Dengeli",xrayVerdictRisk:"Riskli",hiddenStashFound:"Gizli nakit zula:",charismaShieldSaved:"Karizma sabrı korudu!",charismaShieldHint:"İlk hata sabır harcamaz",managerShiftToast:"Yönetici vardiya geliri:",expressPityToast:"Seçkin kutu bantta!",shopSecFreeTask:"Ücretsiz Görev",shopSecQuickPacks:"Hızlı Paketler",shopSecBonuses:"Ücretsiz Bonuslar",shopSecPremium:"Premium",shopTaskGo:"Aç",shopTaskClaim:"Al",shopTaskDone:"Tamam",shopTaskToast:"Görev ödülü",shopTaskRewardGolden:"Altın Kutu (Efsanevi+)",starterOfferTitle:"Başlangıç Paketi",starterOfferSub:"Harika başlangıç! Nadir eşya avını hızlandır:",starterOfferBadge:"Başlangıç",starterOfferOrFree:"Ya da ücretsiz al:",starterOfferLater:"Sonra",shopHappyHourTitle:"Altın Saat",tgShareBtn:"Paylaş",tgShareInviteTitle:"Davet Et",tgShareInviteDescBonus:"Sana ve arkadaşına +2 Röntgen",tgShareInviteDesc:"Arkadaşın linkinle +2 Röntgen kazanır",tgInviteWelcomeToast:"Arkadaş daveti bonusu!",tgStoryBtn:"Hikaye",tgStoryTitle:"Hikaye",tgStoryDescBonus:"Hikayede paylaş: +2 Röntgen",tgStoryDesc:"Telegram Hikayelerinde paylaş",tgStoryWidgetName:"Oyna",tgHomeTitle:"Ana Ekran",tgHomeDescBonus:"Telefona kısayol: +3 Röntgen",tgHomeDesc:"Ana ekrandan hızlı açılış",tgHomeBtn:"Ekle",tgRemindBtn:"Yarın hatırlat (+1 Röntgen)",tgRemindEnabledToast:"Hatırlatıcı açıldı! +1 Röntgen",tgHomeAddedToast:"Kısayol eklendi: +3 Röntgen!",dailyBoxTitle:"Günün Kolisi",dailyBoxDesc:"Bugün herkes için aynı koli",dailyBoxOpenBtn:"Aç",dailyBoxDoneTitle:"Günün Kolisi Bitti",dailyBoxResultSub:"Skorunu spoilersız paylaş",dailyBoxBusyToast:"Önce mevcut koliyi bitir",dailyBoxStreakBadge:"Seri",dailyBoxStreakReward:"Seri bonusu",dayShortSuffix:"g",dailyBoxTomorrowHint:"Yarın",duelCardTitle:"Düello",duelCardDesc:"İkiniz için aynı koli. Sohbete at!",duelCardBtn:"Oyna",duelCardEmpty:"Bugün bitti",duelInviteTitle:"Arkadaş Meydan Okuması",duelInviteSub:"Aynı koliyi aç ve skorunu geç!",duelInviteTarget:"Hedef skor",duelInviteAccept:"Ücretsiz Aç",duelResultNewTitle:"Düello Hazır",duelResultWinTitle:"Kazandın!",duelResultTieTitle:"Berabere!",duelResultLossTitle:"Çok Yakındı!",duelResultYou:"Sen",duelResultFriend:"Arkadaş",duelResultNewSub:"Linki sohbete gönder - arkadaşın aynı 3 eşyayı açacak",duelResultWinBonus:"Zafer bonusu",duelShareBtn:"Meydan oku",duelRematchBtn:"Yeni düello",duelDoneToast:"Bu düelloyu zaten oynadın",adUnavailable:"Reklam şu an kullanılamıyor",missionFirstUnbox:"İlk paketini aç",missionFirstAuction:"Bir eşyayı Müzayedede sat",missionFirstXray:"Bir paketi Röntgen ile tara",missionFirstUpgrade:"İlk Depo Geliştirmesini al",missionFirstMuseum:"Müzede 5 eser keşfet",missionUnlockPickup:"Mahalle Şubesini aç",missionCrackHeavy:"Gümrük Sandığı veya Kasa aç",missionMuseumFive:"Müzede 10 eser keşfet",missionUnlockCustoms:"Gümrük Deposunu aç",missionMuseumTwentyFive:"Müzede 25 eser keşfet",missionUnlockAuction:"Müzayede Evini aç",missionUnlockVault:"Gizli Kasayı aç",missionUnlockTokyo:"Tokyo'yu aç",missionTokyoMuseum:"6 Tokyo eşyası topla",missionUnlockYokohama:"Yokohama Limanı'nı aç",missionUnlockImperial:"İmparatorluk Arşivi'ni aç",tokyoWelcomeTitle:"Tokyo’ya Hoş Geldin!",tokyoWelcomeSub:"Yeni şehir açıldı. Tüm yükseltmelerin ve Müzen seninle!",tokyoWelcomeRow1:"5 semt: Akihabara’dan İmparatorluk Arşivi’ne (×54’e kadar)",tokyoWelcomeRow2:"23 Tokyo buluntusu, 4 Japon kolisi ve 2 Müze Salonu (+%35)",tokyoWelcomeRow3:"Yerel Tokyo alıcıları ve özel Lake Sandıklar",tokyoWelcomeBtn:"Banta Geç!",missionClaimedToast:"Hedef tamamlandı!",sessionExpiredToast:"Oturum süresi doldu: oyunu yeniden açın"},es:{gameTitle:"Paquetes Perdidos",tabWarehouse:"Almacén",tabMuseum:"Museo",tabUpgrades:"Mejoras",tabLocations:"Mapa",buyParcel:"Comprar",openParcelFree:"Abrir",skipParcel:"Pasar",xrayScan:"Rayos X",shakeHint:"Toca el paquete para agitar",shakeHintDesktop:"Haz clic en el paquete para agitar",firstBoxHint:"¡Toca para abrir gratis!",firstBoxHintDesktop:"¡Haz clic para abrir gratis!",goldenBoxHint:"¡Toca para abrir Caja Dorada!",goldenBoxHintDesktop:"¡Haz clic para abrir Caja Dorada!",weightUnit:"kg",secUnit:"s",numThousandShort:"mil",numMillionShort:"M",customsBayPlate:"ZONA-04",tapeLabelFragile:"FRÁGIL",tapeLabelSale:"OFERTA",tapeLabelOk:"LISTO",stepUnbox:"Abrir",stepRestore:"Limpiar",stepTrade:"Mostrador",goldenShort:"Caja Dorada",marketFair:"Precio justo",rattleGlass:"¡Tintineo de cristal!",rattleMetal:"¡Golpe metálico!",rattleTicking:"¡Tic-tac dentro!",rattleRustle:"Crujido suave…",rattleMystery:"Zumbido extraño…",swipeToCut:"Arrastra o haz clic",swipeToCutTouch:"Desliza la cinta",unboxSuitcase:"Haz clic o tira las hebillas",unboxSuitcaseTouch:"Tira o toca las hebillas",unboxCustoms:"Haz clic o tira los cierres",unboxCustomsTouch:"Tira o toca los cierres",unboxSafe:"Gira o haz clic en la rueda",unboxSafeTouch:"Gira o toca la rueda",unboxLacquer:"Haz clic o desliza las puertas",unboxLacquerTouch:"Toca o desliza las puertas",unboxGacha:"Gira la manivela o haz clic",unboxGachaTouch:"Gira la manivela o toca",unboxFuroshiki:"Tira del nudo o haz clic",unboxFuroshikiTouch:"Tira del nudo o toca",unboxShogun:"Rompe los 3 sellos",unboxShogunTouch:"Desliza o toca los 3 sellos",unboxedTitle:"Encontrado dentro:",scrubTitle:"A limpiar",scrubHint:"¡Desliza para limpiar polvo y óxido!",scrubDone:"¡Como nuevo!",rarityUpgraded:"¡Rareza mejorada!",skipScrub:"Dejar así",continueBtn:"Al mostrador",restoreHintSpray:"¡Rocía las manchas rebeldes!",restoreHintPolish:"¡Pule al 100% para el precio máximo!",restoreMysteryItem:"Hallazgo misterioso",restoreToolSpray:"Rociador",restoreToolSponge:"Esponja",restoreToolMicrofiber:"Microfibra",restoreToolPolisher:"Pulidora",restoreTakeClean:"Tomar",restoreAutoClean:"Autolimpiar",sellNow:"Vender por",raisePrice:"+20% Precio",tellLegend:"Leyenda +35%",vipAuction:"Subasta VIP",museumAutoAddedOne:"¡Nuevo objeto en el Museo!",museumAutoAddedMany:"¡{n} nuevos en el Museo!",patience:"Paciencia",favoriteBonus:"¡Le encanta!",callBackAd:"Recuperar",nextItem:"Siguiente",sellCheap:"Venta rápida",auctionTitle:"SUBASTA",auctionEndsIn:"Termina en",auctionLeading:"Puja líder",auctionSold:"¡VENDIDO!",auctionHypeBtn:"¡Anima la sala!",auctionHypedMax:"¡Sala al máximo!",museumTitle:"Museo de Colecciones",museumAll:"Todas las salas",museumSetReward:"Sala llena: {pct} en ventas",museumMasterpiece:"Obra Maestra",museumItemBonus:"+1% a todas las ventas para siempre",museumHintCommon:"Aparece en cualquier paquete desde el principio.",museumHintCommonLondon:"Más frecuente en Londres (Garaje, Punto de Barrio) o con el Catálogo de Museo.",museumHintMid:"Más frecuente en maletas, cajones de aduana y con mejoras de Suerte.",museumHintHigh:"Búscalo en cajas fuertes, Cajas Doradas y zonas avanzadas.",museumHintTokyo:"Sale en paquetes de Tokio. ¡Desbloquea la ciudad en el Mapa!",museumTokyoLockTag:"Se abre en Tokio",upgradesTitle:"Mejoras del Almacén",levelShort:"Nv.",maxLevel:"MÁX",locationsTitle:"Mapa de Zonas",locActive:"Activa",locSelect:"Ir",locLockedPrev:"Desbloquea primero:",dailyTitle:"Recompensas Diarias",dailySubtitle:"¡Caja Dorada gratis en el Día 7!",dailyTodayTag:"Hoy",dailyNextIn:"Siguiente en",dailyVipShort:"Caja Dorada",dayLabel:"Día",claimBtn:"Reclamar",claimedToday:"¡Recompensa de hoy reclamada!",offlineTitle:"Ingresos de Gerentes",offlineDesc:"Mientras no estabas, tu almacén ganó:",collectNormal:"Cobrar",collectDoubleAd:"Cobrar ×2",leaderboardTitle:"Clasificación",leaderboardEmpty:"Aún vacía. ¡Sé el primero!",lbTabWeekly:"Semana",lbTabAllTime:"Histórico",lbWeeklyResetIn:"Reinicio en",lbWeeklyEmpty:"¡Vende unos hallazgos para entrar en la liga semanal!",lbLoadError:"No se pudo cargar la clasificación. Revisa tu conexión.",retryBtn:"Reintentar",hourShortSuffix:"h",dailyTabRewards:"Premios",dailyTabTasks:"Tareas",dailyQuestsSecTitle:"Misiones diarias",dqOpenParcels:"Abre 3 cajas",dqCleanItems:"Limpia 2 objetos al 100%",dqSellItems:"Vende 5 hallazgos",dqBonusTitle:"Bono por 3 misiones",dqDoneLabel:"Listo",dqClaimShort:"Cobrar",iapPackStarterTitle:"Pack Inicial",iapPackStarterDesc:"1 Caja Dorada (Legendario+), 6 Rayos X, +25% ventas (10 min)",iapPackStarterBadge:"-70%",shopTitle:"Tienda",iapNoAdsTitle:"Sin Anuncios",iapNoAdsDesc:"Sin anuncios entre cajas para siempre",iapXrayTitle:"Rayos X Infinitos",iapXrayDesc:"Rayos X ilimitados para siempre",iapMasterPassTitle:"Pase de Maestro",iapMasterPassDesc:"Autolimpieza, más subidas de rareza y +1 regateo",iapVipPassTitle:"Pase VIP",iapVipPassDesc:"+25% ventas, ×2 ingresos y más Cajas Doradas",iapPackBoostTitle:"Pack Impulso",iapPackBoostDesc:"8 Rayos X y +25% en ventas (10 min)",iapPackBoostBadge:"Top",iapPackGoldenTitle:"Pack Dorado",iapPackGoldenDesc:"2 Cajas Doradas (Legendario+), 12 Rayos X, +25% (20 min)",iapPackGoldenBadge:"×2",iapPackMegaTitle:"Mega Bóveda",iapPackMegaDesc:"5 Cajas Doradas (Legendario+), 25 Rayos X, +25% (60 min)",iapPackMegaBadge:"×5",iapTycoonBundleTitle:"Pack Magnate",iapTycoonBundleDesc:"Los 4 pases permanentes en un pack",iapBundleBadge:"-43%",tycoonOfferTitle:"¿Listo para las grandes ligas?",tycoonOfferSub:"Multiplica tus ganancias y quita los anuncios para siempre",locReadyToast:"Nueva zona disponible",purchased:"Comprado",goldenBanner:"¡CAJA DORADA! ¡Gratis!",notEnoughCoins:"¡No tienes suficientes monedas!",freeGoldenBadge:"GRATIS",itemCounter:"Objeto",estValue:"Valor",closeBtn:"Cerrar",newCollectionItem:"¡NUEVO PARA EL MUSEO!",dealClosed:"¡Venta cerrada!",legendSuccess:"¡Leyenda creída! +35%",legendFail:"No creyó la leyenda…",soundOn:"Sonido activado",soundOff:"Sonido desactivado",playerYou:"TÚ",playerGuest:"Jugador",xrayNewShort:"NUEVO",xrayVerdictProfit:"Rentable",xrayVerdictFair:"Justo",xrayVerdictRisk:"Riesgo",hiddenStashFound:"Dinero oculto:",charismaShieldSaved:"¡Carisma salvó paciencia!",charismaShieldHint:"El 1.er fallo no gasta paciencia",managerShiftToast:"Turno de gerentes:",expressPityToast:"¡Caja élite en la cinta!",shopSecFreeTask:"Tarea gratis",shopSecQuickPacks:"Packs Rápidos",shopSecBonuses:"Bonos gratis",shopSecPremium:"Prémium",shopTaskGo:"Abrir",shopTaskClaim:"Cobrar",shopTaskDone:"Listo",shopTaskToast:"Premio de tarea",shopTaskRewardGolden:"Caja Dorada (Legendario+)",starterOfferTitle:"Impulso inicial",starterOfferSub:"¡Buen comienzo! Acelera la caza de hallazgos raros:",starterOfferBadge:"Inicio",starterOfferOrFree:"O llévatelo gratis:",starterOfferLater:"Más tarde",shopHappyHourTitle:"Hora Feliz",tgShareBtn:"Compartir",tgShareInviteTitle:"Invitar",tgShareInviteDescBonus:"+2 Rayos X para ti y tu amigo",tgShareInviteDesc:"Tu amigo recibe +2 Rayos X con tu enlace",tgInviteWelcomeToast:"¡Regalo de invitación!",tgStoryBtn:"Historia",tgStoryTitle:"Historia",tgStoryDescBonus:"Comparte en Historias: +2 Rayos X",tgStoryDesc:"Publica en Telegram Stories",tgStoryWidgetName:"Jugar",tgHomeTitle:"Inicio",tgHomeDescBonus:"Acceso directo en tu móvil: +3 Rayos X",tgHomeDesc:"Acceso rápido desde la pantalla de inicio",tgHomeBtn:"Añadir",tgRemindBtn:"Avísame mañana (+1 Rayos X)",tgRemindEnabledToast:"¡Avisos activados! +1 Rayos X",tgHomeAddedToast:"¡Acceso añadido: +3 Rayos X!",dailyBoxTitle:"Caja del día",dailyBoxDesc:"La misma caja para todos hoy",dailyBoxOpenBtn:"Abrir",dailyBoxDoneTitle:"Caja del día lista",dailyBoxResultSub:"Comparte tu resultado sin spoilers",dailyBoxBusyToast:"Termina la caja actual primero",dailyBoxStreakBadge:"Racha",dailyBoxStreakReward:"Bono de racha",dayShortSuffix:"d",dailyBoxTomorrowHint:"Mañana",duelCardTitle:"Duelo",duelCardDesc:"Misma caja para dos. ¡Envía el enlace al chat!",duelCardBtn:"Retar",duelCardEmpty:"Listo por hoy",duelInviteTitle:"Reto de un amigo",duelInviteSub:"¡Abre la misma caja de 3 objetos y supera su trato!",duelInviteTarget:"Meta a vencer",duelInviteAccept:"Abrir caja gratis",duelResultNewTitle:"Duelo listo",duelResultWinTitle:"¡Ganaste!",duelResultTieTitle:"¡Empate!",duelResultLossTitle:"¡Muy cerca!",duelResultYou:"Tú",duelResultFriend:"Amigo",duelResultNewSub:"Envía el enlace - tu amigo recibirá exactamente los mismos objetos",duelResultWinBonus:"Bono de victoria",duelShareBtn:"Retar a un amigo",duelRematchBtn:"Nuevo duelo",duelDoneToast:"Ya jugaste este reto",adUnavailable:"Anuncio no disponible ahora",missionFirstUnbox:"Abre tu primer paquete",missionFirstAuction:"Vende un objeto en Subasta",missionFirstXray:"Escanea un paquete con Rayos X",missionFirstUpgrade:"Compra tu 1.ª mejora de almacén",missionFirstMuseum:"Reúne 5 objetos en el Museo",missionUnlockPickup:"Desbloquea Punto de Barrio",missionCrackHeavy:"Abre un Cajón de Aduana o Caja Fuerte",missionMuseumFive:"Reúne 10 objetos en el Museo",missionUnlockCustoms:"Desbloquea Aduana Central",missionMuseumTwentyFive:"Reúne 25 objetos en el Museo",missionUnlockAuction:"Desbloquea Casa de Subastas",missionUnlockVault:"Desbloquea Bóveda Secreta",missionUnlockTokyo:"Desbloquea Tokio",missionTokyoMuseum:"Consigue 6 piezas de Tokio",missionUnlockYokohama:"Desbloquea Yokohama",missionUnlockImperial:"Desbloquea Archivo Imperial",tokyoWelcomeTitle:"¡Bienvenido a Tokio!",tokyoWelcomeSub:"Nueva ciudad abierta. ¡Tus mejoras y el Museo siguen contigo!",tokyoWelcomeRow1:"5 distritos: de Akihabara al Archivo Imperial (hasta ×54)",tokyoWelcomeRow2:"23 reliquias de Tokio, 4 cajas japonesas y 2 salas +35%",tokyoWelcomeRow3:"Compradores locales de Tokio y Cofres de Laca exclusivos",tokyoWelcomeBtn:"¡A la cinta!",missionClaimedToast:"¡Objetivo cumplido!",sessionExpiredToast:"Sesión caducada: vuelve a abrir la app"},de:{gameTitle:"Verlorene Pakete",tabWarehouse:"Lager",tabMuseum:"Museum",tabUpgrades:"Ausbau",tabLocations:"Karte",buyParcel:"Kaufen",openParcelFree:"Öffnen",skipParcel:"Weiter",xrayScan:"Röntgen",shakeHint:"Paket antippen zum Schütteln",shakeHintDesktop:"Paket anklicken zum Schütteln",firstBoxHint:"Tippen zum Gratis-Öffnen!",firstBoxHintDesktop:"Klicken zum Gratis-Öffnen!",goldenBoxHint:"Tippen für die Gold-Box!",goldenBoxHintDesktop:"Klicken für die Gold-Box!",weightUnit:"kg",secUnit:"Sek.",numThousandShort:"Tsd.",numMillionShort:"Mio.",customsBayPlate:"TOR-04",tapeLabelFragile:"VORSICHT",tapeLabelSale:"AKTION",tapeLabelOk:"GUT",stepUnbox:"Öffnen",stepRestore:"Reinigen",stepTrade:"Tresen",goldenShort:"Gold-Box",marketFair:"Marktpreis",rattleGlass:"Glasklirren!",rattleMetal:"Schweres Metall!",rattleTicking:"Tick-Tack innen!",rattleRustle:"Leises Rascheln…",rattleMystery:"Seltsames Summen…",swipeToCut:"Ziehen oder klicken",swipeToCutTouch:"Band aufwischen",unboxSuitcase:"Schnallen klicken oder ziehen",unboxSuitcaseTouch:"Schnallen ziehen oder antippen",unboxCustoms:"Verschlüsse klicken oder ziehen",unboxCustomsTouch:"Verschlüsse ziehen oder antippen",unboxSafe:"Tresorrad drehen oder klicken",unboxSafeTouch:"Tresorrad drehen oder antippen",unboxLacquer:"Klicke oder schiebe die Türen",unboxLacquerTouch:"Tippe oder schiebe die Türen",unboxGacha:"Kurbel drehen oder klicken",unboxGachaTouch:"Kurbel drehen oder tippen",unboxFuroshiki:"Knoten ziehen oder klicken",unboxFuroshikiTouch:"Knoten ziehen oder tippen",unboxShogun:"Alle 3 Siegel brechen",unboxShogunTouch:"3 Siegel wischen oder tippen",unboxedTitle:"Gefunden:",scrubTitle:"Zum Reinigen",scrubHint:"Staub & Rost wegwischen!",scrubDone:"Wie neu!",rarityUpgraded:"Seltenheit erhöht!",skipScrub:"So lassen",continueBtn:"Zum Tresen",restoreHintSpray:"Hartnäckige Krusten einsprühen!",restoreHintPolish:"Poliere auf 100% für den Höchstpreis!",restoreMysteryItem:"Unbekannter Fund",restoreToolSpray:"Reiniger",restoreToolSponge:"Schwamm",restoreToolMicrofiber:"Mikrofaser",restoreToolPolisher:"Polierer",restoreTakeClean:"Nehmen",restoreAutoClean:"Auto-Putz",sellNow:"Verkaufen für",raisePrice:"+20% Preis",tellLegend:"Legende +35%",vipAuction:"VIP-Auktion",museumAutoAddedOne:"Neues Exponat im Museum!",museumAutoAddedMany:"{n} neue Exponate im Museum!",patience:"Geduld",favoriteBonus:"Liebt das!",callBackAd:"Zurückrufen",nextItem:"Weiter",sellCheap:"Schnellverkauf",auctionTitle:"AUKTION",auctionEndsIn:"Hammer fällt in",auctionLeading:"Höchstgebot",auctionSold:"VERKAUFT!",auctionHypeBtn:"Saal anheizen!",auctionHypedMax:"Volle Stimmung!",museumTitle:"Sammlungsmuseum",museumAll:"Alle Säle",museumSetReward:"Voller Saal: {pct} Verkauf",museumMasterpiece:"Meisterwerk",museumItemBonus:"+1% auf alle Verkäufe dauerhaft",museumHintCommon:"Kommt von Anfang an in allen Paketen vor.",museumHintCommonLondon:"Am häufigsten in London (Garage, Paketfiliale) oder mit dem Sammlerkatalog.",museumHintMid:"Häufiger in Koffern, Zollkisten & mit Lieferglück-Ausbau.",museumHintHigh:"In Panzertresoren, Gold-Boxen & hohen Standorten zu finden.",museumHintTokyo:"In Tokio-Paketen zu finden. Schalte Tokio auf der Karte frei!",museumTokyoLockTag:"Ab Tokio verfügbar",upgradesTitle:"Lager-Ausbau",levelShort:"St.",maxLevel:"MAX",locationsTitle:"Standort-Karte",locActive:"Aktiv",locSelect:"Wechseln",locLockedPrev:"Erst freischalten:",dailyTitle:"Tagesbelohnungen",dailySubtitle:"Gratis Gold-Box an Tag 7!",dailyTodayTag:"Heute",dailyNextIn:"Nächste in",dailyVipShort:"Gold-Box",dayLabel:"Tag",claimBtn:"Abholen",claimedToday:"Heutige Belohnung abgeholt!",offlineTitle:"Lagerleiter-Einkommen",offlineDesc:"Deine Lagerleiter haben verdient:",collectNormal:"Abholen",collectDoubleAd:"×2 einsammeln",leaderboardTitle:"Bestenliste",leaderboardEmpty:"Noch leer. Sei der Erste!",lbTabWeekly:"Woche",lbTabAllTime:"Gesamt",lbWeeklyResetIn:"Reset in",lbWeeklyEmpty:"Verkaufe ein paar Funde für die Wochen-Liga!",lbLoadError:"Rangliste konnte nicht geladen werden. Verbindung prüfen.",retryBtn:"Erneut",hourShortSuffix:" Std",dailyTabRewards:"Belohnungen",dailyTabTasks:"Aufgaben",dailyQuestsSecTitle:"Tagesaufgaben",dqOpenParcels:"Öffne 3 Pakete",dqCleanItems:"Poliere 2 Funde auf 100%",dqSellItems:"Verkaufe 5 Funde",dqBonusTitle:"Bonus für alle 3",dqDoneLabel:"Fertig",dqClaimShort:"Holen",iapPackStarterTitle:"Starter-Pack",iapPackStarterDesc:"1 Gold-Box (Legendär+), 6 Röntgen, +25% Verkauf (10 Min)",iapPackStarterBadge:"-70%",shopTitle:"Laden",iapNoAdsTitle:"Keine Werbung",iapNoAdsDesc:"Keine Werbung zwischen Paketen mehr",iapXrayTitle:"Endlos-Röntgen",iapXrayDesc:"Unbegrenztes Röntgen für immer",iapMasterPassTitle:"Meister-Pass",iapMasterPassDesc:"Auto-Putz für alles, öfter höhere Seltenheit, +1 Zug",iapVipPassTitle:"VIP-Pass",iapVipPassDesc:"+25% Verkauf, 2× Einkommen, mehr Gold-Boxen",iapPackBoostTitle:"Boost-Pack",iapPackBoostDesc:"8 Röntgen und +25% Verkaufserlös (10 Min)",iapPackBoostBadge:"Hit",iapPackGoldenTitle:"Gold-Pack",iapPackGoldenDesc:"2 Gold-Boxen (Legendär+), 12 Röntgen, +25% (20 Min)",iapPackGoldenBadge:"×2",iapPackMegaTitle:"Mega-Tresor",iapPackMegaDesc:"5 Gold-Boxen (Legendär+), 25 Röntgen, +25% (60 Min)",iapPackMegaBadge:"×5",iapTycoonBundleTitle:"Tycoon-Pack",iapTycoonBundleDesc:"Alle 4 Dauer-Pässe in einem Paket",iapBundleBadge:"-43%",tycoonOfferTitle:"Bereit für die Oberliga?",tycoonOfferSub:"Steigere deine Einnahmen dauerhaft ohne Pop-up-Werbung",locReadyToast:"Neuer Bezirk verfügbar",purchased:"Gekauft",goldenBanner:"GOLD-BOX! Gratis!",notEnoughCoins:"Nicht genug Münzen!",freeGoldenBadge:"GRATIS",itemCounter:"Objekt",estValue:"Wert",closeBtn:"Schließen",newCollectionItem:"NEU FÜRS MUSEUM!",dealClosed:"Verkauf abgeschlossen!",legendSuccess:"Legende geglaubt! +35%",legendFail:"Glaubt die Story nicht…",soundOn:"Ton An",soundOff:"Ton Aus",playerYou:"DU",playerGuest:"Spieler",xrayNewShort:"NEU",xrayVerdictProfit:"Gewinn",xrayVerdictFair:"Fair",xrayVerdictRisk:"Risiko",hiddenStashFound:"Geheimes Bargeld:",charismaShieldSaved:"Charisma rettet Geduld!",charismaShieldHint:"1. Fehlversuch kostet keine Geduld",managerShiftToast:"Lagerleiter-Bonus:",expressPityToast:"Top-Paket auf dem Band!",shopSecFreeTask:"Gratis-Aufgabe",shopSecQuickPacks:"Schnell-Packs",shopSecBonuses:"Gratis-Boni",shopSecPremium:"Premium",shopTaskGo:"Öffnen",shopTaskClaim:"Holen",shopTaskDone:"Fertig",shopTaskToast:"Aufgaben-Bonus",shopTaskRewardGolden:"Gold-Box (Legendär+)",starterOfferTitle:"Starter-Boost",starterOfferSub:"Starker Start! Beschleunige deine Jagd auf seltene Funde:",starterOfferBadge:"Starter",starterOfferOrFree:"Oder gratis sichern:",starterOfferLater:"Später",shopHappyHourTitle:"Happy Hour",tgShareBtn:"Teilen",tgShareInviteTitle:"Einladen",tgShareInviteDescBonus:"+2 Röntgen für dich und deinen Freund",tgShareInviteDesc:"Dein Freund bekommt +2 Röntgen über deinen Link",tgInviteWelcomeToast:"Freundes-Bonus!",tgStoryBtn:"Story",tgStoryTitle:"Story",tgStoryDescBonus:"In Stories teilen: +2 Röntgen",tgStoryDesc:"In Telegram Stories teilen",tgStoryWidgetName:"Spielen",tgHomeTitle:"Startseite",tgHomeDescBonus:"App-Symbol aufs Handy: +3 Röntgen",tgHomeDesc:"Schnellstart vom Startbildschirm",tgHomeBtn:"Hinzufügen",tgRemindBtn:"Morgen erinnern (+1 Röntgen)",tgRemindEnabledToast:"Erinnerungen aktiv! +1 Röntgen",tgHomeAddedToast:"Verknüpfung erstellt: +3 Röntgen!",dailyBoxTitle:"Tagespaket",dailyBoxDesc:"Heute dasselbe Paket für alle",dailyBoxOpenBtn:"Öffnen",dailyBoxDoneTitle:"Tagespaket fertig",dailyBoxResultSub:"Teile dein Ergebnis ohne Spoiler",dailyBoxBusyToast:"Beende zuerst das aktuelle Paket",dailyBoxStreakBadge:"Serie",dailyBoxStreakReward:"Serien-Bonus",dayShortSuffix:"T",dailyBoxTomorrowHint:"Morgen",duelCardTitle:"Duell",duelCardDesc:"Dasselbe Paket für zwei. Link in den Chat senden!",duelCardBtn:"Duell",duelCardEmpty:"Für heute fertig",duelInviteTitle:"Herausforderung",duelInviteSub:"Öffne genau dasselbe Paket und schlag den Gewinn!",duelInviteTarget:"Zielwert",duelInviteAccept:"Gratis öffnen",duelResultNewTitle:"Duell bereit",duelResultWinTitle:"Gewonnen!",duelResultTieTitle:"Unentschieden!",duelResultLossTitle:"Knapp vorbei!",duelResultYou:"Du",duelResultFriend:"Freund",duelResultNewSub:"Schick den Link - dein Freund bekommt dieselben 3 Funde",duelResultWinBonus:"Sieg-Bonus",duelShareBtn:"Herausfordern",duelRematchBtn:"Neues Duell",duelDoneToast:"Dieses Duell hast du schon gespielt",adUnavailable:"Werbung gerade nicht verfügbar",missionFirstUnbox:"Öffne dein erstes Paket",missionFirstAuction:"Verkaufe einen Fund per Auktion",missionFirstXray:"Scanne ein Paket mit Röntgen",missionFirstUpgrade:"Kaufe deinen 1. Lager-Ausbau",missionFirstMuseum:"Entdecke 5 Museums-Exponate",missionUnlockPickup:"Schalte Paketfiliale frei",missionCrackHeavy:"Öffne eine Zollkiste oder einen Tresor",missionMuseumFive:"Entdecke 10 Museums-Exponate",missionUnlockCustoms:"Schalte das Zolllager frei",missionMuseumTwentyFive:"Entdecke 25 Museums-Exponate",missionUnlockAuction:"Schalte das Auktionshaus frei",missionUnlockVault:"Schalte den Geheimtresor frei",missionUnlockTokyo:"Öffne Tokio",missionTokyoMuseum:"Sammle 6 Tokio-Funde",missionUnlockYokohama:"Öffne Yokohama",missionUnlockImperial:"Öffne Kaiserliches Archiv",tokyoWelcomeTitle:"Willkommen in Tokio!",tokyoWelcomeSub:"Neue Stadt offen. Alle Upgrades und dein Museum bleiben erhalten!",tokyoWelcomeRow1:"5 Bezirke: von Akihabara bis ins Kaiserliche Archiv (bis ×54)",tokyoWelcomeRow2:"23 Tokio-Schätze, 4 Japan-Pakete & 2 Museumshallen (+35%)",tokyoWelcomeRow3:"Lokale Käufer in Tokio und exklusive Lacktruhen",tokyoWelcomeBtn:"Auf zum Band!",missionClaimedToast:"Ziel erreicht!",sessionExpiredToast:"Sitzung abgelaufen: App neu öffnen"},fr:{gameTitle:"Colis Perdus",tabWarehouse:"Entrepôt",tabMuseum:"Musée",tabUpgrades:"Améliorer",tabLocations:"Carte",buyParcel:"Acheter",openParcelFree:"Ouvrir",skipParcel:"Passer",xrayScan:"Rayon X",shakeHint:"Touche le colis pour le secouer",shakeHintDesktop:"Clique sur le colis pour le secouer",firstBoxHint:"Touche pour ouvrir ton colis GRATUIT !",firstBoxHintDesktop:"Clique pour ouvrir ton colis GRATUIT !",goldenBoxHint:"Touche la Boîte Dorée !",goldenBoxHintDesktop:"Clique sur la Boîte Dorée !",weightUnit:"kg",secUnit:"s",numThousandShort:"k",numMillionShort:"M",customsBayPlate:"QUAI-04",tapeLabelFragile:"FRAGILE",tapeLabelSale:"SOLDE",tapeLabelOk:"OK",stepUnbox:"Ouverture",stepRestore:"Nettoyage",stepTrade:"Comptoir",goldenShort:"Boîte Dorée",marketFair:"Prix juste",rattleGlass:"Bruit de verre !",rattleMetal:"Son métallique lourd !",rattleTicking:"Tic-tac dedans !",rattleRustle:"Léger froissement...",rattleMystery:"Drôle de bourdonnement...",swipeToCut:"Glisse ou clique le ruban",swipeToCutTouch:"Glisse sur le ruban",unboxSuitcase:"Clique ou tire les boucles",unboxSuitcaseTouch:"Tire ou touche les boucles",unboxCustoms:"Clique ou tire les loquets",unboxCustomsTouch:"Tire ou touche les loquets",unboxSafe:"Tourne ou clique le cadran",unboxSafeTouch:"Tourne ou touche le cadran",unboxLacquer:"Clique ou fais glisser",unboxLacquerTouch:"Touche ou fais glisser",unboxGacha:"Tourne la molette ou clique",unboxGachaTouch:"Tourne la molette ou touche",unboxFuroshiki:"Tire le nœud ou clique",unboxFuroshikiTouch:"Tire le nœud ou touche",unboxShogun:"Brise les 3 sceaux",unboxShogunTouch:"Glisse ou touche les 3 sceaux",unboxedTitle:"Trouvé dedans :",scrubTitle:"À nettoyer",scrubHint:"Frotte la poussière et la rouille !",scrubDone:"Comme neuf !",rarityUpgraded:"Rareté augmentée !",skipScrub:"Laisser tel quel",continueBtn:"Au comptoir",restoreHintSpray:"Vaporise les croûtes tenaces !",restoreHintPolish:"Lustre à 100% pour le prix max !",restoreMysteryItem:"Objet mystère",restoreToolSpray:"Spray",restoreToolSponge:"Éponge",restoreToolMicrofiber:"Microfibre",restoreToolPolisher:"Polisseuse",restoreTakeClean:"Prendre",restoreAutoClean:"Auto-nettoyage",sellNow:"Vendre",raisePrice:"+20% prix",tellLegend:"Légende +35%",vipAuction:"Enchères VIP",museumAutoAddedOne:"Nouvel objet au Musée !",museumAutoAddedMany:"{n} nouveaux objets au Musée !",patience:"Patience",favoriteBonus:"Adore ça !",callBackAd:"Rappeler",nextItem:"Suivant",sellCheap:"Vente rapide",auctionTitle:"ENCHÈRES",auctionEndsIn:"Fin dans",auctionLeading:"Meilleure offre",auctionSold:"VENDU !",auctionHypeBtn:"Chauffe la salle !",auctionHypedMax:"Salle en feu !",museumTitle:"Musée des collections",museumAll:"Toutes",museumSetReward:"Salle complète : {pct} sur ventes",museumMasterpiece:"Chef-d'œuvre",museumItemBonus:"+1% sur toutes les ventes à vie",museumHintCommon:"Trouvable dans tous les colis dès le début.",museumHintCommonLondon:"Plus fréquent à Londres (Garage, Point Relais) ou avec le Catalogue du musée.",museumHintMid:"Plus fréquent en valises, caisses douane et avec Chance.",museumHintHigh:"Dans les coffres blindés, Boîtes Dorées et zones avancées.",museumHintTokyo:"Trouvé dans les colis de Tokyo. Débloque la ville sur la Carte !",museumTokyoLockTag:"Débloqué à Tokyo",upgradesTitle:"Améliorations",levelShort:"Niv.",maxLevel:"MAX",locationsTitle:"Carte des lieux",locActive:"Actif",locSelect:"Aller",locLockedPrev:"Débloquer d'abord :",dailyTitle:"Bonus quotidiens",dailySubtitle:"Boîte Dorée offerte au Jour 7 !",dailyTodayTag:"Aujourd'hui",dailyNextIn:"Prochain dans",dailyVipShort:"Boîte Dorée",dayLabel:"Jour",claimBtn:"Prendre",claimedToday:"Déjà récupéré !",offlineTitle:"Gains des gérants",offlineDesc:"Pendant ton absence, l'entrepôt a gagné :",collectNormal:"Prendre",collectDoubleAd:"Prendre ×2",leaderboardTitle:"Classement",leaderboardEmpty:"Aucun score. Sois le premier !",lbTabWeekly:"Semaine",lbTabAllTime:"Tout temps",lbWeeklyResetIn:"Reset dans",lbWeeklyEmpty:"Vends quelques trouvailles pour entrer au classement !",lbLoadError:"Impossible de charger le classement. Vérifie ta connexion.",retryBtn:"Réessayer",hourShortSuffix:"h",dailyTabRewards:"Cadeaux",dailyTabTasks:"Tâches",dailyQuestsSecTitle:"Quêtes du jour",dqOpenParcels:"Ouvre 3 colis",dqCleanItems:"Nettoie 2 objets à 100%",dqSellItems:"Vends 5 trouvailles",dqBonusTitle:"Bonus 3 quêtes",dqDoneLabel:"Fait",dqClaimShort:"Prendre",iapPackStarterTitle:"Pack Départ",iapPackStarterDesc:"1 Boîte Dorée (Légendaire+), 6 Rayons X, +25% ventes (10 min)",iapPackStarterBadge:"-70%",shopTitle:"Boutique",iapNoAdsTitle:"Sans pub",iapNoAdsDesc:"Supprime les pubs entre colis à vie",iapXrayTitle:"Rayon X illimité",iapXrayDesc:"Scans Rayon X illimités à vie",iapMasterPassTitle:"Pass Maître",iapMasterPassDesc:"Auto-nettoyage, plus de bonus rareté, +1 tour",iapVipPassTitle:"Pass VIP",iapVipPassDesc:"+25% ventes, gains ×2, plus de Boîtes Dorées",iapPackBoostTitle:"Pack Boost",iapPackBoostDesc:"8 Rayons X et +25% sur les ventes (10 min)",iapPackBoostBadge:"Top",iapPackGoldenTitle:"Pack Or",iapPackGoldenDesc:"2 Boîtes Dorées (Légendaire+), 12 Rayons X, +25% (20 min)",iapPackGoldenBadge:"×2",iapPackMegaTitle:"Méga Coffre",iapPackMegaDesc:"5 Boîtes Dorées (Légendaire+), 25 Rayons X, +25% (60 min)",iapPackMegaBadge:"×5",iapTycoonBundleTitle:"Pack Magnat",iapTycoonBundleDesc:"Les 4 pass permanents dans un pack",iapBundleBadge:"-43%",tycoonOfferTitle:"Prêt pour la cour des grands ?",tycoonOfferSub:"Booste tes gains à vie et retire toutes les pubs",locReadyToast:"Nouvelle zone prête",purchased:"Acquis",goldenBanner:"BOÎTE DORÉE ! Gratuite !",notEnoughCoins:"Pas assez de pièces !",freeGoldenBadge:"GRATUIT",itemCounter:"Objet",estValue:"Valeur",closeBtn:"Fermer",newCollectionItem:"NOUVEAU AU MUSÉE !",dealClosed:"Affaire conclue !",legendSuccess:"Légende réussie ! +35%",legendFail:"Il n'y a pas cru...",soundOn:"Son activé",soundOff:"Son coupé",playerYou:"TOI",playerGuest:"Joueur",xrayNewShort:"NOUVEAU",xrayVerdictProfit:"Rentable",xrayVerdictFair:"Neutre",xrayVerdictRisk:"Risqué",hiddenStashFound:"Billets cachés :",charismaShieldSaved:"Charisme a sauvé la patience !",charismaShieldHint:"1er échec sans perte de patience",managerShiftToast:"Paie des gérants :",expressPityToast:"Caisse d'élite sur le tapis !",shopSecFreeTask:"Mission gratuite",shopSecQuickPacks:"Packs rapides",shopSecBonuses:"Bonus gratuits",shopSecPremium:"Premium",shopTaskGo:"Ouvrir",shopTaskClaim:"Prendre",shopTaskDone:"Fait",shopTaskToast:"Récompense de mission",shopTaskRewardGolden:"Boîte Dorée (Légendaire+)",starterOfferTitle:"Boost de départ",starterOfferSub:"Super départ ! Accélère ta chasse aux objets rares :",starterOfferBadge:"Départ",starterOfferOrFree:"Ou récupère gratuitement :",starterOfferLater:"Plus tard",shopHappyHourTitle:"Happy Hour",tgShareBtn:"Partager",tgShareInviteTitle:"Inviter",tgShareInviteDescBonus:"+2 Rayons X pour toi et ton ami",tgShareInviteDesc:"Ton ami reçoit +2 Rayons X via ton lien",tgInviteWelcomeToast:"Bonus d'invitation !",tgStoryBtn:"Story",tgStoryTitle:"Story",tgStoryDescBonus:"Publie en Story : +2 Rayons X",tgStoryDesc:"Partage le jeu en Story Telegram",tgStoryWidgetName:"Jouer",tgHomeTitle:"Raccourci",tgHomeDescBonus:"Icône sur l'écran : +3 Rayons X",tgHomeDesc:"Accès rapide depuis l'écran d'accueil",tgHomeBtn:"Ajouter",tgRemindBtn:"Rappel demain (+1 Rayon X)",tgRemindEnabledToast:"Rappels activés ! +1 Rayon X",tgHomeAddedToast:"Raccourci ajouté : +3 Rayons X !",dailyBoxTitle:"Colis du jour",dailyBoxDesc:"Même colis pour tous",dailyBoxOpenBtn:"Ouvrir",dailyBoxDoneTitle:"Colis du jour ouvert",dailyBoxResultSub:"Partage ton score sans spoiler",dailyBoxBusyToast:"Termine d'abord le colis en cours",dailyBoxStreakBadge:"Série",dailyBoxStreakReward:"Bonus de série",dayShortSuffix:"j",dailyBoxTomorrowHint:"Demain",duelCardTitle:"Duel",duelCardDesc:"Même colis pour deux. Envoie le lien !",duelCardBtn:"Défier",duelCardEmpty:"Fini pour aujourd'hui",duelInviteTitle:"Défi d'un ami",duelInviteSub:"Ouvre le même colis et fais un meilleur score !",duelInviteTarget:"Score à battre",duelInviteAccept:"Ouvrir gratuit",duelResultNewTitle:"Duel prêt",duelResultWinTitle:"Victoire !",duelResultTieTitle:"Égalité !",duelResultLossTitle:"Presque !",duelResultYou:"Toi",duelResultFriend:"Ami",duelResultNewSub:"Envoie ce lien - ton ami aura les mêmes 3 objets",duelResultWinBonus:"Bonus victoire",duelShareBtn:"Défier un ami",duelRematchBtn:"Nouveau duel",duelDoneToast:"Tu as déjà joué ce duel",adUnavailable:"Pub indisponible pour le moment",missionFirstUnbox:"Ouvre ton premier colis",missionFirstAuction:"Vends un objet aux enchères",missionFirstXray:"Scanne un colis au Rayon X",missionFirstUpgrade:"Achète ta 1re amélioration",missionFirstMuseum:"Trouve 5 objets du Musée",missionUnlockPickup:"Débloque Point Relais",missionCrackHeavy:"Ouvre une Caisse Douane ou un Coffre",missionMuseumFive:"Trouve 10 objets du Musée",missionUnlockCustoms:"Débloque Entrepôt Douane",missionMuseumTwentyFive:"Trouve 25 objets du Musée",missionUnlockAuction:"Débloque Salle des Ventes",missionUnlockVault:"Débloque Coffre Secret",missionUnlockTokyo:"Débloque Tokyo",missionTokyoMuseum:"Trouve 6 pièces de Tokyo",missionUnlockYokohama:"Débloque Yokohama",missionUnlockImperial:"Débloque Archives Impériales",tokyoWelcomeTitle:"Bienvenue à Tokyo !",tokyoWelcomeSub:"Nouvelle ville ouverte. Toutes tes améliorations et ton Musée restent acquis !",tokyoWelcomeRow1:"5 quartiers : d’Akihabara aux Archives Impériales (jusqu’à ×54)",tokyoWelcomeRow2:"23 trésors de Tokyo, 4 colis japonais et 2 salles +35%",tokyoWelcomeRow3:"Acheteurs locaux de Tokyo et Coffres en Laque exclusifs",tokyoWelcomeBtn:"C’est parti !",missionClaimedToast:"Objectif atteint !",sessionExpiredToast:"Session expirée : rouvrez la Mini App"},pt:{gameTitle:"Pacotes Perdidos",tabWarehouse:"Galpão",tabMuseum:"Museu",tabUpgrades:"Melhorias",tabLocations:"Mapa",buyParcel:"Comprar",openParcelFree:"Abrir",skipParcel:"Pular",xrayScan:"Raio-X",shakeHint:"Toque no pacote para sacudir",shakeHintDesktop:"Clique no pacote para sacudir",firstBoxHint:"Toque para abrir sua caixa GRÁTIS!",firstBoxHintDesktop:"Clique para abrir sua caixa GRÁTIS!",goldenBoxHint:"Toque na Caixa Dourada!",goldenBoxHintDesktop:"Clique na Caixa Dourada!",weightUnit:"kg",secUnit:"s",numThousandShort:"mil",numMillionShort:"M",customsBayPlate:"DOCA-04",tapeLabelFragile:"FRÁGIL",tapeLabelSale:"OFERTA",tapeLabelOk:"OK",stepUnbox:"Abrir",stepRestore:"Limpar",stepTrade:"Balcão",goldenShort:"Caixa Dourada",marketFair:"Preço justo",rattleGlass:"Barulho de vidro!",rattleMetal:"Som de metal pesado!",rattleTicking:"Tique-taque lá dentro!",rattleRustle:"Barulho leve...",rattleMystery:"Zumbido estranho...",swipeToCut:"Arraste ou clique na fita",swipeToCutTouch:"Deslize na fita",unboxSuitcase:"Clique ou puxe as fivelas",unboxSuitcaseTouch:"Puxe ou toque nas fivelas",unboxCustoms:"Clique ou puxe as travas",unboxCustomsTouch:"Puxe ou toque nas travas",unboxSafe:"Gire ou clique no segredo",unboxSafeTouch:"Gire ou toque no segredo",unboxLacquer:"Clique ou deslize as portas",unboxLacquerTouch:"Toque ou deslize as portas",unboxGacha:"Gire a alavanca ou clique",unboxGachaTouch:"Gire a alavanca ou toque",unboxFuroshiki:"Puxe o nó ou clique",unboxFuroshikiTouch:"Puxe o nó ou toque",unboxShogun:"Quebre os 3 selos",unboxShogunTouch:"Deslize ou toque nos 3 selos",unboxedTitle:"Achado dentro:",scrubTitle:"Para limpar",scrubHint:"Tire a poeira e a ferrugem!",scrubDone:"Brilhando como novo!",rarityUpgraded:"Raridade aumentada!",skipScrub:"Deixar assim",continueBtn:"Ao balcão",restoreHintSpray:"Borrife spray nas crostas!",restoreHintPolish:"Lustre até 100% para o preço máximo!",restoreMysteryItem:"Item misterioso",restoreToolSpray:"Spray",restoreToolSponge:"Esponja",restoreToolMicrofiber:"Microfibra",restoreToolPolisher:"Polidor",restoreTakeClean:"Pegar",restoreAutoClean:"Auto-limpar",sellNow:"Vender por",raisePrice:"+20% preço",tellLegend:"Lenda +35%",vipAuction:"Leilão VIP",museumAutoAddedOne:"Novo item no Museu!",museumAutoAddedMany:"{n} novos itens no Museu!",patience:"Paciência",favoriteBonus:"Adora isso!",callBackAd:"Chamar",nextItem:"Próximo",sellCheap:"Venda rápida",auctionTitle:"LEILÃO",auctionEndsIn:"Martelo em",auctionLeading:"Maior lance",auctionSold:"VENDIDO!",auctionHypeBtn:"Agite a sala!",auctionHypedMax:"Sala no auge!",museumTitle:"Museu de coleções",museumAll:"Todas",museumSetReward:"Sala completa: {pct} nas vendas",museumMasterpiece:"Obra-prima",museumItemBonus:"+1% em todas as vendas para sempre",museumHintCommon:"Aparece em qualquer pacote desde o início.",museumHintCommonLondon:"Mais comum em Londres (Garagem, Ponto de Retirada) ou com o Catálogo do Museu.",museumHintMid:"Mais comum em malas, caixas aduaneiras e com Sorte.",museumHintHigh:"Em cofres blindados, Caixas Douradas e zonas altas.",museumHintTokyo:"Cai em pacotes de Tóquio. Desbloqueie a cidade no Mapa!",museumTokyoLockTag:"Desbloqueia em Tóquio",upgradesTitle:"Melhorias do galpão",levelShort:"Nv.",maxLevel:"MÁX",locationsTitle:"Mapa de locais",locActive:"Ativo",locSelect:"Ir",locLockedPrev:"Desbloqueie antes:",dailyTitle:"Bônus diários",dailySubtitle:"Caixa Dourada grátis no Dia 7!",dailyTodayTag:"Hoje",dailyNextIn:"Próximo em",dailyVipShort:"Caixa Dourada",dayLabel:"Dia",claimBtn:"Resgatar",claimedToday:"Já resgatado!",offlineTitle:"Ganhos dos gerentes",offlineDesc:"Enquanto você esteve fora, o galpão lucrou:",collectNormal:"Coletar",collectDoubleAd:"Pegar ×2",leaderboardTitle:"Ranking",leaderboardEmpty:"Ainda vazio. Seja o primeiro!",lbTabWeekly:"Semana",lbTabAllTime:"Geral",lbWeeklyResetIn:"Reinicia em",lbWeeklyEmpty:"Venda alguns achados para entrar no ranking da semana!",lbLoadError:"Não foi possível carregar o ranking. Verifique a conexão.",retryBtn:"Tentar de novo",hourShortSuffix:"h",dailyTabRewards:"Prêmios",dailyTabTasks:"Tarefas",dailyQuestsSecTitle:"Missões diárias",dqOpenParcels:"Abra 3 caixas",dqCleanItems:"Limpe 2 itens até 100%",dqSellItems:"Venda 5 achados",dqBonusTitle:"Bônus das 3 missões",dqDoneLabel:"Feito",dqClaimShort:"Pegar",iapPackStarterTitle:"Pacote Inicial",iapPackStarterDesc:"1 Caixa Dourada (Lendário+), 6 Raios-X, +25% vendas (10 min)",iapPackStarterBadge:"-70%",shopTitle:"Loja",iapNoAdsTitle:"Sem anúncios",iapNoAdsDesc:"Remove anúncios entre caixas para sempre",iapXrayTitle:"Raio-X infinito",iapXrayDesc:"Scans de Raio-X infinitos para sempre",iapMasterPassTitle:"Passe Mestre",iapMasterPassDesc:"Auto-limpeza, mais upgrades de raridade e +1 rodada",iapVipPassTitle:"Passe VIP",iapVipPassDesc:"+25% vendas, lucro ×2, mais Caixas Douradas",iapPackBoostTitle:"Pacote Boost",iapPackBoostDesc:"8 Raios-X e +25% nas vendas (10 min)",iapPackBoostBadge:"Top",iapPackGoldenTitle:"Pacote Ouro",iapPackGoldenDesc:"2 Caixas Douradas (Lendário+), 12 Raios-X, +25% (20 min)",iapPackGoldenBadge:"×2",iapPackMegaTitle:"Mega Cofre",iapPackMegaDesc:"5 Caixas Douradas (Lendário+), 25 Raios-X, +25% (60 min)",iapPackMegaBadge:"×5",iapTycoonBundleTitle:"Pacote Magnata",iapTycoonBundleDesc:"Todos os 4 passes permanentes em um pacote",iapBundleBadge:"-43%",tycoonOfferTitle:"Pronto para a elite?",tycoonOfferSub:"Aumente os lucros para sempre e remova todos os anúncios",locReadyToast:"Novo local disponível",purchased:"Comprado",goldenBanner:"CAIXA DOURADA! Grátis!",notEnoughCoins:"Moedas insuficientes!",freeGoldenBadge:"GRÁTIS",itemCounter:"Item",estValue:"Valor",closeBtn:"Fechar",newCollectionItem:"NOVO NO MUSEU!",dealClosed:"Negócio fechado!",legendSuccess:"A lenda colou! +35%",legendFail:"Não caiu na história...",soundOn:"Som ligado",soundOff:"Som mudo",playerYou:"VOCÊ",playerGuest:"Jogador",xrayNewShort:"NOVO",xrayVerdictProfit:"Lucro",xrayVerdictFair:"Empate",xrayVerdictRisk:"Risco",hiddenStashFound:"Dinheiro escondido:",charismaShieldSaved:"Carisma salvou a paciência!",charismaShieldHint:"1ª falha não gasta paciência",managerShiftToast:"Turno dos gerentes:",expressPityToast:"Caixa elite na esteira!",shopSecFreeTask:"Tarefa grátis",shopSecQuickPacks:"Pacotes rápidos",shopSecBonuses:"Bônus grátis",shopSecPremium:"Premium",shopTaskGo:"Abrir",shopTaskClaim:"Pegar",shopTaskDone:"Feito",shopTaskToast:"Prêmio da tarefa",shopTaskRewardGolden:"Caixa Dourada (Lendário+)",starterOfferTitle:"Impulso inicial",starterOfferSub:"Ótimo começo! Acelere sua caça a itens raros:",starterOfferBadge:"Início",starterOfferOrFree:"Ou pegue grátis:",starterOfferLater:"Depois",shopHappyHourTitle:"Happy Hour",tgShareBtn:"Enviar",tgShareInviteTitle:"Convidar",tgShareInviteDescBonus:"+2 Raios-X para você e seu amigo",tgShareInviteDesc:"Seu amigo ganha +2 Raios-X pelo seu link",tgInviteWelcomeToast:"Bônus de convite!",tgStoryBtn:"Story",tgStoryTitle:"Story",tgStoryDescBonus:"Poste nos Stories: +2 Raios-X",tgStoryDesc:"Compartilhe nos Stories do Telegram",tgStoryWidgetName:"Jogar",tgHomeTitle:"Atalho",tgHomeDescBonus:"Ícone no celular: +3 Raios-X",tgHomeDesc:"Acesso rápido na tela inicial",tgHomeBtn:"Adicionar",tgRemindBtn:"Lembrar amanhã (+1 Raio-X)",tgRemindEnabledToast:"Lembretes ativados! +1 Raio-X",tgHomeAddedToast:"Atalho criado: +3 Raios-X!",dailyBoxTitle:"Caixa do dia",dailyBoxDesc:"Mesma caixa para todos",dailyBoxOpenBtn:"Abrir",dailyBoxDoneTitle:"Caixa do dia aberta",dailyBoxResultSub:"Compartilhe seu resultado sem spoilers",dailyBoxBusyToast:"Termine o pacote atual primeiro",dailyBoxStreakBadge:"Sequência",dailyBoxStreakReward:"Bônus de sequência",dayShortSuffix:"d",dailyBoxTomorrowHint:"Amanhã",duelCardTitle:"Duelo",duelCardDesc:"Mesma caixa para dois. Mande o link!",duelCardBtn:"Desafiar",duelCardEmpty:"Feito por hoje",duelInviteTitle:"Desafio de amigo",duelInviteSub:"Abra a mesma caixa e lucre mais que ele!",duelInviteTarget:"Meta do amigo",duelInviteAccept:"Abrir grátis",duelResultNewTitle:"Duelo pronto",duelResultWinTitle:"Você venceu!",duelResultTieTitle:"Empate!",duelResultLossTitle:"Quase lá!",duelResultYou:"Você",duelResultFriend:"Amigo",duelResultNewSub:"Mande no chat - seu amigo recebe os mesmos 3 itens",duelResultWinBonus:"Bônus de vitória",duelShareBtn:"Desafiar amigo",duelRematchBtn:"Novo duelo",duelDoneToast:"Você já jogou este duelo",adUnavailable:"Anúncio indisponível agora",missionFirstUnbox:"Abra seu primeiro pacote",missionFirstAuction:"Venda um item no leilão",missionFirstXray:"Escaneie um pacote com Raio-X",missionFirstUpgrade:"Compre sua 1ª melhoria",missionFirstMuseum:"Encontre 5 itens do Museu",missionUnlockPickup:"Desbloqueie Ponto de Retirada",missionCrackHeavy:"Abra uma Caixa Aduaneira ou Cofre",missionMuseumFive:"Encontre 10 itens do Museu",missionUnlockCustoms:"Desbloqueie Galpão da Alfândega",missionMuseumTwentyFive:"Encontre 25 itens do Museu",missionUnlockAuction:"Desbloqueie Casa de Leilões",missionUnlockVault:"Desbloqueie Cofre Secreto",missionUnlockTokyo:"Desbloqueie Tóquio",missionTokyoMuseum:"Colete 6 itens de Tóquio",missionUnlockYokohama:"Desbloqueie Yokohama",missionUnlockImperial:"Desbloqueie Arquivo Imperial",tokyoWelcomeTitle:"Bem-vindo a Tóquio!",tokyoWelcomeSub:"Nova cidade aberta. Todas as melhorias e o Museu continuam com você!",tokyoWelcomeRow1:"5 bairros: de Akihabara ao Arquivo Imperial (até ×54)",tokyoWelcomeRow2:"23 relíquias de Tóquio, 4 pacotes japoneses e 2 salas +35%",tokyoWelcomeRow3:"Compradores locais de Tóquio e Baús de Laca exclusivos",tokyoWelcomeBtn:"Abrir caixas!",missionClaimedToast:"Meta concluída!",sessionExpiredToast:"Sessão expirada: reabra o Mini App"},ko:{gameTitle:"분실 택배",tabWarehouse:"창고",tabMuseum:"박물관",tabUpgrades:"강화",tabLocations:"지도",buyParcel:"구매",openParcelFree:"열기",skipParcel:"넘기기",xrayScan:"엑스레이",shakeHint:"택배를 탭해 흔들어 보세요",shakeHintDesktop:"택배를 클릭해 흔들어 보세요",firstBoxHint:"탭해서 무료 상자 열기!",firstBoxHintDesktop:"클릭해서 무료 상자 열기!",goldenBoxHint:"탭해서 황금 상자 열기!",goldenBoxHintDesktop:"클릭해서 황금 상자 열기!",weightUnit:"kg",secUnit:"초",numThousandShort:"K",numMillionShort:"M",customsBayPlate:"도크-04",tapeLabelFragile:"파손주의",tapeLabelSale:"할인",tapeLabelOk:"OK",stepUnbox:"개봉",stepRestore:"복원",stepTrade:"판매대",goldenShort:"황금 상자",marketFair:"적정가",rattleGlass:"유리 부딪히는 소리!",rattleMetal:"묵직한 금속 소리!",rattleTicking:"안에서 째깍째깍!",rattleRustle:"사각거리는 소리...",rattleMystery:"기묘한 울림...",swipeToCut:"테이프를 드래그/클릭",swipeToCutTouch:"테이프를 스와이프",unboxSuitcase:"버클을 클릭하거나 아래로 당기세요",unboxSuitcaseTouch:"버클을 아래로 당기거나 탭하세요",unboxCustoms:"걸쇠를 클릭하거나 위로 당기세요",unboxCustomsTouch:"걸쇠를 위로 당기거나 탭하세요",unboxSafe:"다이얼을 돌리거나 클릭하세요",unboxSafeTouch:"다이얼을 돌리거나 탭하세요",unboxLacquer:"클릭하거나 양옆으로 밀어요",unboxLacquerTouch:"탭하거나 양옆으로 밀어요",unboxGacha:"손잡이를 돌리거나 클릭해요",unboxGachaTouch:"손잡이를 돌리거나 탭해요",unboxFuroshiki:"매듭을 당기거나 클릭해요",unboxFuroshikiTouch:"매듭을 당기거나 탭해요",unboxShogun:"봉인 3개를 모두 해제해요",unboxShogunTouch:"봉인 3개를 밀거나 탭해요",unboxedTitle:"발견한 아이템:",scrubTitle:"복원 대기",scrubHint:"먼지와 녹을 닦아내세요!",scrubDone:"새것처럼 반짝여요!",rarityUpgraded:"등급 상승!",skipScrub:"그대로 두기",continueBtn:"판매대로",restoreHintSpray:"찌든 때에 스프레이를 뿌려요!",restoreHintPolish:"100% 광택으로 최고가 달성!",restoreMysteryItem:"정체불명 물품",restoreToolSpray:"스프레이",restoreToolSponge:"스펀지",restoreToolMicrofiber:"극세사",restoreToolPolisher:"광택기",restoreTakeClean:"받기",restoreAutoClean:"자동 복원",sellNow:"판매",raisePrice:"가격 +20%",tellLegend:"전설 +35%",vipAuction:"VIP 경매",museumAutoAddedOne:"박물관에 새 전시품 등록!",museumAutoAddedMany:"박물관에 새 전시품 {n}개 등록!",patience:"인내심",favoriteBonus:"취향 저격!",callBackAd:"다시 부르기",nextItem:"다음",sellCheap:"빠른 처분",auctionTitle:"경매",auctionEndsIn:"낙찰까지",auctionLeading:"최고가 입찰",auctionSold:"낙찰 완료!",auctionHypeBtn:"분위기 띄우기!",auctionHypedMax:"열기 최고조!",museumTitle:"컬렉션 박물관",museumAll:"전체",museumSetReward:"전시관 완성: 판매가 {pct}",museumMasterpiece:"전시관 걸작",museumItemBonus:"모든 판매가 영구 +1%",museumHintCommon:"처음부터 모든 택배에서 발견할 수 있어요.",museumHintCommonLondon:"런던(차고, 동네 택배 보관소)이나 컬렉터 도감 업그레이드 시 더 자주 나와요.",museumHintMid:"빈티지 가방, 세관 상자, 행운 강화로 더 자주 나와요.",museumHintHigh:"철제 금고, 황금 상자, 상위 지역에서 발견해요.",museumHintTokyo:"도쿄 택배에서 등장해요. 지도에서 두 번째 도시를 열어보세요!",museumTokyoLockTag:"도쿄에서 해금",upgradesTitle:"창고 업그레이드",levelShort:"Lv.",maxLevel:"MAX",locationsTitle:"지역 지도",locActive:"현재 위치",locSelect:"이동",locLockedPrev:"먼저 잠금 해제:",dailyTitle:"출석 보상",dailySubtitle:"7일 차에 무료 황금 상자 지급!",dailyTodayTag:"오늘",dailyNextIn:"다음 보상까지",dailyVipShort:"황금 상자",dayLabel:"DAY",claimBtn:"받기",claimedToday:"오늘 수령 완료!",offlineTitle:"매니저 수익",offlineDesc:"자리를 비운 사이 창고가 벌었어요:",collectNormal:"받기",collectDoubleAd:"받기 ×2",leaderboardTitle:"리더보드",leaderboardEmpty:"아직 기록이 없어요. 첫 1위가 되어보세요!",lbTabWeekly:"이번 주",lbTabAllTime:"전체",lbWeeklyResetIn:"초기화까지",lbWeeklyEmpty:"유물을 몇 개 판매하고 주간 리그에 참가하세요!",lbLoadError:"순위를 불러오지 못했어요. 인터넷 연결을 확인하세요.",retryBtn:"다시 시도",hourShortSuffix:"시간",dailyTabRewards:"보상",dailyTabTasks:"미션",dailyQuestsSecTitle:"일일 미션",dqOpenParcels:"택배 3개 개봉",dqCleanItems:"유물 2개 100% 복원",dqSellItems:"유물 5개 판매",dqBonusTitle:"미션 3개 완료 보너스",dqDoneLabel:"완료",dqClaimShort:"받기",iapPackStarterTitle:"스타터 팩",iapPackStarterDesc:"황금 상자 1개 (전설+), 엑스레이 6회, 판매 수익 +25% (10분)",iapPackStarterBadge:"-70%",shopTitle:"상점",iapNoAdsTitle:"광고 제거",iapNoAdsDesc:"상자 사이 팝업 광고를 영구 제거해요",iapXrayTitle:"무제한 엑스레이",iapXrayDesc:"엑스레이 스캔을 평생 무제한으로 사용해요",iapMasterPassTitle:"마스터 패스",iapMasterPassDesc:"모든 물품 자동 복원, 등급 상승 확률 UP, 흥정 +1회",iapVipPassTitle:"VIP 패스",iapVipPassDesc:"판매 수익 +25%, 수익 ×2, 황금 상자 확률 UP",iapPackBoostTitle:"부스트 팩",iapPackBoostDesc:"엑스레이 8회, 판매 수익 +25% (10분)",iapPackBoostBadge:"인기",iapPackGoldenTitle:"황금 팩",iapPackGoldenDesc:"황금 상자 2개 (전설+), 엑스레이 12회, +25% (20분)",iapPackGoldenBadge:"×2",iapPackMegaTitle:"메가 금고 팩",iapPackMegaDesc:"황금 상자 5개 (전설+), 엑스레이 25회, +25% (60분)",iapPackMegaBadge:"×5",iapTycoonBundleTitle:"타이쿤 팩",iapTycoonBundleDesc:"영구 패스 4종을 한 번에 모두 획득해요",iapBundleBadge:"-43%",tycoonOfferTitle:"상위 리그로 올라갈 준비 됐나요?",tycoonOfferSub:"영구 수익 보너스와 팝업 광고 완전 제거",locReadyToast:"새 지역 개방 가능",purchased:"보유 중",goldenBanner:"황금 상자! 무료 개봉!",notEnoughCoins:"코인이 부족해요!",freeGoldenBadge:"무료",itemCounter:"물품",estValue:"예상가",closeBtn:"닫기",newCollectionItem:"박물관 신규 등록!",dealClosed:"거래 성사!",legendSuccess:"전설이 통했어요! +35%",legendFail:"전설을 믿지 않네요...",soundOn:"소리 켜짐",soundOff:"소리 꺼짐",playerYou:"나",playerGuest:"플레이어",xrayNewShort:"NEW",xrayVerdictProfit:"이득",xrayVerdictFair:"본전",xrayVerdictRisk:"위험",hiddenStashFound:"숨겨진 비상금:",charismaShieldSaved:"카리스마로 인내심 방어!",charismaShieldHint:"첫 흥정 실패 시 인내심 유지",managerShiftToast:"매니저 교대 수익:",expressPityToast:"벨트에 고급 상자 등장!",shopSecFreeTask:"무료 보너스 미션",shopSecQuickPacks:"퀵 팩",shopSecBonuses:"무료 보너스",shopSecPremium:"프리미엄",shopTaskGo:"열기",shopTaskClaim:"받기",shopTaskDone:"완료",shopTaskToast:"미션 보상",shopTaskRewardGolden:"황금 상자 (전설+)",starterOfferTitle:"스타터 부스트",starterOfferSub:"멋진 출발이에요! 희귀템 사냥을 가속해 보세요:",starterOfferBadge:"스타터",starterOfferOrFree:"또는 무료로 받기:",starterOfferLater:"나중에",shopHappyHourTitle:"해피 아워",tgShareBtn:"공유",tgShareInviteTitle:"친구 초대",tgShareInviteDescBonus:"나와 친구 모두 엑스레이 +2",tgShareInviteDesc:"링크로 접속한 친구에게 엑스레이 +2 지급",tgInviteWelcomeToast:"친구 초대 보너스!",tgStoryBtn:"스토리",tgStoryTitle:"스토리",tgStoryDescBonus:"스토리에 공유하면 엑스레이 +2",tgStoryDesc:"Telegram 스토리에 게임 공유하기",tgStoryWidgetName:"플레이하기",tgHomeTitle:"홈 화면",tgHomeDescBonus:"홈 화면에 아이콘 추가: 엑스레이 +3",tgHomeDesc:"홈 화면에서 빠르게 실행해요",tgHomeBtn:"추가",tgRemindBtn:"내일 알림 받기 (엑스레이 +1)",tgRemindEnabledToast:"알림 설정 완료! 엑스레이 +1",tgHomeAddedToast:"바로가기 추가 완료: 엑스레이 +3!",dailyBoxTitle:"오늘의 상자",dailyBoxDesc:"오늘 모두에게 같은 상자",dailyBoxOpenBtn:"열기",dailyBoxDoneTitle:"오늘의 상자 완료",dailyBoxResultSub:"스포일러 없이 친구에게 기록을 공유해요",dailyBoxBusyToast:"먼저 현재 택배를 마쳐주세요",dailyBoxStreakBadge:"연속",dailyBoxStreakReward:"연속 보상",dayShortSuffix:"일",dailyBoxTomorrowHint:"내일",duelCardTitle:"대결",duelCardDesc:"같은 상자로 수익 대결! 채팅에 공유해요",duelCardBtn:"도전",duelCardEmpty:"오늘 완료",duelInviteTitle:"친구의 도전장",duelInviteSub:"똑같은 3개짜리 상자를 열어 더 높은 수익을 내세요!",duelInviteTarget:"목표 기록",duelInviteAccept:"무료 상자 열기",duelResultNewTitle:"대결 상자 준비 완료",duelResultWinTitle:"대결 승리!",duelResultTieTitle:"무승부!",duelResultLossTitle:"아까운 패배!",duelResultYou:"나",duelResultFriend:"친구",duelResultNewSub:"채팅에 링크를 보내세요 - 친구도 똑같은 3개 아이템을 받아요",duelResultWinBonus:"승리 보너스",duelShareBtn:"친구에게 도전",duelRematchBtn:"새 대결 상자",duelDoneToast:"이미 참가한 대결이에요",adUnavailable:"지금은 광고를 불러올 수 없어요",missionFirstUnbox:"첫 택배 개봉하기",missionFirstAuction:"경매로 물품 판매하기",missionFirstXray:"엑스레이로 택배 스캔하기",missionFirstUpgrade:"첫 창고 업그레이드 구매",missionFirstMuseum:"박물관 전시품 5개 수집",missionUnlockPickup:"동네 택배 보관소 해금",missionCrackHeavy:"세관 상자 또는 금고 개봉",missionMuseumFive:"박물관 전시품 10개 수집",missionUnlockCustoms:"세관 물류 창고 해금",missionMuseumTwentyFive:"박물관 전시품 25개 수집",missionUnlockAuction:"경매 하우스 해금",missionUnlockVault:"비밀 금고 해금",missionUnlockTokyo:"도쿄 해금",missionTokyoMuseum:"도쿄 유물 6개 수집",missionUnlockYokohama:"요코하마 항구 해금",missionUnlockImperial:"황실 아카이브 해금",tokyoWelcomeTitle:"도쿄에 오신 걸 환영해요!",tokyoWelcomeSub:"새 도시가 열렸어요. 업그레이드와 박물관은 그대로 유지돼요!",tokyoWelcomeRow1:"5개 구역: 아키하바라부터 황실 아카이브까지 (최대 ×54)",tokyoWelcomeRow2:"도쿄 유물 23종, 일본 택배 4종, 전시관 2곳 (+35% 보너스)",tokyoWelcomeRow3:"도쿄 현지 단골 손님과 전용 옻칠 상자",tokyoWelcomeBtn:"컨베이어로!",missionClaimedToast:"목표 달성!",sessionExpiredToast:"세션이 만료되었습니다. 앱을 다시 열어 주세요"}};let de="en";function qi(e){de=e,document.documentElement.lang=e,document.title=Ct[e]?.gameTitle??Ct.en.gameTitle}function Ni(){return de}function E(e){return Ct[de][e]??Ct.en[e]??e}function Ie(e){return e[de]??e.en??e.ru}function gr(){return de==="en"||de==="ko"?".":","}function Ki(e,t){const i=e.toFixed(t);return de==="en"||de==="ko"?i:i.replace(".",",")}function Vt(e,t){const i=e.toFixed(t).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"");return de==="en"||de==="ko"?i:i.replace(".",",")}function me(e){const t=Math.max(0,Math.round(e)),i=de==="en"||de==="ko",o=i?"":" ";if(t>=999950)return`${Vt(t/1e6,2)}${o}${E("numMillionShort")} ₵`;if(t>=1e5)return`${Vt(t/1e3,1)}${o}${E("numThousandShort")} ₵`;const r=i?",":" ";return`${t.toString().replace(/\B(?=(\d{3})+(?!\d))/g,r)} ₵`}function cl(){return"??? ₵"}function Dt(e,t=0){return`${t>0?Ki(e,t):String(Math.round(e))} ${E("secUnit")}`}function Wt(e,t=!1){const i=t?E("weightUnit").toUpperCase():E("weightUnit");return`${Ki(e,1)} ${i}`}function pr(e,t){const i=Math.abs(e),o=Number.isInteger(i)?String(i):Vt(i,1),r=e<0?"-":t?.signed&&e>0?"+":"";return de==="tr"?`${r}%${o}`:`${r}${o}%`}function ul(e){return de==="ru"||de==="es"||de==="fr"?`«${e}»`:de==="de"?`„${e}“`:`“${e}”`}const Ui={xs:14,sm:16,md:20,lg:23,xl:28,hero:42},C="#2B1B12",ke="#FFFDF6",Lt="#FFF3D6",xe="#E6CFA6",ut="#C49A6C",br="#C2AD94",W="#FFE44D",ze="#FFAD14",kt="#C77406",Ee="#42E879",Re="#16BA52",ce="#45CCFF",di="#0A92E6",$r="#14334C",we="#FF5E7E",Be="#E6224C",_e="#FF9438",hi="#B06EFF",wr="#CFA3FF",Sr="#F8C280",Cr="#F2AA61",Tr="#E08F44",ci="#F7C196",Ve="#362A24",_="2.3",V="1.9",zi={ruble:`
    <circle cx="16" cy="16" r="11.5" fill="${W}" stroke="${C}" stroke-width="${_}"/>
    <circle cx="16" cy="16" r="8.2" fill="${ze}"/>
    <path d="M19.2 13.0 A4.3 4.3 0 1 0 19.2 19.0 M16 10.2 V21.8" fill="none" stroke="${C}" stroke-width="2.1"/>
  `,gift:`
    <path d="M16 9.8 C12.4 4.8 8.6 6.2 10.4 9.8 Z" fill="${W}" stroke="${C}" stroke-width="${V}"/>
    <path d="M16 9.8 C19.6 4.8 23.4 6.2 21.6 9.8 Z" fill="${W}" stroke="${C}" stroke-width="${V}"/>
    <rect x="6.5" y="14.2" width="19" height="12.3" rx="3" fill="${we}"/>
    <rect x="13.8" y="14.2" width="4.4" height="12.3" fill="${W}"/>
    <rect x="6.5" y="14.2" width="19" height="12.3" rx="3" fill="none" stroke="${C}" stroke-width="${_}"/>
    <rect x="4.8" y="9.8" width="22.4" height="4.8" rx="2.2" fill="${Be}"/>
    <rect x="13.8" y="9.8" width="4.4" height="4.8" fill="${W}"/>
    <rect x="4.8" y="9.8" width="22.4" height="4.8" rx="2.2" fill="none" stroke="${C}" stroke-width="${_}"/>
  `,trophy:`
    <path d="M9.5 8 H6 C6 12.2 7.5 14.8 10.6 15.3 M22.5 8 H26 C26 12.2 24.5 14.8 21.4 15.3" fill="none" stroke="${C}" stroke-width="${_}"/>
    <path d="M9.5 5.5 H22.5 V12 C22.5 16.1 19.7 19 16 19 C12.3 19 9.5 16.1 9.5 12 Z" fill="${W}" stroke="${C}" stroke-width="${_}"/>
    <rect x="13.8" y="19" width="4.4" height="4.2" fill="${ze}" stroke="${C}" stroke-width="${V}"/>
    <rect x="10" y="23.2" width="12" height="3.8" rx="1.8" fill="${_e}" stroke="${C}" stroke-width="${_}"/>
  `,shop:`
    <polygon points="9.6,11 26.5,11 24.2,19.5 11.4,19.5" fill="${ce}"/>
    <line x1="11.2" y1="15.2" x2="24.6" y2="15.2" stroke="${di}" stroke-width="2.2"/>
    <polygon points="9.6,11 26.5,11 24.2,19.5 11.4,19.5" fill="none" stroke="${C}" stroke-width="${_}"/>
    <path d="M4.8 7.5 H8.8 L11.4 19.5 H24.2" fill="none" stroke="${C}" stroke-width="${_}"/>
    <circle cx="13" cy="24.5" r="2.3" fill="${W}" stroke="${C}" stroke-width="${V}"/>
    <circle cx="22.2" cy="24.5" r="2.3" fill="${W}" stroke="${C}" stroke-width="${V}"/>
  `,soundOn:`
    <path d="M5.2 12.2 H10.2 L16.8 7 V25 L10.2 19.8 H5.2 Z" fill="${Ee}" stroke="${C}" stroke-width="${_}"/>
    <path d="M21 11.8 C23.2 14 23.2 18 21 20.2" fill="none" stroke="${Re}" stroke-width="${_}"/>
    <path d="M24.6 8.8 C27.6 12.3 27.6 19.7 24.6 23.2" fill="none" stroke="${Re}" stroke-width="${_}"/>
  `,soundOff:`
    <path d="M5.2 12.2 H10.2 L16.8 7 V25 L10.2 19.8 H5.2 Z" fill="${br}" stroke="${C}" stroke-width="${_}"/>
    <path d="M21 12.5 L27 19.5 M27 12.5 L21 19.5" stroke="${Be}" stroke-width="2.6"/>
  `,skip:`
    <polygon points="6,8 16.5,16 6,24" fill="${ze}" stroke="${C}" stroke-width="${_}"/>
    <polygon points="15.5,8 26,16 15.5,24" fill="${W}" stroke="${C}" stroke-width="${_}"/>
  `,xray:`
    <rect x="4.5" y="6.5" width="23" height="19" rx="5" fill="${ce}" stroke="${C}" stroke-width="${_}"/>
    <circle cx="16" cy="16" r="5.8" fill="${$r}" stroke="${C}" stroke-width="${V}"/>
    <line x1="8.6" y1="16" x2="23.4" y2="16" stroke="${ce}" stroke-width="2.1"/>
    <circle cx="16" cy="16" r="2.2" fill="${W}" stroke="${C}" stroke-width="1.2"/>
  `,parcel:`
    <polygon points="16,5 26,10.5 16,16 6,10.5" fill="${Sr}"/>
    <polygon points="6,10.5 16,16 16,27 6,21.5" fill="${Cr}"/>
    <polygon points="16,16 26,10.5 26,21.5 16,27" fill="${Tr}"/>
    <polygon points="9.5,8.58 12.5,6.92 22.5,12.42 22.5,17.92 19.5,19.58 19.5,14.08" fill="${W}"/>
    <polygon points="16,5 26,10.5 26,21.5 16,27 6,21.5 6,10.5" fill="none" stroke="${C}" stroke-width="${_}"/>
    <path d="M6 10.5 L16 16 L26 10.5 M16 16 V27" fill="none" stroke="${C}" stroke-width="${V}"/>
  `,museum:`
    <rect x="7" y="11" width="18" height="11.5" fill="${ut}"/>
    <polygon points="16,5 27.5,11 4.5,11" fill="${_e}" stroke="${C}" stroke-width="${_}"/>
    <rect x="7" y="11" width="4.4" height="11.5" fill="${xe}" stroke="${C}" stroke-width="${V}"/>
    <rect x="13.8" y="11" width="4.4" height="11.5" fill="${xe}" stroke="${C}" stroke-width="${V}"/>
    <rect x="20.6" y="11" width="4.4" height="11.5" fill="${xe}" stroke="${C}" stroke-width="${V}"/>
    <rect x="4.5" y="22.5" width="23" height="4.5" rx="2" fill="${ze}" stroke="${C}" stroke-width="${_}"/>
  `,upgrade:`
    <path d="M16 5 L26 15 H21 V26 H11 V15 H6 Z" fill="${Ee}"/>
    <path d="M11 22 H21 V26 H11 Z" fill="${Re}"/>
    <path d="M16 5 L26 15 H21 V26 H11 V15 H6 Z" fill="none" stroke="${C}" stroke-width="${_}"/>
  `,map:`
    <polygon points="5,7.8 12.2,5.6 12.2,23.8 5,26" fill="${Ee}"/>
    <polygon points="12.2,5.6 19.8,8.2 19.8,26.4 12.2,23.8" fill="${ce}"/>
    <polygon points="19.8,8.2 27,6 27,24.2 19.8,26.4" fill="${Re}"/>
    <polygon points="5,7.8 12.2,5.6 19.8,8.2 27,6 27,24.2 19.8,26.4 12.2,23.8 5,26" fill="none" stroke="${C}" stroke-width="${_}"/>
    <line x1="12.2" y1="5.6" x2="12.2" y2="23.8" stroke="${C}" stroke-width="${V}"/>
    <line x1="19.8" y1="8.2" x2="19.8" y2="26.4" stroke="${C}" stroke-width="${V}"/>
    <circle cx="16" cy="14.8" r="3.6" fill="${Be}" stroke="${C}" stroke-width="${V}"/>
  `,tap:`
    <path d="M9.5 11.2 C9.5 7.4 13 5 16.5 5.4" fill="none" stroke="${_e}" stroke-width="2.3"/>
    <path d="M19.8 6.4 C21.8 7.5 22.8 9.4 22.6 11.6" fill="none" stroke="${_e}" stroke-width="2.3"/>
    <path d="M12.5 13 V20.8 C12.5 24.2 14.8 26.5 18 26.5 H20.2 C22.8 26.5 24.5 24.5 24.5 21.4 V16.8 C24.5 15.2 22.8 14.8 22 15.8 V14.5 C22 13.1 20.2 13.1 19.5 14.4 V13.5 C19.5 12.2 17.6 12.2 17 13.5 V10.2 C17 8.4 12.5 8.4 12.5 10.2 Z" fill="${ci}" stroke="${C}" stroke-width="${_}"/>
  `,soundWave:`
    <path d="M5.5 12.2 H10.5 L16.8 7 V25 L10.5 19.8 H5.5 Z" fill="${W}" stroke="${C}" stroke-width="${_}"/>
    <path d="M21 11.8 C23.2 14 23.2 18 21 20.2" fill="none" stroke="${_e}" stroke-width="${_}"/>
    <path d="M24.6 8.8 C27.6 12.3 27.6 19.7 24.6 23.2" fill="none" stroke="${ze}" stroke-width="${_}"/>
  `,sparkle:`
    <path d="M16 4.5 L19.2 12.8 L27.5 16 L19.2 19.2 L16 27.5 L12.8 19.2 L4.5 16 L12.8 12.8 Z" fill="${W}" stroke="${C}" stroke-width="${_}"/>
  `,star:`
    <polygon points="16,4.8 19.4,11.8 27,12.8 21.5,18.2 22.8,25.8 16,22.1 9.2,25.8 10.5,18.2 5,12.8 12.6,11.8" fill="${W}" stroke="${C}" stroke-width="${_}"/>
  `,tgStar:`
    <path d="M16 4.2 C16.8 4.2 17.5 4.7 17.8 5.4 L20.4 10.8 L26.2 11.7 C27.7 11.9 28.3 13.8 27.2 14.8 L23 19 L24 24.8 C24.3 26.3 22.7 27.4 21.3 26.7 L16 23.9 L10.7 26.7 C9.3 27.4 7.7 26.3 8 24.8 L9 19 L4.8 14.8 C3.7 13.8 4.3 11.9 5.8 11.7 L11.6 10.8 L14.2 5.4 C14.5 4.7 15.2 4.2 16 4.2 Z" fill="${ke}"/>
  `,heart:`
    <path d="M16 26.2 C16 26.2 5.2 19.3 5.2 11.8 C5.2 7.8 8.3 5.5 11.6 5.5 C13.8 5.5 15.3 6.8 16 8.3 C16.7 6.8 18.2 5.5 20.4 5.5 C23.7 5.5 26.8 7.8 26.8 11.8 C26.8 19.3 16 26.2 16 26.2 Z" fill="${we}" stroke="${C}" stroke-width="${_}"/>
  `,trendUp:`
    <path d="M5.5 23.5 L12.5 15.8 L17 19 L25 10" fill="none" stroke="${C}" stroke-width="5.2"/>
    <polyline points="18.5,9.5 25.5,9.5 25.5,16.5" fill="none" stroke="${C}" stroke-width="5.2"/>
    <path d="M5.5 23.5 L12.5 15.8 L17 19 L25 10" fill="none" stroke="${Ee}" stroke-width="2.4"/>
    <polyline points="18.5,9.5 25.5,9.5 25.5,16.5" fill="none" stroke="${Ee}" stroke-width="2.4"/>
  `,mask:`
    <path d="M5 10.5 C9.8 6.8 22.2 6.8 27 10.5 C27 19.4 22.2 25.5 16 25.5 C9.8 25.5 5 19.4 5 10.5 Z" fill="${hi}" stroke="${C}" stroke-width="${_}"/>
    <ellipse cx="11.6" cy="15" rx="3" ry="2" fill="${ke}" stroke="${C}" stroke-width="${V}"/>
    <ellipse cx="20.4" cy="15" rx="3" ry="2" fill="${ke}" stroke="${C}" stroke-width="${V}"/>
    <path d="M12.2 20.5 Q16 22.8 19.8 20.5" fill="none" stroke="${ke}" stroke-width="${V}"/>
  `,gavel:`
    <g transform="rotate(-32 16 15)">
      <rect x="8.2" y="6" width="15" height="8" rx="2.6" fill="${_e}" stroke="${C}" stroke-width="${_}"/>
      <rect x="13.8" y="14" width="4.2" height="12.5" rx="2" fill="${xe}" stroke="${C}" stroke-width="${V}"/>
    </g>
    <rect x="6" y="23.8" width="14.5" height="3.8" rx="1.8" fill="${W}" stroke="${C}" stroke-width="${_}"/>
  `,lock:`
    <path d="M10.8 14 V10.5 C10.8 6.8 21.2 6.8 21.2 10.5 V14" fill="none" stroke="${C}" stroke-width="2.4"/>
    <rect x="7" y="13.8" width="18" height="13" rx="3.5" fill="${W}" stroke="${C}" stroke-width="${_}"/>
    <circle cx="16" cy="20" r="2" fill="${C}"/>
  `,check:`
    <circle cx="16" cy="16" r="11.5" fill="${Re}" stroke="${C}" stroke-width="${_}"/>
    <polyline points="10.5,16.4 14.3,20.2 21.8,12" fill="none" stroke="${ke}" stroke-width="2.8"/>
  `,clover:`
    <path d="M16 20 V27" stroke="${C}" stroke-width="${_}"/>
    <circle cx="12" cy="12" r="4.6" fill="${Ee}" stroke="${C}" stroke-width="${V}"/>
    <circle cx="20" cy="12" r="4.6" fill="${Ee}" stroke="${C}" stroke-width="${V}"/>
    <circle cx="12" cy="19" r="4.6" fill="${Re}" stroke="${C}" stroke-width="${V}"/>
    <circle cx="20" cy="19" r="4.6" fill="${Re}" stroke="${C}" stroke-width="${V}"/>
  `,bolt:`
    <polygon points="18,4.8 7.5,17.2 15,17.2 13.8,27.2 24.5,14.5 17,14.5" fill="${W}" stroke="${C}" stroke-width="${_}"/>
  `,manager:`
    <path d="M6 26.5 C7.2 19.6 11.2 17.8 16 17.8 C20.8 17.8 24.8 19.6 26 26.5 Z" fill="${ce}" stroke="${C}" stroke-width="${_}"/>
    <polygon points="16,18 14.2,22.8 16,25 17.8,22.8" fill="${_e}" stroke="${C}" stroke-width="1.4"/>
    <circle cx="16" cy="11.2" r="5.8" fill="${ci}" stroke="${C}" stroke-width="${_}"/>
  `,sponge:`
    <g transform="rotate(-10 16 17)">
      <rect x="5" y="10.5" width="22" height="13.5" rx="4.2" fill="${W}"/>
      <path d="M5 19.5 H27 V20 C27 22.3 25.1 24 22.8 24 H9.2 C6.9 24 5 22.3 5 20 Z" fill="${Re}"/>
      <rect x="5" y="10.5" width="22" height="13.5" rx="4.2" fill="none" stroke="${C}" stroke-width="${_}"/>
    </g>
    <circle cx="11.5" cy="15.8" r="1.5" fill="${kt}"/>
    <circle cx="17.2" cy="14.2" r="1.4" fill="${kt}"/>
    <circle cx="21" cy="17.2" r="1.5" fill="${kt}"/>
    <circle cx="8.5" cy="7.2" r="2.2" fill="${ce}" stroke="${C}" stroke-width="${V}"/>
    <circle cx="23.5" cy="8" r="1.8" fill="${ce}" stroke="${C}" stroke-width="${V}"/>
  `,spray:`
    <path d="M12 13.5 H20 L21.5 26 C21.6 26.8 20.9 27.4 20 27.4 H12 C11.1 27.4 10.4 26.8 10.5 26 Z" fill="${ce}" stroke="${C}" stroke-width="${_}"/>
    <rect x="12.6" y="18.2" width="6.8" height="4.8" rx="1.4" fill="${Lt}" stroke="${C}" stroke-width="1.5"/>
    <path d="M13.2 13.5 V9.5 H19.2 L20.8 11.4 H18.4 V13.5" fill="${W}" stroke="${C}" stroke-width="${V}"/>
    <path d="M13.2 10.5 H9.4" stroke="${C}" stroke-width="${_}"/>
    <circle cx="6.2" cy="8.2" r="1.5" fill="${ce}" stroke="${C}" stroke-width="1.4"/>
    <circle cx="5.2" cy="12.2" r="1.3" fill="${ce}" stroke="${C}" stroke-width="1.3"/>
    <circle cx="8.2" cy="6.2" r="1.2" fill="${W}"/>
  `,polisher:`
    <circle cx="16" cy="17.5" r="9.5" fill="${W}" stroke="${C}" stroke-width="${_}"/>
    <circle cx="16" cy="17.5" r="5.4" fill="${we}" stroke="${C}" stroke-width="${V}"/>
    <circle cx="16" cy="17.5" r="2" fill="${ke}"/>
    <rect x="12" y="5.5" width="8" height="4.6" rx="2.2" fill="${ce}" stroke="${C}" stroke-width="${V}"/>
    <path d="M25.5 7.5 L26.7 10.2 L29.4 11.4 L26.7 12.6 L25.5 15.3 L24.3 12.6 L21.6 11.4 L24.3 10.2 Z" fill="${W}" stroke="${C}" stroke-width="1.3"/>
  `,noAds:`
    <circle cx="16" cy="16" r="11.5" fill="${we}" stroke="${C}" stroke-width="${_}"/>
    <circle cx="16" cy="16" r="7.2" fill="${Lt}" stroke="${C}" stroke-width="${V}"/>
    <line x1="10.8" y1="10.8" x2="21.2" y2="21.2" stroke="${Be}" stroke-width="3"/>
  `,gadget:`
    <rect x="8" y="5.2" width="16" height="21.6" rx="3.8" fill="${ce}" stroke="${C}" stroke-width="${_}"/>
    <rect x="11" y="9" width="10" height="10.8" rx="2" fill="${Ve}" stroke="${C}" stroke-width="${V}"/>
    <circle cx="16" cy="23.2" r="1.5" fill="${C}"/>
  `,retro:`
    <rect x="4.5" y="8" width="23" height="16" rx="3.8" fill="${we}" stroke="${C}" stroke-width="${_}"/>
    <rect x="8" y="11" width="16" height="10" rx="2" fill="${W}" stroke="${C}" stroke-width="${V}"/>
    <circle cx="12.2" cy="16" r="2.4" fill="${Ve}"/>
    <circle cx="19.8" cy="16" r="2.4" fill="${Ve}"/>
  `,antique:`
    <path d="M11.8 5.8 H20.2 L19 11.2 C23 14.2 24 20.8 20.2 26.2 H11.8 C8 20.8 9 14.2 13 11.2 Z" fill="${W}"/>
    <path d="M11 18 H21" stroke="${kt}" stroke-width="2.4"/>
    <path d="M11.8 5.8 H20.2 L19 11.2 C23 14.2 24 20.8 20.2 26.2 H11.8 C8 20.8 9 14.2 13 11.2 Z" fill="none" stroke="${C}" stroke-width="${_}"/>
  `,luxury:`
    <polygon points="9.8,6.8 22.2,6.8 27,14 16,26 5,14" fill="${hi}"/>
    <polygon points="11.8,7.4 20.2,7.4 18.2,13.6 13.8,13.6" fill="${wr}"/>
    <polygon points="9.8,6.8 22.2,6.8 27,14 16,26 5,14" fill="none" stroke="${C}" stroke-width="${_}"/>
    <polyline points="5,14 27,14" stroke="${C}" stroke-width="${V}"/>
  `,art:`
    <rect x="6" y="6" width="20" height="20" rx="3.8" fill="${we}" stroke="${C}" stroke-width="${_}"/>
    <rect x="9.8" y="9.8" width="12.4" height="12.4" fill="${Lt}"/>
    <circle cx="13.5" cy="13.5" r="1.8" fill="${ze}"/>
    <polygon points="9.8,22.2 15,16.2 18.8,19.2 22.2,16.8 22.2,22.2" fill="${ce}"/>
    <rect x="9.8" y="9.8" width="12.4" height="12.4" fill="none" stroke="${C}" stroke-width="${V}"/>
  `,secret:`
    <circle cx="16" cy="16" r="10" fill="${Ee}" stroke="${C}" stroke-width="${_}"/>
    <ellipse cx="16" cy="16" rx="12.6" ry="4" fill="none" stroke="${C}" stroke-width="4.2" transform="rotate(-22 16 16)"/>
    <ellipse cx="16" cy="16" rx="12.6" ry="4" fill="none" stroke="${W}" stroke-width="2" transform="rotate(-22 16 16)"/>
    <circle cx="13.5" cy="13.2" r="2.2" fill="${ke}"/>
  `,torii:`
    <rect x="8.6" y="10.8" width="3.2" height="15.8" rx="1" fill="${Be}" stroke="${C}" stroke-width="${V}"/>
    <rect x="20.2" y="10.8" width="3.2" height="15.8" rx="1" fill="${Be}" stroke="${C}" stroke-width="${V}"/>
    <rect x="6.5" y="13.2" width="19" height="3.2" rx="1.2" fill="${we}" stroke="${C}" stroke-width="${V}"/>
    <path d="M4.2 8.2 Q16 11.4 27.8 8.2 L26.5 11.8 Q16 13.8 5.5 11.8 Z" fill="${Be}" stroke="${C}" stroke-width="${_}"/>
    <rect x="14.2" y="11" width="3.6" height="5" rx="0.8" fill="${W}" stroke="${C}" stroke-width="1.6"/>
  `,lantern:`
    <line x1="16" y1="3.5" x2="16" y2="7.5" stroke="${C}" stroke-width="2.4"/>
    <rect x="11.2" y="6.8" width="9.6" height="3.2" rx="1.2" fill="${Ve}" stroke="${C}" stroke-width="${V}"/>
    <ellipse cx="16" cy="16.5" rx="9.4" ry="8.2" fill="${we}" stroke="${C}" stroke-width="${_}"/>
    <ellipse cx="16" cy="16.5" rx="5.2" ry="7.6" fill="${W}" opacity="0.55"/>
    <path d="M8 13.8 Q16 15.6 24 13.8 M8 19.2 Q16 21 24 19.2" fill="none" stroke="${C}" stroke-width="1.5"/>
    <rect x="11.6" y="23.2" width="8.8" height="2.8" rx="1" fill="${Ve}" stroke="${C}" stroke-width="${V}"/>
    <line x1="16" y1="26" x2="16" y2="29" stroke="${W}" stroke-width="2.6"/>
  `,kabuto:`
    <path d="M5.2 25.8 L7.8 18.8 H24.2 L26.8 25.8 Z" fill="${Be}" stroke="${C}" stroke-width="${_}"/>
    <line x1="7" y1="22.5" x2="25" y2="22.5" stroke="${W}" stroke-width="1.9"/>
    <path d="M8.2 19.2 C8.2 12.6 11.4 9.2 16 9.2 C20.6 9.2 23.8 12.6 23.8 19.2 Z" fill="${Ve}" stroke="${C}" stroke-width="${_}"/>
    <path d="M7.8 19.2 Q16 17.2 24.2 19.2" fill="none" stroke="${W}" stroke-width="2"/>
    <path d="M16 14.4 C12.4 13.8 8.4 10.6 7.2 5.4 C10.4 7.8 13.4 9.8 16 10.2 C18.6 9.8 21.6 7.8 24.8 5.4 C23.6 10.6 19.6 13.8 16 14.4 Z" fill="${W}" stroke="${C}" stroke-width="${V}"/>
    <circle cx="16" cy="14" r="2.2" fill="${we}" stroke="${C}" stroke-width="1.5"/>
  `,gacha:`
    <g transform="rotate(-14 16 16)">
      <path d="M5.4 16 A10.6 10.6 0 0 1 26.6 16 Z" fill="#E0F7FF"/>
      <path d="M9.4 12.2 A7.2 7.2 0 0 1 15.2 8.8" fill="none" stroke="${ke}" stroke-width="2.3"/>
      <path d="M5.4 16 A10.6 10.6 0 0 0 26.6 16 Z" fill="${we}"/>
      <path d="M7.6 19.8 A9.4 9.4 0 0 0 24.4 19.8 A10.6 10.6 0 0 1 7.6 19.8 Z" fill="${Be}" opacity="0.5"/>
      <circle cx="16" cy="16" r="10.6" fill="none" stroke="${C}" stroke-width="${_}"/>
      <line x1="5.4" y1="16" x2="26.6" y2="16" stroke="${C}" stroke-width="${_}"/>
      <circle cx="16" cy="16" r="3.6" fill="${W}" stroke="${C}" stroke-width="${V}"/>
      <circle cx="16" cy="16" r="1.2" fill="${ke}"/>
    </g>
  `,bigben:`
    <rect x="10.5" y="11" width="11" height="16" rx="1.6" fill="${xe}" stroke="${C}" stroke-width="${_}"/>
    <polygon points="10.2,11 16,4.2 21.8,11" fill="${Ve}" stroke="${C}" stroke-width="${_}"/>
    <circle cx="16" cy="16.4" r="3.6" fill="${ke}" stroke="${C}" stroke-width="1.7"/>
    <path d="M16 14.3 V16.5 L17.6 17.5" fill="none" stroke="${C}" stroke-width="1.5"/>
    <line x1="13.4" y1="22.4" x2="13.4" y2="26.5" stroke="${ut}" stroke-width="1.7"/>
    <line x1="16" y1="22.4" x2="16" y2="26.5" stroke="${ut}" stroke-width="1.7"/>
    <line x1="18.6" y1="22.4" x2="18.6" y2="26.5" stroke="${ut}" stroke-width="1.7"/>
  `,cash:`
    <rect x="4.5" y="8" width="23" height="16" rx="3.6" fill="${Ee}" stroke="${C}" stroke-width="${_}"/>
    <circle cx="16" cy="16" r="4.2" fill="${W}" stroke="${C}" stroke-width="${V}"/>
  `,user:`
    <circle cx="16" cy="11" r="5" fill="${W}" stroke="${C}" stroke-width="${_}"/>
    <path d="M7 26.2 C8.2 19.8 12 18 16 18 C20 18 23.8 19.8 25 26.2 Z" fill="${ce}" stroke="${C}" stroke-width="${_}"/>
  `,shield:`
    <path d="M16 4.8 L25.5 8.5 V15.8 C25.5 21.6 21.4 25.5 16 27.4 C10.6 25.5 6.5 21.6 6.5 15.8 V8.5 Z" fill="${Re}" stroke="${C}" stroke-width="${_}"/>
    <polyline points="12,16.2 14.9,19.1 20.4,13.2" fill="none" stroke="${ke}" stroke-width="2.7"/>
  `,compass:`
    <circle cx="16" cy="16" r="11.2" fill="${W}" stroke="${C}" stroke-width="${_}"/>
    <circle cx="16" cy="16" r="8.2" fill="${ke}" stroke="${C}" stroke-width="${V}"/>
    <polygon points="21.2,10.8 18,18 14,14" fill="${we}" stroke="${C}" stroke-width="1.6"/>
    <polygon points="10.8,21.2 14,14 18,18" fill="${W}" stroke="${C}" stroke-width="1.6"/>
    <circle cx="16" cy="16" r="1.9" fill="${C}"/>
  `,crown:`
    <path d="M5.5 22.5 L7.5 10.5 L12.5 15.5 L16 8 L19.5 15.5 L24.5 10.5 L26.5 22.5 Z" fill="${W}" stroke="${C}" stroke-width="${_}"/>
    <rect x="6" y="21.8" width="20" height="4.2" rx="1.8" fill="${_e}" stroke="${C}" stroke-width="${_}"/>
    <circle cx="16" cy="18.2" r="2" fill="${we}" stroke="${C}" stroke-width="1.4"/>
  `,clock:`
    <circle cx="16" cy="16.5" r="10.8" fill="${W}" stroke="${C}" stroke-width="${_}"/>
    <circle cx="16" cy="16.5" r="7.8" fill="${ke}" stroke="${C}" stroke-width="${V}"/>
    <path d="M16 12 V16.8 L19.6 18.8" fill="none" stroke="${Be}" stroke-width="2.4"/>
    <line x1="13" y1="4.5" x2="19" y2="4.5" stroke="${C}" stroke-width="2.4"/>
  `,close:`
    <path d="M9.5 9.5 L22.5 22.5 M22.5 9.5 L9.5 22.5" fill="none" stroke="${C}" stroke-width="3.2"/>
  `,arrowRight:`
    <path d="M5.5 12 H16.5 V7.2 L26.5 16 L16.5 24.8 V20 H5.5 Z" fill="${W}" stroke="${C}" stroke-width="${_}"/>
  `,arrowDown:`
    <path d="M12 5.5 H20 V16.5 H24.8 L16 26.5 L7.2 16.5 H12 Z" fill="${W}" stroke="${C}" stroke-width="${_}"/>
  `,arrowUp:`
    <path d="M16 5.5 L24.8 15.5 H20 V26.5 H12 V15.5 H7.2 Z" fill="${W}" stroke="${C}" stroke-width="${_}"/>
  `,rotateCw:`
    <path d="M23.5 14 A8 8 0 1 0 22 21.2" fill="none" stroke="${C}" stroke-width="2.6"/>
    <polygon points="23.5,8 27,15.5 19.5,14.8" fill="${W}" stroke="${C}" stroke-width="${V}"/>
  `,infinity:`
    <path d="M10.8 11.4 C7.5 11.4 5.5 13.5 5.5 16 C5.5 18.5 7.5 20.6 10.8 20.6 C14.4 20.6 17.6 11.4 21.2 11.4 C24.5 11.4 26.5 13.5 26.5 16 C26.5 18.5 24.5 20.6 21.2 20.6 C17.6 20.6 14.4 11.4 10.8 11.4 Z" fill="none" stroke="${C}" stroke-width="3"/>
  `,share:`
    <polygon points="27,6 5,14.5 13.5,18.2 22.8,10.8 16.2,20.5 22.2,26" fill="${ce}" stroke="${C}" stroke-width="${_}"/>
    <polygon points="13.5,18.2 15.2,25.5 19.2,22.2 16.2,20.5" fill="${di}" stroke="${C}" stroke-width="${V}"/>
  `,video:`
    <rect x="4.5" y="7" width="23" height="18" rx="4.2" fill="${_e}" stroke="${C}" stroke-width="${_}"/>
    <polygon points="13.2,11.6 21.2,16 13.2,20.4" fill="${ke}" stroke="${C}" stroke-width="${V}"/>
  `},Mr={parcel:`
    <path d="M6 10.8 L16 5.5 L26 10.8 V21.8 L16 27 L6 21.8 Z" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <path d="M6 10.8 L16 16 L26 10.8 M16 16 V27" fill="none" stroke="currentColor" stroke-width="2.3"/>
  `,skip:`
    <polyline points="7,8.5 15.5,16 7,23.5" fill="none" stroke="currentColor" stroke-width="2.8"/>
    <polyline points="16.5,8.5 25,16 16.5,23.5" fill="none" stroke="currentColor" stroke-width="2.8"/>
  `,xray:`
    <rect x="5" y="7" width="22" height="18" rx="4.5" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <circle cx="16" cy="16" r="4.8" fill="none" stroke="currentColor" stroke-width="2.3"/>
    <line x1="8.5" y1="16" x2="23.5" y2="16" stroke="currentColor" stroke-width="2.1"/>
  `,trendUp:`
    <polyline points="5.5,23 12.5,16 17,19.2 25.5,10" fill="none" stroke="currentColor" stroke-width="2.8"/>
    <polyline points="19,9.5 26,9.5 26,16.5" fill="none" stroke="currentColor" stroke-width="2.8"/>
  `,mask:`
    <path d="M5.5 11 C10 7.5 22 7.5 26.5 11 C26.5 19.2 22 25 16 25 C10 25 5.5 19.2 5.5 11 Z" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <circle cx="12" cy="15.2" r="1.8" fill="currentColor"/>
    <circle cx="20" cy="15.2" r="1.8" fill="currentColor"/>
    <path d="M12.5 20 Q16 22.4 19.5 20" fill="none" stroke="currentColor" stroke-width="2.3"/>
  `,gavel:`
    <g transform="rotate(-32 16 14.5)">
      <rect x="8.5" y="6" width="14.5" height="7.5" rx="2.4" fill="none" stroke="currentColor" stroke-width="2.6"/>
      <line x1="15.8" y1="13.5" x2="15.8" y2="25" stroke="currentColor" stroke-width="2.8"/>
    </g>
    <line x1="6.5" y1="26" x2="20" y2="26" stroke="currentColor" stroke-width="2.8"/>
  `,sparkle:`
    <path d="M16 5.5 L19 13 L26.5 16 L19 19 L16 26.5 L13 19 L5.5 16 L13 13 Z" fill="none" stroke="currentColor" stroke-width="2.5"/>
  `,star:`
    <polygon points="16,5.5 19.2,12.1 26.4,13.1 21.2,18.1 22.4,25.4 16,21.9 9.6,25.4 10.8,18.1 5.6,13.1 12.8,12.1" fill="none" stroke="currentColor" stroke-width="2.5"/>
  `,heart:`
    <path d="M16 25.5 C16 25.5 5.8 19 5.8 12.1 C5.8 8.4 8.6 6.2 11.7 6.2 C13.8 6.2 15.3 7.4 16 8.8 C16.7 7.4 18.2 6.2 20.3 6.2 C23.4 6.2 26.2 8.4 26.2 12.1 C26.2 19 16 25.5 16 25.5 Z" fill="none" stroke="currentColor" stroke-width="2.6"/>
  `,sponge:`
    <rect x="5.5" y="10.5" width="21" height="13" rx="4" transform="rotate(-10 16 17)" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <circle cx="11.5" cy="16.2" r="1.5" fill="currentColor"/>
    <circle cx="17" cy="14.5" r="1.4" fill="currentColor"/>
    <circle cx="21" cy="18.2" r="1.6" fill="currentColor"/>
  `,spray:`
    <path d="M12.5 14 H20 L21.4 25.5 C21.5 26.3 20.8 27 20 27 H12.5 C11.7 27 11 26.3 11.1 25.5 Z" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <path d="M13.5 14 V10 H19.2 L20.8 11.8 H18.5 V14" fill="none" stroke="currentColor" stroke-width="2.3"/>
    <line x1="13.5" y1="11" x2="9.5" y2="11" stroke="currentColor" stroke-width="2.5"/>
    <circle cx="6.2" cy="8.5" r="1.3" fill="currentColor"/>
    <circle cx="5.2" cy="12.5" r="1.2" fill="currentColor"/>
  `,polisher:`
    <circle cx="15.5" cy="18" r="9" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <circle cx="15.5" cy="18" r="3.6" fill="none" stroke="currentColor" stroke-width="2.2"/>
    <rect x="11.5" y="5.5" width="8" height="3.8" rx="1.9" fill="none" stroke="currentColor" stroke-width="2.3"/>
    <path d="M25.5 7 L26.5 9.8 L29 10.8 L26.5 11.8 L25.5 14.5 L24.5 11.8 L22 10.8 L24.5 9.8 Z" fill="currentColor"/>
  `,check:`
    <polyline points="7.5,16.8 13.5,22.5 24.5,10" fill="none" stroke="currentColor" stroke-width="3"/>
  `,lock:`
    <path d="M10.8 14 V10.5 C10.8 6.8 21.2 6.8 21.2 10.5 V14" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <rect x="7" y="13.8" width="18" height="12.8" rx="3.4" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <circle cx="16" cy="20" r="1.8" fill="currentColor"/>
  `,museum:`
    <polygon points="16,5.5 26.5,11.2 5.5,11.2" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <line x1="9.5" y1="11.5" x2="9.5" y2="22.5" stroke="currentColor" stroke-width="2.5"/>
    <line x1="16" y1="11.5" x2="16" y2="22.5" stroke="currentColor" stroke-width="2.5"/>
    <line x1="22.5" y1="11.5" x2="22.5" y2="22.5" stroke="currentColor" stroke-width="2.5"/>
    <line x1="5.5" y1="25" x2="26.5" y2="25" stroke="currentColor" stroke-width="2.8"/>
  `,cash:`
    <rect x="4.5" y="8.5" width="23" height="15" rx="3.6" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <circle cx="16" cy="16" r="3.4" fill="none" stroke="currentColor" stroke-width="2.4"/>
    <circle cx="9" cy="16" r="1.2" fill="currentColor"/>
    <circle cx="23" cy="16" r="1.2" fill="currentColor"/>
  `,user:`
    <circle cx="16" cy="11" r="4.5" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <path d="M7.5 25.5 C8.8 20.2 12.2 18.4 16 18.4 C19.8 18.4 23.2 20.2 24.5 25.5 Z" fill="none" stroke="currentColor" stroke-width="2.6"/>
  `,clock:`
    <circle cx="16" cy="16.5" r="10.2" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <path d="M16 11.5 V16.8 L20 19" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <line x1="13" y1="4.8" x2="19" y2="4.8" stroke="currentColor" stroke-width="2.6"/>
  `,arrowRight:`
    <path d="M6.5 16 H25 M18.2 9.5 L25 16 L18.2 22.5" fill="none" stroke="currentColor" stroke-width="2.8"/>
  `,arrowUp:`
    <path d="M16 25.5 V7 M9.5 13.8 L16 7 L22.5 13.8" fill="none" stroke="currentColor" stroke-width="2.8"/>
  `,infinity:`
    <path d="M10.8 11.4 C7.5 11.4 5.5 13.5 5.5 16 C5.5 18.5 7.5 20.6 10.8 20.6 C14.4 20.6 17.6 11.4 21.2 11.4 C24.5 11.4 26.5 13.5 26.5 16 C26.5 18.5 24.5 20.6 21.2 20.6 C17.6 20.6 14.4 11.4 10.8 11.4 Z" fill="none" stroke="currentColor" stroke-width="2.9"/>
  `,share:`
    <polygon points="26.5,6.5 5.5,14.8 13.5,18.3 22,25.5" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <line x1="13.5" y1="18.3" x2="26.5" y2="6.5" stroke="currentColor" stroke-width="2.3"/>
  `,video:`
    <rect x="4" y="7" width="24" height="18" rx="4.5" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <polygon points="13.4,11.8 20.8,16 13.4,20.2" fill="currentColor" stroke="currentColor" stroke-width="1.2"/>
  `};function ne(e,t="md",i=""){const o=typeof t=="number"?t:Ui[t],r=zi[e];return`<svg class="ui-ico ${i}" width="${o}" height="${o}" viewBox="0 0 32 32" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${r}</g></svg>`}function ue(e,t="md",i=""){const o=typeof t=="number"?t:Ui[t],r=Mr[e]??zi[e];return`<svg class="ui-ico ui-ico-mono ${i}" width="${o}" height="${o}" viewBox="0 0 32 32" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${r}</g></svg>`}function jt(e){let t=2166136261;for(let i=0;i<e.length;i+=1)t^=e.charCodeAt(i),t=Math.imul(t,16777619)>>>0;return t||1}function Zi(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}const Et=ge.filter(e=>!Ut.find(i=>i.id===e.collection)?.cityId),ji=Date.UTC(2026,11,6),Xi="lpe_daily_parcel_v1",Yi="lpe_daily_streak_v1",Qi="lpe_duel_day_v1",Ji="lpe_duel_done_v1",vr=3,Pr=2,ui=1,it=1,ki=["suitcase","customs","safe"],fi=["wax_sealed","inspected","dusty","no_address"],ft="abcdefghjkmnpqrstuvwxyz23456789",Br={common:"⬜",rare:"🟦",epic:"🟪",legendary:"🟨",mythic:"🟥"};function Ce(e=new Date){const t=e.getUTCFullYear(),i=String(e.getUTCMonth()+1).padStart(2,"0"),o=String(e.getUTCDate()).padStart(2,"0");return`${t}-${i}-${o}`}function Xt(e,t){const i=e.split("-").map(Number);if(i.length!==3||i.some(r=>!Number.isFinite(r)))return Ce(new Date(Date.now()+t*864e5));const o=Date.UTC(i[0],i[1]-1,i[2])+t*864e5;return Ce(new Date(o))}function Fr(e){const t=Math.max(1,Math.min(36500,Math.floor(e)));return Ce(new Date(ji+(t-1)*864e5))}function Yt(e=Ce()){const t=e.split("-").map(Number);if(t.length!==3||t.some(o=>!Number.isFinite(o)))return 1;const i=Date.UTC(t[0],t[1]-1,t[2]);return Math.max(1,Math.floor((i-ji)/864e5)+1)}function Rt(e,t,i){let o=Et.filter(a=>a.rarity===e&&!t.has(a.id));o.length===0&&(o=Et.filter(a=>!t.has(a.id)));const r=o[Math.floor(i()*o.length)]||Et[0];return t.add(r.id),r}function Ar(e){return{ru:`Посылка дня #${e}`,en:`Daily Box #${e}`,tr:`Günün Kolisi #${e}`,es:`Caja del día #${e}`,de:`Tagespaket #${e}`,fr:`Colis du jour #${e}`,pt:`Caixa do dia #${e}`,ko:`오늘의 상자 #${e}`}}function Dr(e){return{ru:`Дуэль ${e}`,en:`Duel ${e}`,tr:`Düello ${e}`,es:`Duelo ${e}`,de:`Duell ${e}`,fr:`Duel ${e}`,pt:`Duelo ${e}`,ko:`대결 ${e}`}}function xi(e,t,i,o){const r=Zi(jt(e)),a=r()<.8?"common":"rare",n=r()<.75?"common":"rare",d=r(),h=d<.65?"rare":d<.92?"epic":d<.99?"legendary":"mythic",c=new Set,f=[Rt(a,c,r),Rt(n,c,r),Rt(h,c,r)],y=f.map((g,B)=>{const M=B===2?!0:r()<.55;return{uid:`${t}_${B}`,templateId:g.id,rarity:g.rarity,baseValue:g.baseValue,isDirty:M,isMystery:B===2&&(g.rarity==="legendary"||g.rarity==="mythic"),guaranteedStamp:B===2&&g.rarity==="mythic",restored:!1,restoreBonusPct:0,authenticStamp:!1,rarityUpgraded:!1}}),k=Number(y.reduce((g,B,M)=>g+(f[M]?.weightKg||1.2)+(B.isDirty?.1:0),.6).toFixed(1)),u=ki[Math.floor(r()*ki.length)]||"customs",s=u==="safe"?fi.filter(g=>g!=="inspected"):fi,m=s[Math.floor(r()*s.length)]||"wax_sealed",p=f[2]?.rattle||"mystery";return{uid:`${t}_parcel`,tier:u,price:0,weightKg:k,stickerText:i,originCode:o,conditionId:m,rattle:p,isGoldenFree:!0,items:y,xrayRevealed:!1}}function Lr(e=Ce()){const t=Yt(e),i=xi(`lost-parcels-daily:${e}`,`daily_${e}`,Ar(t),`DAY-${String(t).padStart(3,"0")}`);return i.dailyChallengeDate=e,i}function kl(e=Ce()){const t=Xt(e,1),i=Yt(t),o=Zi(jt(`lost-parcels-daily:${t}`));o(),o();const r=o(),a=r<.65?"rare":r<.92?"epic":r<.99?"legendary":"mythic";return{date:t,num:i,topRarity:a}}function eo(e=Ce()){try{const t=Ae(Yi);if(t){const i=JSON.parse(t),o=typeof i.lastDate=="string"?i.lastDate:"",r=typeof i.current=="number"&&i.current>0?Math.floor(i.current):0,a=typeof i.best=="number"&&i.best>0?Math.floor(i.best):r,l=Xt(e,-1);return o===e?{current:Math.max(1,r),best:Math.max(a,r,1),lastDate:o,activeToday:!0}:o===l?{current:r,best:a,lastDate:o,activeToday:!1}:{current:0,best:a,lastDate:o,activeToday:!1}}}catch{}return{current:0,best:0,lastDate:"",activeToday:!1}}function Er(e){const t=eo(e);if(t.lastDate===e)return{streak:t.current,bestStreak:t.best,streakRewardXray:0};const i=Xt(e,-1),o=t.lastDate===i?t.current+1:1,r=Math.max(t.best,o);Me(Yi,JSON.stringify({current:o,best:r,lastDate:e}));const a=o>0&&o%vr===0?Pr:0;return{streak:o,bestStreak:r,streakRewardXray:a}}function to(e){const t=e.items.map(o=>o.rarity);let i=0;for(const o of e.items)typeof o.duelScore=="number"&&Number.isFinite(o.duelScore)&&o.duelScore>0?i+=Math.round(o.duelScore):typeof o.soldPrice=="number"&&Number.isFinite(o.soldPrice)&&o.soldPrice>0?i+=Math.round(o.soldPrice):i+=Math.round(o.baseValue);return{totalValue:i,rarities:t}}function Rr(e=Ce()){try{const t=Ae(Xi);if(!t)return null;const i=JSON.parse(t);if(i&&i.date===e&&typeof i.num=="number"&&Array.isArray(i.rarities)&&typeof i.totalValue=="number"){const o=eo(e),r=typeof i.streak=="number"&&i.streak>0?i.streak:Math.max(1,o.current),a=typeof i.bestStreak=="number"&&i.bestStreak>=r?i.bestStreak:Math.max(r,o.best);return{date:i.date,num:i.num,rarities:i.rarities,totalValue:Math.max(0,Math.round(i.totalValue)),streak:r,bestStreak:a,streakRewardXray:0}}}catch{}return null}function yi(e=Ce()){return Rr(e)!==null}function _r(e){const t=e.dailyChallengeDate||Ce(),i=Yt(t),{totalValue:o,rarities:r}=to(e),{streak:a,bestStreak:l,streakRewardXray:n}=Er(t),d={date:t,num:i,rarities:r,totalValue:o,streak:a,bestStreak:l,streakRewardXray:n};return Me(Xi,JSON.stringify(d)),d}function Qt(e){const t=e.toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,12);if(!t)return"";const i=/^d(\d{1,5})$/.exec(t);return i?`d${Math.max(1,Number.parseInt(i[1],10))}`:t}function io(e){const t=/^d(\d+)$/i.exec(e);return t?`#${Math.max(1,Number.parseInt(t[1],10))}`:`#${e.toUpperCase()}`}function oo(){let e="";if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){const t=new Uint8Array(6);crypto.getRandomValues(t);for(let i=0;i<6;i+=1)e+=ft[t[i]%ft.length];return e}for(let t=0;t<6;t+=1)e+=ft[Math.floor(Math.random()*ft.length)];return e}function Hr(e){if(!e||typeof e!="string")return null;const t=e.trim().toLowerCase(),i=/^duel_([a-z0-9]{2,12})_(\d{1,8})$/.exec(t);if(!i)return null;const o=i[1];if(/^d0+$/.test(o))return null;const r=Qt(o),a=Number.parseInt(i[2],10);if(!r||!Number.isFinite(a)||a<=0)return null;const l=/^d([1-9]\d{0,4})$/.exec(r);return{token:`duel_${r}_${a}`,seed:r,targetScore:a,dailyNum:l?Number.parseInt(l[1],10):void 0}}function Gr(e=Ce()){try{const t=Ae(Qi);if(!t)return it;const i=JSON.parse(t);if(i.date!==e)return it;const o=typeof i.used=="number"&&i.used>0?Math.floor(i.used):0;return Math.max(0,it-o)}catch{return it}}function Ir(e=Ce()){const t=Gr(e);return t<=0?!1:(Me(Qi,JSON.stringify({date:e,used:it-t+1})),!0)}function ro(){try{const e=Ae(Ji);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t.filter(i=>typeof i=="string"):[]}catch{return[]}}function mi(e){return ro().includes(e)}function Or(e){const t=ro().filter(i=>i!==e);t.push(e),Me(Ji,JSON.stringify(t.slice(-30)))}function gi(e,t){const i=Qt(e)||oo(),o=/^d([1-9]\d{0,4})$/.exec(i),r=o?Number.parseInt(o[1],10):0,a=o?`lost-parcels-daily:${Fr(r)}`:`lost-parcels-duel:${i}`,l=io(i),n=o?`DAY-${String(r).padStart(3,"0")}`:`DL-${i.slice(0,4).toUpperCase()}`,d=xi(a,`duel_${i}_${Date.now().toString(36)}`,Dr(l),n);return d.duelSeed=i,typeof t=="number"&&t>0&&(d.duelTargetScore=Math.round(t)),d}function Vr(e){const t=e.duelSeed||"box",i=io(t),{totalValue:o,rarities:r}=to(e),a=typeof e.duelTargetScore=="number"&&e.duelTargetScore>0?Math.round(e.duelTargetScore):0,l=a>0?o-a:0,n=a<=0?"new":l>0?"win":l===0?"tie":"loss";return{seed:t,label:i,rarities:r,totalValue:o,targetScore:a,diff:l,outcome:n}}function fl(e,t){const i=Qt(e)||"box",o=Math.max(1,Math.min(99999999,Math.round(t)));return`https://t.me/LostParcelsGameBot/play?startapp=duel_${i}_${o}`}function ao(e){return e.map(t=>Br[t]||"⬜").join(" ")}function Wr(e,t){if(t<2)return"";switch(e){case"ru":return` (${t} дн.)`;case"tr":return` (${t}g)`;case"de":return` (${t}T)`;case"fr":return` (${t}j)`;case"ko":return` (${t}일)`;default:return` (${t}d)`}}function yl(e,t,i){const o=ao(t.rarities),r=Wr(e,t.streak);switch(e){case"ru":return`Lost Parcels #${t.num}${r}
${o} · ${i}
Та же самая коробка ждёт тебя по ссылке. Сможешь выторговать больше?`;case"tr":return`Lost Parcels #${t.num}${r}
${o} · ${i}
Aynı koli linkte seni bekliyor. Skorunu geçebilir misin?`;case"es":return`Lost Parcels #${t.num}${r}
${o} · ${i}
La misma caja te espera en el enlace. ¿Puedes superar mi trato?`;case"de":return`Lost Parcels #${t.num}${r}
${o} · ${i}
Dasselbe Paket wartet im Link. Schaffst du mehr Gewinn?`;case"fr":return`Lost Parcels #${t.num}${r}
${o} · ${i}
Le même colis t'attend sur ce lien. Tu fais un meilleur prix ?`;case"pt":return`Lost Parcels #${t.num}${r}
${o} · ${i}
A mesma caixa te espera neste link. Consegue lucrar mais?`;case"ko":return`Lost Parcels #${t.num}${r}
${o} · ${i}
링크에 똑같은 3개짜리 상자가 기다려요. 내 기록을 넘길 수 있을까요?`;default:return`Lost Parcels #${t.num}${r}
${o} · ${i}
Exact same 3-item box is waiting on this link. Beat my deal:`}}function ml(e,t,i){const o=ao(t.rarities);switch(e){case"ru":return`Lost Parcels Дуэль ${t.label}
${o} · ${i}
Открой эту же коробку и попробуй побить мой профит:`;case"tr":return`Lost Parcels Düello ${t.label}
${o} · ${i}
Aynı koliyi aç ve skoruma meydan oku:`;case"es":return`Lost Parcels Duelo ${t.label}
${o} · ${i}
Abre exactamente esta misma caja e intenta superarme:`;case"de":return`Lost Parcels Duell ${t.label}
${o} · ${i}
Öffne genau dasselbe Paket und schlag meinen Gewinn:`;case"fr":return`Lost Parcels Duel ${t.label}
${o} · ${i}
Ouvre exactement le même colis et bats mon score :`;case"pt":return`Lost Parcels Duelo ${t.label}
${o} · ${i}
Abra exatamente a mesma caixa e bata meu lucro:`;case"ko":return`Lost Parcels 대결 ${t.label}
${o} · ${i}
똑같은 3개짜리 상자를 열어 내 수익을 넘어보세요:`;default:return`Lost Parcels Duel ${t.label}
${o} · ${i}
Open this exact same 3-item box and beat my profit:`}}const Jt="lpe_daily_quests_v1",lt=[{id:"open_parcels",stat:"parcels",target:3,xray:0,coinFactor:.5,minCoins:150},{id:"clean_items",stat:"restores",target:2,xray:0,coinFactor:.75,minCoins:200},{id:"sell_items",stat:"sales",target:5,xray:1,coinFactor:1,minCoins:300}],lo=2,so=1.5,no=550;function _t(e){return{day:e,parcels:0,restores:0,sales:0,claimed:[],bonusClaimed:!1}}function nt(e=Date.now()){const t=Tt(e),i=Ae(Jt);if(!i)return _t(t);try{const o=JSON.parse(i);return!o||o.day!==t?_t(t):{day:t,parcels:Math.max(0,Math.floor(Number(o.parcels)||0)),restores:Math.max(0,Math.floor(Number(o.restores)||0)),sales:Math.max(0,Math.floor(Number(o.sales)||0)),claimed:Array.isArray(o.claimed)?o.claimed.filter(r=>typeof r=="string"):[],bonusClaimed:!!o.bonusClaimed}}catch{return _t(t)}}function xt(e){Me(Jt,JSON.stringify(e))}function ei(e){const t=Vi(0,e);return Math.max(300,t.coins)}function qr(e,t=1){const i=Math.max(0,Math.floor(t));if(i<=0)return;const o=nt();o[e]=Math.min(999,o[e]+i),xt(o)}function gl(e,t=Date.now()){const i=nt(t),o=ei(e),r=lt.map(d=>{const h=Math.min(d.target,i[d.stat]),c=h>=d.target,f=i.claimed.includes(d.id),y=Math.max(d.minCoins,Math.round(o*d.coinFactor/50)*50);return{id:d.id,progress:h,target:d.target,done:c,claimed:f,rewardCoins:y,rewardXray:d.xray}}),a=r.filter(d=>d.claimed).length,l=a===r.length,n=Math.max(no,Math.round(o*so/50)*50);return{day:i.day,quests:r,claimedCount:a,totalCount:r.length,allClaimed:l,bonusReady:l&&!i.bonusClaimed,bonusClaimed:i.bonusClaimed,bonusCoins:n,bonusXray:lo}}function pl(e,t){const i=nt(),o=lt.find(l=>l.id===e);if(!o||i.claimed.includes(e)||i[o.stat]<o.target)return null;i.claimed.push(e),xt(i);const r=ei(t);return{coins:Math.max(o.minCoins,Math.round(r*o.coinFactor/50)*50),xray:o.xray}}function bl(e){const t=nt();if(t.bonusClaimed||!lt.every(r=>t.claimed.includes(r.id)))return null;t.bonusClaimed=!0,xt(t);const i=ei(e);return{coins:Math.max(no,Math.round(i*so/50)*50),xray:lo}}function Nr(e=Date.now()){const t=nt(e);for(const i of lt)if(t[i.stat]>=i.target&&!t.claimed.includes(i.id))return!0;return!!(!t.bonusClaimed&&lt.every(i=>t.claimed.includes(i.id)))}function Kr(){tt(Jt)}const ho="lpe_tokyo_lacquer_seen_v1";function $l(){Me(ho,"1")}const Pt=new Set(Ut.filter(e=>e.cityId==="tokyo").map(e=>e.id)),Ze=ge.filter(e=>!Pt.has(e.collection)),pi=ge.filter(e=>Pt.has(e.collection)),Ur=vt.filter(e=>!Pt.has(e.hintCollection)),zr=vt.filter(e=>Pt.has(e.hintCollection)),Ht=Hi,qt=0;let bi=1;function Nt(e){return bi+=1,`${e}_${Date.now().toString(36)}_${bi}`}function Kt(e){const t=Object.entries(e).filter(([,r])=>r>0);if(t.length===0)return Object.keys(e)[0];const i=t.reduce((r,[,a])=>r+a,0);let o=Math.random()*i;for(const[r,a]of t)if(o-=a,o<0)return r;return t[t.length-1][0]}function Zr(e,t,i){const o=Math.max(0,e),r={common:56*Math.exp(-.48*o),rare:28+o*11,epic:11+o*13+o*o*2.2,legendary:3.8+o*7.2+o*o*2.6,mythic:.8+o*2.4+o*o*1.9};let a=Kt(r);if(t){const l=Se.indexOf(t);Se.indexOf(a)<l&&(a=t)}if(i){const l=Se.indexOf(i);Se.indexOf(a)>l&&(a=i)}return a}function jr(e,t,i,o,r=!1){let a=Ze;if(o==="tokyo"){const n=pi.some(h=>!t.has(h.id)),d=r?n?.9:.72:n?.76:.58;a=Math.random()<d?pi:Ze}let l=a.filter(n=>n.rarity===e);if(l.length===0&&(l=a.length>0?a:Ze),i>0&&Math.random()<i){const n=l.filter(d=>!t.has(d.id));if(n.length>0)return n[Math.floor(Math.random()*n.length)];if(o==="tokyo"){const d=Ze.filter(h=>h.rarity===e&&!t.has(h.id));if(d.length>0)return d[Math.floor(Math.random()*d.length)]}}return l[Math.floor(Math.random()*l.length)]||Ze[0]}function et(e,t,i,o,r){let a=Zr(e,r?.minRarity,r?.maxRarity);r?.allowLuckyBump!==!1&&t.upgrades.luck>=10&&!r?.maxRarity&&(a==="common"||a==="rare")&&Math.random()<.12&&(a=Po(a));const l=Qo(t),n=jr(a,i,l,o,!!r?.preferTokyoHall),d=r?.forceDirty!==void 0?r.forceDirty:Math.random()<.3,h=r?.allowMystery??!0,c=r?.forceMystery===!0?!0:h&&d&&Se.indexOf(n.rarity)>=1&&Math.random()<.42;return{uid:Nt("itm"),templateId:n.id,rarity:n.rarity,baseValue:n.baseValue,isDirty:d,isMystery:c,guaranteedStamp:!!r?.guaranteedStamp,restored:!1,restoreBonusPct:0,authenticStamp:!1,rarityUpgraded:!1}}function he(e,t){const i=typeof t=="string"?{forcedTier:t}:t??{},o=ae(e.currentLocation),r=new Set(e.collectionIds),a=e.parcelsOpened===0&&!i.forcedTier,l=a?qt:Ot(e),n=!i.forcedTier&&e.money<l,d=e.currentLocation==="garage"||e.currentLocation==="pickup",h=e.parcelsOpened===2&&!i.forcedTier&&!i.skipShowcase&&!n&&d&&e.money>=100,c=e.parcelsOpened===4&&!i.forcedTier&&!i.skipShowcase&&!n&&d&&e.money>=110,f=Ii(e),y=Oi(e.currentLocation),k=I=>Math.max(Ht,Math.round(pe[I].basePrice*o.costMultiplier*f*.9));let u;if(a)u="cardboard";else if(n)u=o.cityId==="tokyo"?"gacha_box":"cardboard";else if(i.forcedTier)u=i.forcedTier;else if(h)u="suitcase";else if(c)u="customs";else if(i.expressPity){const I=o.cityId==="tokyo"?Math.random()<.52?"shogun_vault":"lacquer":o.order>=2?"safe":o.order===1?"customs":"suitcase";if(e.money>=k(I))u=I;else{const X=Object.entries(o.parcelWeights).filter(([Q,le])=>le>0&&e.money>=k(Q)).sort((Q,le)=>pe[le[0]].basePrice-pe[Q[0]].basePrice);u=X.length>0?X[0][0]:y}}else if(o.cityId==="tokyo"&&!i.skipShowcase&&Ae(ho)!=="1"&&e.money>=k("lacquer"))u="lacquer";else{const X=Object.entries(o.parcelWeights).filter(([le,H])=>H>0&&e.money>=k(le)),Q=X.reduce((le,[,H])=>le+H,0);if(X.length>0&&Q<35&&Math.random()<.55){const le=Object.fromEntries(X);u=Kt(le)}else u=Kt(o.parcelWeights)}const s=pe[u],m=e.upgrades.luck*.065,p=s.rarityBoost+o.rarityBonus+m,g=Xo(e,u),B=e.parcelsOpened>=8&&!a&&!h&&!c&&!n&&!i.expressPity&&u!=="golden"&&Math.random()<g;let M=a?2:B?1:s.minItems+Math.floor(Math.random()*(s.maxItems-s.minItems+1));!a&&!B&&!n&&M<4&&Math.random()<Yo(e)&&(M+=1);const b=[];for(let I=0;I<M;I++){if(a){b.push(et(p,e,r,o.cityId,{minRarity:I===0?"rare":void 0,maxRarity:I===0?"rare":"common",forceDirty:I===0,guaranteedStamp:I===0,allowMystery:!1,allowLuckyBump:!1}));continue}if(h&&I===0){b.push(et(p,e,r,o.cityId,{minRarity:"rare",forceDirty:!0,forceMystery:!0}));continue}if(c&&I===0){b.push(et(p,e,r,o.cityId,{minRarity:"epic"}));continue}if(B){const Q=u==="safe"||u==="customs"||u==="lacquer"||u==="shogun_vault"?"rare":"common";b.push(et(Math.max(0,p*.35),e,r,o.cityId,{maxRarity:Q,allowLuckyBump:!1,preferTokyoHall:u==="lacquer"||u==="shogun_vault"}));continue}let X;u==="golden"?X=I===0?"legendary":I===1?"epic":"rare":I===0&&(X=s.guaranteedRarity),b.push(et(p,e,r,o.cityId,{minRarity:X,forceDirty:u==="golden"&&I===0?!0:void 0,preferTokyoHall:u==="lacquer"||u==="shogun_vault"}))}if(!a&&!B&&!n&&u!=="golden"&&(e.upgrades.collector||0)>=5&&o.order>=3&&b.length<4&&Math.random()<.22){const I=new Set(b.map(Q=>Q.templateId)),X=Ze.filter(Q=>(Q.rarity==="common"||Q.rarity==="rare")&&!r.has(Q.id)&&!I.has(Q.id));if(X.length>0){const Q=X[Math.floor(Math.random()*X.length)];b.push({uid:Nt("itm"),templateId:Q.id,rarity:Q.rarity,baseValue:Q.baseValue,isDirty:!1,isMystery:!1,guaranteedStamp:!1,restored:!1,restoreBonusPct:0,authenticStamp:!1,rarityUpgraded:!1})}}const F=[...b].sort((I,X)=>Se.indexOf(X.rarity)-Se.indexOf(I.rarity))[0],v=Ge[F.templateId],T=b.reduce((I,X)=>{const Q=Ge[X.templateId];return I+(Q?Q.weightKg:.6)},.35),P=o.cityId==="tokyo"?zr:Ur;let w=v?P.filter(I=>I.hintCollection===v.collection):[];w.length===0&&v&&(w=vt.filter(I=>I.hintCollection===v.collection));const L=w.length>0?w:P,G=L[Math.floor(Math.random()*L.length)],z=u==="safe"||u==="lacquer"||u==="gacha_box"||u==="furoshiki"||u==="shogun_vault",ee=u==="safe"||u==="gacha_box"||u==="furoshiki"||u==="shogun_vault",Y=Ei.filter(I=>(!z||I!=="inspected")&&(!ee||I!=="dented")),U=Y[Math.floor(Math.random()*Y.length)];let te=u==="golden"||n?0:Math.max(Ht,Math.round(s.basePrice*o.costMultiplier*f*(.9+Math.random()*.2)));!a&&!n&&u===y&&e.money>=l&&te>e.money&&(te=Math.max(Ht,e.money)),h&&te>e.money*.72&&(te=Math.max(90,Math.floor(e.money*.72))),c&&te>e.money*.65&&(te=Math.max(110,Math.floor(e.money*.65)));const se=n?0:a?qt:te;let j=0;if(!a&&!n&&e.upgrades.luck>=5&&Math.random()<.15){const I=s.basePrice>0?s.basePrice:pe.safe.basePrice,X=se>0?se:Math.round(I*o.costMultiplier);j=Math.max(25,Math.round(X*(.24+Math.random()*.14)))}return{uid:Nt("pcl"),tier:u,price:se,weightKg:Math.round(T*10)/10,stickerText:G.text,originCode:G.originCode,conditionId:U,rattle:v?v.rattle:"rustle",isGoldenFree:u==="golden",hiddenStashCoins:j,items:b,xrayRevealed:!1}}const Xr={ru:"мин",en:"min",tr:"dk",es:"min",de:"Min",fr:"min",pt:"min",ko:"분"};function Yr(e,t,i){let o=!1,r="",a="epic";if(e==="pack_starter")$.refillXray(6),$.activateHappyHour(10*6e4),$.queueGoldenCrate(1),o=!0,r=`1× ${E("goldenShort")} + 6 ${E("xrayScan")} • ${E("shopHappyHourTitle")} +25%!`,a="legendary";else if(e==="pack_boost")$.refillXray(8),$.activateHappyHour(10*6e4),r=`+8 ${E("xrayScan")} • ${E("shopHappyHourTitle")} +25%!`,a="epic";else if(e==="pack_golden")$.refillXray(12),$.activateHappyHour(20*6e4),$.queueGoldenCrate(2),o=!0,r=`2× ${E("goldenShort")} + 12 ${E("xrayScan")} • ${E("shopHappyHourTitle")}!`,a="legendary";else if(e==="pack_mega"){$.refillXray(25),$.activateHappyHour(60*6e4),$.queueGoldenCrate(5),o=!0;const l=Xr[Ni()]||"min";r=`5× ${E("goldenShort")} + 25 ${E("xrayScan")} • 60 ${l} +25%!`,a="mythic"}else return{granted:!1,grantedGolden:!1,toastText:"",fanfareTier:"epic"};return i?.saveAndAck!==!1&&($.saveNow(!0),t&&A.acknowledgeConsumables([t])),i?.playFanfare!==!1&&(K.playRarityFanfare(a),A.haptic("success")),{granted:!0,grantedGolden:o,toastText:r,fanfareTier:a}}const Qr="task-64118".trim(),Jr=!1,co="lpe_tg_task_done_day_v1";let uo=!1;function $i(){return Ae(co)===Tt()}function wl(){Me(co,Tt())}function Sl(){uo=!0}function wi(e=!1){return!Qr||e||uo||typeof window>"u"||typeof customElements>"u"||!customElements.get("adsgram-task")||mo()?!1:go()||Jr}function Si(e){const t=e.replace("#",""),i=t.length===3?t.split("").map(r=>r+r).join(""):t,o=Number.parseInt(i,16);return Number.isNaN(o)?[128,128,128]:[o>>16&255,o>>8&255,o&255]}function xr(e,t,i){const o=r=>Math.max(0,Math.min(255,Math.round(r)));return"#"+[o(e),o(t),o(i)].map(r=>r.toString(16).padStart(2,"0")).join("")}function yt(e,t,i){const[o,r,a]=Si(e),[l,n,d]=Si(t);return xr(o+(l-o)*i,r+(n-r)*i,a+(d-a)*i)}function ea(e,t){if(t)return{xray:!0,c1:"#45CCFF",c1Hi:"#B8ECFF",c1Sh:"#0A85D1",c2:"#0B96EA",c2Hi:"#7CD9FF",c2Sh:"#074C82",ink:"#A5E3FF",sw:2.8,swM:2,swS:1.4,hi:"#E0F6FF",cream:"#7CD9FF",creamSh:"#1E8ED1",dark:"#063357",darkHi:"#0D558A",metal:"#5BD1FF",metalHi:"#C7F0FF",metalSh:"#0C74B5",gold:"#7AD9FF",goldHi:"#D4F4FF",goldMid:"#3BBFF5",goldSh:"#0A6BA8",wood:"#2AAAE8",woodHi:"#74D6FF",woodSh:"#0B5A91",ruby:"#7AD9FF",emerald:"#7AD9FF",emeraldSh:"#127AB8",sky:"#66D4FF",skyHi:"#D4F4FF",skySh:"#0D79BD"};const i=e.accent,o=e.accent2;return{xray:!1,c1:i,c1Hi:yt(i,"#FFFDF6",.42),c1Sh:yt(i,"#2B1B12",.28),c2:o,c2Hi:yt(o,"#FFFDF6",.36),c2Sh:yt(o,"#2B1B12",.32),ink:"#2B1B12",sw:3.4,swM:2.3,swS:1.7,hi:"#FFFDF6",cream:"#FFF6E3",creamSh:"#E7D3B0",dark:"#251D2B",darkHi:"#42364D",metal:"#D7E0EA",metalHi:"#FFFDF6",metalSh:"#94A3B8",gold:"#FFE44D",goldHi:"#FFF6AC",goldMid:"#FFAD14",goldSh:"#CC7206",wood:"#C97538",woodHi:"#E8A062",woodSh:"#8B4519",ruby:"#F43F5E",emerald:"#1CC968",emeraldSh:"#0E8540",sky:"#38BDF8",skyHi:"#B3EAFF",skySh:"#0B7CC4"}}function q(e,t,i,o){if(o.xray)return"";const r=i*.28;return`<path d="M${e} ${t-i} L${e+r} ${t-r} L${e+i} ${t} L${e+r} ${t+r} L${e} ${t+i} L${e-r} ${t+r} L${e-i} ${t} L${e-r} ${t-r} Z" fill="${o.hi}" stroke="${o.ink}" stroke-width="1.3"/>`}const ta={art_sketch:e=>`
    <g transform="translate(50 50) scale(0.91) translate(-55.4 -55.5)">
    <!-- Tilted rustic wooden sketch frame & warm sepia parchment sheet -->
    <g transform="rotate(-5 46 48)">
      <rect x="14" y="14" width="64" height="72" rx="6" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <rect x="21" y="21" width="50" height="58" rx="2.5" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <!-- Subtle warm sepia paper wash -->
      <rect x="21" y="21" width="50" height="24" fill="${e.c1}" opacity="0.28"/>
      <!-- Hand-drawn Montmartre Sacré-Cœur dome silhouette & Paris rooftops -->
      <path d="M23 65 L23 54 L33 54 L33 49 C33 44 37 42 40 44 C41 35 45 31 46 31 C47 31 51 35 52 44 C55 42 59 44 59 49 L59 54 L69 54 L69 65 Z" fill="${e.darkHi}" stroke="${e.ink}" stroke-width="1.8"/>
      <line x1="46" y1="26" x2="46" y2="31" stroke="${e.ink}" stroke-width="1.8"/>
      <!-- Sketchy cobblestone street & café hatching lines -->
      <path d="M26 70 Q46 66 66 71" fill="none" stroke="${e.ink}" stroke-width="1.6" opacity="0.65"/>
      <path d="M31 75 Q46 73 60 75" fill="none" stroke="${e.ink}" stroke-width="1.4" opacity="0.5"/>
    </g>
    <!-- Tilted artist's charcoal pencil resting across lower-right corner -->
    <g transform="translate(15, 16) rotate(-42 62 62)">
      <rect x="38" y="56" width="38" height="10" rx="2" fill="${e.wood}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <polygon points="76,56 89,61 76,66" fill="${e.creamSh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <polygon points="83.5,58.8 89,61 83.5,63.2" fill="${e.dark}"/>
      <rect x="34" y="56" width="6" height="10" rx="1.5" fill="${e.ruby}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    </g>
    </g>
  `,art_figurine:e=>`
    <!-- Plump glazed ceramic Maneki-neko cat body -->
    <path d="M25 60 C23 44 29 33 35 28 L33 14 L44 23 C48 22 52 22 56 23 L67 14 L65 28 C71 33 77 44 75 60 C77 74 71 86 50 86 C29 86 23 74 25 60 Z" fill="${e.cream}"/>
    <!-- Subtle warm rosy ceramic right shadow -->
    <path d="M65 28 C71 33 77 44 75 60 C77 74 71 86 52 86 C62 82 67 72 66 58 C65 44 65 34 65 28 Z" fill="${e.c1}" opacity="0.34"/>
    <!-- Inner pink cat ears -->
    <polygon points="36,20 37,27 42,25" fill="${e.c1}"/>
    <polygon points="64,20 63,27 58,25" fill="${e.c1}"/>
    <!-- Ceramic glaze highlight on forehead -->
    <path d="M35 33 Q42 27 50 28" fill="none" stroke="${e.hi}" stroke-width="2.8" opacity="0.9"/>
    <!-- Outer cat silhouette contour -->
    <path d="M25 60 C23 44 29 33 35 28 L33 14 L44 23 C48 22 52 22 56 23 L67 14 L65 28 C71 33 77 44 75 60 C77 74 71 86 50 86 C29 86 23 74 25 60 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Raised beckoning right paw (iconic lucky cat gesture!) -->
    <path d="M20 45 C14 38 15 27 22 25 C28 24 31 30 30 39 L28 51 C24 51 22 48 20 45 Z" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <circle cx="22.5" cy="31.5" r="2.2" fill="${e.c1}"/>
    <!-- Happy squinting eyes, rosy cheeks & cute cat nose/mouth -->
    <path d="M37 39 Q41 35 45 39" fill="none" stroke="${e.ink}" stroke-width="2.4"/>
    <path d="M55 39 Q59 35 63 39" fill="none" stroke="${e.ink}" stroke-width="2.4"/>
    <circle cx="35" cy="45" r="3.4" fill="${e.c1}" opacity="0.72"/>
    <circle cx="65" cy="45" r="3.4" fill="${e.c1}" opacity="0.72"/>
    <polygon points="48,43 52,43 50,45.5" fill="${e.c2}"/>
    <path d="M46 47 Q50 50 54 47" fill="none" stroke="${e.ink}" stroke-width="1.8"/>
    <!-- Red lucky collar & golden bell -->
    <path d="M31 53 Q50 59 69 53" fill="none" stroke="${e.ruby}" stroke-width="6"/>
    <path d="M31 53 Q50 59 69 53" fill="none" stroke="${e.ink}" stroke-width="1.6"/>
    <circle cx="50" cy="59" r="5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <line x1="47.5" y1="60.5" x2="52.5" y2="60.5" stroke="${e.ink}" stroke-width="1.4"/>
    <!-- Gleaming golden oval Koban coin held on belly -->
    <ellipse cx="57" cy="74" rx="9" ry="11.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <line x1="57" y1="68" x2="57" y2="80" stroke="${e.goldSh}" stroke-width="2.2"/>
    <line x1="53" y1="74" x2="61" y2="74" stroke="${e.goldSh}" stroke-width="2.2"/>
  `,art_poster:e=>`
    <!-- Unfurled Art-Deco festival poster sheet -->
    <rect x="23" y="18" width="54" height="64" rx="2.5" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Vibrant sky-blue & coral retro poster artwork -->
    <rect x="27" y="22" width="46" height="56" rx="1.5" fill="${e.c1}"/>
    <!-- Art-Deco sunburst rays radiating from center -->
    <polygon points="50,47 27,22 39,22" fill="${e.gold}" opacity="0.88"/>
    <polygon points="50,47 61,22 73,22" fill="${e.gold}" opacity="0.88"/>
    <polygon points="50,47 73,37 73,49" fill="${e.c1Hi}" opacity="0.7"/>
    <polygon points="50,47 27,37 27,49" fill="${e.c1Hi}" opacity="0.7"/>
    <!-- Bold coral festival banner & gleaming centerpiece star -->
    <rect x="27" y="56" width="46" height="22" fill="${e.c2}"/>
    <circle cx="50" cy="45" r="12" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <polygon points="50,36 52.6,42 59,42.5 54,46.8 55.6,53 50,49.6 44.4,53 46,46.8 41,42.5 47.4,42" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.4"/>
    <!-- Retro typographic title bars on bottom coral panel -->
    <line x1="34" y1="63" x2="66" y2="63" stroke="${e.cream}" stroke-width="3.2"/>
    <line x1="39" y1="70" x2="61" y2="70" stroke="${e.gold}" stroke-width="2.4"/>
    <!-- Curled paper scroll rolls at top and bottom -->
    <rect x="17" y="13" width="66" height="10" rx="5" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <ellipse cx="21" cy="18" rx="3" ry="4.5" fill="${e.creamSh}" stroke="${e.ink}" stroke-width="1.6"/>
    <rect x="17" y="77" width="66" height="10" rx="5" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <ellipse cx="79" cy="82" rx="3" ry="4.5" fill="${e.creamSh}" stroke="${e.ink}" stroke-width="1.6"/>
  `,art_mask:e=>`
    <g transform="translate(-2 6.5)">
    <!-- Dramatic curving peacock/carnival plumes fanning from right top -->
    <path d="M62 40 C66 20 79 11 89 15 C84 26 78 36 69 44 Z" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M67 43 C76 28 88 26 92 34 C86 42 78 46 69 48 Z" fill="${e.sky}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="81" cy="20" r="3" fill="${e.gold}"/>
    <!-- Theatrical sweeping Venetian butterfly masquerade mask -->
    <path d="M12 48 C14 35 28 32 42 40 C46 42 54 42 58 40 C72 32 86 35 88 48 C87 65 76 76 62 72 C55 70 53 66 50 66 C47 66 45 70 38 72 C24 76 13 65 12 48 Z" fill="${e.gold}"/>
    <!-- Royal-purple theatrical half-mask split & painted cheek filigree -->
    <path d="M50 41 C54 42 56 41 58 40 C72 32 86 35 88 48 C87 65 76 76 62 72 C55 70 53 66 50 66 Z" fill="${e.c2}"/>
    <path d="M22 62 Q30 68 38 64" fill="none" stroke="${e.c2}" stroke-width="2.6"/>
    <path d="M62 64 Q70 68 78 62" fill="none" stroke="${e.gold}" stroke-width="2.6"/>
    <!-- Gilded outer contour -->
    <path d="M12 48 C14 35 28 32 42 40 C46 42 54 42 58 40 C72 32 86 35 88 48 C87 65 76 76 62 72 C55 70 53 66 50 66 C47 66 45 70 38 72 C24 76 13 65 12 48 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Almond eye cutouts lined with gold trim -->
    <path d="M22 52 Q31 44 41 52 Q31 60 22 52 Z" fill="${e.dark}" stroke="${e.goldHi}" stroke-width="2.2"/>
    <path d="M59 52 Q69 44 78 52 Q69 60 59 52 Z" fill="${e.dark}" stroke="${e.goldHi}" stroke-width="2.2"/>
    <path d="M22 52 Q31 44 41 52 Q31 60 22 52 Z" fill="none" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <path d="M59 52 Q69 44 78 52 Q69 60 59 52 Z" fill="none" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Ruby brow crest jewel & golden highlight -->
    <polygon points="50,35 55,44 50,52 45,44" fill="${e.ruby}" stroke="${e.ink}" stroke-width="1.8"/>
    <circle cx="50" cy="43" r="1.6" fill="${e.hi}"/>
    </g>
  `,art_bronze:e=>`
    <!-- Stepped dark marble & gilded bronze gallery plinth -->
    <rect x="27" y="80" width="46" height="8.5" rx="3" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="33" y="74" width="34" height="7" rx="2.5" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Graceful slender raised arms framing overhead in classical ballet 5th/arabesque -->
    <path d="M46 37 C34 31 30 20 39 13" fill="none" stroke="${e.ink}" stroke-width="6.2"/>
    <path d="M46 37 C34 31 30 20 39 13" fill="none" stroke="${e.c1}" stroke-width="2.4"/>
    <path d="M55 37 C66 34 73 27 79 23" fill="none" stroke="${e.ink}" stroke-width="5.8"/>
    <path d="M55 37 C66 34 73 27 79 23" fill="none" stroke="${e.c1}" stroke-width="2.2"/>
    <!-- Slender standing en-pointe leg & poised extended arabesque leg -->
    <path d="M47 55 L52 55 L49.5 75 L46.5 75 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M53 54 C62 56 69 57 78 52 C74 59 64 62 52 59 Z" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Poised head with classical chignon hair bun -->
    <circle cx="55.5" cy="20" r="3.4" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <ellipse cx="49.5" cy="24.5" rx="5.8" ry="6.6" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Sculpted tapered dancer corset bodice -->
    <path d="M45 34 H55 L53 49 H47 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Flowing pleated Degas tutu skirt tilted dynamically -->
    <path d="M45 47 C32 48 23 53 24 58 C34 62 63 63 72 57 C72 52 64 48 54 47 Z" fill="${e.c1}"/>
    <path d="M54 47 C64 48 72 52 72 57 C67 60 58 61.5 50 61.5 C57 58 60 52 54 47 Z" fill="${e.c1Sh}" opacity="0.62"/>
    <!-- Pleat grooves & warm burnished gold-bronze highlight -->
    <path d="M31 55 Q43 51 54 54" fill="none" stroke="${e.c2}" stroke-width="2.4" opacity="0.9"/>
    <path d="M45 47 C32 48 23 53 24 58 C34 62 63 63 72 57 C72 52 64 48 54 47 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <circle cx="47.5" cy="22.5" r="1.6" fill="${e.c2}"/>
  `,art_murano:e=>`
    <!-- Polished clear crystal gallery base -->
    <ellipse cx="50" cy="83" rx="23" ry="6.5" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <ellipse cx="50" cy="81" rx="16" ry="3.5" fill="${e.hi}" opacity="0.85"/>
    <!-- Sculptural blown Venetian Murano twisted flame-wave glass form -->
    <path d="M50 81 C32 80 24 67 27 51 C30 36 42 29 45 14 C56 20 69 30 72 47 C75 63 68 80 50 81 Z" fill="${e.c1}"/>
    <!-- Translucent cel-shaded teal depth curve -->
    <path d="M56 21 C65 28 71 38 72 49 C74 63 67 79 51 81 C60 74 63 60 60 44 C58 34 58 26 56 21 Z" fill="${e.c1Sh}" opacity="0.52"/>
    <!-- Suspended internal blown coral-pink & amber spiral ribbon! -->
    <path d="M48 74 C36 67 36 53 49 46 C61 40 60 28 47 21" fill="none" stroke="${e.c2}" stroke-width="7.5"/>
    <path d="M48 74 C36 67 36 53 49 46 C61 40 60 28 47 21" fill="none" stroke="${e.gold}" stroke-width="2.6"/>
    <!-- Suspended tiny glass bubbles -->
    <circle cx="60" cy="60" r="3" fill="${e.hi}" opacity="0.85"/>
    <circle cx="38" cy="44" r="2.2" fill="${e.hi}" opacity="0.85"/>
    <!-- Glossy liquid-glass specular reflections -->
    <path d="M34 65 C30 54 34 40 43 30" fill="none" stroke="${e.hi}" stroke-width="3.6" opacity="0.9"/>
    <path d="M50 81 C32 80 24 67 27 51 C30 36 42 29 45 14 C56 20 69 30 72 47 C75 63 68 80 50 81 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
  `,art_ukiyoe:e=>`
    <!-- Hanging silk cord at top -->
    <path d="M34 19 L50 10 L66 19" fill="none" stroke="${e.ink}" stroke-width="4.5"/>
    <path d="M34 19 L50 10 L66 19" fill="none" stroke="${e.gold}" stroke-width="2"/>
    <!-- Traditional Japanese hanging scroll border & rice-paper print -->
    <rect x="21" y="21" width="58" height="60" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="26" y="26" width="48" height="50" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Warm crimson rising sun disc & distant Mt. Fuji silhouette -->
    <circle cx="62" cy="36" r="6" fill="${e.ruby}"/>
    <polygon points="48,68 60,50 73,68" fill="${e.c1Sh}"/>
    <polygon points="56,56 60,50 64,56 60,58" fill="${e.hi}"/>
    <!-- Iconic curling Great Wave of Kanagawa in deep indigo with white foam claws! -->
    <path d="M26 76 V53 C28 36 42 30 54 37 C58 39 59 44 54 45 C47 46 44 50 48 58 C53 66 63 66 74 63 V76 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="1.8"/>
    <path d="M31 45 C36 37 45 35 53 39" fill="none" stroke="${e.hi}" stroke-width="3.2"/>
    <circle cx="56" cy="40" r="2.2" fill="${e.hi}"/>
    <circle cx="53" cy="45" r="1.8" fill="${e.hi}"/>
    <path d="M31 66 Q42 61 52 67" fill="none" stroke="${e.skyHi}" stroke-width="2"/>
    <!-- Wooden roller dowels with gilded end-caps top & bottom -->
    <rect x="14" y="17" width="72" height="7" rx="3.5" fill="${e.wood}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="14" y="79" width="72" height="8" rx="4" fill="${e.wood}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="14" y="79" width="7" height="8" rx="3" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="79" y="79" width="7" height="8" rx="3" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
  `,art_mosaic:e=>`
    <!-- Arched cathedral Art Nouveau bronze window frame -->
    <path d="M20 86 V42 C20 22 33 12 50 12 C67 12 80 22 80 42 V86 Z" fill="${e.woodSh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Glowing mosaic leaded stained-glass panes -->
    <path d="M26 80 V43 C26 27 36 18 50 18 C64 18 74 27 74 43 V80 Z" fill="${e.sky}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Golden Art Nouveau sunrise sunburst arch -->
    <path d="M26 45 C26 27 36 18 50 18 C64 18 74 27 74 45 Z" fill="${e.gold}"/>
    <line x1="50" y1="45" x2="34" y2="23" stroke="${e.ink}" stroke-width="2"/>
    <line x1="50" y1="45" x2="50" y2="18" stroke="${e.ink}" stroke-width="2"/>
    <line x1="50" y1="45" x2="66" y2="23" stroke="${e.ink}" stroke-width="2"/>
    <!-- Emerald mosaic glass stem & curling leaves at base -->
    <path d="M26 63 Q38 56 50 67 Q62 56 74 63 V80 H26 Z" fill="${e.c2}" stroke="${e.ink}" stroke-width="2.2"/>
    <!-- Radiant rose-pink lotus flower bloom centered in leaded glass -->
    <path d="M50 32 C58 38 60 51 50 61 C40 51 42 38 50 32 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="2.2"/>
    <path d="M35 42 C43 43 48 51 47 61 C36 58 32 49 35 42 Z" fill="${e.c1Hi}" stroke="${e.ink}" stroke-width="2.2"/>
    <path d="M65 42 C57 43 52 51 53 61 C64 58 68 49 65 42 Z" fill="${e.c1Hi}" stroke="${e.ink}" stroke-width="2.2"/>
    <circle cx="50" cy="48" r="4" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="1.8"/>
    <!-- Diagonal stained-glass light shimmer -->
    <polygon points="29,34 45,19 52,19 29,43" fill="${e.hi}" opacity="0.45"/>
    <!-- Crisp inner arched border -->
    <path d="M26 80 V43 C26 27 36 18 50 18 C64 18 74 27 74 43 V80 Z" fill="none" stroke="${e.ink}" stroke-width="${e.swM}"/>
  `,art_canvas:e=>`
    <!-- Ornate thick carved-gold gallery frame (landscape orientation!) -->
    <rect x="10" y="18" width="80" height="64" rx="6" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M82 18 H84 C87 18 90 21 90 24 V76 C90 79 87 82 84 82 H16 L24 74 H82 Z" fill="${e.goldSh}" opacity="0.48"/>
    <rect x="10" y="18" width="80" height="64" rx="6" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Corner baroque rosettes on gold frame -->
    <circle cx="15.5" cy="23.5" r="2.6" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="1.3"/>
    <circle cx="84.5" cy="23.5" r="2.6" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="1.3"/>
    <circle cx="15.5" cy="76.5" r="2.6" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="1.3"/>
    <circle cx="84.5" cy="76.5" r="2.6" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="1.3"/>
    <!-- Van Gogh-inspired Starry Night Harbor oil painting inside canvas -->
    <rect x="20" y="27" width="60" height="46" rx="2" fill="${e.c2Sh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Swirling cobalt-sky starlight currents -->
    <path d="M24 39 Q36 31 47 40 T69 36" fill="none" stroke="${e.sky}" stroke-width="3.6" opacity="0.88"/>
    <circle cx="34" cy="36" r="5" fill="none" stroke="${e.goldHi}" stroke-width="2.2"/>
    <circle cx="34" cy="36" r="2" fill="${e.gold}"/>
    <!-- Luminous golden crescent moon at top-right -->
    <path d="M70 32 A6.5 6.5 0 1 0 74 42 A5 5 0 1 1 70 32 Z" fill="${e.gold}"/>
    <!-- Dark harbor lighthouse & sailboat silhouette -->
    <path d="M20 56 H80 V73 H20 Z" fill="${e.dark}"/>
    <polygon points="24,56 27,42 31,42 34,56" fill="${e.cream}" stroke="${e.ink}" stroke-width="1.4"/>
    <circle cx="29" cy="43" r="3" fill="${e.gold}"/>
    <polygon points="55,56 61,44 65,56" fill="${e.c1Hi}"/>
    <!-- Shimmering golden oil-paint water reflections -->
    <line x1="25" y1="62" x2="36" y2="62" stroke="${e.gold}" stroke-width="2.6"/>
    <line x1="56" y1="64" x2="73" y2="64" stroke="${e.gold}" stroke-width="2.6"/>
    <line x1="41" y1="68" x2="54" y2="68" stroke="${e.sky}" stroke-width="2.2"/>
  `,art_jade:e=>`
    <!-- Carved spiky jade dorsal mane & back fins -->
    <path d="M54 22 L62 12 L64 25 L75 18 L70 32 L82 33 L73 43 L83 52 L72 58" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Sweeping golden-tipped dragon horns curving backward -->
    <path d="M43 21 L54 11 M50 24 L61 15" fill="none" stroke="${e.ink}" stroke-width="5.2"/>
    <path d="M43 21 L54 11 M50 24 L61 15" fill="none" stroke="${e.gold}" stroke-width="2.2"/>
    <!-- Sinuous coiled emerald-jade dragon body + fierce open-jawed dragon head facing left -->
    <path d="M16 33 L26 24 C34 19 46 19 54 24 C67 31 76 44 73 59 C71 72 58 84 41 84 C27 84 18 76 19 66 C20 58 27 55 34 59 C30 65 34 71 42 71 C51 71 58 65 59 56 C60 47 54 39 44 37 C38 36 33 41 28 45 L17 44 L23 38 L16 33 Z" fill="${e.c1}"/>
    <!-- Carved deep-jade lower body shadow fold -->
    <path d="M63 34 C72 42 75 51 73 60 C71 72 58 84 41 84 C32 84 25 81 21 75 C32 79 48 77 56 68 C64 59 66 46 63 34 Z" fill="${e.c1Sh}" opacity="0.58"/>
    <!-- Carved pale mint-jade belly scales & glossy spine highlight -->
    <path d="M35 30 Q47 26 57 35" fill="none" stroke="${e.c2}" stroke-width="3.2" opacity="0.9"/>
    <path d="M55 68 Q64 60 65 48" fill="none" stroke="${e.c2}" stroke-width="2.4" opacity="0.72"/>
    <!-- Outer dragon contour -->
    <path d="M16 33 L26 24 C34 19 46 19 54 24 C67 31 76 44 73 59 C71 72 58 84 41 84 C27 84 18 76 19 66 C20 58 27 55 34 59 C30 65 34 71 42 71 C51 71 58 65 59 56 C60 47 54 39 44 37 C38 36 33 41 28 45 L17 44 L23 38 L16 33 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Flowing imperial dragon whisker curl & fierce golden eye -->
    <path d="M21 36 C13 38 12 48 20 51" fill="none" stroke="${e.ink}" stroke-width="4.4"/>
    <path d="M21 36 C13 38 12 48 20 51" fill="none" stroke="${e.c2}" stroke-width="2"/>
    <polygon points="29,30 37,27 35,33" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.5"/>
    <!-- Glowing golden Dragon Pearl cradled inside the jade coil! -->
    <circle cx="44" cy="54" r="7.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="41.5" cy="51.5" r="2.4" fill="${e.hi}"/>
  `,art_masterpiece:e=>`
    <!-- Opulent scalloped gilded museum masterpiece frame -->
    <rect x="16" y="13" width="68" height="75" rx="9" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="20" y="17" width="60" height="67" rx="6" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Deep twilight velvet museum portrait canvas -->
    <rect x="25" y="22" width="50" height="54" rx="3.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Bold luminous golden crescent moon halo curving cleanly around the portrait -->
    <circle cx="48" cy="43" r="19" fill="${e.gold}"/>
    <circle cx="55.5" cy="39.5" r="15.5" fill="${e.dark}"/>
    <!-- Tiny twilight stars in painting -->
    <circle cx="67" cy="29" r="2.1" fill="${e.goldHi}"/>
    <circle cx="69" cy="42" r="1.6" fill="${e.hi}"/>
    <!-- Stylized Renaissance-Pop-Craft enigmatic smiling silhouette portrait! -->
    <path d="M30 76 C32 63 40 58 50 58 C60 58 68 63 70 76 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="2"/>
    <path d="M39 46 C39 34 44 30 50 30 C56 30 61 34 61 46 C61 55 59 60 56 62 H44 C41 60 39 55 39 46 Z" fill="${e.darkHi}" stroke="${e.ink}" stroke-width="2"/>
    <ellipse cx="50" cy="45.5" rx="9" ry="11" fill="${e.cream}" stroke="${e.ink}" stroke-width="2"/>
    <path d="M44.5 44 Q46.5 42 48.5 44" fill="none" stroke="${e.ink}" stroke-width="1.8"/>
    <path d="M51.5 44 Q53.5 42 55.5 44" fill="none" stroke="${e.ink}" stroke-width="1.8"/>
    <path d="M46 50.5 Q50 53.5 54 50.5" fill="none" stroke="${e.ruby}" stroke-width="2"/>
    <circle cx="50" cy="63" r="2.6" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="1.3"/>
    <!-- Gold museum brass nameplate plaque at bottom of frame -->
    <rect x="35" y="79.5" width="30" height="6.5" rx="2" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <line x1="41" y1="82.8" x2="59" y2="82.8" stroke="${e.ink}" stroke-width="1.6"/>
    ${q(84,15,6.8,e)}
    ${q(15,79,5,e)}
  `},ia={a_key:e=>`
    <g transform="translate(50 50) scale(0.9) translate(-46.3 -52.6)">
    <g transform="rotate(-35 50 50)">
      <!-- Unified baroque trefoil bow + shaft + ward teeth with TRUE hollow center hole -->
      <path fill-rule="evenodd" d="M14.5 40.5 A9.5 9.5 0 1 1 32 39 L37 45 H82 C85 45 86 47 86 50 C86 53 84 55 81 55 V69 H75 V63 H71 V69 H64 V55 H37 L32 61 A9.5 9.5 0 1 1 14.5 59.5 A9.5 9.5 0 1 1 14.5 40.5 Z M24 42.5 A7.5 7.5 0 1 0 24 57.5 A7.5 7.5 0 1 0 24 42.5 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Lower barrel & tooth cel-shading -->
      <rect x="44" y="51" width="38" height="3.2" rx="1.5" fill="${e.c1Sh}" opacity="0.72"/>
      <path d="M74 55 H79.5 V67.5 H75.5 V61.5 H74 Z" fill="${e.c1Sh}" opacity="0.58"/>
      <!-- Re-stroke clean contour over shading -->
      <path fill-rule="evenodd" d="M14.5 40.5 A9.5 9.5 0 1 1 32 39 L37 45 H82 C85 45 86 47 86 50 C86 53 84 55 81 55 V69 H75 V63 H71 V69 H64 V55 H37 L32 61 A9.5 9.5 0 1 1 14.5 59.5 A9.5 9.5 0 1 1 14.5 40.5 Z M24 42.5 A7.5 7.5 0 1 0 24 57.5 A7.5 7.5 0 1 0 24 42.5 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Decorative collar ring & warm metallic highlight -->
      <rect x="43" y="42.5" width="6" height="15" rx="2.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <line x1="53" y1="48" x2="78" y2="48" stroke="${e.c1Hi}" stroke-width="2.2" opacity="0.88"/>
      <circle cx="15" cy="46.5" r="2.2" fill="${e.hi}" opacity="0.82"/>
    </g>
    </g>
  `,a_compass:e=>`
    <g transform="translate(50 50) scale(0.94) translate(-46.3 -46.6)">
    <!-- Hinged brass lid swung wide open to the upper-left -->
    <g transform="rotate(-24 38 35)">
      <ellipse cx="40" cy="24" rx="23" ry="11.5" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <ellipse cx="40" cy="24" rx="17" ry="7.2" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <path d="M27 20 Q39 16 51 19" fill="none" stroke="${e.goldHi}" stroke-width="2" opacity="0.85"/>
    </g>
    <!-- Brass hinge knuckle connecting lid to compass body -->
    <rect x="27" y="34" width="12" height="7" rx="2.5" transform="rotate(-22 33 37)" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Side suspension bail ring on upper-right -->
    <circle cx="77" cy="37" r="6" fill="none" stroke="${e.ink}" stroke-width="5"/>
    <circle cx="77" cy="37" r="6" fill="none" stroke="${e.gold}" stroke-width="2.2"/>
    <!-- Heavy turned brass pocket compass body -->
    <circle cx="53" cy="61" r="28" fill="${e.c1Sh}"/>
    <circle cx="53" cy="58" r="28" fill="${e.c1}"/>
    <path d="M70 36 A28 28 0 0 1 53 86 C64 81 73 70 74 57 C75 48 73 41 70 36 Z" fill="${e.c1Sh}" opacity="0.58"/>
    <circle cx="53" cy="58" r="28" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Warm cream maritime compass rose dial -->
    <circle cx="53" cy="58" r="21" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Subtle 4-point diagonal wind-rose backdrop -->
    <polygon points="53,42 56,55 69,58 56,61 53,74 50,61 37,58 50,55" fill="${e.goldHi}" stroke="${e.c2}" stroke-width="1.2" opacity="0.72"/>
    <!-- Angled crimson & dark-navy pivoted magnetic needle -->
    <g transform="rotate(34 53 58)">
      <polygon points="53,40 58.2,58 53,61 47.8,58" fill="${e.ruby}" stroke="${e.ink}" stroke-width="1.8"/>
      <polygon points="53,76 58.2,58 53,55 47.8,58" fill="${e.dark}" stroke="${e.ink}" stroke-width="1.8"/>
    </g>
    <circle cx="53" cy="58" r="3.6" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.6"/>
    <!-- Curved crystal reflection -->
    <path d="M38 48 A18 18 0 0 1 55 40" fill="none" stroke="${e.hi}" stroke-width="2.6" opacity="0.88"/>
    </g>
  `,a_teapot:e=>`
    <!-- Graceful arched ear handle on the left -->
    <path d="M30 43 C13 41 12 66 29 68" fill="none" stroke="${e.ink}" stroke-width="10"/>
    <path d="M30 43 C13 41 12 66 29 68" fill="none" stroke="${e.cream}" stroke-width="4.5"/>
    <!-- Graceful curved S-spout on the right -->
    <path d="M68 62 C78 60 82 47 89 41 C85 38 80 39 77 44 C73 50 71 52 67 52 Z" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Plump white-and-cobalt porcelain teapot belly -->
    <path d="M33 41 H67 C74 49 76 66 67 78 C62 83 38 83 33 78 C24 66 26 49 33 41 Z" fill="${e.cream}"/>
    <path d="M58 42 C67 49 71 65 62 79 C65 78 68 76 70 72 C75 62 74 49 67 41 Z" fill="${e.creamSh}" opacity="0.72"/>
    <!-- Cobalt-blue porcelain floral wave band -->
    <path d="M27 56 Q38 62 50 56 T73 56" fill="none" stroke="${e.c1}" stroke-width="4.5"/>
    <circle cx="38" cy="66" r="3.2" fill="${e.c1}"/>
    <circle cx="50" cy="68" r="4" fill="${e.c1}"/>
    <circle cx="62" cy="66" r="3.2" fill="${e.c1}"/>
    <!-- Glazed porcelain specular highlight -->
    <path d="M35 48 C31 54 31 63 34 70" fill="none" stroke="${e.hi}" stroke-width="3.2" opacity="0.92"/>
    <!-- Teapot body contour + gilded base foot -->
    <path d="M33 41 H67 C74 49 76 66 67 78 C62 83 38 83 33 78 C24 66 26 49 33 41 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="36" y="79" width="28" height="6" rx="2.5" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Seated domed porcelain lid & finial knob -->
    <path d="M33 41 C35 28 65 28 67 41 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M40 35 Q48 31 56 34" fill="none" stroke="${e.hi}" stroke-width="2.2" opacity="0.8"/>
    <circle cx="50" cy="26" r="5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
  `,a_pocketwatch:e=>`
    <!-- Draped vintage golden pocket watch fob chain arching to side -->
    <path d="M56 17 C76 14 86 30 82 52 C80 62 76 70 84 78" fill="none" stroke="${e.ink}" stroke-width="6.5" stroke-dasharray="6 4"/>
    <path d="M56 17 C76 14 86 30 82 52 C80 62 76 70 84 78" fill="none" stroke="${e.gold}" stroke-width="2.8" stroke-dasharray="6 4"/>
    <!-- Top hanging bail ring & fluted winding crown -->
    <circle cx="47" cy="18" r="7.5" fill="none" stroke="${e.ink}" stroke-width="5.6"/>
    <circle cx="47" cy="18" r="7.5" fill="none" stroke="${e.gold}" stroke-width="2.6"/>
    <rect x="41.5" y="22.5" width="11" height="8" rx="2.5" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Heavy gleaming gold pocket watch casing -->
    <circle cx="47" cy="58" r="29" fill="${e.goldSh}"/>
    <circle cx="47" cy="56" r="29" fill="${e.gold}"/>
    <path d="M64 34 A29 29 0 0 1 47 85 C58 80 67 69 68 55 C69 46 67 39 64 34 Z" fill="${e.goldMid}" opacity="0.82"/>
    <circle cx="47" cy="56" r="29" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Warm antique ivory enamel dial -->
    <circle cx="47" cy="56" r="22" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Crisp 12/3/6/9 antique ticks & sub-seconds ring -->
    <line x1="47" y1="37" x2="47" y2="41.5" stroke="${e.ink}" stroke-width="2.4"/>
    <line x1="47" y1="70.5" x2="47" y2="75" stroke="${e.ink}" stroke-width="2.2"/>
    <line x1="28" y1="56" x2="32.5" y2="56" stroke="${e.ink}" stroke-width="2.2"/>
    <line x1="61.5" y1="56" x2="66" y2="56" stroke="${e.ink}" stroke-width="2.2"/>
    <circle cx="47" cy="64.5" r="5" fill="none" stroke="${e.c2}" stroke-width="1.4" opacity="0.65"/>
    <!-- Ornate dark clock hands (10:10 classic display) -->
    <line x1="47" y1="56" x2="38" y2="49" stroke="${e.ink}" stroke-width="2.8"/>
    <line x1="47" y1="56" x2="57" y2="46" stroke="${e.ink}" stroke-width="2.2"/>
    <circle cx="47" cy="56" r="3" fill="${e.ruby}" stroke="${e.ink}" stroke-width="1.4"/>
    <!-- Curved crystal highlight -->
    <path d="M32 45 A18 18 0 0 1 49 38" fill="none" stroke="${e.hi}" stroke-width="2.6" opacity="0.88"/>
  `,a_spyglass:e=>`
    <g transform="rotate(-32 50 50)">
      <!-- Eyepiece brass stage (left) -->
      <rect x="10" y="42.5" width="21" height="15" rx="3" fill="${e.gold}"/>
      <rect x="10" y="51.5" width="21" height="6" rx="2" fill="${e.goldSh}" opacity="0.72"/>
      <rect x="10" y="42.5" width="21" height="15" rx="3" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <rect x="8" y="41" width="5.5" height="18" rx="2" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <!-- Middle telescoping brass stage -->
      <rect x="31" y="39.5" width="24" height="21" rx="2.5" fill="${e.gold}"/>
      <rect x="31" y="53" width="24" height="7.5" fill="${e.goldSh}" opacity="0.7"/>
      <line x1="34" y1="44" x2="52" y2="44" stroke="${e.hi}" stroke-width="2.4" opacity="0.85"/>
      <rect x="31" y="39.5" width="24" height="21" rx="2.5" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Front wide barrel with rich brown leather wrap -->
      <rect x="55" y="36" width="29" height="28" rx="3.5" fill="${e.wood}"/>
      <rect x="55" y="54" width="29" height="10" rx="2" fill="${e.woodSh}" opacity="0.78"/>
      <!-- Brass end-collar & leather trim bands -->
      <rect x="55" y="36" width="6" height="28" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <rect x="78" y="34.5" width="8.5" height="31" rx="2.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <rect x="55" y="36" width="29" height="28" rx="3.5" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Highlight across leather grip -->
      <line x1="64" y1="41" x2="75" y2="41" stroke="${e.woodHi}" stroke-width="2.6" opacity="0.78"/>
      <!-- Glowing sapphire optical objective lens rim at front -->
      <ellipse cx="86.5" cy="50" rx="4.5" ry="13.5" fill="${e.sky}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <path d="M85.5 41 V49" stroke="${e.hi}" stroke-width="2.2" opacity="0.9"/>
    </g>
  `,a_gramophone:e=>`
    <!-- Hand-crank handle sticking out left side -->
    <path d="M22 72 H13 V64" fill="none" stroke="${e.ink}" stroke-width="5.5"/>
    <path d="M22 72 H13 V64" fill="none" stroke="${e.gold}" stroke-width="2.4"/>
    <circle cx="13" cy="63" r="3" fill="${e.wood}" stroke="${e.ink}" stroke-width="1.6"/>
    <!-- Glorious flaring scalloped golden brass flower horn -->
    <path d="M40 57 C41 44 50 38 64 20 C76 16 86 24 85 38 C84 49 74 56 62 52 C54 50 49 52 46 57 Z" fill="${e.gold}"/>
    <path d="M64 20 C76 16 86 24 85 38 C84 48 75 55 64 52 C70 46 73 37 70 28 C68 24 66 21 64 20 Z" fill="${e.goldSh}" opacity="0.55"/>
    <!-- Dark deep interior mouth of the horn -->
    <ellipse cx="73" cy="36" rx="9" ry="14.5" transform="rotate(24 73 36)" fill="${e.woodSh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <ellipse cx="71" cy="37" rx="4.5" ry="7.5" transform="rotate(24 71 37)" fill="${e.dark}"/>
    <!-- Horn highlight ribs -->
    <path d="M48 45 Q56 34 65 25" fill="none" stroke="${e.goldHi}" stroke-width="2.6" opacity="0.88"/>
    <path d="M40 57 C41 44 50 38 64 20 C76 16 86 24 85 38 C84 49 74 56 62 52 C54 50 49 52 46 57 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Black vinyl record sitting on top turntable platter -->
    <ellipse cx="44" cy="59" rx="20" ry="5.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <ellipse cx="44" cy="58.5" rx="7" ry="2.2" fill="${e.ruby}"/>
    <!-- Polished mahogany wooden gramophone box -->
    <rect x="20" y="61" width="50" height="24" rx="4" fill="${e.wood}"/>
    <rect x="20" y="77" width="50" height="8" rx="2.5" fill="${e.woodSh}"/>
    <!-- Decorative brass inlay & wooden base plinth -->
    <rect x="16" y="81" width="58" height="7" rx="3" fill="${e.woodSh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="20" y="61" width="50" height="21" rx="4" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="33" y="67" width="24" height="8.5" rx="2.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="45" cy="71.2" r="2" fill="${e.woodSh}"/>
  `,a_musicbox:e=>`
    <!-- Cute brass butterfly wind-up key on the right side -->
    <line x1="76" y1="68" x2="86" y2="68" stroke="${e.ink}" stroke-width="5"/>
    <line x1="76" y1="68" x2="86" y2="68" stroke="${e.gold}" stroke-width="2.2"/>
    <ellipse cx="86" cy="61.5" rx="4.5" ry="5.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <ellipse cx="86" cy="74.5" rx="4.5" ry="5.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Hinged wooden lid flipped open revealing plush crimson velvet -->
    <path d="M22 45 L26 20 C27 16 30 14 35 14 H65 C70 14 73 16 74 20 L78 45 Z" fill="${e.wood}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M28 43 L31 23 C31.5 20.5 33.5 19.5 36.5 19.5 H63.5 C66.5 19.5 68.5 20.5 69 23 L72 43 Z" fill="${e.ruby}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Golden floating musical note melody above mechanism -->
    <path d="M47 36 V24 L59 22 V33" fill="none" stroke="${e.gold}" stroke-width="3"/>
    <circle cx="44" cy="36.5" r="3.4" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.4"/>
    <circle cx="56" cy="33.5" r="3.4" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.4"/>
    <!-- Dark interior tray with golden pinned music cylinder -->
    <rect x="20" y="45" width="60" height="10" rx="2.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="30" y="46.5" width="28" height="6.5" rx="2.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.5"/>
    <line x1="36" y1="47.5" x2="36" y2="52" stroke="${e.goldSh}" stroke-width="1.5"/>
    <line x1="44" y1="47.5" x2="44" y2="52" stroke="${e.goldSh}" stroke-width="1.5"/>
    <line x1="52" y1="47.5" x2="52" y2="52" stroke="${e.goldSh}" stroke-width="1.5"/>
    <!-- Carved front cedar box body with gilded corners & clasp -->
    <rect x="18" y="53" width="60" height="31" rx="5.5" fill="${e.c1}"/>
    <rect x="18" y="74" width="60" height="10" rx="3.5" fill="${e.c1Sh}" opacity="0.65"/>
    <rect x="24" y="53" width="5" height="31" fill="${e.gold}"/>
    <rect x="67" y="53" width="5" height="31" fill="${e.gold}"/>
    <rect x="18" y="53" width="60" height="31" rx="5.5" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Ornate central brass lock clasp -->
    <rect x="42.5" y="55" width="11" height="11" rx="3" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="48" cy="60.5" r="2" fill="${e.ink}"/>
  `,a_vase:e=>`
    <!-- Graceful sculpted Ming cobalt porcelain vase -->
    <path d="M36 16 H64 C60 24 60 30 67 36 C77 45 78 65 65 80 H35 C22 65 23 45 33 36 C40 30 40 24 36 16 Z" fill="${e.c1}"/>
    <!-- Rich right cel-shaded shadow crescent -->
    <path d="M58 17 H64 C60 24 60 30 67 36 C77 45 78 65 65 80 H55 C65 67 67 48 58 37 C54 31 54 24 58 17 Z" fill="${e.c1Sh}" opacity="0.65"/>
    <!-- Ornate golden imperial cloud & dragon scroll bands -->
    <path d="M37 33 H63" stroke="${e.gold}" stroke-width="3.4"/>
    <path d="M27 52 Q38 45 50 52 T73 52" fill="none" stroke="${e.gold}" stroke-width="3.6"/>
    <path d="M28 62 Q39 69 50 62 T72 62" fill="none" stroke="${e.goldHi}" stroke-width="2.8"/>
    <circle cx="50" cy="57" r="4.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.6"/>
    <!-- Vertical glazed porcelain specular highlight -->
    <path d="M36 42 C31 50 31 61 36 72" fill="none" stroke="${e.hi}" stroke-width="3.4" opacity="0.88"/>
    <!-- Main vase contour -->
    <path d="M36 16 H64 C60 24 60 30 67 36 C77 45 78 65 65 80 H35 C22 65 23 45 33 36 C40 30 40 24 36 16 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Flared gilded lip & carved pedestal foot -->
    <ellipse cx="50" cy="16" rx="15" ry="4.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <ellipse cx="50" cy="16" rx="9" ry="2" fill="${e.dark}"/>
    <rect x="33" y="79" width="34" height="8" rx="3" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
  `,a_astrolabe:e=>`
    <!-- Ornate top suspension ring & triangular throne bracket -->
    <circle cx="50" cy="14" r="6" fill="none" stroke="${e.ink}" stroke-width="5.2"/>
    <circle cx="50" cy="14" r="6" fill="none" stroke="${e.gold}" stroke-width="2.2"/>
    <path d="M40 28 L50 18 L60 28 Z" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Heavy graduated outer brass mater ring -->
    <circle cx="50" cy="56" r="31" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <circle cx="50" cy="56" r="24" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Celestial degree tick marks around brass rim -->
    <line x1="50" y1="26" x2="50" y2="30" stroke="${e.ink}" stroke-width="2"/>
    <line x1="50" y1="82" x2="50" y2="86" stroke="${e.ink}" stroke-width="2"/>
    <line x1="20" y1="56" x2="24" y2="56" stroke="${e.ink}" stroke-width="2"/>
    <line x1="76" y1="56" x2="80" y2="56" stroke="${e.ink}" stroke-width="2"/>
    <!-- Intricate off-center golden ecliptic rete ring & star arcs -->
    <circle cx="50" cy="49" r="14" fill="none" stroke="${e.gold}" stroke-width="3.4"/>
    <path d="M30 62 Q50 51 70 62" fill="none" stroke="${e.goldMid}" stroke-width="2.4"/>
    <circle cx="42" cy="43" r="2.2" fill="${e.hi}"/>
    <circle cx="59" cy="46" r="2.2" fill="${e.goldHi}"/>
    <circle cx="54" cy="67" r="2.2" fill="${e.hi}"/>
    <!-- Diagonal rotating brass alidade sight rule -->
    <g transform="rotate(-38 50 56)">
      <path d="M24 56 L32 52 H68 L76 56 L68 60 H32 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    </g>
    <!-- Central golden axis pin -->
    <circle cx="50" cy="56" r="5" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="56" r="2" fill="${e.ruby}"/>
    ${q(81,27,6.5,e)}
  `,a_samurai:e=>`
    <!-- Layered curved shikoro neck-guard plates fanning behind/sides -->
    <path d="M16 64 L10 81 C24 85 76 85 90 81 L84 64 Z" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M18 57 L13 72 C27 76 73 76 87 72 L82 57 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Golden lacing bars across neck plates -->
    <line x1="20" y1="68" x2="80" y2="68" stroke="${e.gold}" stroke-width="2.4"/>
    <line x1="16" y1="77" x2="84" y2="77" stroke="${e.gold}" stroke-width="2.4"/>
    <!-- Crimson lacquered Kabuto helmet dome -->
    <path d="M23 59 C23 35 35 25 50 25 C65 25 77 35 77 59 Z" fill="${e.c1}"/>
    <path d="M58 27 C70 31 77 41 77 59 H66 C66 43 63 32 58 27 Z" fill="${e.c1Sh}" opacity="0.6"/>
    <!-- Radial helmet dome rib lines & glossy lacquer highlight -->
    <path d="M50 25 V58 M37 29 C35 39 34 49 34 58 M63 29 C65 39 66 49 66 58" fill="none" stroke="${e.ink}" stroke-width="1.6" opacity="0.55"/>
    <path d="M31 44 C33 35 39 30 46 29" fill="none" stroke="${e.hi}" stroke-width="2.8" opacity="0.72"/>
    <path d="M23 59 C23 35 35 25 50 25 C65 25 77 35 77 59 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Curved dark face visor brim (mabizashi) with gold edge -->
    <path d="M20 57 Q50 65 80 57 L78 65 Q50 73 22 65 Z" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M24 62 Q50 69 76 62" fill="none" stroke="${e.gold}" stroke-width="2.2"/>
    <!-- Dramatic sweeping golden crescent Kuwagata horns -->
    <path d="M50 47 C36 44 21 31 20 13 C28 24 38 33 50 38 C62 33 72 24 80 13 C79 31 64 44 50 47 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M26 21 C31 29 39 36 48 40" fill="none" stroke="${e.goldHi}" stroke-width="2.2" opacity="0.9"/>
    <!-- Central crimson & gold crest medallion -->
    <circle cx="50" cy="43" r="6.5" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="43" r="2.8" fill="${e.ruby}"/>
  `,a_faberge:e=>`
    <!-- Ornate scrolled golden pedestal stand -->
    <path d="M34 86 C36 78 42 75 50 75 C58 75 64 78 66 86 Z" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="30" y="83" width="40" height="6" rx="3" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Miniature golden imperial crown finial on top -->
    <path d="M42 20 L44 12 L50 15.5 L56 12 L58 20 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="11" r="2.2" fill="${e.ruby}" stroke="${e.ink}" stroke-width="1.3"/>
    <!-- Plump ruby-enamel & gilded Fabergé egg body -->
    <path d="M50 19 C32 19 24 41 26 59 C28 73 38 79 50 79 C62 79 72 73 74 59 C76 41 68 19 50 19 Z" fill="${e.c2}"/>
    <path d="M62 24 C71 33 74 47 73 59 C71 71 62 78 51 79 C60 74 66 64 66 52 C66 39 65 30 62 24 Z" fill="${e.c2Sh}" opacity="0.58"/>
    <!-- Golden filigree guilloché diagonal ribbons -->
    <path d="M29 41 L58 76 M41 23 L72 60 M71 41 L42 76 M59 23 L28 60" fill="none" stroke="${e.gold}" stroke-width="2.8" opacity="0.88"/>
    <!-- Glowing golden equatorial hinged surprise clasp band -->
    <path d="M25.5 52 Q50 60 74.5 52" fill="none" stroke="${e.ink}" stroke-width="8"/>
    <path d="M25.5 52 Q50 60 74.5 52" fill="none" stroke="${e.gold}" stroke-width="4.2"/>
    <!-- Pearl & emerald studs along filigree -->
    <circle cx="37" cy="40" r="2.8" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.4"/>
    <circle cx="63" cy="40" r="2.8" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.4"/>
    <circle cx="38" cy="65" r="2.8" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.4"/>
    <circle cx="62" cy="65" r="2.8" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.4"/>
    <!-- Central jeweled diamond clasp -->
    <polygon points="50,47 57,55 50,63 43,55" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="2"/>
    <polygon points="50,50.5 53.5,55 50,59.5 46.5,55" fill="${e.sky}"/>
    <!-- Glossy enamel highlight -->
    <path d="M35 33 C37 27 42 23 47 22.5" fill="none" stroke="${e.hi}" stroke-width="2.8" opacity="0.86"/>
    <!-- Outer egg contour -->
    <path d="M50 19 C32 19 24 41 26 59 C28 73 38 79 50 79 C62 79 72 73 74 59 C76 41 68 19 50 19 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    ${q(81,24,6.8,e)}
    ${q(20,29,5,e)}
  `},oa={g_powerbank:e=>`
    <!-- 3D thick battery chassis with bottom bevel ledge -->
    <rect x="24" y="17" width="52" height="68" rx="11" fill="${e.c2Sh}"/>
    <rect x="24" y="14" width="52" height="65" rx="11" fill="${e.c2}"/>
    <path d="M26 24 C26 16 32 14 40 14 H62 C70 14 75 18 75 24 V27 H26 Z" fill="${e.c2Hi}" opacity="0.5"/>
    <!-- Rubber top/bottom bumpers -->
    <path d="M24 27 V24 C24 18 29 14 35 14 H65 C71 14 76 18 76 24 V27 Z" fill="${e.dark}"/>
    <rect x="42" y="17" width="16" height="4.5" rx="2" fill="${e.metalSh}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Main outer contour -->
    <rect x="24" y="14" width="52" height="71" rx="11" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Recessed Solar Panel Grid -->
    <rect x="31" y="29" width="38" height="31" rx="5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="33.5" y="31.5" width="33" height="26" rx="3" fill="${e.c1Sh}"/>
    <!-- 2x3 solar photovoltaic cells -->
    <line x1="44.5" y1="31.5" x2="44.5" y2="57.5" stroke="${e.c1Hi}" stroke-width="1.5" opacity="0.7"/>
    <line x1="55.5" y1="31.5" x2="55.5" y2="57.5" stroke="${e.c1Hi}" stroke-width="1.5" opacity="0.7"/>
    <line x1="33.5" y1="44.5" x2="66.5" y2="44.5" stroke="${e.c1Hi}" stroke-width="1.5" opacity="0.7"/>
    <!-- Diagonal glass sheen over solar panel -->
    <polygon points="35,32 46,32 35,48" fill="${e.hi}" opacity="0.34"/>
    <!-- Glowing lightning badge centered -->
    <path d="M52.5 34.5 L42.5 46 H49.5 L47.5 55 L57.5 43.5 H50.5 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="2"/>
    <!-- Charge LED indicator strip -->
    <rect x="34" y="65.5" width="32" height="9" rx="4.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="42" cy="70" r="2.6" fill="${e.emerald}"/>
    <circle cx="50" cy="70" r="2.6" fill="${e.emerald}"/>
    <circle cx="58" cy="70" r="2.6" fill="${e.gold}"/>
  `,g_earbuds:e=>`
    <!-- Sleek open capsule charging case angled cleanly on the left -->
    <g transform="translate(-7, 2) rotate(-8 46 54)">
      <!-- Open hinged pebble lid flipped back -->
      <path d="M20 43 C20 22 30 16 46 16 C62 16 72 22 72 43 Z" fill="${e.c2}"/>
      <path d="M25 42 C25 27 33 22 46 22 C59 22 67 27 67 42 Z" fill="${e.c2Sh}"/>
      <path d="M26 26 C31 20 39 19 49 19" fill="none" stroke="${e.hi}" stroke-width="2.6" opacity="0.65"/>
      <path d="M20 43 C20 22 30 16 46 16 C62 16 72 22 72 43 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Dark recessed charging bay with left earbud tucked inside -->
      <ellipse cx="46" cy="44" rx="24" ry="7" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <ellipse cx="36" cy="39" rx="6.5" ry="5.2" fill="${e.hi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <circle cx="38.5" cy="39" r="1.8" fill="${e.dark}"/>
      <!-- Lower glossy capsule body -->
      <path d="M19 44 H73 V64 C73 77 62 84 46 84 C30 84 19 77 19 64 Z" fill="${e.c1}"/>
      <path d="M62 44 H73 V64 C73 77 62 84 46 84 C55 81 62 73 62 61 Z" fill="${e.c1Sh}" opacity="0.68"/>
      <path d="M25 51 V64 C25 71 29 76 35 79" fill="none" stroke="${e.hi}" stroke-width="3" opacity="0.78"/>
      <path d="M19 44 H73 V64 C73 77 62 84 46 84 C30 84 19 77 19 64 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Front thumb notch & tiny charging LED -->
      <rect x="38" y="45.5" width="16" height="4" rx="2" fill="${e.c2Hi}" stroke="${e.ink}" stroke-width="1.4"/>
      <circle cx="46" cy="60" r="2.8" fill="${e.emerald}" stroke="${e.ink}" stroke-width="1.5"/>
    </g>
    <!-- Hero sleek wireless earbud standing prominently in front-right -->
    <g transform="rotate(14 75 62)">
      <!-- Glossy ergonomic stem -->
      <rect x="72" y="54" width="8.5" height="31" rx="4.2" fill="${e.hi}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <rect x="76.5" y="55" width="4" height="29" rx="2" fill="${e.metal}" opacity="0.72"/>
      <rect x="72" y="54" width="8.5" height="31" rx="4.2" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Metallic bottom charging contact tip -->
      <rect x="73" y="80" width="6.5" height="4.5" rx="2" fill="${e.metalSh}"/>
      <!-- Rounded acoustic bud head + silicone ear tip -->
      <ellipse cx="73" cy="51" rx="11.5" ry="9.5" fill="${e.hi}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <ellipse cx="62" cy="52" rx="5.5" ry="7" fill="${e.c1Hi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <circle cx="75" cy="50" r="3" fill="${e.dark}"/>
      <path d="M68 45 Q73 43 78 45.5" fill="none" stroke="${e.hi}" stroke-width="2.2"/>
    </g>
  `,g_lamp:e=>`
    <!-- Frosted luminous glass bulb dome -->
    <path d="M50 13 C31 13 21 26 23 43 C25 54 33 60 35 67 H65 C67 60 75 54 77 43 C79 26 69 13 50 13 Z" fill="${e.c1}"/>
    <!-- Warm right cel-shadow crescent on bulb -->
    <path d="M62 17 C72 22 76 33 74 44 C72 53 65 59 63 67 H55 C59 58 66 51 67 40 C68 30 66 22 62 17 Z" fill="${e.c1Sh}" opacity="0.45"/>
    <!-- Bright inner neon aura -->
    <circle cx="50" cy="39" r="16" fill="${e.goldHi}" opacity="0.78"/>
    <!-- Luminous coiled neon filament inside -->
    <path d="M43 65 V48 C43 43 39 41 42 36 C45 31 55 31 58 36 C61 41 57 43 57 48 V65" fill="none" stroke="${e.c2}" stroke-width="4.2"/>
    <path d="M43 65 V48 C43 43 39 41 42 36 C45 31 55 31 58 36 C61 41 57 43 57 48 V65" fill="none" stroke="${e.hi}" stroke-width="1.8"/>
    <!-- Specular curved glass highlight top-left -->
    <path d="M31 35 C30 25 37 19 46 18" fill="none" stroke="${e.hi}" stroke-width="3.6" opacity="0.9"/>
    <circle cx="30" cy="43" r="2" fill="${e.hi}" opacity="0.85"/>
    <!-- Bulb outer contour -->
    <path d="M50 13 C31 13 21 26 23 43 C25 54 33 60 35 67 H65 C67 60 75 54 77 43 C79 26 69 13 50 13 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Smart metallic screw/pedestal collar -->
    <rect x="34" y="66" width="32" height="10" rx="3" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="38" y="76" width="24" height="7" rx="3" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M43 83 H57 L54 88 H46 Z" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Smart cyan touch power ring on collar -->
    <line x1="41" y1="71" x2="59" y2="71" stroke="${e.c2Hi}" stroke-width="2.4"/>
  `,g_actioncam:e=>`
    <!-- Top shutter button -->
    <rect x="24" y="19" width="16" height="8" rx="3.5" fill="${e.ruby}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Rugged 3D bevelled square housing -->
    <rect x="14" y="27" width="72" height="56" rx="12" fill="${e.c2Sh}"/>
    <rect x="14" y="24" width="72" height="54" rx="12" fill="${e.c2}"/>
    <!-- Top metallic highlight strip -->
    <path d="M22 27 H78" stroke="${e.c2Hi}" stroke-width="3" opacity="0.55"/>
    <!-- Left cyan grip band -->
    <path d="M26 24 H39 V78 H26 C19 78 14 73 14 66 V36 C14 29 19 24 26 24 Z" fill="${e.darkHi}"/>
    <rect x="14" y="24" width="72" height="59" rx="12" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Mini front status LCD screen + REC indicator -->
    <rect x="20" y="34" width="17" height="18" rx="3.5" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <line x1="23.5" y1="40" x2="33.5" y2="40" stroke="${e.dark}" stroke-width="2"/>
    <line x1="23.5" y1="45.5" x2="30" y2="45.5" stroke="${e.dark}" stroke-width="2"/>
    <circle cx="24" cy="62" r="4" fill="${e.ruby}" stroke="${e.ink}" stroke-width="1.8"/>
    <circle cx="33.5" cy="62" r="2.2" fill="${e.metalSh}"/>
    <!-- Chunky protruding 4K wide-angle lens housing -->
    <circle cx="62" cy="52" r="20.5" fill="${e.metalSh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <circle cx="60.5" cy="50.5" r="18.5" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="60.5" cy="50.5" r="13.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="60.5" cy="50.5" r="8.5" fill="${e.c1Sh}"/>
    <circle cx="60.5" cy="50.5" r="4.5" fill="${e.dark}"/>
    <!-- Crisp glossy lens glints -->
    <path d="M51 44 A11 11 0 0 1 63 39.5" fill="none" stroke="${e.hi}" stroke-width="2.6" opacity="0.9"/>
    <circle cx="66" cy="56" r="2.2" fill="${e.c1Hi}" opacity="0.85"/>
  `,g_minidrone:e=>`
    <!-- Folding carbon diagonal arms -->
    <line x1="22" y1="30" x2="78" y2="70" stroke="${e.ink}" stroke-width="10.5"/>
    <line x1="78" y1="30" x2="22" y2="70" stroke="${e.ink}" stroke-width="10.5"/>
    <line x1="22" y1="30" x2="78" y2="70" stroke="${e.c2}" stroke-width="5"/>
    <line x1="78" y1="30" x2="22" y2="70" stroke="${e.c2}" stroke-width="5"/>
    <!-- 4 spinning translucent elliptical rotor discs -->
    <ellipse cx="21" cy="29" rx="14.5" ry="6.2" fill="${e.c1Hi}" fill-opacity="0.85" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <ellipse cx="79" cy="29" rx="14.5" ry="6.2" fill="${e.c1Hi}" fill-opacity="0.85" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <ellipse cx="21" cy="70" rx="14.5" ry="6.2" fill="${e.c1Hi}" fill-opacity="0.85" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <ellipse cx="79" cy="70" rx="14.5" ry="6.2" fill="${e.c1Hi}" fill-opacity="0.85" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Rotor motion arcs & center hubs -->
    <path d="M12 28 Q21 24 30 28" fill="none" stroke="${e.hi}" stroke-width="1.8"/>
    <path d="M70 28 Q79 24 88 28" fill="none" stroke="${e.hi}" stroke-width="1.8"/>
    <circle cx="21" cy="29" r="3.4" fill="${e.dark}" stroke="${e.ink}" stroke-width="1.6"/>
    <circle cx="79" cy="29" r="3.4" fill="${e.dark}" stroke="${e.ink}" stroke-width="1.6"/>
    <circle cx="21" cy="70" r="3.4" fill="${e.dark}" stroke="${e.ink}" stroke-width="1.6"/>
    <circle cx="79" cy="70" r="3.4" fill="${e.dark}" stroke="${e.ink}" stroke-width="1.6"/>
    <!-- Aerodynamic sculpted fuselage pod -->
    <path d="M35 45 C35 37 42 33 50 33 C58 33 65 37 65 45 L63 60 C62 66 56 69 50 69 C44 69 38 66 37 60 Z" fill="${e.c1}"/>
    <path d="M55 34 C61 36 65 40 65 45 L63 60 C62 65 57 68 52 69 C56 64 58 55 58 45 C58 40 57 36 55 34 Z" fill="${e.c1Sh}" opacity="0.62"/>
    <path d="M40 42 C41 38 45 36 51 36" fill="none" stroke="${e.hi}" stroke-width="2.6" opacity="0.88"/>
    <path d="M35 45 C35 37 42 33 50 33 C58 33 65 37 65 45 L63 60 C62 66 56 69 50 69 C44 69 38 66 37 60 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Front gimbal camera eye & nav LEDs -->
    <circle cx="50" cy="54" r="7.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="54" r="3.8" fill="${e.sky}"/>
    <circle cx="48.5" cy="52.5" r="1.5" fill="${e.hi}"/>
    <circle cx="40.5" cy="46" r="2.2" fill="${e.emerald}"/>
    <circle cx="59.5" cy="46" r="2.2" fill="${e.ruby}"/>
  `,g_smartring:e=>`
    <g transform="rotate(-14 50 52)">
      <!-- Visible dark inner titanium back-wall crescent (leaves center genuinely hollow!) -->
      <path d="M28 48 A22 15 0 0 1 72 48 A24 14 0 0 0 28 48 Z" fill="${e.c2Sh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <!-- Thick 3D lower titanium outer wall -->
      <path d="M16 46 V58 C16 74 31 83 50 83 C69 83 84 74 84 58 V46 C84 62 69 72 50 72 C31 72 16 62 16 46 Z" fill="${e.c2}"/>
      <path d="M68 67 C77 62 84 55 84 46 V58 C84 70 75 78 62 81.5 C68 76 70 72 68 67 Z" fill="${e.c2Sh}" opacity="0.72"/>
      <!-- True hollow top bevelled titanium ring using fill-rule="evenodd" -->
      <path fill-rule="evenodd" d="M50 20 A34 26 0 1 0 50 72 A34 26 0 1 0 50 20 Z M50 31 A22 15 0 1 1 50 61 A22 15 0 1 1 50 31 Z" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Outer ring bottom silhouette -->
      <path d="M16 46 V58 C16 74 31 83 50 83 C69 83 84 74 84 58 V46" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Recessed glowing cyan biometric sensor strip wrapped along front wall -->
      <path d="M27 69 C34 75 42 77 50 77 C58 77 66 75 73 69" fill="none" stroke="${e.dark}" stroke-width="7.2"/>
      <path d="M29 69.5 C36 74.8 43 76.5 50 76.5 C57 76.5 64 74.8 71 69.5" fill="none" stroke="${e.c1}" stroke-width="3.6"/>
      <circle cx="50" cy="76.5" r="2.7" fill="${e.hi}"/>
      <!-- Crisp metallic top-left rim highlight -->
      <path d="M22 39 C26 28 37 23.5 50 23.5" fill="none" stroke="${e.hi}" stroke-width="2.8" opacity="0.88"/>
    </g>
    ${q(79,24,6,e)}
  `,g_holoprojector:e=>`
    <!-- Translucent glowing hologram projection cone beaming upward -->
    <polygon points="34,57 18,16 82,16 66,57" fill="${e.c2}" fill-opacity="0.28"/>
    <polygon points="41,57 30,16 70,16 59,57" fill="${e.c1Hi}" fill-opacity="0.32"/>
    <!-- Floating wireframe holographic cube inside beam -->
    <polygon points="50,15 66,23 66,39 50,47 34,39 34,23" fill="${e.c1}" fill-opacity="0.58" stroke="${e.c1Hi}" stroke-width="2.2"/>
    <path d="M34 23 L50 31 L66 23 M50 31 V47" fill="none" stroke="${e.hi}" stroke-width="1.8"/>
    <circle cx="50" cy="31" r="3" fill="${e.hi}"/>
    <!-- Compact sci-fi handheld projector puck -->
    <path d="M18 66 C18 59 31 54 50 54 C69 54 82 59 82 66 V76 C82 83 69 88 50 88 C31 88 18 83 18 76 Z" fill="${e.dark}"/>
    <path d="M64 56 C75 58 82 62 82 66 V76 C82 81 74 85 62 87 C68 83 71 79 71 74 V64 C71 60 68 58 64 56 Z" fill="${e.c2Sh}" opacity="0.7"/>
    <!-- Upper beveled metallic plate -->
    <ellipse cx="50" cy="65" rx="32" ry="11" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M18 65 V76 C18 83 31 88 50 88 C69 88 82 83 82 76 V65" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Central sapphire emitter lens -->
    <ellipse cx="50" cy="64" rx="15" ry="5.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <ellipse cx="50" cy="63.5" rx="10.5" ry="3.6" fill="${e.c1Hi}"/>
    <!-- Side vent indicator lights -->
    <circle cx="32" cy="79" r="2.6" fill="${e.emerald}"/>
    <circle cx="40" cy="81" r="2.6" fill="${e.c1}"/>
    <line x1="56" y1="81" x2="70" y2="78.5" stroke="${e.metal}" stroke-width="2.4"/>
  `,g_cyberdeck:e=>`
    <!-- Stubby side radio antenna -->
    <line x1="74" y1="22" x2="74" y2="11" stroke="${e.ink}" stroke-width="5"/>
    <line x1="74" y1="22" x2="74" y2="11" stroke="${e.metal}" stroke-width="2"/>
    <circle cx="74" cy="11" r="3" fill="${e.c1}" stroke="${e.ink}" stroke-width="1.8"/>
    <!-- Chunky 3D cyberdeck slab body -->
    <rect x="14" y="21" width="72" height="66" rx="10" fill="${e.c2Sh}"/>
    <rect x="14" y="18" width="72" height="63" rx="10" fill="${e.c2}"/>
    <path d="M22 21 H78" stroke="${e.c2Hi}" stroke-width="2.6" opacity="0.5"/>
    <rect x="14" y="18" width="72" height="69" rx="10" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Glowing green terminal CRT screen -->
    <rect x="21" y="25" width="58" height="27" rx="5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="24" y="28" width="52" height="21" rx="3" fill="${e.c1Sh}"/>
    <!-- Terminal waveform / telemetry bars -->
    <polyline points="27,42 34,35 40,42 48,32 55,41 62,36 72,38" fill="none" stroke="${e.c1Hi}" stroke-width="2.4"/>
    <line x1="27" y1="32" x2="39" y2="32" stroke="${e.c1}" stroke-width="2"/>
    <polygon points="25,28 36,28 25,40" fill="${e.hi}" opacity="0.28"/>
    <!-- Raised tactile mechanical keycap deck -->
    <rect x="21" y="57" width="42" height="19" rx="4" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Row 1 keys -->
    <rect x="24" y="60" width="6.5" height="5.5" rx="1.5" fill="${e.metal}"/>
    <rect x="32.5" y="60" width="6.5" height="5.5" rx="1.5" fill="${e.metal}"/>
    <rect x="41" y="60" width="6.5" height="5.5" rx="1.5" fill="${e.metal}"/>
    <rect x="49.5" y="60" width="10.5" height="5.5" rx="1.5" fill="${e.c1}"/>
    <!-- Row 2 keys (spacebar + arrows) -->
    <rect x="24" y="68" width="9" height="5.5" rx="1.5" fill="${e.gold}"/>
    <rect x="35" y="68" width="17" height="5.5" rx="1.5" fill="${e.metalHi}"/>
    <rect x="54" y="68" width="6" height="5.5" rx="1.5" fill="${e.ruby}"/>
    <!-- Right rotary cyber knob -->
    <circle cx="72" cy="66.5" r="7.5" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="72" cy="66.5" r="4" fill="${e.c1}"/>
    <line x1="72" y1="66.5" x2="75.5" y2="62.5" stroke="${e.ink}" stroke-width="1.8"/>
  `,g_vrvisor:e=>`
    <!-- Curved rear head-strap silhouette -->
    <path d="M16 49 C12 31 28 21 50 21 C72 21 88 31 84 49" fill="none" stroke="${e.ink}" stroke-width="10"/>
    <path d="M16 49 C12 31 28 21 50 21 C72 21 88 31 84 49" fill="none" stroke="${e.dark}" stroke-width="4.5"/>
    <!-- Sculpted outer visor frame -->
    <path d="M12 45 C12 34 28 30 50 30 C72 30 88 34 88 45 L84 68 C82 76 70 79 59 74 C54 71.5 46 71.5 41 74 C30 79 18 76 16 68 Z" fill="${e.c2}"/>
    <path d="M74 33 C83 35 88 39 88 45 L84 68 C82 74 75 77 67 76 C73 72 76 64 77 52 C78 44 76 37 74 33 Z" fill="${e.c2Sh}" opacity="0.65"/>
    <path d="M12 45 C12 34 28 30 50 30 C72 30 88 34 88 45 L84 68 C82 76 70 79 59 74 C54 71.5 46 71.5 41 74 C30 79 18 76 16 68 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Panoramic amber-gold glossy glass shield -->
    <path d="M19 47 C19 40 32 37 50 37 C68 37 81 40 81 47 L78 64 C76 69 68 71 58 66 C53 63.5 47 63.5 42 66 C32 71 24 69 22 64 Z" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M22 48 C22 43 34 40.5 50 40.5 C66 40.5 78 43 78 48 L75.5 62 C74 66 67 67.5 58 63.5 C53 61.2 47 61.2 42 63.5 C33 67.5 26 66 24.5 62 Z" fill="${e.c1}"/>
    <!-- Dramatic horizon neon scanline & glass glare -->
    <path d="M24 53 Q50 48 76 53" fill="none" stroke="${e.hi}" stroke-width="3" opacity="0.92"/>
    <path d="M27 45 C36 42.5 46 42 56 42.5" fill="none" stroke="${e.c1Hi}" stroke-width="2.4"/>
    <polygon points="30,41 44,41 34,65 25,63" fill="${e.hi}" opacity="0.34"/>
    <!-- Temple neural sensor pods -->
    <circle cx="15" cy="54" r="5" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="85" cy="54" r="5" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="15" cy="54" r="2" fill="${e.hi}"/>
    <circle cx="85" cy="54" r="2" fill="${e.hi}"/>
  `,g_quantumwatch:e=>`
    <!-- Segmented titanium link straps (top & bottom) -->
    <rect x="35" y="10" width="30" height="22" rx="5" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="35" y="68" width="30" height="22" rx="5" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <line x1="36" y1="19" x2="64" y2="19" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <line x1="36" y1="81" x2="64" y2="81" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="44" y="11" width="12" height="14" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="44" y="75" width="12" height="14" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Side chronograph crown & pusher buttons -->
    <rect x="74" y="45" width="8" height="10" rx="2.5" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="71" y="34" width="6" height="6" rx="2" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="71" y="60" width="6" height="6" rx="2" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Octagonal chamfered quantum watch bezel -->
    <polygon points="37,24 63,24 76,37 76,63 63,76 37,76 24,63 24,37" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <polygon points="63,24 76,37 76,63 63,76 54,76 67,62 67,38 54,24" fill="${e.c2Sh}" opacity="0.58"/>
    <polygon points="37,24 63,24 76,37 76,63 63,76 37,76 24,63 24,37" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Deep quantum sapphire dial -->
    <circle cx="50" cy="50" r="19" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Glowing orbital chrono rings -->
    <ellipse cx="50" cy="50" rx="14" ry="6.5" fill="none" stroke="${e.c1}" stroke-width="1.8" transform="rotate(-28 50 50)"/>
    <ellipse cx="50" cy="50" rx="14" ry="6.5" fill="none" stroke="${e.c2Hi}" stroke-width="1.6" transform="rotate(32 50 50)" opacity="0.85"/>
    <!-- Luminous watch hands & center jewel -->
    <line x1="50" y1="50" x2="50" y2="37" stroke="${e.hi}" stroke-width="2.8"/>
    <line x1="50" y1="50" x2="60" y2="54" stroke="${e.c1Hi}" stroke-width="2.4"/>
    <circle cx="50" cy="50" r="3.4" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.4"/>
    <!-- Crystal glint -->
    <path d="M37 39 A15 15 0 0 1 51 34" fill="none" stroke="${e.hi}" stroke-width="2.4" opacity="0.8"/>
  `,g_ai_core:e=>`
    <!-- Back half of tilted gyroscope containment rings -->
    <g transform="rotate(-28 50 50)">
      <path d="M12 50 A38 15 0 0 1 88 50" fill="none" stroke="${e.ink}" stroke-width="9"/>
      <path d="M12 50 A38 15 0 0 1 88 50" fill="none" stroke="${e.c2Sh}" stroke-width="4"/>
    </g>
    <g transform="rotate(30 50 50)">
      <path d="M14 50 A36 14 0 0 1 86 50" fill="none" stroke="${e.ink}" stroke-width="8.5"/>
      <path d="M14 50 A36 14 0 0 1 86 50" fill="none" stroke="${e.c1Sh}" stroke-width="3.6"/>
    </g>
    <!-- Central floating Aurora quantum sphere -->
    <circle cx="50" cy="50" r="24" fill="${e.dark}"/>
    <circle cx="50" cy="50" r="20.5" fill="${e.c1Sh}"/>
    <circle cx="47" cy="46" r="15.5" fill="${e.c1}"/>
    <!-- Faceted glowing AI iris core -->
    <polygon points="50,36 62,50 50,64 38,50" fill="${e.c2}" stroke="${e.ink}" stroke-width="2"/>
    <polygon points="50,41 57,50 50,59 43,50" fill="${e.c2Hi}"/>
    <circle cx="50" cy="50" r="4.2" fill="${e.hi}"/>
    <!-- Specular sphere highlight -->
    <path d="M35 39 A17 17 0 0 1 51 31" fill="none" stroke="${e.hi}" stroke-width="3.2" opacity="0.9"/>
    <circle cx="50" cy="50" r="24" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Front half of gyroscope containment rings wrapping IN FRONT of sphere -->
    <g transform="rotate(30 50 50)">
      <path d="M14 50 A36 14 0 0 0 86 50" fill="none" stroke="${e.ink}" stroke-width="8.5"/>
      <path d="M14 50 A36 14 0 0 0 86 50" fill="none" stroke="${e.c1Hi}" stroke-width="3.8"/>
    </g>
    <g transform="rotate(-28 50 50)">
      <path d="M12 50 A38 15 0 0 0 88 50" fill="none" stroke="${e.ink}" stroke-width="9"/>
      <path d="M12 50 A38 15 0 0 0 88 50" fill="none" stroke="${e.c2}" stroke-width="4.2"/>
      <circle cx="50" cy="65" r="3.8" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.8"/>
    </g>
    ${q(82,20,7,e)}
    ${q(19,77,5,e)}
  `},ra={l_shades:e=>`
    <g transform="rotate(-4 50 52)">
      <!-- Sleek receding golden temple arms behind lenses -->
      <path d="M12 45 L24 33 C27 30 31 30 33 33" fill="none" stroke="${e.ink}" stroke-width="5"/>
      <path d="M12 45 L24 33 C27 30 31 30 33 33" fill="none" stroke="${e.goldMid}" stroke-width="2.1"/>
      <path d="M88 45 L76 33 C73 30 69 30 67 33" fill="none" stroke="${e.ink}" stroke-width="5"/>
      <path d="M88 45 L76 33 C73 30 69 30 67 33" fill="none" stroke="${e.goldMid}" stroke-width="2.1"/>
      <!-- Clean aviator double-bridge spanning only the center gap -->
      <line x1="36" y1="40.5" x2="64" y2="40.5" stroke="${e.ink}" stroke-width="4.8"/>
      <line x1="36" y1="40.5" x2="64" y2="40.5" stroke="${e.gold}" stroke-width="2.1"/>
      <path d="M43 48.5 Q50 44.5 57 48.5" fill="none" stroke="${e.ink}" stroke-width="4.5"/>
      <path d="M43 48.5 Q50 44.5 57 48.5" fill="none" stroke="${e.gold}" stroke-width="1.9"/>
      <!-- Left wide teardrop aviator lens (single crisp outer outline + bright gold rim) -->
      <path d="M9 46.5 C9 41.5 18 40 31 40.5 C41.5 41 46 44 45.5 52.5 C44.5 63.5 36.5 69.5 24 69 C14 68.5 8.5 59.5 9 46.5 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <path d="M12.6 47.2 C12.6 43.8 19.5 43.2 30.6 43.6 C39 44 42.4 46.2 42 52.6 C41.2 61 34.8 65.8 24.4 65.4 C16.6 65 12.3 58 12.6 47.2 Z" fill="${e.dark}" stroke="${e.goldSh}" stroke-width="1.1"/>
      <!-- Diagonal sunlit lens sheen (left) -->
      <polygon points="16.5,45.5 25,45.5 17.5,61 14.5,56" fill="${e.skyHi}" opacity="0.62"/>
      <polygon points="28.5,45.5 32.5,45.5 23,64 20.2,63.2" fill="${e.hi}" opacity="0.48"/>
      <!-- Right wide teardrop aviator lens -->
      <path d="M91 46.5 C91 41.5 82 40 69 40.5 C58.5 41 54 44 54.5 52.5 C55.5 63.5 63.5 69.5 76 69 C86 68.5 91.5 59.5 91 46.5 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <path d="M87.4 47.2 C87.4 43.8 80.5 43.2 69.4 43.6 C61 44 57.6 46.2 58 52.6 C58.8 61 65.2 65.8 75.6 65.4 C83.4 65 87.7 58 87.4 47.2 Z" fill="${e.dark}" stroke="${e.goldSh}" stroke-width="1.1"/>
      <!-- Diagonal sunlit lens sheen (right) -->
      <polygon points="62,45.5 70.5,45.5 63,61 60,56" fill="${e.skyHi}" opacity="0.62"/>
      <polygon points="74,45.5 78,45.5 68.5,64 65.7,63.2" fill="${e.hi}" opacity="0.48"/>
      <!-- Subtle temple hinge accents -->
      <circle cx="10.5" cy="46.5" r="2.2" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="1.4"/>
      <circle cx="89.5" cy="46.5" r="2.2" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="1.4"/>
    </g>
    ${q(82,34,4.6,e)}
  `,l_scarf:e=>`
    <!-- Flowing back billowing silk tail (left-lower) -->
    <path d="M40 42 C30 50 26 68 20 82 L38 86 C45 73 49 62 52 50 Z" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M27 80 L35 82" stroke="${e.gold}" stroke-width="2.8"/>
    <!-- Draped couture collar loop wrapping around neck -->
    <path d="M22 36 C20 20 35 14 52 15 C69 16 80 24 78 39 C76 52 58 56 42 53 C28 50 23 44 22 36 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Inner neck collar shadow hollow -->
    <ellipse cx="50" cy="29" rx="16" ry="7.5" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Graceful front billowing silk tail sweeping right -->
    <path d="M49 45 C62 46 72 54 78 76 L58 86 C52 72 48 61 45 52 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Ornate Milanese gold chain border stripes along silk folds -->
    <path d="M54 50 C63 54 68 62 71 74" fill="none" stroke="${e.gold}" stroke-width="3.6"/>
    <path d="M29 41 Q46 47 68 41" fill="none" stroke="${e.gold}" stroke-width="3.2"/>
    <!-- Satin silk sheen curves & front draped knot -->
    <path d="M27 29 C30 22 38 19 48 19" fill="none" stroke="${e.hi}" stroke-width="2.6" opacity="0.82"/>
    <path d="M51 55 C54 63 57 70 60 77" fill="none" stroke="${e.c1Hi}" stroke-width="2.6" opacity="0.85"/>
    <!-- Plush front knot clasp -->
    <rect x="38" y="39" width="18" height="14" rx="6" transform="rotate(-12 47 46)" fill="${e.c1Hi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="47" cy="46" r="2.8" fill="${e.gold}"/>
  `,l_perfume:e=>`
    <!-- Tall diamond-cut faceted crystal stopper -->
    <polygon points="41,11 59,11 64,21 56,31 44,31 36,21" fill="${e.hi}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <polygon points="41,11 59,11 55,21 45,21" fill="${e.skyHi}" opacity="0.65"/>
    <polygon points="55,21 64,21 56,31" fill="${e.metal}" opacity="0.7"/>
    <line x1="36" y1="21" x2="64" y2="21" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Golden perfume bottle collar neck & silk bow detail -->
    <rect x="41" y="30" width="18" height="9" rx="2.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Faceted beveled crystal flacon body -->
    <polygon points="32,39 68,39 78,49 78,78 68,88 32,88 22,78 22,49" fill="${e.c1Hi}"/>
    <!-- Glowing rose-amber perfume liquid inside lower 75% -->
    <polygon points="26,52 74,52 74,77 66,84 34,84 26,77" fill="${e.c1}"/>
    <polygon points="64,52 74,52 74,77 66,84 58,84 64,76" fill="${e.c1Sh}" opacity="0.5"/>
    <!-- Thick crystal glass base & side bevel highlights -->
    <path d="M27 50 V75 L34 82" fill="none" stroke="${e.hi}" stroke-width="3.2" opacity="0.88"/>
    <polygon points="32,39 68,39 78,49 78,78 68,88 32,88 22,78 22,49" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Cream luxury boutique label with gold frame -->
    <rect x="35" y="55" width="30" height="22" rx="3" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="38" y="58" width="24" height="16" rx="1.5" fill="none" stroke="${e.goldMid}" stroke-width="1.6"/>
    <line x1="42" y1="64" x2="58" y2="64" stroke="${e.ink}" stroke-width="2.2"/>
    <line x1="45" y1="69" x2="55" y2="69" stroke="${e.c1Sh}" stroke-width="1.8"/>
    ${q(77,23,5.5,e)}
  `,l_sneakers:e=>`
    <!-- High-top hypebeast sneaker in dynamic profile -->
    <!-- Padded tongue & heel pull-tab -->
    <path d="M40 31 C45 25 54 27 57 35 L48 44 Z" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M18 39 C14 35 16 30 22 33" fill="none" stroke="${e.ink}" stroke-width="5"/>
    <path d="M18 39 C14 35 16 30 22 33" fill="none" stroke="${e.c1}" stroke-width="2.2"/>
    <!-- Main sneaker upper silhouette -->
    <path d="M19 37 L38 30 L56 44 L73 48 C83 50 88 57 88 66 V72 H14 V55 C14 46 16 41 19 37 Z" fill="${e.hi}"/>
    <!-- Fiery coral-red color-blocked collar, heel & toe-box overlays -->
    <path d="M19 37 L38 30 L45 36 L34 49 L14 55 C14 46 16 41 19 37 Z" fill="${e.c1}"/>
    <path d="M64 47 L73 48 C83 50 88 57 88 66 V70 H64 C62 61 62 53 64 47 Z" fill="${e.c1}"/>
    <!-- Dynamic lightning/swoosh side decal stripe -->
    <path d="M31 61 C44 63 57 57 67 51 C57 62 45 67 30 66 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.8"/>
    <!-- Main upper contour -->
    <path d="M19 37 L38 30 L56 44 L73 48 C83 50 88 57 88 66 V72 H14 V55 C14 46 16 41 19 37 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Crisp diagonal shoelaces -->
    <line x1="45" y1="39" x2="52" y2="36" stroke="${e.ink}" stroke-width="2.8"/>
    <line x1="50" y1="44" x2="57" y2="41" stroke="${e.ink}" stroke-width="2.8"/>
    <line x1="56" y1="48" x2="63" y2="45" stroke="${e.ink}" stroke-width="2.8"/>
    <!-- Chunky sculpted midsole + visible air-cushion bubble -->
    <path d="M12 68 H89 C90 73 87 79 81 79 H18 C13 79 11 74 12 68 Z" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="24" y="71.5" width="16" height="4.5" rx="2.2" fill="${e.sky}" stroke="${e.ink}" stroke-width="1.6"/>
    <!-- Bottom red rubber tread line -->
    <path d="M16 79 H83" stroke="${e.c1Sh}" stroke-width="3.6"/>
  `,l_handbag:e=>`
    <!-- Arched structured leather top handle -->
    <path d="M34 39 C34 19 66 19 66 39" fill="none" stroke="${e.ink}" stroke-width="10"/>
    <path d="M34 39 C34 19 66 19 66 39" fill="none" stroke="${e.c1}" stroke-width="4.4"/>
    <!-- Gold D-ring handle hardware -->
    <circle cx="34" cy="39" r="4.2" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="66" cy="39" r="4.2" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Structured trapezoidal crimson designer leather body -->
    <path d="M20 39 H80 L85 77 C85 82 81 85 76 85 H24 C19 85 15 82 15 77 Z" fill="${e.c1}"/>
    <path d="M72 39 H80 L85 77 C85 82 81 85 76 85 H67 C71 78 73 60 72 39 Z" fill="${e.c1Sh}" opacity="0.6"/>
    <!-- Subtle luxury diamond-quilt stitching on lower leather -->
    <path d="M22 68 L36 83 M38 62 L58 83 M62 62 L78 80 M78 68 L64 83 M62 62 L42 83 M38 62 L22 80" fill="none" stroke="${e.c1Sh}" stroke-width="1.6" opacity="0.65"/>
    <!-- Outer body contour -->
    <path d="M20 39 H80 L85 77 C85 82 81 85 76 85 H24 C19 85 15 82 15 77 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Sculpted front envelope flap -->
    <path d="M20 39 H80 L76 54 L50 64 L24 54 Z" fill="${e.c1Hi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M26 43 H74" stroke="${e.hi}" stroke-width="2" opacity="0.52"/>
    <!-- Gleaming golden boutique turn-lock clasp -->
    <rect x="43" y="55" width="14" height="12" rx="3.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="46.5" y="59.5" width="7" height="3" rx="1.5" fill="${e.ink}"/>
  `,l_cufflinks:e=>`
    <!-- Back-right cufflink slightly elevated -->
    <g transform="translate(13, -10) rotate(12 50 50)">
      <!-- Visible platinum toggle backing stem -->
      <path d="M62 56 L72 64" stroke="${e.ink}" stroke-width="6.5"/>
      <path d="M62 56 L72 64" stroke="${e.metal}" stroke-width="2.8"/>
      <line x1="66" y1="70" x2="77" y2="59" stroke="${e.ink}" stroke-width="6.5"/>
      <line x1="66" y1="70" x2="77" y2="59" stroke="${e.metal}" stroke-width="2.8"/>
      <!-- Octagonal platinum bezel -->
      <polygon points="41,30 59,30 68,39 68,57 59,66 41,66 32,57 32,39" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Faceted royal-sapphire jewel -->
      <polygon points="43,35 57,35 63,41 63,55 57,61 43,61 37,55 37,41" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <polygon points="45,40 55,40 58,43 58,53 55,56 45,56 42,53 42,43" fill="${e.c1Hi}"/>
      <polygon points="37,41 43,35 45,40 42,43" fill="${e.hi}" opacity="0.85"/>
    </g>
    <!-- Front-left hero cufflink -->
    <g transform="translate(-13, 12) rotate(-10 50 50)">
      <path d="M38 56 L28 65" stroke="${e.ink}" stroke-width="6.5"/>
      <path d="M38 56 L28 65" stroke="${e.metal}" stroke-width="2.8"/>
      <line x1="23" y1="60" x2="34" y2="71" stroke="${e.ink}" stroke-width="6.5"/>
      <line x1="23" y1="60" x2="34" y2="71" stroke="${e.metal}" stroke-width="2.8"/>
      <polygon points="40,28 60,28 70,38 70,58 60,68 40,68 30,58 30,38" fill="${e.metalHi}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <polygon points="60,28 70,38 70,58 60,68 53,68 63,58 63,38 53,28" fill="${e.metalSh}" opacity="0.6"/>
      <polygon points="40,28 60,28 70,38 70,58 60,68 40,68 30,58 30,38" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <polygon points="43,34 57,34 64,41 64,55 57,62 43,62 36,55 36,41" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <polygon points="46,40 54,40 58,44 58,52 54,56 46,56 42,52 42,44" fill="${e.c1Hi}"/>
      <polygon points="36,41 43,34 46,40 42,44" fill="${e.hi}" opacity="0.9"/>
      <polygon points="57,62 64,55 58,52 54,56" fill="${e.c1Sh}" opacity="0.72"/>
    </g>
    ${q(77,19,6,e)}
  `,l_tourbillon:e=>`
    <!-- Stitched luxury plum-leather dress straps -->
    <rect x="37" y="10" width="26" height="24" rx="4" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="37" y="66" width="26" height="24" rx="4" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Delicate stitched seams & golden strap buckle -->
    <line x1="42" y1="14" x2="42" y2="25" stroke="${e.c1Hi}" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <line x1="58" y1="14" x2="58" y2="25" stroke="${e.c1Hi}" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <line x1="42" y1="75" x2="42" y2="86" stroke="${e.c1Hi}" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <line x1="58" y1="75" x2="58" y2="86" stroke="${e.c1Hi}" stroke-width="1.6" stroke-dasharray="3 2.5"/>
    <!-- Fluted gold winding crown -->
    <rect x="73" y="45.5" width="8" height="9" rx="2.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Gleaming rose-gold circular case -->
    <circle cx="50" cy="50" r="25.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M66 30 A25.5 25.5 0 0 1 50 75.5 C60 71 67 61 68 49 C69 41 68 35 66 30 Z" fill="${e.goldSh}" opacity="0.45"/>
    <circle cx="50" cy="50" r="25.5" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Rich skeletonized plum/dark haute-horlogerie dial -->
    <circle cx="50" cy="50" r="19.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Open-heart golden tourbillon balance wheel at 6 o'clock! -->
    <circle cx="50" cy="58.5" r="7.2" fill="${e.c1Sh}" stroke="${e.gold}" stroke-width="2.2"/>
    <line x1="44" y1="58.5" x2="56" y2="58.5" stroke="${e.gold}" stroke-width="1.6"/>
    <line x1="50" y1="52.5" x2="50" y2="64.5" stroke="${e.gold}" stroke-width="1.6"/>
    <circle cx="50" cy="58.5" r="2.2" fill="${e.ruby}"/>
    <!-- Gold baton hour markers & sleek hands -->
    <line x1="50" y1="33" x2="50" y2="37" stroke="${e.gold}" stroke-width="2.4"/>
    <line x1="33" y1="50" x2="37" y2="50" stroke="${e.gold}" stroke-width="2.2"/>
    <line x1="63" y1="50" x2="67" y2="50" stroke="${e.gold}" stroke-width="2.2"/>
    <line x1="50" y1="48" x2="42" y2="41" stroke="${e.hi}" stroke-width="2.5"/>
    <line x1="50" y1="48" x2="60" y2="40" stroke="${e.goldHi}" stroke-width="2.2"/>
    <circle cx="50" cy="48" r="2.6" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.3"/>
    <!-- Sapphire crystal arc reflection -->
    <path d="M36 40 A16 16 0 0 1 51 34" fill="none" stroke="${e.hi}" stroke-width="2.2" opacity="0.78"/>
  `,l_fountainpen:e=>`
    <g transform="rotate(-40 50 50)">
      <!-- Glossy obsidian lacquer pen barrel -->
      <path d="M12 43 C12 40 16 39 22 39 H60 L66 43 V57 L60 61 H22 C16 61 12 60 12 57 Z" fill="${e.dark}"/>
      <path d="M13 53 H66 V57 L60 61 H22 C16 61 12 60 12 57 Z" fill="${e.darkHi}" opacity="0.45"/>
      <!-- Curved glossy lacquer specular highlight -->
      <line x1="20" y1="43.5" x2="55" y2="43.5" stroke="${e.hi}" stroke-width="2.6" opacity="0.65"/>
      <!-- Ornate twin golden cap rings & end finial -->
      <rect x="44" y="39" width="7" height="22" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <rect x="56" y="40.5" width="4.5" height="19" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <rect x="12" y="42" width="5" height="16" rx="2" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <!-- Barrel outline -->
      <path d="M12 43 C12 40 16 39 22 39 H60 L66 43 V57 L60 61 H22 C16 61 12 60 12 57 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Golden pocket clip running along top of barrel -->
      <path d="M18 39 V34 H44 C46 34 47 36 45 38" fill="none" stroke="${e.ink}" stroke-width="5.6"/>
      <path d="M18 39 V34 H44 C46 34 47 36 45 38" fill="none" stroke="${e.gold}" stroke-width="2.4"/>
      <!-- Gleaming sculpted golden fountain pen nib! -->
      <path d="M65 43 L76 41 L91 50 L76 59 L65 57 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <path d="M66 52 L91 50 L76 59 L66 57 Z" fill="${e.goldSh}" opacity="0.52"/>
      <path d="M65 43 L76 41 L91 50 L76 59 L65 57 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Heart breather hole & slit line on nib -->
      <line x1="76" y1="50" x2="89" y2="50" stroke="${e.ink}" stroke-width="1.8"/>
      <circle cx="75.5" cy="50" r="2.4" fill="${e.ink}"/>
      <line x1="69" y1="45" x2="78" y2="44.5" stroke="${e.hi}" stroke-width="2" opacity="0.9"/>
    </g>
  `,l_emerald:e=>`
    <!-- Sweeping U-shaped golden diamond-studded gala collar chain -->
    <path d="M17 20 C17 55 34 65 50 65 C66 65 83 55 83 20" fill="none" stroke="${e.ink}" stroke-width="9.5"/>
    <path d="M17 20 C17 55 34 65 50 65 C66 65 83 55 83 20" fill="none" stroke="${e.gold}" stroke-width="4.4"/>
    <!-- Diamond collar accents along chain -->
    <circle cx="21" cy="36" r="3.2" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.6"/>
    <circle cx="79" cy="36" r="3.2" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.6"/>
    <!-- Side cascading emerald gems (outer pair) -->
    <polygon points="28,46 34,53 28,62 22,53" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <polygon points="72,46 78,53 72,62 66,53" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Side cascading emerald gems (inner pair) -->
    <polygon points="37,54 43,62 37,71 31,62" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <polygon points="63,54 69,62 63,71 57,62" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Hero central imperial emerald-cut pendant in gold setting -->
    <polygon points="42,57 58,57 64,66 64,79 58,87 42,87 36,79 36,66" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <polygon points="44,61 56,61 60,67 60,77 56,83 44,83 40,77 40,67" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <polygon points="46,65 54,65 56,68 56,76 54,79 46,79 44,76 44,68" fill="${e.c1Hi}"/>
    <polygon points="40,67 44,61 46,65 44,68" fill="${e.hi}" opacity="0.9"/>
    <polygon points="56,83 60,77 56,76 54,79" fill="${e.c1Sh}" opacity="0.7"/>
    <!-- Small central diamond bail above emerald -->
    <circle cx="50" cy="57" r="3.8" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.8"/>
    ${q(74,72,6,e)}
  `,l_goldbar:e=>`
    <!-- True 3/4 isometric 3D solid gold bank bullion bar -->
    <!-- Sunlit beveled top face -->
    <polygon points="31,26 67,18 82,36 42,48" fill="${e.goldHi}"/>
    <!-- Front angled trapezoidal face -->
    <polygon points="14,62 31,26 42,48 31,79" fill="${e.gold}"/>
    <!-- Long broad front-right beveled face -->
    <polygon points="42,48 82,36 90,63 31,79" fill="${e.goldMid}"/>
    <!-- Shaded bottom-right bevel crease -->
    <polygon points="82,36 90,63 72,68 68,40" fill="${e.goldSh}" opacity="0.58"/>
    <!-- Recessed stamped top vault cartouche -->
    <polygon points="39,29 63,24 72,35 46,42" fill="${e.gold}" stroke="${e.goldSh}" stroke-width="1.8"/>
    <!-- Clean engraved vault stamp emblem (diamond + mint bars, zero raw sans-serif!) -->
    <polygon points="56,28 60,32 56,36 52,32" fill="${e.goldSh}"/>
    <line x1="46" y1="36" x2="51" y2="34.5" stroke="${e.goldSh}" stroke-width="2.2"/>
    <line x1="61" y1="31.5" x2="66" y2="30" stroke="${e.goldSh}" stroke-width="2.2"/>
    <!-- Gleaming diagonal metallic shine stripe across front -->
    <polygon points="48,46 58,43 50,74 40,76.5" fill="${e.hi}" opacity="0.52"/>
    <!-- Crisp Pop-Craft 3D outer & inner ridge outlines -->
    <polygon points="31,26 67,18 82,36 90,63 31,79 14,62" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M31 26 L42 48 L82 36 M42 48 L31 79" fill="none" stroke="${e.ink}" stroke-width="${e.swM}"/>
    ${q(74,17,7,e)}
    ${q(20,41,5,e)}
  `,l_crown:e=>`
    <g transform="translate(-1.5 8.5)">
    <!-- Graceful curved golden tiara filigree arches with true hollow evenodd cutouts -->
    <path fill-rule="evenodd" d="M16 68 C16 44 27 32 38 44 C41 25 46 18 50 18 C54 18 59 25 62 44 C73 32 84 44 84 68 Z M24 61 C24 48 31 44 37 54 Z M76 61 C76 48 69 44 63 54 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Sculpted curved golden diadem band base -->
    <path d="M14 66 Q50 57 86 66 L83 78 Q50 70 17 78 Z" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M18 69 Q50 61 82 69" fill="none" stroke="${e.goldHi}" stroke-width="2.4" opacity="0.88"/>
    <!-- Crowning central Aurora faceted star-diamond -->
    <polygon points="50,18 59,34 50,51 41,34" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <polygon points="50,24 55,34 50,45 45,34" fill="${e.c2Hi}"/>
    <polygon points="41,34 50,18 50,34" fill="${e.hi}" opacity="0.65"/>
    <!-- Cascading side aurora-sky & pearl jewels -->
    <polygon points="31,37 36,46 31,55 26,46" fill="${e.sky}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <polygon points="69,37 74,46 69,55 64,46" fill="${e.sky}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="50" cy="68" r="4.5" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.8"/>
    <circle cx="33" cy="69.5" r="3.4" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.6"/>
    <circle cx="67" cy="69.5" r="3.4" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.6"/>
    <!-- Pearl tips on outer arches -->
    <circle cx="24" cy="36" r="3.4" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.6"/>
    <circle cx="76" cy="36" r="3.4" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.6"/>
    ${q(50,11,6.5,e)}
    ${q(84,30,5,e)}
    </g>
  `},aa={r_cassette:e=>`
    <g transform="rotate(-5 50 50)">
      <!-- 3D bottom thickness lip -->
      <rect x="11" y="27" width="78" height="51" rx="8" fill="${e.c2Sh}"/>
      <!-- Main charcoal-chrome cassette shell -->
      <rect x="11" y="23" width="78" height="49" rx="8" fill="${e.c2}"/>
      <path d="M17 26 H83" stroke="${e.c2Hi}" stroke-width="2.6" opacity="0.5"/>
      <rect x="11" y="23" width="78" height="55" rx="8" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Retro coral & cream striped paper label -->
      <rect x="17" y="28.5" width="66" height="31" rx="4" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <path d="M17 32.5 C17 30 19 28.5 21 28.5 H79 C81 28.5 83 30 83 32.5 V38 H17 Z" fill="${e.c1}"/>
      <rect x="17" y="38" width="66" height="4.5" fill="${e.gold}"/>
      <rect x="17" y="28.5" width="66" height="31" rx="4" fill="none" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <!-- Translucent tape reel window -->
      <rect x="26" y="40.5" width="48" height="15" rx="7.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <!-- Visible magnetic tape spool coils -->
      <circle cx="37" cy="48" r="6.2" fill="${e.c1Hi}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <circle cx="37" cy="48" r="2.6" fill="${e.dark}"/>
      <circle cx="63" cy="48" r="6.2" fill="${e.c1Hi}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <circle cx="63" cy="48" r="2.6" fill="${e.dark}"/>
      <!-- Center tape bar -->
      <rect x="44.5" y="45" width="11" height="6" rx="1.5" fill="${e.woodSh}" stroke="${e.ink}" stroke-width="1.3"/>
      <!-- Bottom trapezoidal tape-head bridge -->
      <polygon points="24,78 29,64 71,64 76,78" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <circle cx="36" cy="71.5" r="2.5" fill="${e.metal}"/>
      <circle cx="64" cy="71.5" r="2.5" fill="${e.metal}"/>
      <rect x="46" y="69" width="8" height="4.5" rx="1.5" fill="${e.metalSh}"/>
      <!-- Corner screws -->
      <circle cx="16.5" cy="71" r="1.7" fill="${e.metalSh}"/>
      <circle cx="83.5" cy="71" r="1.7" fill="${e.metalSh}"/>
    </g>
  `,r_tamapets:e=>`
    <!-- Metallic keychain ring & link at top -->
    <circle cx="50" cy="14.5" r="6.5" fill="none" stroke="${e.ink}" stroke-width="5.5"/>
    <circle cx="50" cy="14.5" r="6.5" fill="none" stroke="${e.metal}" stroke-width="2.4"/>
    <rect x="46.5" y="19" width="7" height="6" rx="2" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Plump glossy Tamagotchi egg shell -->
    <path d="M50 22 C31 22 20 44 21 63 C22 79 34 89 50 89 C66 89 78 79 79 63 C80 44 69 22 50 22 Z" fill="${e.c1}"/>
    <path d="M62 27 C73 35 78 49 77 63 C76 78 65 88 51 89 C61 84 68 74 69 60 C70 46 67 34 62 27 Z" fill="${e.c1Sh}" opacity="0.52"/>
    <path d="M31 39 C33 31 39 27 46 26" fill="none" stroke="${e.hi}" stroke-width="3.2" opacity="0.88"/>
    <path d="M50 22 C31 22 20 44 21 63 C22 79 34 89 50 89 C66 89 78 79 79 63 C80 44 69 22 50 22 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Cracked yellow decorative bezel around LCD -->
    <polygon points="31,37 38,32 45,36 53,31 61,36 69,37 71,65 29,65" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Retro olive-green pixel LCD screen -->
    <rect x="34" y="39" width="32" height="23" rx="3.5" fill="${e.xray?e.dark:"#B9D6A5"}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Cute blocky pixel pet inside LCD! -->
    <rect x="44" y="45" width="12" height="10" rx="2" fill="${e.dark}"/>
    <rect x="42" y="43" width="3.5" height="3.5" fill="${e.dark}"/>
    <rect x="54.5" y="43" width="3.5" height="3.5" fill="${e.dark}"/>
    <rect x="46.5" y="48" width="2.2" height="2.2" fill="${e.xray?e.hi:"#B9D6A5"}"/>
    <rect x="51.5" y="48" width="2.2" height="2.2" fill="${e.xray?e.hi:"#B9D6A5"}"/>
    <rect x="45" y="55" width="3" height="2.5" fill="${e.dark}"/>
    <rect x="52" y="55" width="3" height="2.5" fill="${e.dark}"/>
    <!-- 3 iconic Tamagotchi round buttons -->
    <circle cx="37" cy="74" r="4.2" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="77.5" r="4.2" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="63" cy="74" r="4.2" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
  `,r_floppy:e=>`
    <!-- Second vibrant floppy peeking behind at an angle -->
    <g transform="translate(8, -4) rotate(8 50 50)">
      <path d="M22 20 H69 L78 29 V78 H22 Z" fill="${e.ruby}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <rect x="35" y="20" width="26" height="20" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    </g>
    <!-- Hero front 3.5" floppy disk -->
    <g transform="translate(-4, 4) rotate(-5 50 50)">
      <path d="M20 20 H69 L78 29 V80 H20 Z" fill="${e.c1}"/>
      <path d="M68 20 L78 29 V80 H69 V29 Z" fill="${e.c1Sh}" opacity="0.58"/>
      <path d="M20 20 H69 L78 29 V80 H20 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Sliding metallic shutter + cutout slot -->
      <rect x="32" y="20" width="30" height="22" rx="2" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <rect x="51" y="24" width="6.5" height="14" rx="1.5" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <line x1="36" y1="24" x2="36" y2="38" stroke="${e.hi}" stroke-width="2.4" opacity="0.85"/>
      <!-- Cream paper label with retro header bar & lines -->
      <rect x="27" y="48" width="44" height="32" rx="3" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <rect x="27" y="48" width="44" height="8" rx="2" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <line x1="33" y1="63" x2="65" y2="63" stroke="${e.ink}" stroke-width="2" opacity="0.55"/>
      <line x1="33" y1="70" x2="57" y2="70" stroke="${e.ink}" stroke-width="2" opacity="0.55"/>
      <!-- Write-protect notch -->
      <rect x="72" y="71" width="3.5" height="4.5" rx="1" fill="${e.dark}"/>
    </g>
  `,r_walkplayer:e=>`
    <!-- Top tactile Play/Stop/FF buttons -->
    <rect x="29" y="12" width="11" height="8" rx="2" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="42" y="14" width="9" height="6" rx="1.5" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="53" y="14" width="9" height="6" rx="1.5" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Headphone jack plug nub -->
    <rect x="68" y="13" width="5" height="7" rx="1.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Main 3D rectangular Walkman chassis -->
    <rect x="21" y="22" width="58" height="67" rx="9" fill="${e.c2Sh}"/>
    <rect x="21" y="19" width="58" height="65" rx="9" fill="${e.c1}"/>
    <!-- Right slate metallic control strip -->
    <path d="M58 19 H70 C75 19 79 23 79 28 V75 C79 80 75 84 70 84 H58 Z" fill="${e.c2}"/>
    <path d="M25 23 V78" stroke="${e.c1Hi}" stroke-width="2.6" opacity="0.68"/>
    <rect x="21" y="19" width="58" height="70" rx="9" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <line x1="58" y1="19" x2="58" y2="88" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Vertical transparent cassette tape door window -->
    <rect x="28" y="27" width="23" height="42" rx="4" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Twin tape spools visible inside door -->
    <circle cx="39.5" cy="39" r="6" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="39.5" cy="39" r="2.2" fill="${e.dark}"/>
    <circle cx="39.5" cy="57" r="6" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="39.5" cy="57" r="2.2" fill="${e.dark}"/>
    <polygon points="29,28 39,28 29,43" fill="${e.hi}" opacity="0.32"/>
    <!-- Wave graphic emblem under window -->
    <path d="M28 76 Q34 71 40 76 T52 76" fill="none" stroke="${e.cream}" stroke-width="2.5"/>
    <!-- Side controls & volume dial on slate strip -->
    <circle cx="68.5" cy="36" r="4.5" fill="${e.ruby}" stroke="${e.ink}" stroke-width="1.8"/>
    <rect x="65" y="48" width="7" height="16" rx="3" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <line x1="65.5" y1="55" x2="71.5" y2="55" stroke="${e.ink}" stroke-width="2"/>
    <circle cx="68.5" cy="74" r="3" fill="${e.gold}"/>
  `,r_polaroid:e=>`
    <!-- Ejecting Polaroid photo frame sticking out from bottom slot -->
    <rect x="29" y="67" width="42" height="23" rx="2.5" fill="${e.hi}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="34" y="69" width="32" height="14" rx="1.5" fill="${e.sky}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="43" cy="74.5" r="2.8" fill="${e.gold}"/>
    <path d="M35 82 L47 75 L55 80 L61 76 L65 82 Z" fill="${e.emeraldSh}"/>
    <!-- Sculpted Polaroid camera body -->
    <path d="M16 32 C16 23 22 18 30 18 H70 C78 18 84 23 84 32 L86 64 C86 69 82 72 76 72 H24 C18 72 14 69 14 64 Z" fill="${e.cream}"/>
    <!-- Bottom charcoal chin shelf -->
    <path d="M14 57 H86 V64 C86 69 82 72 76 72 H24 C18 72 14 69 14 64 Z" fill="${e.dark}"/>
    <!-- Subtle right bevel shading -->
    <path d="M74 19 C80 21 84 25 84 32 L86 57 H76 V25 Z" fill="${e.creamSh}" opacity="0.72"/>
    <!-- Iconic retro rainbow stripe down center -->
    <rect x="44" y="47" width="4" height="24" fill="${e.ruby}"/>
    <rect x="48" y="47" width="4" height="24" fill="${e.gold}"/>
    <rect x="52" y="47" width="4" height="24" fill="${e.sky}"/>
    <!-- Outer body contour -->
    <path d="M16 32 C16 23 22 18 30 18 H70 C78 18 84 23 84 32 L86 64 C86 69 82 72 76 72 H24 C18 72 14 69 14 64 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Eject slot slit -->
    <line x1="26" y1="67" x2="74" y2="67" stroke="${e.metalSh}" stroke-width="2.5"/>
    <!-- Flash bar & viewfinder on top corners -->
    <rect x="22" y="24" width="16" height="10" rx="3" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="64" y="24" width="12" height="10" rx="3" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="70" cy="29" r="2.2" fill="${e.skyHi}"/>
    <!-- Bold circular central lens -->
    <circle cx="50" cy="40" r="14.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <circle cx="50" cy="40" r="9.5" fill="${e.darkHi}" stroke="${e.metalSh}" stroke-width="1.6"/>
    <circle cx="50" cy="40" r="5" fill="${e.skySh}"/>
    <path d="M43 35 A8 8 0 0 1 53 32" fill="none" stroke="${e.hi}" stroke-width="2.2" opacity="0.9"/>
    <!-- Red shutter button -->
    <circle cx="26" cy="46" r="4.5" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
  `,r_vinyl:e=>`
    <!-- Gleaming golden vinyl record disc peeking out to the right -->
    <circle cx="59" cy="50" r="30" fill="${e.goldMid}"/>
    <!-- Diagonal golden specular wedges across grooves -->
    <path d="M59 50 L36 30 A30 30 0 0 1 54 20.5 Z" fill="${e.goldHi}" opacity="0.85"/>
    <path d="M59 50 L82 70 A30 30 0 0 1 64 79.5 Z" fill="${e.goldHi}" opacity="0.72"/>
    <path d="M59 50 L87 39 A30 30 0 0 1 87 61 Z" fill="${e.goldSh}" opacity="0.35"/>
    <!-- Concentric vinyl grooves -->
    <circle cx="59" cy="50" r="24" fill="none" stroke="${e.ink}" stroke-width="1.4" opacity="0.38"/>
    <circle cx="59" cy="50" r="18.5" fill="none" stroke="${e.ink}" stroke-width="1.4" opacity="0.38"/>
    <circle cx="59" cy="50" r="30" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Center crimson-gold record label + spindle hole -->
    <circle cx="59" cy="50" r="11" fill="${e.ruby}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="59" cy="50" r="3.4" fill="${e.dark}" stroke="${e.ink}" stroke-width="1.4"/>
    <!-- Retro indigo album jacket sleeve on the left -->
    <rect x="12" y="18" width="46" height="64" rx="4.5" fill="${e.c1}"/>
    <!-- Stylish diagonal retro album cover artwork stripes -->
    <polygon points="12,52 58,28 58,40 12,64" fill="${e.ruby}"/>
    <polygon points="12,64 58,40 58,48 12,72" fill="${e.gold}"/>
    <circle cx="31" cy="36" r="8" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="1.8"/>
    <!-- Subtle sleeve spine highlight -->
    <line x1="16" y1="21" x2="16" y2="79" stroke="${e.hi}" stroke-width="2.2" opacity="0.45"/>
    <rect x="12" y="18" width="46" height="64" rx="4.5" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
  `,r_handheld:e=>`
    <!-- Iconic chunky handheld silhouette with curved bottom-right corner -->
    <path d="M24 14 H76 C79 14 81 16 81 19 V72 C81 82 73 88 62 88 H24 C21 88 19 86 19 83 V19 C19 16 21 14 24 14 Z" fill="${e.c2}"/>
    <path d="M72 14 H76 C79 14 81 16 81 19 V72 C81 82 73 88 62 88 H58 C67 86 72 80 72 71 Z" fill="${e.c2Sh}" opacity="0.6"/>
    <path d="M23 19 V80" stroke="${e.hi}" stroke-width="2.6" opacity="0.72"/>
    <path d="M24 14 H76 C79 14 81 16 81 19 V72 C81 82 73 88 62 88 H24 C21 88 19 86 19 83 V19 C19 16 21 14 24 14 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Dark screen bezel frame with battery LED -->
    <rect x="25" y="21" width="50" height="33" rx="5" fill="${e.darkHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="29.5" cy="34" r="2.2" fill="${e.ruby}"/>
    <!-- Dot-matrix retro green LCD screen -->
    <rect x="34" y="25.5" width="36" height="24" rx="2.5" fill="${e.xray?e.c1:"#9BBC0F"}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Tiny pixel game blocks inside screen -->
    <rect x="40" y="42" width="6" height="4" fill="${e.dark}"/>
    <rect x="48" y="37" width="6" height="9" fill="${e.dark}"/>
    <rect x="57" y="33" width="6" height="5" fill="${e.dark}"/>
    <circle cx="43" cy="33" r="2.4" fill="${e.dark}"/>
    <!-- Chunky dark D-pad on left -->
    <path d="M31 61 H37 V65 H41 V71 H37 V75 H31 V71 H27 V65 H31 Z" fill="${e.dark}" stroke="${e.ink}" stroke-width="1.8"/>
    <!-- Twin diagonal purple/crimson A & B buttons -->
    <circle cx="67.5" cy="63" r="4.8" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="57" cy="70" r="4.8" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Slanted Start/Select pills -->
    <line x1="42" y1="81" x2="48" y2="79" stroke="${e.darkHi}" stroke-width="3.2"/>
    <line x1="51" y1="81" x2="57" y2="79" stroke="${e.darkHi}" stroke-width="3.2"/>
  `,r_boombox:e=>`
    <!-- Extended angled chrome telescopic antenna -->
    <line x1="76" y1="34" x2="88" y2="12" stroke="${e.ink}" stroke-width="5"/>
    <line x1="76" y1="34" x2="88" y2="12" stroke="${e.metal}" stroke-width="2"/>
    <circle cx="88" cy="12" r="2.8" fill="${e.metalHi}" stroke="${e.ink}" stroke-width="1.6"/>
    <!-- Heavy chrome carry handle -->
    <path d="M26 35 V23 C26 20 28 18 31 18 H69 C72 18 74 20 74 23 V35" fill="none" stroke="${e.ink}" stroke-width="10"/>
    <path d="M26 35 V23 C26 20 28 18 31 18 H69 C72 18 74 20 74 23 V35" fill="none" stroke="${e.metal}" stroke-width="4.4"/>
    <!-- Main bold red & chrome rectangular boombox body -->
    <rect x="10" y="34" width="80" height="47" rx="8" fill="${e.c1}"/>
    <!-- Upper brushed chrome control strip -->
    <path d="M10 42 C10 37 13 34 18 34 H82 C87 34 90 37 90 42 V46 H10 Z" fill="${e.metal}"/>
    <path d="M10 74 H90 V75 C90 79 87 81 82 81 H18 C13 81 10 79 10 75 Z" fill="${e.c1Sh}"/>
    <rect x="10" y="34" width="80" height="47" rx="8" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <line x1="10" y1="46" x2="90" y2="46" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Equalizer LED bar on top strip -->
    <rect x="38" y="38" width="24" height="4.8" rx="2" fill="${e.dark}"/>
    <rect x="40" y="39.2" width="6" height="2.4" fill="${e.emerald}"/>
    <rect x="47.5" y="39.2" width="5" height="2.4" fill="${e.gold}"/>
    <rect x="54" y="39.2" width="4" height="2.4" fill="${e.ruby}"/>
    <!-- Left & Right big concentric woofer speakers -->
    <circle cx="26" cy="63" r="12.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="26" cy="63" r="8.5" fill="${e.darkHi}" stroke="${e.metal}" stroke-width="1.8"/>
    <circle cx="26" cy="63" r="3.6" fill="${e.metal}"/>
    <circle cx="74" cy="63" r="12.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="74" cy="63" r="8.5" fill="${e.darkHi}" stroke="${e.metal}" stroke-width="1.8"/>
    <circle cx="74" cy="63" r="3.6" fill="${e.metal}"/>
    <!-- Central cassette tape deck door -->
    <rect x="42.5" y="53" width="15" height="20" rx="2.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="45.5" y="56" width="9" height="8" rx="1.5" fill="${e.skyHi}" opacity="0.82"/>
    <line x1="45" y1="69" x2="55" y2="69" stroke="${e.metal}" stroke-width="2"/>
  `,r_synth:e=>`
    <g transform="rotate(-7 50 52)">
      <!-- 3D bottom body shell -->
      <rect x="10" y="32" width="80" height="46" rx="7" fill="${e.dark}"/>
      <!-- Main synthwave body with warm wooden end-cheeks -->
      <rect x="10" y="26" width="80" height="46" rx="7" fill="${e.c1}"/>
      <path d="M10 33 C10 29 13 26 17 26 H20 V72 H17 C13 72 10 69 10 65 Z" fill="${e.wood}"/>
      <path d="M80 26 H83 C87 26 90 29 90 33 V65 C90 69 87 72 83 72 H80 Z" fill="${e.woodSh}"/>
      <rect x="10" y="26" width="80" height="52" rx="7" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Upper dark synthesizer control deck -->
      <rect x="20" y="30" width="60" height="17" rx="3" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <!-- Mini glowing cyan waveform screen -->
      <rect x="23" y="33" width="18" height="11" rx="2" fill="${e.c2Sh}"/>
      <polyline points="25,40 28,36 31,41 35,35 39,39" fill="none" stroke="${e.c2Hi}" stroke-width="1.8"/>
      <!-- Analog sliders & glowing knobs -->
      <line x1="46" y1="34" x2="46" y2="43" stroke="${e.metal}" stroke-width="2"/>
      <rect x="44" y="37" width="4" height="3" rx="1" fill="${e.gold}"/>
      <line x1="53" y1="34" x2="53" y2="43" stroke="${e.metal}" stroke-width="2"/>
      <rect x="51" y="34.5" width="4" height="3" rx="1" fill="${e.c1Hi}"/>
      <circle cx="63" cy="38.5" r="3.4" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.4"/>
      <circle cx="73" cy="38.5" r="3.4" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.4"/>
      <!-- Crisp piano keyboard deck -->
      <rect x="20" y="51" width="60" height="21" rx="2" fill="${e.hi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <!-- White key dividers -->
      <line x1="30" y1="51" x2="30" y2="72" stroke="${e.ink}" stroke-width="1.5"/>
      <line x1="40" y1="51" x2="40" y2="72" stroke="${e.ink}" stroke-width="1.5"/>
      <line x1="50" y1="51" x2="50" y2="72" stroke="${e.ink}" stroke-width="1.5"/>
      <line x1="60" y1="51" x2="60" y2="72" stroke="${e.ink}" stroke-width="1.5"/>
      <line x1="70" y1="51" x2="70" y2="72" stroke="${e.ink}" stroke-width="1.5"/>
      <!-- Raised black sharp keys -->
      <rect x="27" y="51" width="5.5" height="12.5" rx="1" fill="${e.dark}"/>
      <rect x="37" y="51" width="5.5" height="12.5" rx="1" fill="${e.dark}"/>
      <rect x="57" y="51" width="5.5" height="12.5" rx="1" fill="${e.dark}"/>
      <rect x="67" y="51" width="5.5" height="12.5" rx="1" fill="${e.dark}"/>
    </g>
  `,r_cartridge:e=>`
    <!-- Iconic notched NES/Famicom gold cartridge shell -->
    <path d="M21 15 H79 C81 15 83 17 83 19 V72 H77 V85 H23 V72 H17 V19 C17 17 19 15 21 15 Z" fill="${e.gold}"/>
    <!-- Right metallic cel-shadow bevel -->
    <path d="M73 15 H79 C81 15 83 17 83 19 V72 H77 V85 H70 V72 H73 Z" fill="${e.goldSh}" opacity="0.65"/>
    <!-- Diagonal gleaming golden sheen -->
    <polygon points="22,16 38,16 19,52 19,34" fill="${e.goldHi}" opacity="0.72"/>
    <!-- Top grip ribs -->
    <line x1="25" y1="21" x2="75" y2="21" stroke="${e.goldSh}" stroke-width="2.2"/>
    <line x1="25" y1="25.5" x2="75" y2="25.5" stroke="${e.goldSh}" stroke-width="2.2"/>
    <!-- Main cartridge outer contour -->
    <path d="M21 15 H79 C81 15 83 17 83 19 V72 H77 V85 H23 V72 H17 V19 C17 17 19 15 21 15 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Bold crimson-and-gold tournament artwork sticker -->
    <rect x="27" y="31" width="46" height="39" rx="3.5" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="29.5" y="33.5" width="41" height="18" rx="2" fill="${e.ruby}"/>
    <!-- Crisp golden championship star inside sticker -->
    <polygon points="50,36 53.6,43.5 62,44.5 55.8,50 57.5,58 50,53.8 42.5,58 44.2,50 38,44.5 46.4,43.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.8"/>
    <!-- Bottom golden PCB pins -->
    <rect x="29" y="75" width="42" height="6" rx="1.5" fill="${e.dark}"/>
    <line x1="35" y1="76" x2="35" y2="80" stroke="${e.gold}" stroke-width="2.2"/>
    <line x1="42.5" y1="76" x2="42.5" y2="80" stroke="${e.gold}" stroke-width="2.2"/>
    <line x1="50" y1="76" x2="50" y2="80" stroke="${e.gold}" stroke-width="2.2"/>
    <line x1="57.5" y1="76" x2="57.5" y2="80" stroke="${e.gold}" stroke-width="2.2"/>
    <line x1="65" y1="76" x2="65" y2="80" stroke="${e.gold}" stroke-width="2.2"/>
    ${q(81,17,6.5,e)}
  `,r_arcadecab:e=>`
    <!-- Classic tabletop arcade cabinet silhouette -->
    <path d="M23 14 H77 L75 26 L71 48 L80 57 V86 H20 V57 L29 48 L25 26 Z" fill="${e.c1}"/>
    <!-- Right side cabinet bevel shadow -->
    <path d="M68 14 H77 L75 26 L71 48 L80 57 V86 H70 V58 L64 48 L67 26 Z" fill="${e.c1Sh}" opacity="0.62"/>
    <!-- Side yellow retro stripe -->
    <polygon points="20,66 32,66 28,86 20,86" fill="${e.c2}"/>
    <polygon points="80,66 68,66 72,86 80,86" fill="${e.c2Sh}"/>
    <!-- Cabinet outer contour -->
    <path d="M23 14 H77 L75 26 L71 48 L80 57 V86 H20 V57 L29 48 L25 26 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Glowing top arcade marquee banner -->
    <rect x="26" y="17.5" width="48" height="10" rx="2.5" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <line x1="33" y1="22.5" x2="67" y2="22.5" stroke="${e.hi}" stroke-width="2.6"/>
    <!-- Recessed curved CRT screen -->
    <rect x="29" y="30.5" width="42" height="22" rx="4" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Pixel space-invader & laser glow on CRT -->
    <rect x="44" y="35" width="12" height="6" rx="1.5" fill="${e.emerald}"/>
    <rect x="46.5" y="37" width="2" height="2" fill="${e.dark}"/>
    <rect x="51.5" y="37" width="2" height="2" fill="${e.dark}"/>
    <line x1="50" y1="43" x2="50" y2="49" stroke="${e.c2}" stroke-width="2.2"/>
    <polygon points="31,32 42,32 31,44" fill="${e.hi}" opacity="0.22"/>
    <!-- Angled arcade control panel with ball-top joystick & buttons -->
    <polygon points="22,57 29,51 71,51 78,57 78,64 22,64" fill="${e.darkHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <line x1="37" y1="58" x2="37" y2="51" stroke="${e.metal}" stroke-width="2.8"/>
    <circle cx="37" cy="49.5" r="4.2" fill="${e.ruby}" stroke="${e.ink}" stroke-width="1.8"/>
    <circle cx="55" cy="57.5" r="3.4" fill="${e.sky}" stroke="${e.ink}" stroke-width="1.5"/>
    <circle cx="64" cy="56" r="3.4" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.5"/>
    <!-- Glowing coin-return door at front base -->
    <rect x="37" y="69" width="26" height="13" rx="2.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="41" y="72.5" width="6" height="6" rx="1" fill="${e.ruby}"/>
    <rect x="53" y="72.5" width="6" height="6" rx="1" fill="${e.ruby}"/>
    ${q(83,18,6.5,e)}
  `},la={s_cipher:e=>`
    <!-- Outer notched emerald spy cipher wheel -->
    <circle cx="50" cy="50" r="35" fill="${e.c2}"/>
    <!-- Outer notched gear grips around circumference -->
    <circle cx="50" cy="15" r="4" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="50" cy="85" r="4" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="15" cy="50" r="4" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="85" cy="50" r="4" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="50" cy="50" r="34" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Outer emerald letter-ring band with radial cipher notches -->
    <circle cx="50" cy="50" r="28" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <line x1="50" y1="22" x2="50" y2="27" stroke="${e.ink}" stroke-width="2.2"/>
    <line x1="50" y1="73" x2="50" y2="78" stroke="${e.ink}" stroke-width="2.2"/>
    <line x1="22" y1="50" x2="27" y2="50" stroke="${e.ink}" stroke-width="2.2"/>
    <line x1="73" y1="50" x2="78" y2="50" stroke="${e.ink}" stroke-width="2.2"/>
    <line x1="30" y1="30" x2="34" y2="34" stroke="${e.ink}" stroke-width="2"/>
    <line x1="70" y1="30" x2="66" y2="34" stroke="${e.ink}" stroke-width="2"/>
    <line x1="30" y1="70" x2="34" y2="66" stroke="${e.ink}" stroke-width="2"/>
    <line x1="70" y1="70" x2="66" y2="66" stroke="${e.ink}" stroke-width="2"/>
    <!-- Rotating inner brass decoder disc -->
    <circle cx="50" cy="50" r="20" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M62 34 A20 20 0 0 1 50 70 C58 66 64 58 64 49 C64 43 63 38 62 34 Z" fill="${e.goldSh}" opacity="0.45"/>
    <!-- Alignment sight pointer triangle at top -->
    <polygon points="50,28 55,37 45,37" fill="${e.ruby}" stroke="${e.ink}" stroke-width="1.6"/>
    <!-- Decoder peephole windows & center spy lock rivet -->
    <rect x="43" y="57" width="14" height="6.5" rx="2" fill="${e.dark}" stroke="${e.ink}" stroke-width="1.6"/>
    <circle cx="47" cy="60.2" r="1.4" fill="${e.c1Hi}"/>
    <circle cx="53" cy="60.2" r="1.4" fill="${e.c1Hi}"/>
    <circle cx="50" cy="49" r="6" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="50" cy="49" r="2.4" fill="${e.c1Hi}"/>
  `,s_amber:e=>`
    <!-- Organic glowing honey-amber fossil teardrop nugget -->
    <path d="M51 13 C64 13 78 29 79 49 C80 71 67 86 49 86 C31 86 20 72 21 52 C22 33 37 13 51 13 Z" fill="${e.c1}"/>
    <!-- Warm burnt-orange translucent inner depth rim -->
    <path d="M67 22 C76 31 80 42 79 54 C78 72 66 86 49 86 C39 86 31 82 26 75 C39 80 56 76 64 62 C71 50 71 34 67 22 Z" fill="${e.c2}" opacity="0.58"/>
    <!-- Bright glowing golden honey core behind insect -->
    <ellipse cx="48" cy="51" rx="18" ry="22" fill="${e.gold}" opacity="0.72"/>
    <!-- Unmistakable prehistoric fossilized beetle/scarab suspended inside! -->
    <g transform="rotate(-18 49 53)">
      <!-- Tiny beetle legs & curved antennae -->
      <path d="M42 46 L34 42 M41 53 L33 54 M43 60 L36 65" fill="none" stroke="${e.ink}" stroke-width="2.4"/>
      <path d="M56 46 L64 42 M57 53 L65 54 M55 60 L62 65" fill="none" stroke="${e.ink}" stroke-width="2.4"/>
      <path d="M46 39 Q43 32 39 32 M52 39 Q55 32 59 32" fill="none" stroke="${e.ink}" stroke-width="2"/>
      <!-- Fossilized scarab carapace & head -->
      <ellipse cx="49" cy="55" rx="8.2" ry="11" fill="${e.c2Sh}" stroke="${e.ink}" stroke-width="2.2"/>
      <circle cx="49" cy="42.5" r="5" fill="${e.dark}" stroke="${e.ink}" stroke-width="2"/>
      <line x1="49" y1="45" x2="49" y2="65" stroke="${e.ink}" stroke-width="1.6"/>
    </g>
    <!-- Glossy polished resin highlight arc -->
    <path d="M33 43 C34 31 41 22 49 19" fill="none" stroke="${e.hi}" stroke-width="4" opacity="0.9"/>
    <circle cx="31" cy="51" r="2.2" fill="${e.hi}" opacity="0.85"/>
    <!-- Outer amber nugget contour -->
    <path d="M51 13 C64 13 78 29 79 49 C80 71 67 86 49 86 C31 86 20 72 21 52 C22 33 37 13 51 13 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
  `,s_passport:e=>`
    <g transform="rotate(-6 50 50)">
      <!-- Visible thick cream paper page edges on right & bottom -->
      <path d="M27 17 H74 C78 17 80 19 80 23 V81 C80 84 78 86 74 86 H27 C23 86 21 83 21 79 V23 C21 19 23 17 27 17 Z" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Hardbound diplomatic teal-emerald passport cover -->
      <path d="M22 14 H70 C74 14 76 16 76 20 V77 C76 80 74 82 70 82 H22 C19 82 17 80 17 77 V20 C17 16 19 14 22 14 Z" fill="${e.c1}"/>
      <!-- Dark stitched leather book spine on left -->
      <path d="M22 14 H28 V82 H22 C19 82 17 80 17 77 V20 C17 16 19 14 22 14 Z" fill="${e.c1Sh}"/>
      <path d="M22 14 H70 C74 14 76 16 76 20 V77 C76 80 74 82 70 82 H22 C19 82 17 80 17 77 V20 C17 16 19 14 22 14 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <line x1="28" y1="15" x2="28" y2="81" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <!-- Embossed golden diplomatic title bars -->
      <line x1="36" y1="25" x2="66" y2="25" stroke="${e.gold}" stroke-width="3.2"/>
      <line x1="40" y1="71" x2="62" y2="71" stroke="${e.gold}" stroke-width="2.6"/>
      <!-- Mysterious embossed golden Phantom-State Globe & Wings crest! -->
      <circle cx="51" cy="47" r="12.5" fill="none" stroke="${e.gold}" stroke-width="2.6"/>
      <ellipse cx="51" cy="47" rx="5.5" ry="12.5" fill="none" stroke="${e.gold}" stroke-width="2"/>
      <line x1="39" y1="47" x2="63" y2="47" stroke="${e.gold}" stroke-width="2"/>
      <polygon points="51,41 53.5,46 58.5,46.5 54.5,49.5 55.8,54 51,51.5 46.2,54 47.5,49.5 43.5,46.5 48.5,46" fill="${e.goldHi}"/>
      <!-- Gold corner cover brackets -->
      <path d="M68 19 H71 V22 M68 77 H71 V74" fill="none" stroke="${e.gold}" stroke-width="2"/>
    </g>
  `,s_meteorite:e=>`
    <!-- Jagged faceted space-iron meteorite rock silhouette -->
    <polygon points="32,16 62,14 82,34 86,60 68,84 36,86 15,65 18,36" fill="${e.c1Sh}"/>
    <!-- Lit top-left chiseled metallic iron facet -->
    <polygon points="32,16 62,14 55,41 28,46 18,36" fill="${e.c1}"/>
    <!-- Mid cosmic iron facet -->
    <polygon points="62,14 82,34 67,57 55,41" fill="${e.darkHi}"/>
    <!-- Bottom dark shaded facet -->
    <polygon points="28,46 55,41 67,57 68,84 36,86 15,65" fill="${e.dark}"/>
    <!-- Glowing sky-cyan extraterrestrial energy fissure veins! -->
    <path d="M55 41 L42 54 L48 67 M55 41 L68 56 M42 54 L27 57" fill="none" stroke="${e.c2}" stroke-width="4.2"/>
    <path d="M55 41 L42 54 L48 67 M55 41 L68 56" fill="none" stroke="${e.hi}" stroke-width="1.6"/>
    <!-- Pitted impact craters with glowing mineral rims -->
    <ellipse cx="38" cy="30" rx="7" ry="4.5" transform="rotate(-15 38 30)" fill="${e.dark}" stroke="${e.c1Hi}" stroke-width="1.8"/>
    <circle cx="67" cy="36" r="5" fill="${e.dark}" stroke="${e.c2}" stroke-width="1.8"/>
    <circle cx="34" cy="71" r="4.5" fill="${e.c1Sh}" stroke="${e.c2}" stroke-width="1.6"/>
    <!-- Bold chiseled outer contour & inner ridge lines -->
    <polygon points="32,16 62,14 82,34 86,60 68,84 36,86 15,65 18,36" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M32 16 L28 46 M62 14 L55 41" fill="none" stroke="${e.ink}" stroke-width="${e.swS}" opacity="0.65"/>
    ${q(79,20,6,e)}
  `,s_spycamera:e=>`
    <g transform="translate(50 50) scale(0.92) translate(-42.2 -43.1)">
    <!-- Flipped-open chrome Zippo lighter top lid angled back-left -->
    <g transform="rotate(-38 30 42)">
      <rect x="26" y="13" width="38" height="23" rx="5" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <line x1="31" y1="18" x2="31" y2="31" stroke="${e.hi}" stroke-width="2.6" opacity="0.88"/>
    </g>
    <!-- Exposed metallic chimney housing HIDDEN miniature spy camera lens! -->
    <rect x="34" y="29" width="32" height="19" rx="3" fill="${e.metalSh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Side textured flint wheel (secret shutter wheel!) -->
    <circle cx="70" cy="37" r="5.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Hidden spy optical camera lens gleaming inside chimney -->
    <circle cx="50" cy="37.5" r="7.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="37.5" r="4" fill="${e.c1}"/>
    <circle cx="48.5" cy="36" r="1.6" fill="${e.hi}"/>
    <!-- Main sleek charcoal-and-emerald spy lighter casing -->
    <rect x="28" y="45" width="46" height="43" rx="7" fill="${e.c2}"/>
    <path d="M64 45 H67 C71 45 74 48 74 52 V81 C74 85 71 88 67 88 H62 C64 82 65 65 64 45 Z" fill="${e.dark}"/>
    <!-- Sleek emerald accent band & metallic glint -->
    <rect x="28" y="55" width="46" height="15" fill="${e.c1}"/>
    <line x1="34" y1="49" x2="34" y2="83" stroke="${e.hi}" stroke-width="2.8" opacity="0.45"/>
    <rect x="28" y="45" width="46" height="43" rx="7" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <line x1="28" y1="55" x2="74" y2="55" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <line x1="28" y1="70" x2="74" y2="70" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Secret glowing red recording pinhole LED -->
    <circle cx="64" cy="62.5" r="3" fill="${e.ruby}" stroke="${e.ink}" stroke-width="1.4"/>
    <!-- Hinge knuckle on left seam -->
    <rect x="24" y="41" width="6.5" height="9" rx="2" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    </g>
  `,s_blueprint:e=>`
    <!-- Unrolled crisp cyanotype blueprint sheet -->
    <rect x="22" y="21" width="66" height="58" rx="4" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Subtle architectural blueprint grid lines -->
    <path d="M36 22 V78 M52 22 V78 M68 22 V78 M23 36 H87 M23 50 H87 M23 64 H87" fill="none" stroke="${e.c2}" stroke-width="1.1" opacity="0.32"/>
    <!-- Unmistakable white technical drawing of a steampunk flying Airship! -->
    <!-- Dirigible zeppelin hull balloon -->
    <ellipse cx="56" cy="43" rx="21" ry="11.5" fill="none" stroke="${e.hi}" stroke-width="2.6"/>
    <path d="M36 43 H76 M44 33 C47 39 47 47 44 53 M56 31.5 V54.5 M68 33 C65 39 65 47 68 53" fill="none" stroke="${e.c2}" stroke-width="1.4" opacity="0.88"/>
    <!-- Tail stabilizer fins & rear propeller -->
    <polygon points="73,37 83,32 81,40" fill="none" stroke="${e.hi}" stroke-width="2"/>
    <polygon points="73,49 83,54 81,46" fill="none" stroke="${e.hi}" stroke-width="2"/>
    <!-- Suspended airship gondola ship cabin underneath -->
    <line x1="48" y1="54" x2="49" y2="61" stroke="${e.hi}" stroke-width="1.8"/>
    <line x1="63" y1="54" x2="62" y2="61" stroke="${e.hi}" stroke-width="1.8"/>
    <path d="M44 61 H68 L64 68 H48 Z" fill="none" stroke="${e.hi}" stroke-width="2.4"/>
    <!-- Blueprint corner technical stamp box -->
    <rect x="70" y="67" width="13" height="8" fill="none" stroke="${e.c2}" stroke-width="1.4"/>
    <!-- Rolled cylindrical blueprint tube edge on the left -->
    <rect x="12" y="16" width="16" height="68" rx="8" fill="${e.c1Hi}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <ellipse cx="20" cy="22" rx="5.5" ry="3.5" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <ellipse cx="20" cy="78" rx="5.5" ry="3.5" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swS}"/>
  `,s_cryptex:e=>`
    <g transform="rotate(-18 50 50)">
      <!-- Heavy ornate gilded Templar end-caps (left & right) -->
      <rect x="10" y="29" width="14" height="42" rx="5" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <rect x="76" y="29" width="14" height="42" rx="5" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- 4 segmented rotating brass & emerald puzzle tumbler rings -->
      <rect x="24" y="32" width="13" height="36" rx="2" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <rect x="37" y="32" width="13" height="36" rx="2" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <rect x="50" y="32" width="13" height="36" rx="2" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <rect x="63" y="32" width="13" height="36" rx="2" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <!-- Cylindrical bottom shading across all 4 tumbler rings -->
      <rect x="24" y="57" width="52" height="11" fill="${e.goldSh}" opacity="0.58"/>
      <!-- Glowing emerald code alignment sight track across middle -->
      <rect x="24" y="45" width="52" height="10" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <rect x="27" y="47.5" width="7" height="5" rx="1" fill="${e.c2}"/>
      <rect x="40" y="47.5" width="7" height="5" rx="1" fill="${e.c2Hi}"/>
      <rect x="53" y="47.5" width="7" height="5" rx="1" fill="${e.c2}"/>
      <rect x="66" y="47.5" width="7" height="5" rx="1" fill="${e.c2Hi}"/>
      <!-- End-cap decorative emerald cabochons & rivets -->
      <circle cx="17" cy="50" r="4" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.6"/>
      <circle cx="83" cy="50" r="4" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.6"/>
      <!-- Top horizontal specular sheen across gilded rings -->
      <line x1="27" y1="36.5" x2="73" y2="36.5" stroke="${e.hi}" stroke-width="2.4" opacity="0.85"/>
      <!-- Pointer arrows on end-caps -->
      <polygon points="24,50 19,46.5 19,53.5" fill="${e.ruby}"/>
      <polygon points="76,50 81,46.5 81,53.5" fill="${e.ruby}"/>
    </g>
  `,s_moonrock:e=>`
    <!-- Top & bottom pressurized titanium containment end-caps -->
    <rect x="24" y="13" width="52" height="15" rx="6" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="36" y="9" width="28" height="6" rx="2.5" fill="${e.metalSh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="24" y="74" width="52" height="15" rx="6" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Cyan pressure-lock accent bands on caps -->
    <rect x="24" y="21" width="52" height="5" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="24" y="75" width="52" height="5" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Clear borosilicate glass vacuum chamber cylinder -->
    <rect x="28" y="26" width="44" height="49" fill="${e.c2Hi}" fill-opacity="${e.xray?"0.2":"0.35"}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Soft inner containment glow -->
    <circle cx="50" cy="51" r="16" fill="${e.skyHi}" opacity="0.45"/>
    <!-- Floating cratered silver lunar rock specimen cradled inside! -->
    <polygon points="41,39 55,36 63,46 60,59 46,63 36,53" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <polygon points="55,36 63,46 60,59 50,62 54,50" fill="${e.metalSh}" opacity="0.72"/>
    <circle cx="46" cy="46" r="3.4" fill="${e.metalSh}" stroke="${e.ink}" stroke-width="1.3"/>
    <circle cx="54" cy="54" r="2.6" fill="${e.metalSh}" stroke="${e.ink}" stroke-width="1.3"/>
    <circle cx="43" cy="54" r="1.8" fill="${e.hi}"/>
    <!-- Curved glass cylinder highlight & clamping rods -->
    <line x1="33" y1="30" x2="33" y2="71" stroke="${e.hi}" stroke-width="3.2" opacity="0.88"/>
    <line x1="22" y1="26" x2="22" y2="75" stroke="${e.ink}" stroke-width="4.2"/>
    <line x1="78" y1="26" x2="78" y2="75" stroke="${e.ink}" stroke-width="4.2"/>
    <!-- Status LEDs on bottom cap -->
    <circle cx="34" cy="83.5" r="2.2" fill="${e.emerald}"/>
    <circle cx="42" cy="83.5" r="2.2" fill="${e.gold}"/>
  `,s_chronokey:e=>`
    <g transform="translate(50 50) scale(0.88) translate(-47.6 -51.8)">
    <g transform="rotate(-38 50 50)">
      <!-- Ornate golden clockwork gear bow head -->
      <circle cx="29" cy="50" r="20" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Gear teeth lugs around clock bow -->
      <rect x="26" y="26" width="6" height="6" rx="1.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <rect x="26" y="68" width="6" height="6" rx="1.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <rect x="5" y="47" width="6" height="6" rx="1.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <!-- Glowing emerald clock face inside the key bow! -->
      <circle cx="29" cy="50" r="13.5" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <circle cx="29" cy="50" r="10" fill="${e.dark}"/>
      <!-- Tiny luminous clock hands -->
      <line x1="29" y1="50" x2="29" y2="42" stroke="${e.goldHi}" stroke-width="2.4"/>
      <line x1="29" y1="50" x2="35.5" y2="52" stroke="${e.c1Hi}" stroke-width="2"/>
      <circle cx="29" cy="50" r="2.4" fill="${e.gold}"/>
      <!-- Winged golden vault collar guard -->
      <path d="M47 41 L54 37 V63 L47 59 Z" fill="${e.goldMid}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <!-- Fluted golden key shaft with glowing emerald channel -->
      <rect x="52" y="45.5" width="37" height="9" rx="3.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <line x1="56" y1="50" x2="84" y2="50" stroke="${e.c1Hi}" stroke-width="2.4"/>
      <!-- Geometric twin-prong Time Vault ward teeth -->
      <path d="M68 54.5 H86 V69 H80 V62 H76 V69 H68 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <circle cx="72" cy="61" r="2" fill="${e.c1}"/>
    </g>
    ${q(77,21,6.8,e)}
    </g>
  `,s_starcrystal:e=>`
    <!-- Carved golden-stone Atlantean rune socket base -->
    <polygon points="24,87 31,73 69,73 76,87" fill="${e.darkHi}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="29" y="78" width="42" height="5" rx="2" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Left angled amethyst-violet crystal shard -->
    <polygon points="23,75 17,43 27,31 38,47 37,75" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <polygon points="17,43 27,31 31,48 27,74 23,75" fill="${e.c2Hi}" opacity="0.72"/>
    <polygon points="23,75 17,43 27,31 38,47 37,75" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Right angled crystal shard -->
    <polygon points="63,75 64,48 75,34 83,47 76,75" fill="${e.c2Sh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <polygon points="64,48 75,34 73,50 68,75 63,75" fill="${e.c2}"/>
    <polygon points="63,75 64,48 75,34 83,47 76,75" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Tall hero central Atlantis singing cyan hexagonal quartz prism -->
    <polygon points="36,76 35,34 50,14 65,34 64,76" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Razor-sharp light/shadow crystal facet planes -->
    <polygon points="35,34 50,14 50,76 36,76" fill="${e.c1Hi}"/>
    <polygon points="50,14 65,34 64,76 50,76" fill="${e.c1Sh}" opacity="0.58"/>
    <polygon points="44,36 50,19 56,36 50,58" fill="${e.hi}" opacity="0.65"/>
    <line x1="50" y1="14" x2="50" y2="76" stroke="${e.ink}" stroke-width="${e.swS}" opacity="0.5"/>
    <polygon points="36,76 35,34 50,14 65,34 64,76" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Subtle singing acoustic resonance wave arcs -->
    <path d="M18 25 Q23 19 30 19" fill="none" stroke="${e.c1Hi}" stroke-width="2.2" opacity="0.88"/>
    <path d="M70 19 Q77 19 82 25" fill="none" stroke="${e.c1Hi}" stroke-width="2.2" opacity="0.88"/>
    ${q(36,17,5.5,e)}
    ${q(83,30,5.5,e)}
  `,s_blackbox:e=>`
    <!-- Exact 2:1 Isometric Mythic Resonance Hyper-Cube (T=50,13 L=16,30 R=84,30 C=50,47 BL=16,67 BC=50,84 BR=84,67) -->
    <!-- Glowing inner pulsing crimson-emerald energy cube visible through armor seams -->
    <polygon points="50,15 82,31 82,66 50,82 18,66 18,31" fill="${e.c2}"/>
    <polygon points="50,15 82,31 50,47 18,31" fill="${e.c2Hi}"/>
    <!-- Armored obsidian-and-emerald outer corner plates (top face split by glowing channels) -->
    <polygon points="50,13 65,20.5 50,28 35,20.5" fill="${e.darkHi}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <polygon points="16,30 31,22.5 46,30 31,37.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <polygon points="84,30 69,22.5 54,30 69,37.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Armored left face corner plates -->
    <polygon points="16,30 46,45 46,61 16,46" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <polygon points="16,52 46,67 46,82 16,67" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Armored right face corner plates -->
    <polygon points="84,30 54,45 54,61 84,46" fill="${e.darkHi}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <polygon points="84,52 54,67 54,82 84,67" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Luminous pulsing energy seams & emerald specular lines -->
    <path d="M16 49 L50 66 L84 49" fill="none" stroke="${e.c1Hi}" stroke-width="3.6"/>
    <path d="M32 21.5 L66 38.5 M68 21.5 L34 38.5" fill="none" stroke="${e.c1Hi}" stroke-width="2.6"/>
    <line x1="50" y1="47" x2="50" y2="84" stroke="${e.c2Hi}" stroke-width="3.4"/>
    <!-- Crisp Pop-Craft isometric outer silhouette -->
    <polygon points="50,13 84,30 84,67 50,84 16,67 16,30" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Glowing floating crimson-emerald resonance core jewel at front cube apex! -->
    <polygon points="50,36 60,47 50,58 40,47" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <polygon points="50,40.5 55.5,47 50,53.5 44.5,47" fill="${e.c2Hi}"/>
    <circle cx="50" cy="47" r="2.6" fill="${e.hi}"/>
    ${q(84,17,7,e)}
    ${q(15,77,5.2,e)}
  `},sa={t_maneki:e=>`
    <!-- Cushion base -->
    <ellipse cx="50" cy="87" rx="28" ry="6.5" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <ellipse cx="50" cy="85.5" rx="22" ry="3.5" fill="${e.c2Hi}" opacity="0.45"/>
    <!-- Plump porcelain body -->
    <path d="M27 83 C24 62 30 48 50 48 C70 48 76 62 73 83 Z" fill="${e.cream}"/>
    <path d="M58 50 C70 53 74 66 72 82 L61 83 C64 70 63 58 58 50 Z" fill="${e.creamSh}" opacity="0.65"/>
    <path d="M27 83 C24 62 30 48 50 48 C70 48 76 62 73 83 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Raised beckoning right paw -->
    <path d="M26 57 C17 48 16 33 23 26 C28 22 35 26 35 34 L34 52" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <circle cx="24.5" cy="31" r="2.2" fill="${e.c2Hi}" opacity="0.65"/>
    <circle cx="29" cy="29.5" r="1.8" fill="${e.c2Hi}" opacity="0.65"/>
    <!-- Rounded porcelain head & pointed ears -->
    <polygon points="31,34 33,14 46,24" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <polygon points="34,29 35,19 43,25" fill="${e.c2Hi}"/>
    <polygon points="69,34 67,14 54,24" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <polygon points="66,29 65,19 57,25" fill="${e.c2Hi}"/>
    <ellipse cx="50" cy="37" rx="22" ry="18" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Calico ear spot -->
    <path d="M57 21 C65 22 70 28 70 34 C65 34 60 30 57 21 Z" fill="${e.gold}"/>
    <!-- Happy smiling cat face -->
    <path d="M39 36 Q43 32 46 36" fill="none" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M54 36 Q57 32 61 36" fill="none" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <ellipse cx="36" cy="40.5" rx="3.4" ry="2" fill="${e.c2Hi}" opacity="0.7"/>
    <ellipse cx="64" cy="40.5" rx="3.4" ry="2" fill="${e.c2Hi}" opacity="0.7"/>
    <polygon points="48,39 52,39 50,41.8" fill="${e.c2}"/>
    <path d="M46 43.2 Q50 46 54 43.2" fill="none" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Whiskers -->
    <path d="M33 39 L26 38 M33 42 L26 43.5 M67 39 L74 38 M67 42 L74 43.5" stroke="${e.ink}" stroke-width="1.5"/>
    <!-- Crimson bib collar & gold bell -->
    <path d="M33 49 Q50 57 67 49 L65 55 Q50 63 35 55 Z" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="57.5" r="4.6" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <line x1="47.5" y1="58" x2="52.5" y2="58" stroke="${e.ink}" stroke-width="1.3"/>
    <!-- Gleaming golden Koban oval coin held by left paw -->
    <ellipse cx="52" cy="72" rx="10.5" ry="13" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <ellipse cx="52" cy="72" rx="7.2" ry="9.5" fill="${e.goldHi}" stroke="${e.goldSh}" stroke-width="1.3"/>
    <path d="M48 69 H56 M52 66 V78 M49 74 H55" stroke="${e.ink}" stroke-width="1.6"/>
    <!-- Left paw hugging coin -->
    <ellipse cx="64" cy="69" rx="6.2" ry="5" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Glossy ceramic highlight -->
    <path d="M36 27 C40 23 46 22 50 22" fill="none" stroke="${e.hi}" stroke-width="2.6" opacity="0.85"/>
  `,t_daruma:e=>`
    <!-- Ground shadow -->
    <ellipse cx="50" cy="87" rx="25" ry="5" fill="${e.dark}" opacity="0.22"/>
    <!-- Plump roly-poly crimson Daruma body -->
    <path d="M50 15 C27 15 16 34 17 56 C18 76 31 87 50 87 C69 87 82 76 83 56 C84 34 73 15 50 15 Z" fill="${e.c1}"/>
    <!-- Cel shadow along lower-right curve -->
    <path d="M67 22 C78 32 82 47 81 58 C80 75 68 85 52 86 C64 81 71 70 72 55 C73 41 71 30 67 22 Z" fill="${e.c1Sh}" opacity="0.55"/>
    <!-- Glossy top-left lacquer highlight -->
    <path d="M27 33 C30 24 38 20 46 19" fill="none" stroke="${e.hi}" stroke-width="3.6" opacity="0.72"/>
    <!-- Golden decorative stripes around lower belly -->
    <path d="M21 63 Q50 71 79 63" fill="none" stroke="${e.gold}" stroke-width="3.4"/>
    <path d="M25 73 Q50 80 75 73" fill="none" stroke="${e.gold}" stroke-width="2.6"/>
    <!-- Center gold kanji badge -->
    <ellipse cx="50" cy="73" rx="8.5" ry="9.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M46.5 69.5 H53.5 M50 67 V78 M46.5 74 H53.5" stroke="${e.ink}" stroke-width="1.8"/>
    <!-- Outer body contour -->
    <path d="M50 15 C27 15 16 34 17 56 C18 76 31 87 50 87 C69 87 82 76 83 56 C84 34 73 15 50 15 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Cream face medallion framed in gold -->
    <ellipse cx="50" cy="43" rx="23" ry="17" fill="${e.cream}" stroke="${e.gold}" stroke-width="3.2"/>
    <ellipse cx="50" cy="43" rx="23" ry="17" fill="none" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Bold crane-style eyebrows -->
    <path d="M32 36 Q39 30 47 36" fill="none" stroke="${e.ink}" stroke-width="3.4"/>
    <path d="M53 36 Q61 30 68 36" fill="none" stroke="${e.ink}" stroke-width="3.4"/>
    <!-- Wish eyes: left painted dark, right white awaiting wish -->
    <circle cx="40.5" cy="42.5" r="5.4" fill="${e.hi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="40.5" cy="42.5" r="3.4" fill="${e.dark}"/>
    <circle cx="39.2" cy="41.2" r="1.2" fill="${e.hi}"/>
    <circle cx="59.5" cy="42.5" r="5.4" fill="${e.hi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Mustache & determined mouth -->
    <path d="M35 51 Q43 47 50 51 Q57 47 65 51" fill="none" stroke="${e.ink}" stroke-width="2.8"/>
    <path d="M45 54 Q50 52 55 54" fill="none" stroke="${e.c1}" stroke-width="2.2"/>
  `,t_teapot:e=>`
    <!-- Arched forged bronze handle -->
    <path d="M27 46 C27 16 73 16 73 46" fill="none" stroke="${e.ink}" stroke-width="7.8"/>
    <path d="M27 46 C27 16 73 16 73 46" fill="none" stroke="${e.goldMid}" stroke-width="3.4"/>
    <path d="M33 25 C41 19 53 18 61 21" fill="none" stroke="${e.goldHi}" stroke-width="1.6" opacity="0.8"/>
    <!-- Curved pouring spout on right -->
    <path d="M72 58 C82 56 88 47 89 39 C85 41 81 42 78 48 C76 51 73 52 70 52 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Ground shadow -->
    <ellipse cx="50" cy="84" rx="28" ry="5" fill="${e.dark}" opacity="0.22"/>
    <!-- Cast-iron squat teapot body -->
    <path d="M22 57 C22 43 34 37 50 37 C66 37 78 43 78 57 C78 73 68 83 50 83 C32 83 22 73 22 57 Z" fill="${e.c1}"/>
    <path d="M62 41 C73 45 77 54 76 64 C75 74 66 82 51 82 C61 78 66 70 67 60 C68 51 66 45 62 41 Z" fill="${e.c1Sh}" opacity="0.58"/>
    <!-- Golden decorative band -->
    <path d="M23 53 Q50 57 77 53" fill="none" stroke="${e.gold}" stroke-width="3"/>
    <!-- Traditional Arare hobnail stud texture -->
    <g fill="${e.c1Hi}" opacity="0.7">
      <circle cx="32" cy="61" r="1.8"/><circle cx="40" cy="63" r="1.8"/><circle cx="48" cy="64" r="1.8"/><circle cx="56" cy="63" r="1.8"/><circle cx="64" cy="61" r="1.8"/>
      <circle cx="35" cy="70" r="1.8"/><circle cx="44" cy="72" r="1.8"/><circle cx="53" cy="72" r="1.8"/><circle cx="62" cy="70" r="1.8"/>
    </g>
    <!-- Body outline -->
    <path d="M22 57 C22 43 34 37 50 37 C66 37 78 43 78 57 C78 73 68 83 50 83 C32 83 22 73 22 57 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Domed bronze-accented lid & lotus knob -->
    <ellipse cx="50" cy="39" rx="18" ry="6" fill="${e.c1Hi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="32.5" r="4.8" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="48.5" cy="31" r="1.6" fill="${e.goldHi}"/>
    <!-- Subtle specular glaze highlight -->
    <path d="M29 50 C31 45 36 42 42 41" fill="none" stroke="${e.hi}" stroke-width="2.4" opacity="0.5"/>
  `,t_manga:e=>`
    <g transform="rotate(-7 50 50)">
      <!-- Thick vintage page block (right & bottom 3D thickness) -->
      <path d="M72 18 L81 22 V82 L72 78 Z" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <path d="M23 78 H72 L81 82 H32 Z" fill="${e.creamSh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <line x1="75" y1="22" x2="75" y2="79" stroke="${e.wood}" stroke-width="1.2" opacity="0.55"/>
      <line x1="78" y1="23.5" x2="78" y2="80.5" stroke="${e.wood}" stroke-width="1.2" opacity="0.55"/>
      <!-- Spine strip -->
      <rect x="20" y="16" width="9" height="64" rx="2.5" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Vibrant comic front cover -->
      <rect x="27" y="16" width="46" height="64" rx="3" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Halftone sunburst & dynamic comic frame -->
      <rect x="31" y="21" width="38" height="36" rx="2" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <polygon points="50,39 32,22 44,22" fill="${e.goldHi}" opacity="0.75"/>
      <polygon points="50,39 58,22 68,22 68,30" fill="${e.goldHi}" opacity="0.75"/>
      <polygon points="50,39 68,46 68,56 56,56" fill="${e.goldHi}" opacity="0.75"/>
      <!-- Bold retro hero silhouette inside panel -->
      <circle cx="50" cy="36" r="10" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <polygon points="40,47 50,41 60,47 63,56 37,56" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <polygon points="46,35 55,35 52,39 48,39" fill="${e.goldHi}"/>
      <!-- Iconic Japanese Obi collector wrap band around bottom -->
      <rect x="27" y="61" width="46" height="14" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <circle cx="36" cy="68" r="4.5" fill="${e.c1}" stroke="${e.ink}" stroke-width="1.4"/>
      <text x="36" y="70.5" text-anchor="middle" font-size="6.8" font-weight="900" fill="${e.hi}">1</text>
      <line x1="45" y1="66" x2="67" y2="66" stroke="${e.ink}" stroke-width="2.4"/>
      <line x1="45" y1="70.5" x2="61" y2="70.5" stroke="${e.ink}" stroke-width="2"/>
    </g>
  `,t_famicom:e=>`
    <!-- Bright yellow game cartridge sticking out of top slot -->
    <rect x="33" y="13" width="34" height="24" rx="3.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="38" y="17.5" width="24" height="11" rx="1.8" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <line x1="42" y1="22.5" x2="58" y2="22.5" stroke="${e.goldHi}" stroke-width="2.2"/>
    <!-- Console lower burgundy chassis lip -->
    <rect x="14" y="42" width="72" height="34" rx="6" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Iconic cream top deck -->
    <rect x="14" y="33" width="72" height="33" rx="6" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Burgundy center stripe & slot -->
    <rect x="24" y="33" width="52" height="11" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="31" y="35.5" width="38" height="4.5" rx="1.5" fill="${e.dark}"/>
    <!-- Power, Reset & Eject switches -->
    <rect x="21" y="51" width="12" height="8" rx="2" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="67" y="51" width="12" height="8" rx="2" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="40" y="50" width="20" height="9" rx="2" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Wired gamepad resting in front -->
    <path d="M19 67 C12 72 14 82 24 81" fill="none" stroke="${e.ink}" stroke-width="2.4"/>
    <rect x="24" y="68" width="52" height="20" rx="4.5" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="27.5" y="71" width="45" height="14" rx="2.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- D-pad & A/B buttons -->
    <path d="M35 74 V82 M31 78 H39" stroke="${e.dark}" stroke-width="3.2"/>
    <circle cx="58" cy="79" r="3" fill="${e.dark}" stroke="${e.ink}" stroke-width="1.2"/>
    <circle cx="66" cy="77" r="3" fill="${e.dark}" stroke="${e.ink}" stroke-width="1.2"/>
  `,t_kitsune:e=>`
    <!-- Hanging crimson silk tassels behind ears -->
    <path d="M24 62 Q19 74 22 86" fill="none" stroke="${e.c2}" stroke-width="4.4"/>
    <path d="M24 62 Q19 74 22 86" fill="none" stroke="${e.ink}" stroke-width="1.6"/>
    <path d="M76 62 Q81 74 78 86" fill="none" stroke="${e.c2}" stroke-width="4.4"/>
    <path d="M76 62 Q81 74 78 86" fill="none" stroke="${e.ink}" stroke-width="1.6"/>
    <circle cx="24" cy="61" r="4.2" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="76" cy="61" r="4.2" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Tall pointed Kitsune ears -->
    <polygon points="24,42 22,12 45,29" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <polygon points="27,37 26,19 40,30" fill="${e.c2}"/>
    <polygon points="76,42 78,12 55,29" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <polygon points="73,37 74,19 60,30" fill="${e.c2}"/>
    <!-- Sculpted fox mask contour -->
    <path d="M22 45 C22 30 34 25 50 25 C66 25 78 30 78 45 C78 63 63 82 50 86 C37 82 22 63 22 45 Z" fill="${e.cream}"/>
    <path d="M62 28 C73 33 77 42 76 52 C74 66 61 81 50 85 C60 77 67 64 68 50 C69 40 67 33 62 28 Z" fill="${e.creamSh}" opacity="0.58"/>
    <path d="M22 45 C22 30 34 25 50 25 C66 25 78 30 78 45 C78 63 63 82 50 86 C37 82 22 63 22 45 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Crimson temple forehead crest -->
    <path d="M50 30 L55 37 L50 42 L45 37 Z" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.4"/>
    <!-- Dramatic crimson eye markings & almond eye slits -->
    <path d="M28 48 Q37 42 45 50 Q38 56 28 48 Z" fill="${e.c2}"/>
    <path d="M31 49 Q37 46 43 50" fill="none" stroke="${e.dark}" stroke-width="3"/>
    <path d="M72 48 Q63 42 55 50 Q62 56 72 48 Z" fill="${e.c2}"/>
    <path d="M69 49 Q63 46 57 50" fill="none" stroke="${e.dark}" stroke-width="3"/>
    <!-- Crimson whisker strokes & sly fox snout -->
    <path d="M31 61 L39 63 M34 67 L41 68 M69 61 L61 63 M66 67 L59 68" stroke="${e.c2}" stroke-width="2.4"/>
    <polygon points="46,72 54,72 50,77" fill="${e.dark}"/>
    <path d="M43 79 Q50 83 57 79" fill="none" stroke="${e.c2}" stroke-width="2.2"/>
    <path d="M31 35 C36 30 43 28 48 28" fill="none" stroke="${e.hi}" stroke-width="2.4" opacity="0.82"/>
  `,t_kaiju:e=>`
    <!-- Ground shadow -->
    <ellipse cx="49" cy="87" rx="28" ry="5" fill="${e.dark}" opacity="0.22"/>
    <!-- Coral jagged dorsal spikes along back & tail -->
    <polygon points="36,24 27,21 32,32" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <polygon points="31,37 20,38 28,48" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <polygon points="28,53 17,56 27,64" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Chunky tail swinging left -->
    <path d="M34 74 C21 76 14 70 14 64 C18 67 25 66 32 62 Z" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Plump retro sofubi vinyl body -->
    <path d="M34 38 C32 23 42 15 56 17 C68 18 75 26 74 35 C71 40 65 40 62 42 C72 51 74 68 68 82 H35 C29 68 30 50 34 38 Z" fill="${e.c1}"/>
    <path d="M56 19 C67 20 73 27 72 34 C67 38 62 39 59 42 C67 51 69 67 64 81 H54 C59 68 58 51 52 41 C56 36 60 28 56 19 Z" fill="${e.c1Sh}" opacity="0.46"/>
    <!-- Ribbed golden belly armor -->
    <path d="M46 44 C56 44 63 54 62 72 H43 C42 56 43 46 46 44 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M45 53 H61 M44 60 H62 M44 67 H61" stroke="${e.goldSh}" stroke-width="2"/>
    <!-- Outer body contour -->
    <path d="M34 38 C32 23 42 15 56 17 C68 18 75 26 74 35 C71 40 65 40 62 42 C72 51 74 68 68 82 H35 C29 68 30 50 34 38 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Stubby roaring arms & stomping feet -->
    <path d="M62 48 C72 47 78 52 75 58 C72 62 65 59 61 56" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="33" y="77" width="15" height="9" rx="4" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="53" y="77" width="16" height="9" rx="4" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Expressive retro monster face & fangs -->
    <circle cx="57" cy="26" r="4.5" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="58.2" cy="26" r="2.1" fill="${e.dark}"/>
    <path d="M58 34 L73 33" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <polygon points="62,34 65,39 67.5,34" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.2"/>
    <!-- Vintage collector foil tag on arm -->
    <rect x="74" y="55" width="11" height="14" rx="2" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.6" transform="rotate(14 79 62)"/>
    <circle cx="79" cy="62" r="2.4" fill="${e.goldHi}"/>
  `,t_bonsai:e=>`
    <!-- Ground shadow -->
    <ellipse cx="50" cy="87" rx="31" ry="4.5" fill="${e.dark}" opacity="0.2"/>
    <!-- Cobalt porcelain rectangular bonsai tray with feet -->
    <rect x="27" y="81" width="9" height="5" rx="1.5" fill="${e.c2Sh}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="64" y="81" width="9" height="5" rx="1.5" fill="${e.c2Sh}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <polygon points="20,66 80,66 75,82 25,82" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="17" y="62" width="66" height="6" rx="2.5" fill="${e.c2Hi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M32 74 H68" stroke="${e.gold}" stroke-width="2.2" opacity="0.85"/>
    <!-- Lush green moss mound -->
    <path d="M25 62 Q50 53 75 62 Z" fill="${e.emerald}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Gnarled sculptural wooden bonsai trunk & branches -->
    <path d="M47 61 C45 50 37 46 39 36 C41 28 53 31 56 24 M45 48 C56 46 64 41 68 35 M40 42 C32 39 27 36 25 32" fill="none" stroke="${e.ink}" stroke-width="10.5"/>
    <path d="M47 61 C45 50 37 46 39 36 C41 28 53 31 56 24 M45 48 C56 46 64 41 68 35 M40 42 C32 39 27 36 25 32" fill="none" stroke="${e.wood}" stroke-width="6"/>
    <path d="M46 58 C44 49 38 45 40 37" fill="none" stroke="${e.woodHi}" stroke-width="2" opacity="0.7"/>
    <!-- Three fluffy sakura blossom clouds -->
    <g stroke="${e.ink}" stroke-width="${e.swM}">
      <!-- Left blossom pad -->
      <path d="M16 33 C15 24 26 20 35 25 C40 28 38 38 28 39 C20 39 16 37 16 33 Z" fill="${e.c1}"/>
      <!-- Right blossom pad -->
      <path d="M55 37 C56 27 71 23 81 29 C86 33 83 43 71 44 C61 44 55 41 55 37 Z" fill="${e.c1}"/>
      <!-- Crown canopy blossom pad -->
      <path d="M32 23 C32 13 46 9 58 12 C69 15 72 25 63 29 C54 32 35 31 32 23 Z" fill="${e.c1Hi}"/>
    </g>
    <!-- Soft petal highlights & falling petals -->
    <circle cx="44" cy="18" r="3" fill="${e.hi}" opacity="0.8"/>
    <circle cx="56" cy="17" r="2.6" fill="${e.hi}" opacity="0.75"/>
    <circle cx="71" cy="33" r="2.6" fill="${e.hi}" opacity="0.75"/>
    <circle cx="25" cy="29" r="2.4" fill="${e.hi}" opacity="0.75"/>
    <ellipse cx="22" cy="50" rx="2.8" ry="1.6" fill="${e.c1Hi}" transform="rotate(-25 22 50)"/>
    <ellipse cx="77" cy="53" rx="2.6" ry="1.5" fill="${e.c1Hi}" transform="rotate(28 77 53)"/>
  `,t_kimono:e=>`
    <!-- Hanging lacquered rod -->
    <line x1="12" y1="18" x2="88" y2="18" stroke="${e.ink}" stroke-width="6"/>
    <line x1="12" y1="18" x2="88" y2="18" stroke="${e.gold}" stroke-width="2.6"/>
    <circle cx="12" cy="18" r="3.4" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.8"/>
    <circle cx="88" cy="18" r="3.4" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.8"/>
    <!-- Sweeping silk sleeves & robe silhouette -->
    <path d="M17 20 H83 V57 H69 V86 H31 V57 H17 Z" fill="${e.c1}"/>
    <path d="M69 20 H83 V57 H69 Z M57 57 H69 V86 H57 Z" fill="${e.c1Sh}" opacity="0.48"/>
    <!-- Crimson inner silk sleeve lining -->
    <rect x="17" y="51" width="14" height="6" fill="${e.ruby}"/>
    <rect x="69" y="51" width="14" height="6" fill="${e.ruby}"/>
    <!-- Graceful crane embroidery & golden wave motifs -->
    <path d="M35 74 Q42 66 50 72 Q58 66 65 74" fill="none" stroke="${e.goldHi}" stroke-width="2.4"/>
    <path d="M39 80 Q50 75 61 80" fill="none" stroke="${e.gold}" stroke-width="2"/>
    <path d="M21 35 Q25 29 29 35 M71 35 Q75 29 79 35" fill="none" stroke="${e.hi}" stroke-width="2.4"/>
    <!-- Outer robe ink contour -->
    <path d="M17 20 H83 V57 H69 V86 H31 V57 H17 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Layered white & crimson ceremonial V-collar -->
    <polygon points="38,20 50,43 62,20 56,20 50,33 44,20" fill="${e.hi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <polygon points="41,20 50,39 59,20" fill="${e.ruby}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Shimmering golden Obi sash & crimson Obijime cord -->
    <rect x="30" y="47" width="40" height="15" rx="2" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="32" y="49" width="36" height="4" fill="${e.goldHi}" opacity="0.6"/>
    <line x1="30" y1="54.5" x2="70" y2="54.5" stroke="${e.ruby}" stroke-width="3.2"/>
    <circle cx="50" cy="54.5" r="3.8" fill="${e.ruby}" stroke="${e.ink}" stroke-width="1.6"/>
    ${q(82,72,5.2,e)}
    ${q(19,70,4.2,e)}
  `,t_kabuto:e=>`
    <!-- Dramatic golden crescent Kuwagata horns -->
    <path d="M50 40 C36 33 20 22 15 11 C25 14 38 22 50 32 C62 22 75 14 85 11 C80 22 64 33 50 40 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M22 16 C31 20 40 26 47 32 M78 16 C69 20 60 26 53 32" fill="none" stroke="${e.goldHi}" stroke-width="2" opacity="0.85"/>
    <!-- Layered flared Shikoro neck plates -->
    <path d="M18 61 H82 L88 73 H12 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M14 71 H86 L91 83 H9 Z" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Crimson silk lacing strips across neck guard -->
    <path d="M26 63 V81 M38 63 V81 M50 63 V81 M62 63 V81 M74 63 V81" stroke="${e.ruby}" stroke-width="2.6"/>
    <!-- Ribbed lacquered Kabuto helmet dome -->
    <path d="M24 58 C24 35 35 25 50 25 C65 25 76 35 76 58 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M36 29 C34 39 33 48 33 57 M50 26 V57 M64 29 C66 39 67 48 67 57" stroke="${e.c1Hi}" stroke-width="1.8" opacity="0.55"/>
    <!-- Flared Fukigaeshi side ear guards -->
    <path d="M24 49 L14 55 L17 65 L27 60 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M76 49 L86 55 L83 65 L73 60 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Visor peak trimmed in gold -->
    <path d="M24 56 Q50 48 76 56 L79 63 Q50 56 21 63 Z" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Central imperial gold & ruby medallion crest -->
    <circle cx="50" cy="39" r="7.5" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="39" r="3.6" fill="${e.ruby}" stroke="${e.ink}" stroke-width="1.4"/>
    ${q(19,25,4.6,e)}
    ${q(82,27,5,e)}
  `,t_katana:e=>`
    <!-- Lacquered Katana display stand (Katana-kake) -->
    <rect x="20" y="76" width="60" height="8" rx="3" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="27" y="45" width="7" height="33" rx="2" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="66" y="45" width="7" height="33" rx="2" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="33" y="65" width="34" height="5" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.6"/>
    <!-- Resting crimson lacquered Saya scabbard on lower rack -->
    <path d="M16 61 Q52 66 86 55 L88 61 Q52 73 15 67 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="28" y="61" width="9" height="6.8" rx="1" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.4" transform="rotate(4 32 64)"/>
    <!-- Unsheathed curved mirror-steel Katana blade on upper rack -->
    <path d="M35 37 Q62 35 89 19 L91 25 Q63 45 36 45 Z" fill="${e.metalHi}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Subtle wavy Hamon steel temper line -->
    <path d="M38 42 Q50 38 61 36 Q73 31 86 24" fill="none" stroke="${e.hi}" stroke-width="2.2" opacity="0.9"/>
    <path d="M39 39 Q62 36 87 22" fill="none" stroke="${e.metalSh}" stroke-width="1.6" opacity="0.65"/>
    <!-- Ornate golden Tsuba handguard -->
    <ellipse cx="35" cy="41" rx="3.8" ry="10.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}" transform="rotate(-8 35 41)"/>
    <!-- Diamond-wrapped Tsuka hilt -->
    <path d="M10 41 L33 38 L34 46 L11 49 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M15 41 L19 47 M21 40 L25 46 M27 39 L31 45 M19 40 L15 48 M25 39 L21 47 M31 38 L27 46" stroke="${e.dark}" stroke-width="1.6"/>
    <rect x="9" y="40.5" width="4.5" height="9" rx="1.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.5" transform="rotate(-7 11 45)"/>
    <!-- Mythic gleam sparkles along the blade -->
    ${q(78,17,6.2,e)}
    ${q(56,26,4.8,e)}
    ${q(21,27,4.5,e)}
  `,t_dragon:e=>`
    <!-- Stepped obsidian & gold imperial plinth -->
    <rect x="19" y="79" width="62" height="9" rx="3.5" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="25" y="73" width="50" height="7" rx="2.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Sinuous coiled jade dragon body -->
    <path d="M27 73 C17 64 19 49 32 45 C44 41 42 58 55 58 C69 58 76 47 72 34 C68 22 54 16 42 21 C34 24 31 30 35 34" fill="none" stroke="${e.ink}" stroke-width="16.5"/>
    <path d="M27 73 C17 64 19 49 32 45 C44 41 42 58 55 58 C69 58 76 47 72 34 C68 22 54 16 42 21 C34 24 31 30 35 34" fill="none" stroke="${e.c1}" stroke-width="10.5"/>
    <path d="M27 71 C19 63 21 51 32 47 C42 44 42 57 54 57 C66 57 73 48 70 36" fill="none" stroke="${e.c1Hi}" stroke-width="3.4" opacity="0.8"/>
    <!-- Golden dorsal crest spikes -->
    <polygon points="75,35 84,32 76,42" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.6"/>
    <polygon points="69,21 76,14 64,19" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.6"/>
    <polygon points="21,54 13,51 20,61" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.6"/>
    <!-- Sculpted horned jade dragon head -->
    <path d="M35 20 L29 10 L40 17" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <path d="M45 17 L48 8 L52 17" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <path d="M30 27 C30 18 44 15 51 22 C54 26 52 34 44 36 C36 37 29 34 30 27 Z" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Flowing golden whisker & fierce ruby eye -->
    <path d="M31 31 C22 33 17 29 15 24" fill="none" stroke="${e.gold}" stroke-width="2.6"/>
    <circle cx="40" cy="24.5" r="2.6" fill="${e.ruby}" stroke="${e.ink}" stroke-width="1.2"/>
    <circle cx="39.3" cy="23.8" r="0.9" fill="${e.hi}"/>
    <!-- Glowing Imperial Golden Pearl (Hoju) clutched in center -->
    <circle cx="54" cy="42" r="8.8" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <circle cx="51.5" cy="39.5" r="3.4" fill="${e.goldHi}"/>
    <!-- Dragon claw hugging pearl -->
    <path d="M47 47 L51 43 M53 50 L55 46 M60 49 L59 45" stroke="${e.goldHi}" stroke-width="2.4"/>
    ${q(54,29,5.2,e)}
    ${q(82,22,5.6,e)}
    ${q(19,39,4.4,e)}
  `},na={tp_omamori:e=>`
    <!-- Hanging braided golden silk loop & knot -->
    <path d="M50 10 C39 10 38 22 47 26 M50 10 C61 10 62 22 53 26" fill="none" stroke="${e.ink}" stroke-width="5.2"/>
    <path d="M50 10 C39 10 38 22 47 26 M50 10 C61 10 62 22 53 26" fill="none" stroke="${e.gold}" stroke-width="2.4"/>
    <!-- Ground shadow -->
    <ellipse cx="50" cy="89" rx="22" ry="4" fill="${e.dark}" opacity="0.2"/>
    <!-- Embroidered crimson brocade pouch -->
    <polygon points="34,26 66,26 73,37 71,84 29,84 27,37" fill="${e.c1}"/>
    <path d="M59 26 L66 26 L73 37 L71 84 H58 L61 37 Z" fill="${e.c1Sh}" opacity="0.5"/>
    <!-- Traditional Japanese diamond wave pattern on fabric -->
    <path d="M31 46 Q40 41 50 46 Q60 41 69 46 M31 58 Q40 53 50 58 Q60 53 69 58 M31 70 Q40 65 50 70 Q60 65 69 70" fill="none" stroke="${e.gold}" stroke-width="1.8" opacity="0.55"/>
    <polygon points="34,26 66,26 73,37 71,84 29,84 27,37" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Cream blessing scroll strip down center -->
    <rect x="41" y="42" width="18" height="34" rx="2.5" fill="${e.cream}" stroke="${e.gold}" stroke-width="2.2"/>
    <rect x="41" y="42" width="18" height="34" rx="2.5" fill="none" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Stylized auspicious kanji brushwork -->
    <path d="M46 49 H54 M50 47 V56 M45.5 53 H54.5 M46 61 H54 M50 59 V70 M46 66 L54 70" stroke="${e.ink}" stroke-width="2"/>
    <!-- Decorative golden Mizuhiki bow knot across collar -->
    <path d="M29 36 H71" stroke="${e.ink}" stroke-width="5.5"/>
    <path d="M29 36 H71" stroke="${e.gold}" stroke-width="2.8"/>
    <ellipse cx="42" cy="36" rx="7" ry="4.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <ellipse cx="58" cy="36" rx="7" ry="4.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="50" cy="36" r="4.2" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Subtle silk top sheen -->
    <path d="M35 30 H52" stroke="${e.hi}" stroke-width="2.2" opacity="0.65"/>
  `,tp_kendama:e=>`
    <!-- Ground shadow -->
    <ellipse cx="50" cy="87" rx="26" ry="4.5" fill="${e.dark}" opacity="0.22"/>
    <!-- Swaying cotton string connecting body to ball -->
    <path d="M48 64 C28 73 20 55 24 41" fill="none" stroke="${e.ink}" stroke-width="3.6"/>
    <path d="M48 64 C28 73 20 55 24 41" fill="none" stroke="${e.cream}" stroke-width="1.6"/>
    <!-- Wooden hammer crosspiece (Sarado) -->
    <path d="M26 39 C26 35 32 33 38 37 H62 C68 33 74 35 74 39 L72 48 C68 51 63 50 61 47 H39 C37 50 32 51 28 48 Z" fill="${e.wood}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Left & right side wooden cups -->
    <ellipse cx="29" cy="43" rx="6" ry="9" fill="${e.woodHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <ellipse cx="71" cy="43" rx="6" ry="9" fill="${e.woodSh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Vertical wooden Ken spike & handle -->
    <path d="M47 16 L53 16 L56 36 L58 80 C58 84 42 84 42 80 L44 36 Z" fill="${e.wood}"/>
    <path d="M51 16 L53 16 L56 36 L58 80 C58 82 54 83 50 83 L52 36 Z" fill="${e.woodSh}" opacity="0.52"/>
    <path d="M47 16 L53 16 L56 36 L58 80 C58 84 42 84 42 80 L44 36 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Gold collector band around handle grip -->
    <rect x="43" y="64" width="14" height="7" rx="1.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Glossy crimson wooden Tama ball perched dramatically on top spike -->
    <circle cx="50" cy="27" r="14.5" fill="${e.c1}"/>
    <path d="M57 15 C63 19 65 27 62 34 C59 40 51 42 44 40 C51 39 56 33 57 26 C58 21 58 18 57 15 Z" fill="${e.c1Sh}" opacity="0.55"/>
    <path d="M36 29 Q50 34 64 29" fill="none" stroke="${e.hi}" stroke-width="2.6" opacity="0.85"/>
    <circle cx="50" cy="27" r="14.5" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Specular pop highlight on ball -->
    <ellipse cx="44" cy="21" rx="4.2" ry="2.6" transform="rotate(-24 44 21)" fill="${e.hi}" opacity="0.85"/>
  `,tp_tamagotchi:e=>`
    <!-- Ball keychain loop at top -->
    <path d="M46 21 C41 11 59 11 54 21" fill="none" stroke="${e.ink}" stroke-width="4.5"/>
    <path d="M46 21 C41 11 59 11 54 21" fill="none" stroke="${e.metal}" stroke-width="2"/>
    <circle cx="50" cy="11" r="2.4" fill="${e.metalHi}" stroke="${e.ink}" stroke-width="1.3"/>
    <!-- Ground shadow -->
    <ellipse cx="50" cy="87" rx="23" ry="4.5" fill="${e.dark}" opacity="0.22"/>
    <!-- Iconic retro egg shell -->
    <path d="M50 18 C32 18 22 36 22 57 C22 76 34 86 50 86 C66 86 78 76 78 57 C78 36 68 18 50 18 Z" fill="${e.c1}"/>
    <path d="M62 24 C72 33 77 46 76 60 C75 74 65 84 51 85 C61 81 67 71 68 58 C69 44 66 32 62 24 Z" fill="${e.c1Sh}" opacity="0.5"/>
    <!-- Playful jagged cracked-egg bezel around screen -->
    <polygon points="31,34 38,31 44,35 50,30 56,35 62,31 69,34 67,65 33,65" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Outer egg contour -->
    <path d="M50 18 C32 18 22 36 22 57 C22 76 34 86 50 86 C66 86 78 76 78 57 C78 36 68 18 50 18 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Retro sage-green LCD screen -->
    <rect x="35" y="38" width="30" height="23" rx="3" fill="${e.xray?e.skyHi:"#B7D9A8"}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Cute pixel virtual pet sprite on LCD -->
    <g fill="${e.dark}">
      <rect x="43" y="42" width="3" height="3"/><rect x="54" y="42" width="3" height="3"/>
      <rect x="43" y="45" width="14" height="9"/>
      <rect x="45" y="54" width="3" height="3"/><rect x="52" y="54" width="3" height="3"/>
    </g>
    <rect x="46" y="48" width="2.2" height="2.2" fill="${e.xray?e.skyHi:"#B7D9A8"}"/>
    <rect x="51.8" y="48" width="2.2" height="2.2" fill="${e.xray?e.skyHi:"#B7D9A8"}"/>
    <!-- Three signature rounded control buttons -->
    <circle cx="38" cy="73" r="4.3" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="76" r="4.3" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="62" cy="73" r="4.3" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Glossy shell highlight -->
    <path d="M29 40 C31 30 37 24 44 22" fill="none" stroke="${e.hi}" stroke-width="3" opacity="0.72"/>
  `,tp_ramen_bowl:e=>`
    <!-- Steaming savory wisps rising up -->
    <path d="M36 27 Q33 21 37 15 M50 24 Q47 17 51 11 M64 27 Q61 21 65 15" fill="none" stroke="${e.hi}" stroke-width="2.6" opacity="0.8"/>
    <!-- Ground shadow -->
    <ellipse cx="50" cy="85" rx="24" ry="4.5" fill="${e.dark}" opacity="0.22"/>
    <!-- Raised porcelain foot ring -->
    <path d="M34 77 H66 L63 85 H37 Z" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Deep crimson-and-gold lacquer ramen bowl -->
    <path d="M15 44 H85 C83 66 69 78 50 78 C31 78 17 66 15 44 Z" fill="${e.c1}"/>
    <path d="M68 44 H85 C83 66 69 78 51 78 C61 73 67 60 68 44 Z" fill="${e.c1Sh}" opacity="0.52"/>
    <!-- Golden fretwork / dragon stripe around bowl waist -->
    <path d="M19 56 Q50 61 81 56" fill="none" stroke="${e.gold}" stroke-width="3.6"/>
    <path d="M24 66 Q50 70 76 66" fill="none" stroke="${e.gold}" stroke-width="2"/>
    <path d="M15 44 H85 C83 66 69 78 50 78 C31 78 17 66 15 44 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Rich golden broth & ramen toppings inside rim -->
    <ellipse cx="50" cy="44" rx="35" ry="10.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Crispy dark nori seaweed sheets -->
    <polygon points="22,42 26,27 37,30 33,43" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Soft-boiled ramen egg half -->
    <ellipse cx="44" cy="40" rx="8.5" ry="6.2" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="44" cy="40" r="3.6" fill="${e.gold}"/>
    <!-- Iconic pink-swirl Narutomaki fishcake -->
    <circle cx="62" cy="41" r="6.8" fill="${e.hi}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <path d="M62 41 C62 39 65 39 65 41 C65 44 59 44 59 40 C59 37 64 36 66 39" fill="none" stroke="${e.ruby}" stroke-width="1.8"/>
    <!-- Pair of lacquered wooden chopsticks resting diagonally across rim -->
    <line x1="28" y1="30" x2="86" y2="39" stroke="${e.ink}" stroke-width="5.2"/>
    <line x1="28" y1="30" x2="86" y2="39" stroke="${e.woodHi}" stroke-width="2.2"/>
    <line x1="30" y1="24" x2="88" y2="34" stroke="${e.ink}" stroke-width="5.2"/>
    <line x1="30" y1="24" x2="88" y2="34" stroke="${e.woodHi}" stroke-width="2.2"/>
  `,tp_sensu:e=>`
    <!-- Ground shadow -->
    <ellipse cx="50" cy="84" rx="22" ry="4.5" fill="${e.dark}" opacity="0.2"/>
    <!-- Wide fanned golden paper arc -->
    <path d="M50 75 L12 39 C22 20 35 15 50 15 C65 15 78 20 88 39 Z" fill="${e.c1}"/>
    <path d="M50 75 L68 18 C77 21 83 28 88 39 Z" fill="${e.c1Sh}" opacity="0.45"/>
    <!-- Crimson rising sun medallion in center of fan -->
    <circle cx="50" cy="40" r="13.5" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="46" cy="36" r="4" fill="${e.c2Hi}" opacity="0.45"/>
    <!-- Crisp bamboo folding pleats radiating from pivot -->
    <g stroke="${e.ink}" stroke-width="1.6" opacity="0.55">
      <line x1="50" y1="75" x2="23" y2="27"/>
      <line x1="50" y1="75" x2="36" y2="18"/>
      <line x1="50" y1="75" x2="50" y2="15"/>
      <line x1="50" y1="75" x2="64" y2="18"/>
      <line x1="50" y1="75" x2="77" y2="27"/>
    </g>
    <!-- Stylized blue-gold wave motif along fan bottom edge -->
    <path d="M29 55 Q39 48 50 55 Q61 48 71 55" fill="none" stroke="${e.cream}" stroke-width="2.6"/>
    <!-- Outer fan rim outline -->
    <path d="M50 75 L12 39 C22 20 35 15 50 15 C65 15 78 20 88 39 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Carved dark bamboo guard ribs & gold pivot rivet -->
    <path d="M50 75 L12 39 L16 47 L46 78 Z" fill="${e.woodSh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M50 75 L88 39 L84 47 L54 78 Z" fill="${e.woodSh}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="76" r="5.5" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Silk crimson hanging tassel from pivot -->
    <path d="M50 81 Q54 88 51 92" fill="none" stroke="${e.c2}" stroke-width="3.4"/>
    <path d="M22 29 C30 22 40 19 48 19" fill="none" stroke="${e.hi}" stroke-width="2.4" opacity="0.7"/>
  `,tp_gacha:e=>`
    <!-- Ground shadow -->
    <ellipse cx="50" cy="86" rx="26" ry="5" fill="${e.dark}" opacity="0.22"/>
    <!-- Upper crystal clear acrylic dome -->
    <path d="M20 51 A30 30 0 0 1 80 51 Z" fill="${e.skyHi}"/>
    <!-- Glowing golden miniature chibi-robot prize visible inside clear dome! -->
    <rect x="40" y="34" width="20" height="15" rx="4" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <line x1="50" y1="26" x2="50" y2="34" stroke="${e.ink}" stroke-width="2.4"/>
    <circle cx="50" cy="25" r="2.8" fill="${e.c1}" stroke="${e.ink}" stroke-width="1.4"/>
    <rect x="44" y="39" width="12" height="5" rx="2" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.3"/>
    <!-- Glossy transparent reflection arc on top dome -->
    <path d="M28 40 C31 30 39 25 47 24" fill="none" stroke="${e.hi}" stroke-width="3.6" opacity="0.9"/>
    <circle cx="34" cy="45" r="2.2" fill="${e.hi}" opacity="0.85"/>
    <!-- Lower vibrant neon-pink capsule shell -->
    <path d="M20 51 A30 30 0 0 0 80 51 Z" fill="${e.c1}"/>
    <path d="M62 51 H80 A30 30 0 0 1 51 81 C60 76 64 65 62 51 Z" fill="${e.c1Sh}" opacity="0.52"/>
    <!-- Outer full sphere outline -->
    <circle cx="50" cy="51" r="30" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Center snap-seam band & gleaming star clasp button -->
    <rect x="19" y="47" width="62" height="8" rx="3" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="51" r="7.5" fill="${e.hi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="51" r="3.6" fill="${e.c2}"/>
    ${q(79,25,4.6,e)}
  `,tp_shinkansen:e=>`
    <!-- Collector wooden display plinth & steel rails -->
    <rect x="12" y="74" width="76" height="10" rx="3.5" fill="${e.wood}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="16" y="70" width="68" height="4.5" rx="1.5" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="38" y="77" width="24" height="4" rx="1.2" fill="${e.gold}"/>
    <!-- Iconic Series 0 Bullet Train aerodynamic nose & carriage -->
    <path d="M16 40 H62 C76 40 87 48 88 58 C88 65 82 69 74 69 H16 Z" fill="${e.c1}"/>
    <path d="M16 61 H86 C84 66 80 69 74 69 H16 Z" fill="${e.creamSh}" opacity="0.7"/>
    <!-- Classic cobalt blue Shinkansen waist & roof speed stripe -->
    <path d="M16 53 H85 C86 55 87 57 87 59 H16 Z" fill="${e.c2}"/>
    <path d="M16 40 H62 C68 40 73 42 77 45 H16 Z" fill="${e.c2}" opacity="0.9"/>
    <!-- Rounded bullet nose cone cap -->
    <ellipse cx="83" cy="59" rx="5.5" ry="5" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Sleek wrap-around cockpit windshield & passenger windows -->
    <path d="M62 45 C71 45 77 48 80 52 H62 Z" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="22" y="46" width="10" height="6" rx="1.5" fill="${e.skyHi}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="35" y="46" width="10" height="6" rx="1.5" fill="${e.skyHi}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="48" y="46" width="10" height="6" rx="1.5" fill="${e.skyHi}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Roof pantograph collector -->
    <path d="M30 40 L37 31 L44 40 M33 31 H41" fill="none" stroke="${e.ink}" stroke-width="2.4"/>
    <!-- Headlight glow -->
    <circle cx="77" cy="56" r="2.8" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="1.3"/>
    <!-- Outer sleek bullet body contour -->
    <path d="M16 40 H62 C76 40 87 48 88 58 C88 65 82 69 74 69 H16 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Specular roof sheen -->
    <line x1="20" y1="42.5" x2="64" y2="42.5" stroke="${e.hi}" stroke-width="2" opacity="0.75"/>
    ${q(84,34,4.2,e)}
  `,tp_kokeshi:e=>`
    <!-- Ground shadow -->
    <ellipse cx="50" cy="87" rx="20" ry="4.5" fill="${e.dark}" opacity="0.22"/>
    <!-- Carved cylindrical wooden kimono body -->
    <path d="M33 52 C33 46 67 46 67 52 L64 85 C64 87 36 87 36 85 Z" fill="${e.c1}"/>
    <path d="M55 48 C62 49 67 50 67 52 L64 85 H53 L56 52 Z" fill="${e.c1Sh}" opacity="0.5"/>
    <!-- Golden Obi sash & painted sakura blossom on front -->
    <rect x="34.5" y="62" width="31" height="9" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="50" cy="77" r="4.6" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.4"/>
    <circle cx="50" cy="77" r="1.8" fill="${e.goldHi}"/>
    <path d="M33 52 C33 46 67 46 67 52 L64 85 C64 87 36 87 36 85 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Kimono collar V-fold -->
    <polygon points="41,49 50,58 59,49" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Glossy wooden bob-hair head & bun -->
    <circle cx="50" cy="17" r="8" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <circle cx="57" cy="18" r="3.6" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.5"/>
    <circle cx="50" cy="34" r="17.5" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Neat black Japanese bob bangs framing cheeks -->
    <path d="M32.5 34 C32.5 22 40 16.5 50 16.5 C60 16.5 67.5 22 67.5 34 C64 29 61 28 58 29 L56 26 H44 L42 29 C39 28 36 29 32.5 34 Z" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Sweet peaceful painted Kokeshi face -->
    <path d="M40 36 Q43 33.5 46 36" fill="none" stroke="${e.ink}" stroke-width="2.1"/>
    <path d="M54 36 Q57 33.5 60 36" fill="none" stroke="${e.ink}" stroke-width="2.1"/>
    <ellipse cx="39" cy="40" rx="3" ry="1.8" fill="${e.c2}" opacity="0.72"/>
    <ellipse cx="61" cy="40" rx="3" ry="1.8" fill="${e.c2}" opacity="0.72"/>
    <circle cx="50" cy="42.5" r="2.1" fill="${e.c1}"/>
    <!-- Glossy lacquer hair highlight -->
    <path d="M40 22 Q45 19 52 20" fill="none" stroke="${e.hi}" stroke-width="2.2" opacity="0.7"/>
  `,tp_mecha:e=>`
    <!-- Swept crimson booster jet wings behind shoulders -->
    <polygon points="30,44 10,33 16,55 32,57" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <polygon points="70,44 90,33 84,55 68,57" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Ground shadow -->
    <ellipse cx="50" cy="88" rx="25" ry="4.5" fill="${e.dark}" opacity="0.24"/>
    <!-- Chunky retro die-cast legs & red mecha boots -->
    <rect x="33" y="65" width="13" height="19" rx="3" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="54" y="65" width="13" height="19" rx="3" fill="${e.metal}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="30" y="76" width="17" height="10" rx="3" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="53" y="76" width="17" height="10" rx="3" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Armored cobalt mecha torso -->
    <polygon points="31,42 69,42 64,67 36,67" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Glowing golden chest V-reactor & red waist buckle -->
    <polygon points="36,48 50,58 64,48 61,44 50,52 39,44" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <rect x="44" y="61" width="12" height="6" rx="1.5" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <!-- Chunky robotic arms & rocket fists -->
    <rect x="20" y="45" width="12" height="22" rx="4" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="68" y="45" width="12" height="22" rx="4" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="20" y="60" width="12" height="9" rx="3" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <rect x="68" y="60" width="12" height="9" rx="3" fill="${e.c2}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Classic Super-Robot head helmet & golden V-fin crest -->
    <rect x="37" y="21" width="26" height="21" rx="5" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <rect x="41" y="29" width="18" height="6.5" rx="2" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
    <circle cx="46" cy="32.2" r="2" fill="${e.goldHi}"/>
    <circle cx="54" cy="32.2" r="2" fill="${e.goldHi}"/>
    <!-- Iconic golden V-crest antenna -->
    <polygon points="50,24 31,11 35,21 50,28 65,21 69,11" fill="${e.gold}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="50" cy="24" r="3" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.3"/>
    ${q(84,21,5,e)}
  `,tp_synth:e=>`
    <g transform="rotate(-14 50 52)">
      <!-- Long keytar grip neck extending left -->
      <rect x="7" y="43" width="26" height="14" rx="4" fill="${e.c1Sh}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <circle cx="15" cy="50" r="3.4" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.5"/>
      <rect x="21" y="47" width="8" height="6" rx="1.5" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="1.4"/>
      <!-- Angular 1984 Tokyo City-Pop synthesizer body -->
      <polygon points="29,34 89,34 93,68 25,68" fill="${e.c1}" stroke="${e.ink}" stroke-width="${e.sw}"/>
      <!-- Glowing cyan neon equalizer strip & LED knobs -->
      <rect x="34" y="39" width="26" height="9" rx="2" fill="${e.dark}" stroke="${e.ink}" stroke-width="${e.swS}"/>
      <rect x="37" y="44" width="3.5" height="3" fill="${e.c2}"/>
      <rect x="42" y="41.5" width="3.5" height="5.5" fill="${e.c2}"/>
      <rect x="47" y="42.5" width="3.5" height="4.5" fill="${e.goldHi}"/>
      <rect x="52" y="41" width="3.5" height="6" fill="${e.ruby}"/>
      <circle cx="69" cy="43.5" r="3.5" fill="${e.gold}" stroke="${e.ink}" stroke-width="1.4"/>
      <circle cx="79" cy="43.5" r="3.5" fill="${e.c2}" stroke="${e.ink}" stroke-width="1.4"/>
      <!-- Crisp ivory keyboard bed & black sharp keys -->
      <rect x="31" y="51" width="56" height="14" rx="2" fill="${e.cream}" stroke="${e.ink}" stroke-width="${e.swM}"/>
      <g stroke="${e.ink}" stroke-width="1.3">
        <line x1="39" y1="51" x2="39" y2="65"/>
        <line x1="47" y1="51" x2="47" y2="65"/>
        <line x1="55" y1="51" x2="55" y2="65"/>
        <line x1="63" y1="51" x2="63" y2="65"/>
        <line x1="71" y1="51" x2="71" y2="65"/>
        <line x1="79" y1="51" x2="79" y2="65"/>
      </g>
      <g fill="${e.dark}">
        <rect x="37" y="51" width="4.4" height="8" rx="1"/>
        <rect x="45" y="51" width="4.4" height="8" rx="1"/>
        <rect x="61" y="51" width="4.4" height="8" rx="1"/>
        <rect x="69" y="51" width="4.4" height="8" rx="1"/>
        <rect x="77" y="51" width="4.4" height="8" rx="1"/>
      </g>
      <!-- Specular top bevel -->
      <line x1="34" y1="36.5" x2="84" y2="36.5" stroke="${e.hi}" stroke-width="2" opacity="0.65"/>
    </g>
    ${q(78,22,5.2,e)}
    ${q(20,76,4.4,e)}
  `,tp_golden_koi:e=>`
    <!-- Sculpted emerald-jade splashing wave pedestal -->
    <path d="M16 78 C22 66 36 63 48 69 C58 62 74 64 84 78 C72 86 28 86 16 78 Z" fill="${e.sky}" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <path d="M24 76 Q36 69 48 75 Q62 68 76 76" fill="none" stroke="${e.hi}" stroke-width="2.6" opacity="0.85"/>
    <!-- Sweeping flowing golden dorsal & tail fins -->
    <path d="M62 60 C77 56 86 64 83 74 C76 70 70 72 64 68 Z" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <path d="M40 24 C51 14 66 17 70 28 C61 28 53 31 46 35 Z" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Graceful arched leaping Imperial Golden Koi body -->
    <path d="M23 56 C22 33 41 19 61 24 C75 28 79 44 68 58 C61 66 53 67 48 62 C54 55 57 46 53 40 C48 34 39 38 36 47 C34 54 31 61 23 56 Z" fill="${e.gold}"/>
    <!-- Iconic Kohaku vermilion dorsal spots -->
    <ellipse cx="45" cy="27" rx="8" ry="5" transform="rotate(-18 45 27)" fill="${e.c2}"/>
    <ellipse cx="64" cy="39" rx="7" ry="5.5" transform="rotate(28 64 39)" fill="${e.c2}"/>
    <!-- Gleaming golden scale chevrons -->
    <path d="M49 32 Q53 36 56 32 M56 41 Q60 45 63 41 M56 50 Q60 54 63 50" fill="none" stroke="${e.goldSh}" stroke-width="2"/>
    <!-- Outer koi silhouette -->
    <path d="M23 56 C22 33 41 19 61 24 C75 28 79 44 68 58 C61 66 53 67 48 62 C54 55 57 46 53 40 C48 34 39 38 36 47 C34 54 31 61 23 56 Z" fill="none" stroke="${e.ink}" stroke-width="${e.sw}"/>
    <!-- Flowing pectoral fin -->
    <path d="M35 47 C27 51 24 58 29 63 C36 61 40 55 39 49 Z" fill="${e.goldHi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <!-- Expressive koi eye & graceful dragon-like barbels -->
    <circle cx="31" cy="43" r="3.4" fill="${e.hi}" stroke="${e.ink}" stroke-width="1.6"/>
    <circle cx="30.6" cy="43" r="1.6" fill="${e.dark}"/>
    <path d="M24 52 Q16 55 14 48 M25 56 Q17 62 15 58" fill="none" stroke="${e.goldHi}" stroke-width="2.6"/>
    <path d="M24 52 Q16 55 14 48" fill="none" stroke="${e.ink}" stroke-width="1.2"/>
    <!-- Imperial pearl orb floating inside the koi's golden arch -->
    <circle cx="44" cy="52" r="6" fill="${e.hi}" stroke="${e.ink}" stroke-width="${e.swM}"/>
    <circle cx="42.5" cy="50.5" r="2" fill="${e.goldHi}"/>
    <!-- Mythic sparkles -->
    ${q(22,23,5.4,e)}
    ${q(80,22,4.8,e)}
    ${q(81,52,4.2,e)}
  `},Ci={...oa,...aa,...ia,...ra,...ta,...la,...sa,...na};function da(e,t){const i=!!t?.xray,o=ea(e,i),a=(Ci[e.id]??Ci.s_blackbox)(o);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" ${t?.size?`width="${t.size}" height="${t.size}"`:""}><g stroke-linejoin="round" stroke-linecap="round"${i?' fill-opacity="0.46"':""}>${a}</g></svg>`}const He="#2B1B12";function Je(e){return e==="akihabara"||e==="shibuya"||e==="yokohama"||e==="ginza"||e==="imperial_archive"}function R(e,t,i,o,r,a){const l=Math.max(0,Math.min(a,o/2,r/2));e.beginPath(),e.moveTo(t+l,i),e.arcTo(t+o,i,t+o,i+r,l),e.arcTo(t+o,i+r,t,i+r,l),e.arcTo(t,i+r,t,i,l),e.arcTo(t,i,t+o,i,l),e.closePath()}function ha(e){switch(e){case"akihabara":return{deckTop:"#47303C",deckBottom:"#614152",backRailFill:"#FFE4EC",chassisTop:"#592942",chassisBottom:"#331526",bumperMode:"gold",legFill:"#6B344D",legHighlight:"#8C4867",legAccent:"#F472B6",rollerFill:"#FFF1F5",rollerSpoke:"#8C4D6B",rollerHub:"#E11D63",lcdBezel:"#5E2B44",lcdTextActive:"#67E8F9"};case"shibuya":return{deckTop:"#2B3054",deckBottom:"#3D4473",backRailFill:"#E0E7FF",chassisTop:"#312E81",chassisBottom:"#1E1B4B",bumperMode:"sky",legFill:"#4338CA",legHighlight:"#6366F1",legAccent:"#38BDF8",rollerFill:"#EEF2FF",rollerSpoke:"#6366F1",rollerHub:"#38BDF8",lcdBezel:"#3730A3",lcdTextActive:"#F472B6",underGlow:"rgba(56, 189, 248, 0.24)"};case"yokohama":return{deckTop:"#223D42",deckBottom:"#31545B",backRailFill:"#CCFBF1",chassisTop:"#134E4A",chassisBottom:"#0B2F2D",bumperMode:"hazard",legFill:"#115E59",legHighlight:"#0F766E",legAccent:"#FACC15",rollerFill:"#E6FFFA",rollerSpoke:"#2C7A7B",rollerHub:"#FACC15",lcdBezel:"#155E63",lcdTextActive:"#5EEAD4"};case"ginza":return{deckTop:"#3B2820",deckBottom:"#52382D",backRailFill:"#FDE6B0",chassisTop:"#4A2419",chassisBottom:"#29120B",bumperMode:"brass",legFill:"#5C2C1D",legHighlight:"#7C3E2A",legAccent:"#F59E0B",rollerFill:"#FFF5D6",rollerSpoke:"#9C6B28",rollerHub:"#F59E0B",lcdBezel:"#572A1C",lcdTextActive:"#FDE047"};case"imperial_archive":return{deckTop:"#2C1824",deckBottom:"#422234",backRailFill:"#FECDD3",chassisTop:"#4C1027",chassisBottom:"#260613",bumperMode:"brass",legFill:"#47182B",legHighlight:"#6B2440",legAccent:"#F59E0B",rollerFill:"#FFE4E6",rollerSpoke:"#9F1239",rollerHub:"#F59E0B",lcdBezel:"#57162E",lcdTextActive:"#FFE44D",underGlow:"rgba(244, 63, 94, 0.3)"}}}function ca(e,t,i,o,r,a){switch(t){case"akihabara":ua(e,i,o,r,a);break;case"shibuya":ka(e,i,o,r,a);break;case"yokohama":fa(e,i,o,r,a);break;case"ginza":ya(e,i,o,r,a);break;case"imperial_archive":ma(e,i,o,r,a);break}}function ua(e,t,i,o,r){const a=e.createLinearGradient(0,0,0,o);a.addColorStop(0,"#F5D8C0"),a.addColorStop(.6,"#EAC2A2"),a.addColorStop(1,"#D6A47E"),e.fillStyle=a,e.fillRect(0,0,t,o+6),e.strokeStyle="rgba(130, 74, 42, 0.14)",e.lineWidth=1.4;for(let v=22;v<t;v+=26)e.beginPath(),e.moveTo(v,0),e.lineTo(v,o),e.stroke();const l=Math.min(280,Math.max(180,t*.54)),n=(t-l)/2,d=Math.max(38,o*.14),h=Math.max(92,o-d-12),c=e.createLinearGradient(0,d,0,d+h);c.addColorStop(0,"#FFE4EE"),c.addColorStop(.55,"#FFF5F8"),c.addColorStop(1,"#FFD6E6"),e.fillStyle=c,R(e,n,d,l,h,8),e.fill(),e.save(),R(e,n,d,l,h,8),e.clip();const f=["#E5B7CE","#D6A2BE","#C995B4","#DFAEC8"],y=6,k=l/y;for(let v=0;v<y;v++){const T=38+v*29%44;e.fillStyle=f[v%f.length],e.fillRect(n+v*k+3,d+h-T,k-4,T),e.fillStyle=v%2===0?"#67E8F9":"#FDE047",e.fillRect(n+v*k+7,d+h-T+8,k*.42,5)}e.strokeStyle="#6E4130",e.lineWidth=4,e.beginPath(),e.moveTo(n-6,d+24),e.quadraticCurveTo(n+42,d+18,n+76,d+34),e.moveTo(n+l+6,d+20),e.quadraticCurveTo(n+l-44,d+14,n+l-72,d+32),e.stroke();const u=(v,T,P,w)=>{e.fillStyle=w,e.beginPath(),e.arc(v,T,P,0,Math.PI*2),e.fill()};u(n+20,d+18,16,"#F9A8D4"),u(n+44,d+24,14,"#FBCFE8"),u(n+68,d+31,11,"#F472B6"),u(n+l-22,d+16,17,"#F9A8D4"),u(n+l-48,d+22,13,"#FBCFE8"),u(n+l-70,d+30,10,"#F472B6");const s=4,m=(l-14)/s;for(let v=0;v<s;v++){const T=n+7+v*m;e.fillStyle="#D4576B",R(e,T+2,d+2,m-4,24,3),e.fill(),e.strokeStyle="#6E3538",e.lineWidth=1.5,e.stroke(),e.fillStyle="#FFF8EE",e.beginPath(),e.arc(T+m/2,d+14,4.2,0,Math.PI*2),e.fill()}e.restore(),e.strokeStyle="#6E4528",e.lineWidth=4,R(e,n,d,l,h,8),e.stroke();const p=Math.min(13,Math.max(8,t*.024)),g=14;e.fillStyle="#6E4528",e.strokeStyle="#4B2D18",e.lineWidth=1.8,e.fillRect(0,g-2,p,o-g+2),e.fillRect(t-p,g-2,p,o-g+2),e.fillRect(0,0,t,g),e.fillStyle="#8F5D3A",e.fillRect(0,2,t,3.5);const B=Math.round(o*.72);e.fillStyle="rgba(138, 86, 48, 0.16)",e.fillRect(p,B,t-p*2,o-B),e.fillStyle="#8C5B38",e.fillRect(p,B,t-p*2,3);const M=n-12-p;if(M>=42){const v=Math.min(82,M-6),T=p+Math.max(4,(M-v)*.5),P=Math.max(76,d+46);e.fillStyle="#8C5B38",e.strokeStyle="#5C3420",e.lineWidth=1.6,R(e,T,P,v,6,2),e.fill(),e.stroke();const w=T+6,L=Math.min(26,v*.42),G=20;if(e.fillStyle="#E8B374",e.strokeStyle="#6E4528",e.lineWidth=1.5,R(e,w,P-G,L,G,2.5),e.fill(),e.stroke(),e.fillStyle="#FFF3C4",e.fillRect(w+L*.36,P-G,L*.28,G*.48),v>=52){const Y=T+v-16,U=P-10;e.fillStyle="#D4576B",e.strokeStyle="#6E3538",e.lineWidth=1.5,e.beginPath(),e.arc(Y,U,9.5,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#FFF6E5",e.beginPath(),e.ellipse(Y,U-1.5,5.5,4,0,0,Math.PI*2),e.fill(),e.fillStyle="#3B2318",e.beginPath(),e.arc(Y-2,U-1.5,1.2,0,Math.PI*2),e.arc(Y+2,U-1.5,1.2,0,Math.PI*2),e.fill()}const z=Math.max(P+26,B-26),ee=Math.max(40,o-z-2);if(ee>=34){e.fillStyle="#A66D46",e.strokeStyle="#5C3420",e.lineWidth=1.8,R(e,T,z,v,ee,4),e.fill(),e.stroke();const Y=3,U=(ee-10)/Y;for(let te=0;te<Y;te++){const se=z+5+te*U;e.fillStyle="#BA7F56",R(e,T+5,se,v-10,U-3.5,2),e.fill(),e.strokeStyle="#6E4528",e.lineWidth=1.2,e.stroke(),e.fillStyle="#4B2D18",R(e,T+v*.38,se+(U-3.5)*.42,v*.24,3,1.2),e.fill()}}}const b=t-(n+l)-12-p;if(b>=42){const v=Math.min(62,b-10),T=Math.min(108,Math.max(72,h*.66)),P=t-p-Math.max(5,(b-v)*.5)-v,w=Math.max(58,d+14);e.strokeStyle="#6E4528",e.lineWidth=1.5,e.beginPath(),e.moveTo(P+v*.22,w),e.lineTo(P+v*.5,w-12),e.lineTo(P+v*.78,w),e.stroke(),e.fillStyle="rgba(54, 28, 14, 0.14)",R(e,P+3,w+4,v,T,3),e.fill(),e.fillStyle="#D9B892",e.strokeStyle="#6E4528",e.lineWidth=1.8,R(e,P,w,v,T,2.5),e.fill(),e.stroke(),e.fillStyle="#FFF9EC",e.fillRect(P+5,w+9,v-10,T-18),e.fillStyle="#DC6B78",e.beginPath(),e.arc(P+v*.5,w+T*.34,Math.min(12,v*.22),0,Math.PI*2),e.fill(),e.fillStyle="#94A3B8",e.beginPath(),e.moveTo(P+7,w+T-12),e.lineTo(P+v*.44,w+T*.56),e.lineTo(P+v*.56,w+T*.56),e.lineTo(P+v-7,w+T-12),e.closePath(),e.fill(),e.fillStyle="#FFFDF9",e.beginPath(),e.moveTo(P+v*.44,w+T*.56),e.lineTo(P+v*.56,w+T*.56),e.lineTo(P+v*.63,w+T*.68),e.lineTo(P+v*.37,w+T*.68),e.closePath(),e.fill(),e.fillStyle="#C94B5A",e.fillRect(P+v-14,w+T-22,5.5,5.5),e.fillStyle="#5C3420",R(e,P-4,w-2.5,v+8,5,2),e.fill(),R(e,P-4,w+T-2.5,v+8,5,2),e.fill()}const F=e.createLinearGradient(0,r,0,i);F.addColorStop(0,"#B98055"),F.addColorStop(1,"#8C5B38"),e.fillStyle=F,e.fillRect(0,r,t,i-r)}function ka(e,t,i,o,r){const a=e.createLinearGradient(0,0,0,o);a.addColorStop(0,"#D4DDFA"),a.addColorStop(.58,"#BAC7F4"),a.addColorStop(1,"#9BAEE8"),e.fillStyle=a,e.fillRect(0,0,t,o+6);const l=Math.min(286,Math.max(182,t*.55)),n=(t-l)/2,d=Math.max(36,o*.14),h=Math.max(94,o-d-10),c=e.createLinearGradient(0,d,0,d+h);c.addColorStop(0,"#2C3061"),c.addColorStop(.55,"#464C8F"),c.addColorStop(1,"#717ABF"),e.fillStyle=c,R(e,n,d,l,h,8),e.fill(),e.save(),R(e,n,d,l,h,8),e.clip();const f=[.48,.72,.56,.82,.62,.5,.74],y=l/f.length;f.forEach((p,g)=>{const B=h*p,M=n+g*y+2,b=d+h-B;e.fillStyle=g%2===0?"#2D3554":"#3C4073",e.fillRect(M,b,y-4,B),e.fillStyle=g%3===0?"#79C7EA":g%3===1?"#E692B6":"#EED47A",e.fillRect(M+4,b+8,y-12,6),e.fillStyle="rgba(255, 255, 255, 0.28)";for(let F=b+20;F<d+h-10;F+=12)e.fillRect(M+5,F,5,5),e.fillRect(M+y-14,F,5,5)}),e.fillStyle="rgba(255, 255, 255, 0.08)",e.beginPath(),e.moveTo(n+28,d),e.lineTo(n+74,d),e.lineTo(n+34,d+h),e.lineTo(n-10,d+h),e.closePath(),e.fill(),e.restore(),e.strokeStyle="#576196",e.lineWidth=3.6,R(e,n,d,l,h,8),e.stroke();const k=(p,g,B)=>{e.fillStyle="#737EB8",e.strokeStyle="#4B5487",e.lineWidth=2,R(e,p,d+8,g,h-12,6),e.fill(),e.stroke();const M=4,b=(h-26)/M;for(let F=0;F<M;F++){const v=d+15+F*b,T=b-5;e.fillStyle="#EBEEF9",R(e,p+6,v,g-12,T,3),e.fill(),e.strokeStyle="#5A6499",e.lineWidth=1.2,e.stroke(),e.fillStyle="#9BA6D4",R(e,p+11,v+T*.42,3.5,Math.min(10,T*.4),1.5),e.fill(),e.fillStyle="#7F8BC2",e.font='800 8px "Nunito Variable", sans-serif',e.fillText(`0${B+F}`,p+18,v+T*.62),e.fillStyle=F===1?"#68C2E8":F===2?"#DF89B0":"#6CC7A2",e.beginPath(),e.arc(p+g-12,v+7,2.2,0,Math.PI*2),e.fill()}},u=n-14;if(u>=42){const p=Math.min(74,u-4);k(Math.max(8,(u-p)*.5),p,1)}const s=t-(n+l)-14;if(s>=42){const p=Math.min(74,s-4);k(t-Math.max(8,(s-p)*.5)-p,p,5)}const m=e.createLinearGradient(0,r,0,i);m.addColorStop(0,"#6B77B5"),m.addColorStop(1,"#434C82"),e.fillStyle=m,e.fillRect(0,r,t,i-r)}function fa(e,t,i,o,r){const a=e.createLinearGradient(0,0,0,o);a.addColorStop(0,"#CBECE8"),a.addColorStop(.6,"#A3DAD4"),a.addColorStop(1,"#7EC5BE"),e.fillStyle=a,e.fillRect(0,0,t,o+6),e.strokeStyle="rgba(15, 76, 76, 0.14)",e.lineWidth=2;for(let M=18;M<t;M+=22)e.beginPath(),e.moveTo(M,0),e.lineTo(M,o),e.stroke();const l=Math.min(290,Math.max(186,t*.58)),n=(t-l)/2,d=Math.max(36,o*.14),h=Math.max(96,o-d-6),c=e.createLinearGradient(0,d,0,d+h);c.addColorStop(0,"#B9E2FA"),c.addColorStop(.42,"#E8F6FE"),c.addColorStop(.44,"#4B9FC8"),c.addColorStop(1,"#327CA6"),e.fillStyle=c,R(e,n,d,l,h,8),e.fill(),e.save(),R(e,n,d,l,h,8),e.clip();const f=d+h*.44;e.fillStyle="rgba(255, 253, 246, 0.78)",e.beginPath(),e.ellipse(n+l*.24,d+18,22,7.5,0,0,Math.PI*2),e.ellipse(n+l*.31,d+15,14,6.5,0,0,Math.PI*2),e.ellipse(n+l*.77,d+23,24,7.5,0,0,Math.PI*2),e.ellipse(n+l*.84,d+20,14,6,0,0,Math.PI*2),e.fill();const y=n+l*.14;e.strokeStyle="#B85B64",e.lineWidth=2.2,e.beginPath(),e.moveTo(y-5,f),e.lineTo(y,f-36),e.lineTo(y+5,f),e.moveTo(y-8,f-32),e.lineTo(y+26,f-40),e.moveTo(y+18,f-38),e.lineTo(y+18,f-22),e.stroke(),e.fillStyle="#6B7E94",e.beginPath(),e.moveTo(n+l*.28,f),e.lineTo(n+l*.48,f-42),e.lineTo(n+l*.58,f-42),e.lineTo(n+l*.78,f),e.closePath(),e.fill(),e.fillStyle="#FFFDF6",e.beginPath(),e.moveTo(n+l*.48,f-42),e.lineTo(n+l*.58,f-42),e.lineTo(n+l*.64,f-26),e.lineTo(n+l*.53,f-30),e.lineTo(n+l*.42,f-26),e.closePath(),e.fill(),e.strokeStyle="#FFFDF6",e.lineWidth=2.6,e.beginPath(),e.moveTo(n,f-3),e.lineTo(n+l,f-3),e.stroke();const k=n+l*.3,u=n+l*.76;e.fillStyle="#FFFDF6",e.fillRect(k-3,f-32,6,32),e.fillRect(u-3,f-32,6,32),e.fillStyle="#D65A64",e.fillRect(k-3,f-32,6,4),e.fillRect(u-3,f-32,6,4),e.strokeStyle="rgba(255, 255, 255, 0.9)",e.lineWidth=1.6,e.beginPath(),e.moveTo(n,f-5),e.quadraticCurveTo(k,f-29,k,f-29),e.quadraticCurveTo(n+l*.53,f-9,u,f-29),e.quadraticCurveTo(n+l,f-5,n+l,f-5),e.stroke(),e.fillStyle="#FFFDF6",e.fillRect(n+l*.72,f+12,22,5),e.fillStyle="#D65A64",e.fillRect(n+l*.75,f+10,12,2.5),e.strokeStyle="rgba(255, 255, 255, 0.44)",e.lineWidth=1.6;for(let M=0;M<4;M++){const b=f+10+M*11;e.beginPath(),e.moveTo(n+18+M*24,b),e.lineTo(n+64+M*24,b),e.stroke()}e.restore(),e.strokeStyle="#3D7874",e.lineWidth=4,R(e,n,d,l,h,8),e.stroke();const s=Math.min(34,Math.max(24,t*.072)),m=6;e.fillStyle="#B55B63",e.strokeStyle="#6E383F",e.lineWidth=2,e.fillRect(m,0,s,o+6),e.strokeRect(m,0,s,o+6),e.fillRect(t-m-s,0,s,o+6),e.strokeRect(t-m-s,0,s,o+6);const p=m+s/2,g=Math.max(76,o*.36);if(e.fillStyle="#3D4B52",e.strokeStyle="#6E383F",e.lineWidth=1.6,R(e,p-7,g-9,14,18,4),e.fill(),e.stroke(),e.fillStyle="#FACC15",e.beginPath(),e.arc(p,g,4.5,0,Math.PI*2),e.fill(),t-(n+l)>=36){const M=t-m-s/2,b=Math.max(88,o*.44);e.fillStyle="#FFFDF6",e.strokeStyle="#6E383F",e.lineWidth=1.7,e.beginPath(),e.arc(M,b,11.5,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#D95D66",e.lineWidth=3.6,e.beginPath(),e.arc(M,b,8.2,-.35,.35),e.stroke(),e.beginPath(),e.arc(M,b,8.2,Math.PI-.35,Math.PI+.35),e.stroke(),e.fillStyle="#B55B63",e.beginPath(),e.arc(M,b,4.8,0,Math.PI*2),e.fill(),e.strokeStyle="#6E383F",e.lineWidth=1.3,e.stroke()}const B=e.createLinearGradient(0,r,0,i);B.addColorStop(0,"#5B7C82"),B.addColorStop(1,"#395257"),e.fillStyle=B,e.fillRect(0,r,t,i-r)}function ya(e,t,i,o,r){const a=e.createLinearGradient(0,0,0,o);a.addColorStop(0,"#FDF1DC"),a.addColorStop(.62,"#F2D8B0"),a.addColorStop(1,"#DFB984"),e.fillStyle=a,e.fillRect(0,0,t,o+6);const l=Math.min(296,Math.max(190,t*.6)),n=(t-l)/2,d=Math.max(38,o*.15),h=Math.max(92,o-d-8),c=e.createLinearGradient(n,d,n+l,d+h);c.addColorStop(0,"#FEF08A"),c.addColorStop(.45,"#F5C451"),c.addColorStop(1,"#D99B26"),e.fillStyle=c,R(e,n,d,l,h,6),e.fill(),e.save(),R(e,n,d,l,h,6),e.clip(),e.fillStyle="rgba(225, 29, 72, 0.25)",e.beginPath(),e.arc(n+l*.5,d+h*.42,Math.min(l,h)*.32,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 250, 224, 0.44)",R(e,n-10,d+18,l*.42,11,6),e.fill(),R(e,n+l*.62,d+26,l*.46,11,6),e.fill(),e.strokeStyle="rgba(92, 56, 30, 0.48)",e.lineWidth=3,e.beginPath(),e.moveTo(n-2,d+46),e.quadraticCurveTo(n+l*.14,d+28,n+l*.29,d+34),e.moveTo(n+l+2,d+38),e.quadraticCurveTo(n+l*.87,d+22,n+l*.74,d+28),e.stroke(),e.fillStyle="rgba(72, 92, 58, 0.42)",e.beginPath(),e.ellipse(n+l*.14,d+26,18,7,-.15,0,Math.PI*2),e.ellipse(n+l*.27,d+31,14,5.5,.1,0,Math.PI*2),e.ellipse(n+l*.86,d+22,17,6.5,.15,0,Math.PI*2),e.ellipse(n+l*.74,d+27,13,5,-.1,0,Math.PI*2),e.fill(),e.fillStyle="rgba(255, 250, 232, 0.48)",e.beginPath(),e.ellipse(n+l*.24,d+h*.78,l*.26,18,0,0,Math.PI*2),e.ellipse(n+l*.76,d+h*.72,l*.28,20,0,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(74, 36, 25, 0.32)",e.lineWidth=2;for(let k=1;k<4;k++){const u=n+l/4*k;e.beginPath(),e.moveTo(u,d),e.lineTo(u,d+h),e.stroke()}e.restore(),e.strokeStyle="#6E432C",e.lineWidth=3.6,R(e,n,d,l,h,6),e.stroke();const f=Math.min(26,Math.max(16,t*.05));e.fillStyle="#4A2419",e.fillRect(0,0,f,o+6),e.fillRect(t-f,0,f,o+6);const y=e.createLinearGradient(0,r,0,i);y.addColorStop(0,"#5C2C1D"),y.addColorStop(1,"#34160D"),e.fillStyle=y,e.fillRect(0,r,t,i-r)}function ma(e,t,i,o,r){const a=e.createLinearGradient(0,0,0,o);a.addColorStop(0,"#3D1528"),a.addColorStop(.6,"#2A0E1B"),a.addColorStop(1,"#1A0810"),e.fillStyle=a,e.fillRect(0,0,t,o+6),e.strokeStyle="rgba(245, 158, 11, 0.14)",e.lineWidth=1.4;for(let f=28;f<t;f+=36)e.beginPath(),e.moveTo(f,0),e.lineTo(f,o),e.stroke();const l=Math.min(o*.42,t*.31,138),n=t/2,d=Math.max(l+40,o*.56);e.fillStyle="#4A1E30",e.strokeStyle="#D99B38",e.lineWidth=4.5,e.beginPath(),e.arc(n,d,l,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#25151E",e.strokeStyle="#EBC36B",e.lineWidth=2.2,e.beginPath(),e.arc(n,d,l*.72,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(226, 178, 86, 0.36)",e.lineWidth=2;for(let f=0;f<8;f++){const y=f*Math.PI/4;e.beginPath(),e.moveTo(n+Math.cos(y)*l*.32,d+Math.sin(y)*l*.32),e.lineTo(n+Math.cos(y)*l*.7,d+Math.sin(y)*l*.7),e.stroke()}e.fillStyle="#B83B52",e.strokeStyle="#EBC36B",e.lineWidth=2.4,e.beginPath(),e.arc(n,d,l*.24,0,Math.PI*2),e.fill(),e.stroke();const h=Math.min(30,Math.max(18,t*.056));for(const f of[10,t-10-h])e.fillStyle="#6E283C",e.strokeStyle="#3B1520",e.lineWidth=2,e.fillRect(f,0,h,o+6),e.strokeRect(f,0,h,o+6),e.fillStyle="#D99B38",e.fillRect(f,46,h,6),e.fillRect(f,o-32,h,6);const c=e.createLinearGradient(0,r,0,i);c.addColorStop(0,"#361322"),c.addColorStop(1,"#1C0811"),e.fillStyle=c,e.fillRect(0,r,t,i-r)}function ga(e,t,i,o,r){if(e.save(),t==="akihabara")for(let a=0;a<10;a++){const l=a*1.91+.4,n=(r*(.045+a%3*.012)+l*.33)%1,d=32+n*Math.max(60,o-46),h=i*.5+Math.sin(r*.8+l*2.7)*Math.min(130,i*.34),c=Math.sin(n*Math.PI)*.68;e.save(),e.translate(h,d),e.rotate(r*.9+l),e.fillStyle=`rgba(244, 114, 182, ${c.toFixed(3)})`,e.beginPath(),e.ellipse(0,0,3.6,2,0,0,Math.PI*2),e.fill(),e.restore()}else if(t==="shibuya"){const a=Math.min(286,Math.max(182,i*.55)),l=(i-a)/2,n=Math.max(36,o*.14),d=Math.max(94,o-n-10);for(let h=0;h<6;h++){const c=h*2.3+.7,f=.3+.7*Math.sin(r*2.1+c),y=l+18+(h+.5)/6*(a-36),k=n+18+h*23%Math.max(28,d*.36);e.fillStyle=h%2===0?`rgba(103, 232, 249, ${(f*.55).toFixed(3)})`:`rgba(244, 114, 182, ${(f*.55).toFixed(3)})`,e.beginPath(),e.arc(y,k,2+f*1.1,0,Math.PI*2),e.fill()}}else if(t==="yokohama"){const l=6+Math.min(34,Math.max(24,i*.072))/2,n=Math.max(76,o*.36),d=.5+.5*Math.sin(r*3.2),h=e.createRadialGradient(l,n,1.5,l,n,11+d*5);h.addColorStop(0,`rgba(254, 240, 138, ${(.55+d*.35).toFixed(3)})`),h.addColorStop(1,"rgba(250, 204, 21, 0)"),e.fillStyle=h,e.beginPath(),e.arc(l,n,16,0,Math.PI*2),e.fill()}else if(t==="ginza")for(let a=0;a<8;a++){const l=a*2.1+.5,n=Math.pow(.5+.5*Math.sin(r*1.8+l*2.1),3);if(n<.1)continue;const d=i/2+Math.sin(l*4.2)*Math.min(125,i*.3),h=46+l*37%Math.max(60,o-72),c=2.2+n*3.8;e.fillStyle=`rgba(255, 244, 180, ${(n*.72).toFixed(3)})`,e.beginPath(),e.arc(d,h,c*.55,0,Math.PI*2),e.fill()}else if(t==="imperial_archive"){const a=Math.min(o*.42,i*.31,138),l=i/2,n=Math.max(a+40,o*.56),d=.45+.55*Math.sin(r*2.2);e.strokeStyle=`rgba(251, 113, 133, ${(.22+d*.32).toFixed(3)})`,e.lineWidth=3.8,e.beginPath(),e.arc(l,n,a+6,0,Math.PI*2),e.stroke()}e.restore()}function pa(e,t,i,o){e.save(),e.lineJoin="round",e.lineCap="round";const r=i/2,a=Math.min(204,i*.46);if(t==="akihabara"){const l=e.createLinearGradient(r,34,r,o);l.addColorStop(0,"rgba(255, 200, 140, 0.36)"),l.addColorStop(1,"rgba(255, 200, 140, 0.02)"),e.fillStyle=l,e.beginPath(),e.moveTo(r-22,34),e.lineTo(r+22,34),e.lineTo(r+a,o),e.lineTo(r-a,o),e.closePath(),e.fill(),e.strokeStyle=He,e.lineWidth=3,e.beginPath(),e.moveTo(r,0),e.lineTo(r,8),e.stroke(),e.fillStyle="#F43F5E",e.strokeStyle=He,e.lineWidth=2.4,e.beginPath(),e.ellipse(r,20,18,12.5,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#FDE68A",e.beginPath(),e.ellipse(r,20,9,8.5,0,0,Math.PI*2),e.fill(),e.fillStyle="#292524",R(e,r-10,6.5,20,4.5,2),e.fill(),R(e,r-9,30,18,4.5,2),e.fill()}else if(t==="shibuya"){const l=e.createLinearGradient(r,26,r,o);l.addColorStop(0,"rgba(56, 189, 248, 0.28)"),l.addColorStop(1,"rgba(99, 102, 241, 0.01)"),e.fillStyle=l,e.beginPath(),e.moveTo(r-52,26),e.lineTo(r+52,26),e.lineTo(r+a,o),e.lineTo(r-a,o),e.closePath(),e.fill(),e.strokeStyle=He,e.lineWidth=2.2,e.beginPath(),e.moveTo(r-42,0),e.lineTo(r-42,14),e.moveTo(r+42,0),e.lineTo(r+42,14),e.stroke(),e.fillStyle="#312E81",R(e,r-58,12,116,11,5),e.fill(),e.stroke(),e.fillStyle="#67E8F9",R(e,r-50,21,50,5.5,2.5),e.fill(),e.stroke(),e.fillStyle="#F472B6",R(e,r,21,50,5.5,2.5),e.fill(),e.stroke()}else if(t==="yokohama"){const l=e.createLinearGradient(r,28,r,o);l.addColorStop(0,"rgba(254, 249, 195, 0.34)"),l.addColorStop(1,"rgba(254, 249, 195, 0.01)"),e.fillStyle=l,e.beginPath(),e.moveTo(r-32,28),e.lineTo(r+32,28),e.lineTo(r+a,o),e.lineTo(r-a,o),e.closePath(),e.fill(),e.strokeStyle=He,e.lineWidth=3.5,e.beginPath(),e.moveTo(r,0),e.lineTo(r,10),e.stroke(),e.fillStyle="#FEF08A",e.strokeStyle=He,e.lineWidth=2,e.beginPath(),e.ellipse(r,27,22,4.5,0,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#115E59",e.strokeStyle=He,e.lineWidth=2.4,e.beginPath(),e.moveTo(r-18,9),e.lineTo(r+18,9),e.lineTo(r+34,27),e.lineTo(r-34,27),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#FACC15",e.fillRect(r-21,15,42,4.5)}else if(t==="ginza"){const l=e.createLinearGradient(r,32,r,o);l.addColorStop(0,"rgba(255, 232, 148, 0.4)"),l.addColorStop(1,"rgba(255, 232, 148, 0.01)"),e.fillStyle=l,e.beginPath(),e.moveTo(r-34,30),e.lineTo(r+34,30),e.lineTo(r+a,o),e.lineTo(r-a,o),e.closePath(),e.fill(),e.strokeStyle=He,e.lineWidth=3,e.beginPath(),e.moveTo(r,0),e.lineTo(r,9),e.stroke(),e.fillStyle="#FFF8DC",e.strokeStyle=He,e.lineWidth=2.6,R(e,r-32,9,64,21,4),e.fill(),e.stroke(),e.strokeStyle="#B45309",e.lineWidth=2.2,e.strokeRect(r-27,12,54,15),e.beginPath(),e.moveTo(r-9,12),e.lineTo(r-9,27),e.moveTo(r+9,12),e.lineTo(r+9,27),e.stroke()}else{const l=Math.min(114,i*.34),n=e.createLinearGradient(r,28,r,o);n.addColorStop(0,"rgba(251, 113, 133, 0.28)"),n.addColorStop(1,"rgba(251, 113, 133, 0.01)"),e.fillStyle=n,e.beginPath(),e.moveTo(r-l*.44,28),e.lineTo(r+l*.44,28),e.lineTo(r+a*1.06,o),e.lineTo(r-a*1.06,o),e.closePath(),e.fill(),e.fillStyle="#4C1027",e.strokeStyle=He,e.lineWidth=2.5,e.beginPath(),e.moveTo(r-l*.42,0),e.lineTo(r+l*.42,0),e.lineTo(r+l*.5,22),e.lineTo(r-l*.5,22),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#F59E0B",R(e,r-l*.4,20,l*.8,6.5,3),e.fill(),e.stroke(),e.fillStyle="#FEF3C7",e.fillRect(r-l*.34,22,l*.68,2.5)}e.restore()}function ba(e,t,i,o){if(t==="akihabara"){const r=e.createLinearGradient(0,0,0,o);r.addColorStop(0,"#F5DEC0"),r.addColorStop(.5,"#EAD0AA"),r.addColorStop(1,"#DDBB8E"),e.fillStyle=r,e.fillRect(0,0,i,o);for(let a=0;a<o;a+=40)e.fillStyle="rgba(138, 86, 46, 0.12)",e.fillRect(0,a,i,2)}else if(t==="shibuya"){const r=e.createLinearGradient(0,0,0,o);r.addColorStop(0,"#312E81"),r.addColorStop(1,"#1E1B4B"),e.fillStyle=r,e.fillRect(0,0,i,o),e.strokeStyle="rgba(103, 232, 249, 0.14)",e.lineWidth=1,e.beginPath();for(let a=28;a<i;a+=28)e.moveTo(a,0),e.lineTo(a,o);for(let a=28;a<o;a+=28)e.moveTo(0,a),e.lineTo(i,a);e.stroke()}else if(t==="yokohama"){const r=e.createLinearGradient(0,0,i,o);r.addColorStop(0,"#88C9C3"),r.addColorStop(.5,"#A7DBD6"),r.addColorStop(1,"#6EB4AE"),e.fillStyle=r,e.fillRect(0,0,i,o),e.fillStyle="rgba(255, 255, 255, 0.14)",e.beginPath(),e.moveTo(i*.18,0),e.lineTo(i*.44,0),e.lineTo(i*.12,o),e.lineTo(-i*.1,o),e.closePath(),e.fill()}else if(t==="ginza"){const r=e.createRadialGradient(i/2,o/2,20,i/2,o/2,Math.max(i,o)*.7);r.addColorStop(0,"#7C2D12"),r.addColorStop(1,"#431407"),e.fillStyle=r,e.fillRect(0,0,i,o)}else{const r=e.createRadialGradient(i/2,o/2,20,i/2,o/2,Math.max(i,o)*.7);r.addColorStop(0,"#6B1330"),r.addColorStop(1,"#2D0714"),e.fillStyle=r,e.fillRect(0,0,i,o),e.strokeStyle="rgba(245, 158, 11, 0.12)",e.lineWidth=1,e.beginPath();for(let a=32;a<i;a+=32)e.moveTo(a,0),e.lineTo(a,o);for(let a=32;a<o;a+=32)e.moveTo(0,a),e.lineTo(i,a);e.stroke()}}function $a(e){let t="";switch(e){case"akihabara":t=`
        <defs>
          <linearGradient id="trCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFE0A3" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#FFE0A3" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Shoji storefront window with soft sakura petals -->
        <rect x="74" y="52" width="212" height="104" rx="6" fill="#FFF4F7" fill-opacity="0.72" stroke="#9C5A3C" stroke-width="2.4"/>
        <line x1="144" y1="52" x2="144" y2="156" stroke="#B67758" stroke-width="1.8" opacity="0.6"/>
        <line x1="216" y1="52" x2="216" y2="156" stroke="#B67758" stroke-width="1.8" opacity="0.6"/>
        <line x1="74" y1="104" x2="286" y2="104" stroke="#B67758" stroke-width="1.6" opacity="0.5"/>
        <circle cx="96" cy="70" r="14" fill="#F9A8D4" opacity="0.55"/>
        <circle cx="264" cy="72" r="14" fill="#F9A8D4" opacity="0.55"/>
        <!-- Crimson Noren top curtains -->
        <rect x="82" y="54" width="44" height="18" rx="2" fill="#E11D48" opacity="0.72"/>
        <rect x="132" y="54" width="44" height="18" rx="2" fill="#E11D48" opacity="0.72"/>
        <rect x="184" y="54" width="44" height="18" rx="2" fill="#E11D48" opacity="0.72"/>
        <rect x="234" y="54" width="44" height="18" rx="2" fill="#E11D48" opacity="0.72"/>
        <!-- Glowing Chochin paper lantern overhead -->
        <polygon points="154,30 206,30 344,420 16,420" fill="url(#trCone)"/>
        <g>
          <line x1="180" y1="-8" x2="180" y2="8" stroke="#2B1B12" stroke-width="3"/>
          <ellipse cx="180" cy="19" rx="18" ry="12" fill="#F43F5E" stroke="#2B1B12" stroke-width="2.4"/>
          <ellipse cx="180" cy="19" rx="9" ry="8" fill="#FDE68A"/>
          <rect x="170" y="6" width="20" height="4.5" rx="2" fill="#292524"/>
          <rect x="171" y="29" width="18" height="4.5" rx="2" fill="#292524"/>
        </g>
      `;break;case"shibuya":t=`
        <defs>
          <linearGradient id="trCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#67E8F9" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#67E8F9" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Shibuya twilight skyline window behind counter -->
        <rect x="64" y="48" width="232" height="122" rx="8" fill="#312E81" fill-opacity="0.22" stroke="#4F46E5" stroke-width="2.2"/>
        <rect x="76" y="114" width="32" height="56" fill="#6366F1" opacity="0.32"/>
        <rect x="114" y="96" width="38" height="74" fill="#4F46E5" opacity="0.32"/>
        <rect x="158" y="122" width="42" height="48" fill="#6366F1" opacity="0.32"/>
        <rect x="206" y="102" width="36" height="68" fill="#4F46E5" opacity="0.32"/>
        <rect x="248" y="118" width="38" height="52" fill="#6366F1" opacity="0.32"/>
        <rect x="120" y="104" width="24" height="5" rx="2" fill="#38BDF8" opacity="0.65"/>
        <rect x="212" y="110" width="24" height="5" rx="2" fill="#F472B6" opacity="0.65"/>
        <!-- Dual-tone cyan-magenta Shibuya LED bar -->
        <polygon points="126,28 234,28 348,420 12,420" fill="url(#trCone)"/>
        <g>
          <line x1="138" y1="-8" x2="138" y2="15" stroke="#2B1B12" stroke-width="2.2"/>
          <line x1="222" y1="-8" x2="222" y2="15" stroke="#2B1B12" stroke-width="2.2"/>
          <rect x="122" y="13" width="116" height="10" rx="5" fill="#312E81" stroke="#2B1B12" stroke-width="2.4"/>
          <rect x="130" y="21.5" width="50" height="5.5" rx="2.5" fill="#67E8F9" stroke="#2B1B12" stroke-width="1.6"/>
          <rect x="180" y="21.5" width="50" height="5.5" rx="2.5" fill="#F472B6" stroke="#2B1B12" stroke-width="1.6"/>
        </g>
      `;break;case"yokohama":t=`
        <defs>
          <linearGradient id="trCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FEF9C3" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#FEF9C3" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Flanking crimson maritime steel girders -->
        <rect x="10" y="-8" width="18" height="480" fill="#BE123C" opacity="0.28" stroke="#881337" stroke-width="1.6"/>
        <rect x="332" y="-8" width="18" height="480" fill="#BE123C" opacity="0.28" stroke="#881337" stroke-width="1.6"/>
        <!-- Harbor window overlooking Rainbow Bridge -->
        <rect x="70" y="54" width="220" height="72" rx="6" fill="#E0F2FE" fill-opacity="0.72" stroke="#0F766E" stroke-width="2.2"/>
        <rect x="70" y="96" width="220" height="30" fill="#0284C7" opacity="0.24"/>
        <line x1="70" y1="95" x2="290" y2="95" stroke="#FFFDF6" stroke-width="2.5"/>
        <rect x="128" y="76" width="5" height="20" fill="#FFFDF6"/>
        <rect x="226" y="76" width="5" height="20" fill="#FFFDF6"/>
        <!-- Maritime teal floodlight -->
        <polygon points="146,27 214,27 344,420 16,420" fill="url(#trCone)"/>
        <g>
          <rect x="174.5" y="-8" width="11" height="18" fill="#134E4A" stroke="#2B1B12" stroke-width="2.2"/>
          <polygon points="162,9 198,9 216,27 144,27" fill="#115E59" stroke="#2B1B12" stroke-width="2.6" stroke-linejoin="round"/>
          <rect x="158" y="15.5" width="44" height="4.5" fill="#FACC15"/>
        </g>
      `;break;case"ginza":t=`
        <defs>
          <linearGradient id="trCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFE68C" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#FFE68C" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Golden folding Byobu screen frame behind counter -->
        <rect x="64" y="52" width="232" height="132" rx="6" fill="#FDE68A" fill-opacity="0.58" stroke="#5C2C1D" stroke-width="3"/>
        <circle cx="180" cy="112" r="36" fill="#E11D48" opacity="0.22"/>
        <line x1="122" y1="52" x2="122" y2="184" stroke="#7C3E2A" stroke-width="1.6" opacity="0.4"/>
        <line x1="180" y1="52" x2="180" y2="184" stroke="#7C3E2A" stroke-width="1.6" opacity="0.4"/>
        <line x1="238" y1="52" x2="238" y2="184" stroke="#7C3E2A" stroke-width="1.6" opacity="0.4"/>
        <!-- Gilded Japanese wooden frame lantern chandelier -->
        <polygon points="144,28 216,28 346,420 14,420" fill="url(#trCone)"/>
        <g>
          <line x1="180" y1="-8" x2="180" y2="10" stroke="#2B1B12" stroke-width="3.2"/>
          <rect x="148" y="9" width="64" height="20" rx="4" fill="#FFF8DC" stroke="#2B1B12" stroke-width="2.5"/>
          <rect x="153" y="12" width="54" height="14" fill="none" stroke="#B45309" stroke-width="2"/>
          <line x1="171" y1="12" x2="171" y2="26" stroke="#B45309" stroke-width="1.8"/>
          <line x1="189" y1="12" x2="189" y2="26" stroke="#B45309" stroke-width="1.8"/>
        </g>
      `;break;case"imperial_archive":t=`
        <defs>
          <linearGradient id="trCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FB7185" stop-opacity="0.25"/>
            <stop offset="100%" stop-color="#FB7185" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Crimson & gold Imperial Archive columns -->
        <rect x="10" y="-8" width="18" height="480" fill="#881337" opacity="0.28" stroke="#4C0519" stroke-width="1.6"/>
        <rect x="332" y="-8" width="18" height="480" fill="#881337" opacity="0.28" stroke="#4C0519" stroke-width="1.6"/>
        <!-- Circular Imperial Crest Vault Seal panel -->
        <circle cx="180" cy="112" r="56" fill="#4C1027" fill-opacity="0.24" stroke="#D97706" stroke-width="3"/>
        <circle cx="180" cy="112" r="38" fill="none" stroke="#F59E0B" stroke-width="2" opacity="0.7"/>
        <circle cx="180" cy="112" r="14" fill="#E11D48" opacity="0.45"/>
        <!-- Imperial scanner bar -->
        <polygon points="132,26 228,26 346,420 14,420" fill="url(#trCone)"/>
        <g>
          <polygon points="134,-6 226,-6 234,21 126,21" fill="#4C1027" stroke="#2B1B12" stroke-width="2.5" stroke-linejoin="round"/>
          <rect x="136" y="19" width="88" height="6.5" rx="3" fill="#F59E0B" stroke="#2B1B12" stroke-width="1.9"/>
          <rect x="142" y="21" width="76" height="2.4" rx="1" fill="#FEF3C7"/>
        </g>
      `;break}return`<svg class="trade-bg-svg" viewBox="0 0 360 280" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${t}</svg>`}const Te="#2B1B12";function wa(e){if(Je(e))return ha(e);switch(e){case"garage":return{deckTop:"#4A403A",deckBottom:"#61544B",backRailFill:"#E8DCC8",chassisTop:"#56473F",chassisBottom:"#332823",bumperMode:"gold",legFill:"#6B5240",legHighlight:"#8A6B54",rollerFill:"#FFF3D6",rollerSpoke:"#7A685C",rollerHub:"#FF8C1A",lcdBezel:"#5E4F46",lcdTextActive:"#42E879"};case"pickup":return{deckTop:"#3A4754",deckBottom:"#4E6070",backRailFill:"#EAF5FC",chassisTop:"#365878",chassisBottom:"#21384F",bumperMode:"sky",legFill:"#C5D8E8",legHighlight:"#E6F2FA",legAccent:"#0A92E6",rollerFill:"#F4FAFF",rollerSpoke:"#6E8CA6",rollerHub:"#38BDF8",lcdBezel:"#40607D",lcdTextActive:"#5EEAD4"};case"customs":return{deckTop:"#323A4A",deckBottom:"#465166",backRailFill:"#CBD5E1",chassisTop:"#374258",chassisBottom:"#1F2636",bumperMode:"hazard",legFill:"#4C5A70",legHighlight:"#6B7C96",legAccent:"#F59E0B",rollerFill:"#E2E8F0",rollerSpoke:"#52627A",rollerHub:"#FACC15",lcdBezel:"#435068",lcdTextActive:"#A3E635"};case"auction_house":return{deckTop:"#4D2136",deckBottom:"#692E4A",backRailFill:"#F6DFAD",chassisTop:"#632642",chassisBottom:"#3B1226",bumperMode:"brass",legFill:"#5E243B",legHighlight:"#7D3552",legAccent:"#F2C96B",rollerFill:"#FFF1CC",rollerSpoke:"#9C7338",rollerHub:"#F59E0B",lcdBezel:"#6B2E48",lcdTextActive:"#FDE047"};case"secret_vault":return{deckTop:"#1D332E",deckBottom:"#2A4A42",backRailFill:"#86B8A8",chassisTop:"#213F38",chassisBottom:"#112420",bumperMode:"neon",legFill:"#2F4D46",legHighlight:"#487066",legAccent:"#34D399",rollerFill:"#D1FAE5",rollerSpoke:"#2C6355",rollerHub:"#10B981",lcdBezel:"#274A41",lcdTextActive:"#34D399",underGlow:"rgba(52, 211, 153, 0.34)"}}}class Sa{constructor(){S(this,"cacheCanvas",null);S(this,"cacheKey","")}invalidate(){this.cacheKey=""}draw(t,i,o,r,a,l,n){const d=Math.round(o),h=Math.round(r),c=Math.round(l),f=Math.round(n),y=`${i}|${Ni()}|${d}|${h}|${a}|${c}|${f}`;if(!this.cacheCanvas||this.cacheKey!==y){this.cacheCanvas=this.cacheCanvas||document.createElement("canvas"),this.cacheCanvas.width=Math.max(1,Math.round(d*a)),this.cacheCanvas.height=Math.max(1,Math.round(h*a));const k=this.cacheCanvas.getContext("2d");k&&(k.save(),k.scale(a,a),k.clearRect(0,0,d,h),Ca(k,i,d,h,c,f),k.restore()),this.cacheKey=y}t.drawImage(this.cacheCanvas,0,0,o,r)}}function Ca(e,t,i,o,r,a){switch(e.save(),e.lineJoin="round",e.lineCap="round",t){case"garage":Ta(e,i,o,r,a);break;case"pickup":Ma(e,i,o,r,a);break;case"customs":va(e,i,o,r,a);break;case"auction_house":Pa(e,i,o,r,a);break;case"secret_vault":Ba(e,i,o,r,a);break;default:Je(t)&&ca(e,t,i,o,r,a);break}const l=e.createRadialGradient(i/2,r*.56,Math.min(i,r)*.28,i/2,r*.54,Math.max(i,o)*.78);l.addColorStop(0,"rgba(0, 0, 0, 0)"),l.addColorStop(1,t==="secret_vault"||t==="auction_house"||t==="imperial_archive"?"rgba(18, 10, 14, 0.24)":"rgba(43, 27, 18, 0.14)"),e.fillStyle=l,e.fillRect(0,0,i,o),e.restore()}function Ta(e,t,i,o,r){const a="#6E4528",l="rgba(72, 40, 20, 0.44)",n=e.createLinearGradient(0,0,0,o);n.addColorStop(0,"#D7B98E"),n.addColorStop(.58,"#CEAB7C"),n.addColorStop(1,"#BE9666"),e.fillStyle=n,e.fillRect(0,0,t,o),e.fillStyle="rgba(255, 248, 232, 0.08)";for(let D=18;D<t;D+=46)e.fillRect(D,0,20,o);const d=Math.round(o*.58),h=o-d;e.fillStyle="#A65B3B",e.fillRect(0,d,t,h);const c=16,f=36,y=["#C4754F","#BA6B45","#CD8059","#B2633E"];for(let D=0;d+D*c<o;D++){const N=d+D*c,O=D%2*(f*.5);for(let Z=-1;Z*f+O<t+f;Z++){const oe=Z*f+O;e.fillStyle=y[Math.abs(Z*3+D*5)%y.length],e.fillRect(oe+1.4,N+1.4,f-2.8,c-2.8)}}e.fillStyle="rgba(54, 28, 14, 0.18)",e.fillRect(0,d+3,t,5),e.fillStyle="#865330",e.fillRect(0,d-7,t,9),e.fillStyle="#B0764B",e.fillRect(0,d-7,t,3),e.fillStyle=l,e.fillRect(0,d-7,t,1.8),e.fillRect(0,d+2,t,1.8);const k=Math.min(322,Math.max(210,t*.58)),u=(t-k)/2,s=Math.max(54,o*.19),m=o-s,p=Math.min(72,Math.max(44,m*.25)),g=s+p,B=o-g;e.fillStyle="#8E5832",e.strokeStyle=a,e.lineWidth=2.4,R(e,u-11,s-9,k+22,m+12,7),e.fill(),e.stroke(),e.save(),e.beginPath(),e.rect(u,s,k,m),e.clip();const M=e.createLinearGradient(0,g,0,o);M.addColorStop(0,"#D4EEFF"),M.addColorStop(.48,"#EEF8FF"),M.addColorStop(.76,"#FFF7DF"),M.addColorStop(1,"#F3E7CC"),e.fillStyle=M,e.fillRect(u,s,k,m),e.fillStyle="rgba(255, 255, 255, 0.88)";const b=g+B*.22;e.beginPath(),e.arc(u+k*.24,b,15,0,Math.PI*2),e.arc(u+k*.31,b-5,19,0,Math.PI*2),e.arc(u+k*.39,b,14,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(u+k*.72,b+8,12,0,Math.PI*2),e.arc(u+k*.78,b+4,15,0,Math.PI*2),e.arc(u+k*.84,b+9,11,0,Math.PI*2),e.fill();const F=g+B*.74;e.fillStyle="#BFE0A4",e.beginPath(),e.moveTo(u-10,o),e.lineTo(u-10,F-12),e.quadraticCurveTo(u+k*.28,F-38,u+k*.56,F-16),e.quadraticCurveTo(u+k*.82,F-34,u+k+10,F-10),e.lineTo(u+k+10,o),e.closePath(),e.fill(),e.fillStyle="#CFE9B3",e.beginPath(),e.moveTo(u-10,o),e.lineTo(u-10,F+2),e.quadraticCurveTo(u+k*.45,F-16,u+k+10,F+4),e.lineTo(u+k+10,o),e.closePath(),e.fill();const v=g+B*.78,T=(D,N,O,Z,oe)=>{e.fillStyle="#A68360",e.fillRect(D-O*.16,N-O*.2,O*.32,O*.72),e.fillStyle=Z,e.beginPath(),e.arc(D-O*.45,N-O*.3,O*.68,0,Math.PI*2),e.arc(D+O*.45,N-O*.26,O*.64,0,Math.PI*2),e.fill(),e.fillStyle=oe,e.beginPath(),e.arc(D,N-O*.7,O*.76,0,Math.PI*2),e.fill()},P=(D,N,O,Z,oe)=>{e.fillStyle="#FFF8E8",e.strokeStyle="rgba(130, 102, 74, 0.48)",e.lineWidth=1.5,R(e,D,N-Z,O,Z,3),e.fill(),e.stroke(),e.fillStyle=oe,e.beginPath(),e.moveTo(D-6,N-Z+2),e.lineTo(D+O/2,N-Z-Z*.52),e.lineTo(D+O+6,N-Z+2),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#C9E9FA",e.fillRect(D+O*.2,N-Z*.68,O*.22,Z*.32),e.fillRect(D+O*.58,N-Z*.68,O*.22,Z*.32)};T(u+k*.08,v-6,17,"#89C474","#9FD687"),P(u+k*.14,v-2,Math.min(54,k*.18),32,"#E69B6A"),T(u+k*.36,v-4,14,"#7FB96A","#94CC7D"),P(u+k*.72,v-2,Math.min(50,k*.17),30,"#82B5D9"),T(u+k*.92,v-7,18,"#85BF70","#9BD484");const w=v-8,L=22;e.fillStyle="#EFE2C6",e.strokeStyle="rgba(138, 108, 76, 0.38)",e.lineWidth=1.2;for(let D=u-2;D<u+k+4;D+=14)e.beginPath(),e.moveTo(D,w+L),e.lineTo(D,w+4),e.lineTo(D+5.5,w),e.lineTo(D+11,w+4),e.lineTo(D+11,w+L),e.closePath(),e.fill(),e.stroke();e.fillStyle="#E0CFAF",e.fillRect(u,w+8,k,3.5),e.fillRect(u,w+16,k,3.5);const G=w+L-2,z=e.createLinearGradient(0,G,0,o);z.addColorStop(0,"#EFE4CA"),z.addColorStop(1,"#DFD2B6"),e.fillStyle=z,e.fillRect(u,G,k,o-G);const ee=e.createRadialGradient(t/2,g+B*.56,18,t/2,g+B*.54,k*.62);ee.addColorStop(0,"rgba(255, 252, 240, 0.36)"),ee.addColorStop(1,"rgba(255, 252, 240, 0.08)"),e.fillStyle=ee,e.fillRect(u,g,k,B),e.fillStyle="#6D7682",e.fillRect(u,s,5.5,m),e.fillRect(u+k-5.5,s,5.5,m);const Y=e.createLinearGradient(0,g,0,g+20);Y.addColorStop(0,"rgba(43, 27, 18, 0.28)"),Y.addColorStop(1,"rgba(43, 27, 18, 0)"),e.fillStyle=Y,e.fillRect(u,g,k,20);const U=e.createLinearGradient(0,s,0,g);U.addColorStop(0,"#D9C8AA"),U.addColorStop(.55,"#EFE2C9"),U.addColorStop(1,"#DFCEB0"),e.fillStyle=U,e.fillRect(u,s,k,p);const te=Math.max(15,p/3.2);for(let D=s+te;D<g-6;D+=te)e.fillStyle="rgba(110, 69, 40, 0.24)",e.fillRect(u+5,D,k-10,2.4),e.fillStyle="rgba(255, 252, 242, 0.5)",e.fillRect(u+5,D+2.4,k-10,1.8);e.fillStyle="#4A382E",e.fillRect(u,g-6,k,6),e.fillStyle="#8F9AA6",e.strokeStyle=a,e.lineWidth=1.6,R(e,t/2-18,g-13,36,7,3),e.fill(),e.stroke();const se=e.createLinearGradient(0,s,0,s+14);se.addColorStop(0,"rgba(54, 28, 14, 0.28)"),se.addColorStop(1,"rgba(54, 28, 14, 0)"),e.fillStyle=se,e.fillRect(u,s,k,14),e.restore(),e.strokeStyle=a,e.lineWidth=2.4,e.strokeRect(u,s,k,m);const j=Math.min(14,Math.max(9,t*.026)),I=15;e.fillStyle="#7D4B28",e.strokeStyle="#532F16",e.lineWidth=2,e.fillRect(0,I-2,j,o-I+2),e.strokeRect(0,I-2,j,o-I+2),e.fillRect(t-j,I-2,j,o-I+2),e.strokeRect(t-j,I-2,j,o-I+2);const X=Math.min(54,Math.max(32,u-j+10));if(X>=28)for(const D of[-1,1])e.save(),D===1&&(e.translate(t,0),e.scale(-1,1)),e.fillStyle="#8F5A34",e.strokeStyle="#532F16",e.lineWidth=2,e.beginPath(),e.moveTo(j,I+X),e.lineTo(j+X,I),e.lineTo(j+X-14,I),e.lineTo(j,I+X-14),e.closePath(),e.fill(),e.stroke(),e.restore();e.fillStyle="#7D4B28",e.fillRect(0,0,t,I),e.fillStyle="#A36B42",e.fillRect(0,2,t,4),e.fillStyle="#532F16",e.fillRect(0,I-2.5,t,2.5);const Q=u-11-j,le=t-(u+k+11)-j;if(Q>=46&&o>140){const D=Math.min(98,Q-10),N=Math.min(114,Math.max(70,d-76)),O=j+Math.max(5,(Q-D)*.5),Z=Math.max(66,Math.min(d-N-16,o*.22));e.fillStyle="rgba(54, 28, 14, 0.16)",R(e,O+4,Z+5,D,N,7),e.fill(),e.fillStyle="#99653D",e.strokeStyle=a,e.lineWidth=2.1,R(e,O,Z,D,N,7),e.fill(),e.stroke(),e.fillStyle="#DBB080",R(e,O+4.5,Z+4.5,D-9,N-9,4),e.fill(),e.fillStyle="rgba(92, 56, 30, 0.28)";for(let ye=O+12;ye<O+D-8;ye+=12)for(let Pe=Z+12;Pe<Z+N-8;Pe+=12)e.beginPath(),e.arc(ye,Pe,1.35,0,Math.PI*2),e.fill();const oe=O+D*.27,ve=O+D*.55,Ke=O+D*.8,$e=Z+15,Oe=Math.min(68,N-30);e.strokeStyle="#536270",e.lineWidth=6.2,e.beginPath(),e.moveTo(oe,$e+9),e.lineTo(oe,$e+Oe-6),e.stroke(),e.fillStyle="#536270",e.beginPath(),e.arc(oe,$e+8,7.8,.35,Math.PI*2-.35),e.fill(),e.fillStyle="#DBB080",e.beginPath(),e.arc(oe,$e+4.5,3.6,0,Math.PI*2),e.fill();const fe=Math.max(20,Oe*.38);if(e.fillStyle="#EE7A2E",R(e,ve-5,$e+2,10,fe,4),e.fill(),e.strokeStyle=a,e.lineWidth=1.6,e.stroke(),e.strokeStyle="#536270",e.lineWidth=3.4,e.beginPath(),e.moveTo(ve,$e+2+fe),e.lineTo(ve,$e+Oe-2),e.stroke(),D>=62&&(e.fillStyle="#F7CD46",R(e,Ke-5.5,$e+10,11,Math.max(24,Oe*.46),4),e.fill(),e.strokeStyle=a,e.lineWidth=1.6,e.stroke(),e.fillStyle="#536270",e.fillRect(Ke-2.2,$e+16,4.4,9)),o-d>82){const ye=d+Math.min(54,(o-d)*.42);e.fillStyle="rgba(54, 28, 14, 0.18)",e.fillRect(O+2,ye+7,D-4,4),e.fillStyle="#9E683E",e.strokeStyle=a,e.lineWidth=1.9,R(e,O,ye,D,8,2.5),e.fill(),e.stroke();const Pe=Math.min(26,D*.34),Ue=30;e.fillStyle="#5BA2C4",e.strokeStyle=a,e.lineWidth=1.9,R(e,O+6,ye-Ue,Pe,Ue,4),e.fill(),e.stroke(),e.fillStyle="#E8F6FC",e.fillRect(O+8,ye-Ue+9,Pe-4,9);const Bt=Math.min(36,D-Pe-16);Bt>=18&&je(e,O+D-Bt-5,ye-24,Bt,24,"#E0AC76","#FFE44D",a)}}if(le>=46&&o>140){const D=Math.min(104,le-10),N=t-j-Math.max(5,(le-D)*.5)-D,O=Math.max(d-10,o*.54),Z=o-O,oe=Math.max(96,Math.min(O-52,o*.34));if(O-oe>=46){e.fillStyle="rgba(54, 28, 14, 0.16)",e.fillRect(N+2,oe+7,D-4,4),e.fillStyle="#9E683E",e.strokeStyle=a,e.lineWidth=1.9,R(e,N,oe,D,8,2.5),e.fill(),e.stroke();const fe=Math.min(11.5,D*.135),ye=Math.min(44,Math.max(22,D-fe*2-18));je(e,N+6,oe-28,ye,28,"#DFAA75","#F7D75C",a);const Pe=N+D-fe-6,Ue=oe-fe-1;e.beginPath(),e.arc(Pe,Ue,fe,0,Math.PI*2),e.fillStyle="#F7D75C",e.fill(),e.strokeStyle=a,e.lineWidth=1.9,e.stroke(),e.beginPath(),e.arc(Pe,Ue,fe*.44,0,Math.PI*2),e.fillStyle="#D7B98E",e.fill(),e.stroke()}e.fillStyle="rgba(54, 28, 14, 0.2)",R(e,N+4,O+4,D,Z,5),e.fill();const ve=e.createLinearGradient(N,O,N+D,O);ve.addColorStop(0,"#DE5252"),ve.addColorStop(.75,"#CA3F3F"),ve.addColorStop(1,"#B33232"),e.fillStyle=ve,e.strokeStyle="#5E2020",e.lineWidth=2.1,R(e,N,O,D,Z+6,5),e.fill(),e.stroke(),e.fillStyle="#D9A773",e.strokeStyle=a,e.lineWidth=2,R(e,N-3,O-5,D+6,9,3),e.fill(),e.stroke();const Ke=O+11,$e=Math.max(24,(Z-16)/4);for(let fe=Ke;fe<o-14;fe+=$e){const ye=Math.min(20,$e-6);e.fillStyle="#B83636",e.strokeStyle="#6B2424",e.lineWidth=1.5,R(e,N+7,fe,D-14,ye,2.5),e.fill(),e.stroke(),e.fillStyle="#F2EFE9",R(e,N+D*.28,fe+4,D*.44,4,2),e.fill()}const Oe=Math.min(46,D*.56);je(e,N+(D-Oe)/2,O-31,Oe,26,"#E09A6D","#EF7B88",a)}const H=i-r;if(H>4){const D=e.createLinearGradient(0,r,0,i);D.addColorStop(0,"#AEA196"),D.addColorStop(.32,"#C4B7AA"),D.addColorStop(1,"#ACA092"),e.fillStyle=D,e.fillRect(0,r,t,H);const N=e.createLinearGradient(0,r,0,i);N.addColorStop(0,"rgba(255, 246, 206, 0.36)"),N.addColorStop(1,"rgba(255, 246, 206, 0.14)"),e.fillStyle=N,e.beginPath(),e.moveTo(u+6,r),e.lineTo(u+k-6,r),e.lineTo(Math.min(t-8,u+k+42),i),e.lineTo(Math.max(8,u-42),i),e.closePath(),e.fill(),e.strokeStyle="rgba(72, 44, 24, 0.14)",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,r+H*.36),e.lineTo(t,r+H*.36),e.moveTo(t*.32,r),e.lineTo(t*.24,i),e.moveTo(t*.68,r),e.lineTo(t*.76,i),e.stroke();const O=e.createLinearGradient(0,r,0,r+Math.min(24,H*.5));O.addColorStop(0,"rgba(43, 27, 18, 0.24)"),O.addColorStop(1,"rgba(43, 27, 18, 0)"),e.fillStyle=O,e.fillRect(0,r,t,Math.min(24,H*.5))}}function Ma(e,t,i,o,r){const a="#4C7A9C",l=e.createLinearGradient(0,0,0,o);l.addColorStop(0,"#E3F3FC"),l.addColorStop(.6,"#CFEAF9"),l.addColorStop(1,"#BADFF4"),e.fillStyle=l,e.fillRect(0,0,t,o),e.fillStyle="rgba(255, 255, 255, 0.22)";for(let B=24;B<t;B+=64)e.fillRect(B,0,2,o);const n=Math.round(o*.74);e.fillStyle="#EEF7FC",e.fillRect(0,n,t,o-n),e.fillStyle="#D6A46E",e.fillRect(0,n-5,t,6),e.fillStyle="rgba(76, 122, 156, 0.35)",e.fillRect(0,n-5,t,1.5),e.fillRect(0,n+1,t,1.4);const d=Math.min(326,Math.max(206,t*.59)),h=(t-d)/2,c=Math.max(66,o*.2),f=Math.max(96,n-c-6);e.fillStyle="#0A92E6",e.strokeStyle=a,e.lineWidth=2.2,R(e,h-8,c-27,d+16,28,7),e.fill(),e.stroke(),e.fillStyle="rgba(255, 255, 255, 0.24)",e.fillRect(h+4,c-24,d-8,6),je(e,h+6,c-21,18,15,"#F2B46E","#FFE44D",a),e.fillStyle="#FFFDF6",e.font="900 12.5px ui-rounded, system-ui, sans-serif",e.textAlign="right",e.textBaseline="middle",e.fillText("№ 07",h+d-6,c-13),e.save(),R(e,h,c,d,f,5),e.clip();const y=e.createLinearGradient(0,c,0,c+f);y.addColorStop(0,"#F0FAFF"),y.addColorStop(.65,"#CEECFD"),y.addColorStop(1,"#BCE2FA"),e.fillStyle=y,e.fillRect(h,c,d,f),e.fillStyle="rgba(255, 255, 255, 0.85)",e.beginPath(),e.arc(h+d*.28,c+f*.26,12,0,Math.PI*2),e.arc(h+d*.34,c+f*.23,15,0,Math.PI*2),e.arc(h+d*.41,c+f*.27,11,0,Math.PI*2),e.fill();const k=c+f,u=[[.02,.16,.42,"#B6D9EE"],[.16,.15,.56,"#A3CEEA"],[.3,.18,.36,"#BCE0F4"],[.48,.16,.48,"#A6D1EC"],[.64,.19,.6,"#96C5E5"],[.82,.18,.4,"#B2D7EE"]];for(const[B,M,b,F]of u){const v=h+d*B,T=d*M,P=f*b;e.fillStyle=F,e.fillRect(v,k-P,T,P),e.fillStyle="rgba(255, 253, 245, 0.55)";for(let w=k-P+7;w<k-12;w+=11)for(let L=v+5;L<v+T-7;L+=9)e.fillRect(L,w,4,5)}e.fillStyle="#9AD5BC";for(const B of[.1,.22,.72,.88])e.beginPath(),e.arc(h+d*B,k-4,14,0,Math.PI*2),e.fill();e.fillStyle="rgba(255, 255, 255, 0.34)",e.beginPath(),e.moveTo(h+d*.14,c),e.lineTo(h+d*.26,c),e.lineTo(h+d*.06,c+f),e.lineTo(h-d*.04,c+f),e.closePath(),e.fill(),e.beginPath(),e.moveTo(h+d*.31,c),e.lineTo(h+d*.36,c),e.lineTo(h+d*.16,c+f),e.lineTo(h+d*.11,c+f),e.closePath(),e.fill(),e.strokeStyle="rgba(76, 122, 156, 0.45)",e.lineWidth=2.4,e.beginPath(),e.moveTo(h+d*.33,c),e.lineTo(h+d*.33,c+f),e.moveTo(h+d*.67,c),e.lineTo(h+d*.67,c+f),e.stroke(),e.restore(),e.strokeStyle=a,e.lineWidth=2.2,R(e,h,c,d,f,5),e.stroke(),e.fillStyle="#E0B482",R(e,h-6,c+f-2,d+12,8,3),e.fill(),e.stroke();const s=h-14,m=t-(h+d)-14,p=(B,M,b,F)=>{const v=o-b;e.fillStyle="#F7FBFE",e.strokeStyle=a,e.lineWidth=2.1,R(e,B,b,M,v+4,6),e.fill(),e.stroke(),e.fillStyle="#D5E9F6",e.fillRect(B+5,b+5,M-10,v-5);const T=v>150?3:2,P=v/T,w=[["#E5B27C","#F7D75C"],["#9AD6F5","#0A92E6"],["#E6A290","#F4728A"],["#DEC08D","#8AC98E"]];for(let L=0;L<T;L++){const G=b+(L+1)*P,[z,ee]=w[(L+F)%w.length],Y=Math.min(M-18,Math.max(30,M*.58)),U=Math.min(P-14,38);if(U>14){const te=L%2===0?B+8:B+M-Y-8;if(je(e,te,G-7-U,Y,U,z,ee,a),M>=78&&U>18){const se=L%2===0?te+Y+5:B+8,j=Math.min(26,M-Y-21);j>=15&&je(e,se,G-7-(U-7),j,U-7,"#BCE3FA","#38BDF8",a)}}e.fillStyle="#DFB280",e.fillRect(B+2,G-7,M-4,7.5),e.fillStyle=a,e.fillRect(B+2,G-7,M-4,1.5),e.fillStyle=L%2===0?"#38BDF8":"#FFAD14",R(e,B+M*.5-11,G-5,22,3.8,1.5),e.fill()}};if(s>=50&&o>130){const B=Math.min(118,s-6),M=Math.max(8,(s-B)*.5);p(M,B,Math.max(54,o*.22),0)}if(m>=50&&o>130){const B=Math.min(118,m-6),M=t-Math.max(8,(m-B)*.5)-B,b=Math.min(24,B*.32),F=Math.max(68,o*.19),v=Math.max(F+b+12,o*.36);if(p(M,B,v,2),o>165){const T=M+B/2,P=F;e.beginPath(),e.arc(T,P+2,b,0,Math.PI*2),e.fillStyle="rgba(30, 56, 78, 0.14)",e.fill(),e.beginPath(),e.arc(T,P,b,0,Math.PI*2),e.fillStyle="#FFFDF8",e.fill(),e.strokeStyle=a,e.lineWidth=2.8,e.stroke();for(let w=0;w<12;w++){const L=w*Math.PI/6,G=w%3===0;e.strokeStyle=G?a:"rgba(76, 122, 156, 0.42)",e.lineWidth=G?2:1.2,e.beginPath(),e.moveTo(T+Math.cos(L)*(b-(G?6.5:4.5)),P+Math.sin(L)*(b-(G?6.5:4.5))),e.lineTo(T+Math.cos(L)*(b-2.5),P+Math.sin(L)*(b-2.5)),e.stroke()}}}e.fillStyle="#F7FBFE",e.fillRect(0,0,t,10),e.fillStyle="rgba(76, 122, 156, 0.25)",e.fillRect(0,10,t,2);const g=i-r;if(g>4){const B=e.createLinearGradient(0,r,0,i);B.addColorStop(0,"#C2D7E6"),B.addColorStop(.28,"#DBEAF4"),B.addColorStop(1,"#C7DCEB"),e.fillStyle=B,e.fillRect(0,r,t,g),e.strokeStyle="rgba(76, 122, 156, 0.18)",e.lineWidth=1.3,e.beginPath(),e.moveTo(0,r+g*.32),e.lineTo(t,r+g*.32),e.moveTo(0,r+g*.68),e.lineTo(t,r+g*.68);for(let b=1;b<=5;b++){const F=t/6*b,v=t/2+(F-t/2)*1.24;e.moveTo(F,r),e.lineTo(v,i)}e.stroke();const M=e.createLinearGradient(0,r,0,r+Math.min(22,g*.48));M.addColorStop(0,"rgba(30, 56, 78, 0.2)"),M.addColorStop(1,"rgba(30, 56, 78, 0)"),e.fillStyle=M,e.fillRect(0,r,t,Math.min(22,g*.48))}}function va(e,t,i,o,r){const a="#3B4861",l=e.createLinearGradient(0,0,0,o);l.addColorStop(0,"#AEBBD1"),l.addColorStop(.55,"#BCC9DF"),l.addColorStop(1,"#98A8C2"),e.fillStyle=l,e.fillRect(0,0,t,o);for(let P=0;P<t;P+=18)e.fillStyle="rgba(51, 65, 85, 0.08)",e.fillRect(P,0,6,o),e.fillStyle="rgba(255, 255, 255, 0.14)",e.fillRect(P+6,0,3,o);const n=Math.round(o*.72);e.fillStyle="#8998B0",e.fillRect(0,n,t,o-n);const d=13;e.save(),e.beginPath(),e.rect(0,n-d,t,d),e.clip(),e.fillStyle="#E6C255",e.fillRect(0,n-d,t,d),e.fillStyle="#475569";for(let P=-20;P<t+26;P+=28)e.beginPath(),e.moveTo(P,n),e.lineTo(P+12,n),e.lineTo(P+21,n-d),e.lineTo(P+9,n-d),e.closePath(),e.fill();e.restore(),e.fillStyle=a,e.fillRect(0,n-d,t,2),e.fillRect(0,n,t,2);const h=Math.min(352,Math.max(222,t*.66)),c=(t-h)/2,f=Math.max(46,o*.15),y=Math.min(104,Math.max(56,o*.27));e.save(),R(e,c,f,h,y,6),e.clip();const k=e.createLinearGradient(0,f,0,f+y);k.addColorStop(0,"#E3ECF8"),k.addColorStop(1,"#C3D3E8"),e.fillStyle=k,e.fillRect(c,f,h,y),e.strokeStyle="#7E95B5",e.lineWidth=3.6;const u=c+h*.68,s=f+y;e.beginPath(),e.moveTo(u,s),e.lineTo(u+9,f+14),e.moveTo(u+28,s),e.lineTo(u+19,f+14),e.moveTo(u-54,f+20),e.lineTo(u+46,f+14),e.stroke(),e.fillStyle="#9BB0CC",e.fillRect(c+12,s-30,62,30),e.fillStyle="#8CA2C0",e.fillRect(c+80,s-22,56,22),e.fillStyle="#A8BBD6",e.fillRect(c+24,s-50,48,20),e.strokeStyle="rgba(59, 72, 97, 0.44)",e.lineWidth=2.6;for(let P=1;P<=3;P++){const w=c+h/4*P;e.beginPath(),e.moveTo(w,f),e.lineTo(w,f+y),e.stroke()}e.restore(),e.strokeStyle=a,e.lineWidth=2.5,R(e,c,f,h,y,6),e.stroke();const m=Math.min(324,Math.max(248,t*.62)),p=(t-m)/2,g=Math.max(f+y+12,o*.44),B=o-g;if(B>54){e.fillStyle="#6D7E99",e.strokeStyle=a,e.lineWidth=2.4,e.beginPath(),e.moveTo(p,o),e.lineTo(p,g+18),e.lineTo(p+18,g),e.lineTo(p+m-18,g),e.lineTo(p+m,g+18),e.lineTo(p+m,o),e.lineTo(p+m-24,o),e.lineTo(p+m-24,g+22),e.lineTo(p+24,g+22),e.lineTo(p+24,o),e.closePath(),e.fill(),e.stroke();const w=e.createLinearGradient(0,g+22,0,o);w.addColorStop(0,"#D4DFEE"),w.addColorStop(1,"#BCCAE0"),e.fillStyle=w,e.fillRect(p+24,g+22,m-48,B-22),e.fillStyle="#475569",R(e,p+32,g+6,m-64,11,3),e.fill(),e.fillStyle="#38BDF8",e.fillRect(p+42,g+9.5,30,4),e.fillStyle="#FACC15",e.fillRect(p+m-72,g+9.5,30,4)}const M=Math.min(32,Math.max(20,o*.085));e.fillStyle="#475569",e.fillRect(0,0,t,7),e.fillRect(0,M,t,5.5),e.strokeStyle="#586882",e.lineWidth=3,e.beginPath();for(let P=0;P<t;P+=36)e.moveTo(P,7),e.lineTo(P+18,M),e.lineTo(P+36,7);e.stroke();const b=Math.min(34,Math.max(20,t*.064)),F=12,v=t-12-b;for(const P of[F,v]){e.fillStyle="#73849E",e.strokeStyle=a,e.lineWidth=2.2,e.fillRect(P,0,b,o),e.strokeRect(P,0,b,o),e.fillStyle="#5A6A82",e.fillRect(P+5,0,b-10,o),e.fillStyle="#CBD5E1";for(let w=36;w<o-16;w+=38)e.beginPath(),e.arc(P+b/2,w,2.4,0,Math.PI*2),e.fill()}if(o>140){const P=F+b,w=Math.max(82,o*.36);e.fillStyle="#475569",e.strokeStyle=a,e.lineWidth=1.9,e.fillRect(P,w,18,6.5),e.strokeRect(P,w,18,6.5),e.fillStyle="#F59E0B",R(e,P+4,w-14,14,14.5,5),e.fill(),e.stroke()}if(o>140){const P=Math.min(76,Math.max(58,v-(p+m)+28)),w=v-P-6,L=Math.max(76,o*.34);w>p+m-14&&(e.fillStyle="#F7DF88",e.strokeStyle=a,e.lineWidth=2,R(e,w,L,P,28,5),e.fill(),e.stroke(),e.fillStyle="#2B3548",e.font="900 12px ui-monospace, Menlo, monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(E("customsBayPlate"),w+P/2,L+14.5,P-8))}const T=i-r;if(T>4){const P=e.createLinearGradient(0,r,0,i);P.addColorStop(0,"#7E8BA0"),P.addColorStop(.32,"#96A3B8"),P.addColorStop(1,"#7D8A9E"),e.fillStyle=P,e.fillRect(0,r,t,T),e.strokeStyle="rgba(245, 200, 75, 0.55)",e.lineWidth=3,e.beginPath(),e.moveTo(t*.08,r+6),e.lineTo(t*.02,i-4),e.moveTo(t*.92,r+6),e.lineTo(t*.98,i-4),e.stroke();const w=e.createLinearGradient(0,r,0,r+Math.min(26,T*.52));w.addColorStop(0,"rgba(15, 23, 42, 0.3)"),w.addColorStop(1,"rgba(15, 23, 42, 0)"),e.fillStyle=w,e.fillRect(0,r,t,Math.min(26,T*.52))}}function Pa(e,t,i,o,r){const a="#4D162E",l="#F7DC8C",n="#D9A243",d=e.createLinearGradient(0,0,0,o);d.addColorStop(0,"#8C3858"),d.addColorStop(.55,"#9F4668"),d.addColorStop(1,"#782B49"),e.fillStyle=d,e.fillRect(0,0,t,o),e.fillStyle="rgba(255, 224, 178, 0.065)";for(let M=0;M<t;M+=34)e.fillRect(M,0,15,o);const h=Math.round(o*.72);e.fillStyle="#6E2643",e.fillRect(0,h,t,o-h),e.fillStyle=n,e.fillRect(0,h-4,t,4.5),e.fillStyle=l,e.fillRect(0,h-4,t,1.8);const c=Math.min(326,Math.max(222,t*.6)),f=(t-c)/2,y=Math.max(56,o*.15),k=c/2,u=Math.min(o-42,y+Math.min(k*.64,o*.36));e.fillStyle=n,e.strokeStyle=a,e.lineWidth=2.6,e.beginPath(),e.moveTo(f-11,o),e.lineTo(f-11,u),e.quadraticCurveTo(f-11,y-10,t/2,y-10),e.quadraticCurveTo(f+c+11,y-10,f+c+11,u),e.lineTo(f+c+11,o),e.closePath(),e.fill(),e.stroke();const s=e.createRadialGradient(t/2,o*.52,24,t/2,o*.5,c*.72);s.addColorStop(0,"#FFF6E8"),s.addColorStop(.65,"#F5DEC4"),s.addColorStop(1,"#DFBE9D"),e.fillStyle=s,e.beginPath(),e.moveTo(f,o),e.lineTo(f,u),e.quadraticCurveTo(f,y,t/2,y),e.quadraticCurveTo(f+c,y,f+c,u),e.lineTo(f+c,o),e.closePath(),e.fill(),e.strokeStyle=a,e.lineWidth=2,e.stroke(),e.strokeStyle="rgba(217, 162, 67, 0.54)",e.lineWidth=2,e.beginPath(),e.moveTo(f+11,o),e.lineTo(f+11,u+3),e.quadraticCurveTo(f+11,y+11,t/2,y+11),e.quadraticCurveTo(f+c-11,y+11,f+c-11,u+3),e.lineTo(f+c-11,o),e.stroke();const m=Math.min(82,Math.max(46,t*.155)),p=f-14-m*.52;if(p>=44&&o>150){const M=Math.min(68,Math.max(46,p*.85)),b=Math.min(58,Math.max(40,o*.16)),F=Math.max(82,o*.3);for(const v of[-1,1]){const T=v<0?f-M-18:f+c+18;T<12||T+M>t-12||(e.fillStyle="rgba(255, 240, 178, 0.16)",e.beginPath(),e.moveTo(T+M*.25,F-7),e.lineTo(T+M*.75,F-7),e.lineTo(T+M,F+b),e.lineTo(T,F+b),e.closePath(),e.fill(),e.fillStyle=n,e.strokeStyle=a,e.lineWidth=1.6,R(e,T+M*.24,F-12,M*.52,6,3),e.fill(),e.stroke(),e.fillStyle=n,e.strokeStyle=a,e.lineWidth=2.1,R(e,T,F,M,b,5),e.fill(),e.stroke(),e.fillStyle="#FDF4E3",e.fillRect(T+7,F+7,M-14,b-14),e.fillStyle=v<0?"#E89B72":"#7FAED4",e.beginPath(),e.arc(T+M*.4,F+b*.42,Math.min(9,M*.14),0,Math.PI*2),e.fill(),e.fillStyle=v<0?"#8FA986":"#C98A9C",e.beginPath(),e.moveTo(T+7,F+b-7),e.lineTo(T+M*.5,F+b*.54),e.lineTo(T+M-7,F+b-7),e.closePath(),e.fill())}}const g=Math.round(o*.62);for(const M of[-1,1]){e.save(),M===1&&(e.translate(t,0),e.scale(-1,1));const b=e.createLinearGradient(0,0,m,0);b.addColorStop(0,"#5E1331"),b.addColorStop(.55,"#8A214A"),b.addColorStop(1,"#6C183A"),e.fillStyle=b,e.strokeStyle=a,e.lineWidth=2.4,e.beginPath(),e.moveTo(0,0),e.lineTo(m,0),e.quadraticCurveTo(m*.92,g*.58,m*.44,g),e.quadraticCurveTo(m*.66,(g+o)*.52,m*.56,o),e.lineTo(0,o),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(235, 130, 168, 0.28)",e.lineWidth=3,e.beginPath(),e.moveTo(m*.34,8),e.quadraticCurveTo(m*.32,g*.6,m*.2,g),e.moveTo(m*.64,8),e.quadraticCurveTo(m*.58,g*.58,m*.32,g),e.stroke(),e.fillStyle=l,e.strokeStyle=a,e.lineWidth=1.9,R(e,-2,g-5,m*.54,10,5),e.fill(),e.stroke(),e.restore()}e.fillStyle="#571530",e.fillRect(0,0,t,13),e.fillStyle=n,e.fillRect(0,9,t,5),e.fillStyle=l,e.fillRect(0,9,t,2);const B=i-r;if(B>4){const M=e.createLinearGradient(0,r,0,i);M.addColorStop(0,"#784E37"),M.addColorStop(.32,"#9A6B4F"),M.addColorStop(1,"#7D533B"),e.fillStyle=M,e.fillRect(0,r,t,B),e.strokeStyle="rgba(62, 32, 18, 0.22)",e.lineWidth=1.2;for(let T=22;T<t;T+=38)e.beginPath(),e.moveTo(T,r),e.lineTo(T+(T-t/2)*.16,i),e.stroke();const b=Math.min(260,t*.6),F=Math.min(310,t*.72);e.fillStyle="#9E1F46",e.beginPath(),e.moveTo(t/2-b/2,r),e.lineTo(t/2+b/2,r),e.lineTo(t/2+F/2,i),e.lineTo(t/2-F/2,i),e.closePath(),e.fill(),e.strokeStyle="#F2C96B",e.lineWidth=2.6,e.beginPath(),e.moveTo(t/2-b/2+8,r),e.lineTo(t/2-F/2+10,i),e.moveTo(t/2+b/2-8,r),e.lineTo(t/2+F/2-10,i),e.stroke();const v=e.createLinearGradient(0,r,0,r+Math.min(26,B*.5));v.addColorStop(0,"rgba(34, 8, 18, 0.36)"),v.addColorStop(1,"rgba(34, 8, 18, 0)"),e.fillStyle=v,e.fillRect(0,r,t,Math.min(26,B*.5))}}function Ba(e,t,i,o,r){const a="#152723",l=e.createLinearGradient(0,0,0,o);l.addColorStop(0,"#223A35"),l.addColorStop(.55,"#2E4E46"),l.addColorStop(1,"#1E3530"),e.fillStyle=l,e.fillRect(0,0,t,o),e.strokeStyle="rgba(134, 239, 172, 0.07)",e.lineWidth=1.4;for(let m=48;m<t;m+=72)e.beginPath(),e.moveTo(m,0),e.lineTo(m,o),e.stroke();e.beginPath(),e.moveTo(0,o*.45),e.lineTo(t,o*.45),e.stroke();const n=e.createRadialGradient(t/2,o*.54,24,t/2,o*.54,Math.min(t*.56,o*.85));n.addColorStop(0,"rgba(110, 231, 183, 0.34)"),n.addColorStop(.55,"rgba(52, 211, 153, 0.14)"),n.addColorStop(1,"rgba(16, 185, 129, 0)"),e.fillStyle=n,e.fillRect(0,0,t,o);const d=Math.min(o*.45,t*.33,162),h=t/2,c=Math.max(d+46,o*.56);e.beginPath(),e.arc(h,c,d+16,0,Math.PI*2),e.fillStyle="#1B302B",e.fill(),e.strokeStyle=a,e.lineWidth=2.8,e.stroke(),e.fillStyle="#3B5C54",e.strokeStyle=a,e.lineWidth=2.4,R(e,h+d-6,c-d*.48,28,24,5),e.fill(),e.stroke(),R(e,h+d-6,c+d*.28,28,24,5),e.fill(),e.stroke();const f=e.createRadialGradient(h,c-d*.2,14,h,c,d);f.addColorStop(0,"#6F9F91"),f.addColorStop(.65,"#4A7368"),f.addColorStop(1,"#33524A"),e.beginPath(),e.arc(h,c,d,0,Math.PI*2),e.fillStyle=f,e.fill(),e.strokeStyle=a,e.lineWidth=2.8,e.stroke();for(let m=0;m<12;m++){const p=m*Math.PI*2/12,g=h+Math.cos(p)*(d-11),B=c+Math.sin(p)*(d-11);e.beginPath(),e.arc(g,B,4.4,0,Math.PI*2),e.fillStyle="#99C7B9",e.fill(),e.strokeStyle=a,e.lineWidth=1.5,e.stroke()}e.beginPath(),e.arc(h,c,d*.72,0,Math.PI*2),e.strokeStyle="rgba(21, 39, 35, 0.55)",e.lineWidth=2.6,e.stroke(),e.strokeStyle="#8BC2B2",e.lineWidth=5.5;for(let m=0;m<6;m++){const p=m*Math.PI/3+Math.PI/6;e.beginPath(),e.moveTo(h+Math.cos(p)*(d*.18),c+Math.sin(p)*(d*.18)),e.lineTo(h+Math.cos(p)*(d*.62),c+Math.sin(p)*(d*.62)),e.stroke()}e.beginPath(),e.arc(h,c,d*.22,0,Math.PI*2),e.fillStyle="#2B4740",e.fill(),e.strokeStyle="#34D399",e.lineWidth=2.6,e.stroke();const y=h-d-26,k=t-(h+d+26),u=(m,p)=>{const g=Math.max(54,o*.18),B=o-g;e.fillStyle="#1B302B",e.strokeStyle=a,e.lineWidth=2.3,R(e,m,g,p,B+4,7),e.fill(),e.stroke(),e.fillStyle="#26423B",e.fillRect(m+5,g+8,p-10,B-8);for(let M=g+14;M<o-18;M+=24)e.fillStyle="#142420",R(e,m+8,M,p-16,16,3.5),e.fill(),e.fillStyle="rgba(110, 231, 183, 0.2)",e.fillRect(m+12,M+6.5,Math.max(12,p-38),3)};if(y>=42&&o>130){const m=Math.min(86,y-4);u(10,m)}if(k>=42&&o>130){const m=Math.min(86,k-4);u(t-10-m,m)}e.fillStyle="#162824",e.fillRect(0,0,t,13),e.fillStyle="rgba(52, 211, 153, 0.38)",e.fillRect(0,13,t,2);const s=i-r;if(s>4){const m=e.createLinearGradient(0,r,0,i);m.addColorStop(0,"#182A26"),m.addColorStop(.32,"#243C36"),m.addColorStop(1,"#172723"),e.fillStyle=m,e.fillRect(0,r,t,s),e.strokeStyle="rgba(110, 231, 183, 0.12)",e.lineWidth=1.2,e.beginPath(),e.moveTo(0,r+s*.4),e.lineTo(t,r+s*.4);for(let g=1;g<=5;g++){const B=t/6*g,M=t/2+(B-t/2)*1.28;e.moveTo(B,r),e.lineTo(M,i)}e.stroke();const p=e.createLinearGradient(0,r,0,r+Math.min(28,s*.6));p.addColorStop(0,"rgba(52, 211, 153, 0.24)"),p.addColorStop(1,"rgba(52, 211, 153, 0)"),e.fillStyle=p,e.fillRect(0,r,t,Math.min(28,s*.6))}}function je(e,t,i,o,r,a,l,n){e.fillStyle=a,e.strokeStyle=n,e.lineWidth=2,R(e,t,i,o,r,4.5),e.fill(),e.stroke(),e.fillStyle="rgba(255, 255, 255, 0.22)",e.fillRect(t+2.5,i+2.5,o-5,4),e.fillStyle=l;const d=Math.max(6,Math.min(10,o*.2));e.fillRect(t+o/2-d/2,i+1,d,Math.min(r*.46,15))}function Fa(e,t,i,o,r){if(e.save(),Je(t)){ga(e,t,i,o,r),e.restore();return}if(t==="garage")for(let a=0;a<11;a++){const l=a*1.73+.5,n=(r*(.04+a%3*.015)+l*.37)%1,d=34+n*Math.max(60,o-48),h=24+n*Math.min(120,i*.28),c=i/2+Math.sin(r*.7+l*3.1)*h*.78,f=Math.sin(n*Math.PI)*.55;e.fillStyle=`rgba(255, 246, 196, ${f.toFixed(3)})`,e.beginPath(),e.arc(c,d,1.5+a%3*.65,0,Math.PI*2),e.fill()}else if(t==="pickup"){const a=Math.min(326,Math.max(206,i*.59)),l=(i-a)/2,n=i-(l+a)-14;if(n>=50&&o>165){const d=Math.min(118,n-6),h=i-Math.max(8,(n-d)*.5)-d,c=Math.min(24,d*.32),f=h+d/2,y=Math.max(68,o*.19),k=r*.08-Math.PI/2,u=Math.floor(r)%60/60*Math.PI*2-Math.PI/2;e.strokeStyle="#33536B",e.lineWidth=2.5,e.lineCap="round",e.beginPath(),e.moveTo(f,y),e.lineTo(f+Math.cos(k)*(c*.54),y+Math.sin(k)*(c*.54)),e.stroke(),e.strokeStyle="#E6224C",e.lineWidth=1.7,e.beginPath(),e.moveTo(f,y),e.lineTo(f+Math.cos(u)*(c*.72),y+Math.sin(u)*(c*.72)),e.stroke(),e.beginPath(),e.arc(f,y,2.8,0,Math.PI*2),e.fillStyle="#0A92E6",e.fill()}}else if(t==="customs"){if(o>140){const l=12+Math.min(34,Math.max(20,i*.064))+11,n=Math.max(82,o*.36)-7,d=.5+.5*Math.sin(r*3.8),h=e.createRadialGradient(l,n,3,l,n,32+d*18);h.addColorStop(0,`rgba(251, 191, 36, ${(.36+d*.34).toFixed(3)})`),h.addColorStop(1,"rgba(251, 191, 36, 0)"),e.fillStyle=h,e.beginPath(),e.arc(l,n,50,0,Math.PI*2),e.fill()}}else if(t==="auction_house")for(let a=0;a<9;a++){const l=a*2.17+.3,n=Math.pow(.5+.5*Math.sin(r*1.9+l*2.3),3);if(n<.08)continue;const d=i/2+Math.sin(l*4.7)*Math.min(130,i*.3),h=44+l*43%Math.max(60,o-72),c=2.4+n*4;e.fillStyle=`rgba(255, 240, 170, ${(n*.72).toFixed(3)})`,e.beginPath(),e.moveTo(d,h-c),e.lineTo(d+c*.32,h-c*.32),e.lineTo(d+c,h),e.lineTo(d+c*.32,h+c*.32),e.lineTo(d,h+c),e.lineTo(d-c*.32,h+c*.32),e.lineTo(d-c,h),e.lineTo(d-c*.32,h-c*.32),e.closePath(),e.fill()}else if(t==="secret_vault"){const a=Math.min(o*.45,i*.33,162),l=i/2,n=Math.max(a+46,o*.56),d=.45+.55*Math.sin(r*2.1);e.strokeStyle=`rgba(52, 211, 153, ${(.2+d*.28).toFixed(3)})`,e.lineWidth=3.8,e.beginPath(),e.arc(l,n,a+7,0,Math.PI*2),e.stroke();const h=l-a-26,c=i-(l+a+26),f=(y,k,u)=>{const s=Math.max(54,o*.18);let m=0;for(let p=s+14;p<o-18;p+=24){const g=Math.sin(r*(1.8+m%4*.7)+m*1.9+u)>-.15;e.fillStyle=g?m%5===0?"#38BDF8":m%7===0?"#FBBF24":"#34D399":"rgba(52, 211, 153, 0.16)",e.beginPath(),e.arc(y+k-15,p+8,2.8,0,Math.PI*2),e.fill(),m++}};if(h>=42&&o>130&&f(10,Math.min(86,h-4),0),c>=42&&o>130){const y=Math.min(86,c-4);f(i-10-y,y,2.4)}}e.restore()}function Aa(e,t,i,o,r){e.save(),e.lineJoin="round",e.lineCap="round";const a=i/2,l=Math.min(204,i*.46);if(Je(t)){pa(e,t,i,o),e.restore();return}if(t==="garage"){const n=e.createLinearGradient(a,32,a,o);n.addColorStop(0,"rgba(255, 228, 102, 0.42)"),n.addColorStop(.7,"rgba(255, 228, 102, 0.12)"),n.addColorStop(1,"rgba(255, 228, 102, 0.02)"),e.fillStyle=n,e.beginPath(),e.moveTo(a-26,31),e.lineTo(a+26,31),e.lineTo(a+l,o),e.lineTo(a-l,o),e.closePath(),e.fill(),e.strokeStyle=Te,e.lineWidth=3,e.beginPath(),e.moveTo(a,0),e.lineTo(a,14),e.stroke(),e.fillStyle="#FF8C1A",e.beginPath(),e.moveTo(a-12,13),e.lineTo(a+12,13),e.lineTo(a+32,31),e.lineTo(a-32,31),e.closePath(),e.fill(),e.fillStyle="rgba(255, 255, 255, 0.24)",e.beginPath(),e.moveTo(a-10,15),e.lineTo(a-3,15),e.lineTo(a-14,29),e.lineTo(a-24,29),e.closePath(),e.fill(),e.strokeStyle=Te,e.lineWidth=2.6,e.beginPath(),e.moveTo(a-12,13),e.lineTo(a+12,13),e.lineTo(a+32,31),e.lineTo(a-32,31),e.closePath(),e.stroke(),e.fillStyle="#FFE866",e.beginPath(),e.arc(a,32,8,0,Math.PI),e.fill(),e.lineWidth=2,e.stroke()}else if(t==="pickup"){const n=Math.min(154,i*.34),d=e.createLinearGradient(a,28,a,o);d.addColorStop(0,"rgba(255, 255, 255, 0.44)"),d.addColorStop(.65,"rgba(224, 244, 255, 0.14)"),d.addColorStop(1,"rgba(224, 244, 255, 0.02)"),e.fillStyle=d,e.beginPath(),e.moveTo(a-n*.46,28),e.lineTo(a+n*.46,28),e.lineTo(a+l*1.08,o),e.lineTo(a-l*1.08,o),e.closePath(),e.fill(),e.strokeStyle=Te,e.lineWidth=2.2,e.beginPath(),e.moveTo(a-n*.36,0),e.lineTo(a-n*.36,15),e.moveTo(a+n*.36,0),e.lineTo(a+n*.36,15),e.stroke(),e.fillStyle="#0A92E6",e.strokeStyle=Te,e.lineWidth=2.4,R(e,a-n/2,14,n,11,5),e.fill(),e.stroke(),e.fillStyle="#FFFFFF",R(e,a-n/2+7,23,n-14,6,2.5),e.fill(),e.lineWidth=1.8,e.stroke()}else if(t==="customs"){const n=e.createLinearGradient(a,34,a,o);n.addColorStop(0,"rgba(254, 249, 195, 0.38)"),n.addColorStop(.7,"rgba(226, 232, 240, 0.12)"),n.addColorStop(1,"rgba(226, 232, 240, 0.01)"),e.fillStyle=n,e.beginPath(),e.moveTo(a-32,33),e.lineTo(a+32,33),e.lineTo(a+l,o),e.lineTo(a-l,o),e.closePath(),e.fill(),e.fillStyle="#475569",e.strokeStyle=Te,e.lineWidth=2.2,e.fillRect(a-5.5,0,11,15),e.strokeRect(a-5.5,0,11,15),e.fillStyle="#3B4861",e.beginPath(),e.moveTo(a-17,14),e.lineTo(a+17,14),e.lineTo(a+38,33),e.lineTo(a-38,33),e.closePath(),e.fill(),e.lineWidth=2.6,e.stroke(),e.fillStyle="#FACC15",e.fillRect(a-24,21,48,4.5),e.fillStyle="#FEF9C3",e.beginPath(),e.arc(a,33,11.5,0,Math.PI),e.fill(),e.strokeStyle=Te,e.lineWidth=1.9,e.stroke()}else if(t==="auction_house"){const n=.94+.06*Math.sin(r*2.4),d=e.createLinearGradient(a,36,a,o);d.addColorStop(0,`rgba(255, 235, 150, ${(.42*n).toFixed(3)})`),d.addColorStop(.7,"rgba(255, 224, 130, 0.11)"),d.addColorStop(1,"rgba(255, 224, 130, 0)"),e.fillStyle=d,e.beginPath(),e.moveTo(a-42,32),e.lineTo(a+42,32),e.lineTo(a+l*1.06,o),e.lineTo(a-l*1.06,o),e.closePath(),e.fill(),e.strokeStyle=Te,e.lineWidth=4,e.beginPath(),e.moveTo(a,0),e.lineTo(a,28),e.stroke(),e.strokeStyle="#F2C96B",e.lineWidth=2.2,e.stroke(),e.strokeStyle=Te,e.lineWidth=5,e.beginPath(),e.moveTo(a-46,22),e.quadraticCurveTo(a-23,35,a,26),e.quadraticCurveTo(a+23,35,a+46,22),e.stroke(),e.strokeStyle="#F7DC8C",e.lineWidth=2.4,e.stroke();for(const[h,c]of[[a-46,18],[a-22,23],[a,21],[a+22,23],[a+46,18]])e.fillStyle="#FFF7C2",e.strokeStyle=Te,e.lineWidth=1.8,e.beginPath(),e.arc(h,c,5.4,0,Math.PI*2),e.fill(),e.stroke();e.fillStyle="#FFFDF6",e.strokeStyle=Te,e.lineWidth=1.8,e.beginPath(),e.moveTo(a,28),e.lineTo(a+5.5,36),e.lineTo(a,43),e.lineTo(a-5.5,36),e.closePath(),e.fill(),e.stroke()}else{const n=Math.min(164,i*.34),d=.9+.1*Math.sin(r*3),h=e.createLinearGradient(a,28,a,o);h.addColorStop(0,`rgba(110, 231, 183, ${(.34*d).toFixed(3)})`),h.addColorStop(.55,"rgba(52, 211, 153, 0.11)"),h.addColorStop(1,"rgba(16, 185, 129, 0.01)"),e.fillStyle=h,e.beginPath(),e.moveTo(a-n*.44,28),e.lineTo(a+n*.44,28),e.lineTo(a+l*1.06,o),e.lineTo(a-l*1.06,o),e.closePath(),e.fill(),e.fillStyle="#25423B",e.strokeStyle=Te,e.lineWidth=2.5,e.beginPath(),e.moveTo(a-n*.42,0),e.lineTo(a+n*.42,0),e.lineTo(a+n*.5,22),e.lineTo(a-n*.5,22),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#34D399",R(e,a-n*.4,20,n*.8,6.5,3),e.fill(),e.lineWidth=1.9,e.stroke(),e.fillStyle="#D1FAE5",e.fillRect(a-n*.34,22,n*.68,2.5)}e.restore()}class Cl{constructor(){S(this,"cacheCanvas",null);S(this,"cacheKey","")}invalidate(){this.cacheKey=""}draw(t,i,o,r,a){const l=Math.round(o),n=Math.round(r),d=`${i}|${l}|${n}|${a}`;if(!this.cacheCanvas||this.cacheKey!==d){this.cacheCanvas=this.cacheCanvas||document.createElement("canvas"),this.cacheCanvas.width=Math.max(1,Math.round(l*a)),this.cacheCanvas.height=Math.max(1,Math.round(n*a));const h=this.cacheCanvas.getContext("2d");h&&(h.save(),h.scale(a,a),h.clearRect(0,0,l,n),Da(h,i,l,n),h.restore()),this.cacheKey=d}t.drawImage(this.cacheCanvas,0,0,o,r)}}function Da(e,t,i,o){if(e.save(),e.lineJoin="round",e.lineCap="round",Je(t))ba(e,t,i,o);else if(t==="garage"){const a=e.createLinearGradient(0,0,0,o);a.addColorStop(0,"#E8C597"),a.addColorStop(.5,"#DFB682"),a.addColorStop(1,"#CE9F6A"),e.fillStyle=a,e.fillRect(0,0,i,o);const l=44;for(let n=0;n<o;n+=l)e.fillStyle="rgba(116, 70, 32, 0.14)",e.fillRect(0,n,i,2),e.fillStyle="rgba(255, 245, 224, 0.2)",e.fillRect(0,n+2,i,1.5),e.strokeStyle="rgba(130, 82, 42, 0.1)",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,n+18),e.bezierCurveTo(i*.33,n+12,i*.66,n+24,i,n+16),e.stroke()}else if(t==="pickup"){const a=e.createLinearGradient(0,0,0,o);a.addColorStop(0,"#D4EEFC"),a.addColorStop(1,"#BBE1F7"),e.fillStyle=a,e.fillRect(0,0,i,o),e.strokeStyle="rgba(10, 146, 230, 0.14)",e.lineWidth=1;const l=30;e.beginPath();for(let n=l;n<i;n+=l)e.moveTo(n,0),e.lineTo(n,o);for(let n=l;n<o;n+=l)e.moveTo(0,n),e.lineTo(i,n);e.stroke()}else if(t==="customs"){const a=e.createLinearGradient(0,0,i,o);a.addColorStop(0,"#B9C7DC"),a.addColorStop(.5,"#CED9E9"),a.addColorStop(1,"#A4B5CE"),e.fillStyle=a,e.fillRect(0,0,i,o),e.fillStyle="rgba(255, 255, 255, 0.16)",e.beginPath(),e.moveTo(i*.15,0),e.lineTo(i*.42,0),e.lineTo(i*.1,o),e.lineTo(-i*.12,o),e.closePath(),e.fill()}else if(t==="auction_house"){const a=e.createRadialGradient(i/2,o/2,24,i/2,o/2,Math.max(i,o)*.68);a.addColorStop(0,"#A53B62"),a.addColorStop(1,"#681B38"),e.fillStyle=a,e.fillRect(0,0,i,o)}else{const a=e.createRadialGradient(i/2,o/2,20,i/2,o/2,Math.max(i,o)*.68);a.addColorStop(0,"#335950"),a.addColorStop(1,"#1B302B"),e.fillStyle=a,e.fillRect(0,0,i,o),e.strokeStyle="rgba(52, 211, 153, 0.11)",e.lineWidth=1;const l=30;e.beginPath();for(let n=l;n<i;n+=l)e.moveTo(n,0),e.lineTo(n,o);for(let n=l;n<o;n+=l)e.moveTo(0,n),e.lineTo(i,n);e.stroke()}const r=e.createRadialGradient(i/2,o/2,Math.min(i,o)*.16,i/2,o/2,Math.max(i,o)*.72);r.addColorStop(0,"rgba(255, 255, 255, 0.08)"),r.addColorStop(1,"rgba(20, 12, 8, 0.18)"),e.fillStyle=r,e.fillRect(0,0,i,o),e.restore()}function Tl(e){if(Je(e))return $a(e);let t="";switch(e){case"garage":t=`
        <defs>
          <linearGradient id="trCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFE44D" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#FFE44D" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Frosted garage upper window behind counter -->
        <rect x="92" y="54" width="176" height="62" rx="6" fill="#FFFDF2" fill-opacity="0.62" stroke="#B58458" stroke-width="2.2"/>
        <line x1="150" y1="54" x2="150" y2="116" stroke="#B58458" stroke-width="2"/>
        <line x1="210" y1="54" x2="210" y2="116" stroke="#B58458" stroke-width="2"/>
        <polygon points="104,54 126,54 106,116 92,116" fill="#FFFFFF" opacity="0.45"/>
        <!-- Full-bleed warm terracotta wainscot band along lower wall -->
        <rect x="-520" y="216" width="1400" height="280" fill="#D79B71" opacity="0.32"/>
        <rect x="-520" y="213" width="1400" height="5" fill="#B57B4C" opacity="0.55"/>
        <!-- Soft warm overhead light beam + hanging workshop lamp (matched 1:1 with conveyor) -->
        <polygon points="154,26 206,26 344,420 16,420" fill="url(#trCone)"/>
        <g>
          <line x1="180" y1="-8" x2="180" y2="9" stroke="#2B1B12" stroke-width="3"/>
          <polygon points="168,8 192,8 212,26 148,26" fill="#FF8C1A" stroke="#2B1B12" stroke-width="2.6" stroke-linejoin="round"/>
          <polygon points="170,10 177,10 166,24 156,24" fill="#FFFFFF" opacity="0.24"/>
          <path d="M172,26 A8,8 0 0,0 188,26 Z" fill="#FFE866" stroke="#2B1B12" stroke-width="2"/>
        </g>
      `;break;case"pickup":t=`
        <defs>
          <linearGradient id="trCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Bright storefront city window behind reception counter -->
        <rect x="64" y="48" width="232" height="126" rx="8" fill="#F0FAFF" fill-opacity="0.72" stroke="#6FA8CC" stroke-width="2.2"/>
        <rect x="74" y="128" width="32" height="46" fill="#B8DDF2" opacity="0.72"/>
        <rect x="112" y="112" width="38" height="62" fill="#A6D2EC" opacity="0.72"/>
        <rect x="156" y="136" width="42" height="38" fill="#C2E3F5" opacity="0.72"/>
        <rect x="204" y="118" width="34" height="56" fill="#A2CEE9" opacity="0.72"/>
        <rect x="244" y="132" width="42" height="42" fill="#B8DDF2" opacity="0.72"/>
        <line x1="142" y1="48" x2="142" y2="174" stroke="#6FA8CC" stroke-width="1.8" opacity="0.55"/>
        <line x1="218" y1="48" x2="218" y2="174" stroke="#6FA8CC" stroke-width="1.8" opacity="0.55"/>
        <rect x="58" y="172" width="244" height="6" rx="2" fill="#DFB280" stroke="#6FA8CC" stroke-width="1.6"/>
        <!-- Sleek overhead linear LED shop fixture (matched with conveyor) -->
        <polygon points="130,28 230,28 348,420 12,420" fill="url(#trCone)"/>
        <g>
          <line x1="140" y1="-8" x2="140" y2="15" stroke="#2B1B12" stroke-width="2.2"/>
          <line x1="220" y1="-8" x2="220" y2="15" stroke="#2B1B12" stroke-width="2.2"/>
          <rect x="125" y="14" width="110" height="11" rx="5" fill="#0A92E6" stroke="#2B1B12" stroke-width="2.4"/>
          <rect x="132" y="23" width="96" height="5.5" rx="2.5" fill="#FFFFFF" stroke="#2B1B12" stroke-width="1.8"/>
        </g>
      `;break;case"customs":t=`
        <defs>
          <linearGradient id="trCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FEF9C3" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#FEF9C3" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Flanking steel hangar beams -->
        <rect x="10" y="-8" width="18" height="480" fill="#7C8FA9" opacity="0.36" stroke="#4C5D78" stroke-width="1.6"/>
        <rect x="332" y="-8" width="18" height="480" fill="#7C8FA9" opacity="0.36" stroke="#4C5D78" stroke-width="1.6"/>
        <!-- High hangar clerestory window -->
        <rect x="76" y="54" width="208" height="58" rx="5" fill="#EFF5FC" fill-opacity="0.65" stroke="#5C6E8A" stroke-width="2"/>
        <line x1="145" y1="54" x2="145" y2="112" stroke="#5C6E8A" stroke-width="1.8" opacity="0.6"/>
        <line x1="215" y1="54" x2="215" y2="112" stroke="#5C6E8A" stroke-width="1.8" opacity="0.6"/>
        <!-- Full-bleed lower concrete bunker trim -->
        <rect x="-520" y="216" width="1400" height="280" fill="#8C9DB5" opacity="0.24"/>
        <rect x="-520" y="213" width="1400" height="4" fill="#E6C255" opacity="0.68"/>
        <!-- Industrial overhead spotlight (matched with conveyor) -->
        <polygon points="148,27 212,27 344,420 16,420" fill="url(#trCone)"/>
        <g>
          <rect x="174.5" y="-8" width="11" height="18" fill="#475569" stroke="#2B1B12" stroke-width="2.2"/>
          <polygon points="163,9 197,9 216,27 144,27" fill="#3B4861" stroke="#2B1B12" stroke-width="2.6" stroke-linejoin="round"/>
          <rect x="158" y="15.5" width="44" height="4.5" fill="#FACC15"/>
          <path d="M170,27 A10,8.5 0 0,0 190,27 Z" fill="#FEF9C3" stroke="#2B1B12" stroke-width="1.9"/>
        </g>
      `;break;case"auction_house":t=`
        <defs>
          <linearGradient id="trCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFE68C" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#FFE68C" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Grand gilded gallery arch behind buyer -->
        <path d="M68,460 V106 Q68,48 180,48 Q292,48 292,106 V460 Z" fill="#FFF8EE" fill-opacity="0.65" stroke="#D9A243" stroke-width="3.2"/>
        <path d="M76,460 V108 Q76,56 180,56 Q284,56 284,108 V460" fill="none" stroke="#E8C276" stroke-width="1.5" opacity="0.72"/>
        <!-- Swept burgundy velvet side drapes -->
        <path d="M-20,-8 H44 Q38,116 18,174 Q26,260 24,460 H-20 Z" fill="#8C234A" opacity="0.28"/>
        <path d="M380,-8 H316 Q322,116 342,174 Q334,260 336,460 H380 Z" fill="#8C234A" opacity="0.28"/>
        <!-- Brass chandelier & golden light cone (matched with conveyor) -->
        <polygon points="140,26 220,26 346,420 14,420" fill="url(#trCone)"/>
        <g>
          <line x1="180" y1="-8" x2="180" y2="22" stroke="#2B1B12" stroke-width="4"/>
          <line x1="180" y1="-8" x2="180" y2="22" stroke="#F2C96B" stroke-width="2.1"/>
          <path d="M138,16 Q159,29 180,20 Q201,29 222,16" fill="none" stroke="#2B1B12" stroke-width="4.8" stroke-linecap="round"/>
          <path d="M138,16 Q159,29 180,20 Q201,29 222,16" fill="none" stroke="#F7DC8C" stroke-width="2.3" stroke-linecap="round"/>
          <circle cx="138" cy="12" r="4.8" fill="#FFF7C2" stroke="#2B1B12" stroke-width="1.8"/>
          <circle cx="159" cy="17" r="4.8" fill="#FFF7C2" stroke="#2B1B12" stroke-width="1.8"/>
          <circle cx="180" cy="15" r="5" fill="#FFF7C2" stroke="#2B1B12" stroke-width="1.8"/>
          <circle cx="201" cy="17" r="4.8" fill="#FFF7C2" stroke="#2B1B12" stroke-width="1.8"/>
          <circle cx="222" cy="12" r="4.8" fill="#FFF7C2" stroke="#2B1B12" stroke-width="1.8"/>
          <polygon points="180,22 185,29 180,35 175,29" fill="#FFFDF6" stroke="#2B1B12" stroke-width="1.7" stroke-linejoin="round"/>
        </g>
      `;break;case"secret_vault":t=`
        <defs>
          <linearGradient id="trCone" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#34D399" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="#34D399" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Flanking armored titanium pilasters with subtle status indicators -->
        <rect x="10" y="-8" width="18" height="480" fill="#76A998" opacity="0.28" stroke="#4D806F" stroke-opacity="0.6" stroke-width="1.6"/>
        <rect x="15" y="64" width="8" height="3.2" rx="1.5" fill="#10B981" opacity="0.65"/>
        <rect x="15" y="72" width="8" height="3.2" rx="1.5" fill="#10B981" opacity="0.32"/>
        <rect x="332" y="-8" width="18" height="480" fill="#76A998" opacity="0.28" stroke="#4D806F" stroke-opacity="0.6" stroke-width="1.6"/>
        <rect x="337" y="64" width="8" height="3.2" rx="1.5" fill="#10B981" opacity="0.65"/>
        <rect x="337" y="72" width="8" height="3.2" rx="1.5" fill="#10B981" opacity="0.32"/>
        <!-- Recessed armored safe-deposit locker wall panel behind glass -->
        <rect x="66" y="52" width="228" height="82" rx="7" fill="#D2EFE3" fill-opacity="0.68" stroke="#538A78" stroke-width="2.2"/>
        <rect x="74" y="60" width="50" height="30" rx="3" fill="#BFE4D5" fill-opacity="0.55" stroke="#689E8C" stroke-width="1.4"/>
        <rect x="128" y="60" width="50" height="30" rx="3" fill="#BFE4D5" fill-opacity="0.55" stroke="#689E8C" stroke-width="1.4"/>
        <rect x="182" y="60" width="50" height="30" rx="3" fill="#BFE4D5" fill-opacity="0.55" stroke="#689E8C" stroke-width="1.4"/>
        <rect x="236" y="60" width="50" height="30" rx="3" fill="#BFE4D5" fill-opacity="0.55" stroke="#689E8C" stroke-width="1.4"/>
        <rect x="74" y="96" width="50" height="30" rx="3" fill="#BFE4D5" fill-opacity="0.55" stroke="#689E8C" stroke-width="1.4"/>
        <rect x="128" y="96" width="50" height="30" rx="3" fill="#BFE4D5" fill-opacity="0.55" stroke="#689E8C" stroke-width="1.4"/>
        <rect x="182" y="96" width="50" height="30" rx="3" fill="#BFE4D5" fill-opacity="0.55" stroke="#689E8C" stroke-width="1.4"/>
        <rect x="236" y="96" width="50" height="30" rx="3" fill="#BFE4D5" fill-opacity="0.55" stroke="#689E8C" stroke-width="1.4"/>
        <!-- Subtle recessed drawer pulls & lock dots -->
        <g fill="#538A78" opacity="0.52">
          <rect x="92" y="74" width="14" height="3" rx="1.5"/><rect x="146" y="74" width="14" height="3" rx="1.5"/>
          <rect x="200" y="74" width="14" height="3" rx="1.5"/><rect x="254" y="74" width="14" height="3" rx="1.5"/>
          <rect x="92" y="110" width="14" height="3" rx="1.5"/><rect x="146" y="110" width="14" height="3" rx="1.5"/>
          <rect x="200" y="110" width="14" height="3" rx="1.5"/><rect x="254" y="110" width="14" height="3" rx="1.5"/>
        </g>
        <!-- Soft glass reflection sweep -->
        <polygon points="98,53 124,53 100,133 74,133" fill="#FFFFFF" opacity="0.38"/>
        <polygon points="132,53 142,53 118,133 108,133" fill="#FFFFFF" opacity="0.22"/>
        <!-- Full-bleed lower armored titanium wainscoting & emerald security trim -->
        <rect x="-520" y="216" width="1400" height="280" fill="#70A392" opacity="0.22"/>
        <rect x="-520" y="213" width="1400" height="4" fill="#34D399" opacity="0.58"/>
        <!-- Overhead scanner bar & emerald beam (matched with conveyor) -->
        <polygon points="132,26 228,26 346,420 14,420" fill="url(#trCone)"/>
        <g>
          <polygon points="134,-6 226,-6 234,21 126,21" fill="#25423B" stroke="#2B1B12" stroke-width="2.5" stroke-linejoin="round"/>
          <rect x="136" y="19" width="88" height="6.5" rx="3" fill="#34D399" stroke="#2B1B12" stroke-width="1.9"/>
          <rect x="142" y="21" width="76" height="2.4" rx="1" fill="#D1FAE5"/>
        </g>
      `;break}return`<svg class="trade-bg-svg" viewBox="0 0 360 280" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${t}</svg>`}const Fe="#2B1B12",mt="rgba(43, 27, 18, 0.48)",gt=170,pt=110;function Ne(e,t){return jt(e)%Math.max(1,t)}function La(e){return e.startsWith("CUS")||e.startsWith("TYO")||e.startsWith("X-")?"#E6224C":e.startsWith("SEL")||e.startsWith("GVA")?"#0A92E6":"#C77406"}function Ti(e,t,i,o,r,a,l,n){switch(e.save(),e.lineJoin="round",e.lineCap="round",t.conditionId){case"dented":{const d=Ne(t.uid,4);e.translate(i,o),e.scale(r/gt,a/pt);const h=0,c=0,f=gt,y=pt;if(d===0)e.fillStyle="rgba(43, 27, 18, 0.22)",e.beginPath(),e.moveTo(h+12,c+16),e.lineTo(h+30,c+12),e.lineTo(h+46,c+2),e.lineTo(h+36,c+30),e.lineTo(h+8,c+40),e.closePath(),e.fill(),e.strokeStyle="rgba(255, 253, 246, 0.45)",e.lineWidth=2.4,e.beginPath(),e.moveTo(h+44,c+6),e.lineTo(h+34,c+28),e.lineTo(h+10,c+38),e.stroke(),e.strokeStyle=mt,e.lineWidth=2,e.beginPath(),e.moveTo(h+14,c+17),e.lineTo(h+32,c+25),e.lineTo(h+48,c+18),e.moveTo(h+32,c+25),e.lineTo(h+26,c+45),e.moveTo(h+8,c+39),e.lineTo(h+22,c+50),e.stroke(),e.strokeStyle="rgba(43, 27, 18, 0.34)",e.lineWidth=1.8,e.beginPath(),e.moveTo(h+f-24,c+y-5),e.lineTo(h+f-9,c+y-18),e.moveTo(h+f-15,c+y-5),e.lineTo(h+f-5,c+y-12),e.stroke();else if(d===1){const k=h+f;e.fillStyle="rgba(43, 27, 18, 0.22)",e.beginPath(),e.moveTo(k-12,c+16),e.lineTo(k-30,c+12),e.lineTo(k-46,c+2),e.lineTo(k-36,c+30),e.lineTo(k-8,c+40),e.closePath(),e.fill(),e.strokeStyle="rgba(255, 253, 246, 0.45)",e.lineWidth=2.4,e.beginPath(),e.moveTo(k-44,c+6),e.lineTo(k-34,c+28),e.lineTo(k-10,c+38),e.stroke(),e.strokeStyle=mt,e.lineWidth=2,e.beginPath(),e.moveTo(k-14,c+17),e.lineTo(k-32,c+25),e.lineTo(k-48,c+18),e.moveTo(k-32,c+25),e.lineTo(k-26,c+45),e.moveTo(k-8,c+39),e.lineTo(k-22,c+50),e.stroke(),e.strokeStyle="rgba(43, 27, 18, 0.34)",e.lineWidth=1.8,e.beginPath(),e.moveTo(h+22,c+y-5),e.lineTo(h+8,c+y-18),e.moveTo(h+14,c+y-5),e.lineTo(h+5,c+y-12),e.stroke()}else if(d===2){const k=h+f*.5;e.fillStyle="rgba(43, 27, 18, 0.19)",e.beginPath(),e.moveTo(k-46,c+2),e.quadraticCurveTo(k,c+20,k+46,c+2),e.lineTo(k+30,c+34),e.quadraticCurveTo(k,c+42,k-30,c+34),e.closePath(),e.fill(),e.strokeStyle="rgba(255, 253, 246, 0.42)",e.lineWidth=2.2,e.beginPath(),e.moveTo(k-32,c+32),e.quadraticCurveTo(k,c+40,k+32,c+32),e.stroke(),e.strokeStyle=mt,e.lineWidth=1.9,e.beginPath(),e.moveTo(k-42,c+14),e.lineTo(k-18,c+24),e.lineTo(k+16,c+26),e.lineTo(k+40,c+13),e.moveTo(k-18,c+24),e.lineTo(k-26,c+46),e.moveTo(k+16,c+26),e.lineTo(k+26,c+44),e.stroke()}else{const k=c+y*.52;e.fillStyle="rgba(43, 27, 18, 0.2)",e.beginPath(),e.moveTo(h,k-26),e.lineTo(h+13,k),e.lineTo(h,k+26),e.lineTo(h+32,k+12),e.lineTo(h+34,k-12),e.closePath(),e.fill();const u=h+f;e.beginPath(),e.moveTo(u,k-24),e.lineTo(u-12,k+2),e.lineTo(u,k+26),e.lineTo(u-30,k+14),e.lineTo(u-32,k-10),e.closePath(),e.fill(),e.strokeStyle=mt,e.lineWidth=2,e.beginPath(),e.moveTo(h+12,k),e.lineTo(h+44,k-10),e.moveTo(h+12,k),e.lineTo(h+40,k+14),e.moveTo(u-11,k+2),e.lineTo(u-42,k-8),e.moveTo(u-11,k+2),e.lineTo(u-38,k+14),e.stroke()}break}case"dusty":{const d=Ne(t.uid,3);e.translate(i,o),e.scale(r/gt,a/pt);const h=0,c=0,f=gt,y=pt;if(d===0){const k=[[h+26,c+20,16,.56],[h+50,c+14,12,.46],[h+18,c+42,11,.44],[h+f-24,c+18,15,.52],[h+f-32,c+y-16,13,.44],[h+36,c+y-14,11,.38]];for(const[u,s,m,p]of k)e.fillStyle=`rgba(238, 229, 210, ${p})`,e.beginPath(),e.arc(u,s,m,0,Math.PI*2),e.fill();e.fillStyle="rgba(244, 236, 218, 0.46)",e.fillRect(h+4,c+2,f-8,9),e.strokeStyle="rgba(255, 253, 246, 0.86)",e.lineWidth=1.7,e.beginPath(),e.moveTo(h+2,c+2),e.lineTo(h+48,c+15),e.moveTo(h+2,c+2),e.lineTo(h+18,c+46),e.moveTo(h+2,c+2),e.lineTo(h+34,c+34),e.moveTo(h+11,c+26),e.quadraticCurveTo(h+22,c+21,h+29,c+10),e.moveTo(h+17,c+42),e.quadraticCurveTo(h+34,c+30,h+44,c+15),e.stroke()}else if(d===1){const k=h+f;e.fillStyle="rgba(238, 229, 210, 0.44)",e.beginPath(),e.ellipse(h+f*.38,c+y*.46,56,22,-.25,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(k-36,c+28,32,18,.2,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(43, 27, 18, 0.12)",e.lineWidth=4,e.beginPath(),e.moveTo(h+28,c+58),e.quadraticCurveTo(h+58,c+42,h+92,c+48),e.moveTo(h+34,c+68),e.quadraticCurveTo(h+64,c+52,h+96,c+58),e.stroke(),e.strokeStyle="rgba(255, 253, 246, 0.88)",e.lineWidth=1.7,e.beginPath(),e.moveTo(k-2,c+2),e.lineTo(k-48,c+14),e.moveTo(k-2,c+2),e.lineTo(k-16,c+46),e.moveTo(k-2,c+2),e.lineTo(k-34,c+34),e.moveTo(k-10,c+26),e.quadraticCurveTo(k-22,c+20,k-29,c+9),e.moveTo(k-15,c+42),e.quadraticCurveTo(k-33,c+30,k-44,c+14),e.moveTo(k-34,c+34),e.lineTo(k-34,c+56),e.stroke(),e.fillStyle=Fe,e.beginPath(),e.arc(k-34,c+57,2.4,0,Math.PI*2),e.fill()}else{e.fillStyle="rgba(92, 62, 38, 0.16)",e.beginPath(),e.arc(h+44,c+64,22,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(92, 62, 38, 0.24)",e.lineWidth=1.8,e.stroke(),e.fillStyle="rgba(92, 62, 38, 0.13)",e.beginPath(),e.arc(h+62,c+76,13,0,Math.PI*2),e.fill();const k=[[h+20,c+y-12,20,.56],[h+48,c+y-8,15,.44],[h+f-22,c+y-14,18,.5],[h+f*.5,c+12,26,.36]];for(const[u,s,m,p]of k)e.fillStyle=`rgba(232, 222, 200, ${p})`,e.beginPath(),e.arc(u,s,m,0,Math.PI*2),e.fill();e.strokeStyle="rgba(255, 253, 246, 0.8)",e.lineWidth=1.6,e.beginPath(),e.moveTo(h+2,c+y-2),e.lineTo(h+38,c+y-12),e.moveTo(h+2,c+y-2),e.lineTo(h+14,c+y-38),e.moveTo(h+2,c+y-2),e.lineTo(h+28,c+y-28),e.moveTo(h+9,c+y-24),e.quadraticCurveTo(h+19,c+y-18,h+25,c+y-9),e.stroke(),e.fillStyle="rgba(255, 250, 236, 0.7)";for(const[u,s,m]of[[h+30,c+28,2],[h+86,c+22,1.8],[h+f-44,c+36,2.2],[h+58,c+96,1.7],[h+f-28,c+62,1.9]])e.beginPath(),e.arc(u,s,m,0,Math.PI*2),e.fill()}break}case"wax_sealed":{if(t.tier==="lacquer"||t.tier==="golden"||t.tier==="gacha_box"||t.tier==="furoshiki"||t.tier==="shogun_vault")break;const d=Ne(t.uid,2),h=(c,f,y,k)=>{e.strokeStyle=Fe,e.lineWidth=5,e.beginPath(),e.moveTo(c,f),e.lineTo(y,k),e.stroke(),e.strokeStyle="#EAD2A3",e.lineWidth=2.4,e.beginPath(),e.moveTo(c,f),e.lineTo(y,k),e.stroke()};if(d===0)h(i+2,n,i+r-2,n),h(l,o+2,l,o+a-2),e.save(),e.translate(l,n),e.fillStyle="rgba(43, 27, 18, 0.24)",e.beginPath(),e.arc(1,2,9.5,0,Math.PI*2),e.fill(),e.fillStyle="#C81E45",e.strokeStyle=Fe,e.lineWidth=2,e.beginPath(),e.ellipse(0,0,9.5,8.8,.2,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8A112F",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,5.5,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255, 253, 246, 0.45)",e.beginPath(),e.arc(-2.6,-2.5,1.8,0,Math.PI*2),e.fill(),e.restore();else{const c=i+r*.28,f=i+r*.72;h(c,o+2,c,o+a-2),h(f,o+2,f,o+a-2),e.save(),e.translate(c,n),e.fillStyle="rgba(43, 27, 18, 0.22)",e.beginPath(),e.roundRect(-8,-6,17,15,4),e.fill(),e.fillStyle="#B8A99A",e.strokeStyle=Fe,e.lineWidth=2,e.beginPath(),e.roundRect(-8.5,-7,17,14,4),e.fill(),e.stroke(),e.strokeStyle="#6E6055",e.lineWidth=1.5,e.beginPath(),e.moveTo(-4,-2),e.lineTo(4,-2),e.moveTo(-4,2),e.lineTo(4,2),e.stroke(),e.restore()}break}}e.restore()}function Mi(e,t,i,o,r=.04){const c=La(t.originCode),f=Ie(t.stickerText),y=t.conditionId==="no_address";if(e.save(),e.translate(i,o),e.rotate(r),e.lineJoin="round",e.lineCap="round",y){const s=Ne(t.uid,2);e.fillStyle="rgba(255, 248, 232, 0.38)",e.beginPath(),e.roundRect(-51,-26,102,52,6),e.fill(),e.strokeStyle="rgba(43, 27, 18, 0.2)",e.setLineDash([4,3]),e.lineWidth=1.2,e.stroke(),e.setLineDash([]);const m=(p=0,g=0)=>{e.beginPath(),s===0?(e.moveTo(-45+p,-26+g),e.lineTo(45+p,-26+g),e.quadraticCurveTo(51+p,-26+g,51+p,-20+g),e.lineTo(51+p,6+g),e.lineTo(37+p,10+g),e.lineTo(27+p,-26+32.5+g),e.lineTo(13+p,13+g),e.lineTo(-1+p,9+g),e.lineTo(-19+p,17+g),e.lineTo(-33+p,13+g),e.lineTo(-45+p,19+g),e.lineTo(-51+p,15+g),e.lineTo(-51+p,-20+g),e.quadraticCurveTo(-51+p,-26+g,-45+p,-26+g)):(e.moveTo(-45+p,-26+g),e.lineTo(45+p,-26+g),e.quadraticCurveTo(51+p,-26+g,51+p,-20+g),e.lineTo(51+p,17+g),e.lineTo(39+p,12+g),e.lineTo(29+p,18+g),e.lineTo(17+p,-26+35.5+g),e.lineTo(-3+p,13+g),e.lineTo(-15+p,7+g),e.lineTo(-31+p,11+g),e.lineTo(-43+p,-26+32.5+g),e.lineTo(-51+p,10+g),e.lineTo(-51+p,-20+g),e.quadraticCurveTo(-51+p,-26+g,-45+p,-26+g)),e.closePath()};e.fillStyle="rgba(43, 27, 18, 0.18)",m(1.5,2.5),e.fill(),e.save(),m(0,0),e.fillStyle="#FFFDF6",e.fill(),e.clip(),e.fillStyle=c,e.fillRect(-51,-26,102,17),e.strokeStyle=Fe,e.lineWidth=1.6,e.beginPath(),e.moveTo(-51,-9),e.lineTo(51,-9),e.stroke(),e.fillStyle="#FFFDF6",e.font='900 10.5px "Nunito Variable", ui-rounded, -apple-system, sans-serif',e.textAlign="left",e.textBaseline="middle",e.fillText(t.originCode,-51+5.5,-26+17/2+.5),e.textAlign="right",e.font="800 9.5px ui-monospace, monospace",e.fillText(Wt(t.weightKg),51-5.5,-26+17/2+.5),e.fillStyle=Fe,e.textAlign="left",e.font='900 9.6px "Nunito Variable", ui-rounded, -apple-system, sans-serif',e.fillText(f,-51+5.5,-1,90),e.restore(),e.strokeStyle=Fe,e.lineWidth=2,m(0,0),e.stroke(),e.restore();return}e.fillStyle="rgba(43, 27, 18, 0.18)",e.beginPath(),e.roundRect(-51+1.5,-26+2.5,102,52,6),e.fill(),e.fillStyle="#FFFDF6",e.beginPath(),e.roundRect(-51,-26,102,52,6),e.fill(),e.fillStyle=c,e.beginPath(),e.roundRect(-51,-26,102,17,[6,6,0,0]),e.fill(),e.strokeStyle=Fe,e.lineWidth=2.1,e.beginPath(),e.roundRect(-51,-26,102,52,6),e.stroke(),e.lineWidth=1.6,e.beginPath(),e.moveTo(-51,-9),e.lineTo(51,-9),e.stroke(),e.fillStyle="#FFFDF6",e.font='900 10.5px "Nunito Variable", ui-rounded, -apple-system, sans-serif',e.textAlign="left",e.textBaseline="middle",e.fillText(t.originCode,-51+5.5,-26+17/2+.5),e.textAlign="right",e.font="800 9.5px ui-monospace, monospace",e.fillText(Wt(t.weightKg),51-5.5,-26+17/2+.5),e.fillStyle=Fe,e.textAlign="left",e.font='900 10px "Nunito Variable", ui-rounded, -apple-system, sans-serif',e.fillText(f,-51+5.5,-9+10.5,91),e.fillStyle=Fe;const k=[2.2,1.2,3.2,1.2,2.2,2.2,1.2,3.2,1.2,2.2,1.2,3.2,2.2,1.2,2.2,1.2,2.5];let u=-45;for(const s of k){if(u+s>45)break;e.fillRect(u,26-15.5,s,9.5),u+=s+2.3}e.restore()}const be="#2B1B12",Qe="#FFFDF6",Xe="#FFE44D",Ea="#42E879",Ra="#45CCFF",_a="#F05E1A",Ml="#E6224C",vl="#7630D9",Pl="#6223BD",Bl="rgba(118, 48, 217, 0.38)";function Ha(e,t,i,o,r,a=be,l=1.5){const n=o*.33;e.beginPath();for(let d=0;d<8;d++){const h=Math.PI*d/4,c=d%2===0?o:n,f=t+Math.cos(h)*c,y=i+Math.sin(h)*c;d===0?e.moveTo(f,y):e.lineTo(f,y)}e.closePath(),e.fillStyle=r,e.fill(),e.strokeStyle=a,e.lineWidth=l,e.lineJoin="round",e.stroke()}function Fl(e,t,i,o,r=be,a=1.35){e.fillStyle=o,e.strokeStyle=r,e.lineWidth=a,e.beginPath(),e.roundRect(-t/2,-i/2,t,i,Math.min(2.2,i*.38)),e.fill(),e.stroke()}function Al(e,t,i,o=be,r=1.35){e.fillStyle=i,e.strokeStyle=o,e.lineWidth=r,e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.fill(),e.stroke(),t>=2.8&&(e.fillStyle=Qe,e.beginPath(),e.arc(-t*.28,-t*.28,t*.28,0,Math.PI*2),e.fill())}function Dl(e,t,i,o,r,a,l){const n=l?.dash??[6,5],d=l?.lineWidth??2.6;e.save(),e.translate(t,i),l?.rotation&&e.rotate(l.rotation),e.lineCap="round",e.setLineDash(n),e.globalAlpha=a*.72,e.strokeStyle=be,e.lineWidth=d+2.2,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.stroke(),e.globalAlpha=a,e.strokeStyle=r,e.lineWidth=d,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.restore()}function Ll(e,t,i,o,r=Xe){const a=o==="down"?3.5:-3.5;e.save(),e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t-6,i-a),e.lineTo(t,i+a),e.lineTo(t+6,i-a),e.strokeStyle=be,e.lineWidth=5.6,e.stroke(),e.strokeStyle=r,e.lineWidth=2.6,e.stroke(),e.restore()}function ti(){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function El(e,t,i,o,r="#E0F7FF"){e.save(),e.translate(t,i),e.fillStyle=r,e.strokeStyle=be,e.lineWidth=Math.max(1.4,Math.min(2.1,o*.34)),e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=Qe,e.beginPath(),e.arc(-o*.3,-o*.3,Math.max(1.2,o*.3),0,Math.PI*2),e.fill(),e.restore()}function Rl(e,t,i,o,r,a=Ra){e.save(),e.translate(t,i),e.rotate(r),e.fillStyle=a,e.strokeStyle=be,e.lineWidth=1.6,e.lineJoin="round",e.beginPath(),e.moveTo(o*1.35,0),e.quadraticCurveTo(0,-o*.95,-o*.85,0),e.quadraticCurveTo(0,o*.95,o*1.35,0),e.closePath(),e.fill(),e.stroke(),e.fillStyle=Qe,e.beginPath(),e.arc(-o*.15,-o*.18,Math.max(1,o*.24),0,Math.PI*2),e.fill(),e.restore()}function _l(e,t,i,o,r,a,l=5){o<=1||a<=.01||(e.save(),e.globalAlpha=Math.max(0,Math.min(1,a)),e.strokeStyle=be,e.lineWidth=l+3.2,e.beginPath(),e.arc(t,i,o,0,Math.PI*2),e.stroke(),e.strokeStyle=r,e.lineWidth=l,e.beginPath(),e.arc(t,i,o,0,Math.PI*2),e.stroke(),e.restore())}function Hl(e,t,i,o=Xe){if(ti())return;const r=document.createElement("span");r.className="pop-impact-ring",r.setAttribute("aria-hidden","true"),r.style.left=`${t}%`,r.style.top=`${i}%`,r.style.setProperty("--ring-color",o),e.appendChild(r);const a=()=>r.remove();r.addEventListener("animationend",a,{once:!0}),window.setTimeout(a,650)}function Gl(e,t,i,o=[Xe,Qe,Ea],r=14,a=!1){if(!ti())for(let l=0;l<r;l++){const n=Math.PI*2*l/r+(Math.random()-.5)*.35,d=54+Math.random()*72,h=Math.round(Math.cos(n)*d),c=Math.round(Math.sin(n)*d-14),f=14+Math.round(Math.random()*10),y=Math.round((Math.random()-.5)*160),k=Math.round(Math.random()*75),u=o[l%o.length],s=a&&l%3===1,m=document.createElement("span");m.className="pop-spark-particle",m.setAttribute("aria-hidden","true"),m.style.left=`${t}%`,m.style.top=`${i}%`,m.style.setProperty("--sx",`${h}px`),m.style.setProperty("--sy",`${c}px`),m.style.setProperty("--srot",`${y}deg`),m.style.animationDelay=`${k}ms`,m.innerHTML=s?`<svg width="${f}" height="${f}" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="10" rx="3" fill="${u}" stroke="${be}" stroke-width="2.2"/></svg>`:`<svg width="${f}" height="${f}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 L14.8 9.2 L22.5 12 L14.8 14.8 L12 22.5 L9.2 14.8 L1.5 12 L9.2 9.2 Z" fill="${u}" stroke="${be}" stroke-width="2.1" stroke-linejoin="round"/></svg>`,e.appendChild(m);const p=()=>m.remove();m.addEventListener("animationend",p,{once:!0}),window.setTimeout(p,800+k)}}const Ga={glass:"rattleGlass",metal:"rattleMetal",ticking:"rattleTicking",rustle:"rattleRustle",mystery:"rattleMystery"};class Ia{constructor(t,i,o){S(this,"root");S(this,"parcel");S(this,"cb");S(this,"stageEl",null);S(this,"canvas",null);S(this,"ctx",null);S(this,"resizeObserver",null);S(this,"resizeHandler");S(this,"canvasW",0);S(this,"canvasH",0);S(this,"hasDrawnOnce",!1);S(this,"lastXrayBtnKey","");S(this,"sceneCache",new Sa);S(this,"rafId",0);S(this,"lastTs",0);S(this,"beltOffset",0);S(this,"beltTravel",0);S(this,"slideProgress",0);S(this,"exiting",!1);S(this,"destroyed",!1);S(this,"xrayBusy",!1);S(this,"shakeTimer",0);S(this,"soundWaveTimer",0);S(this,"xrayTimer",0);S(this,"rattleBubbleTimer",0);S(this,"skipTimer",null);S(this,"unsubscribeLifecycle",null);S(this,"visibilityHandler");S(this,"keyHandler");S(this,"loop",t=>{if(this.destroyed)return;const i=Math.min(.05,Math.max(.001,(t-this.lastTs)/1e3));this.lastTs=t,document.hidden||A.isPaused||A.isAdOpen||this.cb.isModalOpen()?(!this.hasDrawnOnce||!this.exiting&&this.slideProgress<1)&&(!this.exiting&&this.slideProgress<1&&(this.slideProgress=1),this.draw(),this.hasDrawnOnce=!0):(this.update(i),this.draw(),this.hasDrawnOnce=!0),this.rafId=requestAnimationFrame(this.loop)});this.root=t,this.parcel=i,this.cb=o,this.resizeHandler=()=>{if(this.destroyed)return;const r=this.canvas?.clientWidth||this.stageEl?.clientWidth||0,a=this.canvas?.clientHeight||this.stageEl?.clientHeight||0;r>0&&a>0&&(this.canvasW=r,this.canvasH=a),this.hasDrawnOnce=!1},this.visibilityHandler=()=>{!document.hidden&&!this.destroyed&&(this.sceneCache.invalidate(),this.hasDrawnOnce=!1,this.lastTs=performance.now())},this.keyHandler=r=>{if(document.hidden||A.isPaused||A.isAdOpen||this.cb.isModalOpen()||r.repeat||r.metaKey||r.ctrlKey||r.altKey)return;const a=r.target?.tagName;if(!(a==="INPUT"||a==="TEXTAREA"||a==="SELECT"))if(r.code==="Space"){if(a==="BUTTON")return;if(r.preventDefault(),this.isQuickOpenFreeParcel()){this.handleBuy();return}this.triggerShake()}else if(r.code==="KeyX")this.triggerXray();else if(r.code==="Enter"||r.code==="KeyB"){if(r.code==="Enter"&&a==="BUTTON")return;this.handleBuy()}else(r.code==="ArrowRight"||r.code==="KeyS")&&this.handleSkip()}}mount(){this.destroyed=!1,this.renderDom(),window.addEventListener("keydown",this.keyHandler),window.addEventListener("resize",this.resizeHandler),document.addEventListener("visibilitychange",this.visibilityHandler),window.addEventListener("pageshow",this.visibilityHandler),this.unsubscribeLifecycle?.(),this.unsubscribeLifecycle=A.onLifecycle({onPause:()=>{},onResume:()=>{this.destroyed||(this.sceneCache.invalidate(),this.hasDrawnOnce=!1,this.lastTs=performance.now())}}),this.lastTs=performance.now(),this.loop(this.lastTs)}destroy(){this.destroyed=!0,cancelAnimationFrame(this.rafId),this.skipTimer!==null&&(clearTimeout(this.skipTimer),this.skipTimer=null),this.unsubscribeLifecycle?.(),this.unsubscribeLifecycle=null,this.resizeObserver?.disconnect(),this.resizeObserver=null,window.removeEventListener("keydown",this.keyHandler),window.removeEventListener("resize",this.resizeHandler),document.removeEventListener("visibilitychange",this.visibilityHandler),window.removeEventListener("pageshow",this.visibilityHandler)}isParcelFree(){return this.parcel.price<=0||!!this.parcel.isGoldenFree}setParcel(t){this.skipTimer!==null&&(clearTimeout(this.skipTimer),this.skipTimer=null),this.parcel=t,this.slideProgress=0,this.exiting=!1,this.shakeTimer=0,this.soundWaveTimer=0,this.xrayTimer=0,this.rattleBubbleTimer=0,this.hasDrawnOnce=!1,this.syncParcelUi()}isQuickOpenFreeParcel(){return this.isParcelFree()&&($.data.parcelsOpened===0||!!this.parcel.isGoldenFree)}updateMicroHint(){const t=this.root.querySelector(".shake-micro-hint");if(!t)return;const i=A.isTouchDevice();if(this.isQuickOpenFreeParcel()){t.classList.add("is-free-cta");const o=this.parcel.isGoldenFree?i?"goldenBoxHint":"goldenBoxHintDesktop":i?"firstBoxHint":"firstBoxHintDesktop";t.innerHTML=`${ne("sparkle","sm")} ${E(o)}`}else t.classList.remove("is-free-cta"),t.innerHTML=`${ne("tap","sm")} ${E(i?"shakeHint":"shakeHintDesktop")}`}syncParcelUi(){const t=pe[this.parcel.tier],i=this.isParcelFree(),o=!!this.parcel.isGoldenFree,r=i?E("freeGoldenBadge"):me(this.parcel.price),a=E(i?"openParcelFree":"buyParcel"),l=this.root.querySelector(".conveyor-tier-badge");if(l){l.style.setProperty("--tier-color",t.badgeColor),l.classList.toggle("is-boosted",o);const f=l.querySelector('[data-role="tier-name"]');f&&(f.textContent=Ie(t.name));const y=l.querySelector('[data-role="tier-boost-tag"]');y&&(o?(y.innerHTML=ue("sparkle","xs"),y.style.display="inline-flex"):y.style.display="none")}const n=this.root.querySelector('[data-role="buy-label"]');n&&(n.textContent=a);const d=this.root.querySelector(".btn-price");d&&(d.textContent=r);const h=this.root.querySelector(".xray-overlay");h&&(h.style.display="none",h.innerHTML="");const c=this.root.querySelector(".rattle-bubble");c&&(c.style.display="none"),this.updateMicroHint(),this.refreshButtons()}refreshButtons(){const t=this.root.querySelector('[data-action="skip"]'),i=this.root.querySelector('[data-action="xray"]'),o=this.root.querySelector('[data-action="buy"]'),r=this.root.querySelector('[data-action="golden-claim"]'),a=$.goldenEventReady&&A.isRewardedAvailable();if(r&&(r.style.display=a?"inline-flex":"none"),t){const l=!!this.parcel.isGoldenFree||$.data.parcelsOpened===0;t.disabled=l,t.classList.toggle("btn-disabled",l)}if(i){const l=A.hasPurchase("unlimited_xray"),n=We($.data),d=$.data.xrayCharges,h=$.getXrayNextRegenSec(),c=A.isRewardedAvailable(),f=`${l?1:0}|${d}|${n}|${h}|${this.parcel.xrayRevealed?1:0}|${c?1:0}`;if(f!==this.lastXrayBtnKey)if(this.lastXrayBtnKey=f,l)i.innerHTML=`
            <span class="btn-buy-top">${ue("xray","md")}<span>${E("xrayScan")}</span></span>
            <span class="btn-sub-pill is-inf">${ue("infinity","xs")}</span>
          `,i.disabled=!1,i.classList.remove("btn-ad","btn-disabled");else if(d>0||this.parcel.xrayRevealed){const k=d<n&&h>0?` (${Dt(h)})`:"";i.innerHTML=`
            <span class="btn-buy-top">${ue("xray","md")}<span>${E("xrayScan")}</span></span>
            <span class="btn-sub-pill">${d}/${n}${k}</span>
          `,i.disabled=!1,i.classList.remove("btn-ad","btn-disabled")}else if(c){const k=h>0?` (${Dt(h)})`:"";i.innerHTML=`
            <span class="btn-buy-top">${ue("video","sm")}<span>+3</span></span>
            <span class="btn-sub-pill">0/${n}${k}</span>
          `,i.disabled=!1,i.classList.remove("btn-disabled"),i.classList.add("btn-ad")}else{const k=h>0?` (${Dt(h)})`:"";i.innerHTML=`
            <span class="btn-buy-top">${ue("xray","md")}<span>${E("xrayScan")}</span></span>
            <span class="btn-sub-pill">0/${n}${k}</span>
          `,i.disabled=!0,i.classList.remove("btn-ad"),i.classList.add("btn-disabled")}const y=Mt($.data)?.id==="first_xray"&&($.data.missionStats?.xrays||0)===0&&!this.parcel.xrayRevealed;i.classList.toggle("btn-xray-pulse",y)}if(o){const l=this.isParcelFree()||$.data.money>=this.parcel.price;o.classList.toggle("btn-disabled",!l),o.classList.toggle("btn-pulse-cta",$.data.parcelsOpened===0)}}renderDom(){const t=pe[this.parcel.tier],i=this.isParcelFree(),o=!!this.parcel.isGoldenFree,r=i?E("freeGoldenBadge"):me(this.parcel.price),a=E(i?"openParcelFree":"buyParcel"),l=i||$.data.money>=this.parcel.price,n=o?ue("sparkle","xs"):"";this.lastXrayBtnKey="",this.hasDrawnOnce=!1,this.root.innerHTML=`
      <div class="phase-conveyor">
        <div class="conveyor-stage">
          <canvas class="conveyor-canvas"></canvas>
          <div class="xray-overlay" style="display:none"></div>
          <div class="rattle-bubble" style="display:none"></div>
          <div class="conveyor-tier-badge ${o?"is-boosted":""}" style="--tier-color:${t.badgeColor}">
            <span class="tier-dot"></span>
            <span data-role="tier-name">${Ie(t.name)}</span>
            <span class="tier-boost-tag" data-role="tier-boost-tag" style="display:${o?"inline-flex":"none"}">${n}</span>
          </div>
          <button
            class="golden-fab"
            type="button"
            data-action="golden-claim"
            style="display:none"
            title="${E("goldenBanner")}"
          >
            ${ue("video","sm")}
            <span>${E("goldenShort")}</span>
          </button>
          <button class="shake-micro-hint" type="button" data-action="hint-cta">${ne("tap","sm")} ${E("shakeHint")}</button>
        </div>

        <div class="conveyor-actions">
          <button class="btn btn-secondary btn-skip ${o?"btn-disabled":""}" type="button" data-action="skip" ${o?"disabled":""}>
            ${ue("skip","md")}<span>${E("skipParcel")}</span>
          </button>
          <button class="btn btn-xray" type="button" data-action="xray"></button>
          <button class="btn btn-primary btn-buy ${l?"":"btn-disabled"}" type="button" data-action="buy">
            <span class="btn-buy-top">${ue("parcel","md")}<span data-role="buy-label">${a}</span></span>
            <span class="btn-price">${r}</span>
          </button>
        </div>
      </div>
    `,this.stageEl=this.root.querySelector(".conveyor-stage"),this.canvas=this.root.querySelector(".conveyor-canvas"),this.ctx=this.canvas?.getContext("2d")||null,this.canvasW=0,this.canvasH=0,this.resizeObserver?.disconnect(),this.resizeObserver=null;const d=this.stageEl??this.canvas;d&&typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(c=>{const f=c[0]?.contentRect;f&&f.width>0&&f.height>0&&(this.canvasW=f.width,this.canvasH=f.height,this.hasDrawnOnce=!1)}),this.resizeObserver.observe(d)),this.resizeCanvas();const h=()=>{if(this.isQuickOpenFreeParcel()){this.handleBuy();return}this.triggerShake()};this.canvas?.addEventListener("pointerdown",h),this.root.querySelector('[data-action="hint-cta"]')?.addEventListener("click",h),this.root.querySelector('[data-action="skip"]')?.addEventListener("click",()=>{this.handleSkip()}),this.root.querySelector('[data-action="xray"]')?.addEventListener("click",()=>{this.triggerXray()}),this.root.querySelector('[data-action="buy"]')?.addEventListener("click",()=>{this.handleBuy()}),this.root.querySelector('[data-action="golden-claim"]')?.addEventListener("click",()=>{this.destroyed||(K.playClick(),this.cb.onClaimGolden())}),this.updateMicroHint(),this.refreshButtons()}resizeCanvas(){if(!this.canvas)return!1;let t=this.canvasW,i=this.canvasH;if(t<10||i<10){if(t=this.canvas.clientWidth||this.stageEl?.clientWidth||0,i=this.canvas.clientHeight||this.stageEl?.clientHeight||0,t<10||i<10)return!1;this.canvasW=t,this.canvasH=i}const o=Math.min(window.devicePixelRatio||1,2),r=Math.max(1,Math.round(t*o)),a=Math.max(1,Math.round(i*o));return(this.canvas.width!==r||this.canvas.height!==a)&&(this.canvas.width=r,this.canvas.height=a),!0}triggerShake(){if(this.exiting||this.xrayBusy||this.destroyed)return;this.shakeTimer=.48,this.soundWaveTimer=.7,K.playRattle(this.parcel.rattle);const t=E(Ga[this.parcel.rattle]);this.rattleBubbleTimer=1.65;const i=this.root.querySelector(".rattle-bubble");i&&(i.innerHTML=`${ne("soundWave","md")}<span>${t}</span>`,i.style.display="inline-flex",i.classList.remove("pop"),i.offsetWidth,i.classList.add("pop")),($.data.tutorialStep===0||$.data.parcelsOpened<=2)&&J.trackTutorialStep("first_shake",1),$.data.tutorialStep===0&&($.advanceTutorial(1),this.refreshButtons())}async triggerXray(){if(!(this.exiting||this.xrayBusy||this.destroyed)){if(this.parcel.xrayRevealed){if(this.xrayTimer>.2)return;this.xrayTimer=3,K.playXray(),this.showXrayOverlay();return}if(!A.hasPurchase("unlimited_xray")&&$.data.xrayCharges<=0){if(!A.isRewardedAvailable())return;this.xrayBusy=!0;try{await A.showRewardedVideo("conveyor_xray")?($.refillXray(3),K.playUpgrade(),this.destroyed||this.refreshButtons()):this.destroyed||this.cb.onToast(E("adUnavailable"))}finally{this.xrayBusy=!1}return}this.xrayTimer>.2||$.useXrayCharge()&&(this.parcel.xrayRevealed=!0,this.xrayTimer=3,$.data.parcelsOpened<=2&&J.trackTutorialStep("first_xray",2),K.playXray(),this.showXrayOverlay(),this.refreshButtons())}}showXrayOverlay(){const t=this.root.querySelector(".xray-overlay");if(!t)return;const i=Vo($.data),o=Wo($.data),r=qo($.data);let a=0;const l=this.parcel.items.map(h=>{const c=Ge[h.templateId];if(!c)return"";const f=It[h.rarity],y=i&&!$.data.collectionIds.includes(c.id),k=o&&h.isDirty;return r&&(a+=zo(h,$.data)),`
          <div class="xray-item" style="--rar:${f.color}">
            ${y?`<span class="xray-new-tag">${E("xrayNewShort")}</span>`:""}
            ${k?`<span class="xray-dirty-tag" title="${E("scrubTitle")}">${ue("sparkle","xs")}</span>`:""}
            <div class="xray-svg">${da(c,{xray:!0,size:96})}</div>
            <div class="xray-rar">${Ie(f.name)}</div>
          </div>
        `}).join("");let n="";if(r){const h=this.parcel.price,c=h<=0||a>=h*1.15,f=!c&&a>=h*.85,y=c?"is-profit":f?"is-even":"is-risk",k=E(c?"xrayVerdictProfit":f?"xrayVerdictFair":"xrayVerdictRisk");n=`<div class="xray-verdict ${y}"><span>${k}</span><b>~${me(a)}</b></div>`}const d=this.parcel.items.length<=1?"is-one":this.parcel.items.length===2?"is-two":"is-three";t.innerHTML=`<div class="xray-scanline"></div><div class="xray-stack"><div class="xray-items ${d}">${l}</div>${n}</div>`,t.style.display="flex"}handleSkip(){if(this.exiting||this.xrayBusy||this.destroyed||this.parcel.isGoldenFree||$.data.parcelsOpened===0)return;K.playSkip(),this.exiting=!0,this.slideProgress=Math.max(1,this.slideProgress);const t=1+$.data.upgrades.speed*.14,i=Math.max(115,Math.min(250,Math.round(240/t)));this.skipTimer=window.setTimeout(()=>{this.skipTimer=null,this.cb.onSkip()},i)}handleBuy(){if(!(this.exiting||this.xrayBusy||this.destroyed)){if(!this.isParcelFree()&&!$.spendMoney(this.parcel.price)){K.playError(),this.cb.onToast(E("notEnoughCoins"));return}K.playClick(),$.advanceTutorial(2),this.cb.onBuy(this.parcel)}}update(t){const i=1+$.data.upgrades.speed*.14;let o=0;if(!this.exiting&&this.slideProgress<1?(this.slideProgress=Math.min(1,this.slideProgress+t*2.5*i),o=t*165*i):this.exiting?(this.slideProgress+=t*3.6*i,o=t*230*i):o=0,this.beltTravel+=o,this.beltOffset=this.beltTravel%32,this.shakeTimer>0&&(this.shakeTimer=Math.max(0,this.shakeTimer-t)),this.soundWaveTimer>0&&(this.soundWaveTimer=Math.max(0,this.soundWaveTimer-t)),this.rattleBubbleTimer>0&&(this.rattleBubbleTimer=Math.max(0,this.rattleBubbleTimer-t),this.rattleBubbleTimer===0)){const r=this.root.querySelector(".rattle-bubble");r&&(r.style.display="none")}if(this.xrayTimer>0&&(this.xrayTimer=Math.max(0,this.xrayTimer-t),this.xrayTimer===0)){const r=this.root.querySelector(".xray-overlay");r&&(r.style.display="none")}}draw(){if(!this.canvas||!this.ctx||!this.resizeCanvas())return;const t=this.ctx,i=Math.min(window.devicePixelRatio||1,2),o=this.canvas.width/i,r=this.canvas.height/i;t.save(),t.scale(i,i),t.clearRect(0,0,o,r);const a=ae($.data.currentLocation),l=wa(a.id),n=performance.now()*.001,d=r*.72,h=20,c=d-h,f=Math.min(62,Math.max(Math.min(52,r*.28),r*.16)),y=d+f;this.sceneCache.draw(t,a.id,o,r,i,c,y),Fa(t,a.id,o,c,n),Aa(t,a.id,o,c,n);const k=Math.max(0,r-y);if(k>0)for(const H of[o*.17,o*.83])t.fillStyle="rgba(20, 12, 8, 0.24)",t.beginPath(),t.ellipse(H,r-2,16,4.5,0,0,Math.PI*2),t.fill(),t.fillStyle=l.legFill,t.fillRect(H-9,y,18,k),t.fillStyle=l.legHighlight,t.fillRect(H-7,y,5,k),t.fillStyle="rgba(20, 12, 8, 0.28)",t.fillRect(H-11,y,22,6),l.legAccent&&(t.fillStyle=l.legAccent,t.fillRect(H-9,y+Math.min(18,k*.32),18,4.5)),t.strokeStyle="#2B1B12",t.lineWidth=2.4,t.strokeRect(H-9,y,18,k);const u=t.createLinearGradient(0,c,0,d);u.addColorStop(0,l.deckTop),u.addColorStop(1,l.deckBottom),t.fillStyle=u,t.fillRect(0,c,o,h),t.fillStyle=l.backRailFill,t.fillRect(0,c-4.5,o,5.5),t.fillStyle="#2B1B12",t.fillRect(0,c-5.5,o,2.2),t.fillRect(0,c+.5,o,2);const s=32;for(let H=-s+this.beltOffset;H<o+s;H+=s)t.fillStyle="rgba(43, 27, 18, 0.36)",t.fillRect(H,c+3,4,h-4),t.fillStyle="rgba(255, 250, 240, 0.16)",t.fillRect(H+4,c+3,2,h-4);const m=t.createLinearGradient(0,d,0,y);if(m.addColorStop(0,l.chassisTop),m.addColorStop(1,l.chassisBottom),t.fillStyle=m,t.fillRect(0,d,o,f),l.bumperMode==="hazard"){t.save(),t.beginPath(),t.rect(0,d,o,9.5),t.clip(),t.fillStyle="#FFE44D",t.fillRect(0,d,o,9.5),t.fillStyle="#2B1B12";for(let H=-18;H<o+24;H+=22)t.beginPath(),t.moveTo(H,d+9.5),t.lineTo(H+9,d+9.5),t.lineTo(H+15,d),t.lineTo(H+6,d),t.closePath(),t.fill();t.restore()}else{const H=t.createLinearGradient(0,d,0,d+9.5);if(l.bumperMode==="sky"?(H.addColorStop(0,"#7DD3FC"),H.addColorStop(1,"#0284C7")):l.bumperMode==="brass"?(H.addColorStop(0,"#FFF1B8"),H.addColorStop(.55,"#F2C96B"),H.addColorStop(1,"#B87B1E")):l.bumperMode==="neon"?(H.addColorStop(0,"#6EE7B7"),H.addColorStop(1,"#059669")):(H.addColorStop(0,"#FFE44D"),H.addColorStop(1,"#FFAD14")),t.fillStyle=H,t.fillRect(0,d,o,9.5),l.bumperMode==="brass"){t.fillStyle="#7C4B0C";for(let D=16;D<o-8;D+=34)t.beginPath(),t.arc(D,d+4.8,1.4,0,Math.PI*2),t.fill()}}t.fillStyle="#2B1B12",t.fillRect(0,d-1.2,o,2.4),t.fillRect(0,d+8.5,o,2.2),t.fillRect(0,y-2.4,o,2.6),l.underGlow&&(t.fillStyle=l.underGlow,t.fillRect(0,y,o,3));for(let H=-s+this.beltOffset;H<o+s;H+=s)t.fillStyle=l.deckTop,t.fillRect(H-1,d-2.5,6,5),t.strokeStyle="#2B1B12",t.lineWidth=1.8,t.strokeRect(H-1,d-2.5,6,5);const p=d+9+(f-11)*.5,g=Math.min(11.5,(f-22)*.48);t.fillStyle="#1D1815",t.fillRect(0,p-g-3,o,g*2+6),t.strokeStyle="#2B1B12",t.lineWidth=2,t.beginPath(),t.moveTo(0,p-g-3),t.lineTo(o,p-g-3),t.moveTo(0,p+g+3),t.lineTo(o,p+g+3),t.stroke();const B=this.beltTravel/Math.max(8,g);for(let H=26;H<o-12;H+=48)Math.abs(H-o/2)<62||(t.save(),t.translate(H,p),t.beginPath(),t.arc(0,0,g,0,Math.PI*2),t.fillStyle=l.rollerFill,t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=2.3,t.stroke(),t.rotate(B),t.strokeStyle=l.rollerSpoke,t.lineWidth=2,t.beginPath(),t.moveTo(-g+3,0),t.lineTo(g-3,0),t.moveTo(0,-g+3),t.lineTo(0,g-3),t.stroke(),t.beginPath(),t.arc(0,0,3.2,0,Math.PI*2),t.fillStyle=l.rollerHub,t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=1.6,t.stroke(),t.restore());const M=104,b=30,F=o/2-M/2,v=p-b/2;t.fillStyle=l.lcdBezel,t.beginPath(),t.roundRect(F-5,v-4,M+10,b+8,9),t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=2.4,t.stroke(),t.fillStyle="#181412",t.beginPath(),t.roundRect(F,v,M,b,6),t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=1.8,t.stroke();const T=!this.exiting&&this.slideProgress>.92;let P=T?l.lcdTextActive:"#857970",w=null;T&&Zo($.data)&&(this.parcel.weightKg>=3.2||this.parcel.items.length>=3?(P="#FFE44D",w="#42E879"):this.parcel.weightKg<=1.15&&this.parcel.items.length===1&&(P="#FF8FA3",w="#FF4D6D")),t.fillStyle=P,t.font="800 13px ui-monospace, SFMono-Regular, Menlo, monospace",t.textAlign="center",t.textBaseline="middle";const L=E("weightUnit").toUpperCase(),G=T?Wt(this.parcel.weightKg,!0):`---${gr()}- ${L}`;t.fillText(G,o/2+(w?4:0),p+.5),w&&(t.fillStyle=w,t.beginPath(),t.arc(F+10,p+.5,3.2,0,Math.PI*2),t.fill());const z=H=>1-Math.pow(1-Math.min(1,H),3);let ee=o/2;this.exiting?ee=o/2+o*.85*(this.slideProgress-1):ee=-110+(o/2+110)*z(this.slideProgress);const Y=this.shakeTimer>0?Math.sin(this.shakeTimer*52)*.14*(this.shakeTimer/.48):0,U=this.shakeTimer>0?Math.abs(Math.sin(this.shakeTimer*26))*12:0,te=d-8,se=te-U,j=Math.max(0,Math.min(1,(o-380)/380)),I=.78+j*.34,X=.38,Q=.56+j*.06,le=Math.min(I,r*X/186,o*Q/224);if(t.fillStyle="rgba(43, 27, 18, 0.28)",t.beginPath(),t.ellipse(ee,te+1.5,Math.max(46,(88-U*.8)*le),7*le,0,0,Math.PI*2),t.fill(),this.soundWaveTimer>0){const H=1-this.soundWaveTimer/.7,D=Math.max(0,1-H*H);t.save(),t.lineCap="round",t.lineJoin="round",t.globalAlpha=D;for(const N of[-1,1]){const O=ee+N*(88*le+H*26),Z=se-78*le,oe=N>0?0:Math.PI,ve=15+H*18;t.beginPath(),t.arc(O,Z,ve,oe-.68,oe+.68),t.strokeStyle=be,t.lineWidth=7,t.stroke(),t.strokeStyle=_a,t.lineWidth=3.4,t.stroke();const Ke=26+H*26;t.globalAlpha=D*.85,t.beginPath(),t.arc(O+N*2,Z,Ke,oe-.56,oe+.56),t.strokeStyle=be,t.lineWidth=5.4,t.stroke(),t.strokeStyle=Xe,t.lineWidth=2.4,t.stroke(),t.globalAlpha=D}t.restore()}t.save(),t.translate(ee,se),t.scale(le,le),t.rotate(Y),this.drawParcelArt(t,this.parcel,n),t.restore(),t.restore()}drawParcelArt(t,i,o){const r=i.tier,a=pe[r],l=i.conditionId,n=l==="dented",d=l==="inspected",h=n?Ne(i.uid,4):-1,c=d?Ne(i.uid,2):-1,f=l==="wax_sealed"?Ne(i.uid,2):-1,y=r==="suitcase"?220:208,k=r==="suitcase"?142:156,u=-y/2,s=-k,m=21,p=17,g="#2B1B12";t.lineJoin="round",t.lineCap="round";const B=(M,b=14)=>{const F=(v,T,P,w)=>{const L=(v+T)/2,G=T-v;t.fillStyle=w,t.strokeStyle=g,t.lineWidth=2.2,t.beginPath(),t.moveTo(v,M+4),t.quadraticCurveTo(v+G*.12,M-P*.9,L-G*.14,M-P),t.quadraticCurveTo(L,M-P*.6,L+G*.16,M-P*.92),t.quadraticCurveTo(T-G*.08,M-P*.78,T,M+4),t.closePath(),t.fill(),t.stroke()};F(-60,4,b,"#EAD6B2"),F(-12,58,b*.88,"#FFF3D6"),F(-34,24,b*.62,"#FFFDF6")};if(r==="golden"){const b=114*(.92+.08*Math.sin(o*3.2)),F=t.createRadialGradient(0,-k/2,18,0,-k/2,b);F.addColorStop(0,"rgba(255, 228, 77, 0.62)"),F.addColorStop(1,"rgba(255, 228, 77, 0)"),t.fillStyle=F,t.beginPath(),t.arc(0,-k/2,b,0,Math.PI*2),t.fill();const v=[[u-14,s-16,9.5,0,Xe],[u+y+15,s-8,8.5,1.7,Qe],[u-18,-32,7.5,3.1,Qe],[u+y+14,-46,9,4.6,Xe]];for(const[T,P,w,L,G]of v){const z=.35+.65*Math.pow(.5+.5*Math.sin(o*3.4+L),2);t.save(),t.translate(T,P+Math.sin(o*2.2+L)*3),t.globalAlpha=.5+z*.5,Ha(t,0,0,w*(.65+z*.4),G,be,1.5),t.restore()}}if(r==="suitcase"){const M=d&&c%2===1;if(t.save(),d){const T=M?u+14:u+y-14;t.translate(T,s),t.rotate(M?-.09:.09),t.translate(-T,-s-10)}else n&&(t.translate(0,s),t.rotate(h===1?.045:-.045),t.translate(0,-s));t.strokeStyle=g,t.lineWidth=11,t.beginPath(),t.moveTo(-26,s-6),t.lineTo(-26,s-23),t.lineTo(26,s-23),t.lineTo(26,s-6),t.stroke(),t.strokeStyle="#FFAD14",t.lineWidth=5.5,t.stroke(),t.fillStyle=a.colorMain,t.beginPath(),t.roundRect(u+5,s-11,y-10,22,10),t.fill(),t.strokeStyle=g,t.lineWidth=2.8,t.stroke(),t.restore(),d&&(t.fillStyle="#24160F",t.beginPath(),t.roundRect(u+10,s-9,y-20,14,4),t.fill(),B(s+2,9));const b=()=>{const T=u+y;t.beginPath(),n&&h===1?(t.moveTo(u+15,s),t.lineTo(T-48,s),t.lineTo(T-30,s+12),t.lineTo(T-14,s+16),t.lineTo(T-9,s+36),t.lineTo(T,s+56),t.lineTo(T,-15),t.quadraticCurveTo(T,0,T-15,0),t.lineTo(u+15,0),t.quadraticCurveTo(u,0,u,-15),t.lineTo(u,s+15),t.quadraticCurveTo(u,s,u+15,s),t.closePath()):n&&h===3?(t.moveTo(u+15,s),t.lineTo(T-15,s),t.quadraticCurveTo(T,s,T,s+15),t.lineTo(T,s+40),t.lineTo(T-10,s+k*.54),t.lineTo(T,s+k-38),t.lineTo(T,-15),t.quadraticCurveTo(T,0,T-15,0),t.lineTo(u+15,0),t.quadraticCurveTo(u,0,u,-15),t.lineTo(u,s+k-38),t.lineTo(u+11,s+k*.52),t.lineTo(u,s+40),t.lineTo(u,s+15),t.quadraticCurveTo(u,s,u+15,s),t.closePath()):n&&h===2?(t.moveTo(u+15,s),t.lineTo(u+56,s),t.quadraticCurveTo(0,s+16,T-56,s),t.lineTo(T-15,s),t.quadraticCurveTo(T,s,T,s+15),t.lineTo(T,-15),t.quadraticCurveTo(T,0,T-15,0),t.lineTo(u+15,0),t.quadraticCurveTo(u,0,u,-15),t.lineTo(u,s+15),t.quadraticCurveTo(u,s,u+15,s),t.closePath()):n?(t.moveTo(u+48,s),t.lineTo(T-15,s),t.quadraticCurveTo(T,s,T,s+15),t.lineTo(T,-15),t.quadraticCurveTo(T,0,T-15,0),t.lineTo(u+15,0),t.quadraticCurveTo(u,0,u,-15),t.lineTo(u,s+56),t.lineTo(u+9,s+36),t.lineTo(u+14,s+16),t.lineTo(u+30,s+12),t.closePath()):t.roundRect(u,s,y,k,15)},F=t.createLinearGradient(0,s,0,0);F.addColorStop(0,a.colorMain),F.addColorStop(1,a.colorDark),t.fillStyle=F,b(),t.fill(),t.save(),b(),t.clip(),t.fillStyle="rgba(255, 255, 255, 0.24)",t.beginPath(),t.roundRect(u+10,s+6,y-20,10,5),t.fill(),t.fillStyle="rgba(43, 27, 18, 0.16)",t.beginPath(),t.roundRect(u+2,-14,y-4,12,[0,0,12,12]),t.fill(),t.restore(),t.strokeStyle=g,t.lineWidth=3,b(),t.stroke(),t.lineWidth=2.2;const v=M?1:0;for(let T=0;T<2;T++){const P=T===0?u+20:u+y-36;t.save(),d&&T===v?(t.translate(P+8,s+52),t.rotate(M?.18:-.18),t.fillStyle="#6B341C",t.strokeStyle=g,t.fillRect(-8,-42,16,40),t.strokeRect(-8,-42,16,40),t.fillRect(-8,0,16,k-54),t.strokeRect(-8,0,16,k-54),t.fillStyle="#FFE44D",t.beginPath(),t.roundRect(-11,-12,22,14,3.5),t.fill(),t.stroke()):(t.save(),b(),t.clip(),t.fillStyle="#6B341C",t.strokeStyle=g,t.fillRect(P,s+1,16,k-2),t.strokeRect(P,s+1,16,k-2),t.fillStyle="#FFE44D",t.beginPath(),t.roundRect(P-3,s+40,22,14,3.5),t.fill(),t.stroke(),t.restore()),t.restore()}t.save(),b(),t.clip(),Ti(t,i,u,s,y,k,0,s+Math.round(k*.38)),t.restore(),t.strokeStyle=g,t.lineWidth=3,b(),t.stroke(),Mi(t,i,0,s+k-36,.025);return}else{const M=r==="cardboard"||r==="fragile"||r==="golden",b=u+y;if(d&&M)if(c===0){t.fillStyle=a.colorDark,t.strokeStyle=g,t.lineWidth=2.6,t.beginPath(),t.moveTo(u+p,s-m),t.lineTo(b-p,s-m),t.lineTo(b-p+8,s-m-28),t.lineTo(u+p-8,s-m-28),t.closePath(),t.fill(),t.fillStyle="rgba(43, 27, 18, 0.14)",t.fill(),t.stroke();const w=t.createLinearGradient(0,s-m,0,s);w.addColorStop(0,"#543828"),w.addColorStop(1,"#24160F"),t.fillStyle=w,t.beginPath(),t.moveTo(u+p,s-m),t.lineTo(b-p,s-m),t.lineTo(b,s),t.lineTo(u,s),t.closePath(),t.fill(),t.strokeStyle=g,t.lineWidth=2.8,t.stroke(),t.fillStyle=a.colorMain,t.strokeStyle=g,t.lineWidth=2.6,t.beginPath(),t.moveTo(u+p,s-m),t.lineTo(u,s),t.lineTo(u-36,s-32),t.lineTo(u+p-36,s-m-32),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill(),t.fillStyle=a.tapeColor,t.beginPath(),t.moveTo(u-24,s-21),t.lineTo(u-36,s-32),t.lineTo(u+p-36,s-m-32),t.lineTo(u+p-24,s-m-21),t.closePath(),t.fill(),t.strokeStyle=g,t.lineWidth=2.6,t.beginPath(),t.moveTo(u+p,s-m),t.lineTo(u,s),t.lineTo(u-36,s-32),t.lineTo(u+p-36,s-m-32),t.closePath(),t.stroke(),t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(b-p,s-m),t.lineTo(b,s),t.lineTo(b+36,s-28),t.lineTo(b-p+36,s-m-28),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill(),t.fillStyle=a.tapeColor,t.beginPath(),t.moveTo(b+24,s-19),t.lineTo(b+36,s-28),t.lineTo(b-p+36,s-m-28),t.lineTo(b-p+24,s-m-19),t.closePath(),t.fill(),t.strokeStyle=g,t.lineWidth=2.6,t.beginPath(),t.moveTo(b-p,s-m),t.lineTo(b,s),t.lineTo(b+36,s-28),t.lineTo(b-p+36,s-m-28),t.closePath(),t.stroke(),B(s+2,14)}else{const w=t.createLinearGradient(0,s-m,0,s);w.addColorStop(0,"#543828"),w.addColorStop(1,"#24160F"),t.fillStyle=w,t.beginPath(),t.moveTo(u+p,s-m),t.lineTo(b-p,s-m),t.lineTo(b,s),t.lineTo(u,s),t.closePath(),t.fill(),t.strokeStyle=g,t.lineWidth=2.8,t.stroke(),B(s+2,10),t.fillStyle=a.colorMain,t.strokeStyle=g,t.lineWidth=2.6,t.beginPath(),t.moveTo(u+p,s-m),t.lineTo(u,s),t.lineTo(-14,s-16),t.lineTo(-6,s-m-14),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.24)",t.fill(),t.stroke(),t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(b-p,s-m),t.lineTo(b,s),t.lineTo(14,s-12),t.lineTo(6,s-m-11),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill(),t.stroke()}else if(d&&!M){const w=c%2===1;t.fillStyle="#24160F",t.beginPath(),t.moveTo(u+6,w?s-2:s-15),t.lineTo(b-6,w?s-15:s-2),t.lineTo(b,s+2),t.lineTo(u,s+2),t.closePath(),t.fill(),B(s+2,9),t.save();const L=w?u:b;t.translate(L,s),t.rotate(w?-.09:.09),t.translate(-L,-s),t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(u+p,s-m),t.lineTo(b-p,s-m),t.lineTo(b,s),t.lineTo(u,s),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.28)",t.fill(),t.strokeStyle=g,t.lineWidth=2.8,t.stroke(),t.restore()}else if(n&&h===0)t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(u+p+16,s-m+7),t.lineTo(b-p,s-m),t.lineTo(b,s),t.lineTo(u+46,s),t.lineTo(u+28,s+13),t.lineTo(u+12,s+17),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.25)",t.fill(),t.fillStyle="rgba(43, 27, 18, 0.2)",t.beginPath(),t.moveTo(u+p+16,s-m+7),t.lineTo(u+58,s-m+2),t.lineTo(u+46,s),t.lineTo(u+28,s+13),t.lineTo(u+12,s+17),t.closePath(),t.fill(),t.strokeStyle=g,t.lineWidth=2.8,t.beginPath(),t.moveTo(u+p+16,s-m+7),t.lineTo(b-p,s-m),t.lineTo(b,s),t.lineTo(u+46,s),t.lineTo(u+28,s+13),t.lineTo(u+12,s+17),t.closePath(),t.stroke();else if(n&&h===1)t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(u+p,s-m),t.lineTo(b-p-16,s-m+7),t.lineTo(b-12,s+17),t.lineTo(b-28,s+13),t.lineTo(b-46,s),t.lineTo(u,s),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.25)",t.fill(),t.fillStyle="rgba(43, 27, 18, 0.2)",t.beginPath(),t.moveTo(b-p-16,s-m+7),t.lineTo(b-58,s-m+2),t.lineTo(b-46,s),t.lineTo(b-28,s+13),t.lineTo(b-12,s+17),t.closePath(),t.fill(),t.strokeStyle=g,t.lineWidth=2.8,t.beginPath(),t.moveTo(u+p,s-m),t.lineTo(b-p-16,s-m+7),t.lineTo(b-12,s+17),t.lineTo(b-28,s+13),t.lineTo(b-46,s),t.lineTo(u,s),t.closePath(),t.stroke();else if(n&&h===2)t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(u+p,s-m),t.quadraticCurveTo(0,s-m+13,b-p,s-m),t.lineTo(b,s),t.lineTo(b-48,s),t.quadraticCurveTo(0,s+19,u+48,s),t.lineTo(u,s),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill(),t.fillStyle="rgba(43, 27, 18, 0.16)",t.beginPath(),t.moveTo(-40,s-m+5),t.quadraticCurveTo(0,s-m+14,40,s-m+5),t.lineTo(48,s+2),t.quadraticCurveTo(0,s+19,-48,s+2),t.closePath(),t.fill(),t.strokeStyle=g,t.lineWidth=2.8,t.beginPath(),t.moveTo(u+p,s-m),t.quadraticCurveTo(0,s-m+13,b-p,s-m),t.lineTo(b,s),t.lineTo(b-48,s),t.quadraticCurveTo(0,s+19,u+48,s),t.lineTo(u,s),t.closePath(),t.stroke();else{const w=h===3?p+4:p;t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(u+w,s-m),t.lineTo(b-w,s-m),t.lineTo(b,s),t.lineTo(u,s),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.28)",t.fill(),t.strokeStyle=g,t.lineWidth=2.8,t.stroke()}const F=()=>{t.beginPath(),n&&h===0?(t.moveTo(u+46,s),t.lineTo(b-3,s),t.quadraticCurveTo(b,s,b,s+3),t.lineTo(b,-9),t.quadraticCurveTo(b,0,b-9,0),t.lineTo(u+9,0),t.quadraticCurveTo(u,0,u,-9),t.lineTo(u,s+60),t.lineTo(u+8,s+39),t.lineTo(u+12,s+17),t.lineTo(u+28,s+13),t.closePath()):n&&h===1?(t.moveTo(u+3,s),t.lineTo(b-46,s),t.lineTo(b-28,s+13),t.lineTo(b-12,s+17),t.lineTo(b-8,s+39),t.lineTo(b,s+60),t.lineTo(b,-9),t.quadraticCurveTo(b,0,b-9,0),t.lineTo(u+9,0),t.quadraticCurveTo(u,0,u,-9),t.lineTo(u,s+3),t.quadraticCurveTo(u,s,u+3,s),t.closePath()):n&&h===2?(t.moveTo(u+3,s),t.lineTo(u+48,s),t.quadraticCurveTo(0,s+19,b-48,s),t.lineTo(b-3,s),t.quadraticCurveTo(b,s,b,s+3),t.lineTo(b,-9),t.quadraticCurveTo(b,0,b-9,0),t.lineTo(u+9,0),t.quadraticCurveTo(u,0,u,-9),t.lineTo(u,s+3),t.quadraticCurveTo(u,s,u+3,s),t.closePath()):n&&h===3?(t.moveTo(u+3,s),t.lineTo(b-3,s),t.quadraticCurveTo(b,s,b,s+3),t.lineTo(b,s+46),t.lineTo(b-12,s+k*.54),t.lineTo(b,s+k-40),t.lineTo(b,-9),t.quadraticCurveTo(b,0,b-9,0),t.lineTo(u+9,0),t.quadraticCurveTo(u,0,u,-9),t.lineTo(u,s+k-40),t.lineTo(u+13,s+k*.52),t.lineTo(u,s+44),t.lineTo(u,s+3),t.quadraticCurveTo(u,s,u+3,s),t.closePath()):t.roundRect(u,s,y,k,[3,3,9,9])},v=t.createLinearGradient(0,s,0,0);if(v.addColorStop(0,a.colorMain),v.addColorStop(1,a.colorDark),t.fillStyle=v,F(),t.fill(),t.save(),F(),t.clip(),t.fillStyle="rgba(255, 255, 255, 0.26)",t.fillRect(u+4,s+3,y-8,8),t.fillStyle="rgba(43, 27, 18, 0.15)",t.beginPath(),t.roundRect(u+2,-13,y-4,11,[0,0,6,6]),t.fill(),t.restore(),t.strokeStyle=g,t.lineWidth=3,F(),t.stroke(),M){if(d)c===0?(t.fillStyle="rgba(43, 27, 18, 0.22)",t.beginPath(),t.moveTo(u-2,s+26),t.lineTo(b+2,s+26),t.lineTo(b,s+34),t.lineTo(u,s+34),t.closePath(),t.fill(),t.fillStyle=a.colorMain,t.strokeStyle=g,t.lineWidth=2.8,t.beginPath(),t.moveTo(u,s),t.lineTo(b,s),t.lineTo(b+6,s+26),t.lineTo(u-6,s+26),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.16)",t.fillRect(u+2,s+2,y-4,6),t.stroke(),t.fillStyle=a.tapeColor,t.strokeStyle=g,t.lineWidth=2.1,t.beginPath(),t.moveTo(-18,s+12),t.lineTo(18,s+12),t.lineTo(16,s+46),t.lineTo(7,s+40),t.lineTo(0,s+48),t.lineTo(-8,s+41),t.lineTo(-17,s+46),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.36)",t.fillRect(-11,s+14,6,24),t.stroke()):(t.fillStyle=a.tapeColor,t.strokeStyle=g,t.lineWidth=2.1,t.beginPath(),t.roundRect(-18,s,36,48,[0,0,5,5]),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.36)",t.fillRect(-11,s+2,6,42),t.stroke(),t.strokeStyle=g,t.lineWidth=2.2,t.beginPath(),t.moveTo(0,s),t.lineTo(-1.5,s+20),t.lineTo(1,s+34),t.stroke());else{const w=Math.round(k*.4);h===2?(t.fillStyle=a.tapeColor,t.strokeStyle=g,t.lineWidth=2.2,t.beginPath(),t.moveTo(-15.5,s-m+6),t.quadraticCurveTo(0,s-m+9,15.5,s-m+6),t.lineTo(19,s+8),t.quadraticCurveTo(0,s+12,-19,s+8),t.closePath(),t.fill(),t.stroke(),t.fillStyle=a.tapeColor,t.beginPath(),t.moveTo(-19,s+8),t.quadraticCurveTo(0,s+12,19,s+8),t.lineTo(19,s+w),t.quadraticCurveTo(19,s+w+5,14,s+w+5),t.lineTo(-14,s+w+5),t.quadraticCurveTo(-19,s+w+5,-19,s+w),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.4)",t.fillRect(-12,s+11,6.5,w-12),t.stroke()):(t.strokeStyle="rgba(43, 27, 18, 0.26)",t.lineWidth=1.8,t.beginPath(),t.moveTo(h===0?u+36:u+p*.5,s-m*.5),t.lineTo(h===1?b-36:b-p*.5,s-m*.5),t.stroke(),t.fillStyle=a.tapeColor,t.beginPath(),t.moveTo(-15.5,s-m),t.lineTo(15.5,s-m),t.lineTo(19,s),t.lineTo(-19,s),t.closePath(),t.fill(),t.strokeStyle=g,t.lineWidth=2.2,t.stroke(),t.fillStyle=a.tapeColor,t.beginPath(),t.roundRect(-19,s,38,w,[0,0,5,5]),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.42)",t.fillRect(-12,s+2,6.5,w-6),t.strokeStyle=g,t.lineWidth=2.2,t.beginPath(),t.roundRect(-19,s,38,w,[0,0,5,5]),t.stroke())}t.strokeStyle="rgba(43, 27, 18, 0.34)",t.lineWidth=2;for(const w of[u+18,u+29])t.beginPath(),t.moveTo(w,-14),t.lineTo(w,-28),t.moveTo(w-3.5,-24),t.lineTo(w,-28.5),t.lineTo(w+3.5,-24),t.stroke();t.beginPath(),t.moveTo(u+13,-10),t.lineTo(u+34,-10),t.stroke()}else if(r==="customs"){t.fillStyle="#FFE44D",t.fillRect(u+8,s+k-22,y-16,13),t.fillStyle=g;for(let w=u+12;w<u+y-20;w+=22)t.fillRect(w,s+k-22,10,13);t.strokeStyle=g,t.lineWidth=2.2,t.strokeRect(u+8,s+k-22,y-16,13),t.fillStyle="#FFF3D6";for(const[w,L]of[...h===0?[]:[[u+14,s+14]],...h===1?[]:[[u+y-14,s+14]],[u+14,s+k-34],[u+y-14,s+k-34]])t.beginPath(),t.arc(w,L,4.2,0,Math.PI*2),t.fill(),t.stroke()}else if(r==="safe")t.save(),F(),t.clip(),t.strokeStyle=g,t.lineWidth=2.5,t.beginPath(),t.roundRect(u+14,s+12,y-28,k-24,7),t.stroke(),t.fillStyle="#FFF3D6",t.lineWidth=2.2,h!==0&&(t.fillRect(u+6,s+24,10,18),t.strokeRect(u+6,s+24,10,18)),t.fillRect(u+6,s+k-42,10,18),t.strokeRect(u+6,s+k-42,10,18),t.beginPath(),t.arc(4,s+k/2,23,0,Math.PI*2),t.fillStyle="#2B3540",t.fill(),t.strokeStyle=g,t.lineWidth=2.6,t.stroke(),t.beginPath(),t.arc(4,s+k/2,16,0,Math.PI*2),t.strokeStyle="#45CCFF",t.lineWidth=3,t.stroke(),t.beginPath(),t.arc(4,s+k/2,7,0,Math.PI*2),t.fillStyle="#45CCFF",t.fill(),t.strokeStyle=g,t.lineWidth=2.1,t.stroke(),t.restore();else if(r==="lacquer"){t.save(),F(),t.clip(),t.fillStyle="rgba(43, 8, 18, 0.34)",t.beginPath(),t.roundRect(u+16,s+14,y-32,k-28,6),t.fill(),t.strokeStyle="#F5C451",t.lineWidth=2.1,t.stroke();const w=(z,ee,Y,U)=>{t.save(),t.translate(z,ee),t.scale(Y,U),t.fillStyle="#FFE44D",t.strokeStyle=g,t.lineWidth=2,t.beginPath(),t.moveTo(0,0),t.lineTo(22,0),t.lineTo(22,8),t.lineTo(8,8),t.lineTo(8,22),t.lineTo(0,22),t.closePath(),t.fill(),t.stroke(),t.restore()};w(u+3,s+3,1,1),w(u+y-3,s+3,-1,1),w(u+3,s+k-3,1,-1),w(u+y-3,s+k-3,-1,-1);const L=s+k*.44,G=12;t.fillStyle="#F5B316",t.strokeStyle=g,t.lineWidth=2.1,t.fillRect(-G/2,s-2,G,k+4),t.strokeRect(-G/2,s-2,G,k+4),t.fillStyle="#FFF3B0",t.fillRect(-2.6,s+3,2.6,k-6),t.save(),t.translate(0,L),t.fillStyle="#F5B316",t.strokeStyle=g,t.lineWidth=2.1,t.beginPath(),t.moveTo(-4,6),t.lineTo(-14,21),t.lineTo(-7,22.5),t.lineTo(0,9),t.closePath(),t.fill(),t.stroke(),t.beginPath(),t.moveTo(4,6),t.lineTo(14,21),t.lineTo(7,22.5),t.lineTo(0,9),t.closePath(),t.fill(),t.stroke(),t.beginPath(),t.ellipse(-15,-4,11.5,6.8,-.3,0,Math.PI*2),t.fill(),t.stroke(),t.beginPath(),t.ellipse(15,-4,11.5,6.8,.3,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle="#E11D48",t.beginPath(),t.arc(0,0,11.5,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle="#FFE44D",t.beginPath(),t.arc(0,0,5.8,0,Math.PI*2),t.fill(),t.strokeStyle=g,t.lineWidth=1.5,t.stroke(),t.fillStyle="#FFFDF6",t.beginPath(),t.arc(-1.8,-1.8,1.7,0,Math.PI*2),t.fill(),t.restore(),t.restore(),t.fillStyle="#F5B316",t.strokeStyle=g,t.lineWidth=2,t.beginPath(),t.moveTo(-5,s-m),t.lineTo(5,s-m),t.lineTo(6,s),t.lineTo(-6,s),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#FFF3B0",t.beginPath(),t.moveTo(-2.2,s-m+1.5),t.lineTo(-.2,s-m+1.5),t.lineTo(-.2,s-1),t.lineTo(-2.6,s-1),t.closePath(),t.fill()}else if(r==="gacha_box"){t.save(),F(),t.clip();const w=u+18,L=s+13,G=y-36,z=Math.round(k*.42),ee=t.createLinearGradient(w,L,w,L+z);ee.addColorStop(0,"#E0F7FF"),ee.addColorStop(1,"#BAE6FD"),t.fillStyle=ee,t.strokeStyle=g,t.lineWidth=2.4,t.beginPath(),t.roundRect(w,L,G,z,9),t.fill(),t.stroke();const Y=[[-38,L+z-16,"#F472B6"],[0,L+z-18,"#FACC15"],[38,L+z-15,"#A78BFA"],[-18,L+z-34,"#34D399"],[20,L+z-35,"#FB7185"]];for(const[j,I,X]of Y)t.beginPath(),t.arc(j,I,14,0,Math.PI*2),t.fillStyle="#FFFFFF",t.fill(),t.beginPath(),t.arc(j,I,14,0,Math.PI),t.fillStyle=X,t.fill(),t.strokeStyle=g,t.lineWidth=1.9,t.beginPath(),t.arc(j,I,14,0,Math.PI*2),t.stroke(),t.beginPath(),t.moveTo(j-13,I),t.lineTo(j+13,I),t.stroke();t.fillStyle="rgba(255, 255, 255, 0.45)",t.beginPath(),t.moveTo(w+10,L+2),t.lineTo(w+34,L+2),t.lineTo(w+16,L+z-2),t.lineTo(w+2,L+z-2),t.closePath(),t.fill();const U=L+z+7;t.fillStyle="#F472B6",t.fillRect(u,U,y,10),t.strokeStyle=g,t.lineWidth=2,t.beginPath(),t.moveTo(u,U),t.lineTo(u+y,U),t.moveTo(u,U+10),t.lineTo(u+y,U+10),t.stroke();const te=-44,se=U+34;t.fillStyle="#E2E8F0",t.strokeStyle=g,t.lineWidth=2.4,t.beginPath(),t.arc(te,se,19,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle="#FFE44D",t.beginPath(),t.roundRect(te-14,se-5.5,28,11,5.5),t.fill(),t.stroke(),t.fillStyle="#FFFDF6",t.fillRect(te-9,se-3,18,2.8),t.restore()}else if(r==="furoshiki"){t.save(),F(),t.clip(),t.strokeStyle="rgba(255, 228, 77, 0.28)",t.lineWidth=1.8;for(let L=s+18;L<s+k;L+=24)for(let G=u-12;G<u+y+12;G+=32)t.beginPath(),t.arc(G+L/24%2*16,L,12,Math.PI,Math.PI*2),t.stroke();const w=s+k*.44;t.fillStyle="rgba(255, 255, 255, 0.08)",t.beginPath(),t.moveTo(u,s),t.lineTo(0,w),t.lineTo(u,s+k),t.closePath(),t.fill(),t.fillStyle="rgba(20, 14, 48, 0.22)",t.beginPath(),t.moveTo(u+y,s),t.lineTo(0,w),t.lineTo(u+y,s+k),t.closePath(),t.fill(),t.strokeStyle="#F472B6",t.lineWidth=5.5,t.beginPath(),t.moveTo(u,s+6),t.lineTo(u+y,s+k-6),t.moveTo(u+y,s+6),t.lineTo(u,s+k-6),t.stroke(),t.strokeStyle=g,t.lineWidth=2,t.beginPath(),t.moveTo(u,s+6),t.lineTo(u+y,s+k-6),t.moveTo(u+y,s+6),t.lineTo(u,s+k-6),t.stroke(),t.save(),t.translate(0,w),t.fillStyle="#F472B6",t.strokeStyle=g,t.lineWidth=2.4,t.beginPath(),t.moveTo(-6,-2),t.quadraticCurveTo(-36,-28,-32,-4),t.quadraticCurveTo(-28,12,-5,5),t.closePath(),t.fill(),t.stroke(),t.beginPath(),t.moveTo(6,-2),t.quadraticCurveTo(36,-28,32,-4),t.quadraticCurveTo(28,12,5,5),t.closePath(),t.fill(),t.stroke(),t.strokeStyle="#FDE047",t.lineWidth=2,t.beginPath(),t.moveTo(-22,-6),t.lineTo(-10,-1),t.moveTo(22,-6),t.lineTo(10,-1),t.stroke(),t.fillStyle="#EC4899",t.strokeStyle=g,t.lineWidth=2.3,t.beginPath(),t.roundRect(-11,-9,22,18,7),t.fill(),t.stroke(),t.restore(),t.restore(),t.save(),t.fillStyle="#F472B6",t.strokeStyle=g,t.lineWidth=2,t.beginPath(),t.moveTo(-6,s-m),t.lineTo(6,s-m),t.lineTo(7,s),t.lineTo(-7,s),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#FBCFE8",t.beginPath(),t.moveTo(-2.5,s-m+1.5),t.lineTo(-.3,s-m+1.5),t.lineTo(-.3,s-1),t.lineTo(-2.8,s-1),t.closePath(),t.fill(),t.restore()}else if(r==="shogun_vault"){t.save(),F(),t.clip(),t.fillStyle="rgba(255, 255, 255, 0.05)",t.beginPath(),t.roundRect(u+14,s+14,y-28,k-28,6),t.fill(),t.strokeStyle="#52525B",t.lineWidth=2,t.stroke();const w=(G,z,ee,Y)=>{t.save(),t.translate(G,z),t.scale(ee,Y),t.fillStyle="#F5B316",t.strokeStyle=g,t.lineWidth=2.1,t.beginPath(),t.moveTo(0,0),t.lineTo(28,0),t.lineTo(24,9),t.lineTo(9,9),t.lineTo(9,24),t.lineTo(0,28),t.closePath(),t.fill(),t.stroke(),t.restore()};w(u+2,s+2,1,1),w(u+y-2,s+2,-1,1),w(u+2,s+k-2,1,-1),w(u+y-2,s+k-2,-1,-1);const L=s+k*.43;t.fillStyle="#991B1B",t.strokeStyle=g,t.lineWidth=2.4,t.fillRect(u+8,L-11,y-16,22),t.strokeRect(u+8,L-11,y-16,22),t.fillStyle="#F5C451",t.fillRect(u+10,L-8,y-20,3);for(const G of[-52,0,52])t.fillStyle="#DC2626",t.strokeStyle=g,t.lineWidth=2.2,t.beginPath(),t.arc(G,L,15,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle="#FFE44D",t.beginPath(),t.arc(G,L,8.5,0,Math.PI*2),t.fill(),t.strokeStyle=g,t.lineWidth=1.6,t.stroke(),t.fillStyle="#991B1B",t.beginPath(),t.moveTo(G,L-4),t.lineTo(G+4,L),t.lineTo(G,L+4),t.lineTo(G-4,L),t.closePath(),t.fill();t.restore(),t.fillStyle="#F5B316",t.strokeStyle=g,t.lineWidth=2,t.beginPath(),t.moveTo(-18,s-m+2),t.lineTo(18,s-m+2),t.lineTo(22,s-1),t.lineTo(-22,s-1),t.closePath(),t.fill(),t.stroke()}if(l==="wax_sealed"&&r!=="lacquer"&&r!=="gacha_box"&&r!=="furoshiki"&&r!=="shogun_vault"){const w=(L,G)=>{t.strokeStyle=g,t.lineWidth=5,t.beginPath(),t.moveTo(L,s-m),t.lineTo(G,s),t.stroke(),t.strokeStyle="#EAD2A3",t.lineWidth=2.4,t.stroke()};if(f===0)w(0,0);else{const L=u+y*.28,G=u+y*.72;w(L*.84,L),w(G*.84,G)}}const T=0,P=M?s+Math.round(k*.44):s+Math.round(k*.38);t.save(),F(),t.clip(),Ti(t,i,u,s,y,k,T,P),t.restore(),d&&M&&c===0||(t.strokeStyle=g,t.lineWidth=3,F(),t.stroke())}Mi(t,i,u+y-56,s+k-37,.035)}}const vi=375,Pi=680,Oa=720,Bi=800,Va=1.8;function Wa(e,t){const i=Math.max(1,e),o=Math.max(1,t),r=i/o,a=Math.max(0,Math.min(1,(r-.75)/.5)),l=Pi+a*(Oa-Pi);let n=1;if(o<l||i<vi)n=Math.min(o/l,i/vi);else if(r>=1.15&&o>Bi){const c=Math.min(Va,o/Bi,i/860);n=Math.max(1,c)}Math.abs(n-1)<.004&&(n=1);const d=Math.max(1,Math.round(i/n)),h=Math.max(1,Math.round(o/n));return{realW:i,realH:o,logicalW:d,logicalH:h,scale:n,isDesktop:d>=720}}class qa{constructor(t){S(this,"target");S(this,"rafId",null);S(this,"onResize");this.target=t,this.measureAndApply(),this.onResize=()=>{this.rafId===null&&(this.rafId=window.requestAnimationFrame(()=>{this.rafId=null,this.measureAndApply()}))},window.addEventListener("resize",this.onResize),window.addEventListener("orientationchange",this.onResize),window.visualViewport?.addEventListener("resize",this.onResize)}measureAndApply(){const t=window.visualViewport?.width??window.innerWidth,i=window.visualViewport?.height??window.innerHeight,o=Wa(t,i),r=document.documentElement.style,a=o.scale<1?+(1/o.scale).toFixed(4):1;r.setProperty("--vp-inv-scale",String(a)),document.documentElement.classList.toggle("vp-desktop",o.isDesktop),this.target.style.width=`${o.logicalW}px`,this.target.style.height=`${o.logicalH}px`,this.target.style.transform=o.scale===1?"":`scale(${o.scale})`}destroy(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.onResize),window.removeEventListener("orientationchange",this.onResize),window.visualViewport?.removeEventListener("resize",this.onResize)}}const Fi="lpe_starter_offer_seen_v2",Ai="lpe_tycoon_offer_seen_v1",Gt="lpe_tg_home_nudge_v1";class Na{constructor(t){S(this,"root");S(this,"activeTab","warehouse");S(this,"phase","conveyor");S(this,"currentParcel");S(this,"modalOpen",!1);S(this,"modalDismissible",!0);S(this,"modalCloseCallback",null);S(this,"activeController",null);S(this,"activeRefresh",null);S(this,"conveyorRef",null);S(this,"phaseCtors",{});S(this,"viewportScaler",null);S(this,"coinBumpTimer",null);S(this,"offerTimer",null);S(this,"goldenClaiming",!1);S(this,"shopDotDismissed",!1);S(this,"tasksDotDismissed",!1);S(this,"handledDuelToken",null);S(this,"skipStreak",0);S(this,"cycleSeq",0);S(this,"renderSeq",0);S(this,"gameReadyEmitted",!1);S(this,"pendingProgressionTrack",null);S(this,"notifiedReadyMissionId",null);S(this,"notifiedAffordableLocId",null);S(this,"devInitialMapCity");S(this,"devInitialMuseumFilter");S(this,"pendingCoinOriginRect",null);S(this,"lastKnownMoney",0);S(this,"lastLocPillHtml","");S(this,"lastMuteState",null);S(this,"lastBoostsHtml","");S(this,"lastMissionHtml","");S(this,"escHandler");this.root=t;const i=$.data.activeSession;if(i&&i.parcel&&i.parcel.items.length>0){this.currentParcel=i.parcel;const o=i.parcel.items.some(a=>a.isDirty&&!a.restored&&!a.restoreSkipped);i.parcel.items.some(a=>a.soldPrice===void 0)?i.phase==="unbox"&&i.parcel.unboxed?(this.phase=o?"restore":"trade",$.setActiveSession({phase:this.phase,parcel:this.currentParcel},!1)):i.phase==="restore"&&!o?(this.phase="trade",$.setActiveSession({phase:"trade",parcel:this.currentParcel},!1)):this.phase=i.phase:($.setActiveSession(null,!1),this.currentParcel=$.data.pendingGoldenCrates>0?he($.data,"golden"):he($.data),this.phase="conveyor")}else this.currentParcel=$.data.pendingGoldenCrates>0?he($.data,"golden"):he($.data);this.lastKnownMoney=$.data.money,this.escHandler=o=>{o.key==="Escape"&&this.modalOpen&&this.modalDismissible&&(K.playClick(),this.close())}}mount(){this.renderShell(),this.applyLocationTheme(),this.renderCurrentView(),$.pendingOfflineCoins>0?this.tryShowOfflineModal():this.checkIncomingDuelChallenge();const t=po();t&&($.refillXray(ii),$.saveNow(!0),A.trackEvent("milestone_reached",{milestone_id:"tg_invite_welcome",target_id:t,location_id:$.data.currentLocation}),this.toast(`${E("tgInviteWelcomeToast")} +${ii} ${E("xrayScan")}`)),this.deliverPendingConsumables(),this.syncGameplayApi(),window.addEventListener("keydown",this.escHandler),$.subscribe(()=>{this.updateHud(),this.applyLocationTheme(),this.conveyorRef?.refreshButtons(),this.activeRefresh?.()}),window.setInterval(()=>{if(!(document.hidden||A.isPaused)){if($.tick(),$.pendingOfflineCoins>0&&!this.modalOpen&&this.tryShowOfflineModal(),!this.modalOpen&&!A.isAdOpen&&this.activeTab==="warehouse"&&this.phase==="conveyor"){const i=$.collectOnlineManagerTick();i>0&&(K.playCoins(),this.toast(`${E("managerShiftToast")} +${me(i)}`))}this.updateActiveBoostsBar(),this.updateMissionBanner(),this.conveyorRef?.refreshButtons()}},1e3)}onAppResume(){$.checkBackgroundReturnOffline()>0&&this.tryShowOfflineModal()}onGameReady(){if(this.gameReadyEmitted)return;this.gameReadyEmitted=!0;const t=this.pendingProgressionTrack;this.pendingProgressionTrack=null,t?.(),this.preloadCorePhases()}onStoreDataUpdated(){this.deliverPendingConsumables(),this.updateHud(),this.conveyorRef?.refreshButtons(),this.activeRefresh?.()}deliverPendingConsumables(){const t=A.drainPendingConsumables();if(t.length===0)return;let i=!1;const o=[];for(const r of t){const a=Yr(r.productId,void 0,{playFanfare:!1,saveAndAck:!1});a.granted&&(a.grantedGolden&&(i=!0),a.toastText&&this.toast(a.toastText),o.push(r.orderId))}o.length>0&&(K.playRarityFanfare("legendary"),A.haptic("success"),$.saveNow(!0),A.acknowledgeConsumables(o),A.trackEvent("iap_consumable_recovered",{count:o.length}),this.updateHud(),this.conveyorRef?.refreshButtons(),i&&this.grantGoldenParcelSafely())}flushInitialProgressionIfPending(){if(this.gameReadyEmitted=!0,this.pendingProgressionTrack){const t=this.pendingProgressionTrack;this.pendingProgressionTrack=null,t()}}tryShowOfflineModal(){if($.pendingOfflineCoins<=0||this.modalOpen)return;const t=$.pendingOfflineCoins;re(()=>ie(()=>import("./Modals-eowC6WDf.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(i=>{!i||$.pendingOfflineCoins<=0||this.modalOpen||i.showOfflineModal(this,Math.max(t,$.pendingOfflineCoins),()=>{this.updateHud()},o=>this.toast(o))})}isPhaseLocked(){return this.activeTab==="warehouse"&&this.phase!=="conveyor"}renderShell(){this.viewportScaler?.destroy(),this.viewportScaler=null,this.root.innerHTML=`
      <div class="app-viewport">
        <div class="app-shell">
        <header class="hud-bar">
          <div class="hud-left">
            <div class="hud-money">
              <span class="coin-icon">${ne("ruble","md")}</span>
              <span class="hud-money-val">${me($.data.money)}</span>
            </div>
            <button class="hud-loc-pill" type="button" data-act="go-locations"></button>
          </div>
          <div class="active-boosts-bar" style="display:none"></div>
          <div class="hud-right">
            <button class="icon-btn daily-btn" type="button" data-modal="daily" aria-label="${E("dailyTitle")}">${ne("gift","md")}<span class="dot"></span></button>
            ${A.isLeaderboardAvailable()?`<button class="icon-btn" type="button" data-modal="lb" aria-label="${E("leaderboardTitle")}">${ne("trophy","md")}</button>`:""}
            <button class="icon-btn" type="button" data-modal="shop" aria-label="${E("shopTitle")}">${ne("shop","md")}<span class="dot" data-dot="shop" style="display:none"></span></button>
            <button class="icon-btn mute-btn" type="button" data-act="mute" aria-label="${E("soundOn")}">${ne("soundOn","md")}</button>
          </div>
        </header>

        <div class="mission-banner" style="display:none"></div>

        <main class="main-stage"></main>

        <footer class="bottom-dock">
          <nav class="bottom-nav">
            <button class="nav-btn active" type="button" data-tab="warehouse">
              <span class="nav-ico">${ne("parcel","lg")}</span>
              <span>${E("tabWarehouse")}</span>
            </button>
            <button class="nav-btn" type="button" data-tab="museum">
              <span class="nav-bonus-badge" style="display:none"></span>
              <span class="nav-ico">${ne("museum","lg")}</span>
              <span>${E("tabMuseum")}</span>
            </button>
            <button class="nav-btn" type="button" data-tab="upgrades">
              <span class="nav-dot" data-dot="upgrades" style="display:none"></span>
              <span class="nav-ico">${ne("upgrade","lg")}</span>
              <span>${E("tabUpgrades")}</span>
            </button>
            <button class="nav-btn" type="button" data-tab="locations">
              <span class="nav-dot" data-dot="locations" style="display:none"></span>
              <span class="nav-ico">${ne("map","lg")}</span>
              <span>${E("tabLocations")}</span>
            </button>
          </nav>
          <div class="phase-stepper" style="display:none"></div>
        </footer>

        <div class="toast-host"></div>
        <div class="modal-host" style="display:none"></div>
        </div>
      </div>
    `;const t=this.root.querySelector(".app-viewport");t&&(this.viewportScaler=new qa(t)),this.root.querySelectorAll("[data-tab]").forEach(r=>{r.addEventListener("click",()=>{if(this.isPhaseLocked())return;const a=r.dataset.tab;a!==this.activeTab&&(K.playClick(),this.activeTab=a,a!=="warehouse"?J.trackTabOpened(a,$.data.parcelsOpened):this.phase==="conveyor"&&this.ensureAffordableOrBailoutParcel(),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi())})}),this.root.querySelector('[data-act="go-locations"]')?.addEventListener("click",()=>{this.isPhaseLocked()||this.activeTab!=="locations"&&(K.playClick(),this.activeTab="locations",J.trackTabOpened("locations",$.data.parcelsOpened),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi())}),this.root.querySelector('[data-modal="daily"]')?.addEventListener("click",()=>{this.modalOpen||(K.playClick(),J.trackTabOpened("daily",$.data.parcelsOpened),re(()=>ie(()=>import("./Modals-eowC6WDf.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(r=>{!r||this.modalOpen||r.showDailyModal(this,()=>this.grantGoldenParcelSafely(),a=>this.toast(a),()=>this.startDailyParcelSafely(),()=>this.startNewFriendDuelSafely(),{onUpdated:()=>{this.updateHud(),this.conveyorRef?.refreshButtons()},onTasksViewed:()=>{this.tasksDotDismissed=!0,this.updateHud()}})}))}),this.root.querySelector('[data-modal="lb"]')?.addEventListener("click",()=>{this.modalOpen||(K.playClick(),J.trackTabOpened("leaderboard",$.data.parcelsOpened),re(()=>ie(()=>import("./Modals-eowC6WDf.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(r=>{!r||this.modalOpen||r.showLeaderboardModal(this).catch(()=>{})}))}),this.root.querySelector('[data-modal="shop"]')?.addEventListener("click",()=>{this.modalOpen||(K.playClick(),J.trackTabOpened("shop",$.data.parcelsOpened),this.openShop())}),this.root.querySelector(".active-boosts-bar")?.addEventListener("click",r=>{if(this.modalOpen)return;r.target?.closest(".boost-hud-pill")&&(K.playClick(),this.openShop())});const i=r=>{const a=r?.closest('[data-act="claim-mission"]');if(a){this.claimActiveMission(a);return}const n=r?.closest("[data-go-tab]")?.dataset.goTab;n&&!this.isPhaseLocked()&&n!==this.activeTab&&(K.playClick(),this.activeTab=n,n!=="warehouse"&&J.trackTabOpened(n,$.data.parcelsOpened),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi())},o=this.root.querySelector(".mission-banner");o?.addEventListener("click",r=>{i(r.target)}),o?.addEventListener("keydown",r=>{const a=r;if(a.key!=="Enter"&&a.key!==" ")return;const l=a.target;l?.tagName!=="BUTTON"&&(a.preventDefault(),i(l))}),this.root.querySelector('[data-act="mute"]')?.addEventListener("click",()=>{$.toggleMute()}),this.root.querySelector(".modal-host")?.addEventListener("click",r=>{this.modalOpen&&this.modalDismissible&&r.target===r.currentTarget&&(K.playClick(),this.close())}),this.lastLocPillHtml="",this.lastMuteState=null,this.updateHud()}openShop(){this.modalOpen||(this.shopDotDismissed=!0,this.updateHud(),re(()=>ie(()=>import("./Modals-eowC6WDf.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(t=>{!t||this.modalOpen||t.showShopModal(this,{onToast:i=>this.toast(i),onUpdated:()=>{this.updateHud(),this.conveyorRef?.refreshButtons()},onGoldenGranted:()=>this.grantGoldenParcelSafely(),devActions:t.isDevToolsEnabled()?this.buildDevShopActions():void 0})}))}buildDevShopActions(){const t=["garage","pickup","customs","auction_house","secret_vault"],i=[...t,"akihabara","shibuya","yokohama","ginza","imperial_archive"];return{addCoins:o=>{$.addMoney(o),this.updateHud(),this.conveyorRef?.refreshButtons(),this.toast(`Dev: +${me(o)}`)},addXray:o=>{$.refillXray(o),this.updateHud(),this.conveyorRef?.refreshButtons(),this.toast(`Dev: +${o} ${E("xrayScan")}`)},activateHappyHour:()=>{$.activateHappyHour(10*6e4),this.updateHud(),this.toast(`Dev: ${E("shopHappyHourTitle")} +25% (10m)`)},spawnTier:o=>{this.skipStreak=0,this.activeTab="warehouse",this.phase="conveyor",$.setActiveSession(null,!0),this.currentParcel=he($.data,o),this.updateNavTabs(),this.renderCurrentView(),this.toast(`Dev: ${o}`)},launchRestoreUpgrade:()=>{const o=bt($.data.currentLocation)==="tokyo",r=ge.find(l=>l.id===(o?"t_famicom":"r_walkplayer"))||ge.find(l=>l.rarity==="rare")||ge[0],a={uid:`dev_restore_${Date.now().toString(36)}`,templateId:r.id,rarity:r.rarity,baseValue:r.baseValue,isDirty:!0,isMystery:!1,guaranteedStamp:!0,restored:!1,restoreBonusPct:0,authenticStamp:!1,rarityUpgraded:!1};this.activeTab="warehouse",this.currentParcel={...he($.data),unboxed:!0,items:[a]},this.phase="restore",$.setActiveSession({phase:"restore",parcel:this.currentParcel},!0),this.updateNavTabs(),this.renderCurrentView()},launchVipTrade:()=>{const o=bt($.data.currentLocation)==="tokyo",r=ge.find(l=>l.id===(o?"t_kitsune":"g_holoprojector"))||ge.find(l=>l.rarity==="epic")||ge[0],a={uid:`dev_trade_${Date.now().toString(36)}`,templateId:r.id,rarity:r.rarity,baseValue:r.baseValue,isDirty:!1,restored:!0,restoreBonusPct:80,authenticStamp:!1,rarityUpgraded:!1};this.activeTab="warehouse",this.currentParcel={...he($.data),unboxed:!0,items:[a]},this.phase="trade",$.setActiveSession({phase:"trade",parcel:this.currentParcel},!0),this.updateNavTabs(),this.renderCurrentView()},triggerOffline:()=>{const o=Zt($.data),r=Math.max(5e3,Math.round(o*240));$.devMutate(a=>{a.pendingOfflineCoins=r})},presetReadyForTokyo:()=>{tt("lpe_tokyo_lacquer_seen_v1"),tt("lpe_met_tokyo_yuki_v1"),tt("lpe_met_tokyo_mika_v1"),tt("lpe_met_tokyo_kenji_v1"),$.devMutate(o=>{o.money=185e4,o.totalEarned=Math.max(o.totalEarned,36e5),o.parcelsOpened=Math.max(o.parcelsOpened,55),o.tutorialStep=3,o.currentLocation="secret_vault",o.unlockedLocations=[...t],o.missionStep=12,o.collectionIds=ge.filter(r=>r.collection!=="tokyo"&&r.collection!=="tokyo_pop").slice(0,32).map(r=>r.id),o.upgrades={luck:10,xray:8,charisma:10,speed:8,managers:10,restore:8,procurement:8,auction:7,collector:7},o.activeSession=void 0}),this.notifiedAffordableLocId=null,this.activeTab="locations",this.phase="conveyor",this.currentParcel=he($.data),this.applyLocationTheme(),this.updateNavTabs(),this.renderCurrentView(),this.toast("Dev: Готов к открытию Токио!")},presetAllLocations:()=>{$.devMutate(o=>{o.money=15e7,o.totalEarned=Math.max(o.totalEarned,28e7),o.parcelsOpened=Math.max(o.parcelsOpened,120),o.tutorialStep=3,o.unlockedLocations=[...i],o.currentLocation="akihabara",o.missionStep=13,o.activeSession=void 0}),this.activeTab="locations",this.phase="conveyor",this.currentParcel=he($.data),this.applyLocationTheme(),this.updateNavTabs(),this.renderCurrentView(),this.toast("Dev: Все 10 районов открыты!")},maxUpgrades:()=>{$.devMutate(o=>{for(const r of rt)o.upgrades[r.id]=r.maxLevel}),this.updateHud(),this.activeTab==="upgrades"&&this.renderCurrentView(),this.toast("Dev: Все апгрейды на МАКС!")},resetDailyCooldowns:()=>{$.devResetDailyAndDuel(),this.updateHud(),Kr(),this.tasksDotDismissed=!1,this.toast("Dev: День, Посылка дня и Дуэль сброшены")},setLanguage:o=>{qi(o),this.lastBoostsHtml="",this.lastMissionHtml="",this.renderShell(),this.applyLocationTheme(),this.renderCurrentView(),this.toast(`Dev lang: ${o.toUpperCase()}`)}}}hasTelegramShopTaskDot(){return this.shopDotDismissed||$.data.parcelsOpened<2||$i()?!1:wi(!1)}maybeShowHomeScreenNudge(t,i,o){o||this.modalOpen||!i||t<2||!bo()||$o()||Ae(Gt)!=="1"&&wo(r=>{if(r==="added"||r==="unsupported"){Me(Gt,"1");return}this.modalOpen||A.isAdOpen||this.phase!=="conveyor"||this.activeTab!=="warehouse"||re(()=>ie(()=>import("./Modals-eowC6WDf.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(a=>{!a||this.modalOpen||A.isAdOpen||this.phase!=="conveyor"||this.activeTab!=="warehouse"||(Me(Gt,"1"),a.showHomeScreenNudgeModal(this,{onToast:l=>this.toast(l),onUpdated:()=>{this.updateHud(),this.conveyorRef?.refreshButtons()}}))})})}maybeShowStarterOfferModal(t,i){if(i||this.modalOpen||t<5||A.hasPurchase("tycoon_bundle")||A.hasPurchase("unlimited_xray"))return;if(!!!Ae(Fi)){this.offerTimer!==null&&window.clearTimeout(this.offerTimer),this.offerTimer=window.setTimeout(()=>{this.offerTimer=null,!(this.modalOpen||A.isAdOpen||this.phase!=="conveyor"||this.activeTab!=="warehouse")&&re(()=>ie(()=>import("./Modals-eowC6WDf.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(a=>{if(!a||this.modalOpen||A.isAdOpen||this.phase!=="conveyor"||this.activeTab!=="warehouse")return;a.showStarterOfferModal(this,{onToast:n=>this.toast(n),onUpdated:()=>{this.updateHud(),this.conveyorRef?.refreshButtons()},onGoldenGranted:()=>this.grantGoldenParcelSafely()})&&Me(Fi,"1")})},850);return}!(t>=25||$.data.unlockedLocations.includes("customs"))||A.hasPurchase("tycoon_bundle")||Ae(Ai)||(this.offerTimer!==null&&window.clearTimeout(this.offerTimer),this.offerTimer=window.setTimeout(()=>{this.offerTimer=null,!(this.modalOpen||A.isAdOpen||this.phase!=="conveyor"||this.activeTab!=="warehouse")&&re(()=>ie(()=>import("./Modals-eowC6WDf.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(a=>{if(!a||this.modalOpen||A.isAdOpen||this.phase!=="conveyor"||this.activeTab!=="warehouse")return;a.showTycoonOfferModal(this,{onToast:n=>this.toast(n),onUpdated:()=>{this.updateHud(),this.conveyorRef?.refreshButtons()},onGoldenGranted:()=>this.grantGoldenParcelSafely()})&&Me(Ai,"1")})},850))}ensureAffordableOrBailoutParcel(){if(this.currentParcel.isGoldenFree)return;const t=$.data.parcelsOpened===0?qt:Ot($.data);$.data.money<t&&this.currentParcel.price>$.data.money&&(this.currentParcel=he($.data))}async claimGoldenEvent(){if(!this.goldenClaiming){this.goldenClaiming=!0;try{await A.showRewardedVideo("golden_crate")?($.consumeGoldenEvent(),J.trackMilestone("golden_claimed","golden_crate",$.data.currentLocation,$.data.parcelsOpened),this.grantGoldenParcelSafely()):this.toast(E("adUnavailable"))}finally{this.goldenClaiming=!1}}}launchSpecialParcelSession(t,i,o){this.skipStreak=0,this.activeTab="warehouse",this.currentParcel=t,this.phase="unbox",$.setActiveSession({phase:"unbox",parcel:t},!0),A.trackEvent("milestone_reached",{milestone_id:i,target_id:o,location_id:$.data.currentLocation}),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi()}startDailyParcelSafely(){if(yi())return;if(this.isPhaseLocked()){this.toast(E("dailyBoxBusyToast"));return}const t=Lr();this.launchSpecialParcelSession(t,"daily_parcel_start",t.dailyChallengeDate||"")}checkIncomingDuelChallenge(){if(this.modalOpen||this.isPhaseLocked()||$.pendingOfflineCoins>0)return;let t=So();if(!t&&typeof window<"u")try{const o=new URLSearchParams(window.location.search),r=o.get("duel")||o.get("startapp")||"";r&&(t=r.startsWith("duel_")?r:`duel_${r}`)}catch{}const i=Hr(t);!i||this.handledDuelToken===i.token||mi(i.token)||(this.handledDuelToken=i.token,A.trackEvent("milestone_reached",{milestone_id:"duel_invite_opened",target_id:i.seed,location_id:$.data.currentLocation}),re(()=>ie(()=>import("./Modals-eowC6WDf.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(o=>{if(!o||this.modalOpen||this.isPhaseLocked()||$.pendingOfflineCoins>0){this.handledDuelToken=null;return}o.showDuelInviteModal(this,i,()=>this.startIncomingDuelSafely(i))}))}startIncomingDuelSafely(t){if(mi(t.token)){this.toast(E("duelDoneToast"));return}if(this.isPhaseLocked()){this.toast(E("dailyBoxBusyToast"));return}const i=gi(t.seed,t.targetScore);this.launchSpecialParcelSession(i,"duel_start",t.seed)}startNewFriendDuelSafely(){if(this.isPhaseLocked()){this.toast(E("dailyBoxBusyToast"));return}if(!Ir()){this.toast(E("duelCardEmpty"));return}const t=oo(),i=gi(t);this.launchSpecialParcelSession(i,"duel_create",t)}showFinishedSpecialModal(t,i){!t&&!i||re(()=>ie(()=>import("./Modals-eowC6WDf.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(o=>{!o||this.modalOpen||(t?o.showDailyParcelResultModal(this,t,r=>this.toast(r)):i&&o.showDuelResultModal(this,i,()=>this.startNewFriendDuelSafely(),r=>this.toast(r)))})}grantGoldenParcelSafely(){if(this.isPhaseLocked()||this.phase==="conveyor"&&this.currentParcel.isGoldenFree){this.toast(E("goldenBanner"));return}this.spawnGoldenParcel()}spawnGoldenParcel(){this.skipStreak=0,this.activeTab="warehouse",this.phase="conveyor",this.currentParcel=he($.data,"golden"),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi(),K.playRarityFanfare("legendary")}applyLocationTheme(){const t=ae($.data.currentLocation);document.documentElement.dataset.location=t.id,document.documentElement.style.setProperty("--page-bg",t.themeBg),document.documentElement.style.setProperty("--accent",t.themeAccent);const i=bt(t.id)==="tokyo"?"./audio/bgm_tokyo.mp3":"./audio/bgm.mp3";K.setMusicTrack(i,.28)}updateHud(){const t=this.root.querySelector(".hud-money-val");if(t&&(t.textContent=me($.data.money)),$.data.money>this.lastKnownMoney){const u=$.data.money-this.lastKnownMoney;this.triggerCoinJuice(u)}this.lastKnownMoney=$.data.money;const i=ae($.data.currentLocation),o=st($.data.collectionIds),r=$.getNextAffordableLocation(),a=r!==null,l=this.root.querySelector(".hud-loc-pill");if(l){const u=!this.isPhaseLocked()&&this.activeTab!=="locations"&&a?'<span class="dot" aria-hidden="true"></span>':"",s=`
        <span class="loc-name-full">${Ie(i.name)}</span>
        <span class="loc-name-short">${Ie(i.shortName)}</span>
        ${u}
      `;s!==this.lastLocPillHtml&&(this.lastLocPillHtml=s,l.innerHTML=s,l.title=Ie(i.name));const m=this.isPhaseLocked();l.disabled=m,l.classList.toggle("is-locked",m)}r&&r!==this.notifiedAffordableLocId&&this.activeTab!=="locations"&&!this.isPhaseLocked()&&!this.modalOpen&&$.data.parcelsOpened>=2?(this.notifiedAffordableLocId=r,this.toast(`${E("locReadyToast")}: ${Ie(ae(r).name)}!`,"map")):r||(this.notifiedAffordableLocId=null);const n=this.root.querySelector(".mute-btn");n&&this.lastMuteState!==K.isMuted&&(this.lastMuteState=K.isMuted,n.innerHTML=ne(K.isMuted?"soundOff":"soundOn","md"),n.setAttribute("aria-label",K.isMuted?E("soundOff"):E("soundOn")));const d=this.root.querySelector(".daily-btn .dot");if(d){const u=!this.tasksDotDismissed&&$.data.parcelsOpened>=2&&!$i()&&wi(!1);d.style.display=$.canClaimDaily()||!yi()||Nr()||u?"block":"none"}const h=this.root.querySelector('[data-dot="shop"]');h&&(h.style.display=this.hasTelegramShopTaskDot()?"block":"none");const c=this.root.querySelector(".nav-bonus-badge");c&&(o.totalPct>0?(c.textContent=pr(o.totalPct,{signed:!0}),c.style.display="inline-flex"):c.style.display="none");const f=rt.some(u=>{const s=$.data.upgrades[u.id];return s<u.maxLevel&&$.data.money>=Ri(u.id,s)}),y=this.root.querySelector('[data-dot="upgrades"]');y&&(y.style.display=f&&this.activeTab!=="upgrades"?"block":"none");const k=this.root.querySelector('[data-dot="locations"]');k&&(k.style.display=a&&this.activeTab!=="locations"?"block":"none"),this.updateActiveBoostsBar(),this.updateMissionBanner()}claimActiveMission(t){t&&(this.pendingCoinOriginRect=t.getBoundingClientRect());const i=$.claimCurrentMission();return i?(this.notifiedReadyMissionId=null,A.haptic("success"),i.freeGolden?this.toast(`+${me(i.coins)} • ${E("goldenShort")}!`):this.toast(`${E("missionClaimedToast")} +${me(i.coins)}`),i.freeGolden&&this.grantGoldenParcelSafely(),!0):(this.pendingCoinOriginRect=null,!1)}updateMissionBanner(){const t=this.root.querySelector(".mission-banner");if(!t)return;const i=this.root.querySelector(".app-shell"),o=Mt($.data);if(!o||this.isPhaseLocked()){i?.classList.remove("has-mission"),this.lastMissionHtml!==""&&(this.lastMissionHtml="",t.style.display="none",t.innerHTML="");return}const r=o.getProgress($.data);if(this.activeTab==="locations"||this.activeTab!=="warehouse"&&!r.done){i?.classList.remove("has-mission"),this.lastMissionHtml!==""&&(this.lastMissionHtml="",t.style.display="none",t.innerHTML="");return}r.done&&!this.modalOpen&&!A.isAdOpen&&!document.hidden&&this.notifiedReadyMissionId!==o.id&&(this.notifiedReadyMissionId=o.id,K.playCleanMilestone()),i?.classList.add("has-mission");const a=r.done?100:Math.max(0,Math.min(100,Math.round(r.current/Math.max(1,r.target)*100))),l=o.isMoneyProgress?me(r.target):`${r.current}/${r.target}`,n=o.rewardGolden?`+${me(o.rewardCoins)} + ${ue("parcel","xs")}`:`+${me(o.rewardCoins)}`,d=!r.done&&!!o.goTab&&o.goTab!==this.activeTab,h=`
      <div
        class="mission-card ${r.done?"is-ready":""} ${d?"is-clickable":""}"
        ${r.done?'data-act="claim-mission"':d?`data-go-tab="${o.goTab}" role="button" tabindex="0"`:""}
      >
        <div class="mission-ico">${ne(o.icon,"md")}</div>
        <div class="mission-body">
          <div class="mission-top-row">
            <span class="mission-title">${E(o.titleKey)}</span>
            <span class="mission-count">${l}</span>
          </div>
          <div class="mission-bar">
            <div class="mission-bar-fill" style="width:${a}%"></div>
          </div>
        </div>
        ${r.done?`<button class="mission-claim-btn" type="button" data-act="claim-mission">${E("claimBtn")} ${o.rewardGolden?ue("parcel","xs"):`+${me(o.rewardCoins)}`}</button>`:`<span class="mission-reward-chip">${n}${d?" ›":""}</span>`}
      </div>
    `;h!==this.lastMissionHtml&&(this.lastMissionHtml=h,t.style.display="block",t.innerHTML=h)}updateActiveBoostsBar(){const t=this.root.querySelector(".active-boosts-bar");if(!t)return;const i=[],o=Ko($.data);if(o>0){const a=Math.floor(o/60),l=String(o%60).padStart(2,"0");i.push(`<span class="boost-hud-pill is-happy" title="${E("shopHappyHourTitle")}">${ue("clock","xs")}<b>+25%</b><span>${a}:${l}</span></span>`)}const r=i.join("");if(r!==this.lastBoostsHtml){if(this.lastBoostsHtml=r,!r){t.style.display="none",t.innerHTML="";return}t.style.display="flex",t.innerHTML=r}}updateBottomDock(){const t=this.root.querySelector(".bottom-nav"),i=this.root.querySelector(".phase-stepper"),o=this.isPhaseLocked(),r=this.root.querySelector(".hud-loc-pill");if(r&&(r.disabled=o,r.classList.toggle("is-locked",o)),this.updateMissionBanner(),!t||!i)return;if(!o){t.style.display="grid",i.style.display="none";return}t.style.display="none",i.style.display="flex";const l=this.currentParcel.items.some(d=>d.isDirty)?[{id:"unbox",label:E("stepUnbox"),icon:"parcel"},{id:"restore",label:E("stepRestore"),icon:"sponge"},{id:"trade",label:E("stepTrade"),icon:"cash"}]:[{id:"unbox",label:E("stepUnbox"),icon:"parcel"},{id:"trade",label:E("stepTrade"),icon:"cash"}],n=l.findIndex(d=>d.id===this.phase);i.innerHTML=l.map((d,h)=>{const c=h<n?"done":h===n?"active":"todo",f=ue(c==="done"?"check":d.icon,"sm");return`<span class="step-pill ${c}"><span class="step-ico">${f}</span><span>${d.label}</span></span>`}).join("")}updateNavTabs(){this.root.querySelectorAll("[data-tab]").forEach(t=>{t.classList.toggle("active",t.dataset.tab===this.activeTab)}),this.updateHud()}syncGameplayApi(){const t=this.activeTab==="warehouse"&&!this.modalOpen;A.setGameplayActive(t)}getTelemetryCtx(){return{parcelTier:this.currentParcel.tier,locationId:$.data.currentLocation,parcelsOpened:$.data.parcelsOpened,tutorialDone:$.data.tutorialStep>=3}}preloadCorePhases(){re(()=>ie(()=>import("./PhaseUnbox-IzPny5DX.js"),__vite__mapDeps([3,1,2]),import.meta.url)).then(t=>{t&&(this.phaseCtors.unbox=t.PhaseUnbox)}),re(()=>ie(()=>import("./PhaseRestore-nprUlnl2.js"),__vite__mapDeps([4,1,2]),import.meta.url)).then(t=>{t&&(this.phaseCtors.restore=t.PhaseRestore)}),re(()=>ie(()=>import("./PhaseTrade-_gNRi-R7.js"),__vite__mapDeps([5,1,2]),import.meta.url)).then(t=>{t&&(this.phaseCtors.trade=t.PhaseTrade)}),re(()=>ie(()=>import("./Panels-CamBbYfQ.js"),__vite__mapDeps([6,1,2]),import.meta.url)),re(()=>ie(()=>import("./Modals-eowC6WDf.js"),__vite__mapDeps([0,1,2]),import.meta.url))}renderCurrentView(){const t=++this.renderSeq;this.activeController?.destroy(),this.activeController=null,this.activeRefresh=null,this.conveyorRef=null;const i=this.root.querySelector(".main-stage");if(!i)return;if(i.innerHTML="",this.activeTab==="museum"){this.updateBottomDock(),re(()=>Promise.all([ie(()=>import("./Panels-CamBbYfQ.js"),__vite__mapDeps([6,1,2]),import.meta.url),ie(()=>import("./Modals-eowC6WDf.js"),__vite__mapDeps([0,1,2]),import.meta.url)])).then(a=>{if(!a||t!==this.renderSeq||!i.isConnected)return;const[{renderMuseumPanel:l},{showMuseumExhibitModal:n}]=a;i.innerHTML="";const d=this.devInitialMuseumFilter||"all";this.devInitialMuseumFilter=void 0;const h=l(i,(c,f,y)=>{n(this,c,f,y,(k,u)=>this.toast(k,u))},d);this.activeRefresh=()=>h.refresh()});return}if(this.activeTab==="upgrades"){this.updateBottomDock(),re(()=>ie(()=>import("./Panels-CamBbYfQ.js"),__vite__mapDeps([6,1,2]),import.meta.url)).then(a=>{if(!a||t!==this.renderSeq||!i.isConnected)return;i.innerHTML="";const l=a.renderUpgradesPanel(i,(n,d)=>this.toast(n,d));this.activeRefresh=()=>l.refresh()});return}if(this.activeTab==="locations"){this.updateBottomDock();const a=$.data.currentLocation;re(()=>ie(()=>import("./Panels-CamBbYfQ.js"),__vite__mapDeps([6,1,2]),import.meta.url)).then(l=>{if(!l||t!==this.renderSeq||!i.isConnected)return;i.innerHTML="";const n=this.devInitialMapCity;this.devInitialMapCity=void 0;const d=l.renderLocationsPanel(i,h=>this.toast(h),h=>{const c=$.data.currentLocation!==a;this.currentParcel.isGoldenFree||($.data.pendingGoldenCrates>0?this.currentParcel=he($.data,"golden"):c&&(this.skipStreak=0,this.currentParcel=he($.data))),this.activeTab="warehouse",this.phase="conveyor",this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi(),h&&re(()=>ie(()=>import("./Modals-eowC6WDf.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(f=>{!f||this.modalOpen||f.showTokyoWelcomeModal(this)})},n);this.activeController={destroy:()=>d.destroy()},this.activeRefresh=()=>d.refresh()});return}const o=(a,l,n)=>{const d=()=>J.trackProgressionStart(a,l,this.getTelemetryCtx(),n);this.gameReadyEmitted?d():this.pendingProgressionTrack=d},r=()=>{t===this.renderSeq&&(this.phase="conveyor",this.updateBottomDock(),this.renderCurrentView())};if(this.phase==="conveyor"){o("conveyor",1,`cycle_${this.cycleSeq}`);const a=new Ia(i,this.currentParcel,{onBuy:l=>{this.flushInitialProgressionIfPending(),this.skipStreak=0;const n=l.isGoldenFree?"golden":l.price===0?"free":"paid";J.trackProgressionComplete("conveyor_buy",1,{parcelTier:l.tier,locationId:$.data.currentLocation,parcelsOpened:$.data.parcelsOpened,tutorialDone:$.data.tutorialStep>=3},n),$.data.parcelsOpened===0&&J.trackTutorialStep("first_buy",3),l.isGoldenFree&&$.consumeQueuedGoldenCrate(),this.currentParcel=l,this.phase="unbox",$.setActiveSession({phase:"unbox",parcel:l},!0),this.renderCurrentView()},onSkip:()=>{this.skipStreak+=1;const l=$.data.money>=Ot($.data);jo($.data)&&this.skipStreak>=4&&l?(this.skipStreak=0,this.currentParcel=he($.data,{expressPity:!0}),this.toast(E("expressPityToast"))):this.currentParcel=he($.data,{skipShowcase:!0}),a.setParcel(this.currentParcel)},onClaimGolden:()=>{this.claimGoldenEvent()},onToast:l=>this.toast(l),isModalOpen:()=>this.modalOpen});this.activeController=a,this.conveyorRef=a,a.mount()}else if(this.phase==="unbox"){o("unbox",2,this.currentParcel.uid);const a=l=>{if(t!==this.renderSeq||!i.isConnected)return;i.innerHTML="";const n=new l(i,this.currentParcel,d=>{J.trackProgressionComplete("unbox",2,this.getTelemetryCtx()),$.data.parcelsOpened===1&&J.trackTutorialStep("first_unbox",4);const h=d.items.some(c=>c.isDirty&&!c.restored&&!c.restoreSkipped);this.phase=h?"restore":"trade",$.setActiveSession({phase:this.phase,parcel:d},!0),this.renderCurrentView(),this.updateHud()},(d,h)=>this.toast(d,h),()=>this.modalOpen);this.activeController=n,n.mount()};this.phaseCtors.unbox?a(this.phaseCtors.unbox):re(()=>ie(()=>import("./PhaseUnbox-IzPny5DX.js"),__vite__mapDeps([3,1,2]),import.meta.url)).then(l=>{if(!l){r();return}this.phaseCtors.unbox=l.PhaseUnbox,a(l.PhaseUnbox)})}else if(this.phase==="restore"){o("restore",3,this.currentParcel.uid);const a=l=>{if(t!==this.renderSeq||!i.isConnected)return;i.innerHTML="";const n=new l(i,this.currentParcel.items,()=>{J.trackProgressionComplete("restore",3,this.getTelemetryCtx()),$.data.parcelsOpened<=2&&J.trackTutorialStep("first_restore",5),this.phase="trade",$.setActiveSession({phase:"trade",parcel:this.currentParcel},!0),this.renderCurrentView(),this.updateHud()},(d,h)=>this.toast(d,h));this.activeController=n,this.activeRefresh=()=>n.refresh(),n.mount()};this.phaseCtors.restore?a(this.phaseCtors.restore):re(()=>ie(()=>import("./PhaseRestore-nprUlnl2.js"),__vite__mapDeps([4,1,2]),import.meta.url)).then(l=>{if(!l){r();return}this.phaseCtors.restore=l.PhaseRestore,a(l.PhaseRestore)})}else if(this.phase==="trade"){o("trade",4,this.currentParcel.uid);const a=l=>{if(t!==this.renderSeq||!i.isConnected)return;i.innerHTML="";const n=new l(i,this.currentParcel.items,async d=>{if(t!==this.renderSeq)return;const h=this.currentParcel.items.filter(p=>(p.soldPrice??0)>0).length;h>0&&qr("sales",h);const c=this.getTelemetryCtx();J.trackProgressionComplete("trade",4,c,d),J.trackProgressionComplete("parcel_cycle",5,c,d),$.data.parcelsOpened<=1&&(J.trackTutorialStep("first_sale",6),J.trackTutorialStep("tutorial_completed",7)),this.cycleSeq+=1;const f=this.currentParcel.dailyChallengeDate?_r(this.currentParcel):null;f&&(f.streakRewardXray>0&&($.refillXray(f.streakRewardXray),this.toast(`${E("dailyBoxStreakReward")}: +${f.streakRewardXray} ${E("xrayScan")}`)),A.trackEvent("milestone_reached",{milestone_id:"daily_parcel_done",target_id:`${f.date}_s${f.streak}`,location_id:$.data.currentLocation}));const y=this.currentParcel.duelSeed?Vr(this.currentParcel):null;y&&(y.targetScore>0&&Or(`duel_${y.seed}_${y.targetScore}`),y.outcome==="win"&&($.refillXray(ui),this.toast(`${E("duelResultWinBonus")}: +${ui} ${E("xrayScan")}`)),A.trackEvent("milestone_reached",{milestone_id:"duel_done",target_id:`${y.seed}_${y.outcome}`,location_id:$.data.currentLocation})),$.setActiveSession(null,!0);const k=$.data.parcelsOpened,s=k>=3?await A.tryShowInterstitial():!1;if(t!==this.renderSeq)return;if(k>0&&k%30===0&&($.queueGoldenCrate(1),this.toast(`${E("goldenShort")}!`)),$.data.pendingGoldenCrates>0){this.spawnGoldenParcel(),this.showFinishedSpecialModal(f,y);return}const m=this.currentParcel.items.some(p=>p.rarity==="legendary"||p.rarity==="mythic");this.currentParcel=he($.data),this.phase="conveyor",this.renderCurrentView(),this.updateHud(),f||y?this.showFinishedSpecialModal(f,y):(this.checkIncomingDuelChallenge(),this.modalOpen||(this.maybeShowStarterOfferModal(k,s),!this.modalOpen&&this.offerTimer===null&&this.maybeShowHomeScreenNudge(k,m,s)))},(d,h)=>this.toast(d,h),()=>this.modalOpen);this.activeController=n,this.activeRefresh=()=>n.refresh(),n.mount()};this.phaseCtors.trade?a(this.phaseCtors.trade):re(()=>ie(()=>import("./PhaseTrade-_gNRi-R7.js"),__vite__mapDeps([5,1,2]),import.meta.url)).then(l=>{if(!l){r();return}this.phaseCtors.trade=l.PhaseTrade,a(l.PhaseTrade)})}this.updateBottomDock()}open(t,i,o){const r=this.root.querySelector(".modal-host");if(r){if(this.modalCloseCallback){const a=this.modalCloseCallback;this.modalCloseCallback=null;try{a()}catch{}}this.modalOpen=!0,this.modalDismissible=o?.dismissible??!0,this.modalCloseCallback=o?.onClose??null,this.syncGameplayApi(),r.innerHTML=t,r.style.display="flex",i(r)}}setDismissible(t){this.modalDismissible=t}close(){const t=this.root.querySelector(".modal-host");if(!t)return;const i=this.modalCloseCallback;if(this.modalCloseCallback=null,this.modalOpen=!1,this.modalDismissible=!0,t.style.display="none",t.innerHTML="",i)try{i()}catch{}this.syncGameplayApi(),this.updateHud(),$.pendingOfflineCoins>0?this.tryShowOfflineModal():this.checkIncomingDuelChallenge()}toast(t,i){const o=this.root.querySelector(".toast-host");if(!o)return;const r=document.createElement("div");if(r.className="toast-pill",i){r.innerHTML=ne(i,"sm");const a=document.createElement("span");a.textContent=t,r.appendChild(a)}else r.textContent=t;o.appendChild(r),window.setTimeout(()=>{r.classList.add("fade-out"),window.setTimeout(()=>r.remove(),260)},1800)}triggerCoinJuice(t){const i=this.root.querySelector(".hud-money"),o=()=>{!i||!i.isConnected||(i.classList.remove("money-bump"),i.offsetWidth,i.classList.add("money-bump"))},r=this.root.querySelector(".app-shell");if(!r||ti()){o();return}const a=r.getBoundingClientRect(),l=r.clientWidth||a.width||1,n=r.clientHeight||a.height||1,d=a.width>0?a.width/l:1,h=a.height>0?a.height/n:1,f=(i?.querySelector(".coin-icon")??i)?.getBoundingClientRect(),y=f?(f.left+f.width/2-a.left)/d:l*.14,k=f?(f.top+f.height/2-a.top)/h:28,u=t>=1e3?7:5,s=640,m=50,p=this.pendingCoinOriginRect;this.pendingCoinOriginRect=null;for(let g=0;g<u;g++){const B=document.createElement("div");B.className="fly-coin",B.innerHTML=ne("ruble","lg");const M=p?(p.left+p.width*(.3+Math.random()*.4)-a.left)/d:l*(.46+(Math.random()-.5)*.34),b=p?(p.top+p.height*.5-a.top)/h:n*(.56+(Math.random()-.5)*.16),F=y-M,v=k-b,T=F*.32+(Math.random()-.5)*34,P=v*.25-32-Math.random()*18;B.style.left=`${M.toFixed(1)}px`,B.style.top=`${b.toFixed(1)}px`,B.style.setProperty("--coin-mx",`${T.toFixed(1)}px`),B.style.setProperty("--coin-my",`${P.toFixed(1)}px`),B.style.setProperty("--coin-dx",`${F.toFixed(1)}px`),B.style.setProperty("--coin-dy",`${v.toFixed(1)}px`),B.style.animationDelay=`${g*m}ms`,r.appendChild(B);const w=()=>B.remove();B.addEventListener("animationend",w,{once:!0}),window.setTimeout(w,s+g*m+160)}this.coinBumpTimer!==null&&clearTimeout(this.coinBumpTimer),this.coinBumpTimer=window.setTimeout(()=>{this.coinBumpTimer=null,o()},Math.round(s*.82))}}function Ka(){if(typeof CanvasRenderingContext2D>"u")return;const e=CanvasRenderingContext2D.prototype;typeof e.roundRect!="function"&&(e.roundRect=function(t,i,o,r,a=0){const l=y=>{if(typeof y=="number")return Number.isFinite(y)?Math.max(0,y):0;if(y&&typeof y=="object"&&"x"in y){const k=Number(y.x);return Number.isFinite(k)?Math.max(0,k):0}return 0};let n=0,d=0,h=0,c=0;typeof a=="number"?n=d=h=c=l(a):Array.isArray(a)?a.length===1?n=d=h=c=l(a[0]):a.length===2?(n=h=l(a[0]),d=c=l(a[1])):a.length===3?(n=l(a[0]),d=c=l(a[1]),h=l(a[2])):a.length>=4&&(n=l(a[0]),d=l(a[1]),h=l(a[2]),c=l(a[3])):a&&typeof a=="object"&&(n=d=h=c=l(a));const f=Math.min(Math.abs(o),Math.abs(r))/2;n=Math.min(n,f),d=Math.min(d,f),h=Math.min(h,f),c=Math.min(c,f),this.moveTo(t+n,i),this.lineTo(t+o-d,i),this.arcTo(t+o,i,t+o,i+d,d),this.lineTo(t+o,i+r-h),this.arcTo(t+o,i+r,t+o-h,i+r,h),this.lineTo(t+c,i+r),this.arcTo(t,i+r,t,i+r-c,c),this.lineTo(t,i+n),this.arcTo(t,i,t+n,i,n),this.closePath()})}function Ua(){window.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("dragstart",e=>e.preventDefault()),document.addEventListener("gesturestart",e=>{e.preventDefault()},{passive:!1})}async function za(){Ka(),Ua(),document.documentElement.dataset.device=A.getDeviceType();let e=0;const t=()=>{if(document.hidden||A.isAdOpen)return;const o=performance.now();o-e<80||(e=o,K.resumeFromGesture())};window.addEventListener("pointerdown",t,{capture:!0,passive:!0}),window.addEventListener("touchend",t,{capture:!0,passive:!0}),window.addEventListener("keydown",t,{capture:!0,passive:!0});let i=null;try{qi(A.getSupportedLanguage()),A.onLifecycle({onPause:()=>{K.setSystemMuted(!0),$.saveNow(!0,!0)},onResume:()=>{K.setSystemMuted(!1),i?.onAppResume()}}),A.onStoreDataChange(()=>{$.syncStoreEntitlements(!1),i?.onStoreDataUpdated()});const o=()=>$.saveNow(!0,!0);window.addEventListener("beforeunload",o),window.addEventListener("pagehide",o),await $.load(),$.syncStoreEntitlements(!1);const r=bt($.data.currentLocation)==="tokyo"?"./audio/bgm_tokyo.mp3":"./audio/bgm.mp3";K.setMusicTrack(r,.28);const a=document.getElementById("app");if(!a)return;i=new Na(a),i.mount()}catch(o){console.error("[LPE] Bootstrap error:",o)}finally{let o=!1;const r=async()=>{if(o)return;o=!0;const a=A.loadingReady();K.prefetchMusicBytes(),await a,J.markReady(),i?.onGameReady(),K.preloadAndTryAutoplay(0)};requestAnimationFrame(()=>{r()}),window.setTimeout(()=>{r()},120)}}const Il=Object.freeze(Object.defineProperty({__proto__:null,bootstrapGame:za},Symbol.toStringTag,{value:"Module"}));export{be as $,ml as A,wl as B,gl as C,qe as D,pl as E,bl as F,hl as G,Sl as H,pe as I,Qe as J,Ra as K,Ea as L,it as M,qr as N,$l as O,Xe as P,Se as Q,It as R,Ge as S,Qr as T,Gi as U,vl as V,Cl as W,Bl as X,Pl as Y,cl as Z,Ne as _,Yt as a,_l as a0,Ha as a1,Fl as a2,Al as a3,Ti as a4,Dl as a5,Ll as a6,Mi as a7,nl as a8,dl as a9,bt as aA,vo as aB,Mo as aC,Ya as aD,Ki as aE,rt as aF,Ut as aG,Qa as aH,ge as aI,Ri as aJ,Il as aK,er as aa,Zi as ab,jt as ac,ll as ad,pr as ae,sl as af,Po as ag,El as ah,Rl as ai,Ml as aj,tl as ak,xa as al,xo as am,Ja as an,el as ao,Jo as ap,ul as aq,Tl as ar,il as as,ol as at,rl as au,Gl as av,al as aw,Dt as ax,Hl as ay,Uo as az,Rr as b,eo as c,Gr as d,vr as e,me as f,Vi as g,Nr as h,Pr as i,ne as j,K as k,yl as l,fl as m,ui as n,ae as o,kl as p,Ie as q,da as r,$ as s,E as t,ue as u,Ni as v,wi as w,Yr as x,$i as y,J as z};
