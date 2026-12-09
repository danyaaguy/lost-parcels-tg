const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Modals-BPITuB3e.js","./index-HESC7Kl2.js","./telegramShare-SvTcxTF-.js","./PhaseUnbox-BLIl9MkO.js","./PhaseRestore-D5qTTrHS.js","./PhaseTrade-F-mmUrQo.js","./Panels-C4s9ymsr.js"])))=>i.map(i=>d[i]);
var Bi=Object.defineProperty;var Di=(e,t,i)=>t in e?Bi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var b=(e,t,i)=>Di(e,typeof t!="symbol"?t+"":t,i);import{p as v,l as Q,_ as x}from"./index-HESC7Kl2.js";import{c as Fi,T as Bt,r as Li}from"./telegramShare-SvTcxTF-.js";const Qt={click:"./audio/click.mp3",skip:"./audio/skip.mp3",error:"./audio/error.mp3",rattle_glass:"./audio/rattle_glass.mp3",rattle_metal:"./audio/rattle_metal.mp3",rattle_tick:"./audio/rattle_tick.mp3",rattle_rustle:"./audio/rattle_rustle.mp3",rattle_mystery:"./audio/rattle_mystery.mp3",xray:"./audio/xray.mp3",tape_rip:"./audio/tape_rip.mp3",buckle_snap:"./audio/buckle_snap.mp3",latch_pop:"./audio/latch_pop.mp3",dial_tick:"./audio/dial_tick.mp3",vault_unlock:"./audio/vault_unlock.mp3",box_open:"./audio/box_open.mp3",scrub:"./audio/scrub.mp3",scrub_squeak:"./audio/scrub_squeak.mp3",spray:"./audio/spray.mp3",crust_pop:"./audio/crust_pop.mp3",milestone:"./audio/milestone.mp3",reveal:"./audio/reveal.mp3",shine:"./audio/shine.mp3",stamp_reveal:"./audio/stamp_reveal.mp3",fanfare_common:"./audio/fanfare_common.mp3",fanfare_rare:"./audio/fanfare_rare.mp3",fanfare_epic:"./audio/fanfare_epic.mp3",fanfare_legendary:"./audio/fanfare_legendary.mp3",fanfare_mythic:"./audio/fanfare_mythic.mp3",coins:"./audio/coins.mp3",upgrade:"./audio/upgrade.mp3",bid_tick:"./audio/bid_tick.mp3",gavel:"./audio/gavel.mp3"},Jt=["click","skip","error","rattle_glass","rattle_metal","rattle_tick","rattle_rustle","rattle_mystery","tape_rip","box_open","coins","xray"],Dt=Object.keys(Qt).filter(e=>!Jt.includes(e)),Ri=new Set(["scrub","scrub_squeak","spray","dial_tick","bid_tick"]);class Ei{constructor(){b(this,"ctx",null);b(this,"masterGain",null);b(this,"sfxBuffers",new Map);b(this,"sfxRawCache",new Map);b(this,"sfxLoading",new Map);b(this,"bgmUrl",null);b(this,"bgmVolume",.3);b(this,"bgmRawPromise",null);b(this,"bgmBuffer",null);b(this,"bgmSource",null);b(this,"bgmGain",null);b(this,"bgmLoading",!1);b(this,"bgmAudioFallback",null);b(this,"userMuted",!1);b(this,"systemMuted",!1);b(this,"suspendTimer",null);b(this,"bgmDeferTimer",null);b(this,"corePreloaded",!1);b(this,"secondaryPreloaded",!1);b(this,"iosSessionUnlocked",!1);b(this,"resumeInFlight",null);b(this,"audioIssuesReported",0);b(this,"lastScrubAt",0);b(this,"lastSprayAt",0)}get isMuted(){return this.userMuted}setMusicTrack(t,i=.3){this.stopBgmNodes(),this.bgmUrl=t,this.bgmRawPromise=null,this.bgmBuffer=null,this.bgmLoading=!1,this.bgmVolume=Math.max(0,Math.min(1,i)),this.ctx&&!this.userMuted&&!this.systemMuted&&t&&this.ensureBgmPlaying()}stopBgmNodes(){if(this.bgmDeferTimer!==null&&(window.clearTimeout(this.bgmDeferTimer),this.bgmDeferTimer=null),this.bgmSource){try{this.bgmSource.stop(),this.bgmSource.disconnect()}catch{}this.bgmSource=null}if(this.bgmGain){try{this.bgmGain.disconnect()}catch{}this.bgmGain=null}this.bgmAudioFallback&&(this.bgmAudioFallback.pause(),this.bgmAudioFallback.src="",this.bgmAudioFallback=null)}startFallbackAudio(t){if(this.bgmAudioFallback||typeof Audio>"u")return;const i=new Audio(t);i.loop=!0,i.preload="auto",i.volume=this.bgmVolume*.6,this.bgmAudioFallback=i,!this.userMuted&&!this.systemMuted&&i.play().catch(()=>{})}prefetchMusicBytes(){if(!this.bgmUrl||this.bgmBuffer||this.bgmRawPromise||this.bgmAudioFallback)return;const t=this.bgmUrl;this.bgmRawPromise=fetch(t).then(i=>{if(!i.ok)throw new Error(`HTTP ${i.status}`);return i.arrayBuffer()}).catch(()=>(this.bgmUrl===t&&(this.bgmRawPromise=null),null))}preloadAndTryAutoplay(t=0){if(typeof window>"u")return;this.prefetchMusicBytes(),this.bgmDeferTimer!==null&&(window.clearTimeout(this.bgmDeferTimer),this.bgmDeferTimer=null);const i=()=>{if(this.bgmDeferTimer=null,this.userMuted||this.systemMuted||document.hidden||v.isPaused||v.isAdOpen)return;const r=this.ensureContext();r&&(this.preloadBgmBuffer(r),this.preloadAllSfx())};t<=0?i():this.bgmDeferTimer=window.setTimeout(i,t)}reportAudioIssue(t,i){this.audioIssuesReported>=3||(this.audioIssuesReported+=1,v.trackEvent("audio_issue",i?{kind:t,detail:i}:{kind:t}))}pokeIosAudioUnlock(t){if(!(this.iosSessionUnlocked&&t.state==="running"))try{const i=t.createBuffer(1,1,22050),r=t.createBufferSource();r.buffer=i,r.connect(t.destination),r.start(0),this.iosSessionUnlocked=!0}catch{}}recreateContext(){const t=this.ctx;this.stopBgmNodes(),this.ctx=null,this.masterGain=null,this.sfxBuffers.clear(),this.sfxLoading.clear(),this.bgmBuffer=null,this.bgmLoading=!1,this.iosSessionUnlocked=!1,this.corePreloaded=!1,this.secondaryPreloaded=!1,t&&t.state!=="closed"&&t.close().catch(()=>{});const i=this.ensureContext();return i&&(this.pokeIosAudioUnlock(i),this.preloadBgmBuffer(i),this.preloadAllSfx()),i}preloadAllSfx(){if(!this.corePreloaded){this.corePreloaded=!0;for(const t of Jt)this.loadSfxBuffer(t)}this.secondaryPreloaded||(this.secondaryPreloaded=!0,this.preloadSecondaryBatched())}async preloadSecondaryBatched(){for(let i=0;i<Dt.length;i+=4){if(!this.ctx||this.ctx.state==="closed"){this.secondaryPreloaded=!1;return}const r=Dt.slice(i,i+4);await Promise.all(r.map(o=>this.loadSfxBuffer(o)))}}preloadBgmBuffer(t){if(!this.bgmUrl||this.bgmBuffer||this.bgmLoading||this.bgmAudioFallback)return;this.bgmLoading=!0;const i=this.bgmUrl;this.prefetchMusicBytes();const r=this.bgmRawPromise;if(!r){this.bgmLoading=!1;return}r.then(o=>{if(!o)throw new Error("BGM fetch failed");return t.decodeAudioData(o.slice(0))}).then(o=>{this.bgmLoading=!1,this.bgmUrl===i&&(this.bgmBuffer=o,this.ctx===t&&t.state==="running"&&!this.userMuted&&!this.systemMuted&&this.ensureBgmPlaying())}).catch(()=>{this.bgmLoading=!1,this.bgmUrl===i&&this.ctx===t&&t.state==="running"&&this.startFallbackAudio(i)})}ensureBgmPlaying(){if(!(!this.bgmUrl||this.userMuted||this.systemMuted||!this.ctx||!this.masterGain)&&(!this.bgmBuffer&&!this.bgmAudioFallback&&this.preloadBgmBuffer(this.ctx),this.ctx.state==="running")){if(this.bgmAudioFallback){this.bgmAudioFallback.paused&&this.bgmAudioFallback.play().catch(()=>{});return}if(!this.bgmSource&&this.bgmBuffer){const t=this.ctx,i=t.createBufferSource();i.buffer=this.bgmBuffer,i.loop=!0;const r=this.bgmBuffer.duration>.25;r&&(i.loopStart=.03,i.loopEnd=this.bgmBuffer.duration-.03);const o=t.createGain(),a=t.currentTime;o.gain.setValueAtTime(1e-4,a),o.gain.linearRampToValueAtTime(this.bgmVolume,a+.12),i.connect(o),o.connect(this.masterGain),i.start(a,r?.03:0),this.bgmSource=i,this.bgmGain=o}}}restoreGainAndResume(t=!1){if(!this.ctx||!this.masterGain||this.userMuted||this.systemMuted)return Promise.resolve(!1);const i=this.ctx,r=i.state==="interrupted",o=(c=!1)=>{if(this.userMuted||this.systemMuted||!this.ctx||!this.masterGain||this.ctx!==i)return;const l=i.currentTime;if(this.masterGain.gain.cancelScheduledValues(l),this.masterGain.gain.setTargetAtTime(.72,l,.015),c&&this.bgmBuffer&&this.bgmSource){try{this.bgmSource.stop(),this.bgmSource.disconnect()}catch{}if(this.bgmSource=null,this.bgmGain){try{this.bgmGain.disconnect()}catch{}this.bgmGain=null}}this.ensureBgmPlaying()};if(o(!1),i.state==="running")return t&&this.pokeIosAudioUnlock(i),Promise.resolve(!0);if(t&&this.pokeIosAudioUnlock(i),this.resumeInFlight)return this.resumeInFlight;const a=new Promise(c=>{let l=!1;const d=u=>{l||(l=!0,window.clearTimeout(n),this.resumeInFlight===a&&(this.resumeInFlight=null),c(u))},n=window.setTimeout(()=>{if(this.ctx===i&&i.state!=="running"&&t&&!this.userMuted&&!this.systemMuted){this.reportAudioIssue("ctx_resume_stuck",String(i.state));const u=this.recreateContext();d(!!(u&&u.state==="running"))}else d(this.ctx===i&&i.state==="running")},450);i.resume().then(()=>{o(r),d(this.ctx===i&&i.state==="running")}).catch(()=>{if(t&&this.ctx===i&&!this.userMuted&&!this.systemMuted){this.reportAudioIssue("ctx_resume_err",String(i.state));const u=this.recreateContext();d(!!(u&&u.state==="running"))}else d(!1)})});return this.resumeInFlight=a,a}resumeFromGesture(){if(!(this.userMuted||this.systemMuted)){if(!this.ctx||this.ctx.state==="closed"){const t=this.ensureContext();t&&(this.pokeIosAudioUnlock(t),this.preloadAllSfx());return}if(this.preloadAllSfx(),this.ctx.state!=="running")this.restoreGainAndResume(!0);else{if(this.pokeIosAudioUnlock(this.ctx),this.masterGain&&this.masterGain.gain.value<.05){const t=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(t),this.masterGain.gain.setTargetAtTime(.72,t,.015)}this.bgmAudioFallback&&this.bgmAudioFallback.paused?this.bgmAudioFallback.play().catch(()=>{}):this.bgmUrl&&!this.bgmSource&&!this.bgmLoading&&this.ensureBgmPlaying()}}}ensureContext(){if(this.userMuted||this.systemMuted||typeof window>"u")return null;if(this.ctx&&this.ctx.state==="closed"&&(this.stopBgmNodes(),this.ctx=null,this.masterGain=null,this.sfxBuffers.clear(),this.sfxLoading.clear()),!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;const i=new t;this.ctx=i,this.masterGain=i.createGain(),this.masterGain.gain.value=.72,this.masterGain.connect(i.destination),i.onstatechange=()=>{if(this.ctx!==i||this.userMuted||this.systemMuted)return;const r=i.state;r==="running"?this.ensureBgmPlaying():r!=="closed"&&i.resume().then(()=>{if(!this.userMuted&&!this.systemMuted&&this.ctx===i&&this.masterGain){const o=i.currentTime;this.masterGain.gain.cancelScheduledValues(o),this.masterGain.gain.setTargetAtTime(.72,o,.015),this.ensureBgmPlaying()}}).catch(()=>{})}}return this.ctx.state!=="running"?this.restoreGainAndResume():this.ensureBgmPlaying(),this.ctx}syncGain(){const t=this.userMuted||this.systemMuted;if(this.bgmAudioFallback&&(t?this.bgmAudioFallback.pause():this.bgmAudioFallback.play().catch(()=>{})),!(!this.ctx||!this.masterGain))if(this.suspendTimer!==null&&(window.clearTimeout(this.suspendTimer),this.suspendTimer=null),t){const i=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(i),this.masterGain.gain.setTargetAtTime(0,i,.015),this.ctx.state==="running"&&(this.suspendTimer=window.setTimeout(()=>{this.suspendTimer=null,(this.userMuted||this.systemMuted)&&this.ctx?.state==="running"&&this.ctx.suspend().catch(()=>{})},65))}else this.restoreGainAndResume()}setUserMuted(t){this.userMuted=t,this.syncGain()}toggleMute(){return this.userMuted=!this.userMuted,this.syncGain(),this.userMuted||this.playClick(),this.userMuted}setSystemMuted(t){this.systemMuted=t,this.syncGain()}loadSfxBuffer(t){const i=this.sfxBuffers.get(t);if(i)return Promise.resolve(i);const r=this.sfxLoading.get(t);if(r)return r;const o=this.ctx;if(!o)return Promise.resolve(null);const a=(async()=>{try{let c=this.sfxRawCache.get(t);if(!c){const d=await fetch(Qt[t]);if(!d.ok)return null;c=await d.arrayBuffer(),this.sfxRawCache.set(t,c)}const l=await o.decodeAudioData(c.slice(0));return this.ctx===o&&this.sfxBuffers.set(t,l),l}catch{return this.reportAudioIssue("sfx_load_fail",t),null}finally{this.sfxLoading.delete(t)}})();return this.sfxLoading.set(t,a),a}playBuffer(t,i=.65,r=1,o=0){const a=this.ctx,c=this.masterGain;if(!(!a||!c||this.userMuted||this.systemMuted)){if(c.gain.value<.05){const l=a.currentTime;c.gain.cancelScheduledValues(l),c.gain.setTargetAtTime(.72,l,.01)}try{const l=a.createBufferSource();l.buffer=t,l.playbackRate.value=Math.max(.5,Math.min(2,r));const d=a.createGain(),n=a.currentTime+Math.max(0,o);d.gain.setValueAtTime(Math.max(.01,Math.min(1.5,i)),n),l.connect(d),d.connect(c),l.onended=()=>{try{l.disconnect(),d.disconnect()}catch{}},l.start(n)}catch{this.reportAudioIssue("sfx_start_err")}}}playSample(t,i=.65,r=1,o=0){if(!this.ensureContext()||!this.masterGain)return;const c=performance.now(),l=Ri.has(t)?220:650,d=u=>{if(!(this.userMuted||this.systemMuted||!this.ctx)){if(this.ctx.state==="running"){this.playBuffer(u,i,r,o);return}this.restoreGainAndResume(!0).then(f=>{if(!f||performance.now()-c>l)return;const $=this.sfxBuffers.get(t)||u;this.playBuffer($,i,r,o)})}},n=this.sfxBuffers.get(t);if(n){d(n);return}this.loadSfxBuffer(t).then(u=>{u&&performance.now()-c<l&&d(u)})}playClick(){this.playSample("click",.55,.98+Math.random()*.06)}playSkip(){this.playSample("skip",.55,1)}playError(){v.haptic("error"),this.playSample("error",.55,1)}playRattle(t){switch(v.haptic("light"),t){case"glass":this.playSample("rattle_glass",.68,1.05,0),this.playSample("rattle_glass",.45,1.24,.085);break;case"metal":this.playSample("rattle_metal",.72,.94,0),this.playSample("rattle_metal",.48,1.08,.1);break;case"ticking":this.playSample("rattle_tick",.58,1,0),this.playSample("rattle_tick",.52,.88,.11),this.playSample("rattle_tick",.58,1,.22);break;case"rustle":this.playSample("rattle_rustle",.72,.96+Math.random()*.1,0);break;case"mystery":this.playSample("rattle_mystery",.62,.92,0),this.playSample("rattle_mystery",.4,1.18,.09);break}}playXray(){this.playSample("xray",.58,1)}playTapeRip(t=.5){const i=.92+Math.max(0,Math.min(1,t))*.34;this.playSample("tape_rip",.65,i)}playBuckleSnap(t=1){this.playSample("buckle_snap",.72,t)}playLatchPop(t=1){this.playSample("latch_pop",.74,t)}playDialTick(t=0){const i=.9+Math.max(0,Math.min(1,t))*.35;this.playSample("dial_tick",.52,i)}playVaultUnlock(){v.haptic("success"),this.playSample("vault_unlock",.72,1)}playBoxOpen(){v.haptic("medium"),this.playSample("box_open",.72,1)}playScrub(t=0){const i=performance.now();if(i-this.lastScrubAt<65)return;this.lastScrubAt=i;const r=Math.max(0,Math.min(1,t)),o=r>.55&&Math.random()<.48,a=.88+r*.44+(Math.random()-.5)*.08;this.playSample(o?"scrub_squeak":"scrub",.52-r*.08,a)}playSpray(){const t=performance.now();t-this.lastSprayAt<95||(this.lastSprayAt=t,this.playSample("spray",.56,.96+Math.random()*.08))}playCrustPop(){this.playSample("crust_pop",.62,1)}playCleanMilestone(){this.playSample("milestone",.62,1)}playMysteryReveal(){this.playSample("reveal",.65,1)}playPerfectShine(){this.playSample("shine",.68,1)}playStampReveal(){v.haptic("success"),this.playSample("stamp_reveal",.72,1)}playRarityFanfare(t){if(t==="common"){this.playSample("fanfare_common",.58,1);return}if(t==="rare"){this.playSample("fanfare_rare",.64,1);return}if(t==="epic"){this.playSample("fanfare_epic",.68,1);return}if(t==="legendary"){this.playSample("fanfare_legendary",.72,1);return}this.playSample("fanfare_mythic",.74,1)}playCoins(){v.haptic("success"),this.playSample("coins",.68,1)}playUpgrade(){this.playSample("upgrade",.64,1)}playBidTick(){this.playSample("bid_tick",.56,1)}playGavel(){this.playSample("gavel",.72,1,0),this.playSample("coins",.66,1,.14)}}const O=new Ei,Hi=[{id:"gadgets",icon:"gadget",color:"#24A0F2",setBonusPct:18,name:{ru:"Техника",en:"Gadgets",tr:"Cihazlar",es:"Tecnología",de:"Technik",fr:"High-Tech",pt:"Tecnologia"}},{id:"retro",icon:"retro",color:"#F08A4B",setBonusPct:18,name:{ru:"Ретро",en:"Retro",tr:"Retro",es:"Retro",de:"Retro",fr:"Rétro",pt:"Retrô"}},{id:"antiques",icon:"antique",color:"#F5A63B",setBonusPct:22,name:{ru:"Антиквариат",en:"Antiques",tr:"Antikalar",es:"Antigüedades",de:"Antiquitäten",fr:"Antiquités",pt:"Antiguidades"}},{id:"luxury",icon:"luxury",color:"#9E6AF2",setBonusPct:22,name:{ru:"Люкс и стиль",en:"Luxury & Style",tr:"Lüks ve Stil",es:"Lujo y Estilo",de:"Luxus & Stil",fr:"Luxe & Style",pt:"Luxo e Estilo"}},{id:"art",icon:"art",color:"#D65860",setBonusPct:25,name:{ru:"Искусство",en:"Fine Art",tr:"Sanat",es:"Arte",de:"Kunst",fr:"Beaux-Arts",pt:"Arte"}},{id:"secret",icon:"secret",color:"#16BA52",setBonusPct:30,name:{ru:"Секретные артефакты",en:"Secret Artifacts",tr:"Gizli Eserler",es:"Artefactos Secretos",de:"Geheime Artefakte",fr:"Artefacts secrets",pt:"Artefatos Secretos"}}],gt={common:{color:"#717B8A",glow:"rgba(113, 123, 138, 0.35)",multiplier:1,name:{ru:"Обычный",en:"Common",tr:"Sıradan",es:"Común",de:"Gewöhnlich",fr:"Commun",pt:"Comum"}},rare:{color:"#1D8CF8",glow:"rgba(29, 140, 248, 0.50)",multiplier:1.75,name:{ru:"Редкий",en:"Rare",tr:"Nadir",es:"Raro",de:"Selten",fr:"Rare",pt:"Raro"}},epic:{color:"#9344F5",glow:"rgba(147, 68, 245, 0.58)",multiplier:3.1,name:{ru:"Эпический",en:"Epic",tr:"Epik",es:"Épico",de:"Episch",fr:"Épique",pt:"Épico"}},legendary:{color:"#FFAE14",glow:"rgba(255, 174, 20, 0.68)",darkText:!0,multiplier:6.2,name:{ru:"Легендарный",en:"Legendary",tr:"Efsanevi",es:"Legendario",de:"Legendär",fr:"Légendaire",pt:"Lendário"}},mythic:{color:"#F42A58",glow:"rgba(244, 42, 88, 0.72)",multiplier:12.5,name:{ru:"Мифический",en:"Mythic",tr:"Mitik",es:"Mítico",de:"Mythisch",fr:"Mythique",pt:"Mítico"}}},he=["common","rare","epic","legendary","mythic"];function _i(e){const t=he.indexOf(e);return he[Math.min(he.length-1,t+1)]}const Me=[{id:"g_powerbank",collection:"gadgets",rarity:"common",baseValue:48,weightKg:.4,rattle:"metal",accent:"#38BDF8",accent2:"#0284C7",name:{ru:"Солнечный аккумулятор",en:"Solar Powerbank",tr:"Güneş Enerjili Batarya",es:"Batería Solar",de:"Solar-Akku",fr:"Batterie solaire",pt:"Carregador Solar"}},{id:"g_earbuds",collection:"gadgets",rarity:"common",baseValue:55,weightKg:.2,rattle:"rustle",accent:"#60A5FA",accent2:"#1E40AF",name:{ru:"Капсульные наушники",en:"Capsule Earbuds",tr:"Kapsül Kulaklık",es:"Auriculares Cápsula",de:"Kapsel-Kopfhörer",fr:"Écouteurs capsule",pt:"Fones Cápsula"}},{id:"g_lamp",collection:"gadgets",rarity:"common",baseValue:62,weightKg:.7,rattle:"glass",accent:"#FACC15",accent2:"#0EA5E9",name:{ru:"Неоновая умная лампа",en:"Neon Smart Lamp",tr:"Neon Akıllı Lamba",es:"Lámpara Neón Inteligente",de:"Intelligente Neonlampe",fr:"Lampe néon connectée",pt:"Luminária Neon Smart"}},{id:"g_actioncam",collection:"gadgets",rarity:"rare",baseValue:115,weightKg:.5,rattle:"glass",accent:"#22D3EE",accent2:"#0F172A",name:{ru:"Спортивная камера 4К",en:"4K Action Camera",tr:"4K Aksiyon Kamerası",es:"Cámara de Acción 4K",de:"4K-Sportkamera",fr:"Caméra d'action 4K",pt:"Câmera de Ação 4K"}},{id:"g_minidrone",collection:"gadgets",rarity:"rare",baseValue:140,weightKg:.9,rattle:"metal",accent:"#38BDF8",accent2:"#334155",name:{ru:"Складной мини-дрон",en:"Foldable Mini Drone",tr:"Katlanır Mini Dron",es:"Mini Dron Plegable",de:"Faltbare Mini-Drohne",fr:"Mini-drone pliable",pt:"Mini Drone Dobrável"}},{id:"g_smartring",collection:"gadgets",rarity:"rare",baseValue:155,weightKg:.1,rattle:"mystery",accent:"#67E8F9",accent2:"#1E293B",name:{ru:"Умное титановое кольцо",en:"Titanium Smart Ring",tr:"Titanyum Akıllı Yüzük",es:"Anillo Inteligente de Titanio",de:"Intelligenter Titanring",fr:"Bague connectée titane",pt:"Anel Smart de Titânio"}},{id:"g_holoprojector",collection:"gadgets",rarity:"epic",baseValue:295,weightKg:1.3,rattle:"mystery",accent:"#818CF8",accent2:"#06B6D4",name:{ru:"Карманный голопроектор",en:"Pocket Holoprojector",tr:"Cep Holoprojektörü",es:"Holoproyector de Bolsillo",de:"Taschen-Holoprojektor",fr:"Holoprojecteur de poche",pt:"Holoprojetor de Bolso"}},{id:"g_cyberdeck",collection:"gadgets",rarity:"epic",baseValue:340,weightKg:1.8,rattle:"metal",accent:"#34D399",accent2:"#1E293B",name:{ru:"Механическая киберконсоль",en:"Mechanical Cyberdeck",tr:"Mekanik Siberkonsol",es:"Ciberconsola Mecánica",de:"Mechanische Cyberkonsole",fr:"Cyberconsole mécanique",pt:"Cyberconsole Mecânico"}},{id:"g_vrvisor",collection:"gadgets",rarity:"legendary",baseValue:640,weightKg:1.1,rattle:"glass",accent:"#F59E0B",accent2:"#0EA5E9",name:{ru:"Нейровизор «Горизонт»",en:"Horizon Neuro-Visor",tr:"Ufuk Nöro-Vizörü",es:"Neurovisor Horizonte",de:"Neurovisier „Horizont“",fr:"Neuro-visière Horizon",pt:"Neurovisor Horizonte"}},{id:"g_quantumwatch",collection:"gadgets",rarity:"legendary",baseValue:740,weightKg:.4,rattle:"ticking",accent:"#38BDF8",accent2:"#F59E0B",name:{ru:"Квантовый хронограф",en:"Quantum Chronograph",tr:"Kuantum Kronograf",es:"Cronógrafo Cuántico",de:"Quanten-Chronograph",fr:"Chronographe quantique",pt:"Cronógrafo Quântico"}},{id:"g_ai_core",collection:"gadgets",rarity:"mythic",baseValue:1550,weightKg:2.2,rattle:"mystery",accent:"#22D3EE",accent2:"#F43F5E",name:{ru:"Прототип ИИ-ядра «Аврора»",en:"Aurora AI Core Prototype",tr:"Aurora YZ Çekirdeği",es:"Núcleo IA Aurora",de:"KI-Kern-Prototyp „Aurora“",fr:"Noyau IA Aurora",pt:"Núcleo de IA Aurora"}},{id:"r_cassette",collection:"retro",rarity:"common",baseValue:45,weightKg:.2,rattle:"rustle",accent:"#FB7185",accent2:"#1E293B",name:{ru:"Хромовая аудиокассета",en:"Chrome Audio Cassette",tr:"Krom Kaset",es:"Casete de Cromo",de:"Chrom-Kassette",fr:"Cassette audio chrome",pt:"Fita Cassete Cromo"}},{id:"r_tamapets",collection:"retro",rarity:"common",baseValue:58,weightKg:.2,rattle:"ticking",accent:"#F472B6",accent2:"#FEF08A",name:{ru:"Пиксельный питомец 1997",en:"Pixel Pet 1997",tr:"Sanal Bebek 1997",es:"Mascota Píxel 1997",de:"Pixel-Haustier 1997",fr:"Animal pixel 1997",pt:"Bichinho Pixel 1997"}},{id:"r_floppy",collection:"retro",rarity:"common",baseValue:52,weightKg:.3,rattle:"rustle",accent:"#6366F1",accent2:"#E2E8F0",name:{ru:"Коробка редких дискет",en:"Box of Rare Floppies",tr:"Nadir Disket Kutusu",es:"Caja de Disquetes Raros",de:"Kiste seltener Disketten",fr:"Boîte de disquettes rares",pt:"Caixa de Disquetes Raros"}},{id:"r_walkplayer",collection:"retro",rarity:"rare",baseValue:125,weightKg:.6,rattle:"metal",accent:"#FB923C",accent2:"#334155",name:{ru:"Кассетный проигрыватель «Волна»",en:"Wave Cassette Player",tr:"Dalga Kasetçalar",es:"Reproductor Ola",de:"Kassettenspieler „Welle“",fr:"Baladeur cassette Vague",pt:"Toca-Fitas Portátil Onda"}},{id:"r_polaroid",collection:"retro",rarity:"rare",baseValue:145,weightKg:.8,rattle:"glass",accent:"#F8FAFC",accent2:"#EF4444",name:{ru:"Моментальная фотокамера",en:"Instant Film Camera",tr:"Anlık Film Kamerası",es:"Cámara Instantánea",de:"Sofortbildkamera",fr:"Appareil photo instantané",pt:"Câmera Instantânea"}},{id:"r_vinyl",collection:"retro",rarity:"rare",baseValue:160,weightKg:.7,rattle:"rustle",accent:"#1E1B4B",accent2:"#F59E0B",name:{ru:"Золотая виниловая пластинка",en:"Gold Vinyl Record",tr:"Altın Plak",es:"Vinilo Dorado",de:"Goldene Schallplatte",fr:"Disque vinyle doré",pt:"Vinil Dourado"}},{id:"r_handheld",collection:"retro",rarity:"epic",baseValue:310,weightKg:.6,rattle:"metal",accent:"#A855F7",accent2:"#CBD5E1",name:{ru:"Карманная 8-битная приставка",en:"Pocket 8-Bit Console",tr:"8-Bit El Konsolu",es:"Consola Portátil de 8 Bits",de:"8-Bit-Taschenkonsole",fr:"Console portable 8 bits",pt:"Console Portátil 8 Bits"}},{id:"r_boombox",collection:"retro",rarity:"epic",baseValue:355,weightKg:3.4,rattle:"metal",accent:"#EF4444",accent2:"#94A3B8",name:{ru:"Хромированный магнитофон 1984",en:"Chrome Boombox 1984",tr:"Krom Radyo Teyp 1984",es:"Radiocasete Cromado 1984",de:"Chrom-Radiorekorder 1984",fr:"Radiocassette chromé 1984",pt:"Boombox Cromado 1984"}},{id:"r_synth",collection:"retro",rarity:"legendary",baseValue:670,weightKg:2.9,rattle:"metal",accent:"#EC4899",accent2:"#38BDF8",name:{ru:"Аналоговый синтезатор 80-х",en:"80s Analog Synth",tr:"80’ler Analog Sentezleyici",es:"Sintetizador Analógico años 80",de:"80er Analog-Synthesizer",fr:"Synthétiseur années 80",pt:"Sintetizador Anos 80"}},{id:"r_cartridge",collection:"retro",rarity:"legendary",baseValue:780,weightKg:.4,rattle:"rustle",accent:"#FBBF24",accent2:"#92400E",name:{ru:"Турнирный золотой картридж",en:"Gold Tournament Cartridge",tr:"Altın Turnuva Kartuşu",es:"Cartucho Dorado de Torneo",de:"Goldenes Turnier-Modul",fr:"Cartouche dorée de tournoi",pt:"Cartucho Dourado de Torneio"}},{id:"r_arcadecab",collection:"retro",rarity:"mythic",baseValue:1620,weightKg:4.8,rattle:"mystery",accent:"#F43F5E",accent2:"#FACC15",name:{ru:"Игровой мини-автомат 1982",en:"Sealed Mini Arcade 1982",tr:"Mühürlü Mini Oyun Kabini 1982",es:"Mini Recreativa Sellada 1982",de:"Versiegelter Mini-Spielautomat 1982",fr:"Mini borne d'arcade 1982",pt:"Mini Fliperama Lacrado 1982"}},{id:"a_key",collection:"antiques",rarity:"common",baseValue:50,weightKg:.3,rattle:"metal",accent:"#D97706",accent2:"#78350F",name:{ru:"Кованый ключ особняка",en:"Forged Manor Key",tr:"Dövme Konak Anahtarı",es:"Llave de Mansión",de:"Schmiedeschlüssel",fr:"Clé forgée de manoir",pt:"Chave Forjada de Mansão"}},{id:"a_compass",collection:"antiques",rarity:"common",baseValue:64,weightKg:.4,rattle:"ticking",accent:"#F59E0B",accent2:"#92400E",name:{ru:"Латунный морской компас",en:"Brass Naval Compass",tr:"Pirinç Deniz Pusulası",es:"Brújula Naval de Latón",de:"Messing-Seekompass",fr:"Boussole marine en laiton",pt:"Bússola Naval de Latão"}},{id:"a_teapot",collection:"antiques",rarity:"common",baseValue:68,weightKg:1.1,rattle:"glass",accent:"#60A5FA",accent2:"#F8FAFC",name:{ru:"Фарфоровый чайник",en:"Porcelain Teapot",tr:"Porselen Çaydanlık",es:"Tetera de Porcelana",de:"Porzellan-Teekanne",fr:"Théière en porcelaine",pt:"Bule de Porcelana"}},{id:"a_pocketwatch",collection:"antiques",rarity:"rare",baseValue:135,weightKg:.3,rattle:"ticking",accent:"#FBBF24",accent2:"#78350F",name:{ru:"Карманные часы 1912 года",en:"1912 Pocket Watch",tr:"1912 Cep Saati",es:"Reloj de Bolsillo 1912",de:"Taschenuhr von 1912",fr:"Montre à gousset 1912",pt:"Relógio de Bolso 1912"}},{id:"a_spyglass",collection:"antiques",rarity:"rare",baseValue:155,weightKg:.9,rattle:"glass",accent:"#D97706",accent2:"#451A03",name:{ru:"Подзорная труба капитана",en:"Captain’s Brass Spyglass",tr:"Kaptan Dürbünü",es:"Catalejo de Capitán",de:"Kapitäns-Fernrohr",fr:"Longue-vue de capitaine",pt:"Luneta de Capitão"}},{id:"a_gramophone",collection:"antiques",rarity:"rare",baseValue:175,weightKg:2.6,rattle:"metal",accent:"#F59E0B",accent2:"#7C2D12",name:{ru:"Дорожный граммофон",en:"Travel Gramophone",tr:"Seyahat Gramofonu",es:"Gramófono de Viaje",de:"Reise-Grammophon",fr:"Gramophone de voyage",pt:"Gramofone de Viagem"}},{id:"a_musicbox",collection:"antiques",rarity:"epic",baseValue:320,weightKg:1.4,rattle:"ticking",accent:"#EA580C",accent2:"#FDE047",name:{ru:"Заводная шкатулка Вены",en:"Vienna Wind-Up Music Box",tr:"Viyana Müzik Kutusu",es:"Caja Musical de Viena",de:"Wiener Spieluhr",fr:"Boîte à musique de Vienne",pt:"Caixa de Música de Viena"}},{id:"a_vase",collection:"antiques",rarity:"epic",baseValue:375,weightKg:2.4,rattle:"glass",accent:"#2563EB",accent2:"#FDE68A",name:{ru:"Императорская кобальтовая ваза",en:"Cobalt Imperial Vase",tr:"Kobalt İmparator Vazosu",es:"Jarrón Imperial Cobalto",de:"Kaiserliche Kobaltvase",fr:"Vase impérial cobalt",pt:"Vaso Imperial Cobalto"}},{id:"a_astrolabe",collection:"antiques",rarity:"legendary",baseValue:720,weightKg:1.9,rattle:"metal",accent:"#FACC15",accent2:"#B45309",name:{ru:"Звёздная астролябия XVI в.",en:"16th-Century Astrolabe",tr:"16. Yüzyıl Usturlabı",es:"Astrolabio del Siglo XVI",de:"Astrolabium 16. Jh.",fr:"Astrolabe du XVIe siècle",pt:"Astrolábio do Século XVI"}},{id:"a_samurai",collection:"antiques",rarity:"legendary",baseValue:820,weightKg:3.1,rattle:"metal",accent:"#DC2626",accent2:"#FBBF24",name:{ru:"Парадный шлем сёгуна",en:"Ceremonial Shogun Helm",tr:"Tören Şogun Miğferi",es:"Yelmo Ceremonial de Shogun",de:"Zeremonieller Shogun-Helm",fr:"Casque cérémoniel de shogun",pt:"Elmo Cerimonial de Shogun"}},{id:"a_faberge",collection:"antiques",rarity:"mythic",baseValue:1750,weightKg:1.2,rattle:"mystery",accent:"#F59E0B",accent2:"#EC4899",name:{ru:"Ювелирное яйцо с секретом",en:"Jeweled Surprise Egg",tr:"Mücevherli Sürpriz Yumurta",es:"Huevo Joya con Secreto",de:"Juwelen-Überraschungsei",fr:"Œuf joyau à secret",pt:"Ovo Joia com Segredo"}},{id:"l_shades",collection:"luxury",rarity:"common",baseValue:54,weightKg:.2,rattle:"glass",accent:"#1E293B",accent2:"#F59E0B",name:{ru:"Авторские очки «Авиатор»",en:"Designer Aviator Shades",tr:"Tasarım Pilot Gözlüğü",es:"Gafas de Diseño Aviador",de:"Designer-Fliegerbrille",fr:"Solaires Aviator de luxe",pt:"Óculos Aviador de Grife"}},{id:"l_scarf",collection:"luxury",rarity:"common",baseValue:58,weightKg:.3,rattle:"rustle",accent:"#E879F9",accent2:"#FDE047",name:{ru:"Шёлковый платок Милана",en:"Milan Silk Scarf",tr:"Milano İpek Eşarp",es:"Pañuelo de Seda de Milán",de:"Mailänder Seidenschal",fr:"Foulard en soie de Milan",pt:"Lenço de Seda de Milão"}},{id:"l_perfume",collection:"luxury",rarity:"common",baseValue:66,weightKg:.5,rattle:"glass",accent:"#F472B6",accent2:"#FDE68A",name:{ru:"Хрустальный флакон духов",en:"Crystal Perfume Flacon",tr:"Kristal Parfüm Şişesi",es:"Frasco de Perfume de Cristal",de:"Kristall-Parfümflakon",fr:"Flacon de parfum en cristal",pt:"Frasco de Perfume de Cristal"}},{id:"l_sneakers",collection:"luxury",rarity:"rare",baseValue:140,weightKg:1.1,rattle:"rustle",accent:"#F43F5E",accent2:"#F8FAFC",name:{ru:"Коллекционные кроссовки",en:"Limited Drop Sneakers",tr:"Özel Seri Spor Ayakkabı",es:"Zapatillas Edición Limitada",de:"Limitierte Sportschuhe",fr:"Baskets édition limitée",pt:"Tênis Edição Limitada"}},{id:"l_handbag",collection:"luxury",rarity:"rare",baseValue:165,weightKg:.9,rattle:"rustle",accent:"#B91C1C",accent2:"#FBBF24",name:{ru:"Вечерняя кожаная сумочка",en:"Boutique Leather Clutch",tr:"Butik Deri Çanta",es:"Bolso de Mano de Lujo",de:"Edle Lederhandtasche",fr:"Pochette en cuir de luxe",pt:"Bolsa de Couro de Luxo"}},{id:"l_cufflinks",collection:"luxury",rarity:"rare",baseValue:170,weightKg:.2,rattle:"metal",accent:"#38BDF8",accent2:"#E2E8F0",name:{ru:"Сапфировые запонки",en:"Sapphire Cufflinks",tr:"Safir Kol Düğmeleri",es:"Gemelos de Zafiro",de:"Saphir-Manschettenknöpfe",fr:"Boutons de manchette saphir",pt:"Abotoaduras de Safira"}},{id:"l_tourbillon",collection:"luxury",rarity:"epic",baseValue:350,weightKg:.4,rattle:"ticking",accent:"#C084FC",accent2:"#FACC15",name:{ru:"Часы с турбийоном Женевы",en:"Geneva Tourbillon Watch",tr:"Cenevre Tourbillon Saat",es:"Reloj Tourbillon de Ginebra",de:"Genfer Tourbillon-Uhr",fr:"Montre tourbillon de Genève",pt:"Relógio Tourbillon de Genebra"}},{id:"l_fountainpen",collection:"luxury",rarity:"epic",baseValue:330,weightKg:.3,rattle:"metal",accent:"#1E293B",accent2:"#F59E0B",name:{ru:"Золотое перо дипломата",en:"Diplomat Gold Fountain Pen",tr:"Diplomat Altın Dolma Kalem",es:"Pluma de Oro Diplomática",de:"Goldener Diplomaten-Füller",fr:"Stylo-plume en or Diplomate",pt:"Caneta-Tinteiro de Ouro"}},{id:"l_emerald",collection:"luxury",rarity:"legendary",baseValue:760,weightKg:.3,rattle:"glass",accent:"#10B981",accent2:"#FDE047",name:{ru:"Изумрудное колье Монте-Карло",en:"Emerald Gala Necklace",tr:"Zümrüt Gala Kolyesi",es:"Collar Esmeralda de Gala",de:"Smaragd-Galacollier",fr:"Collier émeraude de gala",pt:"Colar de Esmeralda de Gala"}},{id:"l_goldbar",collection:"luxury",rarity:"legendary",baseValue:860,weightKg:3.5,rattle:"metal",accent:"#FACC15",accent2:"#B45309",name:{ru:"Банковский слиток 999,9",en:"Fine 999.9 Gold Ingot",tr:"999,9 Saf Altın Külçe",es:"Lingote de Oro 999,9",de:"Feingoldbarren 999,9",fr:"Lingot d'or fin 999,9",pt:"Barra de Ouro 999,9"}},{id:"l_crown",collection:"luxury",rarity:"mythic",baseValue:1850,weightKg:1.4,rattle:"mystery",accent:"#FACC15",accent2:"#A855F7",name:{ru:"Диадема «Северное сияние»",en:"Aurora Diamond Tiara",tr:"Aurora Elmas Taç",es:"Tiara de Diamantes Aurora",de:"Diamant-Diadem „Aurora“",fr:"Diadème de diamants Aurora",pt:"Tiara de Diamantes Aurora"}},{id:"art_sketch",collection:"art",rarity:"common",baseValue:56,weightKg:.4,rattle:"rustle",accent:"#FDBA74",accent2:"#7C2D12",name:{ru:"Угольный этюд Монмартра",en:"Montmartre Charcoal Sketch",tr:"Montmartre Karakalem Çizim",es:"Boceto de Montmartre",de:"Montmartre-Kohleskizze",fr:"Fusain de Montmartre",pt:"Esboço de Montmartre"}},{id:"art_figurine",collection:"art",rarity:"common",baseValue:64,weightKg:.9,rattle:"glass",accent:"#FDA4AF",accent2:"#881337",name:{ru:"Керамический кот удачи",en:"Glazed Ceramic Lucky Cat",tr:"Seramik Şans Kedisi",es:"Gato Cerámico de la Suerte",de:"Keramik-Glückskatze",fr:"Chat porte-bonheur céramique",pt:"Gato da Sorte de Cerâmica"}},{id:"art_poster",collection:"art",rarity:"common",baseValue:60,weightKg:.3,rattle:"rustle",accent:"#38BDF8",accent2:"#F43F5E",name:{ru:"Старинная афиша фестиваля",en:"Vintage Festival Poster",tr:"Nostaljik Festival Afişi",es:"Cartel Clásico de Festival",de:"Retro-Festivalplakat",fr:"Affiche vintage de festival",pt:"Pôster Vintage de Festival"}},{id:"art_mask",collection:"art",rarity:"rare",baseValue:150,weightKg:.8,rattle:"glass",accent:"#F59E0B",accent2:"#7E22CE",name:{ru:"Венецианская маска карнавала",en:"Venetian Carnival Mask",tr:"Venedik Karnaval Maskesi",es:"Máscara Veneciana",de:"Venezianische Maske",fr:"Masque vénitien",pt:"Máscara Veneziana"}},{id:"art_bronze",collection:"art",rarity:"rare",baseValue:175,weightKg:2.3,rattle:"metal",accent:"#B45309",accent2:"#FDE68A",name:{ru:"Бронзовая статуэтка балерины",en:"Bronze Dancer Figurine",tr:"Bronz Dansçı Heykelciği",es:"Figura de Bronce Bailarina",de:"Bronze-Tänzerin",fr:"Statuette danseuse en bronze",pt:"Bailarina de Bronze"}},{id:"art_murano",collection:"art",rarity:"rare",baseValue:185,weightKg:1.6,rattle:"glass",accent:"#06B6D4",accent2:"#F43F5E",name:{ru:"Скульптура муранского стекла",en:"Murano Glass Sculpture",tr:"Murano Cam Heykel",es:"Escultura de Cristal de Murano",de:"Murano-Glasskulptur",fr:"Sculpture en verre de Murano",pt:"Escultura de Vidro Murano"}},{id:"art_ukiyoe",collection:"art",rarity:"epic",baseValue:365,weightKg:.7,rattle:"rustle",accent:"#1D4ED8",accent2:"#FDE047",name:{ru:"Гравюра «Большая волна»",en:"Woodblock Wave Print",tr:"Ahşap Baskı Dalga Tablosu",es:"Grabado «Gran Ola»",de:"Holzschnitt „Große Welle“",fr:"Estampe « Grande Vague »",pt:'Gravura "Grande Onda"'}},{id:"art_mosaic",collection:"art",rarity:"epic",baseValue:390,weightKg:2.7,rattle:"glass",accent:"#EC4899",accent2:"#10B981",name:{ru:"Витражное панно ар-нуво",en:"Art Nouveau Stained Panel",tr:"Art Nouveau Vitray Panel",es:"Vitral Art Nouveau",de:"Jugendstil-Glasbild",fr:"Vitrail Art nouveau",pt:"Vitral Art Nouveau"}},{id:"art_canvas",collection:"art",rarity:"legendary",baseValue:820,weightKg:1.9,rattle:"rustle",accent:"#F59E0B",accent2:"#2563EB",name:{ru:"Потерянный холст «Звёздный порт»",en:"Lost Oil Canvas “Starry Port”",tr:"Kayıp Tablo “Yıldızlı Liman”",es:"Óleo Perdido «Puerto Estelar»",de:"Ölgemälde „Sternenhafen“",fr:"Toile « Port Étoilé »",pt:'Tela "Porto Estrelado"'}},{id:"art_jade",collection:"art",rarity:"legendary",baseValue:890,weightKg:2.8,rattle:"glass",accent:"#10B981",accent2:"#6EE7B7",name:{ru:"Нефритовый дракон династии",en:"Imperial Jade Dragon",tr:"İmparatorluk Yeşim Ejderhası",es:"Dragón de Jade Imperial",de:"Kaiserlicher Jadedrache",fr:"Dragon de jade impérial",pt:"Dragão de Jade Imperial"}},{id:"art_masterpiece",collection:"art",rarity:"mythic",baseValue:1950,weightKg:2.1,rattle:"mystery",accent:"#F43F5E",accent2:"#FACC15",name:{ru:"Загадочный портрет «Улыбка Луны»",en:"Enigma Portrait “Lunar Smile”",tr:"Gizemli Portre “Ay Gülüşü”",es:"Retrato Misterioso «Sonrisa Lunar»",de:"Rätselporträt „Mondlächeln“",fr:"Portrait « Sourire Lunaire »",pt:'Retrato "Sorriso Lunar"'}},{id:"s_cipher",collection:"secret",rarity:"common",baseValue:65,weightKg:.4,rattle:"mystery",accent:"#10B981",accent2:"#064E3B",name:{ru:"Шифровальный диск агента",en:"Agent Cipher Wheel",tr:"Ajan Şifre Çarkı",es:"Disco Cifrado de Agente",de:"Agenten-Chiffrierscheibe",fr:"Disque chiffré d'agent",pt:"Disco Cifrado de Agente"}},{id:"s_amber",collection:"secret",rarity:"common",baseValue:74,weightKg:.5,rattle:"mystery",accent:"#F59E0B",accent2:"#78350F",name:{ru:"Янтарь с древним жуком",en:"Ancient Fossil Amber",tr:"Fosilli Antik Kehribar",es:"Ámbar Fósil Antiguo",de:"Bernstein mit Urzeitkäfer",fr:"Ambre fossile antique",pt:"Âmbar Fóssil Antigo"}},{id:"s_passport",collection:"secret",rarity:"common",baseValue:70,weightKg:.2,rattle:"rustle",accent:"#0F766E",accent2:"#FDE047",name:{ru:"Паспорт несуществующей страны",en:"Passport of a Phantom State",tr:"Hayalet Ülke Pasaportu",es:"Pasaporte de País Fantasma",de:"Pass eines Phantomstaats",fr:"Passeport d'État fantôme",pt:"Passaporte de País Fantasma"}},{id:"s_meteorite",collection:"secret",rarity:"rare",baseValue:185,weightKg:3.2,rattle:"metal",accent:"#6366F1",accent2:"#38BDF8",name:{ru:"Осколок железного метеорита",en:"Iron Meteorite Fragment",tr:"Demir Meteor Parçası",es:"Fragmento de Meteorito",de:"Eisenmeteorit-Splitter",fr:"Fragment de météorite",pt:"Fragmento de Meteorito"}},{id:"s_spycamera",collection:"secret",rarity:"rare",baseValue:195,weightKg:.3,rattle:"mystery",accent:"#10B981",accent2:"#1E293B",name:{ru:"Микрокамера-зажигалка",en:"Lighter Micro-Camera",tr:"Çakmak Mikro Kamera",es:"Microcámara Encendedor",de:"Feuerzeug-Mikrokamera",fr:"Briquet micro-caméra",pt:"Isqueiro Microcâmera"}},{id:"s_blueprint",collection:"secret",rarity:"rare",baseValue:210,weightKg:.5,rattle:"rustle",accent:"#2563EB",accent2:"#E0F2FE",name:{ru:"Чертежи летающего корабля",en:"Airship Blueprint Tube",tr:"Uçan Gemi Planları",es:"Planos de Nave Voladora",de:"Luftschiff-Baupläne",fr:"Plans de dirigeable",pt:"Plantas de Dirigível"}},{id:"s_cryptex",collection:"secret",rarity:"epic",baseValue:410,weightKg:1.5,rattle:"mystery",accent:"#F59E0B",accent2:"#10B981",name:{ru:"Золотой криптекс тамплиеров",en:"Gilded Templar Cryptex",tr:"Altın Tapınak Kripteksi",es:"Críptex Dorado Templario",de:"Vergoldeter Templer-Kryptex",fr:"Cryptex doré des Templiers",pt:"Cryptex Dourado Templário"}},{id:"s_moonrock",collection:"secret",rarity:"epic",baseValue:450,weightKg:1.8,rattle:"mystery",accent:"#CBD5E1",accent2:"#38BDF8",name:{ru:"Капсула лунного грунта",en:"Sealed Lunar Soil Capsule",tr:"Ay Toprağı Kapsülü",es:"Cápsula de Suelo Lunar",de:"Mondgestein-Kapsel",fr:"Capsule de sol lunaire",pt:"Cápsula de Solo Lunar"}},{id:"s_chronokey",collection:"secret",rarity:"legendary",baseValue:920,weightKg:.8,rattle:"mystery",accent:"#10B981",accent2:"#FACC15",name:{ru:"Ключ от Хранилища времени",en:"Key to the Time Vault",tr:"Zaman Kasası Anahtarı",es:"Llave de la Bóveda Temporal",de:"Schlüssel zum Zeittresor",fr:"Clé du Coffre du Temps",pt:"Chave do Cofre do Tempo"}},{id:"s_starcrystal",collection:"secret",rarity:"legendary",baseValue:990,weightKg:1.6,rattle:"mystery",accent:"#06B6D4",accent2:"#A855F7",name:{ru:"Поющий кристалл Атлантиды",en:"Singing Crystal of Atlantis",tr:"Tınlayan Atlantis Kristali",es:"Cristal Cantor de Atlántida",de:"Singender Atlantis-Kristall",fr:"Cristal chantant d'Atlantide",pt:"Cristal Cantor de Atlântida"}},{id:"s_blackbox",collection:"secret",rarity:"mythic",baseValue:2250,weightKg:2.5,rattle:"mystery",accent:"#10B981",accent2:"#F43F5E",name:{ru:"Куб резонанса «Омега-9»",en:"Omega-9 Resonance Cube",tr:"Omega-9 Rezonans Küpü",es:"Cubo de Resonancia Omega-9",de:"Resonanzwürfel „Omega-9“",fr:"Cube de résonance Oméga-9",pt:"Cubo de Ressonância Ômega-9"}}],De=Object.fromEntries(Me.map(e=>[e.id,e]));function Oo(e){return Me.filter(t=>t.collection===e)}const Xe=[{id:"garage",order:0,unlockCost:0,valueMultiplier:1,costMultiplier:1,parcelWeights:{cardboard:38,fragile:32,suitcase:20,customs:10,safe:0},rarityBonus:0,themeBg:"linear-gradient(170deg, #FFF5DF 0%, #FFDCA0 58%, #EEB562 100%)",themeAccent:"#FF8C1A",name:{ru:"Гараж",en:"Garage",tr:"Garaj",es:"Garaje",de:"Garage",fr:"Garage",pt:"Garagem"},shortName:{ru:"Гараж",en:"Garage",tr:"Garaj",es:"Garaje",de:"Garage",fr:"Garage",pt:"Garagem"},subtitle:{ru:"Твоя первая точка приёма",en:"Your first parcel table",tr:"İlk paket masan",es:"Tu primera mesa de envíos",de:"Dein erster Packtisch",fr:"Ta première table de tri",pt:"Sua primeira bancada"}},{id:"pickup",order:1,unlockCost:800,valueMultiplier:1.45,costMultiplier:1.65,parcelWeights:{cardboard:18,fragile:30,suitcase:28,customs:17,safe:7},rarityBonus:.1,themeBg:"linear-gradient(170deg, #E8F6FF 0%, #C0E4FA 58%, #8DCBF0 100%)",themeAccent:"#0284C7",name:{ru:"Районный ПВЗ",en:"District Pickup",tr:"Mahalle Şubesi",es:"Punto de Barrio",de:"Paketfiliale",fr:"Point Relais",pt:"Ponto de Retirada"},shortName:{ru:"ПВЗ",en:"Pickup",tr:"Şube",es:"Barrio",de:"Filiale",fr:"Relais",pt:"Ponto"},subtitle:{ru:"Поток невостребованных посылок",en:"Steady unclaimed deliveries",tr:"Sahipsiz kargo akışı",es:"Flujo de paquetes sin reclamar",de:"Strom herrenloser Pakete",fr:"Flux de colis non réclamés",pt:"Fluxo de pacotes sem dono"}},{id:"customs",order:2,unlockCost:15e3,valueMultiplier:2.15,costMultiplier:2.8,parcelWeights:{cardboard:12,fragile:22,suitcase:28,customs:26,safe:12},rarityBonus:.18,themeBg:"linear-gradient(170deg, #E5EBF5 0%, #C2D0E6 58%, #98AFD1 100%)",themeAccent:"#5A97E8",name:{ru:"Таможенный склад",en:"Customs Depot",tr:"Gümrük Deposu",es:"Aduana Central",de:"Zolllager",fr:"Entrepôt Douane",pt:"Galpão da Alfândega"},shortName:{ru:"Таможня",en:"Customs",tr:"Gümrük",es:"Aduana",de:"Zoll",fr:"Douane",pt:"Alfândega"},subtitle:{ru:"Конфискат со всех континентов",en:"Seized cargo from worldwide ports",tr:"Dünya limanlarından el konulan kargolar",es:"Carga confiscada internacional",de:"Zollgut aus aller Welt",fr:"Saisies des ports du monde",pt:"Cargas apreendidas do mundo"}},{id:"auction_house",order:3,unlockCost:85e3,valueMultiplier:3.25,costMultiplier:4.6,parcelWeights:{cardboard:4,fragile:12,suitcase:25,customs:33,safe:26},rarityBonus:.3,themeBg:"linear-gradient(170deg, #FCEAF0 0%, #F1C4D5 58%, #DC9AB6 100%)",themeAccent:"#C81E68",name:{ru:"Аукционный дом",en:"Auction House",tr:"Müzayede Evi",es:"Casa de Subastas",de:"Auktionshaus",fr:"Salle des Ventes",pt:"Casa de Leilões"},shortName:{ru:"Аукцион",en:"Auction",tr:"Müzayede",es:"Subasta",de:"Auktion",fr:"Enchères",pt:"Leilão"},subtitle:{ru:"Элитные лоты и богатые клиенты",en:"Elite crates & wealthy buyers",tr:"Seçkin sandıklar ve zengin alıcılar",es:"Lotes de lujo y clientes VIP",de:"Edle Lose & reiche Käufer",fr:"Lots d'élite et clients fortunés",pt:"Lotes de luxo e clientes VIP"}},{id:"secret_vault",order:4,unlockCost:45e4,valueMultiplier:5,costMultiplier:7.8,parcelWeights:{cardboard:0,fragile:8,suitcase:18,customs:34,safe:40},rarityBonus:.45,themeBg:"linear-gradient(170deg, #E2F5EC 0%, #B0E2CC 58%, #77C5A5 100%)",themeAccent:"#059669",name:{ru:"Секретное хранилище",en:"Secret Vault",tr:"Gizli Kasa",es:"Bóveda Secreta",de:"Geheimtresor",fr:"Coffre Secret",pt:"Cofre Secreto"},shortName:{ru:"Хранилище",en:"Vault",tr:"Kasa",es:"Bóveda",de:"Tresor",fr:"Coffre",pt:"Cofre"},subtitle:{ru:"Мифические сейфы и артефакты",en:"Mythic safes & lost relics",tr:"Mitik kasalar ve kadim eserler",es:"Cajas míticas y reliquias",de:"Mythische Tresore & Relikte",fr:"Coffres mythiques et reliques",pt:"Cofres míticos e relíquias"}}];function ue(e){return Xe.find(t=>t.id===e)||Xe[0]}function Gi(e){const t=ue(e);return t.order<=0?null:Xe.find(i=>i.order===t.order-1)||null}const lt=[{id:"first_unbox",icon:"parcel",titleKey:"missionFirstUnbox",rewardCoins:100,getProgress:e=>({current:Math.min(1,e.parcelsOpened),target:1,done:e.parcelsOpened>=1})},{id:"first_xray",icon:"xray",titleKey:"missionFirstXray",rewardCoins:120,getProgress:e=>{const t=e.missionStats?.xrays||0;return{current:Math.min(1,t),target:1,done:t>=1}}},{id:"first_upgrade",icon:"upgrade",titleKey:"missionFirstUpgrade",rewardCoins:150,goTab:"upgrades",getProgress:e=>{const t=Object.values(e.upgrades).reduce((i,r)=>i+r,0);return{current:Math.min(1,t),target:1,done:t>=1}}},{id:"first_auction",icon:"gavel",titleKey:"missionFirstAuction",rewardCoins:200,getProgress:e=>{const t=e.missionStats?.auctions||0;return{current:Math.min(1,t),target:1,done:t>=1}}},{id:"first_museum",icon:"museum",titleKey:"missionFirstMuseum",rewardCoins:250,goTab:"museum",getProgress:e=>({current:Math.min(5,e.collectionIds.length),target:5,done:e.collectionIds.length>=5})},{id:"unlock_pickup",icon:"map",titleKey:"missionUnlockPickup",rewardCoins:300,rewardGolden:!0,goTab:"locations",isMoneyProgress:!0,getProgress:e=>{const t=e.unlockedLocations.includes("pickup");return{current:t?800:Math.min(800,e.money),target:800,done:t}}},{id:"crack_heavy",icon:"sparkle",titleKey:"missionCrackHeavy",rewardCoins:500,getProgress:e=>{const t=e.missionStats?.heavyBoxes||0;return{current:Math.min(1,t),target:1,done:t>=1}}},{id:"museum_five",icon:"trophy",titleKey:"missionMuseumFive",rewardCoins:600,rewardGolden:!0,goTab:"museum",getProgress:e=>({current:Math.min(10,e.collectionIds.length),target:10,done:e.collectionIds.length>=10})}];function Ye(e){const t=e.missionStep||0;return t<0||t>=lt.length?null:lt[t]}const ve={cardboard:{id:"cardboard",basePrice:70,minItems:1,maxItems:2,rarityBoost:0,dudChance:.22,colorMain:"#F4AE6B",colorDark:"#D9803B",tapeColor:"#FFE66D",badgeColor:"#F5A63B",name:{ru:"Картонная коробка",en:"Cardboard Box",tr:"Karton Kutu",es:"Caja de Cartón",de:"Kartonpaket",fr:"Carton",pt:"Caixa de Papelão"}},fragile:{id:"fragile",basePrice:135,minItems:2,maxItems:2,rarityBoost:.16,dudChance:.17,colorMain:"#F59E6C",colorDark:"#CC6237",tapeColor:"#FF4D6D",badgeColor:"#D65860",name:{ru:"Хрупкий экспресс",en:"Fragile Express",tr:"Kırılabilir Ekspres",es:"Expreso Frágil",de:"Zerbrechlich-Express",fr:"Colis Fragile",pt:"Expresso Frágil"}},suitcase:{id:"suitcase",basePrice:265,minItems:2,maxItems:3,rarityBoost:.34,dudChance:.14,guaranteedRarity:"rare",colorMain:"#C85A32",colorDark:"#8F3618",tapeColor:"#FACC15",badgeColor:"#D4602A",name:{ru:"Старинный чемодан",en:"Vintage Suitcase",tr:"Nostaljik Bavul",es:"Maleta Clásica",de:"Retro-Koffer",fr:"Valise Vintage",pt:"Mala Vintage"}},customs:{id:"customs",basePrice:490,minItems:3,maxItems:3,rarityBoost:.56,dudChance:.11,guaranteedRarity:"rare",colorMain:"#60A5FA",colorDark:"#2563EB",tapeColor:"#FACC15",badgeColor:"#24A0F2",name:{ru:"Таможенный ящик",en:"Customs Crate",tr:"Gümrük Sandığı",es:"Cajón de Aduana",de:"Zollkiste",fr:"Caisse Douane",pt:"Caixa Aduaneira"}},safe:{id:"safe",basePrice:760,minItems:3,maxItems:3,rarityBoost:1.08,dudChance:.07,guaranteedRarity:"epic",colorMain:"#64748B",colorDark:"#334155",tapeColor:"#38BDF8",badgeColor:"#6287AA",name:{ru:"Бронированный сейф",en:"Armored Safe",tr:"Zırhlı Kasa",es:"Caja Fuerte",de:"Panzertresor",fr:"Coffre Blindé",pt:"Cofre Blindado"}},golden:{id:"golden",basePrice:0,minItems:2,maxItems:3,rarityBoost:.9,dudChance:0,guaranteedRarity:"legendary",colorMain:"#FDE047",colorDark:"#F59E0B",tapeColor:"#FFFBEB",badgeColor:"#FFE44D",name:{ru:"Золотой ящик",en:"Golden Box",tr:"Altın Kutu",es:"Caja Dorada",de:"Gold-Paket",fr:"Boîte Dorée",pt:"Caixa Dourada"}}},pt=[{originCode:"TYO-88",hintCollection:"retro",text:{ru:"Хрупкое • Токио",en:"Fragile • Tokyo",tr:"Kırılabilir • Tokyo",es:"Frágil • Tokio",de:"Zerbrechlich • Tokio",fr:"Fragile • Tokyo",pt:"Frágil • Tóquio"}},{originCode:"CUS-98",hintCollection:"retro",text:{ru:"Таможня 1998",en:"Customs 1998",tr:"Gümrük 1998",es:"Aduana 1998",de:"Zoll 1998",fr:"Douane 1998",pt:"Alfândega 1998"}},{originCode:"MIL-04",hintCollection:"luxury",text:{ru:"Люкс • Милан",en:"Boutique • Milan",tr:"Butik • Milano",es:"Lujo • Milán",de:"Luxus • Mailand",fr:"Luxe • Milan",pt:"Luxo • Milão"}},{originCode:"LON-74",hintCollection:"antiques",text:{ru:"Архив • Лондон",en:"Archive • London",tr:"Arşiv • Londra",es:"Archivo • Londres",de:"Archiv • London",fr:"Archive • Londres",pt:"Arquivo • Londres"}},{originCode:"GVA-21",hintCollection:"luxury",text:{ru:"Срочно • Женева",en:"Priority • Geneva",tr:"Acil • Cenevre",es:"Urgente • Ginebra",de:"Eilig • Genf",fr:"Priorité • Genève",pt:"Urgente • Genebra"}},{originCode:"PAR-69",hintCollection:"art",text:{ru:"Галерея • Париж",en:"Gallery • Paris",tr:"Galeri • Paris",es:"Galería • París",de:"Galerie • Paris",fr:"Galerie • Paris",pt:"Galeria • Paris"}},{originCode:"SEL-19",hintCollection:"gadgets",text:{ru:"Электроника • Сеул",en:"Tech • Seoul",tr:"Teknoloji • Seul",es:"Tecnología • Seúl",de:"Technik • Seoul",fr:"Tech • Séoul",pt:"Tech • Seul"}},{originCode:"X-007",hintCollection:"secret",text:{ru:"СЕКРЕТНО • Сектор 9",en:"CLASSIFIED • Sector 9",tr:"GİZLİ • Sektör 9",es:"SECRETO • Sector 9",de:"GEHEIM • Sektor 9",fr:"SECRET • Secteur 9",pt:"SECRETO • Setor 9"}}],wt=["dented","dusty","wax_sealed","no_address","inspected"],vt=[{id:"luck",maxLevel:15,baseCost:95,costGrowth:1.56,icon:"clover",name:{ru:"Удача поставок",en:"Supply Luck",tr:"Teslimat Şansı",es:"Suerte de Envíos",de:"Lieferglück",fr:"Chance aux colis",pt:"Sorte nas Entregas"},desc:{ru:"Выше шанс эпических, легендарных и мифических находок",en:"Higher chance of Epic, Legendary & Mythic drops",tr:"Epik, Efsanevi ve Mitik eşya şansını artırır",es:"Mayor probabilidad de hallazgos épicos, legendarios y míticos",de:"Höhere Chance auf epische, legendäre & mythische Funde",fr:"Plus de chances de trouver Épique, Légendaire et Mythique",pt:"Maior chance de itens Épicos, Lendários e Míticos"},milestones:[{level:5,label:{ru:"Заначка в коробке",en:"Hidden cash stash",tr:"Gizli nakit zula",es:"Dinero oculto",de:"Geheimes Bargeld",fr:"Cash caché",pt:"Dinheiro oculto"}},{level:10,label:{ru:"Шанс апгрейда редкости",en:"Lucky rarity bump",tr:"Şanslı nadirlik artışı",es:"Salto de rareza",de:"Seltenheits-Sprung",fr:"Saut de rareté",pt:"Salto de raridade"}}]},{id:"xray",maxLevel:10,baseCost:100,costGrowth:1.56,icon:"xray",name:{ru:"Сканер рентгена",en:"X-Ray Scanner",tr:"Röntgen Tarayıcı",es:"Escáner de Rayos X",de:"Röntgen-Scanner",fr:"Scanner rayons X",pt:"Scanner Raio-X"},desc:{ru:"+1 заряд, быстрее зарядка и умные метки на экране рентгена",en:"+1 charge, faster recharge & smart X-Ray scanner readouts",tr:"+1 şarj, hızlı dolum ve akıllı röntgen etiketleri",es:"+1 carga, recarga rápida y lecturas inteligentes de rayos X",de:"+1 Ladung, schnelles Laden & smarte Scanner-Infos",fr:"+1 charge, recharge rapide et infos futées au scanner X",pt:"+1 carga, recarga rápida e dados extras no Raio-X"},milestones:[{level:3,label:{ru:"Метка «НОВЫЙ» в музей",en:"NEW museum tag",tr:"Müze YENİ etiketi",es:"Etiqueta NUEVO museo",de:"NEU-Museumsmarke",fr:"Tag NOUVEAU",pt:"Tag NOVO museu"}},{level:6,label:{ru:"Видно чистку",en:"Shows dirty items",tr:"Kirli eşya görünür",es:"Muestra limpieza",de:"Zeigt Politur",fr:"Voir saleté",pt:"Mostra sujeira"}},{level:10,label:{ru:"Оценка окупа",en:"Profit verdict",tr:"Kâr tahmini",es:"Cálculo de ganancia",de:"Gewinn-Check",fr:"Voir profit",pt:"Ver lucro"}}]},{id:"charisma",maxLevel:15,baseCost:100,costGrowth:1.56,icon:"mask",name:{ru:"Харизма торговца",en:"Merchant Charisma",tr:"Tüccar Karizması",es:"Carisma Comercial",de:"Händler-Charisma",fr:"Charisme marchand",pt:"Carisma Comercial"},desc:{ru:"Выше шанс «Легенды» (+35%) и щедрее стартовые цены",en:"Higher “Legend” (+35%) chance & better offers",tr:"“Efsane” (+%35) şansı ve daha yüksek teklifler",es:"Más éxito en «Leyenda» (+35%) y mejores ofertas",de:"Höhere „Legende“-Chance (+35%) & bessere Gebote",fr:"Plus de succès en « Légende » (+35%) et meilleures offres",pt:'Mais sucesso em "Lenda" (+35%) e ofertas melhores'},milestones:[{level:5,label:{ru:"1-й промах без штрафа",en:"1st fail keeps patience",tr:"İlk hata sabır almaz",es:"1.er fallo sin penalización",de:"1. Fehlversuch frei",fr:"1er échec gratuit",pt:"1º erro grátis"}},{level:10,label:{ru:"+1 терпение и чаевые",en:"+1 patience & tips",tr:"+1 sabır ve bahşiş",es:"+1 paciencia y propina",de:"+1 Geduld & Trinkgeld",fr:"+1 patience & pourboire",pt:"+1 paciência e gorjeta"}}]},{id:"speed",maxLevel:10,baseCost:85,costGrowth:1.52,icon:"bolt",name:{ru:"Скорость конвейера",en:"Conveyor Speed",tr:"Bant Hızı",es:"Velocidad de Cinta",de:"Bandtempo",fr:"Vitesse du tapis",pt:"Velocidade da Esteira"},desc:{ru:"Посылки едут быстрее + скидка на покупку коробок",en:"Faster parcel arrival & box purchase discount",tr:"Daha hızlı kargo gelişi ve kutu indirimi",es:"Envíos más rápidos y descuento en cajas",de:"Schnellere Pakete & Rabatt beim Einkauf",fr:"Colis plus rapides et remise sur l'achat des boîtes",pt:"Pacotes mais rápidos e desconto ao comprar caixas"},milestones:[{level:5,label:{ru:"Умная подсветка весов",en:"Smart weight LCD",tr:"Akıllı terazi rengi",es:"Báscula inteligente",de:"Smarte Waagen-LED",fr:"Balance futée",pt:"Balança smart"}},{level:10,label:{ru:"4 пропуска: Элитный ящик",en:"4 skips: Elite box",tr:"4 geçiş: Seçkin kutu",es:"4 saltos: Caja élite",de:"4× Weiter: Top-Paket",fr:"4 passés: Colis élite",pt:"4 pulos: Caixa elite"}}]},{id:"restore",maxLevel:10,baseCost:110,costGrowth:1.72,icon:"sponge",name:{ru:"Мастерская чистки",en:"Restoration Workshop",tr:"Restorasyon Atölyesi",es:"Taller de Limpieza",de:"Restaurier-Werkstatt",fr:"Atelier de nettoyage",pt:"Oficina de Limpeza"},desc:{ru:"Мощнее инструмент, до +125% к цене, чаще клеймо и авточистка",en:"Better tools, up to +125% value, more stamps & auto-clean",tr:"Güçlü araçlar, +%125’e kadar değer, daha sık damga ve oto temizlik",es:"Mejor herramienta, hasta +125% de valor, más sellos y autolimpieza",de:"Besseres Werkzeug, bis +125% Wert, mehr Stempel & Auto-Putz",fr:"Meilleurs outils, jusqu'à +125% de valeur, sceaux et auto-nettoyage",pt:"Ferramentas melhores, até +125% de valor, selos e autolimpeza"},milestones:[{level:3,label:{ru:"Микрофибра",en:"Microfiber",tr:"Mikrofiber",es:"Microfibra",de:"Mikrofaser",fr:"Microfibre",pt:"Microfibra"}},{level:5,label:{ru:"Авточистка (до Ур.10 все)",en:"Auto-clean (All Lv.10)",tr:"Oto temizlik (Sv.10 tümü)",es:"Autolimpieza (Nv.10 todo)",de:"Auto-Putz (St.10 alle)",fr:"Auto-clean (Nv.10 tout)",pt:"Autolimpeza (Nv.10 tudo)"}},{level:7,label:{ru:"Полировщик",en:"Polisher",tr:"Parlatıcı",es:"Pulidora",de:"Polierer",fr:"Polisseuse",pt:"Polidora"}}]},{id:"procurement",maxLevel:10,baseCost:120,costGrowth:1.62,icon:"shield",name:{ru:"Отдел закупок",en:"Quality Control",tr:"Kalite Kontrol",es:"Control de Calidad",de:"Einkaufskontrolle",fr:"Contrôle qualité",pt:"Controle de Qualidade"},desc:{ru:"Меньше посылок-пустышек и шанс «двойного дна» (+1 предмет)",en:"Fewer dud parcels & chance of an extra bonus item inside",tr:"Daha az boş kargo ve kutuda +1 ekstra eşya şansı",es:"Menos cajas vacías y opción de +1 objeto extra",de:"Weniger Nieten & Chance auf +1 Bonus-Fund im Paket",fr:"Moins de colis vides et chance de +1 objet bonus",pt:"Menos caixas ruins e chance de +1 item bônus"},milestones:[{level:5,label:{ru:"Скупка оптом 80%",en:"80% wholesale floor",tr:"%80 toptan satış",es:"Reventa al 80%",de:"80% Restankauf",fr:"Revente à 80%",pt:"Revenda a 80%"}},{level:10,label:{ru:"0% пустышек",en:"Zero dud boxes",tr:"%0 boş kargo",es:"0% cajas malas",de:"Keine Nieten mehr",fr:"0% colis vides",pt:"0% caixas ruins"}}]},{id:"auction",maxLevel:10,baseCost:130,costGrowth:1.64,icon:"gavel",name:{ru:"Аукционный брокер",en:"Auction Broker",tr:"Müzayede Simsarı",es:"Agente de Subastas",de:"Auktionsmakler",fr:"Courtier d'enchères",pt:"Corretor de Leilões"},desc:{ru:"Выше стартовая ставка и азартнее торги на аукционе",en:"Higher opening bids & fiercer bidding wars in Auctions",tr:"Müzayedede daha yüksek açılış ve hızlı teklifler",es:"Pujas iniciales más altas y Subastas más intensas",de:"Höhere Startgebote & hitzigere Auktionen",fr:"Mises de départ plus hautes et enchères plus intenses",pt:"Lances iniciais maiores e disputas intensas no Leilão"},milestones:[{level:4,label:{ru:"4-й участник торгов",en:"4th bidder",tr:"4. katılımcı",es:"4.º postor",de:"4. Bieter",fr:"4e enchérisseur",pt:"4º comprador"}},{level:7,label:{ru:"Редкие бесплатно",en:"Free for Rare+",tr:"Nadir+ ücretsiz",es:"Gratis desde Raro+",de:"Gratis ab Selten+",fr:"Gratuit dès Rare+",pt:"Grátis em Raro+"}}]},{id:"collector",maxLevel:10,baseCost:125,costGrowth:1.62,icon:"compass",name:{ru:"Каталог коллекционера",en:"Collector’s Catalog",tr:"Koleksiyon Kataloğu",es:"Catálogo de Museo",de:"Sammlerkatalog",fr:"Catalogue du musée",pt:"Catálogo do Museu"},desc:{ru:"Чаще выпадают новые экспонаты для музея и быстрее Золотой ящик",en:"Higher chance of missing Museum items & faster Golden Box",tr:"Eksik müze eşyası şansını artırır ve Altın Kutu süresini kısaltır",es:"Más piezas nuevas para el museo y Caja Dorada más frecuente",de:"Öfter fehlende Museumsstücke & schnelleres Gold-Paket",fr:"Plus de pièces inédites pour le musée et Boîte dorée plus vite",pt:"Mais itens novos para o museu e Caixa Dourada mais rápida"},milestones:[{level:5,label:{ru:"Чаще профильные гости",en:"More fan buyers",tr:"Daha sık koleksiyoncu",es:"Más fans de categoría",de:"Öfter Lieblingskäufer",fr:"Plus de passionnés",pt:"Mais clientes fãs"}},{level:10,label:{ru:"Золотой ящик ×1,6 чаще",en:"Golden Box 1.6× faster",tr:"Altın Kutu 1,6× hızlı",es:"Caja Dorada 1,6× rápida",de:"Gold-Paket 1,6× öfter",fr:"Boîte dorée ×1,6",pt:"Caixa Dourada ×1,6"}}]},{id:"managers",maxLevel:15,baseCost:120,costGrowth:1.56,icon:"manager",name:{ru:"Управляющие склада",en:"Warehouse Managers",tr:"Depo Yöneticileri",es:"Gerentes de Almacén",de:"Lagerleiter",fr:"Gérants d'entrepôt",pt:"Gerentes do Depósito"},desc:{ru:"Пассивный доход оффлайн + смены прямо во время игры",en:"Passive offline income + live shift payouts while playing",tr:"Çevrimdışı pasif gelir + oyundayken düzenli vardiya kazancı",es:"Ingresos pasivos offline + pagos en vivo mientras juegas",de:"Passives Offline-Einkommen + Live-Schichtbonus im Spiel",fr:"Revenus passifs hors ligne + primes en direct en jeu",pt:"Renda passiva offline + bônus de turno enquanto joga"},milestones:[{level:1,label:{ru:"Живой доход каждые 45с",en:"Live payout every 45s",tr:"45 sn’de canlı kazanç",es:"Pago en vivo cada 45s",de:"Live-Bonus alle 45s",fr:"Prime toutes les 45s",pt:"Bônus ao vivo (45s)"}},{level:10,label:{ru:"Оффлайн до 24 часов",en:"24h offline cap",tr:"24 saat çevrimdışı",es:"Hasta 24h offline",de:"24h Offline-Limit",fr:"Max 24h hors ligne",pt:"Até 24h offline"}}]}];function ei(e,t){const i=vt.find(r=>r.id===e);return Math.round(i.baseCost*Math.pow(i.costGrowth,t))}const He=[{day:1,coins:120,xrayCharges:1},{day:2,coins:220,xrayCharges:2},{day:3,coins:380,xrayCharges:2},{day:4,coins:620,xrayCharges:3},{day:5,coins:1e3,xrayCharges:3},{day:6,coins:1600,xrayCharges:4},{day:7,coins:2600,xrayCharges:5,freeGolden:!0}],Ii=60,Oi=3e4,Vi=5e3,Wi=10,$t="1.2.55";function Qe(e){return e<=0?"0":e===1?"1":e===2?"2":e<=5?"3_5":e<=10?"6_10":e<=25?"11_25":"26_plus"}function Se(e){return Math.round(e*10)/10}function Je(e,t){const i=e.length;if(i===0)return 0;if(i===1)return e[0];const r=(i-1)*t,o=Math.floor(r),a=Math.min(i-1,Math.ceil(r));if(o===a)return e[o];const c=r-o;return e[o]+(e[a]-e[o])*c}function Ni(e){v.trackEvent("performance_sample",e)}class qi{constructor(){b(this,"started",!1);b(this,"rafId",null);b(this,"windowStartTs",0);b(this,"lastFrameTs",null);b(this,"activeMs",0);b(this,"frameTimes",[]);b(this,"framesOver50",0);b(this,"framesOver100",0);b(this,"framesOver250",0);b(this,"framesOver500",0);b(this,"framesOver1000",0);b(this,"jsErrorCount",0);b(this,"unhandledRejectionCount",0);b(this,"reportedClientErrors",0);b(this,"longTaskSupported",!1);b(this,"longTaskCount",0);b(this,"longTaskTotalMs",0);b(this,"longTaskMaxMs",0);b(this,"longTaskObserver",null);b(this,"onFrame",t=>{if(!this.started)return;if(this.windowStartTs===0&&(this.windowStartTs=t),!(!document.hidden&&v.isActiveGameplay))this.lastFrameTs=null;else if(this.lastFrameTs===null)this.lastFrameTs=t;else{const r=t-this.lastFrameTs;this.lastFrameTs=t,Number.isFinite(r)&&r>0&&(this.activeMs+=r,this.frameTimes.push(r),r>50&&(this.framesOver50+=1),r>100&&(this.framesOver100+=1),r>250&&(this.framesOver250+=1),r>500&&(this.framesOver500+=1),r>1e3&&(this.framesOver1000+=1))}t-this.windowStartTs>=Oi&&this.flushWindow(t),this.rafId=requestAnimationFrame(this.onFrame)})}start(){if(this.started||typeof window>"u"||typeof performance>"u")return;this.started=!0,this.resetWindow(0);const t=()=>{this.lastFrameTs=null};document.addEventListener("visibilitychange",t),window.addEventListener("pagehide",t),window.addEventListener("blur",t),v.onLifecycle({onPause:t,onResume:t}),window.addEventListener("error",i=>{this.jsErrorCount+=1,this.emitClientError("js_error",i.message||String(i.error||"error"),i.filename,i.lineno)}),window.addEventListener("unhandledrejection",i=>{this.unhandledRejectionCount+=1;const r=i.reason,o=r instanceof Error?r.message:typeof r=="string"?r:String(r||"rejection");this.emitClientError("rejection",o)}),this.initLongTaskObserver(),this.rafId=requestAnimationFrame(this.onFrame)}emitClientError(t,i,r,o){if(this.reportedClientErrors>=5)return;this.reportedClientErrors+=1;const a=i.replace(/https?:\/\/[^\s)]+/g,d=>{try{return new URL(d).pathname.split("/").pop()||"url"}catch{return"url"}}).replace(/\s+/g," ").trim().slice(0,64)||t;let c="";r&&(c=`${r.split("?")[0].split("#")[0].split("/").pop()||""}${o?`:${o}`:""}`.slice(0,48));const l={kind:t,msg:a,build_version:$t};c&&(l.src=c),v.trackEvent("client_error",l)}initLongTaskObserver(){if(typeof PerformanceObserver>"u")return;const t=PerformanceObserver.supportedEntryTypes;if(!(!Array.isArray(t)||!t.includes("longtask")))try{const i=new PerformanceObserver(r=>{if(!(document.hidden||!v.isActiveGameplay))for(const o of r.getEntries()){const a=o.duration;!Number.isFinite(a)||a<=0||(this.longTaskCount+=1,this.longTaskTotalMs+=a,a>this.longTaskMaxMs&&(this.longTaskMaxMs=a))}});i.observe({type:"longtask",buffered:!1}),this.longTaskObserver=i,this.longTaskSupported=!0}catch{this.longTaskObserver=null,this.longTaskSupported=!1}}resetWindow(t){this.windowStartTs=t,this.activeMs=0,this.frameTimes.length=0,this.framesOver50=0,this.framesOver100=0,this.framesOver250=0,this.framesOver500=0,this.framesOver1000=0,this.jsErrorCount=0,this.unhandledRejectionCount=0,this.longTaskCount=0,this.longTaskTotalMs=0,this.longTaskMaxMs=0}flushWindow(t){const i=Math.max(0,Math.round(t-this.windowStartTs)),r=this.frameTimes.length;if(r>=Wi&&this.activeMs>=Vi){const o=this.frameTimes.slice().sort((h,s)=>h-s),a=Je(o,.5),c=Je(o,.9),l=Je(o,.95),d=Je(o,.99),n=o[o.length-1]??0,u=Math.min(240,Se(r*1e3/Math.max(1,this.activeMs))),f=Math.min(240,Se(1e3/Math.max(1,c))),$={target_fps:Ii,window_ms:i,active_ms:Math.round(this.activeMs),frame_count:r,fps_avg:u,fps_p10:f,frame_time_p50_ms:Se(a),frame_time_p95_ms:Se(l),frame_time_p99_ms:Se(d),frame_time_max_ms:Se(n),frames_over_50ms:this.framesOver50,frames_over_100ms:this.framesOver100,frames_over_250ms:this.framesOver250,frames_over_500ms:this.framesOver500,frames_over_1000ms:this.framesOver1000,build_version:$t,js_error_count:this.jsErrorCount,unhandled_rejection_count:this.unhandledRejectionCount};this.longTaskSupported&&($.long_task_count=this.longTaskCount,$.long_task_total_ms=Se(this.longTaskTotalMs),$.long_task_max_ms=Se(this.longTaskMaxMs));const p=performance.memory?.usedJSHeapSize;typeof p=="number"&&Number.isFinite(p)&&p>0&&($.memory_used_mb=Se(p/(1024*1024)),$.memory_measurement_supported=!0,$.memory_measurement_type="js_heap_used"),Ni($)}this.resetWindow(t)}stop(){this.started=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.longTaskObserver?.disconnect(),this.longTaskObserver=null}}class Ki{constructor(){b(this,"readyAt",0);b(this,"sentTutorialSteps",new Set);b(this,"stepStartedAt",new Map);b(this,"lastTrackedPhaseKey","");b(this,"perfMonitor",new qi)}markReady(){this.readyAt===0&&(this.readyAt=typeof performance<"u"?performance.now():Date.now()),this.perfMonitor.start()}trackTutorialStep(t,i){if(this.sentTutorialSteps.has(t))return;this.sentTutorialSteps.add(t);const r=typeof performance<"u"?performance.now():Date.now(),o=this.readyAt>0?Math.min(3600,Math.max(0,Math.round((r-this.readyAt)/1e3))):0;v.trackEvent("tutorial_step",{step_id:t,step_index:i,elapsed_sec:o,build_version:$t})}trackProgressionStart(t,i,r,o){const a=`${o}:${t}`;if(a===this.lastTrackedPhaseKey)return;this.lastTrackedPhaseKey=a;const c=typeof performance<"u"?performance.now():Date.now();this.stepStartedAt.set(t,c),t==="conveyor"&&this.stepStartedAt.set("parcel_cycle",c),v.trackEvent("progression_started",{step_id:t,step_index:i,parcel_tier:r.parcelTier,location_id:r.locationId,parcel_bucket:Qe(r.parcelsOpened),tutorial_done:r.tutorialDone})}trackProgressionComplete(t,i,r,o){const a=typeof performance<"u"?performance.now():Date.now(),c=t==="conveyor_buy"?"conveyor":t,l=this.stepStartedAt.get(c),d=l!==void 0?Math.min(3600,Math.max(0,Math.round((a-l)/1e3))):0;this.stepStartedAt.delete(c);const n={step_id:t,step_index:i,parcel_tier:r.parcelTier,location_id:r.locationId,parcel_bucket:Qe(r.parcelsOpened),duration_sec:d};o&&(n.outcome=o),v.trackEvent("progression_completed",n)}trackMilestone(t,i,r,o){v.trackEvent("milestone_reached",{milestone_id:t,target_id:i,location_id:r,parcel_bucket:Qe(o)})}trackTabOpened(t,i){v.trackEvent("ui_tab_opened",{tab_id:t,parcel_bucket:Qe(i)})}}const U=new Ki;function zi(e){return!1}function Re(e){return!1}const Ui=3,Zi=45,ti=35,xi=1.25,ji=18e4,Xi=18e5,Yi=45e3,Qi=Hi.map(e=>({setBonusPct:e.setBonusPct,itemIds:Me.filter(t=>t.collection===e.id).map(t=>t.id)}));function Ee(e){return Ui+e.upgrades.xray}function Ft(e){return Math.max(15,Zi-e.upgrades.xray*3)*1e3}function Ji(e){return e.upgrades.xray>=3}function er(e){return e.upgrades.xray>=6}function tr(e){return e.upgrades.xray>=10}function ir(e,t=Date.now()){return(e.boosters?.happyHourUntil||0)>t}function rr(e,t=Date.now()){const i=(e.boosters?.happyHourUntil||0)-t;return i>0?Math.ceil(i/1e3):0}function ii(e){const t=new Set(e);let i=t.size*1,r=0;for(const o of Qi)o.itemIds.length>0&&o.itemIds.every(a=>t.has(a))&&(r++,i+=o.setBonusPct);return{multiplier:1+i/100,totalPct:Math.round(i*10)/10,completedSets:r}}function ri(e,t){const i=De[e.templateId],r=ue(t.currentLocation),o=ii(t.collectionIds);let a=1;i&&e.rarity!==i.rarity&&(a=gt[e.rarity].multiplier/gt[i.rarity].multiplier);const c=e.restored?1+e.restoreBonusPct/100:1,l=e.authenticStamp?e.rarityUpgraded?1.12:1.25:1,d=ir(t)?xi:1,n=v.hasPurchase("vip_pass")?1.25:1;return Math.round(e.baseValue*a*r.valueMultiplier*c*l*o.multiplier*d*n)}function Vo(e,t,i){const r=De[e.templateId],o=ri(e,i),a=!!(r&&t.favoriteCollections.includes(r.collection)),c=1+i.upgrades.charisma*.018,l=a?1.16:1,d=.96+Math.random()*.08;return{offer:Math.max(10,Math.round(o*t.startOfferMult*l*c*d)),isFavorite:a}}function Wo(e){let t=0;return e.upgrades.charisma>=10&&(t+=1),v.hasPurchase("master_pass")&&(t+=1),t}function No(e){return e.upgrades.charisma>=5}function qo(e){return e.upgrades.charisma>=10?1.1:1}function Ko(e){return(e.upgrades.procurement||0)>=5?.8:.65}function zo(e,t,i){const r=i.upgrades.charisma*.02,o=.8-e.greedFactor*.35-t*.28+r;return Math.max(.12,Math.min(.92,o))}function Uo(e,t){const i=t.upgrades.charisma*.028,r=.38-e.greedFactor*.2+i;return Math.max(.22,Math.min(.85,r))}function oi(e){return Math.max(.7,1-e.upgrades.speed*.025)}function ai(e){const t=ue(e),i=Object.entries(t.parcelWeights).filter(([,r])=>r>0);return i.length===0?"cardboard":i.reduce((r,o)=>ve[o[0]].basePrice<ve[r[0]].basePrice?o:r)[0]}function bt(e){const t=ue(e.currentLocation),i=ai(e.currentLocation),r=oi(e);return Math.max(ti,Math.round(ve[i].basePrice*t.costMultiplier*r*.95))}function or(e){return e.upgrades.speed>=5}function ar(e){return e.upgrades.speed>=10}function sr(e,t){const i=e.upgrades.procurement||0;if(i>=10)return 0;const r=t?ve[t].dudChance:.18;return r<=0?0:Math.max(.015,r*(1-i*.09))}function lr(e){return Math.min(.35,(e.upgrades.procurement||0)*.035)}function nr(e){return Math.min(.45,(e.upgrades.collector||0)*.045)}function ct(e){const t=e.upgrades.collector||0,i=v.hasPurchase("vip_pass")?.5:1;return Math.round(24e4/(1+t*.06)*i)}function dr(e){return(e.missionStats?.auctions||0)>0?!1:e.parcelsOpened>=2||Ye(e)?.id==="first_auction"}function Zo(e,t){if(dr(t))return!0;const r=(t.upgrades.auction||0)>=7||v.hasPurchase("vip_pass")?1:2;return he.indexOf(e)>=r}function xo(e){const t=e.upgrades.auction||0;return{startMult:.9+t*.015,bidderCount:t>=4?4:3,minJump:1.055+t*.002,maxJump:1.11+t*.0025,tickIntervalMs:Math.max(600,690-t*9)}}function jo(e){return 45+(e.upgrades.restore||0)*8}function Xo(e){const t=v.hasPurchase("master_pass")?.2:0,i=t>0?.85:.5;return Math.min(i,.22+e.upgrades.luck*.01+(e.upgrades.restore||0)*.016+t)}function Yo(e){return 33+(e.upgrades.restore||0)*2.2}function Qo(e){const t=e.upgrades.restore||0;return t>=7?3:t>=3?2:1}function Jo(e,t){if(v.hasPurchase("master_pass"))return!0;const i=t.upgrades.restore||0;return i<5?!1:i>=10?!0:i>=9?e.rarity!=="legendary"&&e.rarity!=="mythic":i>=7?e.rarity==="common"||e.rarity==="rare":e.rarity==="common"}function si(e){return e.unlockedLocations.reduce((t,i)=>Math.max(t,ue(i).valueMultiplier),ue(e.currentLocation).valueMultiplier)}function cr(e,t){const i=He[(e%He.length+He.length)%He.length],r=si(t),o=Math.round(i.coins*r/10)*10;return{day:i.day,coins:Math.max(i.coins,o),xrayCharges:i.xrayCharges,freeGolden:!!i.freeGolden}}function li(e){if(e.upgrades.managers<=0)return 0;const t=si(e),i=v.hasPurchase("vip_pass")?2:1;return .85*Math.pow(1.36,e.upgrades.managers-1)*t*i}function Lt(e,t){if(e.upgrades.managers<=0||!Number.isFinite(e.lastSeenAt)||!Number.isFinite(t))return 0;const i=Math.floor((t-e.lastSeenAt)/1e3);if(i<45)return 0;const r=e.upgrades.managers>=10?24:12,o=Math.min(i,r*3600),a=li(e);return Math.max(15,Math.round(o/60*a))}function hr(e){if(e.upgrades.managers<1)return 0;const t=li(e);return Math.max(15,Math.round(t*2.25))}const ur=["student","collector","grandma","blogger","businessman","agent","dj","jeweler","curator","professor","gamer","mechanic","captain","baroness"],ht="lpe_save_v1",fr=5e3,Rt=4e3,kr=new Set(Xe.map(e=>e.id)),yr=new Set(["unbox","restore","trade"]),mr=new Set(he),gr=new Set(wt),pr=new Set(ur),wr=new Set(["glass","metal","ticking","rustle","mystery"]);function z(e,t,i=0,r=999){return typeof e!="number"||!Number.isFinite(e)?t:Math.max(i,Math.min(r,Math.floor(e)))}function et(e,t,i){if(typeof e!="number"||!Number.isFinite(e)||e<=0)return t;const r=Math.round(e);return i!==void 0?Math.min(i,r):r}function ni(){return{auctionTickets:0,happyHourUntil:0}}function $r(e){const t=ni();if(!e||typeof e!="object")return t;const i=e;return{auctionTickets:0,happyHourUntil:typeof i.happyHourUntil=="number"&&Number.isFinite(i.happyHourUntil)?Math.max(0,Math.round(i.happyHourUntil)):0}}function xe(){return{auctions:0,xrays:0,heavyBoxes:0}}function br(e){const t=xe();if(!e||typeof e!="object")return t;const i=e;return{auctions:z(i.auctions,0,0,1e6),xrays:z(i.xrays,0,0,1e6),heavyBoxes:z(i.heavyBoxes,0,0,1e6)}}function Sr(e,t){if(!e||typeof e!="object")return null;const i=e;if(typeof i.itemUid!="string"||!t.has(i.itemUid)||typeof i.customerId!="string"||!pr.has(i.customerId))return null;const r=z(i.maxPatience,3,1,12);return{itemUid:i.itemUid,customerId:i.customerId,offer:z(i.offer,10,10,1e9),isFavorite:!!i.isFavorite,patience:z(i.patience,r,0,r),maxPatience:r,raiseAttempts:z(i.raiseAttempts,0,0,50),legendUsed:!!i.legendUsed,legendSucceeded:!!i.legendSucceeded,firstMissShieldReady:!!i.firstMissShieldReady,customerLeft:!!i.customerLeft,callbackUsed:!!i.callbackUsed}}function Cr(e){if(!e||typeof e!="object")return null;const t=e;if(typeof t.phase!="string"||!yr.has(t.phase))return null;const i=t.parcel;if(!i||typeof i!="object"||typeof i.tier!="string"||!(i.tier in ve)||!Array.isArray(i.items)||i.items.length===0)return null;const r=[];for(let n=0;n<i.items.length;n++){const u=i.items[n];if(!u||typeof u!="object"||typeof u.templateId!="string")continue;const f=De[u.templateId];if(!f)continue;const $=typeof u.rarity=="string"&&mr.has(u.rarity)?u.rarity:f.rarity;r.push({uid:typeof u.uid=="string"&&u.uid?u.uid:`itm_restored_${n}`,templateId:f.id,rarity:$,baseValue:z(u.baseValue,f.baseValue,1,1e7),isDirty:!!u.isDirty,isMystery:!!u.isMystery,guaranteedStamp:!!u.guaranteedStamp,restored:!!u.restored,restoreBonusPct:z(u.restoreBonusPct,0,0,300),authenticStamp:!!u.authenticStamp,rarityUpgraded:!!u.rarityUpgraded,soldPrice:typeof u.soldPrice=="number"&&Number.isFinite(u.soldPrice)?Math.max(0,Math.round(u.soldPrice)):void 0})}if(r.length===0)return null;const o=pt[0],a=i.stickerText&&typeof i.stickerText=="object"&&typeof i.stickerText.ru=="string"&&typeof i.stickerText.en=="string",c={uid:typeof i.uid=="string"&&i.uid?i.uid:"pcl_restored",tier:i.tier,price:z(i.price,0,0,1e8),weightKg:typeof i.weightKg=="number"&&Number.isFinite(i.weightKg)&&i.weightKg>0?Math.min(99,Math.round(i.weightKg*10)/10):1.2,stickerText:a?i.stickerText:o.text,originCode:typeof i.originCode=="string"&&i.originCode?i.originCode:o.originCode,conditionId:typeof i.conditionId=="string"&&gr.has(i.conditionId)?i.conditionId:"dented",rattle:typeof i.rattle=="string"&&wr.has(i.rattle)?i.rattle:"rustle",isGoldenFree:!!i.isGoldenFree||i.tier==="golden",hiddenStashCoins:z(i.hiddenStashCoins,0,0,1e7),unboxed:!!i.unboxed,items:r,xrayRevealed:!!i.xrayRevealed},l=new Set(r.map(n=>n.uid)),d=Sr(t.tradeState,l);return{phase:t.phase,parcel:c,tradeState:d}}function Et(){const e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function st(){const e=Date.now();return{version:3,money:220,totalEarned:220,parcelsOpened:0,currentLocation:"garage",unlockedLocations:["garage"],upgrades:{luck:0,xray:0,charisma:0,speed:0,managers:0,restore:0,procurement:0,auction:0,collector:0},boosters:ni(),collectionIds:[],xrayCharges:3,lastXrayRegenAt:e,lastSeenAt:e,dailyStreak:0,lastDailyClaimDate:"",tutorialStep:0,muted:!1,goldenEventNextAt:e+15e4,pendingGoldenCrates:0,pendingOfflineCoins:0,shortcutAdded:!1,lastReviewPromptAt:0,missionStep:0,missionStats:xe(),activeSession:null}}function Ve(e){const t=st();if(!e||typeof e!="object")return t;const i=e,r=Date.now(),o=Array.isArray(i.unlockedLocations)?i.unlockedLocations.filter($=>typeof $=="string"&&kr.has($)):[],a=new Set(["garage",...o]),c=[...a],l=typeof i.currentLocation=="string"&&a.has(i.currentLocation)?i.currentLocation:"garage",d=i.upgrades&&typeof i.upgrades=="object"?i.upgrades:{},n=Array.isArray(i.collectionIds)?[...new Set(i.collectionIds.filter($=>typeof $=="string"&&!!De[$]))]:[],u=i.boosters&&typeof i.boosters=="object"?z(i.boosters.auctionTickets,0,0,15):0,f=z(i.xrayCharges,t.xrayCharges,0,99);return{version:3,money:typeof i.money=="number"&&Number.isFinite(i.money)?Math.max(0,Math.round(i.money)):t.money,totalEarned:typeof i.totalEarned=="number"&&Number.isFinite(i.totalEarned)?Math.max(0,Math.round(i.totalEarned)):t.totalEarned,parcelsOpened:typeof i.parcelsOpened=="number"&&Number.isFinite(i.parcelsOpened)?Math.max(0,Math.floor(i.parcelsOpened)):t.parcelsOpened,currentLocation:l,unlockedLocations:c,upgrades:{luck:z(d.luck,0,0,15),xray:z(d.xray,0,0,10),charisma:z(d.charisma,0,0,15),speed:z(d.speed,0,0,10),managers:z(d.managers,0,0,15),restore:z(d.restore,0,0,10),procurement:z(d.procurement,0,0,10),auction:z(d.auction,0,0,10),collector:z(d.collector,0,0,10)},boosters:$r(i.boosters),collectionIds:n,xrayCharges:Math.min(99,f+u*2),lastXrayRegenAt:et(i.lastXrayRegenAt,r,r),lastSeenAt:et(i.lastSeenAt,r,r),dailyStreak:z(i.dailyStreak,0,0,He.length-1),lastDailyClaimDate:typeof i.lastDailyClaimDate=="string"?i.lastDailyClaimDate:"",tutorialStep:z(i.tutorialStep,0,0,3),muted:!!i.muted,goldenEventNextAt:et(i.goldenEventNextAt,t.goldenEventNextAt,r+864e5),pendingGoldenCrates:z(i.pendingGoldenCrates,0,0,20),pendingOfflineCoins:z(i.pendingOfflineCoins,0,0,1e9),shortcutAdded:!!i.shortcutAdded,lastReviewPromptAt:et(i.lastReviewPromptAt,0,r),missionStep:z(i.missionStep,0,0,lt.length),missionStats:br(i.missionStats),activeSession:Cr(i.activeSession)}}function ut(e,t){const i=u=>Object.values(u.upgrades).reduce((f,$)=>f+$,0),r=u=>[u.totalEarned,u.collectionIds.length,u.unlockedLocations.length,i(u),u.parcelsOpened,u.lastSeenAt],o=r(e),a=r(t);let c=!0;for(let u=0;u<o.length;u++)if(o[u]!==a[u]){c=o[u]>a[u];break}const l=c?e:t,d=c?t:e,n={...l.upgrades};for(const u of Object.keys(n))n[u]=Math.max(l.upgrades[u],d.upgrades[u]);return{...l,totalEarned:Math.max(l.totalEarned,d.totalEarned),parcelsOpened:Math.max(l.parcelsOpened,d.parcelsOpened),tutorialStep:Math.max(l.tutorialStep,d.tutorialStep),unlockedLocations:[...new Set([...l.unlockedLocations,...d.unlockedLocations])],collectionIds:[...new Set([...l.collectionIds,...d.collectionIds])],upgrades:n,shortcutAdded:!!(l.shortcutAdded||d.shortcutAdded),lastReviewPromptAt:Math.max(l.lastReviewPromptAt||0,d.lastReviewPromptAt||0),missionStep:Math.max(l.missionStep||0,d.missionStep||0),missionStats:{auctions:Math.max(l.missionStats?.auctions||0,d.missionStats?.auctions||0),xrays:Math.max(l.missionStats?.xrays||0,d.missionStats?.xrays||0),heavyBoxes:Math.max(l.missionStats?.heavyBoxes||0,d.missionStats?.heavyBoxes||0)}}}class Tr{constructor(){b(this,"data",st());b(this,"goldenEventReady",!1);b(this,"loaded",!1);b(this,"listeners",new Set);b(this,"saveTimer",null);b(this,"cloudFlushTimer",null);b(this,"cloudDirty",!1);b(this,"hasPendingProgress",!1);b(this,"lastCloudSaveAt",0);b(this,"lastSubmittedScore",0);b(this,"lastScoreSubmitAt",0);b(this,"lastOnlinePayoutAt",Date.now());b(this,"lastHappyHourActive",!1)}get pendingOfflineCoins(){return this.data.pendingOfflineCoins}getLocalSaveKey(){return`${ht}_${v.getStorageScope()}`}readScopedLocalSave(){try{const t=localStorage.getItem(this.getLocalSaveKey());if(t)return JSON.parse(t)}catch{return null}return null}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){this.listeners.forEach(t=>t())}maybeSubmitScore(t=!1){if(!this.loaded)return;const i=Math.max(0,Math.floor(this.data.totalEarned));if(i<=this.lastSubmittedScore)return;const r=Date.now();!t&&r-this.lastScoreSubmitAt<fr||(this.lastSubmittedScore=i,this.lastScoreSubmitAt=r,v.submitWealthScore(i))}async load(){const t=this.readScopedLocalSave(),i=await v.loadCloudData();i&&t?this.data=ut(Ve(i),Ve(t)):i?this.data=Ve(i):t?this.data=Ve(t):this.data=st();const r=Date.now(),o=Lt(this.data,r);o>0&&(this.data.pendingOfflineCoins=Math.min(1e9,this.data.pendingOfflineCoins+o)),this.data.lastSeenAt=r,this.lastOnlinePayoutAt=r,this.lastHappyHourActive=this.data.boosters.happyHourUntil>r;const a=this.regenXrayCharges(r),c=!!(i&&t);this.loaded=!0,O.setUserMuted(!!this.data.muted),(o>0||a||c)&&this.saveSoon(),this.emit()}async syncAfterAuth(){if(!this.loaded)return;const[t,i]=await Promise.all([v.loadCloudData(),Promise.resolve(this.readScopedLocalSave())]);let r=this.data;t&&(r=ut(Ve(t),r)),i&&(r=ut(Ve(i),r));const o=Date.now();this.data={...r,lastSeenAt:o},this.regenXrayCharges(o),this.saveNow(!0),this.emit()}claimOfflineCoins(t=1){const i=this.data.pendingOfflineCoins;if(i<=0)return 0;const r=Math.max(0,Math.round(i*t));return this.data.pendingOfflineCoins=0,this.data.money+=r,this.data.totalEarned+=r,this.saveNow(!0),this.maybeSubmitScore(!0),this.emit(),r}checkBackgroundReturnOffline(){if(!this.loaded)return 0;const t=Date.now();let i=this.regenXrayCharges(t);const r=Lt(this.data,t);return r>0&&(this.data.pendingOfflineCoins=Math.min(1e9,this.data.pendingOfflineCoins+r),this.data.lastSeenAt=t,this.lastOnlinePayoutAt=t,i=!0),i&&(this.saveNow(!1),this.emit()),this.data.pendingOfflineCoins}tick(){if(typeof document<"u"&&document.hidden||v.isPaused)return;const t=Date.now();let i=!1;this.regenXrayCharges(t)&&(i=!0),!this.goldenEventReady&&t>=this.data.goldenEventNextAt&&this.data.parcelsOpened>=4&&(this.goldenEventReady=!0,i=!0);const r=this.data.boosters.happyHourUntil>t;r!==this.lastHappyHourActive&&(this.lastHappyHourActive=r,r||(this.data.boosters.happyHourUntil=0,this.saveSoon()),i=!0),this.data.lastSeenAt=t,i&&this.emit()}collectOnlineManagerTick(){const t=hr(this.data);if(t<=0)return this.lastOnlinePayoutAt=Date.now(),0;const i=Date.now();return i-this.lastOnlinePayoutAt<Yi?0:(this.lastOnlinePayoutAt=i,this.addMoney(t),t)}regenXrayCharges(t){if(v.hasPurchase("unlimited_xray")){const a=Ee(this.data);return this.data.xrayCharges<a?(this.data.xrayCharges=a,!0):!1}const i=Ee(this.data);if(this.data.xrayCharges>=i)return this.data.lastXrayRegenAt=t,!1;const r=Ft(this.data),o=t-this.data.lastXrayRegenAt;if(o>=r){const a=Math.floor(o/r);return this.data.xrayCharges=Math.min(i,this.data.xrayCharges+a),this.data.lastXrayRegenAt=t-o%r,this.saveSoon(),!0}return!1}getXrayNextRegenSec(){if(v.hasPurchase("unlimited_xray"))return 0;const t=Ee(this.data);if(this.data.xrayCharges>=t)return 0;const i=Ft(this.data),r=Math.max(0,i-(Date.now()-this.data.lastXrayRegenAt));return Math.ceil(r/1e3)}addMoney(t){const i=Math.max(0,Math.round(t));i!==0&&(this.data.money+=i,this.data.totalEarned+=i,this.saveSoon(),this.maybeSubmitScore(),this.emit())}spendMoney(t){const i=Math.max(0,Math.round(t));return this.data.money<i?!1:(this.data.money-=i,this.saveSoon(),this.emit(),!0)}useXrayCharge(){const t=()=>{this.data.missionStats||(this.data.missionStats=xe()),this.data.missionStats.xrays+=1};if(v.hasPurchase("unlimited_xray"))return t(),this.saveSoon(),this.emit(),!0;if(this.data.xrayCharges<=0)return!1;const i=Ee(this.data),r=this.data.xrayCharges;return this.data.xrayCharges-=1,r>=i&&this.data.xrayCharges<i&&(this.data.lastXrayRegenAt=Date.now()),t(),this.saveSoon(),this.emit(),!0}recordAuctionCompleted(){this.data.missionStats||(this.data.missionStats=xe()),this.data.missionStats.auctions+=1,this.saveSoon(),this.emit()}recordHeavyBoxOpened(){this.data.missionStats||(this.data.missionStats=xe()),this.data.missionStats.heavyBoxes+=1,this.saveSoon(),this.emit()}claimCurrentMission(){const t=Ye(this.data);if(!t||!t.getProgress(this.data).done)return null;this.data.missionStep=Math.min(lt.length,(this.data.missionStep||0)+1);const i=Math.max(0,Math.round(t.rewardCoins));i>0&&(this.data.money+=i,this.data.totalEarned+=i);const r=!!t.rewardGolden;return r&&(this.data.pendingGoldenCrates=Math.min(20,(this.data.pendingGoldenCrates||0)+1)),O.playRarityFanfare(r?"legendary":"rare"),U.trackMilestone("mission_claimed",t.id,this.data.currentLocation,this.data.parcelsOpened),this.saveNow(!0),this.maybeSubmitScore(),this.emit(),{id:t.id,coins:i,freeGolden:r}}refillXray(t=3){const i=Math.max(0,Math.round(t));if(i===0)return;const r=Ee(this.data);this.data.xrayCharges+=i,this.data.xrayCharges>=r&&(this.data.lastXrayRegenAt=Date.now()),this.saveSoon(),this.emit()}addToMuseum(t){return this.discoverItemsForMuseum([t]).length>0}discoverItemsForMuseum(t){const i=[];for(const r of t){const o=De[r];!o||this.data.collectionIds.includes(r)||(this.data.collectionIds.push(r),i.push(o),U.trackMilestone("museum_donated",o.rarity,this.data.currentLocation,this.data.parcelsOpened))}return i.length>0&&(this.saveNow(!0),this.emit()),i}buyUpgrade(t){const i=vt.find(a=>a.id===t);if(!i)return!1;const r=this.data.upgrades[t];if(r>=i.maxLevel)return!1;const o=Math.max(0,Math.round(ei(t,r)));if(this.data.money<o)return!1;if(this.data.money-=o,this.data.upgrades[t]=r+1,t==="xray"&&(this.data.xrayCharges+=1),t==="managers"&&r+1===1&&(this.lastOnlinePayoutAt=Date.now()-25e3),t==="collector"&&!this.goldenEventReady){const a=ct(this.data),c=Date.now();this.data.goldenEventNextAt-c>a&&(this.data.goldenEventNextAt=c+a)}return O.playUpgrade(),U.trackMilestone("upgrade_bought",t,this.data.currentLocation,this.data.parcelsOpened),this.saveNow(!0),this.emit(),!0}onIapPurchased(){this.syncStoreEntitlements(!0)}syncStoreEntitlements(t=!1){if(!this.loaded)return;let i=!1;const r=Date.now();if(this.regenXrayCharges(r)&&(i=!0),v.hasPurchase("vip_pass")&&!this.goldenEventReady){const o=ct(this.data);this.data.goldenEventNextAt-r>o&&(this.data.goldenEventNextAt=r+o,i=!0)}t?this.saveNow(!0):i&&this.saveSoon(),this.emit()}activateHappyHour(t=ji){const i=Date.now(),r=Math.max(i,this.data.boosters.happyHourUntil||0);this.data.boosters.happyHourUntil=Math.min(i+Xi,r+t),this.lastHappyHourActive=!0,this.saveNow(!1),this.emit()}queueGoldenCrate(t=1){const i=Math.max(0,Math.round(t));i!==0&&(this.data.pendingGoldenCrates=Math.min(20,(this.data.pendingGoldenCrates||0)+i),this.saveNow(!1),this.emit())}consumeQueuedGoldenCrate(){return(this.data.pendingGoldenCrates||0)<=0?!1:(this.data.pendingGoldenCrates-=1,this.saveNow(!1),this.emit(),!0)}canUnlockLocation(t){if(this.data.unlockedLocations.includes(t))return!0;zi(ue(t).order);const i=Gi(t);return i?this.data.unlockedLocations.includes(i.id):!0}unlockOrSelectLocation(t){if(this.data.unlockedLocations.includes(t))return this.data.currentLocation=t,O.playClick(),this.saveSoon(),this.emit(),!0;if(!this.canUnlockLocation(t))return!1;const i=ue(t),r=Math.max(0,Math.round(i.unlockCost));return this.data.money<r?!1:(this.data.money-=r,this.data.unlockedLocations.push(t),this.data.currentLocation=t,O.playRarityFanfare("legendary"),U.trackMilestone("location_unlocked",t,t,this.data.parcelsOpened),this.saveNow(!0),this.emit(),!0)}canClaimDaily(){return this.data.lastDailyClaimDate!==Et()}claimDaily(t=1){if(!this.canClaimDaily())return null;const i=this.data.dailyStreak%He.length,r=cr(i,this.data),o=Math.max(0,Math.round(r.coins*t)),a=Math.max(0,Math.round(r.xrayCharges*t));return this.data.dailyStreak=(this.data.dailyStreak+1)%He.length,this.data.lastDailyClaimDate=Et(),this.data.money+=o,this.data.totalEarned+=o,this.data.xrayCharges+=a,this.data.xrayCharges>=Ee(this.data)&&(this.data.lastXrayRegenAt=Date.now()),r.freeGolden&&(this.data.pendingGoldenCrates=Math.min(20,(this.data.pendingGoldenCrates||0)+1)),O.playRarityFanfare(r.freeGolden||t===2?"legendary":"rare"),U.trackMilestone("daily_claimed",t===2?"daily_2x":"daily_1x",this.data.currentLocation,this.data.parcelsOpened),this.saveNow(!0),this.maybeSubmitScore(),this.emit(),{coins:o,xrayCharges:a,freeGolden:!!r.freeGolden}}consumeGoldenEvent(){this.goldenEventReady=!1,this.data.goldenEventNextAt=Date.now()+ct(this.data),this.data.pendingGoldenCrates=Math.min(20,(this.data.pendingGoldenCrates||0)+1),this.saveNow(!0),this.emit()}advanceTutorial(t){this.data.tutorialStep<t&&(this.data.tutorialStep=t,this.saveSoon(),this.emit())}toggleMute(){const t=O.toggleMute();this.data.muted=t,this.saveSoon(),this.emit()}setActiveSession(t,i=!0){this.data.activeSession=t,i?this.saveNow(!1):this.saveSoon()}updateTradeState(t){!this.data.activeSession||this.data.activeSession.phase!=="trade"||(this.data.activeSession.tradeState=t,this.saveNow(!1))}writeLocalStorage(){const t=Date.now();this.data.lastSeenAt=t;try{localStorage.setItem(this.getLocalSaveKey(),JSON.stringify(this.data))}catch{}}saveNow(t=!1,i=!1){if(!this.loaded)return;const r=this.data.upgrades.managers>0&&this.data.parcelsOpened>0;if(i&&!this.hasPendingProgress&&!this.cloudDirty&&!r)return;this.saveTimer!==null&&(window.clearTimeout(this.saveTimer),this.saveTimer=null),this.writeLocalStorage(),this.hasPendingProgress=!0,this.cloudDirty=!0;const o=this.data.lastSeenAt,a=o-this.lastCloudSaveAt;if(t||a>=Rt)this.cloudFlushTimer!==null&&(window.clearTimeout(this.cloudFlushTimer),this.cloudFlushTimer=null),this.cloudDirty=!1,this.hasPendingProgress=!1,this.lastCloudSaveAt=o,v.saveCloudData(this.data,t);else if(this.cloudFlushTimer===null){const c=Math.max(250,Rt-a);this.cloudFlushTimer=window.setTimeout(()=>{this.cloudFlushTimer=null,this.cloudDirty&&this.loaded&&this.saveNow(!0)},c)}this.maybeSubmitScore(t)}saveSoon(){this.loaded&&(this.hasPendingProgress=!0,this.writeLocalStorage(),this.saveTimer===null&&(this.saveTimer=window.setTimeout(()=>{this.saveTimer=null,this.saveNow(!1)},600)))}markShortcutAdded(){this.data.shortcutAdded||(this.data.shortcutAdded=!0,this.saveNow(!0),this.emit())}markReviewPrompted(){this.data.lastReviewPromptAt=Date.now(),this.saveSoon()}async resetProgressForDev(){this.saveTimer!==null&&(window.clearTimeout(this.saveTimer),this.saveTimer=null),this.cloudFlushTimer!==null&&(window.clearTimeout(this.cloudFlushTimer),this.cloudFlushTimer=null),this.loaded=!1,this.cloudDirty=!1,this.hasPendingProgress=!1,this.data=st();try{const t=[this.getLocalSaveKey()];for(let i=0;i<localStorage.length;i++){const r=localStorage.key(i);r&&(r===ht||r.startsWith(`${ht}_`)||r.startsWith("lpe_daily_")||r.startsWith("lpe_duel_")||r.startsWith("lpe_tg_share_")||r.startsWith("lpe_tg_home_")||r.startsWith("lpe_tg_invite_"))&&t.push(r)}t.forEach(i=>localStorage.removeItem(i))}catch{}await v.clearCloudData()}}const g=new Tr,St={ru:{gameTitle:"Забытые посылки",tabWarehouse:"Склад",tabMuseum:"Музей",tabUpgrades:"Прокачка",tabLocations:"Карта",buyParcel:"Купить",openParcelFree:"Открыть",skipParcel:"Пропустить",xrayScan:"Рентген",xrayRefillAd:"Реклама +3",xrayRefillDesc:"Добавляет +3 заряда рентгена за просмотр рекламы",adBadge:"Реклама",shakeHint:"Коснись посылки, чтобы встряхнуть",shakeHintDesktop:"Нажми на посылку, чтобы встряхнуть",firstBoxHint:"Коснись и открой бесплатно!",firstBoxHintDesktop:"Нажми и открой бесплатно!",goldenBoxHint:"Коснись Золотого ящика!",goldenBoxHintDesktop:"Нажми на Золотой ящик!",weightUnit:"кг",secUnit:"сек",numThousandShort:"тыс.",numMillionShort:"млн",customsBayPlate:"ДОК-04",tapeLabelFragile:"ХРУПКОЕ",tapeLabelSale:"УЦЕНКА",tapeLabelOk:"ОК",stepUnbox:"Вскрытие",stepRestore:"Чистка",stepTrade:"Прилавок",goldenShort:"Золотой ящик",goldenShortAd:"Золотой • Реклама",marketFair:"По рынку",rattleGlass:"Звон стекла!",rattleMetal:"Глухой металл!",rattleTicking:"Тик-так внутри!",rattleRustle:"Мягкий шорох…",rattleMystery:"Странный гул…",tutCut:"Проведи мышкой или кликай по скотчу!",tutCutTouch:"Проведи пальцем по скотчу!",swipeToCut:"Проведи или кликай по скотчу",swipeToCutTouch:"Проведи по скотчу",unboxSuitcase:"Кликни или потяни пряжки",unboxSuitcaseTouch:"Потяни или коснись пряжек",unboxCustoms:"Кликни или потяни защёлки",unboxCustomsTouch:"Потяни или коснись защёлок",unboxSafe:"Крути или кликай замок",unboxSafeTouch:"Крути или коснись замка",unboxedTitle:"Внутри нашлось:",scrubTitle:"На чистку",scrubHint:"Сотри пыль и ржавчину!",scrubDone:"Сияет как новый!",rarityUpgraded:"Редкость повышена!",skipScrub:"Оставить так",continueBtn:"На прилавок",restoreHintSpray:"Пшикни очистителем на корки!",restoreHintPolish:"Дочисти до 100% ради макс. цены!",restoreMysteryItem:"Тайная находка",restoreToolSpray:"Очиститель",restoreToolSponge:"Губка",restoreToolMicrofiber:"Микрофибра",restoreToolPolisher:"Полировщик",restoreGradeClean:"Чисто",restoreGradePerfect:"Идеал",restoreTakeClean:"Забрать",restoreAutoClean:"Авточистка",restoreAutoCleanAd:"Идеал · Видео",authenticTag:"Оригинал",sellNow:"Продать за",raisePrice:"+20% к цене",tellLegend:"Легенда +35%",vipAuction:"VIP-аукцион",vipAuctionAd:"Аукцион • Реклама",toMuseum:"В музей",inMuseum:"Уже в музее",museumAutoAddedOne:"Новый предмет в музее!",museumAutoAddedMany:"Новых в музее: {n}!",patience:"Терпение",favoriteBonus:"Любит это!",callBackAd:"Вернуть",nextItem:"Дальше",sellCheap:"Сдать оптом",auctionTitle:"АУКЦИОН",auctionEndsIn:"До удара молотка",auctionLeading:"Лидирует",auctionSold:"ПРОДАНО!",museumTitle:"Музей коллекций",museumAll:"Все залы",museumSetReward:"Полный зал: {pct} к ценам",museumMasterpiece:"Шедевр зала",museumCollectedTag:"В музее",museumLockedTag:"Не найдено",museumItemBonus:"+1% к цене всех продаж навсегда",museumHintCommon:"Выпадает из любых посылок с самого начала.",museumHintMid:"Чаще в чемоданах, таможенных ящиках и с прокачкой удачи.",museumHintHigh:"Ищи в сейфах, Золотых ящиках и старших районах.",upgradesTitle:"Улучшения склада",levelShort:"Ур.",maxLevel:"МАКС",locationsTitle:"Карта районов",locActive:"Вы здесь",locSelect:"Перейти",locLockedPrev:"Сначала открой:",dailyTitle:"Ежедневные награды",dailySubtitle:"На 7-й день ждёт Золотой ящик!",dailyTodayTag:"Сегодня",dailyNextIn:"Следующая через",dailyVipShort:"Золотой ящик",dayLabel:"День",claimBtn:"Забрать",claimedToday:"Награда получена!",offlineTitle:"Доход управляющих",offlineDesc:"Пока тебя не было, склад заработал:",collectNormal:"Забрать",collectDoubleAd:"Забрать ×2",auctionDoubleAd:"Забрать ×2",leaderboardTitle:"Таблица лидеров",leaderboardEmpty:"Пока пусто. Стань первым!",leaderboardSignInHint:"Войди в аккаунт, чтобы сохранять прогресс и попасть в таблицу лидеров",signInBtn:"Войти",shopTitle:"Магазин",iapNoAdsTitle:"Без рекламы",iapNoAdsDesc:"Навсегда убирает рекламу между посылками",iapXrayTitle:"Безлимитный рентген",iapXrayDesc:"Бесконечный рентген навсегда",iapMasterPassTitle:"Пропуск мастера",iapMasterPassDesc:"Авточистка вещей, чаще апгрейд редкости и +1 ход торга",iapVipPassTitle:"VIP-пропуск",iapVipPassDesc:"+25% к продажам, ×2 доход и Золотой ящик чаще",iapPackBoostTitle:"Буст-пак",iapPackBoostDesc:"+8 рентгенов и +25% к продажам (10 мин)",iapPackBoostBadge:"Хит",iapPackGoldenTitle:"Золотой пак",iapPackGoldenDesc:"Золотой ящик (Эпик+), +10 рентгенов, +25% (15 мин)",iapPackGoldenBadge:"Эпик+",iapTycoonBundleTitle:"Пак магната",iapTycoonBundleDesc:"Все 4 пропуска навсегда в одном наборе",iapBundleBadge:"Выгода",purchased:"Куплено",goldenBanner:"ЗОЛОТОЙ ЯЩИК! Бесплатно!",notEnoughCoins:"Недостаточно монет!",freeGoldenBadge:"БЕСПЛАТНО",itemCounter:"Предмет",estValue:"Цена",closeBtn:"Закрыть",newCollectionItem:"НОВЫЙ В МУЗЕЙ!",dealClosed:"Сделка закрыта!",legendSuccess:"Легенда сработала! +35%",legendFail:"Не поверил в легенду…",soundOn:"Звук вкл.",soundOff:"Звук выкл.",netWorth:"Капитал",playerYou:"ТЫ",playerGuest:"Игрок",xrayNewShort:"НОВЫЙ",xrayVerdictProfit:"Выгодно",xrayVerdictFair:"В ноль",xrayVerdictRisk:"Риск",hiddenStashFound:"Заначка в коробке:",charismaShieldSaved:"Харизма спасла терпение!",charismaShieldHint:"1-й промах не тратит терпение",managerShiftToast:"Смена управляющих:",expressPityToast:"Элитный ящик на ленте!",shopSecFreeTask:"Бесплатное задание",shopSecQuickPacks:"Быстрые наборы",shopSecBonuses:"Бесплатные бонусы",shopSecPremium:"Премиум",shopTaskGo:"Открыть",shopTaskClaim:"Забрать",shopTaskDone:"Готово",shopTaskToast:"Награда за задание",shopTaskRewardGolden:"Золотой ящик (Эпик+)",starterOfferTitle:"Стартовый буст",starterOfferSub:"Отличный старт! Ускорь поиск редких находок:",starterOfferBadge:"Старт",starterOfferOrFree:"Или забери бесплатно:",starterOfferLater:"Позже",shopTicketTitle:"Билет на аукцион",shopTicketDesc:"Бесплатный аукцион для любой вещи и +10% к старту",shopHappyHourTitle:"Счастливый час",shopHappyHourDesc:"+25% к выручке всех продаж на 3 минуты",shopHappyHourDuration:"+3 мин",tgShareBtn:"Поделиться",tgShareInviteTitle:"Друзьям",tgShareInviteDescBonus:"Пригласи в чат: обоим по +2 рентгена",tgShareInviteDesc:"Друг получит +2 рентгена по ссылке",tgInviteWelcomeToast:"Подарок от друга!",tgStoryBtn:"В сторис",tgStoryTitle:"Сторис",tgStoryDescBonus:"Выложи карточку игры: +2 рентгена",tgStoryDesc:"Поделись игрой в Telegram Stories",tgStoryWidgetName:"Играть",tgHomeTitle:"На экран",tgHomeDescBonus:"Иконка на телефон: +3 рентгена",tgHomeDesc:"Быстрый запуск с экрана телефона",tgHomeBtn:"Добавить",tgRemindBtn:"Напомнить завтра (+1 рентген)",tgRemindEnabledToast:"Напоминания включены! +1 рентген",tgHomeAddedToast:"Ярлык добавлен: +3 рентгена!",dailyBoxTitle:"Посылка дня",dailyBoxDesc:"Одна коробка на всех",dailyBoxOpenBtn:"Открыть",dailyBoxDoneTitle:"Посылка дня открыта",dailyBoxResultSub:"Поделись результатом с друзьями без спойлеров",dailyBoxCopyBtn:"Скопировать",dailyBoxCopiedToast:"Результат скопирован!",dailyBoxBusyToast:"Сначала закончи текущую посылку",dailyBoxStreakBadge:"Серия",dailyBoxStreakReward:"Бонус за серию",dayShortSuffix:" дн.",dailyBoxTomorrowHint:"Завтра",duelCardTitle:"Дуэль",duelCardDesc:"Одна коробка с другом. Скинь в чат!",duelCardBtn:"Вызвать",duelCardEmpty:"На сегодня всё (3/3)",duelInviteTitle:"Вызов от друга",duelInviteSub:"Открой ту же самую коробку и выторгуй больше!",duelInviteTarget:"Цель друга",duelInviteAccept:"Принять и открыть",duelResultNewTitle:"Дуэль готова",duelResultWinTitle:"Победа в дуэли!",duelResultTieTitle:"Ничья!",duelResultLossTitle:"Почти обогнал!",duelResultYou:"Ты",duelResultFriend:"Друг",duelResultNewSub:"Отправь ссылку другу в чат - у него выпадут те же 3 предмета",duelResultWinBonus:"Бонус за победу",duelShareBtn:"Бросить вызов",duelRematchBtn:"Новая коробка",duelDoneToast:"Ты уже проходил эту дуэль",webDemoDoneTitle:"Демо завершено (5/5)",webDemoDoneDesc:"Ты открыл 5 демо-посылок в гараже. Полная версия бесплатна в Telegram: все 5 локаций, золотые ящики, сейфы, аукционы и +2 рентгена на старт.",webDemoOpenTgBtn:"Играть в Telegram (+2 рентгена)",webDemoLookAroundBtn:"Осмотреться",webDemoShopTitle:"Полная версия в Telegram",webDemoShopDesc:"Все 5 локаций и золотые ящики бесплатно (+2 рентгена на старт)",adUnavailable:"Реклама сейчас недоступна",shortcutBtn:"На экран",favoriteBtn:"В избранное",shortcutAddedToast:"Ярлык добавлен! +2 рентгена",favoriteAddedToast:"Игра добавлена в избранное!",missionFirstUnbox:"Открой первую посылку",missionFirstAuction:"Продай находку на аукционе",missionFirstXray:"Просканируй рентгеном",missionFirstUpgrade:"Купи первое улучшение склада",missionFirstMuseum:"Собери 5 экспонатов в музее",missionUnlockPickup:"Открой «Районный ПВЗ»",missionCrackHeavy:"Вскрой Таможенный ящик или Сейф",missionMuseumFive:"Собери 10 экспонатов в музее",missionClaimedToast:"Цель выполнена!"},en:{gameTitle:"Lost Parcels",tabWarehouse:"Warehouse",tabMuseum:"Museum",tabUpgrades:"Upgrades",tabLocations:"Map",buyParcel:"Buy",openParcelFree:"Open",skipParcel:"Skip",xrayScan:"X-Ray",xrayRefillAd:"Ad +3",xrayRefillDesc:"Adds +3 X-Ray charges by watching a short ad",adBadge:"Ad",shakeHint:"Tap parcel to shake & listen",shakeHintDesktop:"Click parcel to shake & listen",firstBoxHint:"Tap to open your FREE box!",firstBoxHintDesktop:"Click to open your FREE box!",goldenBoxHint:"Tap to open Golden Box!",goldenBoxHintDesktop:"Click to open Golden Box!",weightUnit:"kg",secUnit:"s",numThousandShort:"K",numMillionShort:"M",customsBayPlate:"BAY-04",tapeLabelFragile:"FRAGILE",tapeLabelSale:"SALE",tapeLabelOk:"OK",stepUnbox:"Unbox",stepRestore:"Restore",stepTrade:"Counter",goldenShort:"Golden Box",goldenShortAd:"Golden Box • Ad",marketFair:"Fair price",rattleGlass:"Glass clinking!",rattleMetal:"Heavy metal thud!",rattleTicking:"Tick-tock inside!",rattleRustle:"Soft rustling…",rattleMystery:"Strange hum…",tutCut:"Drag or click the tape to cut!",tutCutTouch:"Swipe across the tape to cut!",swipeToCut:"Drag or click tape",swipeToCutTouch:"Swipe across tape",unboxSuitcase:"Click or pull buckles down",unboxSuitcaseTouch:"Pull or tap buckles down",unboxCustoms:"Click or pull latches up",unboxCustomsTouch:"Pull or tap latches up",unboxSafe:"Spin or click safe dial",unboxSafeTouch:"Spin or tap safe dial",unboxedTitle:"Found inside:",scrubTitle:"To Restore",scrubHint:"Scrub off dust & rust!",scrubDone:"Good as new!",rarityUpgraded:"Rarity Upgraded!",skipScrub:"Keep as is",continueBtn:"To Counter",restoreHintSpray:"Spray the stubborn crusts!",restoreHintPolish:"Polish to 100% for max value!",restoreMysteryItem:"Mystery Item",restoreToolSpray:"Spray",restoreToolSponge:"Sponge",restoreToolMicrofiber:"Microfiber",restoreToolPolisher:"Polisher",restoreGradeClean:"Clean",restoreGradePerfect:"Perfect",restoreTakeClean:"Claim",restoreAutoClean:"Auto-Clean",restoreAutoCleanAd:"Perfect · Ad",authenticTag:"Original",sellNow:"Sell for",raisePrice:"+20% Price",tellLegend:"Legend +35%",vipAuction:"VIP Auction",vipAuctionAd:"Auction • Ad",toMuseum:"Museum",inMuseum:"In Museum",museumAutoAddedOne:"New exhibit in Museum!",museumAutoAddedMany:"{n} new exhibits in Museum!",patience:"Patience",favoriteBonus:"Loves it!",callBackAd:"Call Back",nextItem:"Next",sellCheap:"Quick Pawn",auctionTitle:"AUCTION",auctionEndsIn:"Gavel drops in",auctionLeading:"Leading bid",auctionSold:"SOLD!",museumTitle:"Collection Museum",museumAll:"All Halls",museumSetReward:"Full hall: {pct} to sales",museumMasterpiece:"Hall Masterpiece",museumCollectedTag:"In Museum",museumLockedTag:"Not Found",museumItemBonus:"+1% to all sale prices forever",museumHintCommon:"Found in any parcel right from the start.",museumHintMid:"More common in suitcases, customs crates & with Luck upgrades.",museumHintHigh:"Found in armored safes, Golden Boxes & top locations.",upgradesTitle:"Warehouse Upgrades",levelShort:"Lv.",maxLevel:"MAX",locationsTitle:"Location Map",locActive:"Active",locSelect:"Travel",locLockedPrev:"Unlock first:",dailyTitle:"Daily Rewards",dailySubtitle:"Free Golden Box on Day 7!",dailyTodayTag:"Today",dailyNextIn:"Next reward in",dailyVipShort:"Golden Box",dayLabel:"Day",claimBtn:"Claim",claimedToday:"Claimed today!",offlineTitle:"Manager Earnings",offlineDesc:"While you were away, your warehouse earned:",collectNormal:"Collect",collectDoubleAd:"Collect ×2",auctionDoubleAd:"Collect ×2",leaderboardTitle:"Leaderboard",leaderboardEmpty:"No scores yet. Be the first!",leaderboardSignInHint:"Sign in to save progress across devices and join the leaderboard",signInBtn:"Sign In",shopTitle:"Shop",iapNoAdsTitle:"No Ads",iapNoAdsDesc:"No popup ads between boxes forever",iapXrayTitle:"Unlimited X-Ray",iapXrayDesc:"Unlimited X-Ray scans forever",iapMasterPassTitle:"Master Pass",iapMasterPassDesc:"Auto-clean all items, more rarity upgrades, +1 haggle",iapVipPassTitle:"VIP Pass",iapVipPassDesc:"+25% sales, 2× income, more Golden Boxes",iapPackBoostTitle:"Boost Pack",iapPackBoostDesc:"+8 X-Ray scans and +25% sales (10 min)",iapPackBoostBadge:"Hot",iapPackGoldenTitle:"Golden Pack",iapPackGoldenDesc:"Golden Box (Epic+), +10 X-Ray, +25% sales (15 min)",iapPackGoldenBadge:"Epic+",iapTycoonBundleTitle:"Tycoon Pack",iapTycoonBundleDesc:"All 4 permanent passes in one pack",iapBundleBadge:"Best",purchased:"Owned",goldenBanner:"GOLDEN BOX! Free Crate!",notEnoughCoins:"Not enough coins!",freeGoldenBadge:"FREE",itemCounter:"Item",estValue:"Value",closeBtn:"Close",newCollectionItem:"NEW FOR MUSEUM!",dealClosed:"Deal closed!",legendSuccess:"Legend worked! +35%",legendFail:"Didn’t buy the story…",soundOn:"Sound On",soundOff:"Sound Off",netWorth:"Net Worth",playerYou:"YOU",playerGuest:"Player",xrayNewShort:"NEW",xrayVerdictProfit:"Profit",xrayVerdictFair:"Fair",xrayVerdictRisk:"Risky",hiddenStashFound:"Hidden cash stash:",charismaShieldSaved:"Charisma saved patience!",charismaShieldHint:"1st failed haggle keeps patience",managerShiftToast:"Manager shift payout:",expressPityToast:"Elite crate on the belt!",shopSecFreeTask:"Free Bonus Task",shopSecQuickPacks:"Quick Packs",shopSecBonuses:"Free Bonuses",shopSecPremium:"Premium",shopTaskGo:"Open",shopTaskClaim:"Claim",shopTaskDone:"Done",shopTaskToast:"Task reward",shopTaskRewardGolden:"Golden Box (Epic+)",starterOfferTitle:"Starter Boost",starterOfferSub:"Great start! Power up your rare loot hunt:",starterOfferBadge:"Starter",starterOfferOrFree:"Or grab for free:",starterOfferLater:"Maybe later",shopTicketTitle:"Auction Ticket",shopTicketDesc:"Free Auction on any item + 10% opening bid",shopHappyHourTitle:"Happy Hour",shopHappyHourDesc:"+25% to all sales revenue for 3 minutes",shopHappyHourDuration:"+3m",tgShareBtn:"Share",tgShareInviteTitle:"Invite",tgShareInviteDescBonus:"+2 X-Ray for you and your friend",tgShareInviteDesc:"Your friend gets +2 X-Ray from your link",tgInviteWelcomeToast:"Friend invite bonus!",tgStoryBtn:"Story",tgStoryTitle:"Story",tgStoryDescBonus:"Post to Stories: +2 X-Ray",tgStoryDesc:"Share the game to Telegram Stories",tgStoryWidgetName:"Play Lost Parcels",tgHomeTitle:"Home Icon",tgHomeDescBonus:"Shortcut on your phone: +3 X-Ray",tgHomeDesc:"Quick launch from your home screen",tgHomeBtn:"Add",tgRemindBtn:"Remind me tomorrow (+1 X-Ray)",tgRemindEnabledToast:"Reminders enabled! +1 X-Ray",tgHomeAddedToast:"Shortcut added: +3 X-Ray!",dailyBoxTitle:"Daily Box",dailyBoxDesc:"Same box for everyone today",dailyBoxOpenBtn:"Open",dailyBoxDoneTitle:"Daily Box Complete",dailyBoxResultSub:"Share your spoiler-free score with friends",dailyBoxCopyBtn:"Copy score",dailyBoxCopiedToast:"Score copied!",dailyBoxBusyToast:"Finish your current parcel first",dailyBoxStreakBadge:"Streak",dailyBoxStreakReward:"Streak bonus",dayShortSuffix:"d",dailyBoxTomorrowHint:"Tomorrow",duelCardTitle:"Duel",duelCardDesc:"Same 3-item box for two. Send link to a chat!",duelCardBtn:"Duel",duelCardEmpty:"Done for today (3/3)",duelInviteTitle:"Friend Challenge",duelInviteSub:"Open the exact same 3-item box and beat their deal!",duelInviteTarget:"Score to beat",duelInviteAccept:"Open Free Box",duelResultNewTitle:"Duel Box Ready",duelResultWinTitle:"You Won!",duelResultTieTitle:"Dead Tie!",duelResultLossTitle:"So Close!",duelResultYou:"You",duelResultFriend:"Friend",duelResultNewSub:"Send this link in chat - your friend gets the exact same items",duelResultWinBonus:"Win bonus",duelShareBtn:"Challenge friend",duelRematchBtn:"New duel box",duelDoneToast:"You already played this challenge",webDemoDoneTitle:"Demo complete (5/5)",webDemoDoneDesc:"You opened all 5 demo boxes in the Garage. Continue free in Telegram: all 5 locations, golden crates, safes, auctions, and +2 X-Ray scans to start.",webDemoOpenTgBtn:"Play Free in Telegram (+2 X-Ray)",webDemoLookAroundBtn:"Look around",webDemoShopTitle:"Full Game in Telegram",webDemoShopDesc:"All 5 locations and golden crates free (+2 X-Ray to start)",adUnavailable:"Ad unavailable right now",shortcutBtn:"Add Shortcut",favoriteBtn:"Favorite",shortcutAddedToast:"Shortcut added! +2 X-Ray",favoriteAddedToast:"Added to favorites!",missionFirstUnbox:"Open your first parcel",missionFirstAuction:"Sell a find at an Auction",missionFirstXray:"Scan a parcel with X-Ray",missionFirstUpgrade:"Buy your 1st Warehouse Upgrade",missionFirstMuseum:"Discover 5 Museum exhibits",missionUnlockPickup:"Unlock District Pickup",missionCrackHeavy:"Crack a Customs Crate or Safe",missionMuseumFive:"Discover 10 Museum exhibits",missionClaimedToast:"Goal complete!"},tr:{gameTitle:"Kayıp Kargolar",tabWarehouse:"Depo",tabMuseum:"Müze",tabUpgrades:"Geliştir",tabLocations:"Harita",buyParcel:"Satın Al",openParcelFree:"Aç",skipParcel:"Geç",xrayScan:"Röntgen",xrayRefillAd:"Reklam +3",xrayRefillDesc:"Kısa reklam izleyerek +3 röntgen şarjı kazan",adBadge:"Reklam",shakeHint:"Sallamak için pakete dokun",shakeHintDesktop:"Sallamak için pakete tıkla",firstBoxHint:"Ücretsiz açmak için dokun!",firstBoxHintDesktop:"Ücretsiz açmak için tıkla!",goldenBoxHint:"Altın Kutuyu açmak için dokun!",goldenBoxHintDesktop:"Altın Kutuyu açmak için tıkla!",weightUnit:"kg",secUnit:"sn",numThousandShort:"bin",numMillionShort:"Mn",customsBayPlate:"KAPI-04",tapeLabelFragile:"KIRILIR",tapeLabelSale:"İNDİRİM",tapeLabelOk:"TAMAM",stepUnbox:"Aç",stepRestore:"Temizle",stepTrade:"Tezgah",goldenShort:"Altın Kutu",goldenShortAd:"Altın Kutu • Reklam",marketFair:"Piyasa",rattleGlass:"Cam şıngırtısı!",rattleMetal:"Ağır metal sesi!",rattleTicking:"İçeride tık-tak!",rattleRustle:"Yumuşak hışırtı…",rattleMystery:"Gizemli uğultu…",tutCut:"Bandı kesmek için kaydır veya tıkla!",tutCutTouch:"Bandı kesmek için kaydır!",swipeToCut:"Kaydır veya tıkla",swipeToCutTouch:"Bandı kaydır",unboxSuitcase:"Tokalara tıkla veya aşağı çek",unboxSuitcaseTouch:"Tokaları aşağı çek veya dokun",unboxCustoms:"Mandallara tıkla veya yukarı çek",unboxCustomsTouch:"Mandalları yukarı çek veya dokun",unboxSafe:"Kilidi çevir veya tıkla",unboxSafeTouch:"Kilidi çevir veya dokun",unboxedTitle:"İçinden çıkanlar:",scrubTitle:"Temizle",scrubHint:"Tozu ve pası kaydırarak temizle!",scrubDone:"Yepyeni parlıyor!",rarityUpgraded:"Nadirlik Arttı!",skipScrub:"Böyle kalsın",continueBtn:"Tezgaha",restoreHintSpray:"Sert lekeleri temizleyiciyle yumuşat!",restoreHintPolish:"En yüksek fiyat için %100 parlat!",restoreMysteryItem:"Bilinmeyen Eşya",restoreToolSpray:"Temizleyici",restoreToolSponge:"Sünger",restoreToolMicrofiber:"Mikrofiber",restoreToolPolisher:"Parlatıcı",restoreGradeClean:"Temiz",restoreGradePerfect:"Kusursuz",restoreTakeClean:"Al",restoreAutoClean:"Oto Temizlik",restoreAutoCleanAd:"Kusursuz · Video",authenticTag:"Orijinal",sellNow:"Sat",raisePrice:"+%20 Fiyat",tellLegend:"Efsane +%35",vipAuction:"VIP Müzayede",vipAuctionAd:"Müzayede • Reklam",toMuseum:"Müzeye",inMuseum:"Müzede",museumAutoAddedOne:"Müzede yeni eser!",museumAutoAddedMany:"Müzede {n} yeni eser!",patience:"Sabır",favoriteBonus:"Bayıldı!",callBackAd:"Geri Çağır",nextItem:"Sonraki",sellCheap:"Hızlı Sat",auctionTitle:"MÜZAYEDE",auctionEndsIn:"Kalan süre",auctionLeading:"Lider teklif",auctionSold:"SATILDI!",museumTitle:"Koleksiyon Müzesi",museumAll:"Tüm Salonlar",museumSetReward:"Tam salon: {pct} satışa",museumMasterpiece:"Salon Şaheseri",museumCollectedTag:"Müzede",museumLockedTag:"Keşfedilmedi",museumItemBonus:"Tüm satışlara kalıcı +%1",museumHintCommon:"Başlangıçtan itibaren her paketten çıkabilir.",museumHintMid:"Bavul, gümrük sandığı ve Şans geliştirmeleriyle daha sık çıkar.",museumHintHigh:"Zırhlı kasalarda, Altın Kutularda ve üst konumlarda ara.",upgradesTitle:"Depo Geliştirmeleri",levelShort:"Sv.",maxLevel:"MAKS",locationsTitle:"Konum Haritası",locActive:"Aktif",locSelect:"Git",locLockedPrev:"Önce aç:",dailyTitle:"Günlük Ödüller",dailySubtitle:"7. günde ücretsiz Altın Kutu!",dailyTodayTag:"Bugün",dailyNextIn:"Sonraki ödül:",dailyVipShort:"Altın Kutu",dayLabel:"Gün",claimBtn:"Al",claimedToday:"Bugünün ödülü alındı!",offlineTitle:"Yönetici Geliri",offlineDesc:"Sen yokken deponun kazandığı:",collectNormal:"Topla",collectDoubleAd:"×2 Topla",auctionDoubleAd:"×2 Topla",leaderboardTitle:"Lider Tablosu",leaderboardEmpty:"Henüz kimse yok. İlk sen ol!",leaderboardSignInHint:"İlerlemeyi kaydetmek ve lider tablosuna girmek için giriş yap",signInBtn:"Giriş Yap",shopTitle:"Mağaza",iapNoAdsTitle:"Reklamsız",iapNoAdsDesc:"Kutular arası reklamları kalıcı kapatır",iapXrayTitle:"Sınırsız Röntgen",iapXrayDesc:"Sonsuz röntgen taraması",iapMasterPassTitle:"Usta Bileti",iapMasterPassDesc:"Oto-temizlik, daha sık nadirlik artışı ve +1 pazarlık",iapVipPassTitle:"VIP Bilet",iapVipPassDesc:"+%25 satış, 2× gelir, daha sık Altın Kutu",iapPackBoostTitle:"Hız Paketi",iapPackBoostDesc:"+8 Röntgen ve 10 dk +%25 satış geliri",iapPackBoostBadge:"Popüler",iapPackGoldenTitle:"Altın Paket",iapPackGoldenDesc:"Altın Kutu (Destansı+), +10 Röntgen, 15 dk +%25 satış",iapPackGoldenBadge:"Destansı+",iapTycoonBundleTitle:"Patron Paketi",iapTycoonBundleDesc:"4 kalıcı geçiş tek pakette",iapBundleBadge:"En İyi",purchased:"Alındı",goldenBanner:"ALTIN KUTU! Ücretsiz!",notEnoughCoins:"Yetersiz altın!",freeGoldenBadge:"ÜCRETSİZ",itemCounter:"Eşya",estValue:"Değer",closeBtn:"Kapat",newCollectionItem:"MÜZE İÇİN YENİ!",dealClosed:"Satış tamam!",legendSuccess:"Efsane tuttu! +%35",legendFail:"Hikâyeye inanmadı…",soundOn:"Ses Açık",soundOff:"Ses Kapalı",netWorth:"Servet",playerYou:"SEN",playerGuest:"Oyuncu",xrayNewShort:"YENİ",xrayVerdictProfit:"Kârlı",xrayVerdictFair:"Dengeli",xrayVerdictRisk:"Riskli",hiddenStashFound:"Gizli nakit zula:",charismaShieldSaved:"Karizma sabrı korudu!",charismaShieldHint:"İlk hata sabır harcamaz",managerShiftToast:"Yönetici vardiya geliri:",expressPityToast:"Seçkin kutu bantta!",shopSecFreeTask:"Ücretsiz Görev",shopSecQuickPacks:"Hızlı Paketler",shopSecBonuses:"Ücretsiz Bonuslar",shopSecPremium:"Premium",shopTaskGo:"Aç",shopTaskClaim:"Al",shopTaskDone:"Tamam",shopTaskToast:"Görev ödülü",shopTaskRewardGolden:"Altın Kutu (Destansı+)",starterOfferTitle:"Başlangıç Paketi",starterOfferSub:"Harika başlangıç! Nadir eşya avını hızlandır:",starterOfferBadge:"Başlangıç",starterOfferOrFree:"Ya da ücretsiz al:",starterOfferLater:"Sonra",shopTicketTitle:"Müzayede Bileti",shopTicketDesc:"Her eşya için ücretsiz Müzayede ve +%10 başlangıç",shopHappyHourTitle:"Altın Saat",shopHappyHourDesc:"3 dakika boyunca tüm satışlara +%25 gelir",shopHappyHourDuration:"+3 dk",tgShareBtn:"Paylaş",tgShareInviteTitle:"Davet Et",tgShareInviteDescBonus:"Sana ve arkadaşına +2 Röntgen",tgShareInviteDesc:"Arkadaşın linkinle +2 Röntgen kazanır",tgInviteWelcomeToast:"Arkadaş daveti bonusu!",tgStoryBtn:"Hikaye",tgStoryTitle:"Hikaye",tgStoryDescBonus:"Hikayede paylaş: +2 Röntgen",tgStoryDesc:"Telegram Hikayelerinde paylaş",tgStoryWidgetName:"Oyna",tgHomeTitle:"Ana Ekran",tgHomeDescBonus:"Telefona kısayol: +3 Röntgen",tgHomeDesc:"Ana ekrandan hızlı açılış",tgHomeBtn:"Ekle",tgRemindBtn:"Yarın hatırlat (+1 Röntgen)",tgRemindEnabledToast:"Hatırlatıcı açıldı! +1 Röntgen",tgHomeAddedToast:"Kısayol eklendi: +3 Röntgen!",dailyBoxTitle:"Günün Kolisi",dailyBoxDesc:"Bugün herkes için aynı koli",dailyBoxOpenBtn:"Aç",dailyBoxDoneTitle:"Günün Kolisi Bitti",dailyBoxResultSub:"Skorunu spoilersız paylaş",dailyBoxCopyBtn:"Kopyala",dailyBoxCopiedToast:"Skor kopyalandı!",dailyBoxBusyToast:"Önce mevcut koliyi bitir",dailyBoxStreakBadge:"Seri",dailyBoxStreakReward:"Seri bonusu",dayShortSuffix:"g",dailyBoxTomorrowHint:"Yarın",duelCardTitle:"Düello",duelCardDesc:"İkiniz için aynı koli. Sohbete at!",duelCardBtn:"Oyna",duelCardEmpty:"Bugün bitti (3/3)",duelInviteTitle:"Arkadaş Meydan Okuması",duelInviteSub:"Aynı koliyi aç ve skorunu geç!",duelInviteTarget:"Hedef skor",duelInviteAccept:"Ücretsiz Aç",duelResultNewTitle:"Düello Hazır",duelResultWinTitle:"Kazandın!",duelResultTieTitle:"Berabere!",duelResultLossTitle:"Çok Yakındı!",duelResultYou:"Sen",duelResultFriend:"Arkadaş",duelResultNewSub:"Linki sohbete gönder - arkadaşın aynı 3 eşyayı açacak",duelResultWinBonus:"Zafer bonusu",duelShareBtn:"Meydan oku",duelRematchBtn:"Yeni düello",duelDoneToast:"Bu düelloyu zaten oynadın",webDemoDoneTitle:"Demo tamamlandı (5/5)",webDemoDoneDesc:"Garajdaki 5 demo koliyi açtın. Tam sürüm Telegram’da ücretsiz: 5 bölge, altın kutular, kasalar, müzayedeler ve +2 Röntgen hediye.",webDemoOpenTgBtn:"Telegram’da Ücretsiz Oyna (+2)",webDemoLookAroundBtn:"Göz at",webDemoShopTitle:"Telegram’da Tam Sürüm",webDemoShopDesc:"5 bölge ve altın kutular ücretsiz (+2 Röntgen)",adUnavailable:"Reklam şu an kullanılamıyor",shortcutBtn:"Kısayol",favoriteBtn:"Favoriler",shortcutAddedToast:"Kısayol eklendi! +2 Röntgen",favoriteAddedToast:"Favorilere eklendi!",missionFirstUnbox:"İlk paketini aç",missionFirstAuction:"Bir eşyayı Müzayedede sat",missionFirstXray:"Bir paketi Röntgen ile tara",missionFirstUpgrade:"İlk Depo Geliştirmesini al",missionFirstMuseum:"Müzede 5 eser keşfet",missionUnlockPickup:"Mahalle Şubesini aç",missionCrackHeavy:"Gümrük Sandığı veya Kasa aç",missionMuseumFive:"Müzede 10 eser keşfet",missionClaimedToast:"Hedef tamamlandı!"},es:{gameTitle:"Paquetes Perdidos",tabWarehouse:"Almacén",tabMuseum:"Museo",tabUpgrades:"Mejoras",tabLocations:"Mapa",buyParcel:"Comprar",openParcelFree:"Abrir",skipParcel:"Pasar",xrayScan:"Rayos X",xrayRefillAd:"Anuncio +3",xrayRefillDesc:"Añade +3 cargas de Rayos X viendo un anuncio",adBadge:"Anuncio",shakeHint:"Toca el paquete para agitar",shakeHintDesktop:"Haz clic en el paquete para agitar",firstBoxHint:"¡Toca para abrir gratis!",firstBoxHintDesktop:"¡Haz clic para abrir gratis!",goldenBoxHint:"¡Toca para abrir Caja Dorada!",goldenBoxHintDesktop:"¡Haz clic para abrir Caja Dorada!",weightUnit:"kg",secUnit:"s",numThousandShort:"mil",numMillionShort:"M",customsBayPlate:"ZONA-04",tapeLabelFragile:"FRÁGIL",tapeLabelSale:"OFERTA",tapeLabelOk:"LISTO",stepUnbox:"Abrir",stepRestore:"Limpiar",stepTrade:"Mostrador",goldenShort:"Caja Dorada",goldenShortAd:"Caja Dorada • Anuncio",marketFair:"Precio justo",rattleGlass:"¡Tintineo de cristal!",rattleMetal:"¡Golpe metálico!",rattleTicking:"¡Tic-tac dentro!",rattleRustle:"Crujido suave…",rattleMystery:"Zumbido extraño…",tutCut:"¡Arrastra o haz clic en la cinta!",tutCutTouch:"¡Desliza sobre la cinta para cortar!",swipeToCut:"Arrastra o haz clic",swipeToCutTouch:"Desliza la cinta",unboxSuitcase:"Haz clic o tira las hebillas",unboxSuitcaseTouch:"Tira o toca las hebillas",unboxCustoms:"Haz clic o tira los cierres",unboxCustomsTouch:"Tira o toca los cierres",unboxSafe:"Gira o haz clic en la rueda",unboxSafeTouch:"Gira o toca la rueda",unboxedTitle:"Encontrado dentro:",scrubTitle:"A limpiar",scrubHint:"¡Desliza para limpiar polvo y óxido!",scrubDone:"¡Como nuevo!",rarityUpgraded:"¡Rareza mejorada!",skipScrub:"Dejar así",continueBtn:"Al mostrador",restoreHintSpray:"¡Rocía las manchas rebeldes!",restoreHintPolish:"¡Pule al 100% para el precio máximo!",restoreMysteryItem:"Hallazgo misterioso",restoreToolSpray:"Rociador",restoreToolSponge:"Esponja",restoreToolMicrofiber:"Microfibra",restoreToolPolisher:"Pulidora",restoreGradeClean:"Limpio",restoreGradePerfect:"Perfecto",restoreTakeClean:"Tomar",restoreAutoClean:"Autolimpiar",restoreAutoCleanAd:"Perfecto · Video",authenticTag:"Original",sellNow:"Vender por",raisePrice:"+20% Precio",tellLegend:"Leyenda +35%",vipAuction:"Subasta VIP",vipAuctionAd:"Subasta • Anuncio",toMuseum:"Al museo",inMuseum:"En museo",museumAutoAddedOne:"¡Nuevo objeto en el Museo!",museumAutoAddedMany:"¡{n} nuevos en el Museo!",patience:"Paciencia",favoriteBonus:"¡Le encanta!",callBackAd:"Recuperar",nextItem:"Siguiente",sellCheap:"Venta rápida",auctionTitle:"SUBASTA",auctionEndsIn:"Termina en",auctionLeading:"Puja líder",auctionSold:"¡VENDIDO!",museumTitle:"Museo de Colecciones",museumAll:"Todas las salas",museumSetReward:"Sala llena: {pct} en ventas",museumMasterpiece:"Obra Maestra",museumCollectedTag:"En museo",museumLockedTag:"Sin descubrir",museumItemBonus:"+1% a todas las ventas para siempre",museumHintCommon:"Aparece en cualquier paquete desde el principio.",museumHintMid:"Más frecuente en maletas, cajones de aduana y con mejoras de Suerte.",museumHintHigh:"Búscalo en cajas fuertes, Cajas Doradas y zonas avanzadas.",upgradesTitle:"Mejoras del Almacén",levelShort:"Nv.",maxLevel:"MÁX",locationsTitle:"Mapa de Zonas",locActive:"Activa",locSelect:"Ir",locLockedPrev:"Desbloquea primero:",dailyTitle:"Recompensas Diarias",dailySubtitle:"¡Caja Dorada gratis en el Día 7!",dailyTodayTag:"Hoy",dailyNextIn:"Siguiente en",dailyVipShort:"Caja Dorada",dayLabel:"Día",claimBtn:"Reclamar",claimedToday:"¡Recompensa de hoy reclamada!",offlineTitle:"Ingresos de Gerentes",offlineDesc:"Mientras no estabas, tu almacén ganó:",collectNormal:"Cobrar",collectDoubleAd:"Cobrar ×2",auctionDoubleAd:"Cobrar ×2",leaderboardTitle:"Clasificación",leaderboardEmpty:"Aún vacía. ¡Sé el primero!",leaderboardSignInHint:"Inicia sesión para guardar tu progreso y entrar en la clasificación",signInBtn:"Iniciar sesión",shopTitle:"Tienda",iapNoAdsTitle:"Sin Anuncios",iapNoAdsDesc:"Sin anuncios entre cajas para siempre",iapXrayTitle:"Rayos X Infinitos",iapXrayDesc:"Rayos X ilimitados para siempre",iapMasterPassTitle:"Pase de Maestro",iapMasterPassDesc:"Autolimpieza, más subidas de rareza y +1 regateo",iapVipPassTitle:"Pase VIP",iapVipPassDesc:"+25% ventas, ×2 ingresos y más Cajas Doradas",iapPackBoostTitle:"Pack Impulso",iapPackBoostDesc:"+8 Rayos X y +25% en ventas (10 min)",iapPackBoostBadge:"Top",iapPackGoldenTitle:"Pack Dorado",iapPackGoldenDesc:"Caja Dorada (Épico+), +10 Rayos X, +25% (15 min)",iapPackGoldenBadge:"Épico+",iapTycoonBundleTitle:"Pack Magnate",iapTycoonBundleDesc:"Los 4 pases permanentes en un pack",iapBundleBadge:"Mejor",purchased:"Comprado",goldenBanner:"¡CAJA DORADA! ¡Gratis!",notEnoughCoins:"¡No tienes suficientes monedas!",freeGoldenBadge:"GRATIS",itemCounter:"Objeto",estValue:"Valor",closeBtn:"Cerrar",newCollectionItem:"¡NUEVO PARA EL MUSEO!",dealClosed:"¡Venta cerrada!",legendSuccess:"¡Leyenda creída! +35%",legendFail:"No creyó la leyenda…",soundOn:"Sonido activado",soundOff:"Sonido desactivado",netWorth:"Fortuna",playerYou:"TÚ",playerGuest:"Jugador",xrayNewShort:"NUEVO",xrayVerdictProfit:"Rentable",xrayVerdictFair:"Justo",xrayVerdictRisk:"Riesgo",hiddenStashFound:"Dinero oculto:",charismaShieldSaved:"¡Carisma salvó paciencia!",charismaShieldHint:"El 1.er fallo no gasta paciencia",managerShiftToast:"Turno de gerentes:",expressPityToast:"¡Caja élite en la cinta!",shopSecFreeTask:"Tarea gratis",shopSecQuickPacks:"Packs Rápidos",shopSecBonuses:"Bonos gratis",shopSecPremium:"Prémium",shopTaskGo:"Abrir",shopTaskClaim:"Cobrar",shopTaskDone:"Listo",shopTaskToast:"Premio de tarea",shopTaskRewardGolden:"Caja Dorada (Épico+)",starterOfferTitle:"Impulso inicial",starterOfferSub:"¡Buen comienzo! Acelera la caza de hallazgos raros:",starterOfferBadge:"Inicio",starterOfferOrFree:"O llévatelo gratis:",starterOfferLater:"Más tarde",shopTicketTitle:"Boleto de Subasta",shopTicketDesc:"Subasta gratis para cualquier objeto y +10% inicial",shopHappyHourTitle:"Hora Feliz",shopHappyHourDesc:"+25% de ganancia en todas las ventas por 3 min",shopHappyHourDuration:"+3 min",tgShareBtn:"Compartir",tgShareInviteTitle:"Invitar",tgShareInviteDescBonus:"+2 Rayos X para ti y tu amigo",tgShareInviteDesc:"Tu amigo recibe +2 Rayos X con tu enlace",tgInviteWelcomeToast:"Regalo de invitación!",tgStoryBtn:"Historia",tgStoryTitle:"Historia",tgStoryDescBonus:"Comparte en Historias: +2 Rayos X",tgStoryDesc:"Publica en Telegram Stories",tgStoryWidgetName:"Jugar",tgHomeTitle:"Inicio",tgHomeDescBonus:"Acceso directo en tu móvil: +3 Rayos X",tgHomeDesc:"Acceso rápido desde la pantalla de inicio",tgHomeBtn:"Añadir",tgRemindBtn:"Avísame mañana (+1 Rayos X)",tgRemindEnabledToast:"¡Avisos activados! +1 Rayos X",tgHomeAddedToast:"Acceso añadido: +3 Rayos X!",dailyBoxTitle:"Caja del día",dailyBoxDesc:"La misma caja para todos hoy",dailyBoxOpenBtn:"Abrir",dailyBoxDoneTitle:"Caja del día lista",dailyBoxResultSub:"Comparte tu resultado sin spoilers",dailyBoxCopyBtn:"Copiar",dailyBoxCopiedToast:"Resultado copiado!",dailyBoxBusyToast:"Termina la caja actual primero",dailyBoxStreakBadge:"Racha",dailyBoxStreakReward:"Bono de racha",dayShortSuffix:"d",dailyBoxTomorrowHint:"Mañana",duelCardTitle:"Duelo",duelCardDesc:"Misma caja para dos. Envía el enlace al chat!",duelCardBtn:"Retar",duelCardEmpty:"Listo por hoy (3/3)",duelInviteTitle:"Reto de un amigo",duelInviteSub:"Abre la misma caja de 3 objetos y supera su trato!",duelInviteTarget:"Meta a vencer",duelInviteAccept:"Abrir caja gratis",duelResultNewTitle:"Duelo listo",duelResultWinTitle:"Ganaste!",duelResultTieTitle:"Empate!",duelResultLossTitle:"Muy cerca!",duelResultYou:"Tú",duelResultFriend:"Amigo",duelResultNewSub:"Envía el enlace - tu amigo recibirá exactamente los mismos objetos",duelResultWinBonus:"Bono de victoria",duelShareBtn:"Retar a un amigo",duelRematchBtn:"Nuevo duelo",duelDoneToast:"Ya jugaste este reto",webDemoDoneTitle:"Demo terminada (5/5)",webDemoDoneDesc:"Abriste las 5 cajas de la demo en el Garaje. Sigue gratis en Telegram: 5 zonas, cajas doradas, cajas fuertes, subastas y +2 Rayos X.",webDemoOpenTgBtn:"Jugar gratis en Telegram (+2)",webDemoLookAroundBtn:"Echar un vistazo",webDemoShopTitle:"Juego completo en Telegram",webDemoShopDesc:"Las 5 zonas y cajas doradas gratis (+2 Rayos X)",adUnavailable:"Anuncio no disponible ahora",shortcutBtn:"Acceso directo",favoriteBtn:"Favoritos",shortcutAddedToast:"¡Acceso directo añadido! +2 Rayos X",favoriteAddedToast:"¡Añadido a favoritos!",missionFirstUnbox:"Abre tu primer paquete",missionFirstAuction:"Vende un objeto en Subasta",missionFirstXray:"Escanea un paquete con Rayos X",missionFirstUpgrade:"Compra tu 1.ª mejora de almacén",missionFirstMuseum:"Reúne 5 objetos en el Museo",missionUnlockPickup:"Desbloquea Punto de Barrio",missionCrackHeavy:"Abre un Cajón de Aduana o Caja Fuerte",missionMuseumFive:"Reúne 10 objetos en el Museo",missionClaimedToast:"¡Objetivo cumplido!"},de:{gameTitle:"Verlorene Pakete",tabWarehouse:"Lager",tabMuseum:"Museum",tabUpgrades:"Ausbau",tabLocations:"Karte",buyParcel:"Kaufen",openParcelFree:"Öffnen",skipParcel:"Weiter",xrayScan:"Röntgen",xrayRefillAd:"Werbung +3",xrayRefillDesc:"Gibt +3 Röntgen-Ladungen für ein kurzes Video",adBadge:"Werbung",shakeHint:"Paket antippen zum Schütteln",shakeHintDesktop:"Paket anklicken zum Schütteln",firstBoxHint:"Tippen zum Gratis-Öffnen!",firstBoxHintDesktop:"Klicken zum Gratis-Öffnen!",goldenBoxHint:"Tippen für das Gold-Paket!",goldenBoxHintDesktop:"Klicken für das Gold-Paket!",weightUnit:"kg",secUnit:"Sek.",numThousandShort:"Tsd.",numMillionShort:"Mio.",customsBayPlate:"TOR-04",tapeLabelFragile:"VORSICHT",tapeLabelSale:"AKTION",tapeLabelOk:"GUT",stepUnbox:"Öffnen",stepRestore:"Reinigen",stepTrade:"Tresen",goldenShort:"Gold-Paket",goldenShortAd:"Gold-Paket • Werbung",marketFair:"Marktpreis",rattleGlass:"Glasklirren!",rattleMetal:"Schweres Metall!",rattleTicking:"Tick-Tack innen!",rattleRustle:"Leises Rascheln…",rattleMystery:"Seltsames Summen…",tutCut:"Zum Schneiden ziehen oder klicken!",tutCutTouch:"Zum Schneiden über das Band wischen!",swipeToCut:"Ziehen oder klicken",swipeToCutTouch:"Band aufwischen",unboxSuitcase:"Schnallen klicken oder ziehen",unboxSuitcaseTouch:"Schnallen ziehen oder antippen",unboxCustoms:"Verschlüsse klicken oder ziehen",unboxCustomsTouch:"Verschlüsse ziehen oder antippen",unboxSafe:"Tresorrad drehen oder klicken",unboxSafeTouch:"Tresorrad drehen oder antippen",unboxedTitle:"Gefunden:",scrubTitle:"Zum Reinigen",scrubHint:"Staub & Rost wegwischen!",scrubDone:"Wie neu!",rarityUpgraded:"Seltenheit erhöht!",skipScrub:"So lassen",continueBtn:"Zum Tresen",restoreHintSpray:"Hartnäckige Krusten einsprühen!",restoreHintPolish:"Poliere auf 100% für den Höchstpreis!",restoreMysteryItem:"Unbekannter Fund",restoreToolSpray:"Reiniger",restoreToolSponge:"Schwamm",restoreToolMicrofiber:"Mikrofaser",restoreToolPolisher:"Polierer",restoreGradeClean:"Sauber",restoreGradePerfect:"Perfekt",restoreTakeClean:"Nehmen",restoreAutoClean:"Auto-Putz",restoreAutoCleanAd:"Perfekt · Video",authenticTag:"Original",sellNow:"Verkaufen für",raisePrice:"+20% Preis",tellLegend:"Legende +35%",vipAuction:"VIP-Auktion",vipAuctionAd:"Auktion • Werbung",toMuseum:"Ins Museum",inMuseum:"Im Museum",museumAutoAddedOne:"Neues Exponat im Museum!",museumAutoAddedMany:"{n} neue Exponate im Museum!",patience:"Geduld",favoriteBonus:"Liebt das!",callBackAd:"Zurückrufen",nextItem:"Weiter",sellCheap:"Schnellverkauf",auctionTitle:"AUKTION",auctionEndsIn:"Hammer fällt in",auctionLeading:"Höchstgebot",auctionSold:"VERKAUFT!",museumTitle:"Sammlungsmuseum",museumAll:"Alle Säle",museumSetReward:"Voller Saal: {pct} Verkauf",museumMasterpiece:"Meisterwerk",museumCollectedTag:"Im Museum",museumLockedTag:"Unentdeckt",museumItemBonus:"+1% auf alle Verkäufe dauerhaft",museumHintCommon:"Kommt von Anfang an in allen Paketen vor.",museumHintMid:"Häufiger in Koffern, Zollkisten & mit Lieferglück-Ausbau.",museumHintHigh:"In Panzertresoren, Gold-Paketen & hohen Standorten zu finden.",upgradesTitle:"Lager-Ausbau",levelShort:"St.",maxLevel:"MAX",locationsTitle:"Standort-Karte",locActive:"Aktiv",locSelect:"Wechseln",locLockedPrev:"Erst freischalten:",dailyTitle:"Tagesbelohnungen",dailySubtitle:"Gratis Gold-Box an Tag 7!",dailyTodayTag:"Heute",dailyNextIn:"Nächste in",dailyVipShort:"Gold-Paket",dayLabel:"Tag",claimBtn:"Abholen",claimedToday:"Heutige Belohnung abgeholt!",offlineTitle:"Lagerleiter-Einkommen",offlineDesc:"Deine Lagerleiter haben verdient:",collectNormal:"Abholen",collectDoubleAd:"×2 einsammeln",auctionDoubleAd:"×2 einsammeln",leaderboardTitle:"Bestenliste",leaderboardEmpty:"Noch leer. Sei der Erste!",leaderboardSignInHint:"Melde dich an, um Fortschritt zu speichern und in die Bestenliste zu kommen",signInBtn:"Anmelden",shopTitle:"Laden",iapNoAdsTitle:"Keine Werbung",iapNoAdsDesc:"Keine Werbung zwischen Paketen mehr",iapXrayTitle:"Endlos-Röntgen",iapXrayDesc:"Unbegrenztes Röntgen für immer",iapMasterPassTitle:"Meister-Pass",iapMasterPassDesc:"Auto-Putz für alles, öfter höhere Seltenheit, +1 Zug",iapVipPassTitle:"VIP-Pass",iapVipPassDesc:"+25% Verkauf, 2× Einkommen, mehr Gold-Boxen",iapPackBoostTitle:"Boost-Pack",iapPackBoostDesc:"+8 Röntgen und +25% Verkaufserlös (10 Min)",iapPackBoostBadge:"Hit",iapPackGoldenTitle:"Gold-Paket",iapPackGoldenDesc:"Gold-Box (Episch+), +10 Röntgen, +25% (15 Min)",iapPackGoldenBadge:"Episch+",iapTycoonBundleTitle:"Tycoon-Pack",iapTycoonBundleDesc:"Alle 4 Dauer-Pässe in einem Paket",iapBundleBadge:"Top",purchased:"Gekauft",goldenBanner:"GOLD-PAKET! Gratis!",notEnoughCoins:"Nicht genug Münzen!",freeGoldenBadge:"GRATIS",itemCounter:"Objekt",estValue:"Wert",closeBtn:"Schließen",newCollectionItem:"NEU FÜRS MUSEUM!",dealClosed:"Verkauf abgeschlossen!",legendSuccess:"Legende geglaubt! +35%",legendFail:"Glaubt die Story nicht…",soundOn:"Ton An",soundOff:"Ton Aus",netWorth:"Vermögen",playerYou:"DU",playerGuest:"Spieler",xrayNewShort:"NEU",xrayVerdictProfit:"Gewinn",xrayVerdictFair:"Fair",xrayVerdictRisk:"Risiko",hiddenStashFound:"Geheimes Bargeld:",charismaShieldSaved:"Charisma rettet Geduld!",charismaShieldHint:"1. Fehlversuch kostet keine Geduld",managerShiftToast:"Lagerleiter-Bonus:",expressPityToast:"Top-Paket auf dem Band!",shopSecFreeTask:"Gratis-Aufgabe",shopSecQuickPacks:"Schnell-Packs",shopSecBonuses:"Gratis-Boni",shopSecPremium:"Premium",shopTaskGo:"Öffnen",shopTaskClaim:"Holen",shopTaskDone:"Fertig",shopTaskToast:"Aufgaben-Bonus",shopTaskRewardGolden:"Gold-Box (Episch+)",starterOfferTitle:"Starter-Boost",starterOfferSub:"Starker Start! Beschleunige deine Jagd auf seltene Funde:",starterOfferBadge:"Starter",starterOfferOrFree:"Oder gratis sichern:",starterOfferLater:"Später",shopTicketTitle:"Auktionsticket",shopTicketDesc:"Gratis-Auktion für jedes Stück & +10% Startgebot",shopHappyHourTitle:"Happy Hour",shopHappyHourDesc:"+25% Verkaufserlös auf alles für 3 Minuten",shopHappyHourDuration:"+3 Min",tgShareBtn:"Teilen",tgShareInviteTitle:"Einladen",tgShareInviteDescBonus:"+2 Röntgen für dich und deinen Freund",tgShareInviteDesc:"Dein Freund bekommt +2 Röntgen über deinen Link",tgInviteWelcomeToast:"Freundes-Bonus!",tgStoryBtn:"Story",tgStoryTitle:"Story",tgStoryDescBonus:"In Stories teilen: +2 Röntgen",tgStoryDesc:"In Telegram Stories teilen",tgStoryWidgetName:"Spielen",tgHomeTitle:"Startseite",tgHomeDescBonus:"App-Symbol aufs Handy: +3 Röntgen",tgHomeDesc:"Schnellstart vom Startbildschirm",tgHomeBtn:"Hinzufügen",tgRemindBtn:"Morgen erinnern (+1 Röntgen)",tgRemindEnabledToast:"Erinnerungen aktiv! +1 Röntgen",tgHomeAddedToast:"Verknüpfung erstellt: +3 Röntgen!",dailyBoxTitle:"Tagespaket",dailyBoxDesc:"Heute dasselbe Paket für alle",dailyBoxOpenBtn:"Öffnen",dailyBoxDoneTitle:"Tagespaket fertig",dailyBoxResultSub:"Teile dein Ergebnis ohne Spoiler",dailyBoxCopyBtn:"Kopieren",dailyBoxCopiedToast:"Ergebnis kopiert!",dailyBoxBusyToast:"Beende zuerst das aktuelle Paket",dailyBoxStreakBadge:"Serie",dailyBoxStreakReward:"Serien-Bonus",dayShortSuffix:"T",dailyBoxTomorrowHint:"Morgen",duelCardTitle:"Duell",duelCardDesc:"Dasselbe Paket für zwei. Link in den Chat senden!",duelCardBtn:"Duell",duelCardEmpty:"Für heute fertig (3/3)",duelInviteTitle:"Herausforderung",duelInviteSub:"Öffne genau dasselbe Paket und schlag den Gewinn!",duelInviteTarget:"Zielwert",duelInviteAccept:"Gratis öffnen",duelResultNewTitle:"Duell bereit",duelResultWinTitle:"Gewonnen!",duelResultTieTitle:"Unentschieden!",duelResultLossTitle:"Knapp vorbei!",duelResultYou:"Du",duelResultFriend:"Freund",duelResultNewSub:"Schick den Link - dein Freund bekommt dieselben 3 Funde",duelResultWinBonus:"Sieg-Bonus",duelShareBtn:"Herausfordern",duelRematchBtn:"Neues Duell",duelDoneToast:"Dieses Duell hast du schon gespielt",webDemoDoneTitle:"Demo beendet (5/5)",webDemoDoneDesc:"Du hast alle 5 Demo-Pakete in der Garage geöffnet. Vollversion gratis in Telegram: alle 5 Orte, Goldkisten, Tresore, Auktionen und +2 Röntgen.",webDemoOpenTgBtn:"Gratis in Telegram spielen (+2)",webDemoLookAroundBtn:"Umsehen",webDemoShopTitle:"Vollversion in Telegram",webDemoShopDesc:"Alle 5 Orte und Goldkisten gratis (+2 Röntgen)",adUnavailable:"Werbung gerade nicht verfügbar",shortcutBtn:"Verknüpfung",favoriteBtn:"Favoriten",shortcutAddedToast:"Verknüpfung erstellt! +2 Röntgen",favoriteAddedToast:"Zu Favoriten hinzugefügt!",missionFirstUnbox:"Öffne dein erstes Paket",missionFirstAuction:"Verkaufe einen Fund per Auktion",missionFirstXray:"Scanne ein Paket mit Röntgen",missionFirstUpgrade:"Kaufe deinen 1. Lager-Ausbau",missionFirstMuseum:"Entdecke 5 Museums-Exponate",missionUnlockPickup:"Schalte Paketfiliale frei",missionCrackHeavy:"Öffne eine Zollkiste oder einen Tresor",missionMuseumFive:"Entdecke 10 Museums-Exponate",missionClaimedToast:"Ziel erreicht!"},fr:{gameTitle:"Colis Perdus",tabWarehouse:"Entrepôt",tabMuseum:"Musée",tabUpgrades:"Améliorer",tabLocations:"Carte",buyParcel:"Acheter",openParcelFree:"Ouvrir",skipParcel:"Passer",xrayScan:"Rayon X",xrayRefillAd:"Pub +3",xrayRefillDesc:"Ajoute +3 charges de Rayon X avec une courte pub",adBadge:"Pub",shakeHint:"Touche le colis pour le secouer",shakeHintDesktop:"Clique sur le colis pour le secouer",firstBoxHint:"Touche pour ouvrir ton colis GRATUIT !",firstBoxHintDesktop:"Clique pour ouvrir ton colis GRATUIT !",goldenBoxHint:"Touche la Boîte Dorée !",goldenBoxHintDesktop:"Clique sur la Boîte Dorée !",weightUnit:"kg",secUnit:"s",numThousandShort:"k",numMillionShort:"M",customsBayPlate:"QUAI-04",tapeLabelFragile:"FRAGILE",tapeLabelSale:"SOLDE",tapeLabelOk:"OK",stepUnbox:"Ouverture",stepRestore:"Nettoyage",stepTrade:"Comptoir",goldenShort:"Boîte Dorée",goldenShortAd:"Boîte Dorée • Pub",marketFair:"Prix juste",rattleGlass:"Bruit de verre !",rattleMetal:"Son métallique lourd !",rattleTicking:"Tic-tac dedans !",rattleRustle:"Léger froissement...",rattleMystery:"Drôle de bourdonnement...",tutCut:"Glisse ou clique sur le ruban !",tutCutTouch:"Glisse ton doigt sur le ruban !",swipeToCut:"Glisse ou clique le ruban",swipeToCutTouch:"Glisse sur le ruban",unboxSuitcase:"Clique ou tire les boucles",unboxSuitcaseTouch:"Tire ou touche les boucles",unboxCustoms:"Clique ou tire les loquets",unboxCustomsTouch:"Tire ou touche les loquets",unboxSafe:"Tourne ou clique le cadran",unboxSafeTouch:"Tourne ou touche le cadran",unboxedTitle:"Trouvé dedans :",scrubTitle:"À nettoyer",scrubHint:"Frotte la poussière et la rouille !",scrubDone:"Comme neuf !",rarityUpgraded:"Rareté augmentée !",skipScrub:"Laisser tel quel",continueBtn:"Au comptoir",restoreHintSpray:"Vaporise les croûtes tenaces !",restoreHintPolish:"Lustre à 100% pour le prix max !",restoreMysteryItem:"Objet mystère",restoreToolSpray:"Spray",restoreToolSponge:"Éponge",restoreToolMicrofiber:"Microfibre",restoreToolPolisher:"Polisseuse",restoreGradeClean:"Propre",restoreGradePerfect:"Parfait",restoreTakeClean:"Prendre",restoreAutoClean:"Auto-nettoyage",restoreAutoCleanAd:"Parfait · Vidéo",authenticTag:"Original",sellNow:"Vendre",raisePrice:"+20% prix",tellLegend:"Légende +35%",vipAuction:"Enchères VIP",vipAuctionAd:"Enchères • Pub",toMuseum:"Au musée",inMuseum:"Au musée",museumAutoAddedOne:"Nouvel objet au Musée !",museumAutoAddedMany:"{n} nouveaux objets au Musée !",patience:"Patience",favoriteBonus:"Adore ça !",callBackAd:"Rappeler",nextItem:"Suivant",sellCheap:"Vente rapide",auctionTitle:"ENCHÈRES",auctionEndsIn:"Fin dans",auctionLeading:"Meilleure offre",auctionSold:"VENDU !",museumTitle:"Musée des collections",museumAll:"Toutes",museumSetReward:"Salle complète : {pct} sur ventes",museumMasterpiece:"Chef-d'oeuvre",museumCollectedTag:"Au musée",museumLockedTag:"Non trouvé",museumItemBonus:"+1% sur toutes les ventes à vie",museumHintCommon:"Trouvable dans tous les colis dès le début.",museumHintMid:"Plus fréquent en valises, caisses douane et avec Chance.",museumHintHigh:"Dans les coffres blindés, Boîtes Dorées et zones avancées.",upgradesTitle:"Améliorations",levelShort:"Niv.",maxLevel:"MAX",locationsTitle:"Carte des lieux",locActive:"Actif",locSelect:"Aller",locLockedPrev:"Débloquer d'abord :",dailyTitle:"Bonus quotidiens",dailySubtitle:"Boîte Dorée offerte au Jour 7 !",dailyTodayTag:"Aujourd'hui",dailyNextIn:"Prochain dans",dailyVipShort:"Boîte Dorée",dayLabel:"Jour",claimBtn:"Prendre",claimedToday:"Déjà récupéré !",offlineTitle:"Gains des gérants",offlineDesc:"Pendant ton absence, l'entrepôt a gagné :",collectNormal:"Prendre",collectDoubleAd:"Prendre ×2",auctionDoubleAd:"Prendre ×2",leaderboardTitle:"Classement",leaderboardEmpty:"Aucun score. Sois le premier !",leaderboardSignInHint:"Connecte-toi pour sauvegarder et entrer au classement",signInBtn:"Connexion",shopTitle:"Boutique",iapNoAdsTitle:"Sans pub",iapNoAdsDesc:"Supprime les pubs entre colis à vie",iapXrayTitle:"Rayon X illimité",iapXrayDesc:"Scans Rayon X illimités à vie",iapMasterPassTitle:"Pass Maître",iapMasterPassDesc:"Auto-nettoyage, plus de bonus rareté, +1 tour",iapVipPassTitle:"Pass VIP",iapVipPassDesc:"+25% ventes, gains ×2, plus de Boîtes Dorées",iapPackBoostTitle:"Pack Boost",iapPackBoostDesc:"+8 Rayons X et +25% sur les ventes (10 min)",iapPackBoostBadge:"Top",iapPackGoldenTitle:"Pack Or",iapPackGoldenDesc:"Boîte Dorée (Épique+), +10 Rayons X, +25% (15 min)",iapPackGoldenBadge:"Épique+",iapTycoonBundleTitle:"Pack Magnat",iapTycoonBundleDesc:"Les 4 pass permanents dans un pack",iapBundleBadge:"Offre",purchased:"Acquis",goldenBanner:"BOÎTE DORÉE ! Gratuite !",notEnoughCoins:"Pas assez de pièces !",freeGoldenBadge:"GRATUIT",itemCounter:"Objet",estValue:"Valeur",closeBtn:"Fermer",newCollectionItem:"NOUVEAU AU MUSÉE !",dealClosed:"Affaire conclue !",legendSuccess:"Légende réussie ! +35%",legendFail:"Il n'y a pas cru...",soundOn:"Son activé",soundOff:"Son coupé",netWorth:"Fortune",playerYou:"TOI",playerGuest:"Joueur",xrayNewShort:"NOUVEAU",xrayVerdictProfit:"Rentable",xrayVerdictFair:"Neutre",xrayVerdictRisk:"Risqué",hiddenStashFound:"Billets cachés :",charismaShieldSaved:"Charisme a sauvé la patience !",charismaShieldHint:"1er échec sans perte de patience",managerShiftToast:"Paie des gérants :",expressPityToast:"Caisse d'élite sur le tapis !",shopSecFreeTask:"Mission gratuite",shopSecQuickPacks:"Packs rapides",shopSecBonuses:"Bonus gratuits",shopSecPremium:"Premium",shopTaskGo:"Ouvrir",shopTaskClaim:"Prendre",shopTaskDone:"Fait",shopTaskToast:"Récompense de mission",shopTaskRewardGolden:"Boîte Dorée (Épique+)",starterOfferTitle:"Boost de départ",starterOfferSub:"Super départ ! Accélère ta chasse aux objets rares :",starterOfferBadge:"Départ",starterOfferOrFree:"Ou récupère gratuitement :",starterOfferLater:"Plus tard",shopTicketTitle:"Ticket d'enchères",shopTicketDesc:"Enchères gratuites sur un objet + 10% départ",shopHappyHourTitle:"Happy Hour",shopHappyHourDesc:"+25% sur toutes les ventes pendant 3 min",shopHappyHourDuration:"+3 min",tgShareBtn:"Partager",tgShareInviteTitle:"Inviter",tgShareInviteDescBonus:"+2 Rayons X pour toi et ton ami",tgShareInviteDesc:"Ton ami reçoit +2 Rayons X via ton lien",tgInviteWelcomeToast:"Bonus d'invitation !",tgStoryBtn:"Story",tgStoryTitle:"Story",tgStoryDescBonus:"Publie en Story : +2 Rayons X",tgStoryDesc:"Partage le jeu en Story Telegram",tgStoryWidgetName:"Jouer",tgHomeTitle:"Raccourci",tgHomeDescBonus:"Icône sur l'écran : +3 Rayons X",tgHomeDesc:"Accès rapide depuis l'écran d'accueil",tgHomeBtn:"Ajouter",tgRemindBtn:"Rappel demain (+1 Rayon X)",tgRemindEnabledToast:"Rappels activés ! +1 Rayon X",tgHomeAddedToast:"Raccourci ajouté : +3 Rayons X !",dailyBoxTitle:"Colis du jour",dailyBoxDesc:"Même colis pour tous",dailyBoxOpenBtn:"Ouvrir",dailyBoxDoneTitle:"Colis du jour ouvert",dailyBoxResultSub:"Partage ton score sans spoiler",dailyBoxCopyBtn:"Copier",dailyBoxCopiedToast:"Score copié !",dailyBoxBusyToast:"Termine d'abord le colis en cours",dailyBoxStreakBadge:"Série",dailyBoxStreakReward:"Bonus de série",dayShortSuffix:"j",dailyBoxTomorrowHint:"Demain",duelCardTitle:"Duel",duelCardDesc:"Même colis pour deux. Envoie le lien !",duelCardBtn:"Défier",duelCardEmpty:"Fini pour aujourd'hui (3/3)",duelInviteTitle:"Défi d'un ami",duelInviteSub:"Ouvre le même colis et fais un meilleur score !",duelInviteTarget:"Score à battre",duelInviteAccept:"Ouvrir gratuit",duelResultNewTitle:"Duel prêt",duelResultWinTitle:"Victoire !",duelResultTieTitle:"Égalité !",duelResultLossTitle:"Presque !",duelResultYou:"Toi",duelResultFriend:"Ami",duelResultNewSub:"Envoie ce lien - ton ami aura les mêmes 3 objets",duelResultWinBonus:"Bonus victoire",duelShareBtn:"Défier un ami",duelRematchBtn:"Nouveau duel",duelDoneToast:"Tu as déjà joué ce duel",webDemoDoneTitle:"Démo terminée (5/5)",webDemoDoneDesc:"Tu as ouvert les 5 colis démo du Garage. Continue gratuit sur Telegram : 5 lieux, Boîtes Dorées, coffres, enchères et +2 Rayons X.",webDemoOpenTgBtn:"Jouer sur Telegram (+2 Rayons X)",webDemoLookAroundBtn:"Explorer",webDemoShopTitle:"Jeu complet sur Telegram",webDemoShopDesc:"5 lieux et Boîtes Dorées gratuits (+2 Rayons X)",adUnavailable:"Pub indisponible pour le moment",shortcutBtn:"Raccourci",favoriteBtn:"Favoris",shortcutAddedToast:"Raccourci ajouté ! +2 Rayons X",favoriteAddedToast:"Ajouté aux favoris !",missionFirstUnbox:"Ouvre ton premier colis",missionFirstAuction:"Vends un objet aux enchères",missionFirstXray:"Scanne un colis au Rayon X",missionFirstUpgrade:"Achète ta 1re amélioration",missionFirstMuseum:"Trouve 5 objets du Musée",missionUnlockPickup:"Débloque Point Relais",missionCrackHeavy:"Ouvre une Caisse Douane ou un Coffre",missionMuseumFive:"Trouve 10 objets du Musée",missionClaimedToast:"Objectif atteint !"},pt:{gameTitle:"Pacotes Perdidos",tabWarehouse:"Galpão",tabMuseum:"Museu",tabUpgrades:"Melhorias",tabLocations:"Mapa",buyParcel:"Comprar",openParcelFree:"Abrir",skipParcel:"Pular",xrayScan:"Raio-X",xrayRefillAd:"Anúncio +3",xrayRefillDesc:"Ganha +3 cargas de Raio-X assistindo um vídeo curto",adBadge:"Vídeo",shakeHint:"Toque no pacote para sacudir",shakeHintDesktop:"Clique no pacote para sacudir",firstBoxHint:"Toque para abrir sua caixa GRÁTIS!",firstBoxHintDesktop:"Clique para abrir sua caixa GRÁTIS!",goldenBoxHint:"Toque na Caixa Dourada!",goldenBoxHintDesktop:"Clique na Caixa Dourada!",weightUnit:"kg",secUnit:"s",numThousandShort:"mil",numMillionShort:"M",customsBayPlate:"DOCA-04",tapeLabelFragile:"FRÁGIL",tapeLabelSale:"OFERTA",tapeLabelOk:"OK",stepUnbox:"Abrir",stepRestore:"Limpar",stepTrade:"Balcão",goldenShort:"Caixa Dourada",goldenShortAd:"Caixa Dourada • Vídeo",marketFair:"Preço justo",rattleGlass:"Barulho de vidro!",rattleMetal:"Som de metal pesado!",rattleTicking:"Tique-taque lá dentro!",rattleRustle:"Barulho leve...",rattleMystery:"Zumbido estranho...",tutCut:"Arraste ou clique na fita para cortar!",tutCutTouch:"Deslize o dedo na fita para cortar!",swipeToCut:"Arraste ou clique na fita",swipeToCutTouch:"Deslize na fita",unboxSuitcase:"Clique ou puxe as fivelas",unboxSuitcaseTouch:"Puxe ou toque nas fivelas",unboxCustoms:"Clique ou puxe as travas",unboxCustomsTouch:"Puxe ou toque nas travas",unboxSafe:"Gire ou clique no segredo",unboxSafeTouch:"Gire ou toque no segredo",unboxedTitle:"Achado dentro:",scrubTitle:"Para limpar",scrubHint:"Tire a poeira e a ferrugem!",scrubDone:"Brilhando como novo!",rarityUpgraded:"Raridade aumentada!",skipScrub:"Deixar assim",continueBtn:"Ao balcão",restoreHintSpray:"Borrife spray nas crostas!",restoreHintPolish:"Lustre até 100% para o preço máximo!",restoreMysteryItem:"Item misterioso",restoreToolSpray:"Spray",restoreToolSponge:"Esponja",restoreToolMicrofiber:"Microfibra",restoreToolPolisher:"Polidor",restoreGradeClean:"Limpo",restoreGradePerfect:"Perfeito",restoreTakeClean:"Pegar",restoreAutoClean:"Auto-limpar",restoreAutoCleanAd:"Perfeito · Vídeo",authenticTag:"Original",sellNow:"Vender por",raisePrice:"+20% preço",tellLegend:"Lenda +35%",vipAuction:"Leilão VIP",vipAuctionAd:"Leilão • Vídeo",toMuseum:"Ao museu",inMuseum:"No museu",museumAutoAddedOne:"Novo item no Museu!",museumAutoAddedMany:"{n} novos itens no Museu!",patience:"Paciência",favoriteBonus:"Adora isso!",callBackAd:"Chamar",nextItem:"Próximo",sellCheap:"Venda rápida",auctionTitle:"LEILÃO",auctionEndsIn:"Martelo em",auctionLeading:"Maior lance",auctionSold:"VENDIDO!",museumTitle:"Museu de coleções",museumAll:"Todas",museumSetReward:"Sala completa: {pct} nas vendas",museumMasterpiece:"Obra-prima",museumCollectedTag:"No museu",museumLockedTag:"Não achado",museumItemBonus:"+1% em todas as vendas para sempre",museumHintCommon:"Aparece em qualquer pacote desde o início.",museumHintMid:"Mais comum em malas, caixas aduaneiras e com Sorte.",museumHintHigh:"Em cofres blindados, Caixas Douradas e zonas altas.",upgradesTitle:"Melhorias do galpão",levelShort:"Nv.",maxLevel:"MÁX",locationsTitle:"Mapa de locais",locActive:"Ativo",locSelect:"Ir",locLockedPrev:"Desbloqueie antes:",dailyTitle:"Bônus diários",dailySubtitle:"Caixa Dourada grátis no Dia 7!",dailyTodayTag:"Hoje",dailyNextIn:"Próximo em",dailyVipShort:"Caixa Dourada",dayLabel:"Dia",claimBtn:"Resgatar",claimedToday:"Já resgatado!",offlineTitle:"Ganhos dos gerentes",offlineDesc:"Enquanto você esteve fora, o galpão lucrou:",collectNormal:"Coletar",collectDoubleAd:"Pegar ×2",auctionDoubleAd:"Pegar ×2",leaderboardTitle:"Ranking",leaderboardEmpty:"Ainda vazio. Seja o primeiro!",leaderboardSignInHint:"Entre para salvar seu progresso e entrar no ranking",signInBtn:"Entrar",shopTitle:"Loja",iapNoAdsTitle:"Sem anúncios",iapNoAdsDesc:"Remove anúncios entre caixas para sempre",iapXrayTitle:"Raio-X infinito",iapXrayDesc:"Scans de Raio-X infinitos para sempre",iapMasterPassTitle:"Passe Mestre",iapMasterPassDesc:"Auto-limpeza, mais upgrades de raridade e +1 rodada",iapVipPassTitle:"Passe VIP",iapVipPassDesc:"+25% vendas, lucro ×2, mais Caixas Douradas",iapPackBoostTitle:"Pacote Boost",iapPackBoostDesc:"+8 Raios-X e +25% nas vendas (10 min)",iapPackBoostBadge:"Top",iapPackGoldenTitle:"Pacote Ouro",iapPackGoldenDesc:"Caixa Dourada (Épico+), +10 Raios-X, +25% (15 min)",iapPackGoldenBadge:"Épico+",iapTycoonBundleTitle:"Pacote Magnata",iapTycoonBundleDesc:"Todos os 4 passes permanentes em um pacote",iapBundleBadge:"Oferta",purchased:"Comprado",goldenBanner:"CAIXA DOURADA! Grátis!",notEnoughCoins:"Moedas insuficientes!",freeGoldenBadge:"GRÁTIS",itemCounter:"Item",estValue:"Valor",closeBtn:"Fechar",newCollectionItem:"NOVO NO MUSEU!",dealClosed:"Negócio fechado!",legendSuccess:"A lenda colou! +35%",legendFail:"Não caiu na história...",soundOn:"Som ligado",soundOff:"Som mudo",netWorth:"Patrimônio",playerYou:"VOCÊ",playerGuest:"Jogador",xrayNewShort:"NOVO",xrayVerdictProfit:"Lucro",xrayVerdictFair:"Empate",xrayVerdictRisk:"Risco",hiddenStashFound:"Dinheiro escondido:",charismaShieldSaved:"Carisma salvou a paciência!",charismaShieldHint:"1ª falha não gasta paciência",managerShiftToast:"Turno dos gerentes:",expressPityToast:"Caixa elite na esteira!",shopSecFreeTask:"Tarefa grátis",shopSecQuickPacks:"Pacotes rápidos",shopSecBonuses:"Bônus grátis",shopSecPremium:"Premium",shopTaskGo:"Abrir",shopTaskClaim:"Pegar",shopTaskDone:"Feito",shopTaskToast:"Prêmio da tarefa",shopTaskRewardGolden:"Caixa Dourada (Épico+)",starterOfferTitle:"Impulso inicial",starterOfferSub:"Ótimo começo! Acelere sua caça a itens raros:",starterOfferBadge:"Início",starterOfferOrFree:"Ou pegue grátis:",starterOfferLater:"Depois",shopTicketTitle:"Ticket de leilão",shopTicketDesc:"Leilão grátis em qualquer item + 10% inicial",shopHappyHourTitle:"Happy Hour",shopHappyHourDesc:"+25% em todas as vendas por 3 minutos",shopHappyHourDuration:"+3 min",tgShareBtn:"Enviar",tgShareInviteTitle:"Convidar",tgShareInviteDescBonus:"+2 Raios-X para você e seu amigo",tgShareInviteDesc:"Seu amigo ganha +2 Raios-X pelo seu link",tgInviteWelcomeToast:"Bônus de convite!",tgStoryBtn:"Story",tgStoryTitle:"Story",tgStoryDescBonus:"Poste nos Stories: +2 Raios-X",tgStoryDesc:"Compartilhe nos Stories do Telegram",tgStoryWidgetName:"Jogar",tgHomeTitle:"Atalho",tgHomeDescBonus:"Ícone no celular: +3 Raios-X",tgHomeDesc:"Acesso rápido na tela inicial",tgHomeBtn:"Adicionar",tgRemindBtn:"Lembrar amanhã (+1 Raio-X)",tgRemindEnabledToast:"Lembretes ativados! +1 Raio-X",tgHomeAddedToast:"Atalho criado: +3 Raios-X!",dailyBoxTitle:"Caixa do dia",dailyBoxDesc:"Mesma caixa para todos",dailyBoxOpenBtn:"Abrir",dailyBoxDoneTitle:"Caixa do dia aberta",dailyBoxResultSub:"Compartilhe seu resultado sem spoilers",dailyBoxCopyBtn:"Copiar",dailyBoxCopiedToast:"Resultado copiado!",dailyBoxBusyToast:"Termine o pacote atual primeiro",dailyBoxStreakBadge:"Sequência",dailyBoxStreakReward:"Bônus de sequência",dayShortSuffix:"d",dailyBoxTomorrowHint:"Amanhã",duelCardTitle:"Duelo",duelCardDesc:"Mesma caixa para dois. Mande o link!",duelCardBtn:"Desafiar",duelCardEmpty:"Feito por hoje (3/3)",duelInviteTitle:"Desafio de amigo",duelInviteSub:"Abra a mesma caixa e lucre mais que ele!",duelInviteTarget:"Meta do amigo",duelInviteAccept:"Abrir grátis",duelResultNewTitle:"Duelo pronto",duelResultWinTitle:"Você venceu!",duelResultTieTitle:"Empate!",duelResultLossTitle:"Quase lá!",duelResultYou:"Você",duelResultFriend:"Amigo",duelResultNewSub:"Mande no chat - seu amigo recebe os mesmos 3 itens",duelResultWinBonus:"Bônus de vitória",duelShareBtn:"Desafiar amigo",duelRematchBtn:"Novo duelo",duelDoneToast:"Você já jogou este duelo",webDemoDoneTitle:"Demo concluída (5/5)",webDemoDoneDesc:"Você abriu as 5 caixas demo na Garagem. Continue grátis no Telegram: 5 locais, Caixas Douradas, cofres, leilões e +2 Raios-X.",webDemoOpenTgBtn:"Jogar no Telegram (+2 Raios-X)",webDemoLookAroundBtn:"Explorar",webDemoShopTitle:"Jogo completo no Telegram",webDemoShopDesc:"5 locais e Caixas Douradas grátis (+2 Raios-X)",adUnavailable:"Anúncio indisponível agora",shortcutBtn:"Atalho",favoriteBtn:"Favorito",shortcutAddedToast:"Atalho criado! +2 Raios-X",favoriteAddedToast:"Adicionado aos favoritos!",missionFirstUnbox:"Abra seu primeiro pacote",missionFirstAuction:"Venda um item no leilão",missionFirstXray:"Escaneie um pacote com Raio-X",missionFirstUpgrade:"Compre sua 1ª melhoria",missionFirstMuseum:"Encontre 5 itens do Museu",missionUnlockPickup:"Desbloqueie Ponto de Retirada",missionCrackHeavy:"Abra uma Caixa Aduaneira ou Cofre",missionMuseumFive:"Encontre 10 itens do Museu",missionClaimedToast:"Meta concluída!"}};let ae="en";function Mr(e){ae=e,document.documentElement.lang=e,document.title=St.en.gameTitle}function vr(){return ae}function D(e){return St[ae][e]??St.en[e]??e}function _e(e){return e[ae]??e.en??e.ru}function Pr(){return ae==="en"?".":","}function di(e,t){const i=e.toFixed(t);return ae==="en"?i:i.replace(".",",")}function Ct(e,t){const i=e.toFixed(t).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"");return ae==="en"?i:i.replace(".",",")}function de(e){const t=Math.max(0,Math.round(e)),i=ae==="en"?"":" ";if(t>=1e6)return`${Ct(t/1e6,2)}${i}${D("numMillionShort")} ₵`;if(t>=1e5)return`${Ct(t/1e3,1)}${i}${D("numThousandShort")} ₵`;const r=ae==="en"?",":" ";return`${t.toString().replace(/\B(?=(\d{3})+(?!\d))/g,r)} ₵`}function ea(){return"??? ₵"}function ft(e,t=0){return`${t>0?di(e,t):String(Math.round(e))} ${D("secUnit")}`}function Tt(e,t=!1){const i=t?D("weightUnit").toUpperCase():D("weightUnit");return`${di(e,1)} ${i}`}function Ar(e,t){const i=Math.abs(e),r=Number.isInteger(i)?String(i):Ct(i,1),o=e<0?"-":t?.signed&&e>0?"+":"";return ae==="tr"?`${o}%${r}`:`${o}${r}%`}function ta(e){return ae==="ru"||ae==="es"||ae==="fr"?`«${e}»`:ae==="de"?`„${e}“`:`“${e}”`}const ci={xs:14,sm:16,md:20,lg:23,xl:28,hero:42},S="#2B1B12",Ce="#FFFDF6",tt="#FFF3D6",it="#E6CFA6",Br="#C49A6C",Dr="#C2AD94",W="#FFE44D",We="#FFAD14",Ke="#C77406",we="#42E879",Te="#16BA52",J="#45CCFF",Ht="#0A92E6",Fr="#14334C",Be="#FF5E7E",ze="#E6224C",$e="#FF9438",_t="#B06EFF",Lr="#CFA3FF",Rr="#F8C280",Er="#F2AA61",Hr="#E08F44",Gt="#F7C196",kt="#362A24",L="2.3",I="1.9",hi={ruble:`
    <circle cx="16" cy="16" r="11.5" fill="${W}" stroke="${S}" stroke-width="${L}"/>
    <circle cx="16" cy="16" r="8.2" fill="${We}"/>
    <path d="M19.2 13.0 A4.3 4.3 0 1 0 19.2 19.0 M16 10.2 V21.8" fill="none" stroke="${S}" stroke-width="2.1"/>
  `,gift:`
    <path d="M16 9.8 C12.4 4.8 8.6 6.2 10.4 9.8 Z" fill="${W}" stroke="${S}" stroke-width="${I}"/>
    <path d="M16 9.8 C19.6 4.8 23.4 6.2 21.6 9.8 Z" fill="${W}" stroke="${S}" stroke-width="${I}"/>
    <rect x="6.5" y="14.2" width="19" height="12.3" rx="3" fill="${Be}"/>
    <rect x="13.8" y="14.2" width="4.4" height="12.3" fill="${W}"/>
    <rect x="6.5" y="14.2" width="19" height="12.3" rx="3" fill="none" stroke="${S}" stroke-width="${L}"/>
    <rect x="4.8" y="9.8" width="22.4" height="4.8" rx="2.2" fill="${ze}"/>
    <rect x="13.8" y="9.8" width="4.4" height="4.8" fill="${W}"/>
    <rect x="4.8" y="9.8" width="22.4" height="4.8" rx="2.2" fill="none" stroke="${S}" stroke-width="${L}"/>
  `,trophy:`
    <path d="M9.5 8 H6 C6 12.2 7.5 14.8 10.6 15.3 M22.5 8 H26 C26 12.2 24.5 14.8 21.4 15.3" fill="none" stroke="${S}" stroke-width="${L}"/>
    <path d="M9.5 5.5 H22.5 V12 C22.5 16.1 19.7 19 16 19 C12.3 19 9.5 16.1 9.5 12 Z" fill="${W}" stroke="${S}" stroke-width="${L}"/>
    <rect x="13.8" y="19" width="4.4" height="4.2" fill="${We}" stroke="${S}" stroke-width="${I}"/>
    <rect x="10" y="23.2" width="12" height="3.8" rx="1.8" fill="${$e}" stroke="${S}" stroke-width="${L}"/>
  `,shop:`
    <polygon points="9.6,11 26.5,11 24.2,19.5 11.4,19.5" fill="${J}"/>
    <line x1="11.2" y1="15.2" x2="24.6" y2="15.2" stroke="${Ht}" stroke-width="2.2"/>
    <polygon points="9.6,11 26.5,11 24.2,19.5 11.4,19.5" fill="none" stroke="${S}" stroke-width="${L}"/>
    <path d="M4.8 7.5 H8.8 L11.4 19.5 H24.2" fill="none" stroke="${S}" stroke-width="${L}"/>
    <circle cx="13" cy="24.5" r="2.3" fill="${W}" stroke="${S}" stroke-width="${I}"/>
    <circle cx="22.2" cy="24.5" r="2.3" fill="${W}" stroke="${S}" stroke-width="${I}"/>
  `,soundOn:`
    <path d="M5.2 12.2 H10.2 L16.8 7 V25 L10.2 19.8 H5.2 Z" fill="${we}" stroke="${S}" stroke-width="${L}"/>
    <path d="M21 11.8 C23.2 14 23.2 18 21 20.2" fill="none" stroke="${Te}" stroke-width="${L}"/>
    <path d="M24.6 8.8 C27.6 12.3 27.6 19.7 24.6 23.2" fill="none" stroke="${Te}" stroke-width="${L}"/>
  `,soundOff:`
    <path d="M5.2 12.2 H10.2 L16.8 7 V25 L10.2 19.8 H5.2 Z" fill="${Dr}" stroke="${S}" stroke-width="${L}"/>
    <path d="M21 12.5 L27 19.5 M27 12.5 L21 19.5" stroke="${ze}" stroke-width="2.6"/>
  `,skip:`
    <polygon points="6,8 16.5,16 6,24" fill="${We}" stroke="${S}" stroke-width="${L}"/>
    <polygon points="15.5,8 26,16 15.5,24" fill="${W}" stroke="${S}" stroke-width="${L}"/>
  `,xray:`
    <rect x="4.5" y="6.5" width="23" height="19" rx="5" fill="${J}" stroke="${S}" stroke-width="${L}"/>
    <circle cx="16" cy="16" r="5.8" fill="${Fr}" stroke="${S}" stroke-width="${I}"/>
    <line x1="8.6" y1="16" x2="23.4" y2="16" stroke="${J}" stroke-width="2.1"/>
    <circle cx="16" cy="16" r="2.2" fill="${W}" stroke="${S}" stroke-width="1.2"/>
  `,parcel:`
    <polygon points="16,5 26,10.5 16,16 6,10.5" fill="${Rr}"/>
    <polygon points="6,10.5 16,16 16,27 6,21.5" fill="${Er}"/>
    <polygon points="16,16 26,10.5 26,21.5 16,27" fill="${Hr}"/>
    <polygon points="9.5,8.58 12.5,6.92 22.5,12.42 22.5,17.92 19.5,19.58 19.5,14.08" fill="${W}"/>
    <polygon points="16,5 26,10.5 26,21.5 16,27 6,21.5 6,10.5" fill="none" stroke="${S}" stroke-width="${L}"/>
    <path d="M6 10.5 L16 16 L26 10.5 M16 16 V27" fill="none" stroke="${S}" stroke-width="${I}"/>
  `,museum:`
    <rect x="7" y="11" width="18" height="11.5" fill="${Br}"/>
    <polygon points="16,5 27.5,11 4.5,11" fill="${$e}" stroke="${S}" stroke-width="${L}"/>
    <rect x="7" y="11" width="4.4" height="11.5" fill="${it}" stroke="${S}" stroke-width="${I}"/>
    <rect x="13.8" y="11" width="4.4" height="11.5" fill="${it}" stroke="${S}" stroke-width="${I}"/>
    <rect x="20.6" y="11" width="4.4" height="11.5" fill="${it}" stroke="${S}" stroke-width="${I}"/>
    <rect x="4.5" y="22.5" width="23" height="4.5" rx="2" fill="${We}" stroke="${S}" stroke-width="${L}"/>
  `,upgrade:`
    <path d="M16 5 L26 15 H21 V26 H11 V15 H6 Z" fill="${we}"/>
    <path d="M11 22 H21 V26 H11 Z" fill="${Te}"/>
    <path d="M16 5 L26 15 H21 V26 H11 V15 H6 Z" fill="none" stroke="${S}" stroke-width="${L}"/>
  `,map:`
    <polygon points="5,7.8 12.2,5.6 12.2,23.8 5,26" fill="${we}"/>
    <polygon points="12.2,5.6 19.8,8.2 19.8,26.4 12.2,23.8" fill="${J}"/>
    <polygon points="19.8,8.2 27,6 27,24.2 19.8,26.4" fill="${Te}"/>
    <polygon points="5,7.8 12.2,5.6 19.8,8.2 27,6 27,24.2 19.8,26.4 12.2,23.8 5,26" fill="none" stroke="${S}" stroke-width="${L}"/>
    <line x1="12.2" y1="5.6" x2="12.2" y2="23.8" stroke="${S}" stroke-width="${I}"/>
    <line x1="19.8" y1="8.2" x2="19.8" y2="26.4" stroke="${S}" stroke-width="${I}"/>
    <circle cx="16" cy="14.8" r="3.6" fill="${ze}" stroke="${S}" stroke-width="${I}"/>
  `,tap:`
    <path d="M9.5 11.2 C9.5 7.4 13 5 16.5 5.4" fill="none" stroke="${$e}" stroke-width="2.3"/>
    <path d="M19.8 6.4 C21.8 7.5 22.8 9.4 22.6 11.6" fill="none" stroke="${$e}" stroke-width="2.3"/>
    <path d="M12.5 13 V20.8 C12.5 24.2 14.8 26.5 18 26.5 H20.2 C22.8 26.5 24.5 24.5 24.5 21.4 V16.8 C24.5 15.2 22.8 14.8 22 15.8 V14.5 C22 13.1 20.2 13.1 19.5 14.4 V13.5 C19.5 12.2 17.6 12.2 17 13.5 V10.2 C17 8.4 12.5 8.4 12.5 10.2 Z" fill="${Gt}" stroke="${S}" stroke-width="${L}"/>
  `,soundWave:`
    <path d="M5.5 12.2 H10.5 L16.8 7 V25 L10.5 19.8 H5.5 Z" fill="${W}" stroke="${S}" stroke-width="${L}"/>
    <path d="M21 11.8 C23.2 14 23.2 18 21 20.2" fill="none" stroke="${$e}" stroke-width="${L}"/>
    <path d="M24.6 8.8 C27.6 12.3 27.6 19.7 24.6 23.2" fill="none" stroke="${We}" stroke-width="${L}"/>
  `,sparkle:`
    <path d="M16 4.5 L19.2 12.8 L27.5 16 L19.2 19.2 L16 27.5 L12.8 19.2 L4.5 16 L12.8 12.8 Z" fill="${W}" stroke="${S}" stroke-width="${L}"/>
  `,star:`
    <polygon points="16,4.8 19.4,11.8 27,12.8 21.5,18.2 22.8,25.8 16,22.1 9.2,25.8 10.5,18.2 5,12.8 12.6,11.8" fill="${W}" stroke="${S}" stroke-width="${L}"/>
  `,heart:`
    <path d="M16 26.2 C16 26.2 5.2 19.3 5.2 11.8 C5.2 7.8 8.3 5.5 11.6 5.5 C13.8 5.5 15.3 6.8 16 8.3 C16.7 6.8 18.2 5.5 20.4 5.5 C23.7 5.5 26.8 7.8 26.8 11.8 C26.8 19.3 16 26.2 16 26.2 Z" fill="${Be}" stroke="${S}" stroke-width="${L}"/>
  `,trendUp:`
    <path d="M5.5 23.5 L12.5 15.8 L17 19 L25 10" fill="none" stroke="${S}" stroke-width="5.2"/>
    <polyline points="18.5,9.5 25.5,9.5 25.5,16.5" fill="none" stroke="${S}" stroke-width="5.2"/>
    <path d="M5.5 23.5 L12.5 15.8 L17 19 L25 10" fill="none" stroke="${we}" stroke-width="2.4"/>
    <polyline points="18.5,9.5 25.5,9.5 25.5,16.5" fill="none" stroke="${we}" stroke-width="2.4"/>
  `,mask:`
    <path d="M5 10.5 C9.8 6.8 22.2 6.8 27 10.5 C27 19.4 22.2 25.5 16 25.5 C9.8 25.5 5 19.4 5 10.5 Z" fill="${_t}" stroke="${S}" stroke-width="${L}"/>
    <ellipse cx="11.6" cy="15" rx="3" ry="2" fill="${Ce}" stroke="${S}" stroke-width="${I}"/>
    <ellipse cx="20.4" cy="15" rx="3" ry="2" fill="${Ce}" stroke="${S}" stroke-width="${I}"/>
    <path d="M12.2 20.5 Q16 22.8 19.8 20.5" fill="none" stroke="${Ce}" stroke-width="${I}"/>
  `,gavel:`
    <g transform="rotate(-32 16 15)">
      <rect x="8.2" y="6" width="15" height="8" rx="2.6" fill="${$e}" stroke="${S}" stroke-width="${L}"/>
      <rect x="13.8" y="14" width="4.2" height="12.5" rx="2" fill="${it}" stroke="${S}" stroke-width="${I}"/>
    </g>
    <rect x="6" y="23.8" width="14.5" height="3.8" rx="1.8" fill="${W}" stroke="${S}" stroke-width="${L}"/>
  `,lock:`
    <path d="M10.8 14 V10.5 C10.8 6.8 21.2 6.8 21.2 10.5 V14" fill="none" stroke="${S}" stroke-width="2.4"/>
    <rect x="7" y="13.8" width="18" height="13" rx="3.5" fill="${W}" stroke="${S}" stroke-width="${L}"/>
    <circle cx="16" cy="20" r="2" fill="${S}"/>
  `,check:`
    <circle cx="16" cy="16" r="11.5" fill="${Te}" stroke="${S}" stroke-width="${L}"/>
    <polyline points="10.5,16.4 14.3,20.2 21.8,12" fill="none" stroke="${Ce}" stroke-width="2.8"/>
  `,clover:`
    <path d="M16 20 V27" stroke="${S}" stroke-width="${L}"/>
    <circle cx="12" cy="12" r="4.6" fill="${we}" stroke="${S}" stroke-width="${I}"/>
    <circle cx="20" cy="12" r="4.6" fill="${we}" stroke="${S}" stroke-width="${I}"/>
    <circle cx="12" cy="19" r="4.6" fill="${Te}" stroke="${S}" stroke-width="${I}"/>
    <circle cx="20" cy="19" r="4.6" fill="${Te}" stroke="${S}" stroke-width="${I}"/>
  `,bolt:`
    <polygon points="18,4.8 7.5,17.2 15,17.2 13.8,27.2 24.5,14.5 17,14.5" fill="${W}" stroke="${S}" stroke-width="${L}"/>
  `,manager:`
    <path d="M6 26.5 C7.2 19.6 11.2 17.8 16 17.8 C20.8 17.8 24.8 19.6 26 26.5 Z" fill="${J}" stroke="${S}" stroke-width="${L}"/>
    <polygon points="16,18 14.2,22.8 16,25 17.8,22.8" fill="${$e}" stroke="${S}" stroke-width="1.4"/>
    <circle cx="16" cy="11.2" r="5.8" fill="${Gt}" stroke="${S}" stroke-width="${L}"/>
  `,sponge:`
    <g transform="rotate(-10 16 17)">
      <rect x="5" y="10.5" width="22" height="13.5" rx="4.2" fill="${W}"/>
      <path d="M5 19.5 H27 V20 C27 22.3 25.1 24 22.8 24 H9.2 C6.9 24 5 22.3 5 20 Z" fill="${Te}"/>
      <rect x="5" y="10.5" width="22" height="13.5" rx="4.2" fill="none" stroke="${S}" stroke-width="${L}"/>
    </g>
    <circle cx="11.5" cy="15.8" r="1.5" fill="${Ke}"/>
    <circle cx="17.2" cy="14.2" r="1.4" fill="${Ke}"/>
    <circle cx="21" cy="17.2" r="1.5" fill="${Ke}"/>
    <circle cx="8.5" cy="7.2" r="2.2" fill="${J}" stroke="${S}" stroke-width="${I}"/>
    <circle cx="23.5" cy="8" r="1.8" fill="${J}" stroke="${S}" stroke-width="${I}"/>
  `,spray:`
    <path d="M12 13.5 H20 L21.5 26 C21.6 26.8 20.9 27.4 20 27.4 H12 C11.1 27.4 10.4 26.8 10.5 26 Z" fill="${J}" stroke="${S}" stroke-width="${L}"/>
    <rect x="12.6" y="18.2" width="6.8" height="4.8" rx="1.4" fill="${tt}" stroke="${S}" stroke-width="1.5"/>
    <path d="M13.2 13.5 V9.5 H19.2 L20.8 11.4 H18.4 V13.5" fill="${W}" stroke="${S}" stroke-width="${I}"/>
    <path d="M13.2 10.5 H9.4" stroke="${S}" stroke-width="${L}"/>
    <circle cx="6.2" cy="8.2" r="1.5" fill="${J}" stroke="${S}" stroke-width="1.4"/>
    <circle cx="5.2" cy="12.2" r="1.3" fill="${J}" stroke="${S}" stroke-width="1.3"/>
    <circle cx="8.2" cy="6.2" r="1.2" fill="${W}"/>
  `,polisher:`
    <circle cx="16" cy="17.5" r="9.5" fill="${W}" stroke="${S}" stroke-width="${L}"/>
    <circle cx="16" cy="17.5" r="5.4" fill="${Be}" stroke="${S}" stroke-width="${I}"/>
    <circle cx="16" cy="17.5" r="2" fill="${Ce}"/>
    <rect x="12" y="5.5" width="8" height="4.6" rx="2.2" fill="${J}" stroke="${S}" stroke-width="${I}"/>
    <path d="M25.5 7.5 L26.7 10.2 L29.4 11.4 L26.7 12.6 L25.5 15.3 L24.3 12.6 L21.6 11.4 L24.3 10.2 Z" fill="${W}" stroke="${S}" stroke-width="1.3"/>
  `,noAds:`
    <circle cx="16" cy="16" r="11.5" fill="${Be}" stroke="${S}" stroke-width="${L}"/>
    <circle cx="16" cy="16" r="7.2" fill="${tt}" stroke="${S}" stroke-width="${I}"/>
    <line x1="10.8" y1="10.8" x2="21.2" y2="21.2" stroke="${ze}" stroke-width="3"/>
  `,battery:`
    <rect x="5" y="8" width="19" height="16" rx="3.5" fill="${J}" stroke="${S}" stroke-width="${L}"/>
    <rect x="24" y="12.5" width="3.2" height="7" rx="1.4" fill="${S}"/>
    <polygon points="15.5,10.2 10.8,16.4 14.5,16.4 13.5,21.8 18.6,15.4 15,15.4" fill="${W}" stroke="${S}" stroke-width="1.5"/>
  `,gadget:`
    <rect x="8" y="5.2" width="16" height="21.6" rx="3.8" fill="${J}" stroke="${S}" stroke-width="${L}"/>
    <rect x="11" y="9" width="10" height="10.8" rx="2" fill="${kt}" stroke="${S}" stroke-width="${I}"/>
    <circle cx="16" cy="23.2" r="1.5" fill="${S}"/>
  `,retro:`
    <rect x="4.5" y="8" width="23" height="16" rx="3.8" fill="${Be}" stroke="${S}" stroke-width="${L}"/>
    <rect x="8" y="11" width="16" height="10" rx="2" fill="${W}" stroke="${S}" stroke-width="${I}"/>
    <circle cx="12.2" cy="16" r="2.4" fill="${kt}"/>
    <circle cx="19.8" cy="16" r="2.4" fill="${kt}"/>
  `,antique:`
    <path d="M11.8 5.8 H20.2 L19 11.2 C23 14.2 24 20.8 20.2 26.2 H11.8 C8 20.8 9 14.2 13 11.2 Z" fill="${W}"/>
    <path d="M11 18 H21" stroke="${Ke}" stroke-width="2.4"/>
    <path d="M11.8 5.8 H20.2 L19 11.2 C23 14.2 24 20.8 20.2 26.2 H11.8 C8 20.8 9 14.2 13 11.2 Z" fill="none" stroke="${S}" stroke-width="${L}"/>
  `,luxury:`
    <polygon points="9.8,6.8 22.2,6.8 27,14 16,26 5,14" fill="${_t}"/>
    <polygon points="11.8,7.4 20.2,7.4 18.2,13.6 13.8,13.6" fill="${Lr}"/>
    <polygon points="9.8,6.8 22.2,6.8 27,14 16,26 5,14" fill="none" stroke="${S}" stroke-width="${L}"/>
    <polyline points="5,14 27,14" stroke="${S}" stroke-width="${I}"/>
  `,art:`
    <rect x="6" y="6" width="20" height="20" rx="3.8" fill="${Be}" stroke="${S}" stroke-width="${L}"/>
    <rect x="9.8" y="9.8" width="12.4" height="12.4" fill="${tt}"/>
    <circle cx="13.5" cy="13.5" r="1.8" fill="${We}"/>
    <polygon points="9.8,22.2 15,16.2 18.8,19.2 22.2,16.8 22.2,22.2" fill="${J}"/>
    <rect x="9.8" y="9.8" width="12.4" height="12.4" fill="none" stroke="${S}" stroke-width="${I}"/>
  `,secret:`
    <circle cx="16" cy="16" r="10" fill="${we}" stroke="${S}" stroke-width="${L}"/>
    <ellipse cx="16" cy="16" rx="12.6" ry="4" fill="none" stroke="${S}" stroke-width="4.2" transform="rotate(-22 16 16)"/>
    <ellipse cx="16" cy="16" rx="12.6" ry="4" fill="none" stroke="${W}" stroke-width="2" transform="rotate(-22 16 16)"/>
    <circle cx="13.5" cy="13.2" r="2.2" fill="${Ce}"/>
  `,refresh:`
    <path d="M23.5 14 A8 8 0 1 0 22 21.2" fill="none" stroke="${S}" stroke-width="2.6"/>
    <polygon points="23.5,8 27,15.5 19.5,14.8" fill="${W}" stroke="${S}" stroke-width="${I}"/>
  `,cash:`
    <rect x="4.5" y="8" width="23" height="16" rx="3.6" fill="${we}" stroke="${S}" stroke-width="${L}"/>
    <circle cx="16" cy="16" r="4.2" fill="${W}" stroke="${S}" stroke-width="${I}"/>
  `,user:`
    <circle cx="16" cy="11" r="5" fill="${W}" stroke="${S}" stroke-width="${L}"/>
    <path d="M7 26.2 C8.2 19.8 12 18 16 18 C20 18 23.8 19.8 25 26.2 Z" fill="${J}" stroke="${S}" stroke-width="${L}"/>
  `,shield:`
    <path d="M16 4.8 L25.5 8.5 V15.8 C25.5 21.6 21.4 25.5 16 27.4 C10.6 25.5 6.5 21.6 6.5 15.8 V8.5 Z" fill="${we}" stroke="${S}" stroke-width="${L}"/>
    <path d="M16 7.4 L23 10.2 V15.6 C23 19.8 20 22.8 16 24.4 C12 22.8 9 19.8 9 15.6 V10.2 Z" fill="${Te}"/>
    <polyline points="12.2,16.2 14.9,19 20.2,13.4" fill="none" stroke="${Ce}" stroke-width="2.6"/>
  `,compass:`
    <circle cx="16" cy="16" r="11.2" fill="${tt}" stroke="${S}" stroke-width="${L}"/>
    <circle cx="16" cy="16" r="8.2" fill="${J}" opacity="0.28"/>
    <polygon points="21.5,10.5 18.2,18.2 14,14" fill="${Be}" stroke="${S}" stroke-width="${I}"/>
    <polygon points="10.5,21.5 14,14 18.2,18.2" fill="${W}" stroke="${S}" stroke-width="${I}"/>
    <circle cx="16" cy="16" r="2" fill="${S}"/>
  `,ticket:`
    <path d="M5 10.5 C5 9.2 6 8.2 7.3 8.2 H24.7 C26 8.2 27 9.2 27 10.5 V13.4 A2.6 2.6 0 0 0 27 18.6 V21.5 C27 22.8 26 23.8 24.7 23.8 H7.3 C6 23.8 5 22.8 5 21.5 V18.6 A2.6 2.6 0 0 0 5 13.4 Z" fill="${W}" stroke="${S}" stroke-width="${L}"/>
    <line x1="11.5" y1="9.2" x2="11.5" y2="22.8" stroke="${Ke}" stroke-width="2" stroke-dasharray="2.5 2.5"/>
    <polygon points="19.5,11.8 20.8,14.5 23.8,14.9 21.6,17 22.1,20 19.5,18.6 16.9,20 17.4,17 15.2,14.9 18.2,14.5" fill="${$e}" stroke="${S}" stroke-width="1.5"/>
  `,crown:`
    <path d="M5.5 22.5 L7.5 10.5 L12.5 15.5 L16 8 L19.5 15.5 L24.5 10.5 L26.5 22.5 Z" fill="${W}" stroke="${S}" stroke-width="${L}"/>
    <rect x="6" y="21.8" width="20" height="4.2" rx="1.8" fill="${$e}" stroke="${S}" stroke-width="${L}"/>
    <circle cx="16" cy="18.2" r="2" fill="${Be}" stroke="${S}" stroke-width="1.4"/>
  `,clock:`
    <circle cx="16" cy="16.5" r="10.8" fill="${W}" stroke="${S}" stroke-width="${L}"/>
    <circle cx="16" cy="16.5" r="7.8" fill="${Ce}" stroke="${S}" stroke-width="${I}"/>
    <path d="M16 12 V16.8 L19.6 18.8" fill="none" stroke="${ze}" stroke-width="2.4"/>
    <line x1="13" y1="4.5" x2="19" y2="4.5" stroke="${S}" stroke-width="2.4"/>
  `,close:`
    <path d="M9.5 9.5 L22.5 22.5 M22.5 9.5 L9.5 22.5" fill="none" stroke="${S}" stroke-width="3.2"/>
  `,arrowRight:`
    <path d="M5.5 12 H16.5 V7.2 L26.5 16 L16.5 24.8 V20 H5.5 Z" fill="${W}" stroke="${S}" stroke-width="${L}"/>
  `,arrowDown:`
    <path d="M12 5.5 H20 V16.5 H24.8 L16 26.5 L7.2 16.5 H12 Z" fill="${W}" stroke="${S}" stroke-width="${L}"/>
  `,arrowUp:`
    <path d="M16 5.5 L24.8 15.5 H20 V26.5 H12 V15.5 H7.2 Z" fill="${W}" stroke="${S}" stroke-width="${L}"/>
  `,rotateCw:`
    <path d="M23.5 14 A8 8 0 1 0 22 21.2" fill="none" stroke="${S}" stroke-width="2.6"/>
    <polygon points="23.5,8 27,15.5 19.5,14.8" fill="${W}" stroke="${S}" stroke-width="${I}"/>
  `,infinity:`
    <path d="M10.8 11.4 C7.5 11.4 5.5 13.5 5.5 16 C5.5 18.5 7.5 20.6 10.8 20.6 C14.4 20.6 17.6 11.4 21.2 11.4 C24.5 11.4 26.5 13.5 26.5 16 C26.5 18.5 24.5 20.6 21.2 20.6 C17.6 20.6 14.4 11.4 10.8 11.4 Z" fill="none" stroke="${S}" stroke-width="3"/>
  `,share:`
    <polygon points="27,6 5,14.5 13.5,18.2 22.8,10.8 16.2,20.5 22.2,26" fill="${J}" stroke="${S}" stroke-width="${L}"/>
    <polygon points="13.5,18.2 15.2,25.5 19.2,22.2 16.2,20.5" fill="${Ht}" stroke="${S}" stroke-width="${I}"/>
  `,video:`
    <rect x="4.5" y="7" width="23" height="18" rx="4.2" fill="${$e}" stroke="${S}" stroke-width="${L}"/>
    <polygon points="13.2,11.6 21.2,16 13.2,20.4" fill="${Ce}" stroke="${S}" stroke-width="${I}"/>
  `},_r={parcel:`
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
  `,ruble:`
    <path d="M21 10.8 A6.8 6.8 0 1 0 21 21.2 M16.4 6.8 V25.2" fill="none" stroke="currentColor" stroke-width="2.8"/>
  `,check:`
    <polyline points="7.5,16.8 13.5,22.5 24.5,10" fill="none" stroke="currentColor" stroke-width="3"/>
  `,lock:`
    <path d="M10.8 14 V10.5 C10.8 6.8 21.2 6.8 21.2 10.5 V14" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <rect x="7" y="13.8" width="18" height="12.8" rx="3.4" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <circle cx="16" cy="20" r="1.8" fill="currentColor"/>
  `,map:`
    <polygon points="5.5,8 12.2,6 19.8,8.5 26.5,6.5 26.5,24 19.8,26 12.2,23.5 5.5,25.5" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <line x1="12.2" y1="6" x2="12.2" y2="23.5" stroke="currentColor" stroke-width="2.1"/>
    <line x1="19.8" y1="8.5" x2="19.8" y2="26" stroke="currentColor" stroke-width="2.1"/>
  `,museum:`
    <polygon points="16,5.5 26.5,11.2 5.5,11.2" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <line x1="9.5" y1="11.5" x2="9.5" y2="22.5" stroke="currentColor" stroke-width="2.5"/>
    <line x1="16" y1="11.5" x2="16" y2="22.5" stroke="currentColor" stroke-width="2.5"/>
    <line x1="22.5" y1="11.5" x2="22.5" y2="22.5" stroke="currentColor" stroke-width="2.5"/>
    <line x1="5.5" y1="25" x2="26.5" y2="25" stroke="currentColor" stroke-width="2.8"/>
  `,refresh:`
    <path d="M23.5 14 A8 8 0 1 0 22 21.2" fill="none" stroke="currentColor" stroke-width="2.8"/>
    <polyline points="23.5,8 24,14.5 17.8,14" fill="none" stroke="currentColor" stroke-width="2.6"/>
  `,cash:`
    <rect x="4.5" y="8.5" width="23" height="15" rx="3.6" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <circle cx="16" cy="16" r="3.4" fill="none" stroke="currentColor" stroke-width="2.4"/>
    <circle cx="9" cy="16" r="1.2" fill="currentColor"/>
    <circle cx="23" cy="16" r="1.2" fill="currentColor"/>
  `,user:`
    <circle cx="16" cy="11" r="4.5" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <path d="M7.5 25.5 C8.8 20.2 12.2 18.4 16 18.4 C19.8 18.4 23.2 20.2 24.5 25.5 Z" fill="none" stroke="currentColor" stroke-width="2.6"/>
  `,shield:`
    <path d="M16 5 L25 8.5 V15.8 C25 21.4 21.1 25.1 16 27 C10.9 25.1 7 21.4 7 15.8 V8.5 Z" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <polyline points="12,16.2 14.8,19 20.4,13.4" fill="none" stroke="currentColor" stroke-width="2.6"/>
  `,compass:`
    <circle cx="16" cy="16" r="10.8" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <polygon points="21,11 18,18 11,21 14,14" fill="none" stroke="currentColor" stroke-width="2.3"/>
    <circle cx="16" cy="16" r="1.6" fill="currentColor"/>
  `,ticket:`
    <path d="M5.5 10.5 C5.5 9.4 6.4 8.5 7.5 8.5 H24.5 C25.6 8.5 26.5 9.4 26.5 10.5 V13.5 A2.5 2.5 0 0 0 26.5 18.5 V21.5 C26.5 22.6 25.6 23.5 24.5 23.5 H7.5 C6.4 23.5 5.5 22.6 5.5 21.5 V18.5 A2.5 2.5 0 0 0 5.5 13.5 Z" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <line x1="12" y1="9.5" x2="12" y2="22.5" stroke="currentColor" stroke-width="2.1" stroke-dasharray="2.5 2.5"/>
    <circle cx="19.5" cy="16" r="2.2" fill="currentColor"/>
  `,crown:`
    <path d="M5.5 22 L7.5 10.5 L12.5 15.5 L16 8.5 L19.5 15.5 L24.5 10.5 L26.5 22 Z" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <line x1="6" y1="25.5" x2="26" y2="25.5" stroke="currentColor" stroke-width="2.8"/>
  `,clock:`
    <circle cx="16" cy="16.5" r="10.2" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <path d="M16 11.5 V16.8 L20 19" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <line x1="13" y1="4.8" x2="19" y2="4.8" stroke="currentColor" stroke-width="2.6"/>
  `,close:`
    <path d="M9.5 9.5 L22.5 22.5 M22.5 9.5 L9.5 22.5" fill="none" stroke="currentColor" stroke-width="3.2"/>
  `,arrowRight:`
    <path d="M6.5 16 H25 M18.2 9.5 L25 16 L18.2 22.5" fill="none" stroke="currentColor" stroke-width="2.8"/>
  `,arrowDown:`
    <path d="M16 6.5 V25 M9.5 18.2 L16 25 L22.5 18.2" fill="none" stroke="currentColor" stroke-width="2.8"/>
  `,arrowUp:`
    <path d="M16 25.5 V7 M9.5 13.8 L16 7 L22.5 13.8" fill="none" stroke="currentColor" stroke-width="2.8"/>
  `,rotateCw:`
    <path d="M23.5 14 A8 8 0 1 0 22 21.2" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <polyline points="20,14.5 24,14.5 24,10" fill="none" stroke="currentColor" stroke-width="2.6"/>
  `,infinity:`
    <path d="M10.8 11.4 C7.5 11.4 5.5 13.5 5.5 16 C5.5 18.5 7.5 20.6 10.8 20.6 C14.4 20.6 17.6 11.4 21.2 11.4 C24.5 11.4 26.5 13.5 26.5 16 C26.5 18.5 24.5 20.6 21.2 20.6 C17.6 20.6 14.4 11.4 10.8 11.4 Z" fill="none" stroke="currentColor" stroke-width="2.9"/>
  `,share:`
    <polygon points="26.5,6.5 5.5,14.8 13.5,18.3 22,25.5" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <line x1="13.5" y1="18.3" x2="26.5" y2="6.5" stroke="currentColor" stroke-width="2.3"/>
  `,video:`
    <rect x="4" y="7" width="24" height="18" rx="4.5" fill="none" stroke="currentColor" stroke-width="2.6"/>
    <polygon points="13.4,11.8 20.8,16 13.4,20.2" fill="currentColor" stroke="currentColor" stroke-width="1.2"/>
  `};function ee(e,t="md",i=""){const r=typeof t=="number"?t:ci[t],o=hi[e];return`<svg class="ui-ico ${i}" width="${r}" height="${r}" viewBox="0 0 32 32" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${o}</g></svg>`}function ie(e,t="md",i=""){const r=typeof t=="number"?t:ci[t],o=_r[e]??hi[e];return`<svg class="ui-ico ui-ico-mono ${i}" width="${r}" height="${r}" viewBox="0 0 32 32" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${o}</g></svg>`}const ui=Date.UTC(2026,11,6),fi="lpe_daily_parcel_v1",ki="lpe_daily_streak_v1",yi="lpe_duel_day_v1",mi="lpe_duel_done_v1",Gr=3,Ir=2,It=1,Ze=3,Ot=["suitcase","customs","safe"],Vt=["wax_sealed","inspected","dusty","no_address"],rt="abcdefghjkmnpqrstuvwxyz23456789",Or={common:"⬜",rare:"🟦",epic:"🟪",legendary:"🟨",mythic:"🟥"};function fe(e=new Date){const t=e.getUTCFullYear(),i=String(e.getUTCMonth()+1).padStart(2,"0"),r=String(e.getUTCDate()).padStart(2,"0");return`${t}-${i}-${r}`}function Pt(e,t){const i=e.split("-").map(Number);if(i.length!==3||i.some(o=>!Number.isFinite(o)))return fe(new Date(Date.now()+t*864e5));const r=Date.UTC(i[0],i[1]-1,i[2])+t*864e5;return fe(new Date(r))}function Vr(e){const t=Math.max(1,Math.min(36500,Math.floor(e)));return fe(new Date(ui+(t-1)*864e5))}function At(e=fe()){const t=e.split("-").map(Number);if(t.length!==3||t.some(r=>!Number.isFinite(r)))return 1;const i=Date.UTC(t[0],t[1]-1,t[2]);return Math.max(1,Math.floor((i-ui)/864e5)+1)}function gi(e){let t=2166136261;for(let i=0;i<e.length;i+=1)t^=e.charCodeAt(i),t=Math.imul(t,16777619)>>>0;return t||1}function pi(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function yt(e,t,i){let r=Me.filter(a=>a.rarity===e&&!t.has(a.id));r.length===0&&(r=Me.filter(a=>!t.has(a.id)));const o=r[Math.floor(i()*r.length)]||Me[0];return t.add(o.id),o}function Wr(e){return{ru:`Посылка дня #${e}`,en:`Daily Box #${e}`,tr:`Günün Kolisi #${e}`,es:`Caja del día #${e}`,de:`Tagespaket #${e}`,fr:`Colis du jour #${e}`,pt:`Caixa do dia #${e}`}}function Nr(e){return{ru:`Дуэль ${e}`,en:`Duel ${e}`,tr:`Düello ${e}`,es:`Duelo ${e}`,de:`Duell ${e}`,fr:`Duel ${e}`,pt:`Duelo ${e}`}}function wi(e,t,i,r){const o=pi(gi(e)),a=o()<.4?"common":"rare",c=o()<.45?"rare":"epic",l=o(),d=l<.52?"epic":l<.92?"legendary":"mythic",n=new Set,u=[yt(a,n,o),yt(c,n,o),yt(d,n,o)],f=u.map((y,k)=>{const w=k===2?!0:o()<.55;return{uid:`${t}_${k}`,templateId:y.id,rarity:y.rarity,baseValue:y.baseValue,isDirty:w,isMystery:k===2&&(y.rarity==="legendary"||y.rarity==="mythic"),guaranteedStamp:k===2&&y.rarity==="mythic",restored:!1,restoreBonusPct:0,authenticStamp:!1,rarityUpgraded:!1}}),$=Number(f.reduce((y,k,w)=>y+(u[w]?.weightKg||1.2)+(k.isDirty?.1:0),.6).toFixed(1)),p=Ot[Math.floor(o()*Ot.length)]||"customs",h=Vt[Math.floor(o()*Vt.length)]||"wax_sealed",s=u[2]?.rattle||"mystery";return{uid:`${t}_parcel`,tier:p,price:0,weightKg:$,stickerText:i,originCode:r,conditionId:h,rattle:s,isGoldenFree:!0,items:f,xrayRevealed:!1}}function qr(e=fe()){const t=At(e),i=wi(`lost-parcels-daily:${e}`,`daily_${e}`,Wr(t),`DAY-${String(t).padStart(3,"0")}`);return i.dailyChallengeDate=e,i}function ia(e=fe()){const t=Pt(e,1),i=At(t),r=pi(gi(`lost-parcels-daily:${t}`));r(),r();const o=r(),a=o<.52?"epic":o<.92?"legendary":"mythic";return{date:t,num:i,topRarity:a}}function $i(e=fe()){try{const t=localStorage.getItem(ki);if(t){const i=JSON.parse(t),r=typeof i.lastDate=="string"?i.lastDate:"",o=typeof i.current=="number"&&i.current>0?Math.floor(i.current):0,a=typeof i.best=="number"&&i.best>0?Math.floor(i.best):o,c=Pt(e,-1);return r===e?{current:Math.max(1,o),best:Math.max(a,o,1),lastDate:r,activeToday:!0}:r===c?{current:o,best:a,lastDate:r,activeToday:!1}:{current:0,best:a,lastDate:r,activeToday:!1}}}catch{}return{current:0,best:0,lastDate:"",activeToday:!1}}function Kr(e){const t=$i(e);if(t.lastDate===e)return{streak:t.current,bestStreak:t.best,streakRewardXray:0};const i=Pt(e,-1),r=t.lastDate===i?t.current+1:1,o=Math.max(t.best,r);try{localStorage.setItem(ki,JSON.stringify({current:r,best:o,lastDate:e}))}catch{}const a=r>0&&r%Gr===0?Ir:0;return{streak:r,bestStreak:o,streakRewardXray:a}}function bi(e){const t=e.items.map(o=>o.rarity);let i=0,r=0;for(const o of e.items)o.soldPrice===0?(r+=1,i+=Math.round(o.baseValue)):typeof o.soldPrice=="number"&&o.soldPrice>0?i+=Math.round(o.soldPrice):i+=Math.round(o.baseValue);return{totalValue:i,donatedCount:r,rarities:t}}function zr(e=fe()){try{const t=localStorage.getItem(fi);if(!t)return null;const i=JSON.parse(t);if(i&&i.date===e&&typeof i.num=="number"&&Array.isArray(i.rarities)&&typeof i.totalValue=="number"){const r=$i(e),o=typeof i.streak=="number"&&i.streak>0?i.streak:Math.max(1,r.current),a=typeof i.bestStreak=="number"&&i.bestStreak>=o?i.bestStreak:Math.max(o,r.best);return{date:i.date,num:i.num,rarities:i.rarities,totalValue:Math.max(0,Math.round(i.totalValue)),donatedCount:typeof i.donatedCount=="number"?i.donatedCount:0,streak:o,bestStreak:a,streakRewardXray:0}}}catch{}return null}function Ur(e=fe()){return zr(e)!==null}function Zr(e){const t=e.dailyChallengeDate||fe(),i=At(t),{totalValue:r,donatedCount:o,rarities:a}=bi(e),{streak:c,bestStreak:l,streakRewardXray:d}=Kr(t),n={date:t,num:i,rarities:a,totalValue:r,donatedCount:o,streak:c,bestStreak:l,streakRewardXray:d};try{localStorage.setItem(fi,JSON.stringify(n))}catch{}return n}function Si(e){const t=/^d(\d+)$/i.exec(e);return t?`#${t[1]}`:`#${e.toUpperCase()}`}function Ci(){let e="";if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){const t=new Uint8Array(6);crypto.getRandomValues(t);for(let i=0;i<6;i+=1)e+=rt[t[i]%rt.length];return e}for(let t=0;t<6;t+=1)e+=rt[Math.floor(Math.random()*rt.length)];return e}function xr(e){if(!e||typeof e!="string")return null;const t=e.trim().toLowerCase(),i=/^duel_([a-z0-9]{2,12})_(\d{1,8})$/.exec(t);if(!i)return null;const r=i[1],o=Number.parseInt(i[2],10);if(!Number.isFinite(o)||o<=0)return null;const a=/^d(\d{1,5})$/.exec(r);return{token:`duel_${r}_${o}`,seed:r,targetScore:o,dailyNum:a?Math.max(1,Number.parseInt(a[1],10)):void 0}}function jr(e=fe()){try{const t=localStorage.getItem(yi);if(!t)return Ze;const i=JSON.parse(t);if(i.date!==e)return Ze;const r=typeof i.used=="number"&&i.used>0?Math.floor(i.used):0;return Math.max(0,Ze-r)}catch{return Ze}}function Xr(e=fe()){const t=jr(e);if(t<=0)return!1;try{localStorage.setItem(yi,JSON.stringify({date:e,used:Ze-t+1}))}catch{}return!0}function Ti(){try{const e=localStorage.getItem(mi);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t.filter(i=>typeof i=="string"):[]}catch{return[]}}function Wt(e){return Ti().includes(e)}function Yr(e){try{const t=Ti().filter(i=>i!==e);t.push(e),localStorage.setItem(mi,JSON.stringify(t.slice(-30)))}catch{}}function Nt(e,t){const i=e.toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,12)||Ci(),r=/^d(\d{1,5})$/.exec(i),o=r?`lost-parcels-daily:${Vr(Number.parseInt(r[1],10))}`:`lost-parcels-duel:${i}`,a=Si(i),c=r?`DAY-${String(r[1]).padStart(3,"0")}`:`DL-${i.slice(0,4).toUpperCase()}`,l=wi(o,`duel_${i}_${Date.now().toString(36)}`,Nr(a),c);return l.duelSeed=i,typeof t=="number"&&t>0&&(l.duelTargetScore=Math.round(t)),l}function Qr(e){const t=e.duelSeed||"box",i=Si(t),{totalValue:r,donatedCount:o,rarities:a}=bi(e),c=typeof e.duelTargetScore=="number"&&e.duelTargetScore>0?Math.round(e.duelTargetScore):0,l=c>0?r-c:0,d=c<=0?"new":l>0?"win":l===0?"tie":"loss";return{seed:t,label:i,rarities:a,totalValue:r,donatedCount:o,targetScore:c,diff:l,outcome:d}}function ra(e,t){const i=e.toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,12)||"box",r=Math.max(1,Math.min(99999999,Math.round(t)));return`https://t.me/LostParcelsGameBot/play?startapp=duel_${i}_${r}`}function Mi(e){return e.map(t=>Or[t]||"⬜").join(" ")}function oa(e,t,i){const r=Mi(t.rarities),o=t.streak>=2?` (${t.streak}d)`:"";switch(e){case"ru":return`Lost Parcels #${t.num}${o}
${r} · ${i}
Та же самая коробка ждет тебя по ссылке. Сможешь выторговать больше?`;case"tr":return`Lost Parcels #${t.num}${o}
${r} · ${i}
Aynı koli linkte seni bekliyor. Skorunu geçebilir misin?`;case"es":return`Lost Parcels #${t.num}${o}
${r} · ${i}
La misma caja te espera en el enlace. Puedes superar mi trato?`;case"de":return`Lost Parcels #${t.num}${o}
${r} · ${i}
Dasselbe Paket wartet im Link. Schaffst du mehr Gewinn?`;case"fr":return`Lost Parcels #${t.num}${o}
${r} · ${i}
Le même colis t'attend sur ce lien. Tu fais un meilleur prix ?`;case"pt":return`Lost Parcels #${t.num}${o}
${r} · ${i}
A mesma caixa te espera neste link. Consegue lucrar mais?`;default:return`Lost Parcels #${t.num}${o}
${r} · ${i}
Exact same 3-item box is waiting on this link. Beat my deal:`}}function aa(e,t,i){const r=Mi(t.rarities);switch(e){case"ru":return`Lost Parcels Дуэль ${t.label}
${r} · ${i}
Открой эту же коробку и попробуй побить мой профит:`;case"tr":return`Lost Parcels Düello ${t.label}
${r} · ${i}
Aynı koliyi aç ve skoruma meydan oku:`;case"es":return`Lost Parcels Duelo ${t.label}
${r} · ${i}
Abre exactamente esta misma caja e intenta superarme:`;case"de":return`Lost Parcels Duell ${t.label}
${r} · ${i}
Öffne genau dasselbe Paket und schlag meinen Gewinn:`;case"fr":return`Lost Parcels Duel ${t.label}
${r} · ${i}
Ouvre exactement le même colis et bats mon score :`;case"pt":return`Lost Parcels Duelo ${t.label}
${r} · ${i}
Abra exatamente a mesma caixa e bata meu lucro:`;default:return`Lost Parcels Duel ${t.label}
${r} · ${i}
Open this exact same 3-item box and beat my profit:`}}const qt=ti,Mt=0;let Kt=1;function vi(e){return Kt+=1,`${e}_${Date.now().toString(36)}_${Kt}`}function Pi(e){const t=Object.entries(e),i=t.reduce((o,[,a])=>o+Math.max(0,a),0);let r=Math.random()*i;for(const[o,a]of t)if(r-=Math.max(0,a),r<=0)return o;return t[0][0]}function Jr(e,t,i){const r=Math.max(0,e),o={common:56*Math.exp(-.48*r),rare:28+r*11,epic:11+r*13+r*r*2.2,legendary:3.8+r*7.2+r*r*2.6,mythic:.8+r*2.4+r*r*1.9};let a=Pi(o);if(t){const c=he.indexOf(t);he.indexOf(a)<c&&(a=t)}if(i){const c=he.indexOf(i);he.indexOf(a)>c&&(a=i)}return a}function eo(e,t,i,r){let o=Me.filter(c=>c.rarity===e);o.length===0&&(o=Me);const a=i;if(a>0&&Math.random()<a){const c=o.filter(l=>!t.has(l.id));if(c.length>0)return c[Math.floor(Math.random()*c.length)]}return o[Math.floor(Math.random()*o.length)]||Me[0]}function Ue(e,t,i,r){let o=Jr(e,r?.minRarity,r?.maxRarity);r?.allowLuckyBump!==!1&&t.upgrades.luck>=10&&!r?.maxRarity&&(o==="common"||o==="rare")&&Math.random()<.12&&(o=_i(o));const a=nr(t),c=eo(o,i,a),l=r?.forceDirty!==void 0?r.forceDirty:Math.random()<.3,d=r?.allowMystery??!0,n=r?.forceMystery===!0?!0:d&&l&&he.indexOf(c.rarity)>=1&&Math.random()<.42;return{uid:vi("itm"),templateId:c.id,rarity:c.rarity,baseValue:c.baseValue,isDirty:l,isMystery:n,guaranteedStamp:!!r?.guaranteedStamp,restored:!1,restoreBonusPct:0,authenticStamp:!1,rarityUpgraded:!1}}function ke(e,t){const i=typeof t=="string"?{forcedTier:t}:t??{},r=ue(e.currentLocation),o=new Set(e.collectionIds),a=e.parcelsOpened===0&&!i.forcedTier,c=a?Mt:bt(e),l=!i.forcedTier&&e.money<c,d=e.parcelsOpened===2&&!i.forcedTier&&!i.skipShowcase&&!l&&e.currentLocation==="garage"&&e.money>=100,n=e.parcelsOpened===4&&!i.forcedTier&&!i.skipShowcase&&!l&&e.currentLocation==="garage"&&e.money>=110;let u;a||l?u="cardboard":i.forcedTier?u=i.forcedTier:d?u="suitcase":n?u="customs":i.expressPity?u=r.order>=2?"safe":r.order===1?"customs":"suitcase":u=Pi(r.parcelWeights);const f=ve[u],$=e.upgrades.luck*.065,p=f.rarityBoost+r.rarityBonus+$,h=sr(e,u),s=e.parcelsOpened>=8&&!a&&!d&&!n&&!l&&!i.expressPity&&u!=="golden"&&Math.random()<h;let y=a?2:s?1:f.minItems+Math.floor(Math.random()*(f.maxItems-f.minItems+1));!a&&!s&&!l&&y<4&&Math.random()<lr(e)&&(y+=1);const k=[];for(let K=0;K<y;K++){if(a){k.push(Ue(p,e,o,{minRarity:K===0?"rare":void 0,maxRarity:K===0?"rare":"common",forceDirty:K===0,guaranteedStamp:K===0,allowMystery:!1,allowLuckyBump:!1}));continue}if(d&&K===0){k.push(Ue(p,e,o,{minRarity:"rare",forceDirty:!0,forceMystery:!0}));continue}if(n&&K===0){k.push(Ue(p,e,o,{minRarity:"epic"}));continue}if(s){const se=u==="safe"||u==="customs"?"rare":"common";k.push(Ue(Math.max(0,p*.35),e,o,{maxRarity:se,allowLuckyBump:!1}));continue}let j;K===0&&(j=u==="golden"?"legendary":f.guaranteedRarity),k.push(Ue(p,e,o,{minRarity:j}))}const w=[...k].sort((K,j)=>he.indexOf(j.rarity)-he.indexOf(K.rarity))[0],B=De[w.templateId],M=k.reduce((K,j)=>{const se=De[j.templateId];return K+(se?se.weightKg:.6)},.35),m=B?pt.filter(K=>K.hintCollection===B.collection):[],F=m.length>0?m:pt,H=F[Math.floor(Math.random()*F.length)],T=u==="safe"?wt.filter(K=>K!=="inspected"):wt,A=T[Math.floor(Math.random()*T.length)],C=oi(e),_=ai(e.currentLocation);let N=u==="golden"||l?0:Math.max(qt,Math.round(f.basePrice*r.costMultiplier*C*(.9+Math.random()*.2)));!a&&!l&&u===_&&e.money>=c&&N>e.money&&(N=Math.max(qt,e.money)),d&&N>e.money*.72&&(N=Math.max(90,Math.floor(e.money*.72))),n&&N>e.money*.65&&(N=Math.max(110,Math.floor(e.money*.65)));const re=l?0:a?Mt:N;let oe=0;if(!a&&!l&&e.upgrades.luck>=5&&Math.random()<.15){const K=re>0?re:Math.round(f.basePrice*r.costMultiplier||320);oe=Math.max(25,Math.round(K*(.24+Math.random()*.14)))}return{uid:vi("pcl"),tier:u,price:re,weightKg:Math.round(M*10)/10,stickerText:H.text,originCode:H.originCode,conditionId:A,rattle:B?B.rattle:"rustle",isGoldenFree:u==="golden",hiddenStashCoins:oe,items:k,xrayRevealed:!1}}function zt(e){const t=e.replace("#",""),i=t.length===3?t.split("").map(o=>o+o).join(""):t,r=Number.parseInt(i,16);return Number.isNaN(r)?[128,128,128]:[r>>16&255,r>>8&255,r&255]}function to(e,t,i){const r=o=>Math.max(0,Math.min(255,Math.round(o)));return"#"+[r(e),r(t),r(i)].map(o=>o.toString(16).padStart(2,"0")).join("")}function ot(e,t,i){const[r,o,a]=zt(e),[c,l,d]=zt(t);return to(r+(c-r)*i,o+(l-o)*i,a+(d-a)*i)}function io(e,t){if(t)return{xray:!0,c1:"#45CCFF",c1Hi:"#B8ECFF",c1Sh:"#0A85D1",c2:"#0B96EA",c2Hi:"#7CD9FF",c2Sh:"#074C82",ink:"#A5E3FF",sw:2.8,swM:2,swS:1.4,hi:"#E0F6FF",cream:"#7CD9FF",creamSh:"#1E8ED1",dark:"#063357",darkHi:"#0D558A",metal:"#5BD1FF",metalHi:"#C7F0FF",metalSh:"#0C74B5",gold:"#7AD9FF",goldHi:"#D4F4FF",goldMid:"#3BBFF5",goldSh:"#0A6BA8",wood:"#2AAAE8",woodHi:"#74D6FF",woodSh:"#0B5A91",ruby:"#7AD9FF",rubyHi:"#D4F4FF",rubySh:"#1888CC",emerald:"#7AD9FF",emeraldHi:"#D4F4FF",emeraldSh:"#127AB8",sky:"#66D4FF",skyHi:"#D4F4FF",skySh:"#0D79BD",glass:"rgba(186, 236, 255, 0.45)"};const i=e.accent,r=e.accent2;return{xray:!1,c1:i,c1Hi:ot(i,"#FFFDF6",.42),c1Sh:ot(i,"#2B1B12",.28),c2:r,c2Hi:ot(r,"#FFFDF6",.36),c2Sh:ot(r,"#2B1B12",.32),ink:"#2B1B12",sw:3.4,swM:2.3,swS:1.7,hi:"#FFFDF6",cream:"#FFF6E3",creamSh:"#E7D3B0",dark:"#251D2B",darkHi:"#42364D",metal:"#D7E0EA",metalHi:"#FFFDF6",metalSh:"#94A3B8",gold:"#FFE44D",goldHi:"#FFF6AC",goldMid:"#FFAD14",goldSh:"#CC7206",wood:"#C97538",woodHi:"#E8A062",woodSh:"#8B4519",ruby:"#F43F5E",rubyHi:"#FF9AB0",rubySh:"#B31939",emerald:"#1CC968",emeraldHi:"#85F5B4",emeraldSh:"#0E8540",sky:"#38BDF8",skyHi:"#B3EAFF",skySh:"#0B7CC4",glass:"rgba(255, 253, 246, 0.55)"}}function Z(e,t,i,r){if(r.xray)return"";const o=i*.28;return`<path d="M${e} ${t-i} L${e+o} ${t-o} L${e+i} ${t} L${e+o} ${t+o} L${e} ${t+i} L${e-o} ${t+o} L${e-i} ${t} L${e-o} ${t-o} Z" fill="${r.hi}" stroke="${r.ink}" stroke-width="1.3"/>`}const ro={art_sketch:e=>`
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
    ${Z(84,15,6.8,e)}
    ${Z(15,79,5,e)}
  `},oo={a_key:e=>`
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
    ${Z(81,27,6.5,e)}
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
    ${Z(81,24,6.8,e)}
    ${Z(20,29,5,e)}
  `},ao={g_powerbank:e=>`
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
    ${Z(79,24,6,e)}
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
    ${Z(82,20,7,e)}
    ${Z(19,77,5,e)}
  `},so={l_shades:e=>`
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
    ${Z(82,34,4.6,e)}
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
    ${Z(77,23,5.5,e)}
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
    ${Z(77,19,6,e)}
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
    ${Z(74,72,6,e)}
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
    ${Z(74,17,7,e)}
    ${Z(20,41,5,e)}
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
    ${Z(50,11,6.5,e)}
    ${Z(84,30,5,e)}
    </g>
  `},lo={r_cassette:e=>`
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
    ${Z(81,17,6.5,e)}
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
    ${Z(83,18,6.5,e)}
  `},no={s_cipher:e=>`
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
    ${Z(79,20,6,e)}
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
    ${Z(77,21,6.8,e)}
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
    ${Z(36,17,5.5,e)}
    ${Z(83,30,5.5,e)}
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
    ${Z(84,17,7,e)}
    ${Z(15,77,5.2,e)}
  `},Ut={...ao,...lo,...oo,...so,...ro,...no};function co(e,t){const i=!!t?.xray,r=io(e,i),a=(Ut[e.id]??Ut.s_blackbox)(r);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" ${t?.size?`width="${t.size}" height="${t.size}"`:""}><g stroke-linejoin="round" stroke-linecap="round"${i?' fill-opacity="0.46"':""}>${a}</g></svg>`}const ye="#2B1B12";function ho(e){switch(e){case"garage":return{deckTop:"#4A403A",deckBottom:"#61544B",backRailFill:"#E8DCC8",chassisTop:"#56473F",chassisBottom:"#332823",bumperMode:"gold",legFill:"#6B5240",legHighlight:"#8A6B54",rollerFill:"#FFF3D6",rollerSpoke:"#7A685C",rollerHub:"#FF8C1A",lcdBezel:"#5E4F46",lcdTextActive:"#42E879"};case"pickup":return{deckTop:"#3A4754",deckBottom:"#4E6070",backRailFill:"#EAF5FC",chassisTop:"#365878",chassisBottom:"#21384F",bumperMode:"sky",legFill:"#C5D8E8",legHighlight:"#E6F2FA",legAccent:"#0A92E6",rollerFill:"#F4FAFF",rollerSpoke:"#6E8CA6",rollerHub:"#38BDF8",lcdBezel:"#40607D",lcdTextActive:"#5EEAD4"};case"customs":return{deckTop:"#323A4A",deckBottom:"#465166",backRailFill:"#CBD5E1",chassisTop:"#374258",chassisBottom:"#1F2636",bumperMode:"hazard",legFill:"#4C5A70",legHighlight:"#6B7C96",legAccent:"#F59E0B",rollerFill:"#E2E8F0",rollerSpoke:"#52627A",rollerHub:"#FACC15",lcdBezel:"#435068",lcdTextActive:"#A3E635"};case"auction_house":return{deckTop:"#4D2136",deckBottom:"#692E4A",backRailFill:"#F6DFAD",chassisTop:"#632642",chassisBottom:"#3B1226",bumperMode:"brass",legFill:"#5E243B",legHighlight:"#7D3552",legAccent:"#F2C96B",rollerFill:"#FFF1CC",rollerSpoke:"#9C7338",rollerHub:"#F59E0B",lcdBezel:"#6B2E48",lcdTextActive:"#FDE047"};case"secret_vault":return{deckTop:"#1D332E",deckBottom:"#2A4A42",backRailFill:"#86B8A8",chassisTop:"#213F38",chassisBottom:"#112420",bumperMode:"neon",legFill:"#2F4D46",legHighlight:"#487066",legAccent:"#34D399",rollerFill:"#D1FAE5",rollerSpoke:"#2C6355",rollerHub:"#10B981",lcdBezel:"#274A41",lcdTextActive:"#34D399",underGlow:"rgba(52, 211, 153, 0.34)"}}}function V(e,t,i,r,o,a){const c=Math.max(0,Math.min(a,r/2,o/2));e.beginPath(),e.moveTo(t+c,i),e.arcTo(t+r,i,t+r,i+o,c),e.arcTo(t+r,i+o,t,i+o,c),e.arcTo(t,i+o,t,i,c),e.arcTo(t,i,t+r,i,c),e.closePath()}class uo{constructor(){b(this,"cacheCanvas",null);b(this,"cacheKey","")}invalidate(){this.cacheKey=""}draw(t,i,r,o,a,c,l){const d=Math.round(r),n=Math.round(o),u=Math.round(c),f=Math.round(l),$=`${i}|${vr()}|${d}|${n}|${a}|${u}|${f}`;if(!this.cacheCanvas||this.cacheKey!==$){this.cacheCanvas=this.cacheCanvas||document.createElement("canvas"),this.cacheCanvas.width=Math.max(1,Math.round(d*a)),this.cacheCanvas.height=Math.max(1,Math.round(n*a));const p=this.cacheCanvas.getContext("2d");p&&(p.save(),p.scale(a,a),p.clearRect(0,0,d,n),fo(p,i,d,n,u,f),p.restore()),this.cacheKey=$}t.drawImage(this.cacheCanvas,0,0,r,o)}}function fo(e,t,i,r,o,a){switch(e.save(),e.lineJoin="round",e.lineCap="round",t){case"garage":ko(e,i,r,o,a);break;case"pickup":yo(e,i,r,o,a);break;case"customs":mo(e,i,r,o,a);break;case"auction_house":go(e,i,r,o,a);break;case"secret_vault":po(e,i,r,o,a);break}const c=e.createRadialGradient(i/2,o*.56,Math.min(i,o)*.28,i/2,o*.54,Math.max(i,r)*.78);c.addColorStop(0,"rgba(0, 0, 0, 0)"),c.addColorStop(1,t==="secret_vault"||t==="auction_house"?"rgba(18, 10, 14, 0.24)":"rgba(43, 27, 18, 0.14)"),e.fillStyle=c,e.fillRect(0,0,i,r),e.restore()}function ko(e,t,i,r,o){const a="#6E4528",c="rgba(72, 40, 20, 0.44)",l=e.createLinearGradient(0,0,0,r);l.addColorStop(0,"#D7B98E"),l.addColorStop(.58,"#CEAB7C"),l.addColorStop(1,"#BE9666"),e.fillStyle=l,e.fillRect(0,0,t,r),e.fillStyle="rgba(255, 248, 232, 0.08)";for(let P=18;P<t;P+=46)e.fillRect(P,0,20,r);const d=Math.round(r*.58),n=r-d;e.fillStyle="#A65B3B",e.fillRect(0,d,t,n);const u=16,f=36,$=["#C4754F","#BA6B45","#CD8059","#B2633E"];for(let P=0;d+P*u<r;P++){const G=d+P*u,R=P%2*(f*.5);for(let q=-1;q*f+R<t+f;q++){const Y=q*f+R;e.fillStyle=$[Math.abs(q*3+P*5)%$.length],e.fillRect(Y+1.4,G+1.4,f-2.8,u-2.8)}}e.fillStyle="rgba(54, 28, 14, 0.18)",e.fillRect(0,d+3,t,5),e.fillStyle="#865330",e.fillRect(0,d-7,t,9),e.fillStyle="#B0764B",e.fillRect(0,d-7,t,3),e.fillStyle=c,e.fillRect(0,d-7,t,1.8),e.fillRect(0,d+2,t,1.8);const p=Math.min(322,Math.max(210,t*.58)),h=(t-p)/2,s=Math.max(54,r*.19),y=r-s,k=Math.min(72,Math.max(44,y*.25)),w=s+k,B=r-w;e.fillStyle="#8E5832",e.strokeStyle=a,e.lineWidth=2.4,V(e,h-11,s-9,p+22,y+12,7),e.fill(),e.stroke(),e.save(),e.beginPath(),e.rect(h,s,p,y),e.clip();const M=e.createLinearGradient(0,w,0,r);M.addColorStop(0,"#D4EEFF"),M.addColorStop(.48,"#EEF8FF"),M.addColorStop(.76,"#FFF7DF"),M.addColorStop(1,"#F3E7CC"),e.fillStyle=M,e.fillRect(h,s,p,y),e.fillStyle="rgba(255, 255, 255, 0.88)";const m=w+B*.22;e.beginPath(),e.arc(h+p*.24,m,15,0,Math.PI*2),e.arc(h+p*.31,m-5,19,0,Math.PI*2),e.arc(h+p*.39,m,14,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(h+p*.72,m+8,12,0,Math.PI*2),e.arc(h+p*.78,m+4,15,0,Math.PI*2),e.arc(h+p*.84,m+9,11,0,Math.PI*2),e.fill();const F=w+B*.74;e.fillStyle="#BFE0A4",e.beginPath(),e.moveTo(h-10,r),e.lineTo(h-10,F-12),e.quadraticCurveTo(h+p*.28,F-38,h+p*.56,F-16),e.quadraticCurveTo(h+p*.82,F-34,h+p+10,F-10),e.lineTo(h+p+10,r),e.closePath(),e.fill(),e.fillStyle="#CFE9B3",e.beginPath(),e.moveTo(h-10,r),e.lineTo(h-10,F+2),e.quadraticCurveTo(h+p*.45,F-16,h+p+10,F+4),e.lineTo(h+p+10,r),e.closePath(),e.fill();const H=w+B*.78,T=(P,G,R,q,Y)=>{e.fillStyle="#A68360",e.fillRect(P-R*.16,G-R*.2,R*.32,R*.72),e.fillStyle=q,e.beginPath(),e.arc(P-R*.45,G-R*.3,R*.68,0,Math.PI*2),e.arc(P+R*.45,G-R*.26,R*.64,0,Math.PI*2),e.fill(),e.fillStyle=Y,e.beginPath(),e.arc(P,G-R*.7,R*.76,0,Math.PI*2),e.fill()},A=(P,G,R,q,Y)=>{e.fillStyle="#FFF8E8",e.strokeStyle="rgba(130, 102, 74, 0.48)",e.lineWidth=1.5,V(e,P,G-q,R,q,3),e.fill(),e.stroke(),e.fillStyle=Y,e.beginPath(),e.moveTo(P-6,G-q+2),e.lineTo(P+R/2,G-q-q*.52),e.lineTo(P+R+6,G-q+2),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#C9E9FA",e.fillRect(P+R*.2,G-q*.68,R*.22,q*.32),e.fillRect(P+R*.58,G-q*.68,R*.22,q*.32)};T(h+p*.08,H-6,17,"#89C474","#9FD687"),A(h+p*.14,H-2,Math.min(54,p*.18),32,"#E69B6A"),T(h+p*.36,H-4,14,"#7FB96A","#94CC7D"),A(h+p*.72,H-2,Math.min(50,p*.17),30,"#82B5D9"),T(h+p*.92,H-7,18,"#85BF70","#9BD484");const C=H-8,_=22;e.fillStyle="#EFE2C6",e.strokeStyle="rgba(138, 108, 76, 0.38)",e.lineWidth=1.2;for(let P=h-2;P<h+p+4;P+=14)e.beginPath(),e.moveTo(P,C+_),e.lineTo(P,C+4),e.lineTo(P+5.5,C),e.lineTo(P+11,C+4),e.lineTo(P+11,C+_),e.closePath(),e.fill(),e.stroke();e.fillStyle="#E0CFAF",e.fillRect(h,C+8,p,3.5),e.fillRect(h,C+16,p,3.5);const N=C+_-2,re=e.createLinearGradient(0,N,0,r);re.addColorStop(0,"#EFE4CA"),re.addColorStop(1,"#DFD2B6"),e.fillStyle=re,e.fillRect(h,N,p,r-N);const oe=e.createRadialGradient(t/2,w+B*.56,18,t/2,w+B*.54,p*.62);oe.addColorStop(0,"rgba(255, 252, 240, 0.36)"),oe.addColorStop(1,"rgba(255, 252, 240, 0.08)"),e.fillStyle=oe,e.fillRect(h,w,p,B),e.fillStyle="#6D7682",e.fillRect(h,s,5.5,y),e.fillRect(h+p-5.5,s,5.5,y);const K=e.createLinearGradient(0,w,0,w+20);K.addColorStop(0,"rgba(43, 27, 18, 0.28)"),K.addColorStop(1,"rgba(43, 27, 18, 0)"),e.fillStyle=K,e.fillRect(h,w,p,20);const j=e.createLinearGradient(0,s,0,w);j.addColorStop(0,"#D9C8AA"),j.addColorStop(.55,"#EFE2C9"),j.addColorStop(1,"#DFCEB0"),e.fillStyle=j,e.fillRect(h,s,p,k);const se=Math.max(15,k/3.2);for(let P=s+se;P<w-6;P+=se)e.fillStyle="rgba(110, 69, 40, 0.24)",e.fillRect(h+5,P,p-10,2.4),e.fillStyle="rgba(255, 252, 242, 0.5)",e.fillRect(h+5,P+2.4,p-10,1.8);e.fillStyle="#4A382E",e.fillRect(h,w-6,p,6),e.fillStyle="#8F9AA6",e.strokeStyle=a,e.lineWidth=1.6,V(e,t/2-18,w-13,36,7,3),e.fill(),e.stroke();const Ae=e.createLinearGradient(0,s,0,s+14);Ae.addColorStop(0,"rgba(54, 28, 14, 0.28)"),Ae.addColorStop(1,"rgba(54, 28, 14, 0)"),e.fillStyle=Ae,e.fillRect(h,s,p,14),e.restore(),e.strokeStyle=a,e.lineWidth=2.4,e.strokeRect(h,s,p,y);const X=Math.min(14,Math.max(9,t*.026)),te=15;e.fillStyle="#7D4B28",e.strokeStyle="#532F16",e.lineWidth=2,e.fillRect(0,te-2,X,r-te+2),e.strokeRect(0,te-2,X,r-te+2),e.fillRect(t-X,te-2,X,r-te+2),e.strokeRect(t-X,te-2,X,r-te+2);const Fe=Math.min(54,Math.max(32,h-X+10));if(Fe>=28)for(const P of[-1,1])e.save(),P===1&&(e.translate(t,0),e.scale(-1,1)),e.fillStyle="#8F5A34",e.strokeStyle="#532F16",e.lineWidth=2,e.beginPath(),e.moveTo(X,te+Fe),e.lineTo(X+Fe,te),e.lineTo(X+Fe-14,te),e.lineTo(X,te+Fe-14),e.closePath(),e.fill(),e.stroke(),e.restore();e.fillStyle="#7D4B28",e.fillRect(0,0,t,te),e.fillStyle="#A36B42",e.fillRect(0,2,t,4),e.fillStyle="#532F16",e.fillRect(0,te-2.5,t,2.5);const qe=h-11-X,me=t-(h+p+11)-X;if(qe>=46&&r>140){const P=Math.min(98,qe-10),G=Math.min(114,Math.max(70,d-76)),R=X+Math.max(5,(qe-P)*.5),q=Math.max(66,Math.min(d-G-16,r*.22));e.fillStyle="rgba(54, 28, 14, 0.16)",V(e,R+4,q+5,P,G,7),e.fill(),e.fillStyle="#99653D",e.strokeStyle=a,e.lineWidth=2.1,V(e,R,q,P,G,7),e.fill(),e.stroke(),e.fillStyle="#DBB080",V(e,R+4.5,q+4.5,P-9,G-9,4),e.fill(),e.fillStyle="rgba(92, 56, 30, 0.28)";for(let ne=R+12;ne<R+P-8;ne+=12)for(let pe=q+12;pe<q+G-8;pe+=12)e.beginPath(),e.arc(ne,pe,1.35,0,Math.PI*2),e.fill();const Y=R+P*.27,ge=R+P*.55,Ie=R+P*.8,ce=q+15,Le=Math.min(68,G-30);e.strokeStyle="#536270",e.lineWidth=6.2,e.beginPath(),e.moveTo(Y,ce+9),e.lineTo(Y,ce+Le-6),e.stroke(),e.fillStyle="#536270",e.beginPath(),e.arc(Y,ce+8,7.8,.35,Math.PI*2-.35),e.fill(),e.fillStyle="#DBB080",e.beginPath(),e.arc(Y,ce+4.5,3.6,0,Math.PI*2),e.fill();const le=Math.max(20,Le*.38);if(e.fillStyle="#EE7A2E",V(e,ge-5,ce+2,10,le,4),e.fill(),e.strokeStyle=a,e.lineWidth=1.6,e.stroke(),e.strokeStyle="#536270",e.lineWidth=3.4,e.beginPath(),e.moveTo(ge,ce+2+le),e.lineTo(ge,ce+Le-2),e.stroke(),P>=62&&(e.fillStyle="#F7CD46",V(e,Ie-5.5,ce+10,11,Math.max(24,Le*.46),4),e.fill(),e.strokeStyle=a,e.lineWidth=1.6,e.stroke(),e.fillStyle="#536270",e.fillRect(Ie-2.2,ce+16,4.4,9)),r-d>82){const ne=d+Math.min(54,(r-d)*.42);e.fillStyle="rgba(54, 28, 14, 0.18)",e.fillRect(R+2,ne+7,P-4,4),e.fillStyle="#9E683E",e.strokeStyle=a,e.lineWidth=1.9,V(e,R,ne,P,8,2.5),e.fill(),e.stroke();const pe=Math.min(26,P*.34),Oe=30;e.fillStyle="#5BA2C4",e.strokeStyle=a,e.lineWidth=1.9,V(e,R+6,ne-Oe,pe,Oe,4),e.fill(),e.stroke(),e.fillStyle="#E8F6FC",e.fillRect(R+8,ne-Oe+9,pe-4,9);const dt=Math.min(36,P-pe-16);dt>=18&&Ne(e,R+P-dt-5,ne-24,dt,24,"#E0AC76","#FFE44D",a)}}if(me>=46&&r>140){const P=Math.min(104,me-10),G=t-X-Math.max(5,(me-P)*.5)-P,R=Math.max(d-10,r*.54),q=r-R,Y=Math.max(96,Math.min(R-52,r*.34));if(R-Y>=46){e.fillStyle="rgba(54, 28, 14, 0.16)",e.fillRect(G+2,Y+7,P-4,4),e.fillStyle="#9E683E",e.strokeStyle=a,e.lineWidth=1.9,V(e,G,Y,P,8,2.5),e.fill(),e.stroke();const le=Math.min(11.5,P*.135),ne=Math.min(44,Math.max(22,P-le*2-18));Ne(e,G+6,Y-28,ne,28,"#DFAA75","#F7D75C",a);const pe=G+P-le-6,Oe=Y-le-1;e.beginPath(),e.arc(pe,Oe,le,0,Math.PI*2),e.fillStyle="#F7D75C",e.fill(),e.strokeStyle=a,e.lineWidth=1.9,e.stroke(),e.beginPath(),e.arc(pe,Oe,le*.44,0,Math.PI*2),e.fillStyle="#D7B98E",e.fill(),e.stroke()}e.fillStyle="rgba(54, 28, 14, 0.2)",V(e,G+4,R+4,P,q,5),e.fill();const ge=e.createLinearGradient(G,R,G+P,R);ge.addColorStop(0,"#DE5252"),ge.addColorStop(.75,"#CA3F3F"),ge.addColorStop(1,"#B33232"),e.fillStyle=ge,e.strokeStyle="#5E2020",e.lineWidth=2.1,V(e,G,R,P,q+6,5),e.fill(),e.stroke(),e.fillStyle="#D9A773",e.strokeStyle=a,e.lineWidth=2,V(e,G-3,R-5,P+6,9,3),e.fill(),e.stroke();const Ie=R+11,ce=Math.max(24,(q-16)/4);for(let le=Ie;le<r-14;le+=ce){const ne=Math.min(20,ce-6);e.fillStyle="#B83636",e.strokeStyle="#6B2424",e.lineWidth=1.5,V(e,G+7,le,P-14,ne,2.5),e.fill(),e.stroke(),e.fillStyle="#F2EFE9",V(e,G+P*.28,le+4,P*.44,4,2),e.fill()}const Le=Math.min(46,P*.56);Ne(e,G+(P-Le)/2,R-31,Le,26,"#E09A6D","#EF7B88",a)}const E=i-o;if(E>4){const P=e.createLinearGradient(0,o,0,i);P.addColorStop(0,"#AEA196"),P.addColorStop(.32,"#C4B7AA"),P.addColorStop(1,"#ACA092"),e.fillStyle=P,e.fillRect(0,o,t,E);const G=e.createLinearGradient(0,o,0,i);G.addColorStop(0,"rgba(255, 246, 206, 0.36)"),G.addColorStop(1,"rgba(255, 246, 206, 0.14)"),e.fillStyle=G,e.beginPath(),e.moveTo(h+6,o),e.lineTo(h+p-6,o),e.lineTo(Math.min(t-8,h+p+42),i),e.lineTo(Math.max(8,h-42),i),e.closePath(),e.fill(),e.strokeStyle="rgba(72, 44, 24, 0.14)",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,o+E*.36),e.lineTo(t,o+E*.36),e.moveTo(t*.32,o),e.lineTo(t*.24,i),e.moveTo(t*.68,o),e.lineTo(t*.76,i),e.stroke();const R=e.createLinearGradient(0,o,0,o+Math.min(24,E*.5));R.addColorStop(0,"rgba(43, 27, 18, 0.24)"),R.addColorStop(1,"rgba(43, 27, 18, 0)"),e.fillStyle=R,e.fillRect(0,o,t,Math.min(24,E*.5))}}function yo(e,t,i,r,o){const a="#4C7A9C",c=e.createLinearGradient(0,0,0,r);c.addColorStop(0,"#E3F3FC"),c.addColorStop(.6,"#CFEAF9"),c.addColorStop(1,"#BADFF4"),e.fillStyle=c,e.fillRect(0,0,t,r),e.fillStyle="rgba(255, 255, 255, 0.22)";for(let B=24;B<t;B+=64)e.fillRect(B,0,2,r);const l=Math.round(r*.74);e.fillStyle="#EEF7FC",e.fillRect(0,l,t,r-l),e.fillStyle="#D6A46E",e.fillRect(0,l-5,t,6),e.fillStyle="rgba(76, 122, 156, 0.35)",e.fillRect(0,l-5,t,1.5),e.fillRect(0,l+1,t,1.4);const d=Math.min(326,Math.max(206,t*.59)),n=(t-d)/2,u=Math.max(66,r*.2),f=Math.max(96,l-u-6);e.fillStyle="#0A92E6",e.strokeStyle=a,e.lineWidth=2.2,V(e,n-8,u-27,d+16,28,7),e.fill(),e.stroke(),e.fillStyle="rgba(255, 255, 255, 0.24)",e.fillRect(n+4,u-24,d-8,6),Ne(e,n+6,u-21,18,15,"#F2B46E","#FFE44D",a),e.fillStyle="#FFFDF6",e.font="900 12.5px ui-rounded, system-ui, sans-serif",e.textAlign="right",e.textBaseline="middle",e.fillText("№ 07",n+d-6,u-13),e.save(),V(e,n,u,d,f,5),e.clip();const $=e.createLinearGradient(0,u,0,u+f);$.addColorStop(0,"#F0FAFF"),$.addColorStop(.65,"#CEECFD"),$.addColorStop(1,"#BCE2FA"),e.fillStyle=$,e.fillRect(n,u,d,f),e.fillStyle="rgba(255, 255, 255, 0.85)",e.beginPath(),e.arc(n+d*.28,u+f*.26,12,0,Math.PI*2),e.arc(n+d*.34,u+f*.23,15,0,Math.PI*2),e.arc(n+d*.41,u+f*.27,11,0,Math.PI*2),e.fill();const p=u+f,h=[[.02,.16,.42,"#B6D9EE"],[.16,.15,.56,"#A3CEEA"],[.3,.18,.36,"#BCE0F4"],[.48,.16,.48,"#A6D1EC"],[.64,.19,.6,"#96C5E5"],[.82,.18,.4,"#B2D7EE"]];for(const[B,M,m,F]of h){const H=n+d*B,T=d*M,A=f*m;e.fillStyle=F,e.fillRect(H,p-A,T,A),e.fillStyle="rgba(255, 253, 245, 0.55)";for(let C=p-A+7;C<p-12;C+=11)for(let _=H+5;_<H+T-7;_+=9)e.fillRect(_,C,4,5)}e.fillStyle="#9AD5BC";for(const B of[.1,.22,.72,.88])e.beginPath(),e.arc(n+d*B,p-4,14,0,Math.PI*2),e.fill();e.fillStyle="rgba(255, 255, 255, 0.34)",e.beginPath(),e.moveTo(n+d*.14,u),e.lineTo(n+d*.26,u),e.lineTo(n+d*.06,u+f),e.lineTo(n-d*.04,u+f),e.closePath(),e.fill(),e.beginPath(),e.moveTo(n+d*.31,u),e.lineTo(n+d*.36,u),e.lineTo(n+d*.16,u+f),e.lineTo(n+d*.11,u+f),e.closePath(),e.fill(),e.strokeStyle="rgba(76, 122, 156, 0.45)",e.lineWidth=2.4,e.beginPath(),e.moveTo(n+d*.33,u),e.lineTo(n+d*.33,u+f),e.moveTo(n+d*.67,u),e.lineTo(n+d*.67,u+f),e.stroke(),e.restore(),e.strokeStyle=a,e.lineWidth=2.2,V(e,n,u,d,f,5),e.stroke(),e.fillStyle="#E0B482",V(e,n-6,u+f-2,d+12,8,3),e.fill(),e.stroke();const s=n-14,y=t-(n+d)-14,k=(B,M,m,F)=>{const H=r-m;e.fillStyle="#F7FBFE",e.strokeStyle=a,e.lineWidth=2.1,V(e,B,m,M,H+4,6),e.fill(),e.stroke(),e.fillStyle="#D5E9F6",e.fillRect(B+5,m+5,M-10,H-5);const T=H>150?3:2,A=H/T,C=[["#E5B27C","#F7D75C"],["#9AD6F5","#0A92E6"],["#E6A290","#F4728A"],["#DEC08D","#8AC98E"]];for(let _=0;_<T;_++){const N=m+(_+1)*A,[re,oe]=C[(_+F)%C.length],K=Math.min(M-18,Math.max(30,M*.58)),j=Math.min(A-14,38);if(j>14){const se=_%2===0?B+8:B+M-K-8;if(Ne(e,se,N-7-j,K,j,re,oe,a),M>=78&&j>18){const Ae=_%2===0?se+K+5:B+8,X=Math.min(26,M-K-21);X>=15&&Ne(e,Ae,N-7-(j-7),X,j-7,"#BCE3FA","#38BDF8",a)}}e.fillStyle="#DFB280",e.fillRect(B+2,N-7,M-4,7.5),e.fillStyle=a,e.fillRect(B+2,N-7,M-4,1.5),e.fillStyle=_%2===0?"#38BDF8":"#FFAD14",V(e,B+M*.5-11,N-5,22,3.8,1.5),e.fill()}};if(s>=50&&r>130){const B=Math.min(118,s-6),M=Math.max(8,(s-B)*.5);k(M,B,Math.max(54,r*.22),0)}if(y>=50&&r>130){const B=Math.min(118,y-6),M=t-Math.max(8,(y-B)*.5)-B,m=Math.min(24,B*.32),F=Math.max(68,r*.19),H=Math.max(F+m+12,r*.36);if(k(M,B,H,2),r>165){const T=M+B/2,A=F;e.beginPath(),e.arc(T,A+2,m,0,Math.PI*2),e.fillStyle="rgba(30, 56, 78, 0.14)",e.fill(),e.beginPath(),e.arc(T,A,m,0,Math.PI*2),e.fillStyle="#FFFDF8",e.fill(),e.strokeStyle=a,e.lineWidth=2.8,e.stroke();for(let C=0;C<12;C++){const _=C*Math.PI/6,N=C%3===0;e.strokeStyle=N?a:"rgba(76, 122, 156, 0.42)",e.lineWidth=N?2:1.2,e.beginPath(),e.moveTo(T+Math.cos(_)*(m-(N?6.5:4.5)),A+Math.sin(_)*(m-(N?6.5:4.5))),e.lineTo(T+Math.cos(_)*(m-2.5),A+Math.sin(_)*(m-2.5)),e.stroke()}}}e.fillStyle="#F7FBFE",e.fillRect(0,0,t,10),e.fillStyle="rgba(76, 122, 156, 0.25)",e.fillRect(0,10,t,2);const w=i-o;if(w>4){const B=e.createLinearGradient(0,o,0,i);B.addColorStop(0,"#C2D7E6"),B.addColorStop(.28,"#DBEAF4"),B.addColorStop(1,"#C7DCEB"),e.fillStyle=B,e.fillRect(0,o,t,w),e.strokeStyle="rgba(76, 122, 156, 0.18)",e.lineWidth=1.3,e.beginPath(),e.moveTo(0,o+w*.32),e.lineTo(t,o+w*.32),e.moveTo(0,o+w*.68),e.lineTo(t,o+w*.68);for(let m=1;m<=5;m++){const F=t/6*m,H=t/2+(F-t/2)*1.24;e.moveTo(F,o),e.lineTo(H,i)}e.stroke();const M=e.createLinearGradient(0,o,0,o+Math.min(22,w*.48));M.addColorStop(0,"rgba(30, 56, 78, 0.2)"),M.addColorStop(1,"rgba(30, 56, 78, 0)"),e.fillStyle=M,e.fillRect(0,o,t,Math.min(22,w*.48))}}function mo(e,t,i,r,o){const a="#3B4861",c=e.createLinearGradient(0,0,0,r);c.addColorStop(0,"#AEBBD1"),c.addColorStop(.55,"#BCC9DF"),c.addColorStop(1,"#98A8C2"),e.fillStyle=c,e.fillRect(0,0,t,r);for(let A=0;A<t;A+=18)e.fillStyle="rgba(51, 65, 85, 0.08)",e.fillRect(A,0,6,r),e.fillStyle="rgba(255, 255, 255, 0.14)",e.fillRect(A+6,0,3,r);const l=Math.round(r*.72);e.fillStyle="#8998B0",e.fillRect(0,l,t,r-l);const d=13;e.save(),e.beginPath(),e.rect(0,l-d,t,d),e.clip(),e.fillStyle="#E6C255",e.fillRect(0,l-d,t,d),e.fillStyle="#475569";for(let A=-20;A<t+26;A+=28)e.beginPath(),e.moveTo(A,l),e.lineTo(A+12,l),e.lineTo(A+21,l-d),e.lineTo(A+9,l-d),e.closePath(),e.fill();e.restore(),e.fillStyle=a,e.fillRect(0,l-d,t,2),e.fillRect(0,l,t,2);const n=Math.min(352,Math.max(222,t*.66)),u=(t-n)/2,f=Math.max(46,r*.15),$=Math.min(104,Math.max(56,r*.27));e.save(),V(e,u,f,n,$,6),e.clip();const p=e.createLinearGradient(0,f,0,f+$);p.addColorStop(0,"#E3ECF8"),p.addColorStop(1,"#C3D3E8"),e.fillStyle=p,e.fillRect(u,f,n,$),e.strokeStyle="#7E95B5",e.lineWidth=3.6;const h=u+n*.68,s=f+$;e.beginPath(),e.moveTo(h,s),e.lineTo(h+9,f+14),e.moveTo(h+28,s),e.lineTo(h+19,f+14),e.moveTo(h-54,f+20),e.lineTo(h+46,f+14),e.stroke(),e.fillStyle="#9BB0CC",e.fillRect(u+12,s-30,62,30),e.fillStyle="#8CA2C0",e.fillRect(u+80,s-22,56,22),e.fillStyle="#A8BBD6",e.fillRect(u+24,s-50,48,20),e.strokeStyle="rgba(59, 72, 97, 0.44)",e.lineWidth=2.6;for(let A=1;A<=3;A++){const C=u+n/4*A;e.beginPath(),e.moveTo(C,f),e.lineTo(C,f+$),e.stroke()}e.restore(),e.strokeStyle=a,e.lineWidth=2.5,V(e,u,f,n,$,6),e.stroke();const y=Math.min(324,Math.max(248,t*.62)),k=(t-y)/2,w=Math.max(f+$+12,r*.44),B=r-w;if(B>54){e.fillStyle="#6D7E99",e.strokeStyle=a,e.lineWidth=2.4,e.beginPath(),e.moveTo(k,r),e.lineTo(k,w+18),e.lineTo(k+18,w),e.lineTo(k+y-18,w),e.lineTo(k+y,w+18),e.lineTo(k+y,r),e.lineTo(k+y-24,r),e.lineTo(k+y-24,w+22),e.lineTo(k+24,w+22),e.lineTo(k+24,r),e.closePath(),e.fill(),e.stroke();const C=e.createLinearGradient(0,w+22,0,r);C.addColorStop(0,"#D4DFEE"),C.addColorStop(1,"#BCCAE0"),e.fillStyle=C,e.fillRect(k+24,w+22,y-48,B-22),e.fillStyle="#475569",V(e,k+32,w+6,y-64,11,3),e.fill(),e.fillStyle="#38BDF8",e.fillRect(k+42,w+9.5,30,4),e.fillStyle="#FACC15",e.fillRect(k+y-72,w+9.5,30,4)}const M=Math.min(32,Math.max(20,r*.085));e.fillStyle="#475569",e.fillRect(0,0,t,7),e.fillRect(0,M,t,5.5),e.strokeStyle="#586882",e.lineWidth=3,e.beginPath();for(let A=0;A<t;A+=36)e.moveTo(A,7),e.lineTo(A+18,M),e.lineTo(A+36,7);e.stroke();const m=Math.min(34,Math.max(20,t*.064)),F=12,H=t-12-m;for(const A of[F,H]){e.fillStyle="#73849E",e.strokeStyle=a,e.lineWidth=2.2,e.fillRect(A,0,m,r),e.strokeRect(A,0,m,r),e.fillStyle="#5A6A82",e.fillRect(A+5,0,m-10,r),e.fillStyle="#CBD5E1";for(let C=36;C<r-16;C+=38)e.beginPath(),e.arc(A+m/2,C,2.4,0,Math.PI*2),e.fill()}if(r>140){const A=F+m,C=Math.max(82,r*.36);e.fillStyle="#475569",e.strokeStyle=a,e.lineWidth=1.9,e.fillRect(A,C,18,6.5),e.strokeRect(A,C,18,6.5),e.fillStyle="#F59E0B",V(e,A+4,C-14,14,14.5,5),e.fill(),e.stroke()}if(r>140){const A=Math.min(76,Math.max(58,H-(k+y)+28)),C=H-A-6,_=Math.max(76,r*.34);C>k+y-14&&(e.fillStyle="#F7DF88",e.strokeStyle=a,e.lineWidth=2,V(e,C,_,A,28,5),e.fill(),e.stroke(),e.fillStyle="#2B3548",e.font="900 12px ui-monospace, Menlo, monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(D("customsBayPlate"),C+A/2,_+14.5,A-8))}const T=i-o;if(T>4){const A=e.createLinearGradient(0,o,0,i);A.addColorStop(0,"#7E8BA0"),A.addColorStop(.32,"#96A3B8"),A.addColorStop(1,"#7D8A9E"),e.fillStyle=A,e.fillRect(0,o,t,T),e.strokeStyle="rgba(245, 200, 75, 0.55)",e.lineWidth=3,e.beginPath(),e.moveTo(t*.08,o+6),e.lineTo(t*.02,i-4),e.moveTo(t*.92,o+6),e.lineTo(t*.98,i-4),e.stroke();const C=e.createLinearGradient(0,o,0,o+Math.min(26,T*.52));C.addColorStop(0,"rgba(15, 23, 42, 0.3)"),C.addColorStop(1,"rgba(15, 23, 42, 0)"),e.fillStyle=C,e.fillRect(0,o,t,Math.min(26,T*.52))}}function go(e,t,i,r,o){const a="#4D162E",c="#F7DC8C",l="#D9A243",d=e.createLinearGradient(0,0,0,r);d.addColorStop(0,"#8C3858"),d.addColorStop(.55,"#9F4668"),d.addColorStop(1,"#782B49"),e.fillStyle=d,e.fillRect(0,0,t,r),e.fillStyle="rgba(255, 224, 178, 0.065)";for(let M=0;M<t;M+=34)e.fillRect(M,0,15,r);const n=Math.round(r*.72);e.fillStyle="#6E2643",e.fillRect(0,n,t,r-n),e.fillStyle=l,e.fillRect(0,n-4,t,4.5),e.fillStyle=c,e.fillRect(0,n-4,t,1.8);const u=Math.min(326,Math.max(222,t*.6)),f=(t-u)/2,$=Math.max(56,r*.15),p=u/2,h=Math.min(r-42,$+Math.min(p*.64,r*.36));e.fillStyle=l,e.strokeStyle=a,e.lineWidth=2.6,e.beginPath(),e.moveTo(f-11,r),e.lineTo(f-11,h),e.quadraticCurveTo(f-11,$-10,t/2,$-10),e.quadraticCurveTo(f+u+11,$-10,f+u+11,h),e.lineTo(f+u+11,r),e.closePath(),e.fill(),e.stroke();const s=e.createRadialGradient(t/2,r*.52,24,t/2,r*.5,u*.72);s.addColorStop(0,"#FFF6E8"),s.addColorStop(.65,"#F5DEC4"),s.addColorStop(1,"#DFBE9D"),e.fillStyle=s,e.beginPath(),e.moveTo(f,r),e.lineTo(f,h),e.quadraticCurveTo(f,$,t/2,$),e.quadraticCurveTo(f+u,$,f+u,h),e.lineTo(f+u,r),e.closePath(),e.fill(),e.strokeStyle=a,e.lineWidth=2,e.stroke(),e.strokeStyle="rgba(217, 162, 67, 0.54)",e.lineWidth=2,e.beginPath(),e.moveTo(f+11,r),e.lineTo(f+11,h+3),e.quadraticCurveTo(f+11,$+11,t/2,$+11),e.quadraticCurveTo(f+u-11,$+11,f+u-11,h+3),e.lineTo(f+u-11,r),e.stroke();const y=Math.min(82,Math.max(46,t*.155)),k=f-14-y*.52;if(k>=44&&r>150){const M=Math.min(68,Math.max(46,k*.85)),m=Math.min(58,Math.max(40,r*.16)),F=Math.max(82,r*.3);for(const H of[-1,1]){const T=H<0?f-M-18:f+u+18;T<12||T+M>t-12||(e.fillStyle="rgba(255, 240, 178, 0.16)",e.beginPath(),e.moveTo(T+M*.25,F-7),e.lineTo(T+M*.75,F-7),e.lineTo(T+M,F+m),e.lineTo(T,F+m),e.closePath(),e.fill(),e.fillStyle=l,e.strokeStyle=a,e.lineWidth=1.6,V(e,T+M*.24,F-12,M*.52,6,3),e.fill(),e.stroke(),e.fillStyle=l,e.strokeStyle=a,e.lineWidth=2.1,V(e,T,F,M,m,5),e.fill(),e.stroke(),e.fillStyle="#FDF4E3",e.fillRect(T+7,F+7,M-14,m-14),e.fillStyle=H<0?"#E89B72":"#7FAED4",e.beginPath(),e.arc(T+M*.4,F+m*.42,Math.min(9,M*.14),0,Math.PI*2),e.fill(),e.fillStyle=H<0?"#8FA986":"#C98A9C",e.beginPath(),e.moveTo(T+7,F+m-7),e.lineTo(T+M*.5,F+m*.54),e.lineTo(T+M-7,F+m-7),e.closePath(),e.fill())}}const w=Math.round(r*.62);for(const M of[-1,1]){e.save(),M===1&&(e.translate(t,0),e.scale(-1,1));const m=e.createLinearGradient(0,0,y,0);m.addColorStop(0,"#5E1331"),m.addColorStop(.55,"#8A214A"),m.addColorStop(1,"#6C183A"),e.fillStyle=m,e.strokeStyle=a,e.lineWidth=2.4,e.beginPath(),e.moveTo(0,0),e.lineTo(y,0),e.quadraticCurveTo(y*.92,w*.58,y*.44,w),e.quadraticCurveTo(y*.66,(w+r)*.52,y*.56,r),e.lineTo(0,r),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(235, 130, 168, 0.28)",e.lineWidth=3,e.beginPath(),e.moveTo(y*.34,8),e.quadraticCurveTo(y*.32,w*.6,y*.2,w),e.moveTo(y*.64,8),e.quadraticCurveTo(y*.58,w*.58,y*.32,w),e.stroke(),e.fillStyle=c,e.strokeStyle=a,e.lineWidth=1.9,V(e,-2,w-5,y*.54,10,5),e.fill(),e.stroke(),e.restore()}e.fillStyle="#571530",e.fillRect(0,0,t,13),e.fillStyle=l,e.fillRect(0,9,t,5),e.fillStyle=c,e.fillRect(0,9,t,2);const B=i-o;if(B>4){const M=e.createLinearGradient(0,o,0,i);M.addColorStop(0,"#784E37"),M.addColorStop(.32,"#9A6B4F"),M.addColorStop(1,"#7D533B"),e.fillStyle=M,e.fillRect(0,o,t,B),e.strokeStyle="rgba(62, 32, 18, 0.22)",e.lineWidth=1.2;for(let T=22;T<t;T+=38)e.beginPath(),e.moveTo(T,o),e.lineTo(T+(T-t/2)*.16,i),e.stroke();const m=Math.min(260,t*.6),F=Math.min(310,t*.72);e.fillStyle="#9E1F46",e.beginPath(),e.moveTo(t/2-m/2,o),e.lineTo(t/2+m/2,o),e.lineTo(t/2+F/2,i),e.lineTo(t/2-F/2,i),e.closePath(),e.fill(),e.strokeStyle="#F2C96B",e.lineWidth=2.6,e.beginPath(),e.moveTo(t/2-m/2+8,o),e.lineTo(t/2-F/2+10,i),e.moveTo(t/2+m/2-8,o),e.lineTo(t/2+F/2-10,i),e.stroke();const H=e.createLinearGradient(0,o,0,o+Math.min(26,B*.5));H.addColorStop(0,"rgba(34, 8, 18, 0.36)"),H.addColorStop(1,"rgba(34, 8, 18, 0)"),e.fillStyle=H,e.fillRect(0,o,t,Math.min(26,B*.5))}}function po(e,t,i,r,o){const a="#152723",c=e.createLinearGradient(0,0,0,r);c.addColorStop(0,"#223A35"),c.addColorStop(.55,"#2E4E46"),c.addColorStop(1,"#1E3530"),e.fillStyle=c,e.fillRect(0,0,t,r),e.strokeStyle="rgba(134, 239, 172, 0.07)",e.lineWidth=1.4;for(let y=48;y<t;y+=72)e.beginPath(),e.moveTo(y,0),e.lineTo(y,r),e.stroke();e.beginPath(),e.moveTo(0,r*.45),e.lineTo(t,r*.45),e.stroke();const l=e.createRadialGradient(t/2,r*.54,24,t/2,r*.54,Math.min(t*.56,r*.85));l.addColorStop(0,"rgba(110, 231, 183, 0.34)"),l.addColorStop(.55,"rgba(52, 211, 153, 0.14)"),l.addColorStop(1,"rgba(16, 185, 129, 0)"),e.fillStyle=l,e.fillRect(0,0,t,r);const d=Math.min(r*.45,t*.33,162),n=t/2,u=Math.max(d+46,r*.56);e.beginPath(),e.arc(n,u,d+16,0,Math.PI*2),e.fillStyle="#1B302B",e.fill(),e.strokeStyle=a,e.lineWidth=2.8,e.stroke(),e.fillStyle="#3B5C54",e.strokeStyle=a,e.lineWidth=2.4,V(e,n+d-6,u-d*.48,28,24,5),e.fill(),e.stroke(),V(e,n+d-6,u+d*.28,28,24,5),e.fill(),e.stroke();const f=e.createRadialGradient(n,u-d*.2,14,n,u,d);f.addColorStop(0,"#6F9F91"),f.addColorStop(.65,"#4A7368"),f.addColorStop(1,"#33524A"),e.beginPath(),e.arc(n,u,d,0,Math.PI*2),e.fillStyle=f,e.fill(),e.strokeStyle=a,e.lineWidth=2.8,e.stroke();for(let y=0;y<12;y++){const k=y*Math.PI*2/12,w=n+Math.cos(k)*(d-11),B=u+Math.sin(k)*(d-11);e.beginPath(),e.arc(w,B,4.4,0,Math.PI*2),e.fillStyle="#99C7B9",e.fill(),e.strokeStyle=a,e.lineWidth=1.5,e.stroke()}e.beginPath(),e.arc(n,u,d*.72,0,Math.PI*2),e.strokeStyle="rgba(21, 39, 35, 0.55)",e.lineWidth=2.6,e.stroke(),e.strokeStyle="#8BC2B2",e.lineWidth=5.5;for(let y=0;y<6;y++){const k=y*Math.PI/3+Math.PI/6;e.beginPath(),e.moveTo(n+Math.cos(k)*(d*.18),u+Math.sin(k)*(d*.18)),e.lineTo(n+Math.cos(k)*(d*.62),u+Math.sin(k)*(d*.62)),e.stroke()}e.beginPath(),e.arc(n,u,d*.22,0,Math.PI*2),e.fillStyle="#2B4740",e.fill(),e.strokeStyle="#34D399",e.lineWidth=2.6,e.stroke();const $=n-d-26,p=t-(n+d+26),h=(y,k)=>{const w=Math.max(54,r*.18),B=r-w;e.fillStyle="#1B302B",e.strokeStyle=a,e.lineWidth=2.3,V(e,y,w,k,B+4,7),e.fill(),e.stroke(),e.fillStyle="#26423B",e.fillRect(y+5,w+8,k-10,B-8);for(let M=w+14;M<r-18;M+=24)e.fillStyle="#142420",V(e,y+8,M,k-16,16,3.5),e.fill(),e.fillStyle="rgba(110, 231, 183, 0.2)",e.fillRect(y+12,M+6.5,Math.max(12,k-38),3)};if($>=42&&r>130){const y=Math.min(86,$-4);h(10,y)}if(p>=42&&r>130){const y=Math.min(86,p-4);h(t-10-y,y)}e.fillStyle="#162824",e.fillRect(0,0,t,13),e.fillStyle="rgba(52, 211, 153, 0.38)",e.fillRect(0,13,t,2);const s=i-o;if(s>4){const y=e.createLinearGradient(0,o,0,i);y.addColorStop(0,"#182A26"),y.addColorStop(.32,"#243C36"),y.addColorStop(1,"#172723"),e.fillStyle=y,e.fillRect(0,o,t,s),e.strokeStyle="rgba(110, 231, 183, 0.12)",e.lineWidth=1.2,e.beginPath(),e.moveTo(0,o+s*.4),e.lineTo(t,o+s*.4);for(let w=1;w<=5;w++){const B=t/6*w,M=t/2+(B-t/2)*1.28;e.moveTo(B,o),e.lineTo(M,i)}e.stroke();const k=e.createLinearGradient(0,o,0,o+Math.min(28,s*.6));k.addColorStop(0,"rgba(52, 211, 153, 0.24)"),k.addColorStop(1,"rgba(52, 211, 153, 0)"),e.fillStyle=k,e.fillRect(0,o,t,Math.min(28,s*.6))}}function Ne(e,t,i,r,o,a,c,l){e.fillStyle=a,e.strokeStyle=l,e.lineWidth=2,V(e,t,i,r,o,4.5),e.fill(),e.stroke(),e.fillStyle="rgba(255, 255, 255, 0.22)",e.fillRect(t+2.5,i+2.5,r-5,4),e.fillStyle=c;const d=Math.max(6,Math.min(10,r*.2));e.fillRect(t+r/2-d/2,i+1,d,Math.min(o*.46,15))}function wo(e,t,i,r,o){if(e.save(),t==="garage")for(let a=0;a<11;a++){const c=a*1.73+.5,l=(o*(.04+a%3*.015)+c*.37)%1,d=34+l*Math.max(60,r-48),n=24+l*Math.min(120,i*.28),u=i/2+Math.sin(o*.7+c*3.1)*n*.78,f=Math.sin(l*Math.PI)*.55;e.fillStyle=`rgba(255, 246, 196, ${f.toFixed(3)})`,e.beginPath(),e.arc(u,d,1.5+a%3*.65,0,Math.PI*2),e.fill()}else if(t==="pickup"){const a=Math.min(326,Math.max(206,i*.59)),c=(i-a)/2,l=i-(c+a)-14;if(l>=50&&r>165){const d=Math.min(118,l-6),n=i-Math.max(8,(l-d)*.5)-d,u=Math.min(24,d*.32),f=n+d/2,$=Math.max(68,r*.19),p=o*.08-Math.PI/2,h=Math.floor(o)%60/60*Math.PI*2-Math.PI/2;e.strokeStyle="#33536B",e.lineWidth=2.5,e.lineCap="round",e.beginPath(),e.moveTo(f,$),e.lineTo(f+Math.cos(p)*(u*.54),$+Math.sin(p)*(u*.54)),e.stroke(),e.strokeStyle="#E6224C",e.lineWidth=1.7,e.beginPath(),e.moveTo(f,$),e.lineTo(f+Math.cos(h)*(u*.72),$+Math.sin(h)*(u*.72)),e.stroke(),e.beginPath(),e.arc(f,$,2.8,0,Math.PI*2),e.fillStyle="#0A92E6",e.fill()}}else if(t==="customs"){if(r>140){const c=12+Math.min(34,Math.max(20,i*.064))+11,l=Math.max(82,r*.36)-7,d=.5+.5*Math.sin(o*3.8),n=e.createRadialGradient(c,l,3,c,l,32+d*18);n.addColorStop(0,`rgba(251, 191, 36, ${(.36+d*.34).toFixed(3)})`),n.addColorStop(1,"rgba(251, 191, 36, 0)"),e.fillStyle=n,e.beginPath(),e.arc(c,l,50,0,Math.PI*2),e.fill()}}else if(t==="auction_house")for(let a=0;a<9;a++){const c=a*2.17+.3,l=Math.pow(.5+.5*Math.sin(o*1.9+c*2.3),3);if(l<.08)continue;const d=i/2+Math.sin(c*4.7)*Math.min(130,i*.3),n=44+c*43%Math.max(60,r-72),u=2.4+l*4;e.fillStyle=`rgba(255, 240, 170, ${(l*.72).toFixed(3)})`,e.beginPath(),e.moveTo(d,n-u),e.lineTo(d+u*.32,n-u*.32),e.lineTo(d+u,n),e.lineTo(d+u*.32,n+u*.32),e.lineTo(d,n+u),e.lineTo(d-u*.32,n+u*.32),e.lineTo(d-u,n),e.lineTo(d-u*.32,n-u*.32),e.closePath(),e.fill()}else if(t==="secret_vault"){const a=Math.min(r*.45,i*.33,162),c=i/2,l=Math.max(a+46,r*.56),d=.45+.55*Math.sin(o*2.1);e.strokeStyle=`rgba(52, 211, 153, ${(.2+d*.28).toFixed(3)})`,e.lineWidth=3.8,e.beginPath(),e.arc(c,l,a+7,0,Math.PI*2),e.stroke();const n=c-a-26,u=i-(c+a+26),f=($,p,h)=>{const s=Math.max(54,r*.18);let y=0;for(let k=s+14;k<r-18;k+=24){const w=Math.sin(o*(1.8+y%4*.7)+y*1.9+h)>-.15;e.fillStyle=w?y%5===0?"#38BDF8":y%7===0?"#FBBF24":"#34D399":"rgba(52, 211, 153, 0.16)",e.beginPath(),e.arc($+p-15,k+8,2.8,0,Math.PI*2),e.fill(),y++}};if(n>=42&&r>130&&f(10,Math.min(86,n-4),0),u>=42&&r>130){const $=Math.min(86,u-4);f(i-10-$,$,2.4)}}e.restore()}function $o(e,t,i,r,o){e.save(),e.lineJoin="round",e.lineCap="round";const a=i/2,c=Math.min(204,i*.46);if(t==="garage"){const l=e.createLinearGradient(a,32,a,r);l.addColorStop(0,"rgba(255, 228, 102, 0.42)"),l.addColorStop(.7,"rgba(255, 228, 102, 0.12)"),l.addColorStop(1,"rgba(255, 228, 102, 0.02)"),e.fillStyle=l,e.beginPath(),e.moveTo(a-26,31),e.lineTo(a+26,31),e.lineTo(a+c,r),e.lineTo(a-c,r),e.closePath(),e.fill(),e.strokeStyle=ye,e.lineWidth=3,e.beginPath(),e.moveTo(a,0),e.lineTo(a,14),e.stroke(),e.fillStyle="#FF8C1A",e.beginPath(),e.moveTo(a-12,13),e.lineTo(a+12,13),e.lineTo(a+32,31),e.lineTo(a-32,31),e.closePath(),e.fill(),e.fillStyle="rgba(255, 255, 255, 0.24)",e.beginPath(),e.moveTo(a-10,15),e.lineTo(a-3,15),e.lineTo(a-14,29),e.lineTo(a-24,29),e.closePath(),e.fill(),e.strokeStyle=ye,e.lineWidth=2.6,e.beginPath(),e.moveTo(a-12,13),e.lineTo(a+12,13),e.lineTo(a+32,31),e.lineTo(a-32,31),e.closePath(),e.stroke(),e.fillStyle="#FFE866",e.beginPath(),e.arc(a,32,8,0,Math.PI),e.fill(),e.lineWidth=2,e.stroke()}else if(t==="pickup"){const l=Math.min(154,i*.34),d=e.createLinearGradient(a,28,a,r);d.addColorStop(0,"rgba(255, 255, 255, 0.44)"),d.addColorStop(.65,"rgba(224, 244, 255, 0.14)"),d.addColorStop(1,"rgba(224, 244, 255, 0.02)"),e.fillStyle=d,e.beginPath(),e.moveTo(a-l*.46,28),e.lineTo(a+l*.46,28),e.lineTo(a+c*1.08,r),e.lineTo(a-c*1.08,r),e.closePath(),e.fill(),e.strokeStyle=ye,e.lineWidth=2.2,e.beginPath(),e.moveTo(a-l*.36,0),e.lineTo(a-l*.36,15),e.moveTo(a+l*.36,0),e.lineTo(a+l*.36,15),e.stroke(),e.fillStyle="#0A92E6",e.strokeStyle=ye,e.lineWidth=2.4,V(e,a-l/2,14,l,11,5),e.fill(),e.stroke(),e.fillStyle="#FFFFFF",V(e,a-l/2+7,23,l-14,6,2.5),e.fill(),e.lineWidth=1.8,e.stroke()}else if(t==="customs"){const l=e.createLinearGradient(a,34,a,r);l.addColorStop(0,"rgba(254, 249, 195, 0.38)"),l.addColorStop(.7,"rgba(226, 232, 240, 0.12)"),l.addColorStop(1,"rgba(226, 232, 240, 0.01)"),e.fillStyle=l,e.beginPath(),e.moveTo(a-32,33),e.lineTo(a+32,33),e.lineTo(a+c,r),e.lineTo(a-c,r),e.closePath(),e.fill(),e.fillStyle="#475569",e.strokeStyle=ye,e.lineWidth=2.2,e.fillRect(a-5.5,0,11,15),e.strokeRect(a-5.5,0,11,15),e.fillStyle="#3B4861",e.beginPath(),e.moveTo(a-17,14),e.lineTo(a+17,14),e.lineTo(a+38,33),e.lineTo(a-38,33),e.closePath(),e.fill(),e.lineWidth=2.6,e.stroke(),e.fillStyle="#FACC15",e.fillRect(a-24,21,48,4.5),e.fillStyle="#FEF9C3",e.beginPath(),e.arc(a,33,11.5,0,Math.PI),e.fill(),e.strokeStyle=ye,e.lineWidth=1.9,e.stroke()}else if(t==="auction_house"){const l=.94+.06*Math.sin(o*2.4),d=e.createLinearGradient(a,36,a,r);d.addColorStop(0,`rgba(255, 235, 150, ${(.42*l).toFixed(3)})`),d.addColorStop(.7,"rgba(255, 224, 130, 0.11)"),d.addColorStop(1,"rgba(255, 224, 130, 0)"),e.fillStyle=d,e.beginPath(),e.moveTo(a-42,32),e.lineTo(a+42,32),e.lineTo(a+c*1.06,r),e.lineTo(a-c*1.06,r),e.closePath(),e.fill(),e.strokeStyle=ye,e.lineWidth=4,e.beginPath(),e.moveTo(a,0),e.lineTo(a,28),e.stroke(),e.strokeStyle="#F2C96B",e.lineWidth=2.2,e.stroke(),e.strokeStyle=ye,e.lineWidth=5,e.beginPath(),e.moveTo(a-46,22),e.quadraticCurveTo(a-23,35,a,26),e.quadraticCurveTo(a+23,35,a+46,22),e.stroke(),e.strokeStyle="#F7DC8C",e.lineWidth=2.4,e.stroke();for(const[n,u]of[[a-46,18],[a-22,23],[a,21],[a+22,23],[a+46,18]])e.fillStyle="#FFF7C2",e.strokeStyle=ye,e.lineWidth=1.8,e.beginPath(),e.arc(n,u,5.4,0,Math.PI*2),e.fill(),e.stroke();e.fillStyle="#FFFDF6",e.strokeStyle=ye,e.lineWidth=1.8,e.beginPath(),e.moveTo(a,28),e.lineTo(a+5.5,36),e.lineTo(a,43),e.lineTo(a-5.5,36),e.closePath(),e.fill(),e.stroke()}else{const l=Math.min(164,i*.34),d=.9+.1*Math.sin(o*3),n=e.createLinearGradient(a,28,a,r);n.addColorStop(0,`rgba(110, 231, 183, ${(.34*d).toFixed(3)})`),n.addColorStop(.55,"rgba(52, 211, 153, 0.11)"),n.addColorStop(1,"rgba(16, 185, 129, 0.01)"),e.fillStyle=n,e.beginPath(),e.moveTo(a-l*.44,28),e.lineTo(a+l*.44,28),e.lineTo(a+c*1.06,r),e.lineTo(a-c*1.06,r),e.closePath(),e.fill(),e.fillStyle="#25423B",e.strokeStyle=ye,e.lineWidth=2.5,e.beginPath(),e.moveTo(a-l*.42,0),e.lineTo(a+l*.42,0),e.lineTo(a+l*.5,22),e.lineTo(a-l*.5,22),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#34D399",V(e,a-l*.4,20,l*.8,6.5,3),e.fill(),e.lineWidth=1.9,e.stroke(),e.fillStyle="#D1FAE5",e.fillRect(a-l*.34,22,l*.68,2.5)}e.restore()}class sa{constructor(){b(this,"cacheCanvas",null);b(this,"cacheKey","")}draw(t,i,r,o,a){const c=Math.round(r),l=Math.round(o),d=`${i}|${c}|${l}|${a}`;if(!this.cacheCanvas||this.cacheKey!==d){this.cacheCanvas=this.cacheCanvas||document.createElement("canvas"),this.cacheCanvas.width=Math.max(1,Math.round(c*a)),this.cacheCanvas.height=Math.max(1,Math.round(l*a));const n=this.cacheCanvas.getContext("2d");n&&(n.save(),n.scale(a,a),n.clearRect(0,0,c,l),bo(n,i,c,l),n.restore()),this.cacheKey=d}t.drawImage(this.cacheCanvas,0,0,r,o)}}function bo(e,t,i,r){if(e.save(),e.lineJoin="round",e.lineCap="round",t==="garage"){const a=e.createLinearGradient(0,0,0,r);a.addColorStop(0,"#E8C597"),a.addColorStop(.5,"#DFB682"),a.addColorStop(1,"#CE9F6A"),e.fillStyle=a,e.fillRect(0,0,i,r);const c=44;for(let l=0;l<r;l+=c)e.fillStyle="rgba(116, 70, 32, 0.14)",e.fillRect(0,l,i,2),e.fillStyle="rgba(255, 245, 224, 0.2)",e.fillRect(0,l+2,i,1.5),e.strokeStyle="rgba(130, 82, 42, 0.1)",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,l+18),e.bezierCurveTo(i*.33,l+12,i*.66,l+24,i,l+16),e.stroke()}else if(t==="pickup"){const a=e.createLinearGradient(0,0,0,r);a.addColorStop(0,"#D4EEFC"),a.addColorStop(1,"#BBE1F7"),e.fillStyle=a,e.fillRect(0,0,i,r),e.strokeStyle="rgba(10, 146, 230, 0.14)",e.lineWidth=1;const c=30;e.beginPath();for(let l=c;l<i;l+=c)e.moveTo(l,0),e.lineTo(l,r);for(let l=c;l<r;l+=c)e.moveTo(0,l),e.lineTo(i,l);e.stroke()}else if(t==="customs"){const a=e.createLinearGradient(0,0,i,r);a.addColorStop(0,"#B9C7DC"),a.addColorStop(.5,"#CED9E9"),a.addColorStop(1,"#A4B5CE"),e.fillStyle=a,e.fillRect(0,0,i,r),e.fillStyle="rgba(255, 255, 255, 0.16)",e.beginPath(),e.moveTo(i*.15,0),e.lineTo(i*.42,0),e.lineTo(i*.1,r),e.lineTo(-i*.12,r),e.closePath(),e.fill()}else if(t==="auction_house"){const a=e.createRadialGradient(i/2,r/2,24,i/2,r/2,Math.max(i,r)*.68);a.addColorStop(0,"#A53B62"),a.addColorStop(1,"#681B38"),e.fillStyle=a,e.fillRect(0,0,i,r)}else{const a=e.createRadialGradient(i/2,r/2,20,i/2,r/2,Math.max(i,r)*.68);a.addColorStop(0,"#335950"),a.addColorStop(1,"#1B302B"),e.fillStyle=a,e.fillRect(0,0,i,r),e.strokeStyle="rgba(52, 211, 153, 0.11)",e.lineWidth=1;const c=30;e.beginPath();for(let l=c;l<i;l+=c)e.moveTo(l,0),e.lineTo(l,r);for(let l=c;l<r;l+=c)e.moveTo(0,l),e.lineTo(i,l);e.stroke()}const o=e.createRadialGradient(i/2,r/2,Math.min(i,r)*.16,i/2,r/2,Math.max(i,r)*.72);o.addColorStop(0,"rgba(255, 255, 255, 0.08)"),o.addColorStop(1,"rgba(20, 12, 8, 0.18)"),e.fillStyle=o,e.fillRect(0,0,i,r),e.restore()}function la(e){let t="";switch(e){case"garage":t=`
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
        <!-- Soft warm overhead light beam + hanging workshop lamp -->
        <polygon points="162,22 198,22 336,420 24,420" fill="url(#trCone)"/>
        <g class="trade-bg-lamp">
          <line x1="180" y1="-8" x2="180" y2="14" stroke="#2B1B12" stroke-width="2.4"/>
          <polygon points="171,12 189,12 200,24 160,24" fill="#FF8C1A" stroke="#2B1B12" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M175,24 A5,5 0 0,0 185,24 Z" fill="#FFE866" stroke="#2B1B12" stroke-width="1.4"/>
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
        <!-- Sleek overhead linear LED shop fixture -->
        <polygon points="157,22 203,22 340,420 20,420" fill="url(#trCone)"/>
        <g class="trade-bg-lamp">
          <line x1="164" y1="-8" x2="164" y2="14" stroke="#2B1B12" stroke-width="1.8"/>
          <line x1="196" y1="-8" x2="196" y2="14" stroke="#2B1B12" stroke-width="1.8"/>
          <rect x="155" y="13" width="50" height="8" rx="4" fill="#0A92E6" stroke="#2B1B12" stroke-width="2"/>
          <rect x="160" y="20" width="40" height="4" rx="2" fill="#FFFFFF" stroke="#2B1B12" stroke-width="1.3"/>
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
        <!-- Industrial overhead spotlight -->
        <polygon points="158,24 202,24 338,420 22,420" fill="url(#trCone)"/>
        <g class="trade-bg-lamp">
          <rect x="176" y="-8" width="8" height="22" fill="#475569" stroke="#2B1B12" stroke-width="1.8"/>
          <polygon points="168,12 192,12 205,24 155,24" fill="#3B4861" stroke="#2B1B12" stroke-width="2.1" stroke-linejoin="round"/>
          <rect x="164" y="16" width="32" height="3.2" fill="#FACC15"/>
          <path d="M174,24 A6,5 0 0,0 186,24 Z" fill="#FEF08A" stroke="#2B1B12" stroke-width="1.4"/>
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
        <!-- Brass chandelier & golden light cone -->
        <polygon points="157,25 203,25 340,420 20,420" fill="url(#trCone)"/>
        <g class="trade-bg-lamp">
          <line x1="180" y1="-8" x2="180" y2="22" stroke="#2B1B12" stroke-width="2.6"/>
          <path d="M159,18 Q170,27 180,22 Q190,27 201,18" fill="none" stroke="#2B1B12" stroke-width="3.4" stroke-linecap="round"/>
          <path d="M159,18 Q170,27 180,22 Q190,27 201,18" fill="none" stroke="#F7DC8C" stroke-width="1.7" stroke-linecap="round"/>
          <circle cx="159" cy="15" r="3.4" fill="#FFF7C2" stroke="#2B1B12" stroke-width="1.4"/>
          <circle cx="180" cy="18" r="3.5" fill="#FFF7C2" stroke="#2B1B12" stroke-width="1.4"/>
          <circle cx="201" cy="15" r="3.4" fill="#FFF7C2" stroke="#2B1B12" stroke-width="1.4"/>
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
        <!-- Overhead scanner bar & emerald beam -->
        <polygon points="157,22 203,22 340,420 20,420" fill="url(#trCone)"/>
        <g class="trade-bg-lamp">
          <rect x="164" y="-8" width="32" height="15" fill="#1E3530" stroke="#2B1B12" stroke-width="1.8"/>
          <polygon points="158,4 202,4 206,19 154,19" fill="#25423B" stroke="#2B1B12" stroke-width="2"/>
          <rect x="160" y="17" width="40" height="4.5" rx="2" fill="#34D399" stroke="#2B1B12" stroke-width="1.4"/>
        </g>
      `;break}return`<svg class="trade-bg-svg" viewBox="0 0 360 280" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${t}</svg>`}const be="#2B1B12",at="rgba(43, 27, 18, 0.48)";function Ge(e,t){let i=2166136261;for(let r=0;r<e.length;r++)i^=e.charCodeAt(r),i=Math.imul(i,16777619);return Math.abs(i)%Math.max(1,t)}function So(e){return e.startsWith("CUS")||e.startsWith("TYO")||e.startsWith("X-")?{header:"#E6224C",tint:"#FFE2EA"}:e.startsWith("SEL")||e.startsWith("GVA")?{header:"#0A92E6",tint:"#DDF3FF"}:{header:"#C77406",tint:"#FEF3C7"}}function Zt(e,t,i,r,o,a,c,l){switch(e.save(),e.lineJoin="round",e.lineCap="round",t.conditionId){case"dented":{const d=Ge(t.uid,4);if(d===0)e.fillStyle="rgba(43, 27, 18, 0.22)",e.beginPath(),e.moveTo(i+12,r+16),e.lineTo(i+30,r+12),e.lineTo(i+46,r+2),e.lineTo(i+36,r+30),e.lineTo(i+8,r+40),e.closePath(),e.fill(),e.strokeStyle="rgba(255, 253, 246, 0.45)",e.lineWidth=2.4,e.beginPath(),e.moveTo(i+44,r+6),e.lineTo(i+34,r+28),e.lineTo(i+10,r+38),e.stroke(),e.strokeStyle=at,e.lineWidth=2,e.beginPath(),e.moveTo(i+14,r+17),e.lineTo(i+32,r+25),e.lineTo(i+48,r+18),e.moveTo(i+32,r+25),e.lineTo(i+26,r+45),e.moveTo(i+8,r+39),e.lineTo(i+22,r+50),e.stroke(),e.strokeStyle="rgba(43, 27, 18, 0.34)",e.lineWidth=1.8,e.beginPath(),e.moveTo(i+o-24,r+a-5),e.lineTo(i+o-9,r+a-18),e.moveTo(i+o-15,r+a-5),e.lineTo(i+o-5,r+a-12),e.stroke();else if(d===1){const n=i+o;e.fillStyle="rgba(43, 27, 18, 0.22)",e.beginPath(),e.moveTo(n-12,r+16),e.lineTo(n-30,r+12),e.lineTo(n-46,r+2),e.lineTo(n-36,r+30),e.lineTo(n-8,r+40),e.closePath(),e.fill(),e.strokeStyle="rgba(255, 253, 246, 0.45)",e.lineWidth=2.4,e.beginPath(),e.moveTo(n-44,r+6),e.lineTo(n-34,r+28),e.lineTo(n-10,r+38),e.stroke(),e.strokeStyle=at,e.lineWidth=2,e.beginPath(),e.moveTo(n-14,r+17),e.lineTo(n-32,r+25),e.lineTo(n-48,r+18),e.moveTo(n-32,r+25),e.lineTo(n-26,r+45),e.moveTo(n-8,r+39),e.lineTo(n-22,r+50),e.stroke(),e.strokeStyle="rgba(43, 27, 18, 0.34)",e.lineWidth=1.8,e.beginPath(),e.moveTo(i+22,r+a-5),e.lineTo(i+8,r+a-18),e.moveTo(i+14,r+a-5),e.lineTo(i+5,r+a-12),e.stroke()}else if(d===2){const n=i+o*.5;e.fillStyle="rgba(43, 27, 18, 0.19)",e.beginPath(),e.moveTo(n-46,r+2),e.quadraticCurveTo(n,r+20,n+46,r+2),e.lineTo(n+30,r+34),e.quadraticCurveTo(n,r+42,n-30,r+34),e.closePath(),e.fill(),e.strokeStyle="rgba(255, 253, 246, 0.42)",e.lineWidth=2.2,e.beginPath(),e.moveTo(n-32,r+32),e.quadraticCurveTo(n,r+40,n+32,r+32),e.stroke(),e.strokeStyle=at,e.lineWidth=1.9,e.beginPath(),e.moveTo(n-42,r+14),e.lineTo(n-18,r+24),e.lineTo(n+16,r+26),e.lineTo(n+40,r+13),e.moveTo(n-18,r+24),e.lineTo(n-26,r+46),e.moveTo(n+16,r+26),e.lineTo(n+26,r+44),e.stroke()}else{const n=r+a*.52;e.fillStyle="rgba(43, 27, 18, 0.2)",e.beginPath(),e.moveTo(i,n-26),e.lineTo(i+13,n),e.lineTo(i,n+26),e.lineTo(i+32,n+12),e.lineTo(i+34,n-12),e.closePath(),e.fill();const u=i+o;e.beginPath(),e.moveTo(u,n-24),e.lineTo(u-12,n+2),e.lineTo(u,n+26),e.lineTo(u-30,n+14),e.lineTo(u-32,n-10),e.closePath(),e.fill(),e.strokeStyle=at,e.lineWidth=2,e.beginPath(),e.moveTo(i+12,n),e.lineTo(i+44,n-10),e.moveTo(i+12,n),e.lineTo(i+40,n+14),e.moveTo(u-11,n+2),e.lineTo(u-42,n-8),e.moveTo(u-11,n+2),e.lineTo(u-38,n+14),e.stroke()}break}case"dusty":{const d=Ge(t.uid,3);if(d===0){const n=[[i+26,r+20,16,.56],[i+50,r+14,12,.46],[i+18,r+42,11,.44],[i+o-24,r+18,15,.52],[i+o-32,r+a-16,13,.44],[i+36,r+a-14,11,.38]];for(const[u,f,$,p]of n)e.fillStyle=`rgba(238, 229, 210, ${p})`,e.beginPath(),e.arc(u,f,$,0,Math.PI*2),e.fill();e.fillStyle="rgba(244, 236, 218, 0.46)",e.fillRect(i+4,r+2,o-8,9),e.strokeStyle="rgba(255, 253, 246, 0.86)",e.lineWidth=1.7,e.beginPath(),e.moveTo(i+2,r+2),e.lineTo(i+48,r+15),e.moveTo(i+2,r+2),e.lineTo(i+18,r+46),e.moveTo(i+2,r+2),e.lineTo(i+34,r+34),e.moveTo(i+11,r+26),e.quadraticCurveTo(i+22,r+21,i+29,r+10),e.moveTo(i+17,r+42),e.quadraticCurveTo(i+34,r+30,i+44,r+15),e.stroke()}else if(d===1){const n=i+o;e.fillStyle="rgba(238, 229, 210, 0.44)",e.beginPath(),e.ellipse(i+o*.38,r+a*.46,56,22,-.25,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(n-36,r+28,32,18,.2,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(43, 27, 18, 0.12)",e.lineWidth=4,e.beginPath(),e.moveTo(i+28,r+58),e.quadraticCurveTo(i+58,r+42,i+92,r+48),e.moveTo(i+34,r+68),e.quadraticCurveTo(i+64,r+52,i+96,r+58),e.stroke(),e.strokeStyle="rgba(255, 253, 246, 0.88)",e.lineWidth=1.7,e.beginPath(),e.moveTo(n-2,r+2),e.lineTo(n-48,r+14),e.moveTo(n-2,r+2),e.lineTo(n-16,r+46),e.moveTo(n-2,r+2),e.lineTo(n-34,r+34),e.moveTo(n-10,r+26),e.quadraticCurveTo(n-22,r+20,n-29,r+9),e.moveTo(n-15,r+42),e.quadraticCurveTo(n-33,r+30,n-44,r+14),e.moveTo(n-34,r+34),e.lineTo(n-34,r+56),e.stroke(),e.fillStyle=be,e.beginPath(),e.arc(n-34,r+57,2.4,0,Math.PI*2),e.fill()}else{e.fillStyle="rgba(92, 62, 38, 0.16)",e.beginPath(),e.arc(i+44,r+64,22,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(92, 62, 38, 0.24)",e.lineWidth=1.8,e.stroke(),e.fillStyle="rgba(92, 62, 38, 0.13)",e.beginPath(),e.arc(i+62,r+76,13,0,Math.PI*2),e.fill();const n=[[i+20,r+a-12,20,.56],[i+48,r+a-8,15,.44],[i+o-22,r+a-14,18,.5],[i+o*.5,r+12,26,.36]];for(const[u,f,$,p]of n)e.fillStyle=`rgba(232, 222, 200, ${p})`,e.beginPath(),e.arc(u,f,$,0,Math.PI*2),e.fill();e.strokeStyle="rgba(255, 253, 246, 0.8)",e.lineWidth=1.6,e.beginPath(),e.moveTo(i+2,r+a-2),e.lineTo(i+38,r+a-12),e.moveTo(i+2,r+a-2),e.lineTo(i+14,r+a-38),e.moveTo(i+2,r+a-2),e.lineTo(i+28,r+a-28),e.moveTo(i+9,r+a-24),e.quadraticCurveTo(i+19,r+a-18,i+25,r+a-9),e.stroke(),e.fillStyle="rgba(255, 250, 236, 0.7)";for(const[u,f,$]of[[i+30,r+28,2],[i+86,r+22,1.8],[i+o-44,r+36,2.2],[i+58,r+102,1.7],[i+o-28,r+62,1.9]])e.beginPath(),e.arc(u,f,$,0,Math.PI*2),e.fill()}break}case"wax_sealed":{const d=Ge(t.uid,2),n=(u,f,$,p)=>{e.strokeStyle=be,e.lineWidth=5,e.beginPath(),e.moveTo(u,f),e.lineTo($,p),e.stroke(),e.strokeStyle="#EAD2A3",e.lineWidth=2.4,e.beginPath(),e.moveTo(u,f),e.lineTo($,p),e.stroke()};if(d===0)n(i+2,l,i+o-2,l),n(c,r+2,c,r+a-2),e.save(),e.translate(c,l),e.fillStyle="rgba(43, 27, 18, 0.24)",e.beginPath(),e.arc(1,2,9.5,0,Math.PI*2),e.fill(),e.fillStyle="#C81E45",e.strokeStyle=be,e.lineWidth=2,e.beginPath(),e.ellipse(0,0,9.5,8.8,.2,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8A112F",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,5.5,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255, 253, 246, 0.45)",e.beginPath(),e.arc(-2.6,-2.5,1.8,0,Math.PI*2),e.fill(),e.restore();else{const u=i+o*.28,f=i+o*.72;n(u,r+2,u,r+a-2),n(f,r+2,f,r+a-2),e.save(),e.translate(u,l),e.fillStyle="rgba(43, 27, 18, 0.22)",e.beginPath(),e.roundRect(-8,-6,17,15,4),e.fill(),e.fillStyle="#B8A99A",e.strokeStyle=be,e.lineWidth=2,e.beginPath(),e.roundRect(-8.5,-7,17,14,4),e.fill(),e.stroke(),e.strokeStyle="#6E6055",e.lineWidth=1.5,e.beginPath(),e.moveTo(-4,-2),e.lineTo(4,-2),e.moveTo(-4,2),e.lineTo(4,2),e.stroke(),e.restore()}break}}e.restore()}function xt(e,t,i,r,o=.04){const u=So(t.originCode).header,f=_e(t.stickerText),$=t.conditionId==="no_address";if(e.save(),e.translate(i,r),e.rotate(o),e.lineJoin="round",e.lineCap="round",$){const s=Ge(t.uid,2);e.fillStyle="rgba(255, 248, 232, 0.38)",e.beginPath(),e.roundRect(-51,-26,102,52,6),e.fill(),e.strokeStyle="rgba(43, 27, 18, 0.2)",e.setLineDash([4,3]),e.lineWidth=1.2,e.stroke(),e.setLineDash([]);const y=(k=0,w=0)=>{e.beginPath(),s===0?(e.moveTo(-45+k,-26+w),e.lineTo(45+k,-26+w),e.quadraticCurveTo(51+k,-26+w,51+k,-20+w),e.lineTo(51+k,6+w),e.lineTo(37+k,10+w),e.lineTo(27+k,-26+32.5+w),e.lineTo(13+k,13+w),e.lineTo(-1+k,9+w),e.lineTo(-19+k,17+w),e.lineTo(-33+k,13+w),e.lineTo(-45+k,19+w),e.lineTo(-51+k,15+w),e.lineTo(-51+k,-20+w),e.quadraticCurveTo(-51+k,-26+w,-45+k,-26+w)):(e.moveTo(-45+k,-26+w),e.lineTo(45+k,-26+w),e.quadraticCurveTo(51+k,-26+w,51+k,-20+w),e.lineTo(51+k,17+w),e.lineTo(39+k,12+w),e.lineTo(29+k,18+w),e.lineTo(17+k,-26+35.5+w),e.lineTo(-3+k,13+w),e.lineTo(-15+k,7+w),e.lineTo(-31+k,11+w),e.lineTo(-43+k,-26+32.5+w),e.lineTo(-51+k,10+w),e.lineTo(-51+k,-20+w),e.quadraticCurveTo(-51+k,-26+w,-45+k,-26+w)),e.closePath()};e.fillStyle="rgba(43, 27, 18, 0.18)",y(1.5,2.5),e.fill(),e.save(),y(0,0),e.fillStyle="#FFFDF6",e.fill(),e.clip(),e.fillStyle=u,e.fillRect(-51,-26,102,17),e.strokeStyle=be,e.lineWidth=1.6,e.beginPath(),e.moveTo(-51,-9),e.lineTo(51,-9),e.stroke(),e.fillStyle="#FFFDF6",e.font='900 10.5px "Nunito Variable", ui-rounded, -apple-system, sans-serif',e.textAlign="left",e.textBaseline="middle",e.fillText(t.originCode,-51+5.5,-26+17/2+.5),e.textAlign="right",e.font="800 9.5px ui-monospace, monospace",e.fillText(Tt(t.weightKg),51-5.5,-26+17/2+.5),e.fillStyle=be,e.textAlign="left",e.font='900 9.6px "Nunito Variable", ui-rounded, -apple-system, sans-serif',e.fillText(f,-51+5.5,-1,90),e.restore(),e.strokeStyle=be,e.lineWidth=2,y(0,0),e.stroke(),e.restore();return}e.fillStyle="rgba(43, 27, 18, 0.18)",e.beginPath(),e.roundRect(-51+1.5,-26+2.5,102,52,6),e.fill(),e.fillStyle="#FFFDF6",e.beginPath(),e.roundRect(-51,-26,102,52,6),e.fill(),e.fillStyle=u,e.beginPath(),e.roundRect(-51,-26,102,17,[6,6,0,0]),e.fill(),e.strokeStyle=be,e.lineWidth=2.1,e.beginPath(),e.roundRect(-51,-26,102,52,6),e.stroke(),e.lineWidth=1.6,e.beginPath(),e.moveTo(-51,-9),e.lineTo(51,-9),e.stroke(),e.fillStyle="#FFFDF6",e.font='900 10.5px "Nunito Variable", ui-rounded, -apple-system, sans-serif',e.textAlign="left",e.textBaseline="middle",e.fillText(t.originCode,-51+5.5,-26+17/2+.5),e.textAlign="right",e.font="800 9.5px ui-monospace, monospace",e.fillText(Tt(t.weightKg),51-5.5,-26+17/2+.5),e.fillStyle=be,e.textAlign="left",e.font='900 10px "Nunito Variable", ui-rounded, -apple-system, sans-serif',e.fillText(f,-51+5.5,-9+10.5,91),e.fillStyle=be;const p=[2.2,1.2,3.2,1.2,2.2,2.2,1.2,3.2,1.2,2.2,1.2,3.2,2.2,1.2,2.2,1.2,2.5];let h=-45;for(const s of p){if(h+s>45)break;e.fillRect(h,26-15.5,s,9.5),h+=s+2.3}e.restore()}const Pe="#2B1B12",nt="#FFFDF6",je="#FFE44D",Co="#42E879",na="#45CCFF",To="#F05E1A",da="#E6224C",ca="#7630D9",ha="#6223BD",ua="rgba(118, 48, 217, 0.38)";function Mo(e,t,i,r,o,a=Pe,c=1.5){const l=r*.33;e.beginPath();for(let d=0;d<8;d++){const n=Math.PI*d/4,u=d%2===0?r:l,f=t+Math.cos(n)*u,$=i+Math.sin(n)*u;d===0?e.moveTo(f,$):e.lineTo(f,$)}e.closePath(),e.fillStyle=o,e.fill(),e.strokeStyle=a,e.lineWidth=c,e.lineJoin="round",e.stroke()}function fa(e,t,i,r,o=Pe,a=1.35){e.fillStyle=r,e.strokeStyle=o,e.lineWidth=a,e.beginPath(),e.roundRect(-t/2,-i/2,t,i,Math.min(2.2,i*.38)),e.fill(),e.stroke()}function ka(e,t,i,r=Pe,o=1.35){e.fillStyle=i,e.strokeStyle=r,e.lineWidth=o,e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.fill(),e.stroke(),t>=2.8&&(e.fillStyle=nt,e.beginPath(),e.arc(-t*.28,-t*.28,t*.28,0,Math.PI*2),e.fill())}function ya(e,t,i,r,o,a,c){const l=c?.dash??[6,5],d=c?.lineWidth??2.6;e.save(),e.translate(t,i),c?.rotation&&e.rotate(c.rotation),e.lineCap="round",e.setLineDash(l),e.globalAlpha=a*.72,e.strokeStyle=Pe,e.lineWidth=d+2.2,e.beginPath(),e.arc(0,0,r,0,Math.PI*2),e.stroke(),e.globalAlpha=a,e.strokeStyle=o,e.lineWidth=d,e.beginPath(),e.arc(0,0,r,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.restore()}function ma(e,t,i,r,o=je){const a=r==="down"?3.5:-3.5;e.save(),e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t-6,i-a),e.lineTo(t,i+a),e.lineTo(t+6,i-a),e.strokeStyle=Pe,e.lineWidth=5.6,e.stroke(),e.strokeStyle=o,e.lineWidth=2.6,e.stroke(),e.restore()}function Ai(){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function ga(e,t,i,r=[je,nt,Co],o=14){if(!Ai())for(let a=0;a<o;a++){const c=Math.PI*2*a/o+(Math.random()-.5)*.35,l=54+Math.random()*72,d=Math.round(Math.cos(c)*l),n=Math.round(Math.sin(c)*l-14),u=14+Math.round(Math.random()*10),f=Math.round((Math.random()-.5)*140),$=Math.round(Math.random()*75),p=r[a%r.length],h=document.createElement("span");h.className="pop-spark-particle",h.setAttribute("aria-hidden","true"),h.style.left=`${t}%`,h.style.top=`${i}%`,h.style.setProperty("--sx",`${d}px`),h.style.setProperty("--sy",`${n}px`),h.style.setProperty("--srot",`${f}deg`),h.style.animationDelay=`${$}ms`,h.innerHTML=`<svg width="${u}" height="${u}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 L14.8 9.2 L22.5 12 L14.8 14.8 L12 22.5 L9.2 14.8 L1.5 12 L9.2 9.2 Z" fill="${p}" stroke="${Pe}" stroke-width="2.1" stroke-linejoin="round"/></svg>`,e.appendChild(h),window.setTimeout(()=>h.remove(),680+$)}}const vo={glass:"rattleGlass",metal:"rattleMetal",ticking:"rattleTicking",rustle:"rattleRustle",mystery:"rattleMystery"};class Po{constructor(t,i,r){b(this,"root");b(this,"parcel");b(this,"cb");b(this,"stageEl",null);b(this,"canvas",null);b(this,"ctx",null);b(this,"resizeObserver",null);b(this,"resizeHandler");b(this,"canvasW",0);b(this,"canvasH",0);b(this,"hasDrawnOnce",!1);b(this,"lastXrayBtnKey","");b(this,"sceneCache",new uo);b(this,"rafId",0);b(this,"lastTs",0);b(this,"beltOffset",0);b(this,"beltTravel",0);b(this,"slideProgress",0);b(this,"exiting",!1);b(this,"destroyed",!1);b(this,"xrayBusy",!1);b(this,"shakeTimer",0);b(this,"soundWaveTimer",0);b(this,"xrayTimer",0);b(this,"rattleBubbleText","");b(this,"rattleBubbleTimer",0);b(this,"skipTimer",null);b(this,"unsubscribeLifecycle",null);b(this,"visibilityHandler");b(this,"keyHandler");b(this,"loop",t=>{if(this.destroyed)return;const i=Math.min(.05,Math.max(.001,(t-this.lastTs)/1e3));this.lastTs=t,document.hidden||v.isPaused||v.isAdOpen||this.cb.isModalOpen()?(!this.hasDrawnOnce||!this.exiting&&this.slideProgress<1)&&(!this.exiting&&this.slideProgress<1&&(this.slideProgress=1),this.draw(),this.hasDrawnOnce=!0):(this.update(i),this.draw(),this.hasDrawnOnce=!0),this.rafId=requestAnimationFrame(this.loop)});this.root=t,this.parcel=i,this.cb=r,this.resizeHandler=()=>{if(this.destroyed)return;const o=this.canvas?.clientWidth||this.stageEl?.clientWidth||0,a=this.canvas?.clientHeight||this.stageEl?.clientHeight||0;o>0&&a>0&&(this.canvasW=o,this.canvasH=a),this.hasDrawnOnce=!1},this.visibilityHandler=()=>{!document.hidden&&!this.destroyed&&(this.sceneCache.invalidate(),this.hasDrawnOnce=!1,this.lastTs=performance.now())},this.keyHandler=o=>{if(document.hidden||v.isPaused||v.isAdOpen||this.cb.isModalOpen()||o.repeat||o.metaKey||o.ctrlKey||o.altKey)return;const a=o.target?.tagName;if(!(a==="INPUT"||a==="TEXTAREA"||a==="SELECT"))if(o.code==="Space"){if(a==="BUTTON")return;if(o.preventDefault(),this.isQuickOpenFreeParcel()){this.handleBuy();return}this.triggerShake()}else if(o.code==="KeyX")this.triggerXray();else if(o.code==="Enter"||o.code==="KeyB"){if(o.code==="Enter"&&a==="BUTTON")return;this.handleBuy()}else(o.code==="ArrowRight"||o.code==="KeyS")&&this.handleSkip()}}mount(){this.destroyed=!1,this.renderDom(),window.addEventListener("keydown",this.keyHandler),window.addEventListener("resize",this.resizeHandler),document.addEventListener("visibilitychange",this.visibilityHandler),window.addEventListener("pageshow",this.visibilityHandler),this.unsubscribeLifecycle?.(),this.unsubscribeLifecycle=v.onLifecycle({onPause:()=>{},onResume:()=>{this.destroyed||(this.sceneCache.invalidate(),this.hasDrawnOnce=!1,this.lastTs=performance.now())}}),this.lastTs=performance.now(),this.loop(this.lastTs)}destroy(){this.destroyed=!0,cancelAnimationFrame(this.rafId),this.skipTimer!==null&&(clearTimeout(this.skipTimer),this.skipTimer=null),this.unsubscribeLifecycle?.(),this.unsubscribeLifecycle=null,this.resizeObserver?.disconnect(),this.resizeObserver=null,window.removeEventListener("keydown",this.keyHandler),window.removeEventListener("resize",this.resizeHandler),document.removeEventListener("visibilitychange",this.visibilityHandler),window.removeEventListener("pageshow",this.visibilityHandler)}isParcelFree(){return this.parcel.price<=0||!!this.parcel.isGoldenFree}setParcel(t){this.skipTimer!==null&&(clearTimeout(this.skipTimer),this.skipTimer=null),this.parcel=t,this.slideProgress=0,this.exiting=!1,this.shakeTimer=0,this.soundWaveTimer=0,this.xrayTimer=0,this.rattleBubbleTimer=0,this.rattleBubbleText="",this.hasDrawnOnce=!1,this.syncParcelUi()}isQuickOpenFreeParcel(){return this.isParcelFree()&&(g.data.parcelsOpened===0||!!this.parcel.isGoldenFree)}updateMicroHint(){const t=this.root.querySelector(".shake-micro-hint");if(!t)return;const i=v.isTouchDevice();if(this.isQuickOpenFreeParcel()){t.classList.add("is-free-cta");const r=this.parcel.isGoldenFree?i?"goldenBoxHint":"goldenBoxHintDesktop":i?"firstBoxHint":"firstBoxHintDesktop";t.innerHTML=`${ee("sparkle","sm")} ${D(r)}`}else t.classList.remove("is-free-cta"),t.innerHTML=`${ee("tap","sm")} ${D(i?"shakeHint":"shakeHintDesktop")}`}syncParcelUi(){const t=ve[this.parcel.tier],i=this.isParcelFree(),r=!!this.parcel.isGoldenFree,o=i?D("freeGoldenBadge"):de(this.parcel.price),a=D(i?"openParcelFree":"buyParcel"),c=this.root.querySelector(".conveyor-tier-badge");if(c){c.style.setProperty("--tier-color",t.badgeColor),c.classList.toggle("is-boosted",r);const f=c.querySelector('[data-role="tier-name"]');f&&(f.textContent=_e(t.name));const $=c.querySelector('[data-role="tier-boost-tag"]');$&&(r?($.innerHTML=ie("sparkle","xs"),$.style.display="inline-flex"):$.style.display="none")}const l=this.root.querySelector('[data-role="buy-label"]');l&&(l.textContent=a);const d=this.root.querySelector(".btn-price");d&&(d.textContent=o);const n=this.root.querySelector(".xray-overlay");n&&(n.style.display="none",n.innerHTML="");const u=this.root.querySelector(".rattle-bubble");u&&(u.style.display="none"),this.updateMicroHint(),this.refreshButtons()}refreshButtons(){const t=this.root.querySelector('[data-action="skip"]'),i=this.root.querySelector('[data-action="xray"]'),r=this.root.querySelector('[data-action="buy"]'),o=this.root.querySelector('[data-action="golden-claim"]'),a=g.goldenEventReady&&v.isRewardedAvailable();if(o&&(o.style.display=a?"inline-flex":"none"),t){const c=!!this.parcel.isGoldenFree||g.data.parcelsOpened===0;t.disabled=c,t.classList.toggle("btn-disabled",c)}if(i){const c=v.hasPurchase("unlimited_xray"),l=Ee(g.data),d=g.data.xrayCharges,n=g.getXrayNextRegenSec(),u=v.isRewardedAvailable(),f=`${c?1:0}|${d}|${l}|${n}|${this.parcel.xrayRevealed?1:0}|${u?1:0}`;if(f!==this.lastXrayBtnKey)if(this.lastXrayBtnKey=f,c)i.innerHTML=`
            <span class="btn-buy-top">${ie("xray","md")}<span>${D("xrayScan")}</span></span>
            <span class="btn-sub-pill is-inf">${ie("infinity","xs")}</span>
          `,i.disabled=!1,i.classList.remove("btn-ad","btn-disabled");else if(d>0||this.parcel.xrayRevealed){const p=d<l&&n>0?` (${ft(n)})`:"";i.innerHTML=`
            <span class="btn-buy-top">${ie("xray","md")}<span>${D("xrayScan")}</span></span>
            <span class="btn-sub-pill">${d}/${l}${p}</span>
          `,i.disabled=!1,i.classList.remove("btn-ad","btn-disabled")}else if(u){const p=n>0?` (${ft(n)})`:"";i.innerHTML=`
            <span class="btn-buy-top">${ie("video","sm")}<span>+3</span></span>
            <span class="btn-sub-pill">0/${l}${p}</span>
          `,i.disabled=!1,i.classList.remove("btn-disabled"),i.classList.add("btn-ad")}else{const p=n>0?` (${ft(n)})`:"";i.innerHTML=`
            <span class="btn-buy-top">${ie("xray","md")}<span>${D("xrayScan")}</span></span>
            <span class="btn-sub-pill">0/${l}${p}</span>
          `,i.disabled=!0,i.classList.remove("btn-ad"),i.classList.add("btn-disabled")}const $=Ye(g.data)?.id==="first_xray"&&(g.data.missionStats?.xrays||0)===0&&!this.parcel.xrayRevealed;i.classList.toggle("btn-xray-pulse",$)}if(r){const c=this.isParcelFree()||g.data.money>=this.parcel.price;r.classList.toggle("btn-disabled",!c),r.classList.toggle("btn-pulse-cta",g.data.parcelsOpened===0)}}renderDom(){const t=ve[this.parcel.tier],i=this.isParcelFree(),r=!!this.parcel.isGoldenFree,o=i?D("freeGoldenBadge"):de(this.parcel.price),a=D(i?"openParcelFree":"buyParcel"),c=i||g.data.money>=this.parcel.price,l=r?ie("sparkle","xs"):"";this.lastXrayBtnKey="",this.hasDrawnOnce=!1,this.root.innerHTML=`
      <div class="phase-conveyor">
        <div class="conveyor-stage">
          <canvas class="conveyor-canvas"></canvas>
          <div class="xray-overlay" style="display:none"></div>
          <div class="rattle-bubble" style="display:none"></div>
          <div class="conveyor-tier-badge ${r?"is-boosted":""}" style="--tier-color:${t.badgeColor}">
            <span class="tier-dot"></span>
            <span data-role="tier-name">${_e(t.name)}</span>
            <span class="tier-boost-tag" data-role="tier-boost-tag" style="display:${r?"inline-flex":"none"}">${l}</span>
          </div>
          <button
            class="golden-fab"
            type="button"
            data-action="golden-claim"
            style="display:none"
            title="${D("goldenBanner")}"
          >
            ${ie("video","sm")}
            <span>${D("goldenShort")}</span>
          </button>
          <button class="shake-micro-hint" type="button" data-action="hint-cta">${ee("tap","sm")} ${D("shakeHint")}</button>
        </div>

        <div class="conveyor-actions">
          <button class="btn btn-secondary btn-skip ${r?"btn-disabled":""}" type="button" data-action="skip" ${r?"disabled":""}>
            ${ie("skip","md")}<span>${D("skipParcel")}</span>
          </button>
          <button class="btn btn-xray" type="button" data-action="xray"></button>
          <button class="btn btn-primary btn-buy ${c?"":"btn-disabled"}" type="button" data-action="buy">
            <span class="btn-buy-top">${ie("parcel","md")}<span data-role="buy-label">${a}</span></span>
            <span class="btn-price">${o}</span>
          </button>
        </div>
      </div>
    `,this.stageEl=this.root.querySelector(".conveyor-stage"),this.canvas=this.root.querySelector(".conveyor-canvas"),this.ctx=this.canvas?.getContext("2d")||null,this.canvasW=0,this.canvasH=0,this.resizeObserver?.disconnect(),this.resizeObserver=null;const d=this.stageEl??this.canvas;d&&typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(u=>{const f=u[0]?.contentRect;f&&f.width>0&&f.height>0&&(this.canvasW=f.width,this.canvasH=f.height,this.hasDrawnOnce=!1)}),this.resizeObserver.observe(d)),this.resizeCanvas();const n=()=>{if(this.isQuickOpenFreeParcel()){this.handleBuy();return}this.triggerShake()};this.canvas?.addEventListener("pointerdown",n),this.root.querySelector('[data-action="hint-cta"]')?.addEventListener("click",n),this.root.querySelector('[data-action="skip"]')?.addEventListener("click",()=>{this.handleSkip()}),this.root.querySelector('[data-action="xray"]')?.addEventListener("click",()=>{this.triggerXray()}),this.root.querySelector('[data-action="buy"]')?.addEventListener("click",()=>{this.handleBuy()}),this.root.querySelector('[data-action="golden-claim"]')?.addEventListener("click",()=>{O.playClick(),this.cb.onClaimGolden()}),this.updateMicroHint(),this.refreshButtons()}resizeCanvas(){if(!this.canvas)return!1;const t=this.canvas.clientWidth||this.stageEl?.clientWidth||this.canvasW,i=this.canvas.clientHeight||this.stageEl?.clientHeight||this.canvasH;if(t<10||i<10)return!1;this.canvasW=t,this.canvasH=i;const r=Math.min(window.devicePixelRatio||1,2),o=Math.max(1,Math.round(t*r)),a=Math.max(1,Math.round(i*r));return(this.canvas.width!==o||this.canvas.height!==a)&&(this.canvas.width=o,this.canvas.height=a),!0}triggerShake(){if(this.exiting||this.xrayBusy||this.destroyed)return;this.shakeTimer=.48,this.soundWaveTimer=.7,O.playRattle(this.parcel.rattle),this.rattleBubbleText=D(vo[this.parcel.rattle]),this.rattleBubbleTimer=1.65;const t=this.root.querySelector(".rattle-bubble");t&&(t.innerHTML=`${ee("soundWave","md")}<span>${this.rattleBubbleText}</span>`,t.style.display="inline-flex",t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")),g.data.parcelsOpened===0&&U.trackTutorialStep("first_shake",1),g.data.tutorialStep===0&&(g.advanceTutorial(1),this.refreshButtons())}async triggerXray(){if(!(this.exiting||this.xrayBusy||this.destroyed)){if(this.parcel.xrayRevealed){if(this.xrayTimer>.2)return;this.xrayTimer=3,O.playXray(),this.showXrayOverlay();return}if(!v.hasPurchase("unlimited_xray")&&g.data.xrayCharges<=0){if(!v.isRewardedAvailable())return;this.xrayBusy=!0;try{await v.showRewardedVideo("conveyor_xray")?(g.refillXray(3),O.playUpgrade(),this.destroyed||this.refreshButtons()):this.destroyed||this.cb.onToast(D("adUnavailable"))}finally{this.xrayBusy=!1}return}this.xrayTimer>.2||g.useXrayCharge()&&(this.parcel.xrayRevealed=!0,this.xrayTimer=3,g.data.parcelsOpened<=2&&U.trackTutorialStep("first_xray",2),O.playXray(),this.showXrayOverlay(),this.refreshButtons())}}showXrayOverlay(){const t=this.root.querySelector(".xray-overlay");if(!t)return;const i=Ji(g.data),r=er(g.data),o=tr(g.data);let a=0;const c=this.parcel.items.map(n=>{const u=De[n.templateId];if(!u)return"";const f=gt[n.rarity],$=i&&!g.data.collectionIds.includes(u.id),p=r&&n.isDirty;return o&&(a+=ri(n,g.data)),`
          <div class="xray-item" style="--rar:${f.color}">
            ${$?`<span class="xray-new-tag">${D("xrayNewShort")}</span>`:""}
            ${p?`<span class="xray-dirty-tag" title="${D("scrubTitle")}">${ie("sparkle","xs")}</span>`:""}
            <div class="xray-svg">${co(u,{xray:!0,size:96})}</div>
            <div class="xray-rar">${_e(f.name)}</div>
          </div>
        `}).join("");let l="";if(o){const n=this.parcel.price,u=n<=0||a>=n*1.15,f=!u&&a>=n*.85,$=u?"is-profit":f?"is-even":"is-risk",p=D(u?"xrayVerdictProfit":f?"xrayVerdictFair":"xrayVerdictRisk");l=`<div class="xray-verdict ${$}"><span>${p}</span><b>~${de(a)}</b></div>`}const d=this.parcel.items.length<=1?"is-one":this.parcel.items.length===2?"is-two":"is-three";t.innerHTML=`<div class="xray-scanline"></div><div class="xray-stack"><div class="xray-items ${d}">${c}</div>${l}</div>`,t.style.display="flex"}handleSkip(){if(this.exiting||this.xrayBusy||this.destroyed||this.parcel.isGoldenFree||g.data.parcelsOpened===0)return;O.playSkip(),this.exiting=!0,this.slideProgress=Math.max(1,this.slideProgress);const t=1+g.data.upgrades.speed*.14,i=Math.max(115,Math.min(250,Math.round(240/t)));this.skipTimer=window.setTimeout(()=>{this.skipTimer=null,this.cb.onSkip()},i)}handleBuy(){if(!(this.exiting||this.xrayBusy||this.destroyed)){if(Re(g.data.parcelsOpened),!this.isParcelFree()&&!g.spendMoney(this.parcel.price)){O.playError(),this.cb.onToast(D("notEnoughCoins"));return}O.playClick(),g.advanceTutorial(2),this.cb.onBuy(this.parcel)}}update(t){const i=1+g.data.upgrades.speed*.14;let r=0;if(!this.exiting&&this.slideProgress<1?(this.slideProgress=Math.min(1,this.slideProgress+t*2.5*i),r=t*165*i):this.exiting?(this.slideProgress+=t*3.6*i,r=t*230*i):r=0,this.beltTravel+=r,this.beltOffset=this.beltTravel%32,this.shakeTimer>0&&(this.shakeTimer=Math.max(0,this.shakeTimer-t)),this.soundWaveTimer>0&&(this.soundWaveTimer=Math.max(0,this.soundWaveTimer-t)),this.rattleBubbleTimer>0&&(this.rattleBubbleTimer=Math.max(0,this.rattleBubbleTimer-t),this.rattleBubbleTimer===0)){const o=this.root.querySelector(".rattle-bubble");o&&(o.style.display="none")}if(this.xrayTimer>0&&(this.xrayTimer=Math.max(0,this.xrayTimer-t),this.xrayTimer===0)){const o=this.root.querySelector(".xray-overlay");o&&(o.style.display="none")}}draw(){if(!this.canvas||!this.ctx||!this.resizeCanvas())return;const t=this.ctx,i=Math.min(window.devicePixelRatio||1,2),r=this.canvas.width/i,o=this.canvas.height/i;t.save(),t.scale(i,i),t.clearRect(0,0,r,o);const a=ue(g.data.currentLocation),c=ho(a.id),l=performance.now()*.001,d=o*.72,n=20,u=d-n,f=Math.min(62,Math.max(Math.min(52,o*.28),o*.16)),$=d+f;this.sceneCache.draw(t,a.id,r,o,i,u,$),wo(t,a.id,r,u,l),$o(t,a.id,r,u,l);const p=Math.max(0,o-$);if(p>0)for(const E of[r*.17,r*.83])t.fillStyle="rgba(20, 12, 8, 0.24)",t.beginPath(),t.ellipse(E,o-2,16,4.5,0,0,Math.PI*2),t.fill(),t.fillStyle=c.legFill,t.fillRect(E-9,$,18,p),t.fillStyle=c.legHighlight,t.fillRect(E-7,$,5,p),t.fillStyle="rgba(20, 12, 8, 0.28)",t.fillRect(E-11,$,22,6),c.legAccent&&(t.fillStyle=c.legAccent,t.fillRect(E-9,$+Math.min(18,p*.32),18,4.5)),t.strokeStyle="#2B1B12",t.lineWidth=2.4,t.strokeRect(E-9,$,18,p);const h=t.createLinearGradient(0,u,0,d);h.addColorStop(0,c.deckTop),h.addColorStop(1,c.deckBottom),t.fillStyle=h,t.fillRect(0,u,r,n),t.fillStyle=c.backRailFill,t.fillRect(0,u-4.5,r,5.5),t.fillStyle="#2B1B12",t.fillRect(0,u-5.5,r,2.2),t.fillRect(0,u+.5,r,2);const s=32;for(let E=-s+this.beltOffset;E<r+s;E+=s)t.fillStyle="rgba(43, 27, 18, 0.36)",t.fillRect(E,u+3,4,n-4),t.fillStyle="rgba(255, 250, 240, 0.16)",t.fillRect(E+4,u+3,2,n-4);const y=t.createLinearGradient(0,d,0,$);if(y.addColorStop(0,c.chassisTop),y.addColorStop(1,c.chassisBottom),t.fillStyle=y,t.fillRect(0,d,r,f),c.bumperMode==="hazard"){t.save(),t.beginPath(),t.rect(0,d,r,9.5),t.clip(),t.fillStyle="#FFE44D",t.fillRect(0,d,r,9.5),t.fillStyle="#2B1B12";for(let E=-18;E<r+24;E+=22)t.beginPath(),t.moveTo(E,d+9.5),t.lineTo(E+9,d+9.5),t.lineTo(E+15,d),t.lineTo(E+6,d),t.closePath(),t.fill();t.restore()}else{const E=t.createLinearGradient(0,d,0,d+9.5);if(c.bumperMode==="sky"?(E.addColorStop(0,"#7DD3FC"),E.addColorStop(1,"#0284C7")):c.bumperMode==="brass"?(E.addColorStop(0,"#FFF1B8"),E.addColorStop(.55,"#F2C96B"),E.addColorStop(1,"#B87B1E")):c.bumperMode==="neon"?(E.addColorStop(0,"#6EE7B7"),E.addColorStop(1,"#059669")):(E.addColorStop(0,"#FFE44D"),E.addColorStop(1,"#FFAD14")),t.fillStyle=E,t.fillRect(0,d,r,9.5),c.bumperMode==="brass"){t.fillStyle="#7C4B0C";for(let P=16;P<r-8;P+=34)t.beginPath(),t.arc(P,d+4.8,1.4,0,Math.PI*2),t.fill()}}t.fillStyle="#2B1B12",t.fillRect(0,d-1.2,r,2.4),t.fillRect(0,d+8.5,r,2.2),t.fillRect(0,$-2.4,r,2.6),c.underGlow&&(t.fillStyle=c.underGlow,t.fillRect(0,$,r,3));for(let E=-s+this.beltOffset;E<r+s;E+=s)t.fillStyle=c.deckTop,t.fillRect(E-1,d-2.5,6,5),t.strokeStyle="#2B1B12",t.lineWidth=1.8,t.strokeRect(E-1,d-2.5,6,5);const k=d+9+(f-11)*.5,w=Math.min(11.5,(f-22)*.48);t.fillStyle="#1D1815",t.fillRect(0,k-w-3,r,w*2+6),t.strokeStyle="#2B1B12",t.lineWidth=2,t.beginPath(),t.moveTo(0,k-w-3),t.lineTo(r,k-w-3),t.moveTo(0,k+w+3),t.lineTo(r,k+w+3),t.stroke();const B=this.beltTravel/Math.max(8,w);for(let E=26;E<r-12;E+=48)Math.abs(E-r/2)<62||(t.save(),t.translate(E,k),t.beginPath(),t.arc(0,0,w,0,Math.PI*2),t.fillStyle=c.rollerFill,t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=2.3,t.stroke(),t.rotate(B),t.strokeStyle=c.rollerSpoke,t.lineWidth=2,t.beginPath(),t.moveTo(-w+3,0),t.lineTo(w-3,0),t.moveTo(0,-w+3),t.lineTo(0,w-3),t.stroke(),t.beginPath(),t.arc(0,0,3.2,0,Math.PI*2),t.fillStyle=c.rollerHub,t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=1.6,t.stroke(),t.restore());const M=104,m=30,F=r/2-M/2,H=k-m/2;t.fillStyle=c.lcdBezel,t.beginPath(),t.roundRect(F-5,H-4,M+10,m+8,9),t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=2.4,t.stroke(),t.fillStyle="#181412",t.beginPath(),t.roundRect(F,H,M,m,6),t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=1.8,t.stroke();const T=!this.exiting&&this.slideProgress>.92;let A=T?c.lcdTextActive:"#857970",C=null;T&&or(g.data)&&(this.parcel.weightKg>=3.2||this.parcel.items.length>=3?(A="#FFE44D",C="#42E879"):this.parcel.weightKg<=1.15&&this.parcel.items.length===1&&(A="#FF8FA3",C="#FF4D6D")),t.fillStyle=A,t.font="800 13px ui-monospace, SFMono-Regular, Menlo, monospace",t.textAlign="center",t.textBaseline="middle";const _=D("weightUnit").toUpperCase(),N=T?Tt(this.parcel.weightKg,!0):`---${Pr()}- ${_}`;t.fillText(N,r/2+(C?4:0),k+.5),C&&(t.fillStyle=C,t.beginPath(),t.arc(F+10,k+.5,3.2,0,Math.PI*2),t.fill());const re=E=>1-Math.pow(1-Math.min(1,E),3);let oe=r/2;this.exiting?oe=r/2+r*.85*(this.slideProgress-1):oe=-110+(r/2+110)*re(this.slideProgress);const K=this.shakeTimer>0?Math.sin(this.shakeTimer*52)*.14*(this.shakeTimer/.48):0,j=this.shakeTimer>0?Math.abs(Math.sin(this.shakeTimer*26))*12:0,se=d-8,Ae=se-j,X=Math.max(0,Math.min(1,(r-380)/380)),te=.78+X*.34,Fe=.38,qe=.56+X*.06,me=Math.min(te,o*Fe/186,r*qe/224);if(t.fillStyle="rgba(43, 27, 18, 0.28)",t.beginPath(),t.ellipse(oe,se+1.5,Math.max(46,(88-j*.8)*me),7*me,0,0,Math.PI*2),t.fill(),this.soundWaveTimer>0){const E=1-this.soundWaveTimer/.7,P=Math.max(0,1-E*E);t.save(),t.lineCap="round",t.lineJoin="round",t.globalAlpha=P;for(const G of[-1,1]){const R=oe+G*(88*me+E*26),q=Ae-78*me,Y=G>0?0:Math.PI,ge=15+E*18;t.beginPath(),t.arc(R,q,ge,Y-.68,Y+.68),t.strokeStyle=Pe,t.lineWidth=7,t.stroke(),t.strokeStyle=To,t.lineWidth=3.4,t.stroke();const Ie=26+E*26;t.globalAlpha=P*.85,t.beginPath(),t.arc(R+G*2,q,Ie,Y-.56,Y+.56),t.strokeStyle=Pe,t.lineWidth=5.4,t.stroke(),t.strokeStyle=je,t.lineWidth=2.4,t.stroke(),t.globalAlpha=P}t.restore()}t.save(),t.translate(oe,Ae),t.scale(me,me),t.rotate(K),this.drawParcelArt(t,this.parcel,l),t.restore(),t.restore()}drawParcelArt(t,i,r){const o=i.tier,a=ve[o],c=i.conditionId,l=c==="dented",d=c==="inspected",n=l?Ge(i.uid,4):-1,u=d?Ge(i.uid,2):-1,f=c==="wax_sealed"?Ge(i.uid,2):-1,$=o==="suitcase"?220:208,p=o==="suitcase"?142:156,h=-$/2,s=-p,y=21,k=17,w="#2B1B12";t.lineJoin="round",t.lineCap="round";const B=(M,m=14)=>{const F=(H,T,A,C)=>{const _=(H+T)/2,N=T-H;t.fillStyle=C,t.strokeStyle=w,t.lineWidth=2.2,t.beginPath(),t.moveTo(H,M+4),t.quadraticCurveTo(H+N*.12,M-A*.9,_-N*.14,M-A),t.quadraticCurveTo(_,M-A*.6,_+N*.16,M-A*.92),t.quadraticCurveTo(T-N*.08,M-A*.78,T,M+4),t.closePath(),t.fill(),t.stroke()};F(-60,4,m,"#EAD6B2"),F(-12,58,m*.88,"#FFF3D6"),F(-34,24,m*.62,"#FFFDF6")};if(o==="golden"){const m=114*(.92+.08*Math.sin(r*3.2)),F=t.createRadialGradient(0,-p/2,18,0,-p/2,m);F.addColorStop(0,"rgba(255, 228, 77, 0.62)"),F.addColorStop(1,"rgba(255, 228, 77, 0)"),t.fillStyle=F,t.beginPath(),t.arc(0,-p/2,m,0,Math.PI*2),t.fill();const H=[[h-14,s-16,9.5,0,je],[h+$+15,s-8,8.5,1.7,nt],[h-18,-32,7.5,3.1,nt],[h+$+14,-46,9,4.6,je]];for(const[T,A,C,_,N]of H){const re=.35+.65*Math.pow(.5+.5*Math.sin(r*3.4+_),2);t.save(),t.translate(T,A+Math.sin(r*2.2+_)*3),t.globalAlpha=.5+re*.5,Mo(t,0,0,C*(.65+re*.4),N,Pe,1.5),t.restore()}}if(o==="suitcase"){const M=d&&u%2===1;if(t.save(),d){const T=M?h+14:h+$-14;t.translate(T,s),t.rotate(M?-.09:.09),t.translate(-T,-s-10)}else l&&(t.translate(0,s),t.rotate(n===1?.045:-.045),t.translate(0,-s));t.strokeStyle=w,t.lineWidth=11,t.beginPath(),t.moveTo(-26,s-6),t.lineTo(-26,s-23),t.lineTo(26,s-23),t.lineTo(26,s-6),t.stroke(),t.strokeStyle="#FFAD14",t.lineWidth=5.5,t.stroke(),t.fillStyle=a.colorMain,t.beginPath(),t.roundRect(h+5,s-11,$-10,22,10),t.fill(),t.strokeStyle=w,t.lineWidth=2.8,t.stroke(),t.restore(),d&&(t.fillStyle="#24160F",t.beginPath(),t.roundRect(h+10,s-9,$-20,14,4),t.fill(),B(s+2,9));const m=()=>{const T=h+$;t.beginPath(),l&&n===1?(t.moveTo(h+15,s),t.lineTo(T-48,s),t.lineTo(T-30,s+12),t.lineTo(T-14,s+16),t.lineTo(T-9,s+36),t.lineTo(T,s+56),t.lineTo(T,-15),t.quadraticCurveTo(T,0,T-15,0),t.lineTo(h+15,0),t.quadraticCurveTo(h,0,h,-15),t.lineTo(h,s+15),t.quadraticCurveTo(h,s,h+15,s),t.closePath()):l&&n===3?(t.moveTo(h+15,s),t.lineTo(T-15,s),t.quadraticCurveTo(T,s,T,s+15),t.lineTo(T,s+40),t.lineTo(T-10,s+p*.54),t.lineTo(T,s+p-38),t.lineTo(T,-15),t.quadraticCurveTo(T,0,T-15,0),t.lineTo(h+15,0),t.quadraticCurveTo(h,0,h,-15),t.lineTo(h,s+p-38),t.lineTo(h+11,s+p*.52),t.lineTo(h,s+40),t.lineTo(h,s+15),t.quadraticCurveTo(h,s,h+15,s),t.closePath()):l&&n===2?(t.moveTo(h+15,s),t.lineTo(h+56,s),t.quadraticCurveTo(0,s+16,T-56,s),t.lineTo(T-15,s),t.quadraticCurveTo(T,s,T,s+15),t.lineTo(T,-15),t.quadraticCurveTo(T,0,T-15,0),t.lineTo(h+15,0),t.quadraticCurveTo(h,0,h,-15),t.lineTo(h,s+15),t.quadraticCurveTo(h,s,h+15,s),t.closePath()):l?(t.moveTo(h+48,s),t.lineTo(T-15,s),t.quadraticCurveTo(T,s,T,s+15),t.lineTo(T,-15),t.quadraticCurveTo(T,0,T-15,0),t.lineTo(h+15,0),t.quadraticCurveTo(h,0,h,-15),t.lineTo(h,s+56),t.lineTo(h+9,s+36),t.lineTo(h+14,s+16),t.lineTo(h+30,s+12),t.closePath()):t.roundRect(h,s,$,p,15)},F=t.createLinearGradient(0,s,0,0);F.addColorStop(0,a.colorMain),F.addColorStop(1,a.colorDark),t.fillStyle=F,m(),t.fill(),t.save(),m(),t.clip(),t.fillStyle="rgba(255, 255, 255, 0.24)",t.beginPath(),t.roundRect(h+10,s+6,$-20,10,5),t.fill(),t.fillStyle="rgba(43, 27, 18, 0.16)",t.beginPath(),t.roundRect(h+2,-14,$-4,12,[0,0,12,12]),t.fill(),t.restore(),t.strokeStyle=w,t.lineWidth=3,m(),t.stroke(),t.lineWidth=2.2;const H=M?1:0;for(let T=0;T<2;T++){const A=T===0?h+20:h+$-36;t.save(),d&&T===H?(t.translate(A+8,s+52),t.rotate(M?.18:-.18),t.fillStyle="#6B341C",t.strokeStyle=w,t.fillRect(-8,-42,16,40),t.strokeRect(-8,-42,16,40),t.fillRect(-8,0,16,p-54),t.strokeRect(-8,0,16,p-54),t.fillStyle="#FFE44D",t.beginPath(),t.roundRect(-11,-12,22,14,3.5),t.fill(),t.stroke()):(t.save(),m(),t.clip(),t.fillStyle="#6B341C",t.strokeStyle=w,t.fillRect(A,s+1,16,p-2),t.strokeRect(A,s+1,16,p-2),t.fillStyle="#FFE44D",t.beginPath(),t.roundRect(A-3,s+40,22,14,3.5),t.fill(),t.stroke(),t.restore()),t.restore()}t.save(),m(),t.clip(),Zt(t,i,h,s,$,p,0,s+Math.round(p*.38)),t.restore(),t.strokeStyle=w,t.lineWidth=3,m(),t.stroke(),xt(t,i,0,s+p-36,.025);return}else{const M=o==="cardboard"||o==="fragile"||o==="golden",m=h+$;if(d&&M)if(u===0){t.fillStyle=a.colorDark,t.strokeStyle=w,t.lineWidth=2.6,t.beginPath(),t.moveTo(h+k,s-y),t.lineTo(m-k,s-y),t.lineTo(m-k+8,s-y-28),t.lineTo(h+k-8,s-y-28),t.closePath(),t.fill(),t.fillStyle="rgba(43, 27, 18, 0.14)",t.fill(),t.stroke();const C=t.createLinearGradient(0,s-y,0,s);C.addColorStop(0,"#543828"),C.addColorStop(1,"#24160F"),t.fillStyle=C,t.beginPath(),t.moveTo(h+k,s-y),t.lineTo(m-k,s-y),t.lineTo(m,s),t.lineTo(h,s),t.closePath(),t.fill(),t.strokeStyle=w,t.lineWidth=2.8,t.stroke(),t.fillStyle=a.colorMain,t.strokeStyle=w,t.lineWidth=2.6,t.beginPath(),t.moveTo(h+k,s-y),t.lineTo(h,s),t.lineTo(h-36,s-32),t.lineTo(h+k-36,s-y-32),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill(),t.fillStyle=a.tapeColor,t.beginPath(),t.moveTo(h-24,s-21),t.lineTo(h-36,s-32),t.lineTo(h+k-36,s-y-32),t.lineTo(h+k-24,s-y-21),t.closePath(),t.fill(),t.strokeStyle=w,t.lineWidth=2.6,t.beginPath(),t.moveTo(h+k,s-y),t.lineTo(h,s),t.lineTo(h-36,s-32),t.lineTo(h+k-36,s-y-32),t.closePath(),t.stroke(),t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(m-k,s-y),t.lineTo(m,s),t.lineTo(m+36,s-28),t.lineTo(m-k+36,s-y-28),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill(),t.fillStyle=a.tapeColor,t.beginPath(),t.moveTo(m+24,s-19),t.lineTo(m+36,s-28),t.lineTo(m-k+36,s-y-28),t.lineTo(m-k+24,s-y-19),t.closePath(),t.fill(),t.strokeStyle=w,t.lineWidth=2.6,t.beginPath(),t.moveTo(m-k,s-y),t.lineTo(m,s),t.lineTo(m+36,s-28),t.lineTo(m-k+36,s-y-28),t.closePath(),t.stroke(),B(s+2,14)}else{const C=t.createLinearGradient(0,s-y,0,s);C.addColorStop(0,"#543828"),C.addColorStop(1,"#24160F"),t.fillStyle=C,t.beginPath(),t.moveTo(h+k,s-y),t.lineTo(m-k,s-y),t.lineTo(m,s),t.lineTo(h,s),t.closePath(),t.fill(),t.strokeStyle=w,t.lineWidth=2.8,t.stroke(),B(s+2,10),t.fillStyle=a.colorMain,t.strokeStyle=w,t.lineWidth=2.6,t.beginPath(),t.moveTo(h+k,s-y),t.lineTo(h,s),t.lineTo(-14,s-16),t.lineTo(-6,s-y-14),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.24)",t.fill(),t.stroke(),t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(m-k,s-y),t.lineTo(m,s),t.lineTo(14,s-12),t.lineTo(6,s-y-11),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill(),t.stroke()}else if(d&&!M){const C=u%2===1;t.fillStyle="#24160F",t.beginPath(),t.moveTo(h+6,C?s-2:s-15),t.lineTo(m-6,C?s-15:s-2),t.lineTo(m,s+2),t.lineTo(h,s+2),t.closePath(),t.fill(),B(s+2,9),t.save();const _=C?h:m;t.translate(_,s),t.rotate(C?-.09:.09),t.translate(-_,-s),t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(h+k,s-y),t.lineTo(m-k,s-y),t.lineTo(m,s),t.lineTo(h,s),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.28)",t.fill(),t.strokeStyle=w,t.lineWidth=2.8,t.stroke(),t.restore()}else if(l&&n===0)t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(h+k+16,s-y+7),t.lineTo(m-k,s-y),t.lineTo(m,s),t.lineTo(h+46,s),t.lineTo(h+28,s+13),t.lineTo(h+12,s+17),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.25)",t.fill(),t.fillStyle="rgba(43, 27, 18, 0.2)",t.beginPath(),t.moveTo(h+k+16,s-y+7),t.lineTo(h+58,s-y+2),t.lineTo(h+46,s),t.lineTo(h+28,s+13),t.lineTo(h+12,s+17),t.closePath(),t.fill(),t.strokeStyle=w,t.lineWidth=2.8,t.beginPath(),t.moveTo(h+k+16,s-y+7),t.lineTo(m-k,s-y),t.lineTo(m,s),t.lineTo(h+46,s),t.lineTo(h+28,s+13),t.lineTo(h+12,s+17),t.closePath(),t.stroke();else if(l&&n===1)t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(h+k,s-y),t.lineTo(m-k-16,s-y+7),t.lineTo(m-12,s+17),t.lineTo(m-28,s+13),t.lineTo(m-46,s),t.lineTo(h,s),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.25)",t.fill(),t.fillStyle="rgba(43, 27, 18, 0.2)",t.beginPath(),t.moveTo(m-k-16,s-y+7),t.lineTo(m-58,s-y+2),t.lineTo(m-46,s),t.lineTo(m-28,s+13),t.lineTo(m-12,s+17),t.closePath(),t.fill(),t.strokeStyle=w,t.lineWidth=2.8,t.beginPath(),t.moveTo(h+k,s-y),t.lineTo(m-k-16,s-y+7),t.lineTo(m-12,s+17),t.lineTo(m-28,s+13),t.lineTo(m-46,s),t.lineTo(h,s),t.closePath(),t.stroke();else if(l&&n===2)t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(h+k,s-y),t.quadraticCurveTo(0,s-y+13,m-k,s-y),t.lineTo(m,s),t.lineTo(m-48,s),t.quadraticCurveTo(0,s+19,h+48,s),t.lineTo(h,s),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill(),t.fillStyle="rgba(43, 27, 18, 0.16)",t.beginPath(),t.moveTo(-40,s-y+5),t.quadraticCurveTo(0,s-y+14,40,s-y+5),t.lineTo(48,s+2),t.quadraticCurveTo(0,s+19,-48,s+2),t.closePath(),t.fill(),t.strokeStyle=w,t.lineWidth=2.8,t.beginPath(),t.moveTo(h+k,s-y),t.quadraticCurveTo(0,s-y+13,m-k,s-y),t.lineTo(m,s),t.lineTo(m-48,s),t.quadraticCurveTo(0,s+19,h+48,s),t.lineTo(h,s),t.closePath(),t.stroke();else{const C=n===3?k+4:k;t.fillStyle=a.colorMain,t.beginPath(),t.moveTo(h+C,s-y),t.lineTo(m-C,s-y),t.lineTo(m,s),t.lineTo(h,s),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.28)",t.fill(),t.strokeStyle=w,t.lineWidth=2.8,t.stroke()}const F=()=>{t.beginPath(),l&&n===0?(t.moveTo(h+46,s),t.lineTo(m-3,s),t.quadraticCurveTo(m,s,m,s+3),t.lineTo(m,-9),t.quadraticCurveTo(m,0,m-9,0),t.lineTo(h+9,0),t.quadraticCurveTo(h,0,h,-9),t.lineTo(h,s+60),t.lineTo(h+8,s+39),t.lineTo(h+12,s+17),t.lineTo(h+28,s+13),t.closePath()):l&&n===1?(t.moveTo(h+3,s),t.lineTo(m-46,s),t.lineTo(m-28,s+13),t.lineTo(m-12,s+17),t.lineTo(m-8,s+39),t.lineTo(m,s+60),t.lineTo(m,-9),t.quadraticCurveTo(m,0,m-9,0),t.lineTo(h+9,0),t.quadraticCurveTo(h,0,h,-9),t.lineTo(h,s+3),t.quadraticCurveTo(h,s,h+3,s),t.closePath()):l&&n===2?(t.moveTo(h+3,s),t.lineTo(h+48,s),t.quadraticCurveTo(0,s+19,m-48,s),t.lineTo(m-3,s),t.quadraticCurveTo(m,s,m,s+3),t.lineTo(m,-9),t.quadraticCurveTo(m,0,m-9,0),t.lineTo(h+9,0),t.quadraticCurveTo(h,0,h,-9),t.lineTo(h,s+3),t.quadraticCurveTo(h,s,h+3,s),t.closePath()):l&&n===3?(t.moveTo(h+3,s),t.lineTo(m-3,s),t.quadraticCurveTo(m,s,m,s+3),t.lineTo(m,s+46),t.lineTo(m-12,s+p*.54),t.lineTo(m,s+p-40),t.lineTo(m,-9),t.quadraticCurveTo(m,0,m-9,0),t.lineTo(h+9,0),t.quadraticCurveTo(h,0,h,-9),t.lineTo(h,s+p-40),t.lineTo(h+13,s+p*.52),t.lineTo(h,s+44),t.lineTo(h,s+3),t.quadraticCurveTo(h,s,h+3,s),t.closePath()):t.roundRect(h,s,$,p,[3,3,9,9])},H=t.createLinearGradient(0,s,0,0);if(H.addColorStop(0,a.colorMain),H.addColorStop(1,a.colorDark),t.fillStyle=H,F(),t.fill(),t.save(),F(),t.clip(),t.fillStyle="rgba(255, 255, 255, 0.26)",t.fillRect(h+4,s+3,$-8,8),t.fillStyle="rgba(43, 27, 18, 0.15)",t.beginPath(),t.roundRect(h+2,-13,$-4,11,[0,0,6,6]),t.fill(),t.restore(),t.strokeStyle=w,t.lineWidth=3,F(),t.stroke(),M){if(d)u===0?(t.fillStyle="rgba(43, 27, 18, 0.22)",t.beginPath(),t.moveTo(h-2,s+26),t.lineTo(m+2,s+26),t.lineTo(m,s+34),t.lineTo(h,s+34),t.closePath(),t.fill(),t.fillStyle=a.colorMain,t.strokeStyle=w,t.lineWidth=2.8,t.beginPath(),t.moveTo(h,s),t.lineTo(m,s),t.lineTo(m+6,s+26),t.lineTo(h-6,s+26),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.16)",t.fillRect(h+2,s+2,$-4,6),t.stroke(),t.fillStyle=a.tapeColor,t.strokeStyle=w,t.lineWidth=2.1,t.beginPath(),t.moveTo(-18,s+12),t.lineTo(18,s+12),t.lineTo(16,s+46),t.lineTo(7,s+40),t.lineTo(0,s+48),t.lineTo(-8,s+41),t.lineTo(-17,s+46),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.36)",t.fillRect(-11,s+14,6,24),t.stroke()):(t.fillStyle=a.tapeColor,t.strokeStyle=w,t.lineWidth=2.1,t.beginPath(),t.roundRect(-18,s,36,48,[0,0,5,5]),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.36)",t.fillRect(-11,s+2,6,42),t.stroke(),t.strokeStyle=w,t.lineWidth=2.2,t.beginPath(),t.moveTo(0,s),t.lineTo(-1.5,s+20),t.lineTo(1,s+34),t.stroke());else{const C=Math.round(p*.4);n===2?(t.fillStyle=a.tapeColor,t.strokeStyle=w,t.lineWidth=2.2,t.beginPath(),t.moveTo(-15.5,s-y+6),t.quadraticCurveTo(0,s-y+9,15.5,s-y+6),t.lineTo(19,s+8),t.quadraticCurveTo(0,s+12,-19,s+8),t.closePath(),t.fill(),t.stroke(),t.fillStyle=a.tapeColor,t.beginPath(),t.moveTo(-19,s+8),t.quadraticCurveTo(0,s+12,19,s+8),t.lineTo(19,s+C),t.quadraticCurveTo(19,s+C+5,14,s+C+5),t.lineTo(-14,s+C+5),t.quadraticCurveTo(-19,s+C+5,-19,s+C),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.4)",t.fillRect(-12,s+11,6.5,C-12),t.stroke()):(t.strokeStyle="rgba(43, 27, 18, 0.26)",t.lineWidth=1.8,t.beginPath(),t.moveTo(n===0?h+36:h+k*.5,s-y*.5),t.lineTo(n===1?m-36:m-k*.5,s-y*.5),t.stroke(),t.fillStyle=a.tapeColor,t.beginPath(),t.moveTo(-15.5,s-y),t.lineTo(15.5,s-y),t.lineTo(19,s),t.lineTo(-19,s),t.closePath(),t.fill(),t.strokeStyle=w,t.lineWidth=2.2,t.stroke(),t.fillStyle=a.tapeColor,t.beginPath(),t.roundRect(-19,s,38,C,[0,0,5,5]),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.42)",t.fillRect(-12,s+2,6.5,C-6),t.strokeStyle=w,t.lineWidth=2.2,t.beginPath(),t.roundRect(-19,s,38,C,[0,0,5,5]),t.stroke())}t.strokeStyle="rgba(43, 27, 18, 0.34)",t.lineWidth=2;for(const C of[h+18,h+29])t.beginPath(),t.moveTo(C,-14),t.lineTo(C,-28),t.moveTo(C-3.5,-24),t.lineTo(C,-28.5),t.lineTo(C+3.5,-24),t.stroke();t.beginPath(),t.moveTo(h+13,-10),t.lineTo(h+34,-10),t.stroke()}else if(o==="customs"){t.fillStyle="#FFE44D",t.fillRect(h+8,s+p-22,$-16,13),t.fillStyle=w;for(let C=h+12;C<h+$-20;C+=22)t.fillRect(C,s+p-22,10,13);t.strokeStyle=w,t.lineWidth=2.2,t.strokeRect(h+8,s+p-22,$-16,13),t.fillStyle="#FFF3D6";for(const[C,_]of[...n===0?[]:[[h+14,s+14]],...n===1?[]:[[h+$-14,s+14]],[h+14,s+p-34],[h+$-14,s+p-34]])t.beginPath(),t.arc(C,_,4.2,0,Math.PI*2),t.fill(),t.stroke()}else o==="safe"&&(t.save(),F(),t.clip(),t.strokeStyle=w,t.lineWidth=2.5,t.beginPath(),t.roundRect(h+14,s+12,$-28,p-24,7),t.stroke(),t.fillStyle="#FFF3D6",t.lineWidth=2.2,n!==0&&(t.fillRect(h+6,s+24,10,18),t.strokeRect(h+6,s+24,10,18)),t.fillRect(h+6,s+p-42,10,18),t.strokeRect(h+6,s+p-42,10,18),t.beginPath(),t.arc(4,s+p/2,23,0,Math.PI*2),t.fillStyle="#2B3540",t.fill(),t.strokeStyle=w,t.lineWidth=2.6,t.stroke(),t.beginPath(),t.arc(4,s+p/2,16,0,Math.PI*2),t.strokeStyle="#45CCFF",t.lineWidth=3,t.stroke(),t.beginPath(),t.arc(4,s+p/2,7,0,Math.PI*2),t.fillStyle="#45CCFF",t.fill(),t.strokeStyle=w,t.lineWidth=2.1,t.stroke(),t.restore());if(c==="wax_sealed"){const C=(_,N)=>{t.strokeStyle=w,t.lineWidth=5,t.beginPath(),t.moveTo(_,s-y),t.lineTo(N,s),t.stroke(),t.strokeStyle="#EAD2A3",t.lineWidth=2.4,t.stroke()};if(f===0)C(0,0);else{const _=h+$*.28,N=h+$*.72;C(_*.84,_),C(N*.84,N)}}const T=0,A=M?s+Math.round(p*.44):s+Math.round(p*.38);t.save(),F(),t.clip(),Zt(t,i,h,s,$,p,T,A),t.restore(),d&&M&&u===0||(t.strokeStyle=w,t.lineWidth=3,F(),t.stroke())}xt(t,i,h+$-56,s+p-37,.035)}}const jt=375,Xt=680,Ao=720,Yt=800,Bo=1.8;function Do(e,t){const i=Math.max(1,e),r=Math.max(1,t),o=i/r,a=Math.max(0,Math.min(1,(o-.75)/.5)),c=Xt+a*(Ao-Xt);let l=1;if(r<c||i<jt)l=Math.min(r/c,i/jt);else if(o>=1.15&&r>Yt){const u=Math.min(Bo,r/Yt,i/860);l=Math.max(1,u)}Math.abs(l-1)<.004&&(l=1);const d=Math.max(1,Math.round(i/l)),n=Math.max(1,Math.round(r/l));return{realW:i,realH:r,logicalW:d,logicalH:n,scale:l,isDesktop:d>=720}}class Fo{constructor(t){b(this,"target");b(this,"current");b(this,"rafId",null);b(this,"onResize");this.target=t,this.current=this.measureAndApply(),this.onResize=()=>{this.rafId===null&&(this.rafId=window.requestAnimationFrame(()=>{this.rafId=null,this.current=this.measureAndApply()}))},window.addEventListener("resize",this.onResize),window.addEventListener("orientationchange",this.onResize),window.visualViewport?.addEventListener("resize",this.onResize)}get metrics(){return this.current}measureAndApply(){const t=window.visualViewport?.width??window.innerWidth,i=window.visualViewport?.height??window.innerHeight,r=Do(t,i),o=document.documentElement.style;return o.setProperty("--vp-w",`${r.logicalW}px`),o.setProperty("--vp-h",`${r.logicalH}px`),o.setProperty("--vp-scale",String(r.scale)),document.documentElement.classList.toggle("vp-desktop",r.isDesktop),this.target.style.width=`${r.logicalW}px`,this.target.style.height=`${r.logicalH}px`,this.target.style.transform=r.scale===1?"":`scale(${r.scale})`,r}destroy(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.onResize),window.removeEventListener("orientationchange",this.onResize),window.visualViewport?.removeEventListener("resize",this.onResize)}}function mt(){return!0}class Lo{constructor(t){b(this,"root");b(this,"activeTab","warehouse");b(this,"phase","conveyor");b(this,"currentParcel");b(this,"modalOpen",!1);b(this,"modalDismissible",!0);b(this,"activeController",null);b(this,"activeRefresh",null);b(this,"conveyorRef",null);b(this,"phaseCtors",{});b(this,"viewportScaler",null);b(this,"unsubscribeStore",null);b(this,"coinBumpTimer",null);b(this,"goldenClaiming",!1);b(this,"shortcutPrompting",!1);b(this,"shopDotDismissed",!1);b(this,"skipStreak",0);b(this,"cycleSeq",0);b(this,"renderSeq",0);b(this,"gameReadyEmitted",!1);b(this,"pendingProgressionTrack",null);b(this,"tickTimer",0);b(this,"notifiedReadyMissionId",null);b(this,"pendingCoinOriginRect",null);b(this,"lastKnownMoney",0);b(this,"lastBoostsHtml","");b(this,"lastMissionHtml","");b(this,"escHandler");this.root=t;const i=g.data.activeSession;if(i&&i.parcel&&i.parcel.items.length>0){this.currentParcel=i.parcel;const r=i.parcel.items.some(a=>a.isDirty&&!a.restored);i.parcel.items.some(a=>a.soldPrice===void 0)?i.phase==="unbox"&&i.parcel.unboxed?(this.phase=r?"restore":"trade",g.setActiveSession({phase:this.phase,parcel:this.currentParcel},!1)):i.phase==="restore"&&!r?(this.phase="trade",g.setActiveSession({phase:"trade",parcel:this.currentParcel},!1)):this.phase=i.phase:(g.setActiveSession(null,!1),this.currentParcel=g.data.pendingGoldenCrates>0?ke(g.data,"golden"):ke(g.data),this.phase="conveyor")}else this.currentParcel=g.data.pendingGoldenCrates>0?ke(g.data,"golden"):ke(g.data);this.lastKnownMoney=g.data.money,this.escHandler=r=>{r.key==="Escape"&&this.modalOpen&&this.modalDismissible&&(O.playClick(),this.close())}}mount(){this.renderShell(),this.applyLocationTheme(),this.renderCurrentView(),this.preloadCorePhases(),g.pendingOfflineCoins>0&&this.tryShowOfflineModal();{const t=Fi();t&&(g.refillXray(Bt),g.saveNow(!0),v.trackEvent("milestone_reached",{milestone_id:"tg_invite_welcome",target_id:t,location_id:g.data.currentLocation}),this.toast(`${D("tgInviteWelcomeToast")} +${Bt} ${D("xrayScan")}`))}this.checkIncomingDuelChallenge(),this.deliverPendingConsumables(),this.syncGameplayApi(),window.addEventListener("keydown",this.escHandler),this.unsubscribeStore=g.subscribe(()=>{this.updateHud(),this.applyLocationTheme(),this.conveyorRef?.refreshButtons(),this.activeRefresh?.()}),this.tickTimer=window.setInterval(()=>{if(!(document.hidden||v.isPaused)){if(g.tick(),!this.modalOpen&&!v.isAdOpen){const t=g.collectOnlineManagerTick();t>0&&(O.playCoins(),this.toast(`${D("managerShiftToast")} +${de(t)}`))}this.updateActiveBoostsBar(),this.updateMissionBanner(),this.conveyorRef?.refreshButtons()}},1e3)}onAppResume(){g.checkBackgroundReturnOffline()>0&&this.tryShowOfflineModal()}onGameReady(){if(this.gameReadyEmitted)return;this.gameReadyEmitted=!0;const t=this.pendingProgressionTrack;this.pendingProgressionTrack=null,t?.()}onStoreDataUpdated(){this.deliverPendingConsumables(),this.updateHud(),this.conveyorRef?.refreshButtons(),this.activeRefresh?.()}deliverPendingConsumables(){const t=v.drainPendingConsumables();if(t.length===0)return;let i=!1;const r=[];for(const o of t)o.productId==="pack_boost"?(g.refillXray(8),g.activateHappyHour(10*6e4),this.toast(`+8 ${D("xrayScan")} • ${D("shopHappyHourTitle")} +25%!`),r.push(o.orderId)):o.productId==="pack_golden"&&(g.refillXray(10),g.activateHappyHour(15*6e4),g.queueGoldenCrate(1),i=!0,this.toast(`${D("goldenShort")} + 10 ${D("xrayScan")} • ${D("shopHappyHourTitle")}!`),r.push(o.orderId));r.length>0&&(O.playRarityFanfare("legendary"),v.haptic("success"),g.saveNow(!0),v.acknowledgeConsumables(r),v.trackEvent("iap_consumable_recovered",{count:r.length}),this.updateHud(),this.conveyorRef?.refreshButtons(),i&&this.grantGoldenParcelSafely())}flushInitialProgressionIfPending(){if(this.gameReadyEmitted=!0,this.pendingProgressionTrack){const t=this.pendingProgressionTrack;this.pendingProgressionTrack=null,t()}}tryShowOfflineModal(){if(g.pendingOfflineCoins<=0||this.modalOpen)return;const t=g.pendingOfflineCoins;Q(()=>x(()=>import("./Modals-BPITuB3e.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(i=>{!i||g.pendingOfflineCoins<=0||this.modalOpen||i.showOfflineModal(this,Math.max(t,g.pendingOfflineCoins),()=>{this.updateHud()},r=>this.toast(r))})}destroy(){clearInterval(this.tickTimer),this.coinBumpTimer!==null&&(clearTimeout(this.coinBumpTimer),this.coinBumpTimer=null),this.unsubscribeStore?.(),this.unsubscribeStore=null,window.removeEventListener("keydown",this.escHandler),this.viewportScaler?.destroy(),this.viewportScaler=null,this.activeController?.destroy(),this.activeController=null,this.activeRefresh=null}isPhaseLocked(){return this.activeTab==="warehouse"&&this.phase!=="conveyor"}renderShell(){this.viewportScaler?.destroy(),this.viewportScaler=null,this.root.innerHTML=`
      <div class="app-viewport">
        <div class="app-shell">
        <header class="hud-bar">
          <div class="hud-left">
            <div class="hud-money">
              <span class="coin-icon">${ee("ruble","md")}</span>
              <span class="hud-money-val">${de(g.data.money)}</span>
            </div>
            <button class="hud-loc-pill" type="button" data-act="go-locations"></button>
          </div>
          <div class="active-boosts-bar" style="display:none"></div>
          <div class="hud-right">
            <button class="icon-btn daily-btn" type="button" data-modal="daily" aria-label="${D("dailyTitle")}">${ee("gift","md")}<span class="dot"></span></button>
            ${v.isLeaderboardAvailable()?`<button class="icon-btn" type="button" data-modal="lb" aria-label="${D("leaderboardTitle")}">${ee("trophy","md")}</button>`:""}
            <button class="icon-btn" type="button" data-modal="shop" aria-label="${D("shopTitle")}" style="${mt()?"":"display:none"}">${ee("shop","md")}<span class="dot" data-dot="shop" style="display:none"></span></button>
            <button class="icon-btn mute-btn" type="button" data-act="mute" aria-label="${D("soundOn")}">${ee("soundOn","md")}</button>
          </div>
        </header>

        <div class="mission-banner" style="display:none"></div>

        <main class="main-stage"></main>

        <footer class="bottom-dock">
          <nav class="bottom-nav">
            <button class="nav-btn active" type="button" data-tab="warehouse">
              <span class="nav-ico">${ee("parcel","lg")}</span>
              <span>${D("tabWarehouse")}</span>
            </button>
            <button class="nav-btn" type="button" data-tab="museum">
              <span class="nav-bonus-badge" style="display:none"></span>
              <span class="nav-ico">${ee("museum","lg")}</span>
              <span>${D("tabMuseum")}</span>
            </button>
            <button class="nav-btn" type="button" data-tab="upgrades">
              <span class="nav-dot" data-dot="upgrades" style="display:none"></span>
              <span class="nav-ico">${ee("upgrade","lg")}</span>
              <span>${D("tabUpgrades")}</span>
            </button>
            <button class="nav-btn" type="button" data-tab="locations">
              <span class="nav-dot" data-dot="locations" style="display:none"></span>
              <span class="nav-ico">${ee("map","lg")}</span>
              <span>${D("tabLocations")}</span>
            </button>
          </nav>
          <div class="phase-stepper" style="display:none"></div>
        </footer>

        <div class="toast-host"></div>
        <div class="modal-host" style="display:none"></div>
        </div>
      </div>
    `;const t=this.root.querySelector(".app-viewport");t&&(this.viewportScaler=new Fo(t)),this.root.querySelectorAll("[data-tab]").forEach(i=>{i.addEventListener("click",()=>{if(this.isPhaseLocked())return;const r=i.dataset.tab;r!==this.activeTab&&(O.playClick(),this.activeTab=r,r!=="warehouse"?U.trackTabOpened(r,g.data.parcelsOpened):this.phase==="conveyor"&&this.ensureAffordableOrBailoutParcel(),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi())})}),this.root.querySelector('[data-act="go-locations"]')?.addEventListener("click",()=>{this.isPhaseLocked()||this.activeTab!=="locations"&&(O.playClick(),this.activeTab="locations",U.trackTabOpened("locations",g.data.parcelsOpened),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi())}),this.root.querySelector('[data-modal="daily"]')?.addEventListener("click",()=>{O.playClick(),U.trackTabOpened("daily",g.data.parcelsOpened),Q(()=>x(()=>import("./Modals-BPITuB3e.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(i=>{i&&i.showDailyModal(this,()=>this.grantGoldenParcelSafely(),r=>this.toast(r),()=>this.startDailyParcelSafely(),()=>this.startNewFriendDuelSafely())})}),this.root.querySelector('[data-modal="lb"]')?.addEventListener("click",()=>{O.playClick(),U.trackTabOpened("leaderboard",g.data.parcelsOpened),v.getLeaderboardMode()==="native_popup"?v.openNativeLeaderboard(g.data.totalEarned):Q(()=>x(()=>import("./Modals-BPITuB3e.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(i=>{i&&i.showLeaderboardModal(this).catch(()=>{})})}),this.root.querySelector('[data-modal="shop"]')?.addEventListener("click",()=>{O.playClick(),U.trackTabOpened("shop",g.data.parcelsOpened),this.openShop()}),this.root.querySelector(".active-boosts-bar")?.addEventListener("click",i=>{const r=i.target;if(r?.closest('[data-act="shortcut"]')){O.playClick(),this.handleShortcutClick();return}r?.closest(".boost-hud-pill")&&mt()&&(O.playClick(),this.openShop())}),this.root.querySelector(".mission-banner")?.addEventListener("click",i=>{const r=i.target,o=r?.closest('[data-act="claim-mission"]');if(o){this.claimActiveMission(o);return}const c=r?.closest("[data-go-tab]")?.dataset.goTab;c&&!this.isPhaseLocked()&&c!==this.activeTab&&(O.playClick(),this.activeTab=c,c!=="warehouse"&&U.trackTabOpened(c,g.data.parcelsOpened),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi())}),this.root.querySelector('[data-act="mute"]')?.addEventListener("click",()=>{g.toggleMute()}),this.root.querySelector(".modal-host")?.addEventListener("click",i=>{this.modalOpen&&this.modalDismissible&&i.target===i.currentTarget&&(O.playClick(),this.close())}),this.updateHud()}async handleShortcutClick(){if(!(this.shortcutPrompting||g.data.shortcutAdded)){this.shortcutPrompting=!0;try{const{accepted:t,kind:i}=await v.promptShortcut();t&&(g.markShortcutAdded(),O.playUpgrade(),i==="shortcut"?(g.refillXray(2),this.toast(D("shortcutAddedToast"))):this.toast(D("favoriteAddedToast"))),this.updateActiveBoostsBar()}finally{this.shortcutPrompting=!1}}}openWebDemoLimitModal(){}openShop(){this.shopDotDismissed=!0,this.updateHud(),Q(()=>x(()=>import("./Modals-BPITuB3e.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(t=>{t?.showShopModal(this,{onToast:i=>this.toast(i),onUpdated:()=>{this.updateHud(),this.conveyorRef?.refreshButtons()},onGoldenGranted:()=>this.grantGoldenParcelSafely()})})}hasTelegramShopTaskDot(){if(this.shopDotDismissed||g.data.parcelsOpened<2||!"task-64118".trim()||typeof window>"u"||typeof customElements>"u"||!customElements.get("adsgram-task"))return!1;const i=window.Telegram?.WebApp,r=i?.initDataUnsafe?.user,o=r?.id!==void 0&&r?.id!==null?String(r.id):"",a=(r?.username||"").trim().replace(/^@/,"").toLowerCase();if(o==="629799294"||a==="danyaaguy"||!!!(i&&(i.initData||i.platform&&i.platform!=="unknown")))return!1;try{if((localStorage.getItem("lpe_tg_task_done_day_v1")||"")===new Date().toISOString().slice(0,10))return!1}catch{}return!0}maybeShowStarterOfferModal(t,i){if(!(i||this.modalOpen||t<5)&&!(v.hasPurchase("tycoon_bundle")||v.hasPurchase("unlimited_xray"))){try{if(localStorage.getItem("lpe_starter_offer_seen_v1"))return}catch{return}window.setTimeout(()=>{this.modalOpen||v.isAdOpen||this.phase!=="conveyor"||this.activeTab!=="warehouse"||Q(()=>x(()=>import("./Modals-BPITuB3e.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(r=>{if(!r||this.modalOpen||v.isAdOpen||this.phase!=="conveyor"||this.activeTab!=="warehouse")return;if(r.showStarterOfferModal(this,{onToast:a=>this.toast(a),onUpdated:()=>{this.updateHud(),this.conveyorRef?.refreshButtons()},onGoldenGranted:()=>this.grantGoldenParcelSafely()}))try{localStorage.setItem("lpe_starter_offer_seen_v1","1")}catch{}})},850)}}ensureAffordableOrBailoutParcel(){if(this.currentParcel.isGoldenFree)return;const t=g.data.parcelsOpened===0?Mt:bt(g.data);g.data.money<t&&this.currentParcel.price>g.data.money&&(this.currentParcel=ke(g.data))}async claimGoldenEvent(){if(!this.goldenClaiming){this.goldenClaiming=!0;try{await v.showRewardedVideo("golden_crate")?(g.consumeGoldenEvent(),U.trackMilestone("golden_claimed","golden_crate",g.data.currentLocation,g.data.parcelsOpened),this.grantGoldenParcelSafely()):this.toast(D("adUnavailable"))}finally{this.goldenClaiming=!1}}}startDailyParcelSafely(){if(Re(g.data.parcelsOpened),Ur())return;if(this.isPhaseLocked()){this.toast(D("dailyBoxBusyToast"));return}const t=qr();this.skipStreak=0,this.activeTab="warehouse",this.currentParcel=t,this.phase="unbox",g.setActiveSession({phase:"unbox",parcel:t},!0),v.trackEvent("milestone_reached",{milestone_id:"daily_parcel_start",target_id:t.dailyChallengeDate||"",location_id:g.data.currentLocation}),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi()}checkIncomingDuelChallenge(){let t=Li();if(!t&&typeof window<"u")try{const r=new URLSearchParams(window.location.search),o=r.get("duel")||r.get("startapp")||"";o&&(t=o.startsWith("duel_")?o:`duel_${o}`)}catch{}const i=xr(t);!i||Wt(i.token)||this.modalOpen||this.isPhaseLocked()||(v.trackEvent("milestone_reached",{milestone_id:"duel_invite_opened",target_id:i.seed,location_id:g.data.currentLocation}),Q(()=>x(()=>import("./Modals-BPITuB3e.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(r=>{r?.showDuelInviteModal(this,i,()=>this.startIncomingDuelSafely(i))}))}startIncomingDuelSafely(t){if(Wt(t.token)){this.toast(D("duelDoneToast"));return}if(this.isPhaseLocked()){this.toast(D("dailyBoxBusyToast"));return}const i=Nt(t.seed,t.targetScore);this.skipStreak=0,this.activeTab="warehouse",this.currentParcel=i,this.phase="unbox",g.setActiveSession({phase:"unbox",parcel:i},!0),v.trackEvent("milestone_reached",{milestone_id:"duel_start",target_id:t.seed,location_id:g.data.currentLocation}),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi()}startNewFriendDuelSafely(){if(Re(g.data.parcelsOpened),this.isPhaseLocked()){this.toast(D("dailyBoxBusyToast"));return}if(!Xr()){this.toast(D("duelCardEmpty"));return}const t=Ci(),i=Nt(t);this.skipStreak=0,this.activeTab="warehouse",this.currentParcel=i,this.phase="unbox",g.setActiveSession({phase:"unbox",parcel:i},!0),v.trackEvent("milestone_reached",{milestone_id:"duel_create",target_id:t,location_id:g.data.currentLocation}),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi()}grantGoldenParcelSafely(){if(this.isPhaseLocked()||this.phase==="conveyor"&&this.currentParcel.isGoldenFree){this.toast(D("goldenBanner"));return}this.spawnGoldenParcel()}spawnGoldenParcel(){this.skipStreak=0,this.activeTab="warehouse",this.phase="conveyor",this.currentParcel=ke(g.data,"golden"),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi(),O.playRarityFanfare("legendary")}applyLocationTheme(){const t=ue(g.data.currentLocation);document.documentElement.dataset.location=t.id,document.documentElement.style.setProperty("--page-bg",t.themeBg),document.documentElement.style.setProperty("--accent",t.themeAccent)}updateHud(){const t=this.root.querySelector(".hud-money-val");if(t&&(t.textContent=de(g.data.money)),g.data.money>this.lastKnownMoney){const k=g.data.money-this.lastKnownMoney;this.triggerCoinJuice(k)}this.lastKnownMoney=g.data.money;const i=ue(g.data.currentLocation),r=ii(g.data.collectionIds),o=this.root.querySelector(".hud-loc-pill");if(o){o.innerHTML=`
        <span class="loc-name-full">${_e(i.name)}</span>
        <span class="loc-name-short">${_e(i.shortName)}</span>
      `,o.title=_e(i.name);const k=this.isPhaseLocked();o.disabled=k,o.classList.toggle("is-locked",k)}const a=this.root.querySelector(".mute-btn");a&&(a.innerHTML=ee(O.isMuted?"soundOff":"soundOn","md"),a.setAttribute("aria-label",O.isMuted?D("soundOff"):D("soundOn")));const c=this.root.querySelector(".daily-btn .dot");c&&(c.style.display=g.canClaimDaily()?"block":"none");const l=this.root.querySelector('[data-modal="shop"]');l&&(l.style.display=mt()?"":"none");const d=this.root.querySelector('[data-dot="shop"]');d&&(d.style.display=this.hasTelegramShopTaskDot()?"block":"none");const n=this.root.querySelector(".nav-bonus-badge");n&&(r.totalPct>0?(n.textContent=Ar(r.totalPct,{signed:!0}),n.style.display="inline-flex"):n.style.display="none");const u=vt.some(k=>{const w=g.data.upgrades[k.id];return w<k.maxLevel&&g.data.money>=ei(k.id,w)}),f=this.root.querySelector('[data-dot="upgrades"]');f&&(f.style.display=u?"block":"none");const $=Xe.some(k=>!g.data.unlockedLocations.includes(k.id)&&g.canUnlockLocation(k.id)&&g.data.money>=k.unlockCost),p=this.root.querySelector('[data-dot="locations"]');p&&(p.style.display=$?"block":"none");const h=Ye(g.data),s=h?h.getProgress(g.data):null,y=h&&s&&!s.done&&h.goTab&&!this.isPhaseLocked()&&(h.goTab==="upgrades"&&u||h.goTab==="locations"&&$)?h.goTab:null;this.root.querySelectorAll("[data-tab]").forEach(k=>{k.classList.toggle("is-mission-target",!!y&&k.dataset.tab===y&&this.activeTab!==y)}),this.updateActiveBoostsBar(),this.updateMissionBanner()}claimActiveMission(t){t&&(this.pendingCoinOriginRect=t.getBoundingClientRect());const i=g.claimCurrentMission();return i?(this.notifiedReadyMissionId=null,v.haptic("success"),i.freeGolden?this.toast(`+${de(i.coins)} • ${D("goldenShort")}!`):this.toast(`${D("missionClaimedToast")} +${de(i.coins)}`),i.freeGolden&&this.grantGoldenParcelSafely(),!0):(this.pendingCoinOriginRect=null,!1)}updateMissionBanner(){const t=this.root.querySelector(".mission-banner");if(!t)return;const i=this.root.querySelector(".app-shell"),r=Ye(g.data);if(!r||this.isPhaseLocked()){i?.classList.remove("has-mission"),this.lastMissionHtml!==""&&(this.lastMissionHtml="",t.style.display="none",t.innerHTML="");return}const o=r.getProgress(g.data);if(this.activeTab==="locations"||this.activeTab!=="warehouse"&&!o.done){i?.classList.remove("has-mission"),this.lastMissionHtml!==""&&(this.lastMissionHtml="",t.style.display="none",t.innerHTML="");return}o.done&&!this.modalOpen&&!v.isAdOpen&&!document.hidden&&this.notifiedReadyMissionId!==r.id&&(this.notifiedReadyMissionId=r.id,O.playCleanMilestone()),i?.classList.add("has-mission");const a=o.done?100:Math.max(0,Math.min(100,Math.round(o.current/Math.max(1,o.target)*100))),c=r.isMoneyProgress?`${de(o.current)} / ${de(o.target)}`:`${o.current}/${o.target}`,l=r.rewardGolden?`+${de(r.rewardCoins)} + ${D("goldenShort")}`:`+${de(r.rewardCoins)}`,d=!o.done&&!!r.goTab&&r.goTab!==this.activeTab,n=`
      <div
        class="mission-card ${o.done?"is-ready":""} ${d?"is-clickable":""}"
        ${o.done?'data-act="claim-mission" role="button" tabindex="0"':d?`data-go-tab="${r.goTab}" role="button" tabindex="0"`:""}
      >
        <div class="mission-ico">${ee(r.icon,"md")}</div>
        <div class="mission-body">
          <div class="mission-top-row">
            <span class="mission-title">${D(r.titleKey)}</span>
            <span class="mission-count">${c}</span>
          </div>
          <div class="mission-bar">
            <div class="mission-bar-fill" style="width:${a}%"></div>
          </div>
        </div>
        ${o.done?`<button class="mission-claim-btn" type="button" data-act="claim-mission">${D("claimBtn")} ${r.rewardGolden?ie("star","xs"):`+${de(r.rewardCoins)}`}</button>`:`<span class="mission-reward-chip">${l}${d?" ›":""}</span>`}
      </div>
    `;n!==this.lastMissionHtml&&(this.lastMissionHtml=n,t.style.display="block",t.innerHTML=n)}updateActiveBoostsBar(){const t=this.root.querySelector(".active-boosts-bar");if(!t)return;const i=[],r=rr(g.data);if(r>0){const c=Math.floor(r/60),l=String(r%60).padStart(2,"0");i.push(`<span class="boost-hud-pill is-happy" title="${D("shopHappyHourTitle")}">${ie("clock","xs")}<b>+25%</b><span>${c}:${l}</span></span>`)}const o=v.getShortcutMode();if(o&&!g.data.shortcutAdded&&g.data.parcelsOpened>=3){const c=D(o==="shortcut"?"shortcutBtn":"favoriteBtn");i.push(`<button type="button" class="boost-hud-pill is-shortcut" data-act="shortcut">${ie("star","xs")}<span>${c}</span></button>`)}const a=i.join("");if(a!==this.lastBoostsHtml){if(this.lastBoostsHtml=a,!a){t.style.display="none",t.innerHTML="";return}t.style.display="flex",t.innerHTML=a}}updateBottomDock(){const t=this.root.querySelector(".bottom-nav"),i=this.root.querySelector(".phase-stepper"),r=this.isPhaseLocked(),o=this.root.querySelector(".hud-loc-pill");if(o&&(o.disabled=r,o.classList.toggle("is-locked",r)),this.updateMissionBanner(),!t||!i)return;if(!r){t.style.display="grid",i.style.display="none";return}t.style.display="none",i.style.display="flex";const c=this.currentParcel.items.some(d=>d.isDirty)?[{id:"unbox",label:D("stepUnbox"),icon:"parcel"},{id:"restore",label:D("stepRestore"),icon:"sponge"},{id:"trade",label:D("stepTrade"),icon:"cash"}]:[{id:"unbox",label:D("stepUnbox"),icon:"parcel"},{id:"trade",label:D("stepTrade"),icon:"cash"}],l=c.findIndex(d=>d.id===this.phase);i.innerHTML=c.map((d,n)=>{const u=n<l?"done":n===l?"active":"todo",f=ie(u==="done"?"check":d.icon,"sm");return`<span class="step-pill ${u}"><span class="step-ico">${f}</span><span>${d.label}</span></span>`}).join("")}updateNavTabs(){this.root.querySelectorAll("[data-tab]").forEach(t=>{t.classList.toggle("active",t.dataset.tab===this.activeTab)})}syncGameplayApi(){const t=this.activeTab==="warehouse"&&!this.modalOpen;v.setGameplayActive(t)}getTelemetryCtx(){return{parcelTier:this.currentParcel.tier,locationId:g.data.currentLocation,parcelsOpened:g.data.parcelsOpened,tutorialDone:g.data.tutorialStep>=3}}preloadCorePhases(){Q(()=>x(()=>import("./PhaseUnbox-BLIl9MkO.js"),__vite__mapDeps([3,1,2]),import.meta.url)).then(t=>{t&&(this.phaseCtors.unbox=t.PhaseUnbox)}),Q(()=>x(()=>import("./PhaseRestore-D5qTTrHS.js"),__vite__mapDeps([4,1,2]),import.meta.url)).then(t=>{t&&(this.phaseCtors.restore=t.PhaseRestore)}),Q(()=>x(()=>import("./PhaseTrade-F-mmUrQo.js"),__vite__mapDeps([5,1,2]),import.meta.url)).then(t=>{t&&(this.phaseCtors.trade=t.PhaseTrade)}),Q(()=>x(()=>import("./Panels-C4s9ymsr.js"),__vite__mapDeps([6,1,2]),import.meta.url)),Q(()=>x(()=>import("./Modals-BPITuB3e.js"),__vite__mapDeps([0,1,2]),import.meta.url))}renderCurrentView(){const t=++this.renderSeq;this.activeController?.destroy(),this.activeController=null,this.activeRefresh=null,this.conveyorRef=null;const i=this.root.querySelector(".main-stage");if(!i)return;if(this.activeTab==="museum"){this.updateBottomDock(),Q(()=>Promise.all([x(()=>import("./Panels-C4s9ymsr.js"),__vite__mapDeps([6,1,2]),import.meta.url),x(()=>import("./Modals-BPITuB3e.js"),__vite__mapDeps([0,1,2]),import.meta.url)])).then(o=>{if(!o||t!==this.renderSeq||!i.isConnected)return;const[{renderMuseumPanel:a},{showMuseumExhibitModal:c}]=o;i.innerHTML="",a(i,(l,d,n)=>{c(this,l,d,n)})});return}if(this.activeTab==="upgrades"){this.updateBottomDock(),Q(()=>x(()=>import("./Panels-C4s9ymsr.js"),__vite__mapDeps([6,1,2]),import.meta.url)).then(o=>{if(!o||t!==this.renderSeq||!i.isConnected)return;i.innerHTML="";const a=o.renderUpgradesPanel(i,(c,l)=>this.toast(c,l));this.activeRefresh=()=>a.refresh()});return}if(this.activeTab==="locations"){this.updateBottomDock(),Q(()=>x(()=>import("./Panels-C4s9ymsr.js"),__vite__mapDeps([6,1,2]),import.meta.url)).then(o=>{if(!o||t!==this.renderSeq||!i.isConnected)return;i.innerHTML="";const a=o.renderLocationsPanel(i,c=>this.toast(c),()=>{this.skipStreak=0,this.currentParcel=g.data.pendingGoldenCrates>0||this.currentParcel.isGoldenFree?ke(g.data,"golden"):ke(g.data),this.activeTab="warehouse",this.phase="conveyor",this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi()});this.activeController={destroy:()=>a.destroy()},this.activeRefresh=()=>a.refresh()});return}const r=(o,a,c)=>{const l=()=>U.trackProgressionStart(o,a,this.getTelemetryCtx(),c);this.gameReadyEmitted?l():this.pendingProgressionTrack=l};if(this.phase==="conveyor"){i.innerHTML="",r("conveyor",1,`cycle_${this.cycleSeq}`);const o=new Po(i,this.currentParcel,{onBuy:a=>{Re(g.data.parcelsOpened),this.flushInitialProgressionIfPending(),this.skipStreak=0;const c=a.isGoldenFree?"golden":a.price===0?"free":"paid";U.trackProgressionComplete("conveyor_buy",1,{parcelTier:a.tier,locationId:g.data.currentLocation,parcelsOpened:g.data.parcelsOpened,tutorialDone:g.data.tutorialStep>=3},c),g.data.parcelsOpened===0&&U.trackTutorialStep("first_buy",3),a.isGoldenFree&&g.consumeQueuedGoldenCrate(),this.currentParcel=a,this.phase="unbox",g.setActiveSession({phase:"unbox",parcel:a},!0),this.renderCurrentView()},onSkip:()=>{this.skipStreak+=1;const a=g.data.money>=bt(g.data);ar(g.data)&&this.skipStreak>=4&&a?(this.skipStreak=0,this.currentParcel=ke(g.data,{expressPity:!0}),this.toast(D("expressPityToast"))):this.currentParcel=ke(g.data,{skipShowcase:!0}),o.setParcel(this.currentParcel)},onClaimGolden:()=>{Re(g.data.parcelsOpened),this.claimGoldenEvent()},onDemoLimit:()=>this.openWebDemoLimitModal(),onToast:a=>this.toast(a),isModalOpen:()=>this.modalOpen});o.mount(),this.activeController=o,this.conveyorRef=o}else if(this.phase==="unbox"){r("unbox",2,this.currentParcel.uid);const o=a=>{if(t!==this.renderSeq||!i.isConnected)return;i.innerHTML="";const c=new a(i,this.currentParcel,l=>{U.trackProgressionComplete("unbox",2,this.getTelemetryCtx()),g.data.parcelsOpened===1&&(U.trackTutorialStep("first_unbox",4),U.trackTutorialStep("tutorial_completed",7));const d=l.items.some(n=>n.isDirty&&!n.restored);this.phase=d?"restore":"trade",g.setActiveSession({phase:this.phase,parcel:l},!0),this.renderCurrentView()},(l,d)=>this.toast(l,d));c.mount(),this.activeController=c};this.phaseCtors.unbox?o(this.phaseCtors.unbox):Q(()=>x(()=>import("./PhaseUnbox-BLIl9MkO.js"),__vite__mapDeps([3,1,2]),import.meta.url)).then(a=>{a&&(this.phaseCtors.unbox=a.PhaseUnbox,o(a.PhaseUnbox))})}else if(this.phase==="restore"){r("restore",3,this.currentParcel.uid);const o=a=>{if(t!==this.renderSeq||!i.isConnected)return;i.innerHTML="";const c=new a(i,this.currentParcel.items,()=>{U.trackProgressionComplete("restore",3,this.getTelemetryCtx()),g.data.parcelsOpened<=2&&U.trackTutorialStep("first_restore",5),this.phase="trade",g.setActiveSession({phase:"trade",parcel:this.currentParcel},!0),this.renderCurrentView()},(l,d)=>this.toast(l,d));c.mount(),this.activeController=c,this.activeRefresh=()=>c.refresh()};this.phaseCtors.restore?o(this.phaseCtors.restore):Q(()=>x(()=>import("./PhaseRestore-D5qTTrHS.js"),__vite__mapDeps([4,1,2]),import.meta.url)).then(a=>{a&&(this.phaseCtors.restore=a.PhaseRestore,o(a.PhaseRestore))})}else if(this.phase==="trade"){r("trade",4,this.currentParcel.uid);const o=a=>{if(t!==this.renderSeq||!i.isConnected)return;i.innerHTML="";const c=new a(i,this.currentParcel.items,async l=>{const d=this.getTelemetryCtx();U.trackProgressionComplete("trade",4,d,l),U.trackProgressionComplete("parcel_cycle",5,d,l),g.data.parcelsOpened<=1&&U.trackTutorialStep("first_sale",6),this.cycleSeq+=1;const n=this.currentParcel.items.some(s=>s.rarity==="epic"||s.rarity==="legendary"||s.rarity==="mythic"),u=this.currentParcel.dailyChallengeDate?Zr(this.currentParcel):null;u&&(u.streakRewardXray>0&&(g.refillXray(u.streakRewardXray),this.toast(`${D("dailyBoxStreakReward")}: +${u.streakRewardXray} ${D("xrayScan")}`)),v.trackEvent("milestone_reached",{milestone_id:"daily_parcel_done",target_id:`${u.date}_s${u.streak}`,location_id:g.data.currentLocation}));const f=this.currentParcel.duelSeed?Qr(this.currentParcel):null;f&&(f.targetScore>0&&Yr(`duel_${f.seed}_${f.targetScore}`),f.outcome==="win"&&(g.refillXray(It),this.toast(`${D("duelResultWinBonus")}: +${It} ${D("xrayScan")}`)),v.trackEvent("milestone_reached",{milestone_id:"duel_done",target_id:`${f.seed}_${f.outcome}`,location_id:g.data.currentLocation})),g.setActiveSession(null,!0);const $=g.data.parcelsOpened,h=$>=3?await v.tryShowInterstitial():!1;if(h||g.data.parcelsOpened>=5&&Date.now()-(g.data.lastReviewPromptAt||0)>=12096e5&&(n||g.data.parcelsOpened===5||g.data.unlockedLocations.length>=2)&&(await v.maybeRequestReview()).prompted&&g.markReviewPrompted(),!this.currentParcel.isGoldenFree&&$>0&&$%10===0&&(g.queueGoldenCrate(1),this.toast(`${D("goldenShort")}!`)),g.data.pendingGoldenCrates>0){this.spawnGoldenParcel(),u?Q(()=>x(()=>import("./Modals-BPITuB3e.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(s=>{s?.showDailyParcelResultModal(this,u,y=>this.toast(y))}):f?Q(()=>x(()=>import("./Modals-BPITuB3e.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(s=>{s?.showDuelResultModal(this,f,()=>this.startNewFriendDuelSafely(),y=>this.toast(y))}):Re(g.data.parcelsOpened);return}this.currentParcel=ke(g.data),this.phase="conveyor",this.renderCurrentView(),this.updateMissionBanner(),u?Q(()=>x(()=>import("./Modals-BPITuB3e.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(s=>{s?.showDailyParcelResultModal(this,u,y=>this.toast(y))}):f?Q(()=>x(()=>import("./Modals-BPITuB3e.js"),__vite__mapDeps([0,1,2]),import.meta.url)).then(s=>{s?.showDuelResultModal(this,f,()=>this.startNewFriendDuelSafely(),y=>this.toast(y))}):Re(g.data.parcelsOpened)||this.maybeShowStarterOfferModal($,h)},(l,d)=>this.toast(l,d));c.mount(),this.activeController=c,this.activeRefresh=()=>c.refresh()};this.phaseCtors.trade?o(this.phaseCtors.trade):Q(()=>x(()=>import("./PhaseTrade-F-mmUrQo.js"),__vite__mapDeps([5,1,2]),import.meta.url)).then(a=>{a&&(this.phaseCtors.trade=a.PhaseTrade,o(a.PhaseTrade))})}this.updateBottomDock()}open(t,i,r){const o=this.root.querySelector(".modal-host");o&&(this.modalOpen=!0,this.modalDismissible=r?.dismissible??!0,this.syncGameplayApi(),o.innerHTML=t,o.style.display="flex",i(o))}close(){const t=this.root.querySelector(".modal-host");t&&(this.modalOpen=!1,this.modalDismissible=!0,t.style.display="none",t.innerHTML="",this.syncGameplayApi(),this.updateHud(),g.pendingOfflineCoins>0&&this.tryShowOfflineModal())}toast(t,i){const r=this.root.querySelector(".toast-host");if(!r)return;const o=document.createElement("div");if(o.className="toast-pill",i){o.innerHTML=ee(i,"sm");const a=document.createElement("span");a.textContent=t,o.appendChild(a)}else o.textContent=t;r.appendChild(o),window.setTimeout(()=>{o.classList.add("fade-out"),window.setTimeout(()=>o.remove(),260)},1800)}triggerCoinJuice(t){const i=this.root.querySelector(".hud-money"),r=()=>{!i||!i.isConnected||(i.classList.remove("money-bump"),i.offsetWidth,i.classList.add("money-bump"))},o=this.root.querySelector(".app-shell");if(!o||Ai()){r();return}const a=o.getBoundingClientRect(),c=o.clientWidth||a.width||1,l=o.clientHeight||a.height||1,d=a.width>0?a.width/c:1,n=a.height>0?a.height/l:1,f=(i?.querySelector(".coin-icon")??i)?.getBoundingClientRect(),$=f?(f.left+f.width/2-a.left)/d:c*.14,p=f?(f.top+f.height/2-a.top)/n:28,h=t>=1e3?7:5,s=640,y=50,k=this.pendingCoinOriginRect;this.pendingCoinOriginRect=null;for(let w=0;w<h;w++){const B=document.createElement("div");B.className="fly-coin",B.innerHTML=ee("ruble","lg");const M=k?(k.left+k.width*(.3+Math.random()*.4)-a.left)/d:c*(.46+(Math.random()-.5)*.34),m=k?(k.top+k.height*.5-a.top)/n:l*(.56+(Math.random()-.5)*.16),F=$-M,H=p-m,T=F*.32+(Math.random()-.5)*34,A=H*.25-32-Math.random()*18;B.style.left=`${M.toFixed(1)}px`,B.style.top=`${m.toFixed(1)}px`,B.style.setProperty("--coin-mx",`${T.toFixed(1)}px`),B.style.setProperty("--coin-my",`${A.toFixed(1)}px`),B.style.setProperty("--coin-dx",`${F.toFixed(1)}px`),B.style.setProperty("--coin-dy",`${H.toFixed(1)}px`),B.style.animationDelay=`${w*y}ms`,o.appendChild(B),window.setTimeout(()=>B.remove(),s+w*y+60)}this.coinBumpTimer!==null&&clearTimeout(this.coinBumpTimer),this.coinBumpTimer=window.setTimeout(()=>{this.coinBumpTimer=null,r()},Math.round(s*.82))}}function Ro(){if(typeof CanvasRenderingContext2D>"u")return;const e=CanvasRenderingContext2D.prototype;typeof e.roundRect!="function"&&(e.roundRect=function(t,i,r,o,a=0){const c=$=>{if(typeof $=="number")return Number.isFinite($)?Math.max(0,$):0;if($&&typeof $=="object"&&"x"in $){const p=Number($.x);return Number.isFinite(p)?Math.max(0,p):0}return 0};let l=0,d=0,n=0,u=0;typeof a=="number"?l=d=n=u=c(a):Array.isArray(a)?a.length===1?l=d=n=u=c(a[0]):a.length===2?(l=n=c(a[0]),d=u=c(a[1])):a.length===3?(l=c(a[0]),d=u=c(a[1]),n=c(a[2])):a.length>=4&&(l=c(a[0]),d=c(a[1]),n=c(a[2]),u=c(a[3])):a&&typeof a=="object"&&(l=d=n=u=c(a));const f=Math.min(Math.abs(r),Math.abs(o))/2;l=Math.min(l,f),d=Math.min(d,f),n=Math.min(n,f),u=Math.min(u,f),this.moveTo(t+l,i),this.lineTo(t+r-d,i),this.arcTo(t+r,i,t+r,i+d,d),this.lineTo(t+r,i+o-n),this.arcTo(t+r,i+o,t+r-n,i+o,n),this.lineTo(t+u,i+o),this.arcTo(t,i+o,t,i+o-u,u),this.lineTo(t,i+l),this.arcTo(t,i,t+l,i,l),this.closePath()})}function Eo(){window.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("dragstart",e=>e.preventDefault()),document.addEventListener("gesturestart",e=>{e.preventDefault()},{passive:!1})}async function Ho(){Ro(),Eo(),document.documentElement.dataset.device=v.getDeviceType();const e=()=>{document.hidden||v.isAdOpen||O.resumeFromGesture()};window.addEventListener("pointerdown",e,{capture:!0,passive:!0}),window.addEventListener("pointerup",e,{capture:!0,passive:!0}),window.addEventListener("click",e,{capture:!0,passive:!0}),window.addEventListener("touchend",e,{capture:!0,passive:!0}),window.addEventListener("keydown",e,{capture:!0,passive:!0});let t=null;try{Mr(v.getSupportedLanguage()),v.onLifecycle({onPause:()=>{O.setSystemMuted(!0),g.saveNow(!0,!0)},onResume:()=>{O.setSystemMuted(v.isPlatformAudioMuted()),t?.onAppResume()},onAudioMute:o=>{O.setSystemMuted(o||v.isPaused||v.isAdOpen)}}),v.onAuthChange(()=>g.syncAfterAuth()),v.onStoreDataChange(()=>{g.syncStoreEntitlements(!1),t?.onStoreDataUpdated()});const i=()=>g.saveNow(!0,!0);window.addEventListener("beforeunload",i),window.addEventListener("pagehide",i),O.setMusicTrack("./audio/bgm.mp3",.28),await g.load(),v.setLoadingProgress(88);const r=document.getElementById("app");if(!r)return;t=new Lo(r),t.mount(),v.setLoadingProgress(95)}catch(i){console.error("[LPE] Bootstrap error:",i)}finally{let i=!1;const r=async()=>{if(i)return;i=!0;const o=v.loadingReady();O.prefetchMusicBytes(),await o,U.markReady(),t?.onGameReady(),O.preloadAndTryAutoplay(0),window.setTimeout(()=>{x(()=>import("./PhaseUnbox-BLIl9MkO.js"),__vite__mapDeps([3,1,2]),import.meta.url)},900)};requestAnimationFrame(()=>{r()}),window.setTimeout(()=>{r()},120)}}const pa=Object.freeze(Object.defineProperty({__proto__:null,bootstrapGame:Ho},Symbol.toStringTag,{value:"Module"}));export{Yo as $,ma as A,xt as B,cr as C,He as D,At as E,zr as F,$i as G,ia as H,De as I,jr as J,Gr as K,Ir as L,Ze as M,oa as N,It as O,je as P,vr as Q,he as R,ra as S,aa as T,rr as U,Qo as V,sa as W,Jo as X,jo as Y,Xo as Z,Ar as _,ve as a,_i as a0,da as a1,Wo as a2,Vo as a3,No as a4,dr as a5,Zo as a6,ta as a7,la as a8,qo as a9,Ko as aa,zo as ab,Uo as ac,ga as ad,U as ae,xo as af,ft as ag,zi as ah,Xe as ai,Gi as aj,di as ak,Hi as al,Oo as am,vt as an,Me as ao,ei as ap,pa as aq,ie as b,nt as c,na as d,Co as e,g as f,gt as g,ri as h,ca as i,ua as j,ha as k,_e as l,ea as m,de as n,ue as o,Ge as p,Pe as q,co as r,O as s,D as t,ee as u,Mo as v,fa as w,ka as x,Zt as y,ya as z};
