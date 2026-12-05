const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Modals-gmfz7KWJ.js","./index-PfcxtNJu.js","./Panels-03bpSwQa.js","./PhaseUnbox-B4ST1J-B.js","./PhaseRestore-D1NZ5MRt.js","./PhaseTrade-t0A-jd5x.js"])))=>i.map(i=>d[i]);
var ki=Object.defineProperty;var yi=(e,t,i)=>t in e?ki(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var b=(e,t,i)=>yi(e,typeof t!="symbol"?t+"":t,i);import{p as A,_ as re}from"./index-PfcxtNJu.js";const fi={click:"./audio/click.mp3",skip:"./audio/skip.mp3",error:"./audio/error.mp3",rattle_glass:"./audio/rattle_glass.mp3",rattle_metal:"./audio/rattle_metal.mp3",rattle_tick:"./audio/rattle_tick.mp3",rattle_rustle:"./audio/rattle_rustle.mp3",rattle_mystery:"./audio/rattle_mystery.mp3",xray:"./audio/xray.mp3",tape_rip:"./audio/tape_rip.mp3",buckle_snap:"./audio/buckle_snap.mp3",latch_pop:"./audio/latch_pop.mp3",dial_tick:"./audio/dial_tick.mp3",vault_unlock:"./audio/vault_unlock.mp3",box_open:"./audio/box_open.mp3",scrub:"./audio/scrub.mp3",scrub_squeak:"./audio/scrub_squeak.mp3",spray:"./audio/spray.mp3",crust_pop:"./audio/crust_pop.mp3",milestone:"./audio/milestone.mp3",reveal:"./audio/reveal.mp3",shine:"./audio/shine.mp3",stamp_reveal:"./audio/stamp_reveal.mp3",fanfare_common:"./audio/fanfare_common.mp3",fanfare_rare:"./audio/fanfare_rare.mp3",fanfare_epic:"./audio/fanfare_epic.mp3",fanfare_legendary:"./audio/fanfare_legendary.mp3",fanfare_mythic:"./audio/fanfare_mythic.mp3",coins:"./audio/coins.mp3",upgrade:"./audio/upgrade.mp3",bid_tick:"./audio/bid_tick.mp3",gavel:"./audio/gavel.mp3"},gi=["click","skip","error","rattle_glass","rattle_metal","rattle_tick","rattle_rustle","rattle_mystery","tape_rip","box_open","coins","xray"];class mi{constructor(){b(this,"ctx",null);b(this,"masterGain",null);b(this,"sfxBuffers",new Map);b(this,"sfxRawCache",new Map);b(this,"sfxLoading",new Map);b(this,"bgmUrl",null);b(this,"bgmVolume",.3);b(this,"bgmRawPromise",null);b(this,"bgmBuffer",null);b(this,"bgmSource",null);b(this,"bgmGain",null);b(this,"bgmLoading",!1);b(this,"bgmAudioFallback",null);b(this,"userMuted",!1);b(this,"systemMuted",!1);b(this,"suspendTimer",null);b(this,"bgmDeferTimer",null);b(this,"corePreloaded",!1);b(this,"lastScrubAt",0);b(this,"lastSprayAt",0)}get isMuted(){return this.userMuted}setMusicTrack(t,i=.3){this.stopBgmNodes(),this.bgmUrl=t,this.bgmRawPromise=null,this.bgmBuffer=null,this.bgmLoading=!1,this.bgmVolume=Math.max(0,Math.min(1,i)),this.ctx&&!this.userMuted&&!this.systemMuted&&t&&this.ensureBgmPlaying()}stopBgmNodes(){if(this.bgmDeferTimer!==null&&(window.clearTimeout(this.bgmDeferTimer),this.bgmDeferTimer=null),this.bgmSource){try{this.bgmSource.stop(),this.bgmSource.disconnect()}catch{}this.bgmSource=null}if(this.bgmGain){try{this.bgmGain.disconnect()}catch{}this.bgmGain=null}this.bgmAudioFallback&&(this.bgmAudioFallback.pause(),this.bgmAudioFallback.src="",this.bgmAudioFallback=null)}startFallbackAudio(t){if(this.bgmAudioFallback||typeof Audio>"u")return;const i=new Audio(t);i.loop=!0,i.preload="auto",i.volume=this.bgmVolume*.6,this.bgmAudioFallback=i,!this.userMuted&&!this.systemMuted&&i.play().catch(()=>{})}prefetchMusicBytes(){if(!this.bgmUrl||this.bgmBuffer||this.bgmRawPromise||this.bgmAudioFallback)return;const t=this.bgmUrl;this.bgmRawPromise=fetch(t).then(i=>{if(!i.ok)throw new Error(`HTTP ${i.status}`);return i.arrayBuffer()}).catch(()=>(this.bgmUrl===t&&(this.bgmRawPromise=null),null))}preloadAndTryAutoplay(t=0){if(typeof window>"u")return;this.prefetchMusicBytes(),this.bgmDeferTimer!==null&&(window.clearTimeout(this.bgmDeferTimer),this.bgmDeferTimer=null);const i=()=>{if(this.bgmDeferTimer=null,this.userMuted||this.systemMuted||document.hidden||A.isPaused||A.isAdOpen)return;const r=this.ensureContext();r&&(this.preloadBgmBuffer(r),this.preloadCoreSfx())};t<=0?i():this.bgmDeferTimer=window.setTimeout(i,t)}preloadCoreSfx(){if(!this.corePreloaded){this.corePreloaded=!0;for(const t of gi)this.loadSfxBuffer(t)}}preloadBgmBuffer(t){if(!this.bgmUrl||this.bgmBuffer||this.bgmLoading||this.bgmAudioFallback)return;this.bgmLoading=!0;const i=this.bgmUrl;this.prefetchMusicBytes();const r=this.bgmRawPromise;if(!r){this.bgmLoading=!1;return}r.then(a=>{if(!a)throw new Error("BGM fetch failed");return t.decodeAudioData(a.slice(0))}).then(a=>{this.bgmLoading=!1,this.bgmUrl===i&&(this.bgmBuffer=a,this.ctx===t&&t.state==="running"&&!this.userMuted&&!this.systemMuted&&this.ensureBgmPlaying())}).catch(()=>{this.bgmLoading=!1,this.bgmUrl===i&&this.ctx===t&&t.state==="running"&&this.startFallbackAudio(i)})}ensureBgmPlaying(){if(!(!this.bgmUrl||this.userMuted||this.systemMuted||!this.ctx||!this.masterGain)&&(!this.bgmBuffer&&!this.bgmAudioFallback&&this.preloadBgmBuffer(this.ctx),this.ctx.state==="running")){if(this.bgmAudioFallback){this.bgmAudioFallback.paused&&this.bgmAudioFallback.play().catch(()=>{});return}if(!this.bgmSource&&this.bgmBuffer){const t=this.ctx,i=t.createBufferSource();i.buffer=this.bgmBuffer,i.loop=!0;const r=this.bgmBuffer.duration>.25;r&&(i.loopStart=.03,i.loopEnd=this.bgmBuffer.duration-.03);const a=t.createGain(),o=t.currentTime;a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(this.bgmVolume,o+.12),i.connect(a),a.connect(this.masterGain),i.start(o,r?.03:0),this.bgmSource=i,this.bgmGain=a}}}restoreGainAndResume(){if(!this.ctx||!this.masterGain||this.userMuted||this.systemMuted)return;const t=this.ctx,i=t.state==="interrupted",r=(a=!1)=>{if(this.userMuted||this.systemMuted||!this.ctx||!this.masterGain||this.ctx!==t)return;const o=t.currentTime;if(this.masterGain.gain.cancelScheduledValues(o),this.masterGain.gain.setTargetAtTime(.72,o,.015),a&&this.bgmBuffer&&this.bgmSource){try{this.bgmSource.stop(),this.bgmSource.disconnect()}catch{}if(this.bgmSource=null,this.bgmGain){try{this.bgmGain.disconnect()}catch{}this.bgmGain=null}}this.ensureBgmPlaying()};r(!1),t.state!=="running"&&t.resume().then(()=>{r(i)}).catch(()=>{})}resumeFromGesture(){if(!(this.userMuted||this.systemMuted)){if(!this.ctx||this.ctx.state==="closed"){this.ensureContext()&&this.preloadCoreSfx();return}this.preloadCoreSfx(),this.ctx.state!=="running"?this.restoreGainAndResume():this.bgmAudioFallback&&this.bgmAudioFallback.paused?this.bgmAudioFallback.play().catch(()=>{}):this.bgmUrl&&!this.bgmSource&&!this.bgmLoading&&this.ensureBgmPlaying()}}ensureContext(){if(this.userMuted||this.systemMuted||typeof window>"u")return null;if(this.ctx&&this.ctx.state==="closed"&&(this.stopBgmNodes(),this.ctx=null,this.masterGain=null,this.sfxBuffers.clear(),this.sfxLoading.clear()),!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;const i=new t;this.ctx=i,this.masterGain=i.createGain(),this.masterGain.gain.value=.72,this.masterGain.connect(i.destination),i.onstatechange=()=>{if(this.ctx!==i||this.userMuted||this.systemMuted)return;const r=i.state;r==="running"?this.ensureBgmPlaying():r!=="closed"&&i.resume().then(()=>{if(!this.userMuted&&!this.systemMuted&&this.ctx===i&&this.masterGain){const a=i.currentTime;this.masterGain.gain.cancelScheduledValues(a),this.masterGain.gain.setTargetAtTime(.72,a,.015),this.ensureBgmPlaying()}}).catch(()=>{})}}return this.ctx.state!=="running"?this.restoreGainAndResume():this.ensureBgmPlaying(),this.ctx}syncGain(){const t=this.userMuted||this.systemMuted;if(this.bgmAudioFallback&&(t?this.bgmAudioFallback.pause():this.bgmAudioFallback.play().catch(()=>{})),!(!this.ctx||!this.masterGain))if(this.suspendTimer!==null&&(window.clearTimeout(this.suspendTimer),this.suspendTimer=null),t){const i=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(i),this.masterGain.gain.setTargetAtTime(0,i,.015),this.ctx.state==="running"&&(this.suspendTimer=window.setTimeout(()=>{this.suspendTimer=null,(this.userMuted||this.systemMuted)&&this.ctx?.state==="running"&&this.ctx.suspend().catch(()=>{})},65))}else this.restoreGainAndResume()}setUserMuted(t){this.userMuted=t,this.syncGain()}toggleMute(){return this.userMuted=!this.userMuted,this.syncGain(),this.userMuted||this.playClick(),this.userMuted}setSystemMuted(t){this.systemMuted=t,this.syncGain()}loadSfxBuffer(t){const i=this.sfxBuffers.get(t);if(i)return Promise.resolve(i);const r=this.sfxLoading.get(t);if(r)return r;const a=this.ctx;if(!a)return Promise.resolve(null);const o=(async()=>{try{let u=this.sfxRawCache.get(t);if(!u){const d=await fetch(fi[t]);if(!d.ok)return null;u=await d.arrayBuffer(),this.sfxRawCache.set(t,u)}const l=await a.decodeAudioData(u.slice(0));return this.ctx===a&&this.sfxBuffers.set(t,l),l}catch{return null}finally{this.sfxLoading.delete(t)}})();return this.sfxLoading.set(t,o),o}playBuffer(t,i=.65,r=1,a=0){const o=this.ctx,u=this.masterGain;if(!o||!u||this.userMuted||this.systemMuted)return;const l=o.createBufferSource();l.buffer=t,l.playbackRate.value=Math.max(.5,Math.min(2,r));const d=o.createGain(),n=o.currentTime+Math.max(0,a);d.gain.setValueAtTime(Math.max(.01,Math.min(1.5,i)),n),l.connect(d),d.connect(u),l.onended=()=>{try{l.disconnect(),d.disconnect()}catch{}},l.start(n)}playSample(t,i=.65,r=1,a=0){if(!this.ensureContext()||!this.masterGain)return;const u=this.sfxBuffers.get(t);if(u){this.playBuffer(u,i,r,a);return}const l=performance.now();this.loadSfxBuffer(t).then(d=>{d&&performance.now()-l<280&&this.playBuffer(d,i,r,a)})}playClick(){this.playSample("click",.55,.98+Math.random()*.06)}playSkip(){this.playSample("skip",.55,1)}playError(){A.haptic("error"),this.playSample("error",.55,1)}playRattle(t){switch(A.haptic("light"),t){case"glass":this.playSample("rattle_glass",.68,1.05,0),this.playSample("rattle_glass",.45,1.24,.085);break;case"metal":this.playSample("rattle_metal",.72,.94,0),this.playSample("rattle_metal",.48,1.08,.1);break;case"ticking":this.playSample("rattle_tick",.58,1,0),this.playSample("rattle_tick",.52,.88,.11),this.playSample("rattle_tick",.58,1,.22);break;case"rustle":this.playSample("rattle_rustle",.72,.96+Math.random()*.1,0);break;case"mystery":this.playSample("rattle_mystery",.62,.92,0),this.playSample("rattle_mystery",.4,1.18,.09);break}}playXray(){this.playSample("xray",.58,1)}playTapeRip(t=.5){const i=.92+Math.max(0,Math.min(1,t))*.34;this.playSample("tape_rip",.65,i)}playBuckleSnap(t=1){this.playSample("buckle_snap",.72,t)}playLatchPop(t=1){this.playSample("latch_pop",.74,t)}playDialTick(t=0){const i=.9+Math.max(0,Math.min(1,t))*.35;this.playSample("dial_tick",.52,i)}playVaultUnlock(){A.haptic("success"),this.playSample("vault_unlock",.72,1)}playBoxOpen(){A.haptic("medium"),this.playSample("box_open",.72,1)}playScrub(t=0){const i=performance.now();if(i-this.lastScrubAt<65)return;this.lastScrubAt=i;const r=Math.max(0,Math.min(1,t)),a=r>.55&&Math.random()<.48,o=.88+r*.44+(Math.random()-.5)*.08;this.playSample(a?"scrub_squeak":"scrub",.52-r*.08,o)}playSpray(){const t=performance.now();t-this.lastSprayAt<95||(this.lastSprayAt=t,this.playSample("spray",.56,.96+Math.random()*.08))}playCrustPop(){this.playSample("crust_pop",.62,1)}playCleanMilestone(){this.playSample("milestone",.62,1)}playMysteryReveal(){this.playSample("reveal",.65,1)}playPerfectShine(){this.playSample("shine",.68,1)}playStampReveal(){A.haptic("success"),this.playSample("stamp_reveal",.72,1)}playRarityFanfare(t){if(t==="common"){this.playSample("fanfare_common",.58,1);return}if(t==="rare"){this.playSample("fanfare_rare",.64,1);return}if(t==="epic"){this.playSample("fanfare_epic",.68,1);return}if(t==="legendary"){this.playSample("fanfare_legendary",.72,1);return}this.playSample("fanfare_mythic",.74,1)}playCoins(){A.haptic("success"),this.playSample("coins",.68,1)}playUpgrade(){this.playSample("upgrade",.64,1)}playBidTick(){this.playSample("bid_tick",.56,1)}playGavel(){this.playSample("gavel",.72,1,0),this.playSample("coins",.66,1,.14)}}const W=new mi,pi=[{id:"gadgets",icon:"gadget",color:"#24A0F2",setBonusPct:18,name:{ru:"Техника",en:"Gadgets",tr:"Cihazlar",es:"Tecnología",de:"Technik"}},{id:"retro",icon:"retro",color:"#F08A4B",setBonusPct:18,name:{ru:"Ретро",en:"Retro",tr:"Retro",es:"Retro",de:"Retro"}},{id:"antiques",icon:"antique",color:"#F5A63B",setBonusPct:22,name:{ru:"Антиквариат",en:"Antiques",tr:"Antikalar",es:"Antigüedades",de:"Antiquitäten"}},{id:"luxury",icon:"luxury",color:"#9E6AF2",setBonusPct:22,name:{ru:"Люкс и стиль",en:"Luxury & Style",tr:"Lüks ve Stil",es:"Lujo y Estilo",de:"Luxus & Stil"}},{id:"art",icon:"art",color:"#D65860",setBonusPct:25,name:{ru:"Искусство",en:"Fine Art",tr:"Sanat",es:"Arte",de:"Kunst"}},{id:"secret",icon:"secret",color:"#16BA52",setBonusPct:30,name:{ru:"Секретные артефакты",en:"Secret Artifacts",tr:"Gizli Eserler",es:"Artefactos Secretos",de:"Geheime Artefakte"}}],ft={common:{color:"#717B8A",glow:"rgba(113, 123, 138, 0.35)",multiplier:1,name:{ru:"Обычный",en:"Common",tr:"Sıradan",es:"Común",de:"Gewöhnlich"}},rare:{color:"#1D8CF8",glow:"rgba(29, 140, 248, 0.50)",multiplier:1.75,name:{ru:"Редкий",en:"Rare",tr:"Nadir",es:"Raro",de:"Selten"}},epic:{color:"#9344F5",glow:"rgba(147, 68, 245, 0.58)",multiplier:3.1,name:{ru:"Эпический",en:"Epic",tr:"Epik",es:"Épico",de:"Episch"}},legendary:{color:"#FFAE14",glow:"rgba(255, 174, 20, 0.68)",darkText:!0,multiplier:6.2,name:{ru:"Легендарный",en:"Legendary",tr:"Efsanevi",es:"Legendario",de:"Legendär"}},mythic:{color:"#F42A58",glow:"rgba(244, 42, 88, 0.72)",multiplier:12.5,name:{ru:"Мифический",en:"Mythic",tr:"Mitik",es:"Mítico",de:"Mythisch"}}},he=["common","rare","epic","legendary","mythic"];function $i(e){const t=he.indexOf(e);return he[Math.min(he.length-1,t+1)]}const Se=[{id:"g_powerbank",collection:"gadgets",rarity:"common",baseValue:48,weightKg:.4,rattle:"metal",accent:"#38BDF8",accent2:"#0284C7",name:{ru:"Солнечный аккумулятор",en:"Solar Powerbank",tr:"Güneş Enerjili Batarya",es:"Batería Solar",de:"Solar-Akku"}},{id:"g_earbuds",collection:"gadgets",rarity:"common",baseValue:55,weightKg:.2,rattle:"rustle",accent:"#60A5FA",accent2:"#1E40AF",name:{ru:"Капсульные наушники",en:"Capsule Earbuds",tr:"Kapsül Kulaklık",es:"Auriculares Cápsula",de:"Kapsel-Kopfhörer"}},{id:"g_lamp",collection:"gadgets",rarity:"common",baseValue:62,weightKg:.7,rattle:"glass",accent:"#FACC15",accent2:"#0EA5E9",name:{ru:"Неоновая умная лампа",en:"Neon Smart Lamp",tr:"Neon Akıllı Lamba",es:"Lámpara Neón Inteligente",de:"Intelligente Neonlampe"}},{id:"g_actioncam",collection:"gadgets",rarity:"rare",baseValue:115,weightKg:.5,rattle:"glass",accent:"#22D3EE",accent2:"#0F172A",name:{ru:"Спортивная камера 4К",en:"4K Action Camera",tr:"4K Aksiyon Kamerası",es:"Cámara de Acción 4K",de:"4K-Sportkamera"}},{id:"g_minidrone",collection:"gadgets",rarity:"rare",baseValue:140,weightKg:.9,rattle:"metal",accent:"#38BDF8",accent2:"#334155",name:{ru:"Складной мини-дрон",en:"Foldable Mini Drone",tr:"Katlanır Mini Dron",es:"Mini Dron Plegable",de:"Faltbare Mini-Drohne"}},{id:"g_smartring",collection:"gadgets",rarity:"rare",baseValue:155,weightKg:.1,rattle:"mystery",accent:"#67E8F9",accent2:"#1E293B",name:{ru:"Умное титановое кольцо",en:"Titanium Smart Ring",tr:"Titanyum Akıllı Yüzük",es:"Anillo Inteligente de Titanio",de:"Intelligenter Titanring"}},{id:"g_holoprojector",collection:"gadgets",rarity:"epic",baseValue:295,weightKg:1.3,rattle:"mystery",accent:"#818CF8",accent2:"#06B6D4",name:{ru:"Карманный голопроектор",en:"Pocket Holoprojector",tr:"Cep Holoprojektörü",es:"Holoproyector de Bolsillo",de:"Taschen-Holoprojektor"}},{id:"g_cyberdeck",collection:"gadgets",rarity:"epic",baseValue:340,weightKg:1.8,rattle:"metal",accent:"#34D399",accent2:"#1E293B",name:{ru:"Механическая киберконсоль",en:"Mechanical Cyberdeck",tr:"Mekanik Siberkonsol",es:"Ciberconsola Mecánica",de:"Mechanische Cyberkonsole"}},{id:"g_vrvisor",collection:"gadgets",rarity:"legendary",baseValue:640,weightKg:1.1,rattle:"glass",accent:"#F59E0B",accent2:"#0EA5E9",name:{ru:"Нейровизор «Горизонт»",en:"Horizon Neuro-Visor",tr:"Ufuk Nöro-Vizörü",es:"Neurovisor Horizonte",de:"Neurovisier „Horizont“"}},{id:"g_quantumwatch",collection:"gadgets",rarity:"legendary",baseValue:740,weightKg:.4,rattle:"ticking",accent:"#38BDF8",accent2:"#F59E0B",name:{ru:"Квантовый хронограф",en:"Quantum Chronograph",tr:"Kuantum Kronograf",es:"Cronógrafo Cuántico",de:"Quanten-Chronograph"}},{id:"g_ai_core",collection:"gadgets",rarity:"mythic",baseValue:1550,weightKg:2.2,rattle:"mystery",accent:"#22D3EE",accent2:"#F43F5E",name:{ru:"Прототип ИИ-ядра «Аврора»",en:"Aurora AI Core Prototype",tr:"Aurora YZ Çekirdeği",es:"Núcleo IA Aurora",de:"KI-Kern-Prototyp „Aurora“"}},{id:"r_cassette",collection:"retro",rarity:"common",baseValue:45,weightKg:.2,rattle:"rustle",accent:"#FB7185",accent2:"#1E293B",name:{ru:"Хромовая аудиокассета",en:"Chrome Audio Cassette",tr:"Krom Kaset",es:"Casete de Cromo",de:"Chrom-Kassette"}},{id:"r_tamapets",collection:"retro",rarity:"common",baseValue:58,weightKg:.2,rattle:"ticking",accent:"#F472B6",accent2:"#FEF08A",name:{ru:"Пиксельный питомец 1997",en:"Pixel Pet 1997",tr:"Sanal Bebek 1997",es:"Mascota Píxel 1997",de:"Pixel-Haustier 1997"}},{id:"r_floppy",collection:"retro",rarity:"common",baseValue:52,weightKg:.3,rattle:"rustle",accent:"#6366F1",accent2:"#E2E8F0",name:{ru:"Коробка редких дискет",en:"Box of Rare Floppies",tr:"Nadir Disket Kutusu",es:"Caja de Disquetes Raros",de:"Kiste seltener Disketten"}},{id:"r_walkplayer",collection:"retro",rarity:"rare",baseValue:125,weightKg:.6,rattle:"metal",accent:"#FB923C",accent2:"#334155",name:{ru:"Кассетный проигрыватель «Волна»",en:"Wave Cassette Player",tr:"Dalga Kasetçalar",es:"Reproductor Ola",de:"Kassettenspieler „Welle“"}},{id:"r_polaroid",collection:"retro",rarity:"rare",baseValue:145,weightKg:.8,rattle:"glass",accent:"#F8FAFC",accent2:"#EF4444",name:{ru:"Моментальная фотокамера",en:"Instant Film Camera",tr:"Anlık Film Kamerası",es:"Cámara Instantánea",de:"Sofortbildkamera"}},{id:"r_vinyl",collection:"retro",rarity:"rare",baseValue:160,weightKg:.7,rattle:"rustle",accent:"#1E1B4B",accent2:"#F59E0B",name:{ru:"Золотая виниловая пластинка",en:"Gold Vinyl Record",tr:"Altın Plak",es:"Vinilo Dorado",de:"Goldene Schallplatte"}},{id:"r_handheld",collection:"retro",rarity:"epic",baseValue:310,weightKg:.6,rattle:"metal",accent:"#A855F7",accent2:"#CBD5E1",name:{ru:"Карманная 8-битная приставка",en:"Pocket 8-Bit Console",tr:"8-Bit El Konsolu",es:"Consola Portátil de 8 Bits",de:"8-Bit-Taschenkonsole"}},{id:"r_boombox",collection:"retro",rarity:"epic",baseValue:355,weightKg:3.4,rattle:"metal",accent:"#EF4444",accent2:"#94A3B8",name:{ru:"Хромированный магнитофон 1984",en:"Chrome Boombox 1984",tr:"Krom Radyo Teyp 1984",es:"Radiocasete Cromado 1984",de:"Chrom-Radiorekorder 1984"}},{id:"r_synth",collection:"retro",rarity:"legendary",baseValue:670,weightKg:2.9,rattle:"metal",accent:"#EC4899",accent2:"#38BDF8",name:{ru:"Аналоговый синтезатор 80-х",en:"80s Analog Synth",tr:"80’ler Analog Sentezleyici",es:"Sintetizador Analógico años 80",de:"80er Analog-Synthesizer"}},{id:"r_cartridge",collection:"retro",rarity:"legendary",baseValue:780,weightKg:.4,rattle:"rustle",accent:"#FBBF24",accent2:"#92400E",name:{ru:"Турнирный золотой картридж",en:"Gold Tournament Cartridge",tr:"Altın Turnuva Kartuşu",es:"Cartucho Dorado de Torneo",de:"Goldenes Turnier-Modul"}},{id:"r_arcadecab",collection:"retro",rarity:"mythic",baseValue:1620,weightKg:4.8,rattle:"mystery",accent:"#F43F5E",accent2:"#FACC15",name:{ru:"Игровой мини-автомат 1982",en:"Sealed Mini Arcade 1982",tr:"Mühürlü Mini Oyun Kabini 1982",es:"Mini Recreativa Sellada 1982",de:"Versiegelter Mini-Spielautomat 1982"}},{id:"a_key",collection:"antiques",rarity:"common",baseValue:50,weightKg:.3,rattle:"metal",accent:"#D97706",accent2:"#78350F",name:{ru:"Кованый ключ особняка",en:"Forged Manor Key",tr:"Dövme Konak Anahtarı",es:"Llave de Mansión",de:"Schmiedeschlüssel"}},{id:"a_compass",collection:"antiques",rarity:"common",baseValue:64,weightKg:.4,rattle:"ticking",accent:"#F59E0B",accent2:"#92400E",name:{ru:"Латунный морской компас",en:"Brass Naval Compass",tr:"Pirinç Deniz Pusulası",es:"Brújula Naval de Latón",de:"Messing-Seekompass"}},{id:"a_teapot",collection:"antiques",rarity:"common",baseValue:68,weightKg:1.1,rattle:"glass",accent:"#60A5FA",accent2:"#F8FAFC",name:{ru:"Фарфоровый чайник",en:"Porcelain Teapot",tr:"Porselen Çaydanlık",es:"Tetera de Porcelana",de:"Porzellan-Teekanne"}},{id:"a_pocketwatch",collection:"antiques",rarity:"rare",baseValue:135,weightKg:.3,rattle:"ticking",accent:"#FBBF24",accent2:"#78350F",name:{ru:"Карманные часы 1912 года",en:"1912 Pocket Watch",tr:"1912 Cep Saati",es:"Reloj de Bolsillo 1912",de:"Taschenuhr von 1912"}},{id:"a_spyglass",collection:"antiques",rarity:"rare",baseValue:155,weightKg:.9,rattle:"glass",accent:"#D97706",accent2:"#451A03",name:{ru:"Подзорная труба капитана",en:"Captain’s Brass Spyglass",tr:"Kaptan Dürbünü",es:"Catalejo de Capitán",de:"Kapitäns-Fernrohr"}},{id:"a_gramophone",collection:"antiques",rarity:"rare",baseValue:175,weightKg:2.6,rattle:"metal",accent:"#F59E0B",accent2:"#7C2D12",name:{ru:"Дорожный граммофон",en:"Travel Gramophone",tr:"Seyahat Gramofonu",es:"Gramófono de Viaje",de:"Reise-Grammophon"}},{id:"a_musicbox",collection:"antiques",rarity:"epic",baseValue:320,weightKg:1.4,rattle:"ticking",accent:"#EA580C",accent2:"#FDE047",name:{ru:"Заводная шкатулка Вены",en:"Vienna Wind-Up Music Box",tr:"Viyana Müzik Kutusu",es:"Caja Musical de Viena",de:"Wiener Spieluhr"}},{id:"a_vase",collection:"antiques",rarity:"epic",baseValue:375,weightKg:2.4,rattle:"glass",accent:"#2563EB",accent2:"#FDE68A",name:{ru:"Императорская кобальтовая ваза",en:"Cobalt Imperial Vase",tr:"Kobalt İmparator Vazosu",es:"Jarrón Imperial Cobalto",de:"Kaiserliche Kobaltvase"}},{id:"a_astrolabe",collection:"antiques",rarity:"legendary",baseValue:720,weightKg:1.9,rattle:"metal",accent:"#FACC15",accent2:"#B45309",name:{ru:"Звёздная астролябия XVI в.",en:"16th-Century Astrolabe",tr:"16. Yüzyıl Usturlabı",es:"Astrolabio del Siglo XVI",de:"Astrolabium 16. Jh."}},{id:"a_samurai",collection:"antiques",rarity:"legendary",baseValue:820,weightKg:3.1,rattle:"metal",accent:"#DC2626",accent2:"#FBBF24",name:{ru:"Парадный шлем сёгуна",en:"Ceremonial Shogun Helm",tr:"Tören Şogun Miğferi",es:"Yelmo Ceremonial de Shogun",de:"Zeremonieller Shogun-Helm"}},{id:"a_faberge",collection:"antiques",rarity:"mythic",baseValue:1750,weightKg:1.2,rattle:"mystery",accent:"#F59E0B",accent2:"#EC4899",name:{ru:"Ювелирное яйцо с секретом",en:"Jeweled Surprise Egg",tr:"Mücevherli Sürpriz Yumurta",es:"Huevo Joya con Secreto",de:"Juwelen-Überraschungsei"}},{id:"l_shades",collection:"luxury",rarity:"common",baseValue:54,weightKg:.2,rattle:"glass",accent:"#1E293B",accent2:"#F59E0B",name:{ru:"Авторские очки «Авиатор»",en:"Designer Aviator Shades",tr:"Tasarım Pilot Gözlüğü",es:"Gafas de Diseño Aviador",de:"Designer-Fliegerbrille"}},{id:"l_scarf",collection:"luxury",rarity:"common",baseValue:58,weightKg:.3,rattle:"rustle",accent:"#E879F9",accent2:"#FDE047",name:{ru:"Шёлковый платок Милана",en:"Milan Silk Scarf",tr:"Milano İpek Eşarp",es:"Pañuelo de Seda de Milán",de:"Mailänder Seidenschal"}},{id:"l_perfume",collection:"luxury",rarity:"common",baseValue:66,weightKg:.5,rattle:"glass",accent:"#F472B6",accent2:"#FDE68A",name:{ru:"Хрустальный флакон духов",en:"Crystal Perfume Flacon",tr:"Kristal Parfüm Şişesi",es:"Frasco de Perfume de Cristal",de:"Kristall-Parfümflakon"}},{id:"l_sneakers",collection:"luxury",rarity:"rare",baseValue:140,weightKg:1.1,rattle:"rustle",accent:"#F43F5E",accent2:"#F8FAFC",name:{ru:"Коллекционные кроссовки",en:"Limited Drop Sneakers",tr:"Özel Seri Spor Ayakkabı",es:"Zapatillas Edición Limitada",de:"Limitierte Sportschuhe"}},{id:"l_handbag",collection:"luxury",rarity:"rare",baseValue:165,weightKg:.9,rattle:"rustle",accent:"#B91C1C",accent2:"#FBBF24",name:{ru:"Вечерняя кожаная сумочка",en:"Boutique Leather Clutch",tr:"Butik Deri Çanta",es:"Bolso de Mano de Lujo",de:"Edle Lederhandtasche"}},{id:"l_cufflinks",collection:"luxury",rarity:"rare",baseValue:170,weightKg:.2,rattle:"metal",accent:"#38BDF8",accent2:"#E2E8F0",name:{ru:"Сапфировые запонки",en:"Sapphire Cufflinks",tr:"Safir Kol Düğmeleri",es:"Gemelos de Zafiro",de:"Saphir-Manschettenknöpfe"}},{id:"l_tourbillon",collection:"luxury",rarity:"epic",baseValue:350,weightKg:.4,rattle:"ticking",accent:"#C084FC",accent2:"#FACC15",name:{ru:"Часы с турбийоном Женевы",en:"Geneva Tourbillon Watch",tr:"Cenevre Tourbillon Saat",es:"Reloj Tourbillon de Ginebra",de:"Genfer Tourbillon-Uhr"}},{id:"l_fountainpen",collection:"luxury",rarity:"epic",baseValue:330,weightKg:.3,rattle:"metal",accent:"#1E293B",accent2:"#F59E0B",name:{ru:"Золотое перо дипломата",en:"Diplomat Gold Fountain Pen",tr:"Diplomat Altın Dolma Kalem",es:"Pluma de Oro Diplomática",de:"Goldener Diplomaten-Füller"}},{id:"l_emerald",collection:"luxury",rarity:"legendary",baseValue:760,weightKg:.3,rattle:"glass",accent:"#10B981",accent2:"#FDE047",name:{ru:"Изумрудное колье Монте-Карло",en:"Emerald Gala Necklace",tr:"Zümrüt Gala Kolyesi",es:"Collar Esmeralda de Gala",de:"Smaragd-Galacollier"}},{id:"l_goldbar",collection:"luxury",rarity:"legendary",baseValue:860,weightKg:3.5,rattle:"metal",accent:"#FACC15",accent2:"#B45309",name:{ru:"Банковский слиток 999,9",en:"Fine 999.9 Gold Ingot",tr:"999,9 Saf Altın Külçe",es:"Lingote de Oro 999,9",de:"Feingoldbarren 999,9"}},{id:"l_crown",collection:"luxury",rarity:"mythic",baseValue:1850,weightKg:1.4,rattle:"mystery",accent:"#FACC15",accent2:"#A855F7",name:{ru:"Диадема «Северное сияние»",en:"Aurora Diamond Tiara",tr:"Aurora Elmas Taç",es:"Tiara de Diamantes Aurora",de:"Diamant-Diadem „Aurora“"}},{id:"art_sketch",collection:"art",rarity:"common",baseValue:56,weightKg:.4,rattle:"rustle",accent:"#FDBA74",accent2:"#7C2D12",name:{ru:"Угольный этюд Монмартра",en:"Montmartre Charcoal Sketch",tr:"Montmartre Karakalem Çizim",es:"Boceto de Montmartre",de:"Montmartre-Kohleskizze"}},{id:"art_figurine",collection:"art",rarity:"common",baseValue:64,weightKg:.9,rattle:"glass",accent:"#FDA4AF",accent2:"#881337",name:{ru:"Керамический кот удачи",en:"Glazed Ceramic Lucky Cat",tr:"Seramik Şans Kedisi",es:"Gato Cerámico de la Suerte",de:"Keramik-Glückskatze"}},{id:"art_poster",collection:"art",rarity:"common",baseValue:60,weightKg:.3,rattle:"rustle",accent:"#38BDF8",accent2:"#F43F5E",name:{ru:"Старинная афиша фестиваля",en:"Vintage Festival Poster",tr:"Nostaljik Festival Afişi",es:"Cartel Clásico de Festival",de:"Retro-Festivalplakat"}},{id:"art_mask",collection:"art",rarity:"rare",baseValue:150,weightKg:.8,rattle:"glass",accent:"#F59E0B",accent2:"#7E22CE",name:{ru:"Венецианская маска карнавала",en:"Venetian Carnival Mask",tr:"Venedik Karnaval Maskesi",es:"Máscara Veneciana",de:"Venezianische Maske"}},{id:"art_bronze",collection:"art",rarity:"rare",baseValue:175,weightKg:2.3,rattle:"metal",accent:"#B45309",accent2:"#FDE68A",name:{ru:"Бронзовая статуэтка балерины",en:"Bronze Dancer Figurine",tr:"Bronz Dansçı Heykelciği",es:"Figura de Bronce Bailarina",de:"Bronze-Tänzerin"}},{id:"art_murano",collection:"art",rarity:"rare",baseValue:185,weightKg:1.6,rattle:"glass",accent:"#06B6D4",accent2:"#F43F5E",name:{ru:"Скульптура муранского стекла",en:"Murano Glass Sculpture",tr:"Murano Cam Heykel",es:"Escultura de Cristal de Murano",de:"Murano-Glasskulptur"}},{id:"art_ukiyoe",collection:"art",rarity:"epic",baseValue:365,weightKg:.7,rattle:"rustle",accent:"#1D4ED8",accent2:"#FDE047",name:{ru:"Гравюра «Большая волна»",en:"Woodblock Wave Print",tr:"Ahşap Baskı Dalga Tablosu",es:"Grabado «Gran Ola»",de:"Holzschnitt „Große Welle“"}},{id:"art_mosaic",collection:"art",rarity:"epic",baseValue:390,weightKg:2.7,rattle:"glass",accent:"#EC4899",accent2:"#10B981",name:{ru:"Витражное панно ар-нуво",en:"Art Nouveau Stained Panel",tr:"Art Nouveau Vitray Panel",es:"Vitral Art Nouveau",de:"Jugendstil-Glasbild"}},{id:"art_canvas",collection:"art",rarity:"legendary",baseValue:820,weightKg:1.9,rattle:"rustle",accent:"#F59E0B",accent2:"#2563EB",name:{ru:"Потерянный холст «Звёздный порт»",en:"Lost Oil Canvas “Starry Port”",tr:"Kayıp Tablo “Yıldızlı Liman”",es:"Óleo Perdido «Puerto Estelar»",de:"Ölgemälde „Sternenhafen“"}},{id:"art_jade",collection:"art",rarity:"legendary",baseValue:890,weightKg:2.8,rattle:"glass",accent:"#10B981",accent2:"#6EE7B7",name:{ru:"Нефритовый дракон династии",en:"Imperial Jade Dragon",tr:"İmparatorluk Yeşim Ejderhası",es:"Dragón de Jade Imperial",de:"Kaiserlicher Jadedrache"}},{id:"art_masterpiece",collection:"art",rarity:"mythic",baseValue:1950,weightKg:2.1,rattle:"mystery",accent:"#F43F5E",accent2:"#FACC15",name:{ru:"Загадочный портрет «Улыбка Луны»",en:"Enigma Portrait “Lunar Smile”",tr:"Gizemli Portre “Ay Gülüşü”",es:"Retrato Misterioso «Sonrisa Lunar»",de:"Rätselporträt „Mondlächeln“"}},{id:"s_cipher",collection:"secret",rarity:"common",baseValue:65,weightKg:.4,rattle:"mystery",accent:"#10B981",accent2:"#064E3B",name:{ru:"Шифровальный диск агента",en:"Agent Cipher Wheel",tr:"Ajan Şifre Çarkı",es:"Disco Cifrado de Agente",de:"Agenten-Chiffrierscheibe"}},{id:"s_amber",collection:"secret",rarity:"common",baseValue:74,weightKg:.5,rattle:"mystery",accent:"#F59E0B",accent2:"#78350F",name:{ru:"Янтарь с древним жуком",en:"Ancient Fossil Amber",tr:"Fosilli Antik Kehribar",es:"Ámbar Fósil Antiguo",de:"Bernstein mit Urzeitkäfer"}},{id:"s_passport",collection:"secret",rarity:"common",baseValue:70,weightKg:.2,rattle:"rustle",accent:"#0F766E",accent2:"#FDE047",name:{ru:"Паспорт несуществующей страны",en:"Passport of a Phantom State",tr:"Hayalet Ülke Pasaportu",es:"Pasaporte de País Fantasma",de:"Pass eines Phantomstaats"}},{id:"s_meteorite",collection:"secret",rarity:"rare",baseValue:185,weightKg:3.2,rattle:"metal",accent:"#6366F1",accent2:"#38BDF8",name:{ru:"Осколок железного метеорита",en:"Iron Meteorite Fragment",tr:"Demir Meteor Parçası",es:"Fragmento de Meteorito",de:"Eisenmeteorit-Splitter"}},{id:"s_spycamera",collection:"secret",rarity:"rare",baseValue:195,weightKg:.3,rattle:"mystery",accent:"#10B981",accent2:"#1E293B",name:{ru:"Микрокамера-зажигалка",en:"Lighter Micro-Camera",tr:"Çakmak Mikro Kamera",es:"Microcámara Encendedor",de:"Feuerzeug-Mikrokamera"}},{id:"s_blueprint",collection:"secret",rarity:"rare",baseValue:210,weightKg:.5,rattle:"rustle",accent:"#2563EB",accent2:"#E0F2FE",name:{ru:"Чертежи летающего корабля",en:"Airship Blueprint Tube",tr:"Uçan Gemi Planları",es:"Planos de Nave Voladora",de:"Luftschiff-Baupläne"}},{id:"s_cryptex",collection:"secret",rarity:"epic",baseValue:410,weightKg:1.5,rattle:"mystery",accent:"#F59E0B",accent2:"#10B981",name:{ru:"Золотой криптекс тамплиеров",en:"Gilded Templar Cryptex",tr:"Altın Tapınak Kripteksi",es:"Críptex Dorado Templario",de:"Vergoldeter Templer-Kryptex"}},{id:"s_moonrock",collection:"secret",rarity:"epic",baseValue:450,weightKg:1.8,rattle:"mystery",accent:"#CBD5E1",accent2:"#38BDF8",name:{ru:"Капсула лунного грунта",en:"Sealed Lunar Soil Capsule",tr:"Ay Toprağı Kapsülü",es:"Cápsula de Suelo Lunar",de:"Mondgestein-Kapsel"}},{id:"s_chronokey",collection:"secret",rarity:"legendary",baseValue:920,weightKg:.8,rattle:"mystery",accent:"#10B981",accent2:"#FACC15",name:{ru:"Ключ от Хранилища времени",en:"Key to the Time Vault",tr:"Zaman Kasası Anahtarı",es:"Llave de la Bóveda Temporal",de:"Schlüssel zum Zeittresor"}},{id:"s_starcrystal",collection:"secret",rarity:"legendary",baseValue:990,weightKg:1.6,rattle:"mystery",accent:"#06B6D4",accent2:"#A855F7",name:{ru:"Поющий кристалл Атлантиды",en:"Singing Crystal of Atlantis",tr:"Tınlayan Atlantis Kristali",es:"Cristal Cantor de Atlántida",de:"Singender Atlantis-Kristall"}},{id:"s_blackbox",collection:"secret",rarity:"mythic",baseValue:2250,weightKg:2.5,rattle:"mystery",accent:"#10B981",accent2:"#F43F5E",name:{ru:"Куб резонанса «Омега-9»",en:"Omega-9 Resonance Cube",tr:"Omega-9 Rezonans Küpü",es:"Cubo de Resonancia Omega-9",de:"Resonanzwürfel „Omega-9“"}}],Ae=Object.fromEntries(Se.map(e=>[e.id,e]));function Mo(e){return Se.filter(t=>t.collection===e)}const Ye=[{id:"garage",order:0,unlockCost:0,valueMultiplier:1,costMultiplier:1,parcelWeights:{cardboard:38,fragile:32,suitcase:20,customs:10,safe:0},rarityBonus:0,themeBg:"linear-gradient(170deg, #FFF5DF 0%, #FFDCA0 58%, #EEB562 100%)",themeAccent:"#FF8C1A",name:{ru:"Гараж",en:"Garage",tr:"Garaj",es:"Garaje",de:"Garage"},shortName:{ru:"Гараж",en:"Garage",tr:"Garaj",es:"Garaje",de:"Garage"},subtitle:{ru:"Твоя первая точка приёма",en:"Your first parcel table",tr:"İlk paket masan",es:"Tu primera mesa de envíos",de:"Dein erster Packtisch"}},{id:"pickup",order:1,unlockCost:650,valueMultiplier:1.45,costMultiplier:1.65,parcelWeights:{cardboard:18,fragile:30,suitcase:28,customs:17,safe:7},rarityBonus:.1,themeBg:"linear-gradient(170deg, #E8F6FF 0%, #C0E4FA 58%, #8DCBF0 100%)",themeAccent:"#0284C7",name:{ru:"Районный ПВЗ",en:"District Pickup",tr:"Mahalle Şubesi",es:"Punto de Barrio",de:"Paketfiliale"},shortName:{ru:"ПВЗ",en:"Pickup",tr:"Şube",es:"Barrio",de:"Filiale"},subtitle:{ru:"Поток невостребованных посылок",en:"Steady unclaimed deliveries",tr:"Sahipsiz kargo akışı",es:"Flujo de paquetes sin reclamar",de:"Strom herrenloser Pakete"}},{id:"customs",order:2,unlockCost:6500,valueMultiplier:2.15,costMultiplier:2.8,parcelWeights:{cardboard:12,fragile:22,suitcase:28,customs:26,safe:12},rarityBonus:.18,themeBg:"linear-gradient(170deg, #E5EBF5 0%, #C2D0E6 58%, #98AFD1 100%)",themeAccent:"#5A97E8",name:{ru:"Таможенный склад",en:"Customs Depot",tr:"Gümrük Deposu",es:"Aduana Central",de:"Zolllager"},shortName:{ru:"Таможня",en:"Customs",tr:"Gümrük",es:"Aduana",de:"Zoll"},subtitle:{ru:"Конфискат со всех континентов",en:"Seized cargo from worldwide ports",tr:"Dünya limanlarından el konulan kargolar",es:"Carga confiscada internacional",de:"Zollgut aus aller Welt"}},{id:"auction_house",order:3,unlockCost:28e3,valueMultiplier:3.25,costMultiplier:4.6,parcelWeights:{cardboard:4,fragile:12,suitcase:25,customs:33,safe:26},rarityBonus:.3,themeBg:"linear-gradient(170deg, #FCEAF0 0%, #F1C4D5 58%, #DC9AB6 100%)",themeAccent:"#C81E68",name:{ru:"Аукционный дом",en:"Auction House",tr:"Müzayede Evi",es:"Casa de Subastas",de:"Auktionshaus"},shortName:{ru:"Аукцион",en:"Auction",tr:"Müzayede",es:"Subasta",de:"Auktion"},subtitle:{ru:"Элитные лоты и богатые клиенты",en:"Elite crates & wealthy buyers",tr:"Seçkin sandıklar ve zengin alıcılar",es:"Lotes de lujo y clientes VIP",de:"Edle Lose & reiche Käufer"}},{id:"secret_vault",order:4,unlockCost:12e4,valueMultiplier:5,costMultiplier:7.8,parcelWeights:{cardboard:0,fragile:8,suitcase:18,customs:34,safe:40},rarityBonus:.45,themeBg:"linear-gradient(170deg, #E2F5EC 0%, #B0E2CC 58%, #77C5A5 100%)",themeAccent:"#059669",name:{ru:"Секретное хранилище",en:"Secret Vault",tr:"Gizli Kasa",es:"Bóveda Secreta",de:"Geheimtresor"},shortName:{ru:"Хранилище",en:"Vault",tr:"Kasa",es:"Bóveda",de:"Tresor"},subtitle:{ru:"Мифические сейфы и артефакты",en:"Mythic safes & lost relics",tr:"Mitik kasalar ve kadim eserler",es:"Cajas míticas y reliquias",de:"Mythische Tresore & Relikte"}}];function ce(e){return Ye.find(t=>t.id===e)||Ye[0]}function wi(e){const t=ce(e);return t.order<=0?null:Ye.find(i=>i.order===t.order-1)||null}const at=[{id:"first_unbox",icon:"parcel",titleKey:"missionFirstUnbox",rewardCoins:100,getProgress:e=>({current:Math.min(1,e.parcelsOpened),target:1,done:e.parcelsOpened>=1})},{id:"first_xray",icon:"xray",titleKey:"missionFirstXray",rewardCoins:120,getProgress:e=>{const t=e.missionStats?.xrays||0;return{current:Math.min(1,t),target:1,done:t>=1}}},{id:"unlock_pickup",icon:"map",titleKey:"missionUnlockPickup",rewardCoins:250,rewardGolden:!0,goTab:"locations",isMoneyProgress:!0,getProgress:e=>{const t=e.unlockedLocations.includes("pickup");return{current:t?650:Math.min(650,e.money),target:650,done:t}}},{id:"first_upgrade",icon:"upgrade",titleKey:"missionFirstUpgrade",rewardCoins:200,goTab:"upgrades",getProgress:e=>{const t=Object.values(e.upgrades).reduce((i,r)=>i+r,0);return{current:Math.min(1,t),target:1,done:t>=1}}},{id:"first_auction",icon:"gavel",titleKey:"missionFirstAuction",rewardCoins:150,getProgress:e=>{const t=e.missionStats?.auctions||0;return{current:Math.min(1,t),target:1,done:t>=1}}},{id:"first_museum",icon:"museum",titleKey:"missionFirstMuseum",rewardCoins:250,getProgress:e=>({current:Math.min(1,e.collectionIds.length),target:1,done:e.collectionIds.length>=1})},{id:"crack_heavy",icon:"sparkle",titleKey:"missionCrackHeavy",rewardCoins:500,getProgress:e=>{const t=e.missionStats?.heavyBoxes||0;return{current:Math.min(1,t),target:1,done:t>=1}}},{id:"museum_five",icon:"trophy",titleKey:"missionMuseumFive",rewardCoins:600,rewardGolden:!0,goTab:"museum",getProgress:e=>({current:Math.min(5,e.collectionIds.length),target:5,done:e.collectionIds.length>=5})}];function Ke(e){const t=e.missionStep||0;return t<0||t>=at.length?null:at[t]}const Ce={cardboard:{id:"cardboard",basePrice:70,minItems:1,maxItems:2,rarityBoost:0,dudChance:.22,colorMain:"#F4AE6B",colorDark:"#D9803B",tapeColor:"#FFE66D",badgeColor:"#F5A63B",name:{ru:"Картонная коробка",en:"Cardboard Box",tr:"Karton Kutu",es:"Caja de Cartón",de:"Kartonpaket"}},fragile:{id:"fragile",basePrice:135,minItems:2,maxItems:2,rarityBoost:.16,dudChance:.17,colorMain:"#F59E6C",colorDark:"#CC6237",tapeColor:"#FF4D6D",badgeColor:"#D65860",name:{ru:"Хрупкий экспресс",en:"Fragile Express",tr:"Kırılabilir Ekspres",es:"Expreso Frágil",de:"Zerbrechlich-Express"}},suitcase:{id:"suitcase",basePrice:265,minItems:2,maxItems:3,rarityBoost:.34,dudChance:.14,guaranteedRarity:"rare",colorMain:"#C85A32",colorDark:"#8F3618",tapeColor:"#FACC15",badgeColor:"#D4602A",name:{ru:"Старинный чемодан",en:"Vintage Suitcase",tr:"Nostaljik Bavul",es:"Maleta Clásica",de:"Retro-Koffer"}},customs:{id:"customs",basePrice:490,minItems:3,maxItems:3,rarityBoost:.56,dudChance:.11,guaranteedRarity:"rare",colorMain:"#60A5FA",colorDark:"#2563EB",tapeColor:"#FACC15",badgeColor:"#24A0F2",name:{ru:"Таможенный ящик",en:"Customs Crate",tr:"Gümrük Sandığı",es:"Cajón de Aduana",de:"Zollkiste"}},safe:{id:"safe",basePrice:760,minItems:3,maxItems:3,rarityBoost:1.08,dudChance:.07,guaranteedRarity:"epic",colorMain:"#64748B",colorDark:"#334155",tapeColor:"#38BDF8",badgeColor:"#6287AA",name:{ru:"Бронированный сейф",en:"Armored Safe",tr:"Zırhlı Kasa",es:"Caja Fuerte",de:"Panzertresor"}},golden:{id:"golden",basePrice:0,minItems:2,maxItems:3,rarityBoost:.9,dudChance:0,guaranteedRarity:"legendary",colorMain:"#FDE047",colorDark:"#F59E0B",tapeColor:"#FFFBEB",badgeColor:"#FFE44D",name:{ru:"Золотой ящик",en:"Golden Box",tr:"Altın Kutu",es:"Caja Dorada",de:"Gold-Paket"}}},gt=[{originCode:"TYO-88",hintCollection:"retro",text:{ru:"Хрупкое • Токио",en:"Fragile • Tokyo",tr:"Kırılabilir • Tokyo",es:"Frágil • Tokio",de:"Zerbrechlich • Tokio"}},{originCode:"CUS-98",hintCollection:"retro",text:{ru:"Таможня 1998",en:"Customs 1998",tr:"Gümrük 1998",es:"Aduana 1998",de:"Zoll 1998"}},{originCode:"MIL-04",hintCollection:"luxury",text:{ru:"Люкс • Милан",en:"Boutique • Milan",tr:"Butik • Milano",es:"Lujo • Milán",de:"Luxus • Mailand"}},{originCode:"LON-74",hintCollection:"antiques",text:{ru:"Архив • Лондон",en:"Archive • London",tr:"Arşiv • Londra",es:"Archivo • Londres",de:"Archiv • London"}},{originCode:"GVA-21",hintCollection:"luxury",text:{ru:"Срочно • Женева",en:"Priority • Geneva",tr:"Acil • Cenevre",es:"Urgente • Ginebra",de:"Eilig • Genf"}},{originCode:"PAR-69",hintCollection:"art",text:{ru:"Галерея • Париж",en:"Gallery • Paris",tr:"Galeri • Paris",es:"Galería • París",de:"Galerie • Paris"}},{originCode:"SEL-19",hintCollection:"gadgets",text:{ru:"Электроника • Сеул",en:"Tech • Seoul",tr:"Teknoloji • Seul",es:"Tecnología • Seúl",de:"Technik • Seoul"}},{originCode:"X-007",hintCollection:"secret",text:{ru:"СЕКРЕТНО • Сектор 9",en:"CLASSIFIED • Sector 9",tr:"GİZLİ • Sektör 9",es:"SECRETO • Sector 9",de:"GEHEIM • Sektor 9"}}],mt=["dented","dusty","wax_sealed","no_address","inspected"],vt=[{id:"luck",maxLevel:15,baseCost:95,costGrowth:1.56,icon:"clover",name:{ru:"Удача поставок",en:"Supply Luck",tr:"Teslimat Şansı",es:"Suerte de Envíos",de:"Lieferglück"},desc:{ru:"Выше шанс эпических, легендарных и мифических находок",en:"Higher chance of Epic, Legendary & Mythic drops",tr:"Epik, Efsanevi ve Mitik eşya şansını artırır",es:"Mayor probabilidad de hallazgos épicos, legendarios y míticos",de:"Höhere Chance auf epische, legendäre & mythische Funde"},milestones:[{level:5,label:{ru:"Заначка в коробке",en:"Hidden cash stash",tr:"Gizli nakit zula",es:"Dinero oculto",de:"Geheimes Bargeld"}},{level:10,label:{ru:"Шанс апгрейда редкости",en:"Lucky rarity bump",tr:"Şanslı nadirlik artışı",es:"Salto de rareza",de:"Seltenheits-Sprung"}}]},{id:"xray",maxLevel:10,baseCost:100,costGrowth:1.56,icon:"xray",name:{ru:"Сканер рентгена",en:"X-Ray Scanner",tr:"Röntgen Tarayıcı",es:"Escáner de Rayos X",de:"Röntgen-Scanner"},desc:{ru:"+1 заряд, быстрее зарядка и умные метки на экране рентгена",en:"+1 charge, faster recharge & smart X-Ray scanner readouts",tr:"+1 şarj, hızlı dolum ve akıllı röntgen etiketleri",es:"+1 carga, recarga rápida y lecturas inteligentes de rayos X",de:"+1 Ladung, schnelles Laden & smarte Scanner-Infos"},milestones:[{level:3,label:{ru:"Метка «НОВЫЙ» в музей",en:"NEW museum tag",tr:"Müze YENİ etiketi",es:"Etiqueta NUEVO museo",de:"NEU-Museumsmarke"}},{level:6,label:{ru:"Видно чистку",en:"Shows dirty items",tr:"Kirli eşya görünür",es:"Muestra limpieza",de:"Zeigt Politur"}},{level:10,label:{ru:"Оценка окупа",en:"Profit verdict",tr:"Kâr tahmini",es:"Cálculo de ganancia",de:"Gewinn-Check"}}]},{id:"charisma",maxLevel:15,baseCost:100,costGrowth:1.56,icon:"mask",name:{ru:"Харизма торговца",en:"Merchant Charisma",tr:"Tüccar Karizması",es:"Carisma Comercial",de:"Händler-Charisma"},desc:{ru:"Выше шанс «Легенды» (+35%) и щедрее стартовые цены",en:"Higher “Legend” (+35%) chance & better offers",tr:"“Efsane” (+%35) şansı ve daha yüksek teklifler",es:"Más éxito en «Leyenda» (+35%) y mejores ofertas",de:"Höhere „Legende“-Chance (+35%) & bessere Gebote"},milestones:[{level:5,label:{ru:"1-й промах без штрафа",en:"1st fail keeps patience",tr:"İlk hata sabır almaz",es:"1.er fallo sin penalización",de:"1. Fehlversuch frei"}},{level:10,label:{ru:"+1 терпение и чаевые",en:"+1 patience & tips",tr:"+1 sabır ve bahşiş",es:"+1 paciencia y propina",de:"+1 Geduld & Trinkgeld"}}]},{id:"speed",maxLevel:10,baseCost:85,costGrowth:1.52,icon:"bolt",name:{ru:"Скорость конвейера",en:"Conveyor Speed",tr:"Bant Hızı",es:"Velocidad de Cinta",de:"Bandtempo"},desc:{ru:"Посылки едут быстрее + скидка на покупку коробок",en:"Faster parcel arrival & box purchase discount",tr:"Daha hızlı kargo gelişi ve kutu indirimi",es:"Envíos más rápidos y descuento en cajas",de:"Schnellere Pakete & Rabatt beim Einkauf"},milestones:[{level:5,label:{ru:"Умная подсветка весов",en:"Smart weight LCD",tr:"Akıllı terazi rengi",es:"Báscula inteligente",de:"Smarte Waagen-LED"}},{level:10,label:{ru:"4 пропуска — Элитный ящик",en:"4 skips — Elite box",tr:"4 geçiş — Seçkin kutu",es:"4 saltos — Caja élite",de:"4× Weiter — Top-Paket"}}]},{id:"restore",maxLevel:10,baseCost:110,costGrowth:1.72,icon:"sponge",name:{ru:"Мастерская чистки",en:"Restoration Workshop",tr:"Restorasyon Atölyesi",es:"Taller de Limpieza",de:"Restaurier-Werkstatt"},desc:{ru:"Мощнее инструмент, до +125% к цене, чаще клеймо и авточистка",en:"Better tools, up to +125% value, more stamps & auto-clean",tr:"Güçlü araçlar, +%125’e kadar değer, daha sık damga ve oto temizlik",es:"Mejor herramienta, hasta +125% de valor, más sellos y autolimpieza",de:"Besseres Werkzeug, bis +125% Wert, mehr Stempel & Auto-Putz"},milestones:[{level:3,label:{ru:"Микрофибра",en:"Microfiber",tr:"Mikrofiber",es:"Microfibra",de:"Mikrofaser"}},{level:5,label:{ru:"Авточистка (до Ур.10 все)",en:"Auto-clean (All Lv.10)",tr:"Oto temizlik (Sv.10 tümü)",es:"Autolimpieza (Nv.10 todo)",de:"Auto-Putz (St.10 alle)"}},{level:7,label:{ru:"Полировщик",en:"Polisher",tr:"Parlatıcı",es:"Pulidora",de:"Polierer"}}]},{id:"procurement",maxLevel:10,baseCost:120,costGrowth:1.62,icon:"shield",name:{ru:"Отдел закупок",en:"Quality Control",tr:"Kalite Kontrol",es:"Control de Calidad",de:"Einkaufskontrolle"},desc:{ru:"Меньше посылок-пустышек и шанс «двойного дна» (+1 предмет)",en:"Fewer dud parcels & chance of an extra bonus item inside",tr:"Daha az boş kargo ve kutuda +1 ekstra eşya şansı",es:"Menos cajas vacías y opción de +1 objeto extra",de:"Weniger Nieten & Chance auf +1 Bonus-Fund im Paket"},milestones:[{level:5,label:{ru:"Скупка оптом 80%",en:"80% wholesale floor",tr:"%80 toptan satış",es:"Reventa al 80%",de:"80% Restankauf"}},{level:10,label:{ru:"0% пустышек",en:"Zero dud boxes",tr:"%0 boş kargo",es:"0% cajas malas",de:"Keine Nieten mehr"}}]},{id:"auction",maxLevel:10,baseCost:130,costGrowth:1.64,icon:"gavel",name:{ru:"Аукционный брокер",en:"Auction Broker",tr:"Müzayede Simsarı",es:"Agente de Subastas",de:"Auktionsmakler"},desc:{ru:"Выше стартовая ставка и азартнее торги на аукционе",en:"Higher opening bids & fiercer bidding wars in Auctions",tr:"Müzayedede daha yüksek açılış ve hızlı teklifler",es:"Pujas iniciales más altas y Subastas más intensas",de:"Höhere Startgebote & hitzigere Auktionen"},milestones:[{level:4,label:{ru:"4-й участник торгов",en:"4th bidder",tr:"4. katılımcı",es:"4.º postor",de:"4. Bieter"}},{level:7,label:{ru:"Редкие бесплатно",en:"Free for Rare+",tr:"Nadir+ ücretsiz",es:"Gratis desde Raro+",de:"Gratis ab Selten+"}}]},{id:"collector",maxLevel:10,baseCost:125,costGrowth:1.62,icon:"compass",name:{ru:"Каталог коллекционера",en:"Collector’s Catalog",tr:"Koleksiyon Kataloğu",es:"Catálogo de Museo",de:"Sammlerkatalog"},desc:{ru:"Чаще выпадают новые экспонаты для музея и быстрее Золотой ящик",en:"Higher chance of missing Museum items & faster Golden Box",tr:"Eksik müze eşyası şansını artırır ve Altın Kutu süresini kısaltır",es:"Más piezas nuevas para el museo y Caja Dorada más frecuente",de:"Öfter fehlende Museumsstücke & schnelleres Gold-Paket"},milestones:[{level:5,label:{ru:"Чаще профильные гости",en:"More fan buyers",tr:"Daha sık koleksiyoncu",es:"Más fans de categoría",de:"Öfter Lieblingskäufer"}},{level:10,label:{ru:"Золотой ящик ×1,6 чаще",en:"Golden Box 1.6× faster",tr:"Altın Kutu 1,6× hızlı",es:"Caja Dorada 1,6× rápida",de:"Gold-Paket 1,6× öfter"}}]},{id:"managers",maxLevel:15,baseCost:120,costGrowth:1.56,icon:"manager",name:{ru:"Управляющие склада",en:"Warehouse Managers",tr:"Depo Yöneticileri",es:"Gerentes de Almacén",de:"Lagerleiter"},desc:{ru:"Пассивный доход оффлайн + смены прямо во время игры",en:"Passive offline income + live shift payouts while playing",tr:"Çevrimdışı pasif gelir + oyundayken düzenli vardiya kazancı",es:"Ingresos pasivos offline + pagos en vivo mientras juegas",de:"Passives Offline-Einkommen + Live-Schichtbonus im Spiel"},milestones:[{level:1,label:{ru:"Живой доход каждые 45с",en:"Live payout every 45s",tr:"45 sn’de canlı kazanç",es:"Pago en vivo cada 45s",de:"Live-Bonus alle 45s"}},{level:10,label:{ru:"Оффлайн до 24 часов",en:"24h offline cap",tr:"24 saat çevrimdışı",es:"Hasta 24h offline",de:"24h Offline-Limit"}}]}];function qt(e,t){const i=vt.find(r=>r.id===e);return Math.round(i.baseCost*Math.pow(i.costGrowth,t))}const De=[{day:1,coins:120,xrayCharges:1},{day:2,coins:220,xrayCharges:2},{day:3,coins:380,xrayCharges:2},{day:4,coins:620,xrayCharges:3},{day:5,coins:1e3,xrayCharges:3},{day:6,coins:1600,xrayCharges:4},{day:7,coins:2600,xrayCharges:5,freeGolden:!0}],bi=60,Si=3e4,Ci=5e3,Mi=10,jt="1.2.23";function Je(e){return e<=0?"0":e===1?"1":e===2?"2":e<=5?"3_5":e<=10?"6_10":e<=25?"11_25":"26_plus"}function $e(e){return Math.round(e*10)/10}function xe(e,t){const i=e.length;if(i===0)return 0;if(i===1)return e[0];const r=(i-1)*t,a=Math.floor(r),o=Math.min(i-1,Math.ceil(r));if(a===o)return e[a];const u=r-a;return e[a]+(e[o]-e[a])*u}function Ti(e){A.trackEvent("performance_sample",e)}class vi{constructor(){b(this,"started",!1);b(this,"rafId",null);b(this,"windowStartTs",0);b(this,"lastFrameTs",null);b(this,"activeMs",0);b(this,"frameTimes",[]);b(this,"framesOver50",0);b(this,"framesOver100",0);b(this,"framesOver250",0);b(this,"framesOver500",0);b(this,"framesOver1000",0);b(this,"jsErrorCount",0);b(this,"unhandledRejectionCount",0);b(this,"longTaskSupported",!1);b(this,"longTaskCount",0);b(this,"longTaskTotalMs",0);b(this,"longTaskMaxMs",0);b(this,"longTaskObserver",null);b(this,"onFrame",t=>{if(!this.started)return;if(this.windowStartTs===0&&(this.windowStartTs=t),!(!document.hidden&&A.isActiveGameplay))this.lastFrameTs=null;else if(this.lastFrameTs===null)this.lastFrameTs=t;else{const r=t-this.lastFrameTs;this.lastFrameTs=t,Number.isFinite(r)&&r>0&&(this.activeMs+=r,this.frameTimes.push(r),r>50&&(this.framesOver50+=1),r>100&&(this.framesOver100+=1),r>250&&(this.framesOver250+=1),r>500&&(this.framesOver500+=1),r>1e3&&(this.framesOver1000+=1))}t-this.windowStartTs>=Si&&this.flushWindow(t),this.rafId=requestAnimationFrame(this.onFrame)})}start(){if(this.started||typeof window>"u"||typeof performance>"u")return;this.started=!0,this.resetWindow(0);const t=()=>{this.lastFrameTs=null};document.addEventListener("visibilitychange",t),window.addEventListener("pagehide",t),window.addEventListener("blur",t),A.onLifecycle({onPause:t,onResume:t}),window.addEventListener("error",()=>{this.jsErrorCount+=1}),window.addEventListener("unhandledrejection",()=>{this.unhandledRejectionCount+=1}),this.initLongTaskObserver(),this.rafId=requestAnimationFrame(this.onFrame)}initLongTaskObserver(){if(typeof PerformanceObserver>"u")return;const t=PerformanceObserver.supportedEntryTypes;if(!(!Array.isArray(t)||!t.includes("longtask")))try{const i=new PerformanceObserver(r=>{if(!(document.hidden||!A.isActiveGameplay))for(const a of r.getEntries()){const o=a.duration;!Number.isFinite(o)||o<=0||(this.longTaskCount+=1,this.longTaskTotalMs+=o,o>this.longTaskMaxMs&&(this.longTaskMaxMs=o))}});i.observe({type:"longtask",buffered:!1}),this.longTaskObserver=i,this.longTaskSupported=!0}catch{this.longTaskObserver=null,this.longTaskSupported=!1}}resetWindow(t){this.windowStartTs=t,this.activeMs=0,this.frameTimes.length=0,this.framesOver50=0,this.framesOver100=0,this.framesOver250=0,this.framesOver500=0,this.framesOver1000=0,this.jsErrorCount=0,this.unhandledRejectionCount=0,this.longTaskCount=0,this.longTaskTotalMs=0,this.longTaskMaxMs=0}flushWindow(t){const i=Math.max(0,Math.round(t-this.windowStartTs)),r=this.frameTimes.length;if(r>=Mi&&this.activeMs>=Ci){const a=this.frameTimes.slice().sort((h,s)=>h-s),o=xe(a,.5),u=xe(a,.9),l=xe(a,.95),d=xe(a,.99),n=a[a.length-1]??0,c=Math.min(240,$e(r*1e3/Math.max(1,this.activeMs))),f=Math.min(240,$e(1e3/Math.max(1,u))),w={target_fps:bi,window_ms:i,active_ms:Math.round(this.activeMs),frame_count:r,fps_avg:c,fps_p10:f,frame_time_p50_ms:$e(o),frame_time_p95_ms:$e(l),frame_time_p99_ms:$e(d),frame_time_max_ms:$e(n),frames_over_50ms:this.framesOver50,frames_over_100ms:this.framesOver100,frames_over_250ms:this.framesOver250,frames_over_500ms:this.framesOver500,frames_over_1000ms:this.framesOver1000,build_version:jt,js_error_count:this.jsErrorCount,unhandled_rejection_count:this.unhandledRejectionCount};this.longTaskSupported&&(w.long_task_count=this.longTaskCount,w.long_task_total_ms=$e(this.longTaskTotalMs),w.long_task_max_ms=$e(this.longTaskMaxMs));const k=performance.memory?.usedJSHeapSize;typeof k=="number"&&Number.isFinite(k)&&k>0&&(w.memory_used_mb=$e(k/(1024*1024)),w.memory_measurement_supported=!0,w.memory_measurement_type="js_heap_used"),Ti(w)}this.resetWindow(t)}stop(){this.started=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.longTaskObserver?.disconnect(),this.longTaskObserver=null}}class Pi{constructor(){b(this,"readyAt",0);b(this,"sentTutorialSteps",new Set);b(this,"stepStartedAt",new Map);b(this,"lastTrackedPhaseKey","");b(this,"perfMonitor",new vi)}markReady(){this.readyAt===0&&(this.readyAt=typeof performance<"u"?performance.now():Date.now()),this.perfMonitor.start()}trackTutorialStep(t,i){if(this.sentTutorialSteps.has(t))return;this.sentTutorialSteps.add(t);const r=typeof performance<"u"?performance.now():Date.now(),a=this.readyAt>0?Math.min(3600,Math.max(0,Math.round((r-this.readyAt)/1e3))):0;A.trackEvent("tutorial_step",{step_id:t,step_index:i,elapsed_sec:a,build_version:jt})}trackProgressionStart(t,i,r,a){const o=`${a}:${t}`;if(o===this.lastTrackedPhaseKey)return;this.lastTrackedPhaseKey=o;const u=typeof performance<"u"?performance.now():Date.now();this.stepStartedAt.set(t,u),t==="conveyor"&&this.stepStartedAt.set("parcel_cycle",u),A.trackEvent("progression_started",{step_id:t,step_index:i,parcel_tier:r.parcelTier,location_id:r.locationId,parcel_bucket:Je(r.parcelsOpened),tutorial_done:r.tutorialDone})}trackProgressionComplete(t,i,r,a){const o=typeof performance<"u"?performance.now():Date.now(),u=t==="conveyor_buy"?"conveyor":t,l=this.stepStartedAt.get(u),d=l!==void 0?Math.min(3600,Math.max(0,Math.round((o-l)/1e3))):0;this.stepStartedAt.delete(u);const n={step_id:t,step_index:i,parcel_tier:r.parcelTier,location_id:r.locationId,parcel_bucket:Je(r.parcelsOpened),duration_sec:d};a&&(n.outcome=a),A.trackEvent("progression_completed",n)}trackMilestone(t,i,r,a){A.trackEvent("milestone_reached",{milestone_id:t,target_id:i,location_id:r,parcel_bucket:Je(a)})}trackTabOpened(t,i){A.trackEvent("ui_tab_opened",{tab_id:t,parcel_bucket:Je(i)})}}const U=new Pi;function Ai(e){return!1}function We(e){return!1}const Bi=3,Fi=45,Xt=35,Li=1.25,Di=18e4,Ei=6e5,Ri=45e3,Hi=pi.map(e=>({setBonusPct:e.setBonusPct,itemIds:Se.filter(t=>t.collection===e.id).map(t=>t.id)}));function Le(e){return Bi+e.upgrades.xray}function Pt(e){return Math.max(15,Fi-e.upgrades.xray*3)*1e3}function _i(e){return e.upgrades.xray>=3}function Gi(e){return e.upgrades.xray>=6}function Vi(e){return e.upgrades.xray>=10}function Ii(e,t=Date.now()){return(e.boosters?.happyHourUntil||0)>t}function Oi(e,t=Date.now()){const i=(e.boosters?.happyHourUntil||0)-t;return i>0?Math.ceil(i/1e3):0}function Yt(e){const t=new Set(e);let i=t.size*1.5,r=0;for(const a of Hi)a.itemIds.length>0&&a.itemIds.every(o=>t.has(o))&&(r++,i+=a.setBonusPct);return{multiplier:1+i/100,totalPct:Math.round(i*10)/10,completedSets:r}}function Qt(e,t){const i=Ae[e.templateId],r=ce(t.currentLocation),a=Yt(t.collectionIds);let o=1;i&&e.rarity!==i.rarity&&(o=ft[e.rarity].multiplier/ft[i.rarity].multiplier);const u=e.restored?1+e.restoreBonusPct/100:1,l=e.authenticStamp?e.rarityUpgraded?1.12:1.25:1,d=Ii(t)?Li:1,n=A.hasPurchase("vip_pass")?1.25:1;return Math.round(e.baseValue*o*r.valueMultiplier*u*l*a.multiplier*d*n)}function To(e,t,i){const r=Ae[e.templateId],a=Qt(e,i),o=!!(r&&t.favoriteCollections.includes(r.collection)),u=1+i.upgrades.charisma*.018,l=o?1.16:1,d=.96+Math.random()*.08;return{offer:Math.max(10,Math.round(a*t.startOfferMult*l*u*d)),isFavorite:o}}function vo(e){let t=0;return e.upgrades.charisma>=10&&(t+=1),A.hasPurchase("master_pass")&&(t+=1),t}function Po(e){return e.upgrades.charisma>=5}function Ao(e){return e.upgrades.charisma>=10?1.1:1}function Bo(e){return(e.upgrades.procurement||0)>=5?.8:.65}function Fo(e,t,i){const r=i.upgrades.charisma*.02,a=.8-e.greedFactor*.35-t*.28+r;return Math.max(.12,Math.min(.92,a))}function Lo(e,t){const i=t.upgrades.charisma*.028,r=.38-e.greedFactor*.2+i;return Math.max(.22,Math.min(.85,r))}function Jt(e){return Math.max(.7,1-e.upgrades.speed*.025)}function xt(e){const t=ce(e),i=Object.entries(t.parcelWeights).filter(([,r])=>r>0);return i.length===0?"cardboard":i.reduce((r,a)=>Ce[a[0]].basePrice<Ce[r[0]].basePrice?a:r)[0]}function pt(e){const t=ce(e.currentLocation),i=xt(e.currentLocation),r=Jt(e);return Math.max(Xt,Math.round(Ce[i].basePrice*t.costMultiplier*r*.95))}function Wi(e){return e.upgrades.speed>=5}function Ki(e){return e.upgrades.speed>=10}function zi(e,t){const i=e.upgrades.procurement||0;if(i>=10)return 0;const r=t?Ce[t].dudChance:.18;return r<=0?0:Math.max(.015,r*(1-i*.09))}function Zi(e){return Math.min(.35,(e.upgrades.procurement||0)*.035)}function Ni(e){return Math.min(.45,(e.upgrades.collector||0)*.045)}function dt(e){const t=e.upgrades.collector||0,i=A.hasPurchase("vip_pass")?.5:1;return Math.round(24e4/(1+t*.06)*i)}function Ui(e){return(e.missionStats?.auctions||0)===0&&Ke(e)?.id==="first_auction"}function Do(e,t){if(Ui(t))return!0;const r=(t.upgrades.auction||0)>=7||A.hasPurchase("vip_pass")?1:2;return he.indexOf(e)>=r}function Eo(e,t){const i=e.upgrades.auction||0;return{startMult:.9+i*.015+(t?.1:0),bidderCount:i>=4?4:3,minJump:1.055+i*.002,maxJump:1.11+i*.0025,tickIntervalMs:Math.max(600,690-i*9)}}function Ro(e){return 45+(e.upgrades.restore||0)*8}function Ho(e){const t=A.hasPurchase("master_pass")?.2:0,i=t>0?.85:.5;return Math.min(i,.22+e.upgrades.luck*.01+(e.upgrades.restore||0)*.016+t)}function _o(e){return 33+(e.upgrades.restore||0)*2.2}function Go(e){const t=e.upgrades.restore||0;return t>=7?3:t>=3?2:1}function Vo(e,t){if(A.hasPurchase("master_pass"))return!0;const i=t.upgrades.restore||0;return i<5?!1:i>=10?!0:i>=9?e.rarity!=="legendary"&&e.rarity!=="mythic":i>=7?e.rarity==="common"||e.rarity==="rare":e.rarity==="common"}function ei(e){return e.unlockedLocations.reduce((t,i)=>Math.max(t,ce(i).valueMultiplier),ce(e.currentLocation).valueMultiplier)}function qi(e,t){const i=De[(e%De.length+De.length)%De.length],r=ei(t),a=Math.round(i.coins*r/10)*10;return{day:i.day,coins:Math.max(i.coins,a),xrayCharges:i.xrayCharges,freeGolden:!!i.freeGolden}}function ti(e){if(e.upgrades.managers<=0)return 0;const t=ei(e),i=A.hasPurchase("vip_pass")?2:1;return .85*Math.pow(1.36,e.upgrades.managers-1)*t*i}function At(e,t){if(e.upgrades.managers<=0||!Number.isFinite(e.lastSeenAt)||!Number.isFinite(t))return 0;const i=Math.floor((t-e.lastSeenAt)/1e3);if(i<45)return 0;const r=e.upgrades.managers>=10?24:12,a=Math.min(i,r*3600),o=ti(e);return Math.max(15,Math.round(a/60*o))}function ji(e){if(e.upgrades.managers<1)return 0;const t=ti(e);return Math.max(15,Math.round(t*2.25))}const Xi=["student","collector","grandma","blogger","businessman","agent","dj","jeweler","curator","professor"],Yi="lpe_save_v1",Qi=5e3,Bt=4e3,ii=15,Ji=new Set(Ye.map(e=>e.id)),xi=new Set(["unbox","restore","trade"]),er=new Set(he),tr=new Set(mt),ir=new Set(Xi),rr=new Set(["glass","metal","ticking","rustle","mystery"]);function N(e,t,i=0,r=999){return typeof e!="number"||!Number.isFinite(e)?t:Math.max(i,Math.min(r,Math.floor(e)))}function et(e,t,i){if(typeof e!="number"||!Number.isFinite(e)||e<=0)return t;const r=Math.round(e);return i!==void 0?Math.min(i,r):r}function ri(){return{auctionTickets:0,happyHourUntil:0}}function or(e){const t=ri();if(!e||typeof e!="object")return t;const i=e;return{auctionTickets:N(i.auctionTickets,0,0,ii),happyHourUntil:typeof i.happyHourUntil=="number"&&Number.isFinite(i.happyHourUntil)?Math.max(0,Math.round(i.happyHourUntil)):0}}function je(){return{auctions:0,xrays:0,heavyBoxes:0}}function ar(e){const t=je();if(!e||typeof e!="object")return t;const i=e;return{auctions:N(i.auctions,0,0,1e6),xrays:N(i.xrays,0,0,1e6),heavyBoxes:N(i.heavyBoxes,0,0,1e6)}}function sr(e,t){if(!e||typeof e!="object")return null;const i=e;if(typeof i.itemUid!="string"||!t.has(i.itemUid)||typeof i.customerId!="string"||!ir.has(i.customerId))return null;const r=N(i.maxPatience,3,1,12);return{itemUid:i.itemUid,customerId:i.customerId,offer:N(i.offer,10,10,1e9),isFavorite:!!i.isFavorite,patience:N(i.patience,r,0,r),maxPatience:r,raiseAttempts:N(i.raiseAttempts,0,0,50),legendUsed:!!i.legendUsed,legendSucceeded:!!i.legendSucceeded,firstMissShieldReady:!!i.firstMissShieldReady,customerLeft:!!i.customerLeft,callbackUsed:!!i.callbackUsed}}function lr(e){if(!e||typeof e!="object")return null;const t=e;if(typeof t.phase!="string"||!xi.has(t.phase))return null;const i=t.parcel;if(!i||typeof i!="object"||typeof i.tier!="string"||!(i.tier in Ce)||!Array.isArray(i.items)||i.items.length===0)return null;const r=[];for(let n=0;n<i.items.length;n++){const c=i.items[n];if(!c||typeof c!="object"||typeof c.templateId!="string")continue;const f=Ae[c.templateId];if(!f)continue;const w=typeof c.rarity=="string"&&er.has(c.rarity)?c.rarity:f.rarity;r.push({uid:typeof c.uid=="string"&&c.uid?c.uid:`itm_restored_${n}`,templateId:f.id,rarity:w,baseValue:N(c.baseValue,f.baseValue,1,1e7),isDirty:!!c.isDirty,isMystery:!!c.isMystery,guaranteedStamp:!!c.guaranteedStamp,restored:!!c.restored,restoreBonusPct:N(c.restoreBonusPct,0,0,300),authenticStamp:!!c.authenticStamp,rarityUpgraded:!!c.rarityUpgraded,soldPrice:typeof c.soldPrice=="number"&&Number.isFinite(c.soldPrice)?Math.max(0,Math.round(c.soldPrice)):void 0})}if(r.length===0)return null;const a=gt[0],o=i.stickerText&&typeof i.stickerText=="object"&&typeof i.stickerText.ru=="string"&&typeof i.stickerText.en=="string",u={uid:typeof i.uid=="string"&&i.uid?i.uid:"pcl_restored",tier:i.tier,price:N(i.price,0,0,1e8),weightKg:typeof i.weightKg=="number"&&Number.isFinite(i.weightKg)&&i.weightKg>0?Math.min(99,Math.round(i.weightKg*10)/10):1.2,stickerText:o?i.stickerText:a.text,originCode:typeof i.originCode=="string"&&i.originCode?i.originCode:a.originCode,conditionId:typeof i.conditionId=="string"&&tr.has(i.conditionId)?i.conditionId:"dented",rattle:typeof i.rattle=="string"&&rr.has(i.rattle)?i.rattle:"rustle",isGoldenFree:!!i.isGoldenFree||i.tier==="golden",hiddenStashCoins:N(i.hiddenStashCoins,0,0,1e7),unboxed:!!i.unboxed,items:r,xrayRevealed:!!i.xrayRevealed},l=new Set(r.map(n=>n.uid)),d=sr(t.tradeState,l);return{phase:t.phase,parcel:u,tradeState:d}}function Ft(){const e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function $t(){const e=Date.now();return{version:3,money:220,totalEarned:220,parcelsOpened:0,currentLocation:"garage",unlockedLocations:["garage"],upgrades:{luck:0,xray:0,charisma:0,speed:0,managers:0,restore:0,procurement:0,auction:0,collector:0},boosters:ri(),collectionIds:[],xrayCharges:3,lastXrayRegenAt:e,lastSeenAt:e,dailyStreak:0,lastDailyClaimDate:"",tutorialStep:0,muted:!1,goldenEventNextAt:e+15e4,pendingGoldenCrates:0,pendingOfflineCoins:0,shortcutAdded:!1,lastReviewPromptAt:0,missionStep:0,missionStats:je(),activeSession:null}}function Ve(e){const t=$t();if(!e||typeof e!="object")return t;const i=e,r=Date.now(),a=Array.isArray(i.unlockedLocations)?i.unlockedLocations.filter(c=>typeof c=="string"&&Ji.has(c)):[],o=new Set(["garage",...a]),u=[...o],l=typeof i.currentLocation=="string"&&o.has(i.currentLocation)?i.currentLocation:"garage",d=i.upgrades&&typeof i.upgrades=="object"?i.upgrades:{},n=Array.isArray(i.collectionIds)?[...new Set(i.collectionIds.filter(c=>typeof c=="string"&&!!Ae[c]))]:[];return{version:3,money:typeof i.money=="number"&&Number.isFinite(i.money)?Math.max(0,Math.round(i.money)):t.money,totalEarned:typeof i.totalEarned=="number"&&Number.isFinite(i.totalEarned)?Math.max(0,Math.round(i.totalEarned)):t.totalEarned,parcelsOpened:typeof i.parcelsOpened=="number"&&Number.isFinite(i.parcelsOpened)?Math.max(0,Math.floor(i.parcelsOpened)):t.parcelsOpened,currentLocation:l,unlockedLocations:u,upgrades:{luck:N(d.luck,0,0,15),xray:N(d.xray,0,0,10),charisma:N(d.charisma,0,0,15),speed:N(d.speed,0,0,10),managers:N(d.managers,0,0,15),restore:N(d.restore,0,0,10),procurement:N(d.procurement,0,0,10),auction:N(d.auction,0,0,10),collector:N(d.collector,0,0,10)},boosters:or(i.boosters),collectionIds:n,xrayCharges:N(i.xrayCharges,t.xrayCharges,0,99),lastXrayRegenAt:et(i.lastXrayRegenAt,r,r),lastSeenAt:et(i.lastSeenAt,r,r),dailyStreak:N(i.dailyStreak,0,0,De.length-1),lastDailyClaimDate:typeof i.lastDailyClaimDate=="string"?i.lastDailyClaimDate:"",tutorialStep:N(i.tutorialStep,0,0,3),muted:!!i.muted,goldenEventNextAt:et(i.goldenEventNextAt,t.goldenEventNextAt,r+864e5),pendingGoldenCrates:N(i.pendingGoldenCrates,0,0,20),pendingOfflineCoins:N(i.pendingOfflineCoins,0,0,1e9),shortcutAdded:!!i.shortcutAdded,lastReviewPromptAt:et(i.lastReviewPromptAt,0,r),missionStep:N(i.missionStep,0,0,at.length),missionStats:ar(i.missionStats),activeSession:lr(i.activeSession)}}function ht(e,t){const i=c=>Object.values(c.upgrades).reduce((f,w)=>f+w,0),r=c=>[c.totalEarned,c.collectionIds.length,c.unlockedLocations.length,i(c),c.parcelsOpened,c.lastSeenAt],a=r(e),o=r(t);let u=!0;for(let c=0;c<a.length;c++)if(a[c]!==o[c]){u=a[c]>o[c];break}const l=u?e:t,d=u?t:e,n={...l.upgrades};for(const c of Object.keys(n))n[c]=Math.max(l.upgrades[c],d.upgrades[c]);return{...l,totalEarned:Math.max(l.totalEarned,d.totalEarned),parcelsOpened:Math.max(l.parcelsOpened,d.parcelsOpened),tutorialStep:Math.max(l.tutorialStep,d.tutorialStep),unlockedLocations:[...new Set([...l.unlockedLocations,...d.unlockedLocations])],collectionIds:[...new Set([...l.collectionIds,...d.collectionIds])],upgrades:n,shortcutAdded:!!(l.shortcutAdded||d.shortcutAdded),lastReviewPromptAt:Math.max(l.lastReviewPromptAt||0,d.lastReviewPromptAt||0),missionStep:Math.max(l.missionStep||0,d.missionStep||0),missionStats:{auctions:Math.max(l.missionStats?.auctions||0,d.missionStats?.auctions||0),xrays:Math.max(l.missionStats?.xrays||0,d.missionStats?.xrays||0),heavyBoxes:Math.max(l.missionStats?.heavyBoxes||0,d.missionStats?.heavyBoxes||0)}}}class nr{constructor(){b(this,"data",$t());b(this,"goldenEventReady",!1);b(this,"loaded",!1);b(this,"listeners",new Set);b(this,"saveTimer",null);b(this,"cloudFlushTimer",null);b(this,"cloudDirty",!1);b(this,"hasPendingProgress",!1);b(this,"lastCloudSaveAt",0);b(this,"lastSubmittedScore",0);b(this,"lastScoreSubmitAt",0);b(this,"lastOnlinePayoutAt",Date.now());b(this,"lastHappyHourActive",!1)}get pendingOfflineCoins(){return this.data.pendingOfflineCoins}getLocalSaveKey(){return`${Yi}_${A.getStorageScope()}`}readScopedLocalSave(){try{const t=localStorage.getItem(this.getLocalSaveKey());if(t)return JSON.parse(t)}catch{return null}return null}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}emit(){this.listeners.forEach(t=>t())}maybeSubmitScore(t=!1){if(!this.loaded)return;const i=Math.max(0,Math.floor(this.data.totalEarned));if(i<=this.lastSubmittedScore)return;const r=Date.now();!t&&r-this.lastScoreSubmitAt<Qi||(this.lastSubmittedScore=i,this.lastScoreSubmitAt=r,A.submitWealthScore(i))}async load(){const t=this.readScopedLocalSave(),i=await A.loadCloudData();i&&t?this.data=ht(Ve(i),Ve(t)):i?this.data=Ve(i):t?this.data=Ve(t):this.data=$t();const r=Date.now(),a=At(this.data,r);a>0&&(this.data.pendingOfflineCoins=Math.min(1e9,this.data.pendingOfflineCoins+a)),this.data.lastSeenAt=r,this.lastOnlinePayoutAt=r,this.lastHappyHourActive=this.data.boosters.happyHourUntil>r;const o=this.regenXrayCharges(r),u=!!(i&&t);this.loaded=!0,W.setUserMuted(!!this.data.muted),(a>0||o||u)&&this.saveSoon(),this.emit()}async syncAfterAuth(){if(!this.loaded)return;const[t,i]=await Promise.all([A.loadCloudData(),Promise.resolve(this.readScopedLocalSave())]);let r=this.data;t&&(r=ht(Ve(t),r)),i&&(r=ht(Ve(i),r));const a=Date.now();this.data={...r,lastSeenAt:a},this.regenXrayCharges(a),this.saveNow(!0),this.emit()}claimOfflineCoins(t=1){const i=this.data.pendingOfflineCoins;if(i<=0)return 0;const r=Math.max(0,Math.round(i*t));return this.data.pendingOfflineCoins=0,this.data.money+=r,this.data.totalEarned+=r,this.saveNow(!0),this.maybeSubmitScore(!0),this.emit(),r}checkBackgroundReturnOffline(){if(!this.loaded)return 0;const t=Date.now();let i=this.regenXrayCharges(t);const r=At(this.data,t);return r>0&&(this.data.pendingOfflineCoins=Math.min(1e9,this.data.pendingOfflineCoins+r),this.data.lastSeenAt=t,this.lastOnlinePayoutAt=t,i=!0),i&&(this.saveNow(!1),this.emit()),this.data.pendingOfflineCoins}tick(){if(typeof document<"u"&&document.hidden||A.isPaused)return;const t=Date.now();let i=!1;this.regenXrayCharges(t)&&(i=!0),!this.goldenEventReady&&t>=this.data.goldenEventNextAt&&this.data.parcelsOpened>=4&&(this.goldenEventReady=!0,i=!0);const r=this.data.boosters.happyHourUntil>t;r!==this.lastHappyHourActive&&(this.lastHappyHourActive=r,r||(this.data.boosters.happyHourUntil=0,this.saveSoon()),i=!0),this.data.lastSeenAt=t,i&&this.emit()}collectOnlineManagerTick(){const t=ji(this.data);if(t<=0)return this.lastOnlinePayoutAt=Date.now(),0;const i=Date.now();return i-this.lastOnlinePayoutAt<Ri?0:(this.lastOnlinePayoutAt=i,this.addMoney(t),t)}regenXrayCharges(t){if(A.hasPurchase("unlimited_xray")){const o=Le(this.data);return this.data.xrayCharges<o?(this.data.xrayCharges=o,!0):!1}const i=Le(this.data);if(this.data.xrayCharges>=i)return this.data.lastXrayRegenAt=t,!1;const r=Pt(this.data),a=t-this.data.lastXrayRegenAt;if(a>=r){const o=Math.floor(a/r);return this.data.xrayCharges=Math.min(i,this.data.xrayCharges+o),this.data.lastXrayRegenAt=t-a%r,this.saveSoon(),!0}return!1}getXrayNextRegenSec(){if(A.hasPurchase("unlimited_xray"))return 0;const t=Le(this.data);if(this.data.xrayCharges>=t)return 0;const i=Pt(this.data),r=Math.max(0,i-(Date.now()-this.data.lastXrayRegenAt));return Math.ceil(r/1e3)}addMoney(t){const i=Math.max(0,Math.round(t));i!==0&&(this.data.money+=i,this.data.totalEarned+=i,this.saveSoon(),this.maybeSubmitScore(),this.emit())}spendMoney(t){const i=Math.max(0,Math.round(t));return this.data.money<i?!1:(this.data.money-=i,this.saveSoon(),this.emit(),!0)}useXrayCharge(){const t=()=>{this.data.missionStats||(this.data.missionStats=je()),this.data.missionStats.xrays+=1};if(A.hasPurchase("unlimited_xray"))return t(),this.saveSoon(),this.emit(),!0;if(this.data.xrayCharges<=0)return!1;const i=Le(this.data),r=this.data.xrayCharges;return this.data.xrayCharges-=1,r>=i&&this.data.xrayCharges<i&&(this.data.lastXrayRegenAt=Date.now()),t(),this.saveSoon(),this.emit(),!0}recordAuctionCompleted(){this.data.missionStats||(this.data.missionStats=je()),this.data.missionStats.auctions+=1,this.saveSoon(),this.emit()}recordHeavyBoxOpened(){this.data.missionStats||(this.data.missionStats=je()),this.data.missionStats.heavyBoxes+=1,this.saveSoon(),this.emit()}claimCurrentMission(){const t=Ke(this.data);if(!t||!t.getProgress(this.data).done)return null;this.data.missionStep=Math.min(at.length,(this.data.missionStep||0)+1);const i=Math.max(0,Math.round(t.rewardCoins));i>0&&(this.data.money+=i,this.data.totalEarned+=i);const r=!!t.rewardGolden;return r&&(this.data.pendingGoldenCrates=Math.min(20,(this.data.pendingGoldenCrates||0)+1)),W.playRarityFanfare(r?"legendary":"rare"),U.trackMilestone("mission_claimed",t.id,this.data.currentLocation,this.data.parcelsOpened),this.saveNow(!0),this.maybeSubmitScore(),this.emit(),{id:t.id,coins:i,freeGolden:r}}refillXray(t=3){const i=Math.max(0,Math.round(t));if(i===0)return;const r=Le(this.data);this.data.xrayCharges+=i,this.data.xrayCharges>=r&&(this.data.lastXrayRegenAt=Date.now()),this.saveSoon(),this.emit()}addToMuseum(t){const i=Ae[t];return!i||this.data.collectionIds.includes(t)?!1:(this.data.collectionIds.push(t),U.trackMilestone("museum_donated",i.rarity,this.data.currentLocation,this.data.parcelsOpened),this.saveNow(!0),this.emit(),!0)}buyUpgrade(t){const i=vt.find(o=>o.id===t);if(!i)return!1;const r=this.data.upgrades[t];if(r>=i.maxLevel)return!1;const a=Math.max(0,Math.round(qt(t,r)));if(this.data.money<a)return!1;if(this.data.money-=a,this.data.upgrades[t]=r+1,t==="xray"&&(this.data.xrayCharges+=1),t==="managers"&&r+1===1&&(this.lastOnlinePayoutAt=Date.now()-25e3),t==="collector"&&!this.goldenEventReady){const o=dt(this.data),u=Date.now();this.data.goldenEventNextAt-u>o&&(this.data.goldenEventNextAt=u+o)}return W.playUpgrade(),U.trackMilestone("upgrade_bought",t,this.data.currentLocation,this.data.parcelsOpened),this.saveNow(!0),this.emit(),!0}onIapPurchased(){this.syncStoreEntitlements(!0)}syncStoreEntitlements(t=!1){if(!this.loaded)return;let i=!1;const r=Date.now();if(this.regenXrayCharges(r)&&(i=!0),A.hasPurchase("vip_pass")&&!this.goldenEventReady){const a=dt(this.data);this.data.goldenEventNextAt-r>a&&(this.data.goldenEventNextAt=r+a,i=!0)}t?this.saveNow(!0):i&&this.saveSoon(),this.emit()}grantAuctionTicket(t=1){const i=Math.max(1,Math.round(t));this.data.boosters.auctionTickets=Math.min(ii,this.data.boosters.auctionTickets+i),this.saveNow(!1),this.emit()}consumeAuctionTicket(){return this.data.boosters.auctionTickets<=0?!1:(this.data.boosters.auctionTickets-=1,this.saveNow(!1),this.emit(),!0)}activateHappyHour(t=Di){const i=Date.now(),r=Math.max(i,this.data.boosters.happyHourUntil||0);this.data.boosters.happyHourUntil=Math.min(i+Ei,r+t),this.lastHappyHourActive=!0,this.saveNow(!1),this.emit()}queueGoldenCrate(t=1){const i=Math.max(0,Math.round(t));i!==0&&(this.data.pendingGoldenCrates=Math.min(20,(this.data.pendingGoldenCrates||0)+i),this.saveNow(!1),this.emit())}consumeQueuedGoldenCrate(){return(this.data.pendingGoldenCrates||0)<=0?!1:(this.data.pendingGoldenCrates-=1,this.saveNow(!1),this.emit(),!0)}canUnlockLocation(t){if(this.data.unlockedLocations.includes(t))return!0;Ai(ce(t).order);const i=wi(t);return i?this.data.unlockedLocations.includes(i.id):!0}unlockOrSelectLocation(t){if(this.data.unlockedLocations.includes(t))return this.data.currentLocation=t,W.playClick(),this.saveSoon(),this.emit(),!0;if(!this.canUnlockLocation(t))return!1;const i=ce(t),r=Math.max(0,Math.round(i.unlockCost));return this.data.money<r?!1:(this.data.money-=r,this.data.unlockedLocations.push(t),this.data.currentLocation=t,W.playRarityFanfare("legendary"),U.trackMilestone("location_unlocked",t,t,this.data.parcelsOpened),this.saveNow(!0),this.emit(),!0)}canClaimDaily(){return this.data.lastDailyClaimDate!==Ft()}claimDaily(t=1){if(!this.canClaimDaily())return null;const i=this.data.dailyStreak%De.length,r=qi(i,this.data),a=Math.max(0,Math.round(r.coins*t)),o=Math.max(0,Math.round(r.xrayCharges*t));return this.data.dailyStreak=(this.data.dailyStreak+1)%De.length,this.data.lastDailyClaimDate=Ft(),this.data.money+=a,this.data.totalEarned+=a,this.data.xrayCharges+=o,this.data.xrayCharges>=Le(this.data)&&(this.data.lastXrayRegenAt=Date.now()),r.freeGolden&&(this.data.pendingGoldenCrates=Math.min(20,(this.data.pendingGoldenCrates||0)+1)),W.playRarityFanfare(r.freeGolden||t===2?"legendary":"rare"),U.trackMilestone("daily_claimed",t===2?"daily_2x":"daily_1x",this.data.currentLocation,this.data.parcelsOpened),this.saveNow(!0),this.maybeSubmitScore(),this.emit(),{coins:a,xrayCharges:o,freeGolden:!!r.freeGolden}}consumeGoldenEvent(){this.goldenEventReady=!1,this.data.goldenEventNextAt=Date.now()+dt(this.data),this.data.pendingGoldenCrates=Math.min(20,(this.data.pendingGoldenCrates||0)+1),this.saveNow(!0),this.emit()}advanceTutorial(t){this.data.tutorialStep<t&&(this.data.tutorialStep=t,this.saveSoon(),this.emit())}toggleMute(){const t=W.toggleMute();this.data.muted=t,this.saveSoon(),this.emit()}setActiveSession(t,i=!0){this.data.activeSession=t,i?this.saveNow(!1):this.saveSoon()}updateTradeState(t){!this.data.activeSession||this.data.activeSession.phase!=="trade"||(this.data.activeSession.tradeState=t,this.saveNow(!1))}writeLocalStorage(){const t=Date.now();this.data.lastSeenAt=t;try{localStorage.setItem(this.getLocalSaveKey(),JSON.stringify(this.data))}catch{}}saveNow(t=!1,i=!1){if(!this.loaded)return;const r=this.data.upgrades.managers>0&&this.data.parcelsOpened>0;if(i&&!this.hasPendingProgress&&!this.cloudDirty&&!r)return;this.saveTimer!==null&&(window.clearTimeout(this.saveTimer),this.saveTimer=null),this.writeLocalStorage(),this.hasPendingProgress=!0,this.cloudDirty=!0;const a=this.data.lastSeenAt,o=a-this.lastCloudSaveAt;if(t||o>=Bt)this.cloudFlushTimer!==null&&(window.clearTimeout(this.cloudFlushTimer),this.cloudFlushTimer=null),this.cloudDirty=!1,this.hasPendingProgress=!1,this.lastCloudSaveAt=a,A.saveCloudData(this.data,t);else if(this.cloudFlushTimer===null){const u=Math.max(250,Bt-o);this.cloudFlushTimer=window.setTimeout(()=>{this.cloudFlushTimer=null,this.cloudDirty&&this.loaded&&this.saveNow(!0)},u)}this.maybeSubmitScore(t)}saveSoon(){this.loaded&&(this.hasPendingProgress=!0,this.writeLocalStorage(),this.saveTimer===null&&(this.saveTimer=window.setTimeout(()=>{this.saveTimer=null,this.saveNow(!1)},600)))}markShortcutAdded(){this.data.shortcutAdded||(this.data.shortcutAdded=!0,this.saveNow(!0),this.emit())}markReviewPrompted(){this.data.lastReviewPromptAt=Date.now(),this.saveSoon()}}const $=new nr,wt={ru:{gameTitle:"Забытые посылки",tabWarehouse:"Склад",tabMuseum:"Музей",tabUpgrades:"Прокачка",tabLocations:"Карта",buyParcel:"Купить",openParcelFree:"Открыть",skipParcel:"Пропустить",xrayScan:"Рентген",xrayRefillAd:"Реклама +3",xrayRefillDesc:"Добавляет +3 заряда рентгена за просмотр рекламы",adBadge:"Реклама",shakeHint:"Коснись посылки, чтобы встряхнуть",shakeHintDesktop:"Нажми на посылку, чтобы встряхнуть",firstBoxHint:"Коснись и открой бесплатно!",firstBoxHintDesktop:"Нажми и открой бесплатно!",goldenBoxHint:"Коснись Золотого ящика!",goldenBoxHintDesktop:"Нажми на Золотой ящик!",weightUnit:"кг",secUnit:"сек",numThousandShort:"тыс.",numMillionShort:"млн",customsBayPlate:"ДОК-04",tapeLabelFragile:"ХРУПКОЕ",tapeLabelSale:"УЦЕНКА",tapeLabelOk:"ОК",stepUnbox:"Вскрытие",stepRestore:"Чистка",stepTrade:"Прилавок",goldenShort:"Золотой ящик",goldenShortAd:"Золотой • Реклама",marketFair:"По рынку",rattleGlass:"Звон стекла!",rattleMetal:"Глухой металл!",rattleTicking:"Тик-так внутри!",rattleRustle:"Мягкий шорох…",rattleMystery:"Странный гул…",tutCut:"Проведи мышкой или кликай по скотчу!",tutCutTouch:"Проведи пальцем по скотчу!",swipeToCut:"Проведи или кликай по скотчу",swipeToCutTouch:"Проведи по скотчу",unboxSuitcase:"Кликни или потяни пряжки",unboxSuitcaseTouch:"Потяни или коснись пряжек",unboxCustoms:"Кликни или потяни защёлки",unboxCustomsTouch:"Потяни или коснись защёлок",unboxSafe:"Крути или кликай замок",unboxSafeTouch:"Крути или коснись замка",unboxedTitle:"Внутри нашлось:",scrubTitle:"На чистку",scrubHint:"Проведи и сотри пыль и ржавчину!",scrubDone:"Сияет как новый!",rarityUpgraded:"Редкость повышена!",skipScrub:"Оставить так",continueBtn:"На прилавок",restoreHintSpray:"Нанеси очиститель на плотные корки!",restoreHintPolish:"Дочисти до блеска ради Идеала!",restoreMysteryItem:"Неопознанная находка",restoreToolSpray:"Очиститель",restoreToolSponge:"Губка",restoreToolMicrofiber:"Микрофибра",restoreToolPolisher:"Полировщик",restoreGradeClean:"Чисто",restoreGradePerfect:"Идеал",restoreTakeClean:"Забрать",restoreAutoClean:"Авточистка",authenticTag:"Оригинал",sellNow:"Продать за",raisePrice:"+20% к цене",tellLegend:"Легенда +35%",vipAuction:"Аукцион",vipAuctionAd:"Аукцион • Реклама",toMuseum:"В музей",inMuseum:"Уже в музее",patience:"Терпение",favoriteBonus:"Любимая категория!",callBackAd:"Вернуть за рекламу",nextItem:"Дальше",sellCheap:"Сдать оптом",auctionTitle:"АУКЦИОН",auctionEndsIn:"До удара молотка",auctionLeading:"Лидирует",auctionSold:"ПРОДАНО!",museumTitle:"Музей коллекций",museumAll:"Все залы",museumSetReward:"Полный зал: {pct} к ценам",museumMasterpiece:"Шедевр зала",museumCollectedTag:"В экспозиции",museumLockedTag:"Ещё не найден",museumItemBonus:"Даёт +1,5% к цене всех продаж навсегда",museumHintCommon:"Встречается в любых посылках с самого начала.",museumHintMid:"Чаще выпадает в чемоданах, таможенных ящиках и с прокачкой удачи.",museumHintHigh:"Ищи в бронированных сейфах, Золотых ящиках и дальних районах.",upgradesTitle:"Улучшения склада",levelShort:"Ур.",maxLevel:"МАКС",locationsTitle:"Карта районов",locActive:"Вы здесь",locSelect:"Перейти",locLockedPrev:"Сначала открой:",dailyTitle:"Ежедневные награды",dailySubtitle:"Заходи каждый день — на 7‑й день Золотой ящик!",dailyTodayTag:"Сегодня",dailyNextIn:"Следующая через",dailyVipShort:"Золотой ящик",dayLabel:"День",claimBtn:"Забрать",claimedToday:"Награда на сегодня получена!",offlineTitle:"Доход управляющих",offlineDesc:"Пока тебя не было, склад заработал:",collectNormal:"Забрать",collectDoubleAd:"×2 за рекламу",leaderboardTitle:"Таблица лидеров",leaderboardEmpty:"Таблица лидеров пока пуста — будь первым!",leaderboardSignInHint:"Войди в аккаунт, чтобы сохранять прогресс и попасть в таблицу лидеров",signInBtn:"Войти",shopTitle:"Магазин",iapNoAdsTitle:"Без рекламы",iapNoAdsDesc:"Отключает всю межстраничную рекламу навсегда",iapXrayTitle:"Безлимитный рентген",iapXrayDesc:"Бесконечные заряды рентгена навсегда",iapMasterPassTitle:"Пропуск мастера",iapMasterPassDesc:"Авточистка всех вещей, +20% к клейму «Оригинал», маячок клейма и +1 терпение клиентов",iapVipPassTitle:"VIP-пропуск",iapVipPassDesc:"+25% к ценам находок, Золотой ящик 2× чаще, аукцион с редких и ×2 управляющие",iapTycoonBundleTitle:"Набор «Всё включено»",iapTycoonBundleDesc:"Без рекламы + VIP-пропуск + Пропуск мастера + Безлимитный рентген навсегда",iapBundleBadge:"Всё в одном",purchased:"Куплено",goldenBanner:"ЗОЛОТОЙ ЯЩИК! Бесплатная посылка!",notEnoughCoins:"Недостаточно монет!",freeGoldenBadge:"БЕСПЛАТНО",itemCounter:"Предмет",estValue:"Оценка",closeBtn:"Закрыть",newCollectionItem:"НОВЫЙ В МУЗЕЙ!",dealClosed:"Сделка закрыта!",legendSuccess:"Клиент впечатлён историей! +35%",legendFail:"Клиент не поверил в легенду…",soundOn:"Звук вкл.",soundOff:"Звук выкл.",netWorth:"Капитал",playerYou:"ТЫ",playerGuest:"Игрок",xrayNewShort:"НОВЫЙ",xrayVerdictProfit:"Выгодно",xrayVerdictFair:"В ноль",xrayVerdictRisk:"Риск",hiddenStashFound:"Заначка в коробке:",charismaShieldSaved:"Харизма спасла терпение клиента!",charismaShieldHint:"1-й промах не тратит терпение",managerShiftToast:"Смена управляющих:",expressPityToast:"Экспресс-поставка: элитный ящик на ленте!",shopSecBonuses:"Бонусы за рекламу",shopSecPremium:"Премиум",shopTicketTitle:"Билет на аукцион",shopTicketDesc:"Бесплатный аукцион для любой вещи и +10% к старту",shopHappyHourTitle:"Счастливый час",shopHappyHourDesc:"+25% к выручке всех продаж на 3 минуты",shopHappyHourDuration:"+3 мин",tgShareBtn:"Поделиться",tgShareInviteTitle:"Пригласить друга",tgShareInviteDescBonus:"Поделись в чате: тебе и другу по +2 рентгена",tgShareInviteDesc:"Друг получит +2 рентгена по твоей ссылке",tgInviteWelcomeToast:"Подарок от друга!",tgStoryBtn:"В сторис",tgStoryTitle:"Поделиться в сторис",tgStoryDescBonus:"Выложи карточку игры: +2 рентгена",tgStoryDesc:"Выложи карточку игры в Telegram Stories",tgStoryWidgetName:"Играть",tgHomeTitle:"Ярлык на экран",tgHomeDescBonus:"Быстрый запуск с телефона: +3 рентгена",tgHomeDesc:"Быстрый запуск игры с рабочего стола",tgHomeBtn:"Добавить",tgHomeAddedToast:"Ярлык добавлен: +3 рентгена!",dailyBoxTitle:"Посылка дня",dailyBoxDesc:"Одинаковая коробка для всех игроков (3 предмета)",dailyBoxOpenBtn:"Открыть",dailyBoxDoneTitle:"Посылка дня открыта",dailyBoxResultSub:"Поделись результатом с друзьями без спойлеров",dailyBoxCopyBtn:"Скопировать",dailyBoxCopiedToast:"Результат скопирован!",dailyBoxBusyToast:"Сначала закончи текущую посылку",webDemoDoneTitle:"Демо завершено (5/5)",webDemoDoneDesc:"Ты открыл 5 демо-посылок в гараже. Полная версия бесплатна в Telegram: все 5 локаций, золотые ящики, сейфы, аукционы и +2 рентгена на старт.",webDemoOpenTgBtn:"Играть в Telegram (+2 рентгена)",webDemoLookAroundBtn:"Осмотреться",webDemoShopTitle:"Полная версия в Telegram",webDemoShopDesc:"Все 5 локаций и золотые ящики бесплатно (+2 рентгена на старт)",adUnavailable:"Реклама сейчас недоступна",shortcutBtn:"На экран",favoriteBtn:"В избранное",shortcutAddedToast:"Ярлык добавлен! +2 рентгена",favoriteAddedToast:"Игра добавлена в избранное!",missionFirstUnbox:"Открой первую посылку",missionFirstAuction:"Продай находку на аукционе",missionFirstXray:"Просканируй коробку рентгеном",missionFirstUpgrade:"Купи первое улучшение склада",missionFirstMuseum:"Отдай экспонат в музей",missionUnlockPickup:"Открой «Районный ПВЗ»",missionCrackHeavy:"Вскрой Таможенный ящик или Сейф",missionMuseumFive:"Собери 5 экспонатов в музей",missionClaimedToast:"Цель выполнена!"},en:{gameTitle:"Lost Parcels",tabWarehouse:"Warehouse",tabMuseum:"Museum",tabUpgrades:"Upgrades",tabLocations:"Map",buyParcel:"Buy",openParcelFree:"Open",skipParcel:"Skip",xrayScan:"X-Ray",xrayRefillAd:"Ad +3",xrayRefillDesc:"Adds +3 X-Ray charges by watching a short ad",adBadge:"Ad",shakeHint:"Tap parcel to shake & listen",shakeHintDesktop:"Click parcel to shake & listen",firstBoxHint:"Tap to open your FREE box!",firstBoxHintDesktop:"Click to open your FREE box!",goldenBoxHint:"Tap to open Golden Box!",goldenBoxHintDesktop:"Click to open Golden Box!",weightUnit:"kg",secUnit:"s",numThousandShort:"K",numMillionShort:"M",customsBayPlate:"BAY-04",tapeLabelFragile:"FRAGILE",tapeLabelSale:"SALE",tapeLabelOk:"OK",stepUnbox:"Unbox",stepRestore:"Restore",stepTrade:"Counter",goldenShort:"Golden Box",goldenShortAd:"Golden Box • Ad",marketFair:"Fair price",rattleGlass:"Glass clinking!",rattleMetal:"Heavy metal thud!",rattleTicking:"Tick-tock inside!",rattleRustle:"Soft rustling…",rattleMystery:"Strange hum…",tutCut:"Drag or click the tape to cut!",tutCutTouch:"Swipe across the tape to cut!",swipeToCut:"Drag or click tape",swipeToCutTouch:"Swipe across tape",unboxSuitcase:"Click or pull buckles down",unboxSuitcaseTouch:"Pull or tap buckles down",unboxCustoms:"Click or pull latches up",unboxCustomsTouch:"Pull or tap latches up",unboxSafe:"Spin or click safe dial",unboxSafeTouch:"Spin or tap safe dial",unboxedTitle:"Found inside:",scrubTitle:"To Restore",scrubHint:"Swipe to scrub off dust & rust!",scrubDone:"Good as new!",rarityUpgraded:"Rarity Upgraded!",skipScrub:"Keep as is",continueBtn:"To Counter",restoreHintSpray:"Tap or swipe spray over stubborn crusts!",restoreHintPolish:"Polish the last spots for Perfect!",restoreMysteryItem:"Unidentified Find",restoreToolSpray:"Spray",restoreToolSponge:"Sponge",restoreToolMicrofiber:"Microfiber",restoreToolPolisher:"Polisher",restoreGradeClean:"Clean",restoreGradePerfect:"Perfect",restoreTakeClean:"Claim",restoreAutoClean:"Auto-Clean",authenticTag:"Original",sellNow:"Sell for",raisePrice:"+20% Price",tellLegend:"Legend +35%",vipAuction:"Auction",vipAuctionAd:"Auction • Ad",toMuseum:"Museum",inMuseum:"In Museum",patience:"Patience",favoriteBonus:"Favorite category!",callBackAd:"Call Back (Ad)",nextItem:"Next",sellCheap:"Quick Pawn",auctionTitle:"AUCTION",auctionEndsIn:"Gavel drops in",auctionLeading:"Leading bid",auctionSold:"SOLD!",museumTitle:"Collection Museum",museumAll:"All Halls",museumSetReward:"Full hall: {pct} to sales",museumMasterpiece:"Hall Masterpiece",museumCollectedTag:"On Display",museumLockedTag:"Undiscovered",museumItemBonus:"Permanently boosts all sale prices by +1.5%",museumHintCommon:"Found in any parcel right from the start.",museumHintMid:"More common in suitcases, customs crates & with Luck upgrades.",museumHintHigh:"Seek in armored safes, Golden Boxes & high-tier locations.",upgradesTitle:"Warehouse Upgrades",levelShort:"Lv.",maxLevel:"MAX",locationsTitle:"Location Map",locActive:"Active",locSelect:"Travel",locLockedPrev:"Unlock first:",dailyTitle:"Daily Rewards",dailySubtitle:"Come back daily — free Golden Box on Day 7!",dailyTodayTag:"Today",dailyNextIn:"Next reward in",dailyVipShort:"Golden Box",dayLabel:"Day",claimBtn:"Claim",claimedToday:"Today’s reward claimed!",offlineTitle:"Manager Earnings",offlineDesc:"While you were away, your warehouse earned:",collectNormal:"Collect",collectDoubleAd:"Watch Ad ×2",leaderboardTitle:"Leaderboard",leaderboardEmpty:"The leaderboard is empty so far — be the first!",leaderboardSignInHint:"Sign in to save progress across devices and join the leaderboard",signInBtn:"Sign In",shopTitle:"Shop",iapNoAdsTitle:"No Ads",iapNoAdsDesc:"Removes all interstitial ads forever",iapXrayTitle:"Unlimited X-Ray",iapXrayDesc:"Infinite X-Ray charges forever",iapMasterPassTitle:"Master Pass",iapMasterPassDesc:"Auto-clean any rarity, +20% Original stamp chance, stamp glint & +1 buyer patience",iapVipPassTitle:"VIP Pass",iapVipPassDesc:"+25% item values, 2× faster Golden Boxes, free Rare Auctions & 2× manager income",iapTycoonBundleTitle:"All-In Bundle",iapTycoonBundleDesc:"No Ads + VIP Pass + Master Pass + Unlimited X-Ray forever",iapBundleBadge:"Best Value",purchased:"Owned",goldenBanner:"GOLDEN BOX! Free Bonus Crate!",notEnoughCoins:"Not enough coins!",freeGoldenBadge:"FREE",itemCounter:"Item",estValue:"Est. Value",closeBtn:"Close",newCollectionItem:"NEW FOR MUSEUM!",dealClosed:"Deal closed!",legendSuccess:"Buyer loved the story! +35%",legendFail:"Buyer didn’t buy the legend…",soundOn:"Sound On",soundOff:"Sound Off",netWorth:"Net Worth",playerYou:"YOU",playerGuest:"Player",xrayNewShort:"NEW",xrayVerdictProfit:"Profit",xrayVerdictFair:"Fair",xrayVerdictRisk:"Risky",hiddenStashFound:"Hidden cash stash:",charismaShieldSaved:"Charisma saved customer patience!",charismaShieldHint:"1st failed haggle keeps patience",managerShiftToast:"Manager shift payout:",expressPityToast:"Express delivery: Elite crate on the belt!",shopSecBonuses:"Free Ad Bonuses",shopSecPremium:"Premium",shopTicketTitle:"Auction Ticket",shopTicketDesc:"Free Auction on any item + 10% opening bid",shopHappyHourTitle:"Happy Hour",shopHappyHourDesc:"+25% to all sales revenue for 3 minutes",shopHappyHourDuration:"+3m",tgShareBtn:"Share",tgShareInviteTitle:"Invite a Friend",tgShareInviteDescBonus:"Share in a chat: +2 X-Ray for you and your friend",tgShareInviteDesc:"Your friend gets +2 X-Ray from your link",tgInviteWelcomeToast:"Friend invite bonus!",tgStoryBtn:"Story",tgStoryTitle:"Share to Story",tgStoryDescBonus:"Post a game card: +2 X-Ray",tgStoryDesc:"Post a game card to Telegram Stories",tgStoryWidgetName:"Play Lost Parcels",tgHomeTitle:"Add to Home Screen",tgHomeDescBonus:"Quick launch on your phone: +3 X-Ray",tgHomeDesc:"Quick launch from your home screen",tgHomeBtn:"Add",tgHomeAddedToast:"Shortcut added: +3 X-Ray!",dailyBoxTitle:"Daily Box",dailyBoxDesc:"Same 3-item box for everyone today",dailyBoxOpenBtn:"Open",dailyBoxDoneTitle:"Daily Box Complete",dailyBoxResultSub:"Share your spoiler-free score with friends",dailyBoxCopyBtn:"Copy score",dailyBoxCopiedToast:"Score copied!",dailyBoxBusyToast:"Finish your current parcel first",webDemoDoneTitle:"Demo complete (5/5)",webDemoDoneDesc:"You opened all 5 demo boxes in the Garage. Continue free in Telegram: all 5 locations, golden crates, safes, auctions, and +2 X-Ray scans to start.",webDemoOpenTgBtn:"Play Free in Telegram (+2 X-Ray)",webDemoLookAroundBtn:"Look around",webDemoShopTitle:"Full Game in Telegram",webDemoShopDesc:"All 5 locations and golden crates free (+2 X-Ray to start)",adUnavailable:"Ad unavailable right now",shortcutBtn:"Add Shortcut",favoriteBtn:"Favorite",shortcutAddedToast:"Shortcut added! +2 X-Ray",favoriteAddedToast:"Added to favorites!",missionFirstUnbox:"Open your first parcel",missionFirstAuction:"Sell a find at an Auction",missionFirstXray:"Scan a parcel with X-Ray",missionFirstUpgrade:"Buy your 1st Warehouse Upgrade",missionFirstMuseum:"Donate 1 exhibit to Museum",missionUnlockPickup:"Unlock District Pickup",missionCrackHeavy:"Crack a Customs Crate or Safe",missionMuseumFive:"Collect 5 Museum exhibits",missionClaimedToast:"Goal complete!"},tr:{gameTitle:"Kayıp Kargolar",tabWarehouse:"Depo",tabMuseum:"Müze",tabUpgrades:"Geliştir",tabLocations:"Harita",buyParcel:"Satın Al",openParcelFree:"Aç",skipParcel:"Geç",xrayScan:"Röntgen",xrayRefillAd:"Reklam +3",xrayRefillDesc:"Kısa reklam izleyerek +3 röntgen şarjı kazan",adBadge:"Reklam",shakeHint:"Sallamak için pakete dokun",shakeHintDesktop:"Sallamak için pakete tıkla",firstBoxHint:"Ücretsiz açmak için dokun!",firstBoxHintDesktop:"Ücretsiz açmak için tıkla!",goldenBoxHint:"Altın Kutuyu açmak için dokun!",goldenBoxHintDesktop:"Altın Kutuyu açmak için tıkla!",weightUnit:"kg",secUnit:"sn",numThousandShort:"bin",numMillionShort:"Mn",customsBayPlate:"KAPI-04",tapeLabelFragile:"KIRILIR",tapeLabelSale:"İNDİRİM",tapeLabelOk:"TAMAM",stepUnbox:"Aç",stepRestore:"Temizle",stepTrade:"Tezgah",goldenShort:"Altın Kutu",goldenShortAd:"Altın Kutu • Reklam",marketFair:"Piyasa",rattleGlass:"Cam şıngırtısı!",rattleMetal:"Ağır metal sesi!",rattleTicking:"İçeride tık-tak!",rattleRustle:"Yumuşak hışırtı…",rattleMystery:"Gizemli uğultu…",tutCut:"Bandı kesmek için kaydır veya tıkla!",tutCutTouch:"Bandı kesmek için kaydır!",swipeToCut:"Kaydır veya tıkla",swipeToCutTouch:"Bandı kaydır",unboxSuitcase:"Tokalara tıkla veya aşağı çek",unboxSuitcaseTouch:"Tokaları aşağı çek veya dokun",unboxCustoms:"Mandallara tıkla veya yukarı çek",unboxCustomsTouch:"Mandalları yukarı çek veya dokun",unboxSafe:"Kilidi çevir veya tıkla",unboxSafeTouch:"Kilidi çevir veya dokun",unboxedTitle:"İçinden çıkanlar:",scrubTitle:"Temizle",scrubHint:"Tozu ve pası kaydırarak temizle!",scrubDone:"Yepyeni parlıyor!",rarityUpgraded:"Nadirlik Arttı!",skipScrub:"Böyle kalsın",continueBtn:"Tezgaha",restoreHintSpray:"Sert lekeleri temizleyiciyle yumuşat!",restoreHintPolish:"Kusursuz bonus için son lekeleri parlat!",restoreMysteryItem:"Bilinmeyen Eşya",restoreToolSpray:"Temizleyici",restoreToolSponge:"Sünger",restoreToolMicrofiber:"Mikrofiber",restoreToolPolisher:"Parlatıcı",restoreGradeClean:"Temiz",restoreGradePerfect:"Kusursuz",restoreTakeClean:"Al",restoreAutoClean:"Oto Temizlik",authenticTag:"Orijinal",sellNow:"Sat",raisePrice:"+%20 Fiyat",tellLegend:"Efsane +%35",vipAuction:"Müzayede",vipAuctionAd:"Müzayede • Reklam",toMuseum:"Müzeye",inMuseum:"Müzede",patience:"Sabır",favoriteBonus:"Favori kategori!",callBackAd:"Geri Çağır (Reklam)",nextItem:"Sonraki",sellCheap:"Hızlı Sat",auctionTitle:"MÜZAYEDE",auctionEndsIn:"Kalan süre",auctionLeading:"Lider teklif",auctionSold:"SATILDI!",museumTitle:"Koleksiyon Müzesi",museumAll:"Tüm Salonlar",museumSetReward:"Tam salon: {pct} satışa",museumMasterpiece:"Salon Şaheseri",museumCollectedTag:"Sergide",museumLockedTag:"Keşfedilmedi",museumItemBonus:"Tüm satış fiyatlarına kalıcı +%1,5 bonus verir",museumHintCommon:"Başlangıçtan itibaren her paketten çıkabilir.",museumHintMid:"Bavul, gümrük sandığı ve Şans geliştirmeleriyle daha sık çıkar.",museumHintHigh:"Zırhlı kasalarda, Altın Kutularda ve üst konumlarda ara.",upgradesTitle:"Depo Geliştirmeleri",levelShort:"Sv.",maxLevel:"MAKS",locationsTitle:"Konum Haritası",locActive:"Aktif",locSelect:"Git",locLockedPrev:"Önce aç:",dailyTitle:"Günlük Ödüller",dailySubtitle:"Her gün gel — 7. günde ücretsiz Altın Kutu kazan!",dailyTodayTag:"Bugün",dailyNextIn:"Sonraki ödül:",dailyVipShort:"Altın Kutu",dayLabel:"Gün",claimBtn:"Al",claimedToday:"Bugünün ödülü alındı!",offlineTitle:"Yönetici Geliri",offlineDesc:"Sen yokken deponun kazandığı:",collectNormal:"Topla",collectDoubleAd:"Reklam ×2 Topla",leaderboardTitle:"Lider Tablosu",leaderboardEmpty:"Lider tablosu henüz boş — ilk sen ol!",leaderboardSignInHint:"İlerlemeyi kaydetmek ve lider tablosuna girmek için giriş yap",signInBtn:"Giriş Yap",shopTitle:"Mağaza",iapNoAdsTitle:"Reklamsız",iapNoAdsDesc:"Tüm geçiş reklamlarını kalıcı olarak kaldırır",iapXrayTitle:"Sınırsız Röntgen",iapXrayDesc:"Kalıcı olarak sınırsız röntgen şarjı",iapMasterPassTitle:"Usta Bileti",iapMasterPassDesc:"Tüm eşyalarda oto-temizlik, +%20 Orijinal damga, ipucu ve +1 alıcı sabrı",iapVipPassTitle:"VIP Bilet",iapVipPassDesc:"+%25 eşya değeri, 2× hızlı Altın Kutu, ücretsiz Nadir Müzayede ve 2× yönetici geliri",iapTycoonBundleTitle:"Hepsi Bir Arada Paket",iapTycoonBundleDesc:"Reklamsız + VIP Bilet + Usta Bileti + Sınırsız Röntgen kalıcı",iapBundleBadge:"En Avantajlı",purchased:"Alındı",goldenBanner:"ALTIN KUTU! Ücretsiz Bonus Sandık!",notEnoughCoins:"Yetersiz altın!",freeGoldenBadge:"ÜCRETSİZ",itemCounter:"Eşya",estValue:"Değer",closeBtn:"Kapat",newCollectionItem:"MÜZE İÇİN YENİ!",dealClosed:"Satış tamam!",legendSuccess:"Alıcı hikâyeye bayıldı! +%35",legendFail:"Alıcı hikâyeye inanmadı…",soundOn:"Ses Açık",soundOff:"Ses Kapalı",netWorth:"Servet",playerYou:"SEN",playerGuest:"Oyuncu",xrayNewShort:"YENİ",xrayVerdictProfit:"Kârlı",xrayVerdictFair:"Dengeli",xrayVerdictRisk:"Riskli",hiddenStashFound:"Gizli nakit zula:",charismaShieldSaved:"Karizma müşteri sabrını korudu!",charismaShieldHint:"İlk hata sabır harcamaz",managerShiftToast:"Yönetici vardiya geliri:",expressPityToast:"Ekspres teslimat: Bantta seçkin kutu!",shopSecBonuses:"Reklam Bonusları",shopSecPremium:"Premium",shopTicketTitle:"Müzayede Bileti",shopTicketDesc:"Her eşya için ücretsiz Müzayede ve +%10 başlangıç",shopHappyHourTitle:"Altın Saat",shopHappyHourDesc:"3 dakika boyunca tüm satışlara +%25 gelir",shopHappyHourDuration:"+3 dk",tgShareBtn:"Paylaş",tgShareInviteTitle:"Arkadaşını Davet Et",tgShareInviteDescBonus:"Sohbette paylaş: sana ve arkadaşına +2 Röntgen",tgShareInviteDesc:"Arkadaşın linkinle +2 Röntgen kazanır",tgInviteWelcomeToast:"Arkadaş daveti bonusu!",tgStoryBtn:"Hikaye",tgStoryTitle:"Hikayede Paylaş",tgStoryDescBonus:"Oyun kartı paylaş: +2 Röntgen",tgStoryDesc:"Telegram Hikayelerinde paylaş",tgStoryWidgetName:"Oyna",tgHomeTitle:"Ana Ekrana Ekle",tgHomeDescBonus:"Telefondan hızlı açılış: +3 Röntgen",tgHomeDesc:"Ana ekrandan hızlı açılış",tgHomeBtn:"Ekle",tgHomeAddedToast:"Kısayol eklendi: +3 Röntgen!",dailyBoxTitle:"Günün Kolisi",dailyBoxDesc:"Bugün herkes için aynı 3 eşyalık koli",dailyBoxOpenBtn:"Aç",dailyBoxDoneTitle:"Günün Kolisi Bitti",dailyBoxResultSub:"Skorunu spoilersız paylaş",dailyBoxCopyBtn:"Kopyala",dailyBoxCopiedToast:"Skor kopyalandı!",dailyBoxBusyToast:"Önce mevcut koliyi bitir",webDemoDoneTitle:"Demo tamamlandı (5/5)",webDemoDoneDesc:"Garajdaki 5 demo koliyi açtın. Tam sürüm Telegram’da ücretsiz: 5 bölge, altın kutular, kasalar, müzayedeler ve +2 Röntgen hediye.",webDemoOpenTgBtn:"Telegram’da Ücretsiz Oyna (+2)",webDemoLookAroundBtn:"Göz at",webDemoShopTitle:"Telegram’da Tam Sürüm",webDemoShopDesc:"5 bölge ve altın kutular ücretsiz (+2 Röntgen)",adUnavailable:"Reklam şu an kullanılamıyor",shortcutBtn:"Kısayol",favoriteBtn:"Favoriler",shortcutAddedToast:"Kısayol eklendi! +2 Röntgen",favoriteAddedToast:"Favorilere eklendi!",missionFirstUnbox:"İlk paketini aç",missionFirstAuction:"Bir eşyayı Müzayedede sat",missionFirstXray:"Bir paketi Röntgen ile tara",missionFirstUpgrade:"İlk Depo Geliştirmesini al",missionFirstMuseum:"Müzeye 1 eser bağışla",missionUnlockPickup:"Mahalle Şubesini aç",missionCrackHeavy:"Gümrük Sandığı veya Kasa aç",missionMuseumFive:"Müzede 5 eser topla",missionClaimedToast:"Hedef tamamlandı!"},es:{gameTitle:"Paquetes Perdidos",tabWarehouse:"Almacén",tabMuseum:"Museo",tabUpgrades:"Mejoras",tabLocations:"Mapa",buyParcel:"Comprar",openParcelFree:"Abrir",skipParcel:"Pasar",xrayScan:"Rayos X",xrayRefillAd:"Anuncio +3",xrayRefillDesc:"Añade +3 cargas de Rayos X viendo un anuncio",adBadge:"Anuncio",shakeHint:"Toca el paquete para agitar",shakeHintDesktop:"Haz clic en el paquete para agitar",firstBoxHint:"¡Toca para abrir gratis!",firstBoxHintDesktop:"¡Haz clic para abrir gratis!",goldenBoxHint:"¡Toca para abrir Caja Dorada!",goldenBoxHintDesktop:"¡Haz clic para abrir Caja Dorada!",weightUnit:"kg",secUnit:"s",numThousandShort:"mil",numMillionShort:"M",customsBayPlate:"ZONA-04",tapeLabelFragile:"FRÁGIL",tapeLabelSale:"OFERTA",tapeLabelOk:"LISTO",stepUnbox:"Abrir",stepRestore:"Limpiar",stepTrade:"Mostrador",goldenShort:"Caja Dorada",goldenShortAd:"Caja Dorada • Anuncio",marketFair:"Precio justo",rattleGlass:"¡Tintineo de cristal!",rattleMetal:"¡Golpe metálico!",rattleTicking:"¡Tic-tac dentro!",rattleRustle:"Crujido suave…",rattleMystery:"Zumbido extraño…",tutCut:"¡Arrastra o haz clic en la cinta!",tutCutTouch:"¡Desliza sobre la cinta para cortar!",swipeToCut:"Arrastra o haz clic",swipeToCutTouch:"Desliza la cinta",unboxSuitcase:"Haz clic o tira las hebillas",unboxSuitcaseTouch:"Tira o toca las hebillas",unboxCustoms:"Haz clic o tira los cierres",unboxCustomsTouch:"Tira o toca los cierres",unboxSafe:"Gira o haz clic en la rueda",unboxSafeTouch:"Gira o toca la rueda",unboxedTitle:"Encontrado dentro:",scrubTitle:"A limpiar",scrubHint:"¡Desliza para limpiar polvo y óxido!",scrubDone:"¡Como nuevo!",rarityUpgraded:"¡Rareza mejorada!",skipScrub:"Dejar así",continueBtn:"Al mostrador",restoreHintSpray:"¡Rocía las manchas rebeldes!",restoreHintPolish:"¡Pule los últimos restos para Perfecto!",restoreMysteryItem:"Hallazgo misterioso",restoreToolSpray:"Rociador",restoreToolSponge:"Esponja",restoreToolMicrofiber:"Microfibra",restoreToolPolisher:"Pulidora",restoreGradeClean:"Limpio",restoreGradePerfect:"Perfecto",restoreTakeClean:"Tomar",restoreAutoClean:"Autolimpiar",authenticTag:"Original",sellNow:"Vender por",raisePrice:"+20% Precio",tellLegend:"Leyenda +35%",vipAuction:"Subasta",vipAuctionAd:"Subasta • Anuncio",toMuseum:"Al museo",inMuseum:"En museo",patience:"Paciencia",favoriteBonus:"¡Categoría favorita!",callBackAd:"Recuperar (Anuncio)",nextItem:"Siguiente",sellCheap:"Venta rápida",auctionTitle:"SUBASTA",auctionEndsIn:"Termina en",auctionLeading:"Puja líder",auctionSold:"¡VENDIDO!",museumTitle:"Museo de Colecciones",museumAll:"Todas las salas",museumSetReward:"Sala llena: {pct} en ventas",museumMasterpiece:"Obra Maestra",museumCollectedTag:"En exhibición",museumLockedTag:"Sin descubrir",museumItemBonus:"Aumenta permanentemente todas las ventas en +1,5%",museumHintCommon:"Aparece en cualquier paquete desde el principio.",museumHintMid:"Más frecuente en maletas, cajones de aduana y con mejoras de Suerte.",museumHintHigh:"Búscalo en cajas fuertes, Cajas Doradas y zonas avanzadas.",upgradesTitle:"Mejoras del Almacén",levelShort:"Nv.",maxLevel:"MÁX",locationsTitle:"Mapa de Zonas",locActive:"Activa",locSelect:"Ir",locLockedPrev:"Desbloquea primero:",dailyTitle:"Recompensas Diarias",dailySubtitle:"¡Vuelve cada día y gana una Caja Dorada gratis el Día 7!",dailyTodayTag:"Hoy",dailyNextIn:"Siguiente en",dailyVipShort:"Caja Dorada",dayLabel:"Día",claimBtn:"Reclamar",claimedToday:"¡Recompensa de hoy reclamada!",offlineTitle:"Ingresos de Gerentes",offlineDesc:"Mientras no estabas, tu almacén ganó:",collectNormal:"Cobrar",collectDoubleAd:"Anuncio ×2",leaderboardTitle:"Clasificación",leaderboardEmpty:"La clasificación está vacía aún — ¡sé el primero!",leaderboardSignInHint:"Inicia sesión para guardar tu progreso y entrar en la clasificación",signInBtn:"Iniciar sesión",shopTitle:"Tienda",iapNoAdsTitle:"Sin Anuncios",iapNoAdsDesc:"Elimina todos los anuncios intersticiales para siempre",iapXrayTitle:"Rayos X Infinitos",iapXrayDesc:"Cargas ilimitadas de Rayos X para siempre",iapMasterPassTitle:"Pase de Maestro",iapMasterPassDesc:"Autolimpieza total, +20% sello Original, destello del sello y +1 paciencia",iapVipPassTitle:"Pase VIP",iapVipPassDesc:"+25% valor a todo, Caja Dorada 2× más rápida, Subasta gratis desde Raro y ×2 gerentes",iapTycoonBundleTitle:"Lote Todo Incluido",iapTycoonBundleDesc:"Sin Anuncios + Pase VIP + Pase de Maestro + Rayos X Infinitos para siempre",iapBundleBadge:"Mejor Oferta",purchased:"Comprado",goldenBanner:"¡CAJA DORADA! ¡Paquete Gratis!",notEnoughCoins:"¡No tienes suficientes monedas!",freeGoldenBadge:"GRATIS",itemCounter:"Objeto",estValue:"Valor",closeBtn:"Cerrar",newCollectionItem:"¡NUEVO PARA EL MUSEO!",dealClosed:"¡Venta cerrada!",legendSuccess:"¡Le encantó la historia! +35%",legendFail:"No se creyó la leyenda…",soundOn:"Sonido activado",soundOff:"Sonido desactivado",netWorth:"Fortuna",playerYou:"TÚ",playerGuest:"Jugador",xrayNewShort:"NUEVO",xrayVerdictProfit:"Rentable",xrayVerdictFair:"Justo",xrayVerdictRisk:"Riesgo",hiddenStashFound:"Dinero oculto:",charismaShieldSaved:"¡Tu carisma salvó la paciencia del cliente!",charismaShieldHint:"El 1.er fallo no gasta paciencia",managerShiftToast:"Turno de gerentes:",expressPityToast:"¡Envío exprés: caja élite en la cinta!",shopSecBonuses:"Bonos por Anuncio",shopSecPremium:"Prémium",shopTicketTitle:"Boleto de Subasta",shopTicketDesc:"Subasta gratis para cualquier objeto y +10% inicial",shopHappyHourTitle:"Hora Feliz",shopHappyHourDesc:"+25% de ganancia en todas las ventas por 3 min",shopHappyHourDuration:"+3 min",tgShareBtn:"Compartir",tgShareInviteTitle:"Invitar a un amigo",tgShareInviteDescBonus:"Comparte en un chat: +2 Rayos X para ti y tu amigo",tgShareInviteDesc:"Tu amigo recibe +2 Rayos X con tu enlace",tgInviteWelcomeToast:"Regalo de invitación!",tgStoryBtn:"Historia",tgStoryTitle:"Compartir en historia",tgStoryDescBonus:"Publica una tarjeta del juego: +2 Rayos X",tgStoryDesc:"Publica en Telegram Stories",tgStoryWidgetName:"Jugar",tgHomeTitle:"Añadir a inicio",tgHomeDescBonus:"Acceso rápido en tu teléfono: +3 Rayos X",tgHomeDesc:"Acceso rápido desde la pantalla de inicio",tgHomeBtn:"Añadir",tgHomeAddedToast:"Acceso añadido: +3 Rayos X!",dailyBoxTitle:"Caja del día",dailyBoxDesc:"La misma caja de 3 objetos para todos hoy",dailyBoxOpenBtn:"Abrir",dailyBoxDoneTitle:"Caja del día lista",dailyBoxResultSub:"Comparte tu resultado sin spoilers",dailyBoxCopyBtn:"Copiar",dailyBoxCopiedToast:"Resultado copiado!",dailyBoxBusyToast:"Termina la caja actual primero",webDemoDoneTitle:"Demo terminada (5/5)",webDemoDoneDesc:"Abriste las 5 cajas de la demo en el Garaje. Sigue gratis en Telegram: 5 zonas, cajas doradas, cajas fuertes, subastas y +2 Rayos X.",webDemoOpenTgBtn:"Jugar gratis en Telegram (+2)",webDemoLookAroundBtn:"Echar un vistazo",webDemoShopTitle:"Juego completo en Telegram",webDemoShopDesc:"Las 5 zonas y cajas doradas gratis (+2 Rayos X)",adUnavailable:"Anuncio no disponible ahora",shortcutBtn:"Acceso directo",favoriteBtn:"Favoritos",shortcutAddedToast:"¡Acceso directo añadido! +2 Rayos X",favoriteAddedToast:"¡Añadido a favoritos!",missionFirstUnbox:"Abre tu primer paquete",missionFirstAuction:"Vende un objeto en Subasta",missionFirstXray:"Escanea un paquete con Rayos X",missionFirstUpgrade:"Compra tu 1.ª mejora de almacén",missionFirstMuseum:"Dona 1 objeto al Museo",missionUnlockPickup:"Desbloquea Punto de Barrio",missionCrackHeavy:"Abre un Cajón de Aduana o Caja Fuerte",missionMuseumFive:"Reúne 5 objetos en el Museo",missionClaimedToast:"¡Objetivo cumplido!"},de:{gameTitle:"Verlorene Pakete",tabWarehouse:"Lager",tabMuseum:"Museum",tabUpgrades:"Ausbau",tabLocations:"Karte",buyParcel:"Kaufen",openParcelFree:"Öffnen",skipParcel:"Weiter",xrayScan:"Röntgen",xrayRefillAd:"Werbung +3",xrayRefillDesc:"Gibt +3 Röntgen-Ladungen für ein kurzes Video",adBadge:"Werbung",shakeHint:"Paket antippen zum Schütteln",shakeHintDesktop:"Paket anklicken zum Schütteln",firstBoxHint:"Tippen zum Gratis-Öffnen!",firstBoxHintDesktop:"Klicken zum Gratis-Öffnen!",goldenBoxHint:"Tippen für das Gold-Paket!",goldenBoxHintDesktop:"Klicken für das Gold-Paket!",weightUnit:"kg",secUnit:"Sek.",numThousandShort:"Tsd.",numMillionShort:"Mio.",customsBayPlate:"TOR-04",tapeLabelFragile:"VORSICHT",tapeLabelSale:"AKTION",tapeLabelOk:"GUT",stepUnbox:"Öffnen",stepRestore:"Reinigen",stepTrade:"Tresen",goldenShort:"Gold-Paket",goldenShortAd:"Gold-Paket • Werbung",marketFair:"Marktpreis",rattleGlass:"Glasklirren!",rattleMetal:"Schweres Metall!",rattleTicking:"Tick-Tack innen!",rattleRustle:"Leises Rascheln…",rattleMystery:"Seltsames Summen…",tutCut:"Zum Schneiden ziehen oder klicken!",tutCutTouch:"Zum Schneiden über das Band wischen!",swipeToCut:"Ziehen oder klicken",swipeToCutTouch:"Band aufwischen",unboxSuitcase:"Schnallen klicken oder ziehen",unboxSuitcaseTouch:"Schnallen ziehen oder antippen",unboxCustoms:"Verschlüsse klicken oder ziehen",unboxCustomsTouch:"Verschlüsse ziehen oder antippen",unboxSafe:"Tresorrad drehen oder klicken",unboxSafeTouch:"Tresorrad drehen oder antippen",unboxedTitle:"Gefunden:",scrubTitle:"Zum Reinigen",scrubHint:"Staub & Rost wegwischen!",scrubDone:"Wie neu!",rarityUpgraded:"Seltenheit erhöht!",skipScrub:"So lassen",continueBtn:"Zum Tresen",restoreHintSpray:"Hartnäckige Krusten einsprühen!",restoreHintPolish:"Letzte Flecken für Perfekt polieren!",restoreMysteryItem:"Unbekannter Fund",restoreToolSpray:"Reiniger",restoreToolSponge:"Schwamm",restoreToolMicrofiber:"Mikrofaser",restoreToolPolisher:"Polierer",restoreGradeClean:"Sauber",restoreGradePerfect:"Perfekt",restoreTakeClean:"Nehmen",restoreAutoClean:"Auto-Putz",authenticTag:"Original",sellNow:"Verkaufen für",raisePrice:"+20% Preis",tellLegend:"Legende +35%",vipAuction:"Auktion",vipAuctionAd:"Auktion • Werbung",toMuseum:"Ins Museum",inMuseum:"Im Museum",patience:"Geduld",favoriteBonus:"Lieblingskategorie!",callBackAd:"Zurückrufen (Werbung)",nextItem:"Weiter",sellCheap:"Schnellverkauf",auctionTitle:"AUKTION",auctionEndsIn:"Hammer fällt in",auctionLeading:"Höchstgebot",auctionSold:"VERKAUFT!",museumTitle:"Sammlungsmuseum",museumAll:"Alle Säle",museumSetReward:"Voller Saal: {pct} Verkauf",museumMasterpiece:"Meisterwerk",museumCollectedTag:"Ausgestellt",museumLockedTag:"Unentdeckt",museumItemBonus:"Erhöht dauerhaft alle Verkaufspreise um +1,5%",museumHintCommon:"Kommt von Anfang an in allen Paketen vor.",museumHintMid:"Häufiger in Koffern, Zollkisten & mit Lieferglück-Ausbau.",museumHintHigh:"In Panzertresoren, Gold-Paketen & hohen Standorten zu finden.",upgradesTitle:"Lager-Ausbau",levelShort:"St.",maxLevel:"MAX",locationsTitle:"Standort-Karte",locActive:"Aktiv",locSelect:"Wechseln",locLockedPrev:"Erst freischalten:",dailyTitle:"Tagesbelohnungen",dailySubtitle:"Komm täglich vorbei — an Tag 7 wartet ein Gold-Paket!",dailyTodayTag:"Heute",dailyNextIn:"Nächste in",dailyVipShort:"Gold-Paket",dayLabel:"Tag",claimBtn:"Abholen",claimedToday:"Heutige Belohnung abgeholt!",offlineTitle:"Lagerleiter-Einkommen",offlineDesc:"Deine Lagerleiter haben verdient:",collectNormal:"Abholen",collectDoubleAd:"Werbung ×2",leaderboardTitle:"Bestenliste",leaderboardEmpty:"Die Bestenliste ist noch leer — sei der Erste!",leaderboardSignInHint:"Melde dich an, um Fortschritt zu speichern und in die Bestenliste zu kommen",signInBtn:"Anmelden",shopTitle:"Laden",iapNoAdsTitle:"Keine Werbung",iapNoAdsDesc:"Entfernt sämtliche Vollbildwerbung dauerhaft",iapXrayTitle:"Endlos-Röntgen",iapXrayDesc:"Unbegrenzte Röntgen-Ladungen dauerhaft",iapMasterPassTitle:"Meister-Pass",iapMasterPassDesc:"Auto-Putz für alle Raritäten, +20% Original-Stempel-Chance, Hinweis & +1 Geduld",iapVipPassTitle:"VIP-Pass",iapVipPassDesc:"+25% auf alle Funde, 2× schneller Gold-Paket, Gratis-Auktion ab Selten & 2× Lagerleiter",iapTycoonBundleTitle:"Komplett-Paket",iapTycoonBundleDesc:"Keine Werbung + VIP-Pass + Meister-Pass + Endlos-Röntgen dauerhaft",iapBundleBadge:"Top-Angebot",purchased:"Gekauft",goldenBanner:"GOLD-PAKET! Kostenlose Bonus-Kiste!",notEnoughCoins:"Nicht genug Münzen!",freeGoldenBadge:"GRATIS",itemCounter:"Objekt",estValue:"Schätzwert",closeBtn:"Schließen",newCollectionItem:"NEU FÜRS MUSEUM!",dealClosed:"Verkauf abgeschlossen!",legendSuccess:"Käufer beeindruckt! +35%",legendFail:"Käufer glaubte es nicht…",soundOn:"Ton An",soundOff:"Ton Aus",netWorth:"Vermögen",playerYou:"DU",playerGuest:"Spieler",xrayNewShort:"NEU",xrayVerdictProfit:"Gewinn",xrayVerdictFair:"Fair",xrayVerdictRisk:"Risiko",hiddenStashFound:"Geheimes Bargeld:",charismaShieldSaved:"Charisma hat die Geduld gerettet!",charismaShieldHint:"1. Fehlversuch kostet keine Geduld",managerShiftToast:"Lagerleiter-Bonus:",expressPityToast:"Express-Lieferung: Top-Paket auf dem Band!",shopSecBonuses:"Gratis-Werbe-Boni",shopSecPremium:"Premium",shopTicketTitle:"Auktionsticket",shopTicketDesc:"Gratis-Auktion für jedes Stück & +10% Startgebot",shopHappyHourTitle:"Happy Hour",shopHappyHourDesc:"+25% Verkaufserlös auf alles für 3 Minuten",shopHappyHourDuration:"+3 Min",tgShareBtn:"Teilen",tgShareInviteTitle:"Freund einladen",tgShareInviteDescBonus:"Im Chat teilen: +2 Röntgen für dich und deinen Freund",tgShareInviteDesc:"Dein Freund bekommt +2 Röntgen über deinen Link",tgInviteWelcomeToast:"Freundes-Bonus!",tgStoryBtn:"Story",tgStoryTitle:"In Story teilen",tgStoryDescBonus:"Spielkarte teilen: +2 Röntgen",tgStoryDesc:"In Telegram Stories teilen",tgStoryWidgetName:"Spielen",tgHomeTitle:"Zum Startbildschirm",tgHomeDescBonus:"Schnellstart vom Handy: +3 Röntgen",tgHomeDesc:"Schnellstart vom Startbildschirm",tgHomeBtn:"Hinzufügen",tgHomeAddedToast:"Verknüpfung erstellt: +3 Röntgen!",dailyBoxTitle:"Tagespaket",dailyBoxDesc:"Heute dasselbe 3-Teile-Paket für alle",dailyBoxOpenBtn:"Öffnen",dailyBoxDoneTitle:"Tagespaket fertig",dailyBoxResultSub:"Teile dein Ergebnis ohne Spoiler",dailyBoxCopyBtn:"Kopieren",dailyBoxCopiedToast:"Ergebnis kopiert!",dailyBoxBusyToast:"Beende zuerst das aktuelle Paket",webDemoDoneTitle:"Demo beendet (5/5)",webDemoDoneDesc:"Du hast alle 5 Demo-Pakete in der Garage geöffnet. Vollversion gratis in Telegram: alle 5 Orte, Goldkisten, Tresore, Auktionen und +2 Röntgen.",webDemoOpenTgBtn:"Gratis in Telegram spielen (+2)",webDemoLookAroundBtn:"Umsehen",webDemoShopTitle:"Vollversion in Telegram",webDemoShopDesc:"Alle 5 Orte und Goldkisten gratis (+2 Röntgen)",adUnavailable:"Werbung gerade nicht verfügbar",shortcutBtn:"Verknüpfung",favoriteBtn:"Favoriten",shortcutAddedToast:"Verknüpfung erstellt! +2 Röntgen",favoriteAddedToast:"Zu Favoriten hinzugefügt!",missionFirstUnbox:"Öffne dein erstes Paket",missionFirstAuction:"Verkaufe einen Fund per Auktion",missionFirstXray:"Scanne ein Paket mit Röntgen",missionFirstUpgrade:"Kaufe deinen 1. Lager-Ausbau",missionFirstMuseum:"Spende 1 Exponat ans Museum",missionUnlockPickup:"Schalte Paketfiliale frei",missionCrackHeavy:"Öffne eine Zollkiste oder einen Tresor",missionMuseumFive:"Sammle 5 Museums-Exponate",missionClaimedToast:"Ziel erreicht!"}};let ne="en";function dr(e){ne=e,document.documentElement.lang=e,document.title=wt.en.gameTitle}function hr(){return ne}function L(e){return wt[ne][e]??wt.en[e]??e}function Ee(e){return e[ne]??e.en??e.ru}function cr(){return ne==="en"?".":","}function oi(e,t){const i=e.toFixed(t);return ne==="en"?i:i.replace(".",",")}function bt(e,t){const i=e.toFixed(t).replace(/(\.\d*?)0+$/,"$1").replace(/\.$/,"");return ne==="en"?i:i.replace(".",",")}function le(e){const t=Math.max(0,Math.round(e)),i=ne==="en"?"":" ";if(t>=1e6)return`${bt(t/1e6,2)}${i}${L("numMillionShort")} ₵`;if(t>=1e5)return`${bt(t/1e3,1)}${i}${L("numThousandShort")} ₵`;const r=ne==="en"?",":" ";return`${t.toString().replace(/\B(?=(\d{3})+(?!\d))/g,r)} ₵`}function Io(){return"??? ₵"}function ct(e,t=0){return`${t>0?oi(e,t):String(Math.round(e))} ${L("secUnit")}`}function St(e,t=!1){const i=t?L("weightUnit").toUpperCase():L("weightUnit");return`${oi(e,1)} ${i}`}function ur(e,t){const i=Math.abs(e),r=Number.isInteger(i)?String(i):bt(i,1),a=e<0?"-":t?.signed&&e>0?"+":"";return ne==="tr"?`${a}%${r}`:`${a}${r}%`}function Oo(e){return ne==="ru"||ne==="es"?`«${e}»`:ne==="de"?`„${e}“`:`“${e}”`}const ai={xs:14,sm:16,md:20,lg:23,xl:28,hero:42},S="#2B1B12",ve="#FFFDF6",tt="#FFF3D6",it="#E6CFA6",kr="#C49A6C",yr="#C2AD94",O="#FFE44D",Ie="#FFAD14",Ne="#C77406",me="#42E879",we="#16BA52",Q="#45CCFF",Lt="#0A92E6",fr="#14334C",Pe="#FF5E7E",Ue="#E6224C",be="#FF9438",Dt="#B06EFF",gr="#CFA3FF",mr="#F8C280",pr="#F2AA61",$r="#E08F44",Et="#F7C196",ut="#362A24",D="2.3",V="1.9",si={ruble:`
    <circle cx="16" cy="16" r="11.5" fill="${O}" stroke="${S}" stroke-width="${D}"/>
    <circle cx="16" cy="16" r="8.2" fill="${Ie}"/>
    <path d="M19.2 13.0 A4.3 4.3 0 1 0 19.2 19.0 M16 10.2 V21.8" fill="none" stroke="${S}" stroke-width="2.1"/>
  `,gift:`
    <path d="M16 9.8 C12.4 4.8 8.6 6.2 10.4 9.8 Z" fill="${O}" stroke="${S}" stroke-width="${V}"/>
    <path d="M16 9.8 C19.6 4.8 23.4 6.2 21.6 9.8 Z" fill="${O}" stroke="${S}" stroke-width="${V}"/>
    <rect x="6.5" y="14.2" width="19" height="12.3" rx="3" fill="${Pe}"/>
    <rect x="13.8" y="14.2" width="4.4" height="12.3" fill="${O}"/>
    <rect x="6.5" y="14.2" width="19" height="12.3" rx="3" fill="none" stroke="${S}" stroke-width="${D}"/>
    <rect x="4.8" y="9.8" width="22.4" height="4.8" rx="2.2" fill="${Ue}"/>
    <rect x="13.8" y="9.8" width="4.4" height="4.8" fill="${O}"/>
    <rect x="4.8" y="9.8" width="22.4" height="4.8" rx="2.2" fill="none" stroke="${S}" stroke-width="${D}"/>
  `,trophy:`
    <path d="M9.5 8 H6 C6 12.2 7.5 14.8 10.6 15.3 M22.5 8 H26 C26 12.2 24.5 14.8 21.4 15.3" fill="none" stroke="${S}" stroke-width="${D}"/>
    <path d="M9.5 5.5 H22.5 V12 C22.5 16.1 19.7 19 16 19 C12.3 19 9.5 16.1 9.5 12 Z" fill="${O}" stroke="${S}" stroke-width="${D}"/>
    <rect x="13.8" y="19" width="4.4" height="4.2" fill="${Ie}" stroke="${S}" stroke-width="${V}"/>
    <rect x="10" y="23.2" width="12" height="3.8" rx="1.8" fill="${be}" stroke="${S}" stroke-width="${D}"/>
  `,shop:`
    <polygon points="9.6,11 26.5,11 24.2,19.5 11.4,19.5" fill="${Q}"/>
    <line x1="11.2" y1="15.2" x2="24.6" y2="15.2" stroke="${Lt}" stroke-width="2.2"/>
    <polygon points="9.6,11 26.5,11 24.2,19.5 11.4,19.5" fill="none" stroke="${S}" stroke-width="${D}"/>
    <path d="M4.8 7.5 H8.8 L11.4 19.5 H24.2" fill="none" stroke="${S}" stroke-width="${D}"/>
    <circle cx="13" cy="24.5" r="2.3" fill="${O}" stroke="${S}" stroke-width="${V}"/>
    <circle cx="22.2" cy="24.5" r="2.3" fill="${O}" stroke="${S}" stroke-width="${V}"/>
  `,soundOn:`
    <path d="M5.2 12.2 H10.2 L16.8 7 V25 L10.2 19.8 H5.2 Z" fill="${me}" stroke="${S}" stroke-width="${D}"/>
    <path d="M21 11.8 C23.2 14 23.2 18 21 20.2" fill="none" stroke="${we}" stroke-width="${D}"/>
    <path d="M24.6 8.8 C27.6 12.3 27.6 19.7 24.6 23.2" fill="none" stroke="${we}" stroke-width="${D}"/>
  `,soundOff:`
    <path d="M5.2 12.2 H10.2 L16.8 7 V25 L10.2 19.8 H5.2 Z" fill="${yr}" stroke="${S}" stroke-width="${D}"/>
    <path d="M21 12.5 L27 19.5 M27 12.5 L21 19.5" stroke="${Ue}" stroke-width="2.6"/>
  `,skip:`
    <polygon points="6,8 16.5,16 6,24" fill="${Ie}" stroke="${S}" stroke-width="${D}"/>
    <polygon points="15.5,8 26,16 15.5,24" fill="${O}" stroke="${S}" stroke-width="${D}"/>
  `,xray:`
    <rect x="4.5" y="6.5" width="23" height="19" rx="5" fill="${Q}" stroke="${S}" stroke-width="${D}"/>
    <circle cx="16" cy="16" r="5.8" fill="${fr}" stroke="${S}" stroke-width="${V}"/>
    <line x1="8.6" y1="16" x2="23.4" y2="16" stroke="${Q}" stroke-width="2.1"/>
    <circle cx="16" cy="16" r="2.2" fill="${O}" stroke="${S}" stroke-width="1.2"/>
  `,parcel:`
    <polygon points="16,5 26,10.5 16,16 6,10.5" fill="${mr}"/>
    <polygon points="6,10.5 16,16 16,27 6,21.5" fill="${pr}"/>
    <polygon points="16,16 26,10.5 26,21.5 16,27" fill="${$r}"/>
    <polygon points="9.5,8.58 12.5,6.92 22.5,12.42 22.5,17.92 19.5,19.58 19.5,14.08" fill="${O}"/>
    <polygon points="16,5 26,10.5 26,21.5 16,27 6,21.5 6,10.5" fill="none" stroke="${S}" stroke-width="${D}"/>
    <path d="M6 10.5 L16 16 L26 10.5 M16 16 V27" fill="none" stroke="${S}" stroke-width="${V}"/>
  `,museum:`
    <rect x="7" y="11" width="18" height="11.5" fill="${kr}"/>
    <polygon points="16,5 27.5,11 4.5,11" fill="${be}" stroke="${S}" stroke-width="${D}"/>
    <rect x="7" y="11" width="4.4" height="11.5" fill="${it}" stroke="${S}" stroke-width="${V}"/>
    <rect x="13.8" y="11" width="4.4" height="11.5" fill="${it}" stroke="${S}" stroke-width="${V}"/>
    <rect x="20.6" y="11" width="4.4" height="11.5" fill="${it}" stroke="${S}" stroke-width="${V}"/>
    <rect x="4.5" y="22.5" width="23" height="4.5" rx="2" fill="${Ie}" stroke="${S}" stroke-width="${D}"/>
  `,upgrade:`
    <path d="M16 5 L26 15 H21 V26 H11 V15 H6 Z" fill="${me}"/>
    <path d="M11 22 H21 V26 H11 Z" fill="${we}"/>
    <path d="M16 5 L26 15 H21 V26 H11 V15 H6 Z" fill="none" stroke="${S}" stroke-width="${D}"/>
  `,map:`
    <polygon points="5,7.8 12.2,5.6 12.2,23.8 5,26" fill="${me}"/>
    <polygon points="12.2,5.6 19.8,8.2 19.8,26.4 12.2,23.8" fill="${Q}"/>
    <polygon points="19.8,8.2 27,6 27,24.2 19.8,26.4" fill="${we}"/>
    <polygon points="5,7.8 12.2,5.6 19.8,8.2 27,6 27,24.2 19.8,26.4 12.2,23.8 5,26" fill="none" stroke="${S}" stroke-width="${D}"/>
    <line x1="12.2" y1="5.6" x2="12.2" y2="23.8" stroke="${S}" stroke-width="${V}"/>
    <line x1="19.8" y1="8.2" x2="19.8" y2="26.4" stroke="${S}" stroke-width="${V}"/>
    <circle cx="16" cy="14.8" r="3.6" fill="${Ue}" stroke="${S}" stroke-width="${V}"/>
  `,tap:`
    <path d="M9.5 11.2 C9.5 7.4 13 5 16.5 5.4" fill="none" stroke="${be}" stroke-width="2.3"/>
    <path d="M19.8 6.4 C21.8 7.5 22.8 9.4 22.6 11.6" fill="none" stroke="${be}" stroke-width="2.3"/>
    <path d="M12.5 13 V20.8 C12.5 24.2 14.8 26.5 18 26.5 H20.2 C22.8 26.5 24.5 24.5 24.5 21.4 V16.8 C24.5 15.2 22.8 14.8 22 15.8 V14.5 C22 13.1 20.2 13.1 19.5 14.4 V13.5 C19.5 12.2 17.6 12.2 17 13.5 V10.2 C17 8.4 12.5 8.4 12.5 10.2 Z" fill="${Et}" stroke="${S}" stroke-width="${D}"/>
  `,soundWave:`
    <path d="M5.5 12.2 H10.5 L16.8 7 V25 L10.5 19.8 H5.5 Z" fill="${O}" stroke="${S}" stroke-width="${D}"/>
    <path d="M21 11.8 C23.2 14 23.2 18 21 20.2" fill="none" stroke="${be}" stroke-width="${D}"/>
    <path d="M24.6 8.8 C27.6 12.3 27.6 19.7 24.6 23.2" fill="none" stroke="${Ie}" stroke-width="${D}"/>
  `,sparkle:`
    <path d="M16 4.5 L19.2 12.8 L27.5 16 L19.2 19.2 L16 27.5 L12.8 19.2 L4.5 16 L12.8 12.8 Z" fill="${O}" stroke="${S}" stroke-width="${D}"/>
  `,star:`
    <polygon points="16,4.8 19.4,11.8 27,12.8 21.5,18.2 22.8,25.8 16,22.1 9.2,25.8 10.5,18.2 5,12.8 12.6,11.8" fill="${O}" stroke="${S}" stroke-width="${D}"/>
  `,heart:`
    <path d="M16 26.2 C16 26.2 5.2 19.3 5.2 11.8 C5.2 7.8 8.3 5.5 11.6 5.5 C13.8 5.5 15.3 6.8 16 8.3 C16.7 6.8 18.2 5.5 20.4 5.5 C23.7 5.5 26.8 7.8 26.8 11.8 C26.8 19.3 16 26.2 16 26.2 Z" fill="${Pe}" stroke="${S}" stroke-width="${D}"/>
  `,trendUp:`
    <path d="M5.5 23.5 L12.5 15.8 L17 19 L25 10" fill="none" stroke="${S}" stroke-width="5.2"/>
    <polyline points="18.5,9.5 25.5,9.5 25.5,16.5" fill="none" stroke="${S}" stroke-width="5.2"/>
    <path d="M5.5 23.5 L12.5 15.8 L17 19 L25 10" fill="none" stroke="${me}" stroke-width="2.4"/>
    <polyline points="18.5,9.5 25.5,9.5 25.5,16.5" fill="none" stroke="${me}" stroke-width="2.4"/>
  `,mask:`
    <path d="M5 10.5 C9.8 6.8 22.2 6.8 27 10.5 C27 19.4 22.2 25.5 16 25.5 C9.8 25.5 5 19.4 5 10.5 Z" fill="${Dt}" stroke="${S}" stroke-width="${D}"/>
    <ellipse cx="11.6" cy="15" rx="3" ry="2" fill="${ve}" stroke="${S}" stroke-width="${V}"/>
    <ellipse cx="20.4" cy="15" rx="3" ry="2" fill="${ve}" stroke="${S}" stroke-width="${V}"/>
    <path d="M12.2 20.5 Q16 22.8 19.8 20.5" fill="none" stroke="${ve}" stroke-width="${V}"/>
  `,gavel:`
    <g transform="rotate(-32 16 15)">
      <rect x="8.2" y="6" width="15" height="8" rx="2.6" fill="${be}" stroke="${S}" stroke-width="${D}"/>
      <rect x="13.8" y="14" width="4.2" height="12.5" rx="2" fill="${it}" stroke="${S}" stroke-width="${V}"/>
    </g>
    <rect x="6" y="23.8" width="14.5" height="3.8" rx="1.8" fill="${O}" stroke="${S}" stroke-width="${D}"/>
  `,lock:`
    <path d="M10.8 14 V10.5 C10.8 6.8 21.2 6.8 21.2 10.5 V14" fill="none" stroke="${S}" stroke-width="2.4"/>
    <rect x="7" y="13.8" width="18" height="13" rx="3.5" fill="${O}" stroke="${S}" stroke-width="${D}"/>
    <circle cx="16" cy="20" r="2" fill="${S}"/>
  `,check:`
    <circle cx="16" cy="16" r="11.5" fill="${we}" stroke="${S}" stroke-width="${D}"/>
    <polyline points="10.5,16.4 14.3,20.2 21.8,12" fill="none" stroke="${ve}" stroke-width="2.8"/>
  `,clover:`
    <path d="M16 20 V27" stroke="${S}" stroke-width="${D}"/>
    <circle cx="12" cy="12" r="4.6" fill="${me}" stroke="${S}" stroke-width="${V}"/>
    <circle cx="20" cy="12" r="4.6" fill="${me}" stroke="${S}" stroke-width="${V}"/>
    <circle cx="12" cy="19" r="4.6" fill="${we}" stroke="${S}" stroke-width="${V}"/>
    <circle cx="20" cy="19" r="4.6" fill="${we}" stroke="${S}" stroke-width="${V}"/>
  `,bolt:`
    <polygon points="18,4.8 7.5,17.2 15,17.2 13.8,27.2 24.5,14.5 17,14.5" fill="${O}" stroke="${S}" stroke-width="${D}"/>
  `,manager:`
    <path d="M6 26.5 C7.2 19.6 11.2 17.8 16 17.8 C20.8 17.8 24.8 19.6 26 26.5 Z" fill="${Q}" stroke="${S}" stroke-width="${D}"/>
    <polygon points="16,18 14.2,22.8 16,25 17.8,22.8" fill="${be}" stroke="${S}" stroke-width="1.4"/>
    <circle cx="16" cy="11.2" r="5.8" fill="${Et}" stroke="${S}" stroke-width="${D}"/>
  `,sponge:`
    <g transform="rotate(-10 16 17)">
      <rect x="5" y="10.5" width="22" height="13.5" rx="4.2" fill="${O}"/>
      <path d="M5 19.5 H27 V20 C27 22.3 25.1 24 22.8 24 H9.2 C6.9 24 5 22.3 5 20 Z" fill="${we}"/>
      <rect x="5" y="10.5" width="22" height="13.5" rx="4.2" fill="none" stroke="${S}" stroke-width="${D}"/>
    </g>
    <circle cx="11.5" cy="15.8" r="1.5" fill="${Ne}"/>
    <circle cx="17.2" cy="14.2" r="1.4" fill="${Ne}"/>
    <circle cx="21" cy="17.2" r="1.5" fill="${Ne}"/>
    <circle cx="8.5" cy="7.2" r="2.2" fill="${Q}" stroke="${S}" stroke-width="${V}"/>
    <circle cx="23.5" cy="8" r="1.8" fill="${Q}" stroke="${S}" stroke-width="${V}"/>
  `,spray:`
    <path d="M12 13.5 H20 L21.5 26 C21.6 26.8 20.9 27.4 20 27.4 H12 C11.1 27.4 10.4 26.8 10.5 26 Z" fill="${Q}" stroke="${S}" stroke-width="${D}"/>
    <rect x="12.6" y="18.2" width="6.8" height="4.8" rx="1.4" fill="${tt}" stroke="${S}" stroke-width="1.5"/>
    <path d="M13.2 13.5 V9.5 H19.2 L20.8 11.4 H18.4 V13.5" fill="${O}" stroke="${S}" stroke-width="${V}"/>
    <path d="M13.2 10.5 H9.4" stroke="${S}" stroke-width="${D}"/>
    <circle cx="6.2" cy="8.2" r="1.5" fill="${Q}" stroke="${S}" stroke-width="1.4"/>
    <circle cx="5.2" cy="12.2" r="1.3" fill="${Q}" stroke="${S}" stroke-width="1.3"/>
    <circle cx="8.2" cy="6.2" r="1.2" fill="${O}"/>
  `,polisher:`
    <circle cx="16" cy="17.5" r="9.5" fill="${O}" stroke="${S}" stroke-width="${D}"/>
    <circle cx="16" cy="17.5" r="5.4" fill="${Pe}" stroke="${S}" stroke-width="${V}"/>
    <circle cx="16" cy="17.5" r="2" fill="${ve}"/>
    <rect x="12" y="5.5" width="8" height="4.6" rx="2.2" fill="${Q}" stroke="${S}" stroke-width="${V}"/>
    <path d="M25.5 7.5 L26.7 10.2 L29.4 11.4 L26.7 12.6 L25.5 15.3 L24.3 12.6 L21.6 11.4 L24.3 10.2 Z" fill="${O}" stroke="${S}" stroke-width="1.3"/>
  `,noAds:`
    <circle cx="16" cy="16" r="11.5" fill="${Pe}" stroke="${S}" stroke-width="${D}"/>
    <circle cx="16" cy="16" r="7.2" fill="${tt}" stroke="${S}" stroke-width="${V}"/>
    <line x1="10.8" y1="10.8" x2="21.2" y2="21.2" stroke="${Ue}" stroke-width="3"/>
  `,battery:`
    <rect x="5" y="8" width="19" height="16" rx="3.5" fill="${Q}" stroke="${S}" stroke-width="${D}"/>
    <rect x="24" y="12.5" width="3.2" height="7" rx="1.4" fill="${S}"/>
    <polygon points="15.5,10.2 10.8,16.4 14.5,16.4 13.5,21.8 18.6,15.4 15,15.4" fill="${O}" stroke="${S}" stroke-width="1.5"/>
  `,gadget:`
    <rect x="8" y="5.2" width="16" height="21.6" rx="3.8" fill="${Q}" stroke="${S}" stroke-width="${D}"/>
    <rect x="11" y="9" width="10" height="10.8" rx="2" fill="${ut}" stroke="${S}" stroke-width="${V}"/>
    <circle cx="16" cy="23.2" r="1.5" fill="${S}"/>
  `,retro:`
    <rect x="4.5" y="8" width="23" height="16" rx="3.8" fill="${Pe}" stroke="${S}" stroke-width="${D}"/>
    <rect x="8" y="11" width="16" height="10" rx="2" fill="${O}" stroke="${S}" stroke-width="${V}"/>
    <circle cx="12.2" cy="16" r="2.4" fill="${ut}"/>
    <circle cx="19.8" cy="16" r="2.4" fill="${ut}"/>
  `,antique:`
    <path d="M11.8 5.8 H20.2 L19 11.2 C23 14.2 24 20.8 20.2 26.2 H11.8 C8 20.8 9 14.2 13 11.2 Z" fill="${O}"/>
    <path d="M11 18 H21" stroke="${Ne}" stroke-width="2.4"/>
    <path d="M11.8 5.8 H20.2 L19 11.2 C23 14.2 24 20.8 20.2 26.2 H11.8 C8 20.8 9 14.2 13 11.2 Z" fill="none" stroke="${S}" stroke-width="${D}"/>
  `,luxury:`
    <polygon points="9.8,6.8 22.2,6.8 27,14 16,26 5,14" fill="${Dt}"/>
    <polygon points="11.8,7.4 20.2,7.4 18.2,13.6 13.8,13.6" fill="${gr}"/>
    <polygon points="9.8,6.8 22.2,6.8 27,14 16,26 5,14" fill="none" stroke="${S}" stroke-width="${D}"/>
    <polyline points="5,14 27,14" stroke="${S}" stroke-width="${V}"/>
  `,art:`
    <rect x="6" y="6" width="20" height="20" rx="3.8" fill="${Pe}" stroke="${S}" stroke-width="${D}"/>
    <rect x="9.8" y="9.8" width="12.4" height="12.4" fill="${tt}"/>
    <circle cx="13.5" cy="13.5" r="1.8" fill="${Ie}"/>
    <polygon points="9.8,22.2 15,16.2 18.8,19.2 22.2,16.8 22.2,22.2" fill="${Q}"/>
    <rect x="9.8" y="9.8" width="12.4" height="12.4" fill="none" stroke="${S}" stroke-width="${V}"/>
  `,secret:`
    <circle cx="16" cy="16" r="10" fill="${me}" stroke="${S}" stroke-width="${D}"/>
    <ellipse cx="16" cy="16" rx="12.6" ry="4" fill="none" stroke="${S}" stroke-width="4.2" transform="rotate(-22 16 16)"/>
    <ellipse cx="16" cy="16" rx="12.6" ry="4" fill="none" stroke="${O}" stroke-width="2" transform="rotate(-22 16 16)"/>
    <circle cx="13.5" cy="13.2" r="2.2" fill="${ve}"/>
  `,refresh:`
    <path d="M23.5 14 A8 8 0 1 0 22 21.2" fill="none" stroke="${S}" stroke-width="2.6"/>
    <polygon points="23.5,8 27,15.5 19.5,14.8" fill="${O}" stroke="${S}" stroke-width="${V}"/>
  `,cash:`
    <rect x="4.5" y="8" width="23" height="16" rx="3.6" fill="${me}" stroke="${S}" stroke-width="${D}"/>
    <circle cx="16" cy="16" r="4.2" fill="${O}" stroke="${S}" stroke-width="${V}"/>
  `,user:`
    <circle cx="16" cy="11" r="5" fill="${O}" stroke="${S}" stroke-width="${D}"/>
    <path d="M7 26.2 C8.2 19.8 12 18 16 18 C20 18 23.8 19.8 25 26.2 Z" fill="${Q}" stroke="${S}" stroke-width="${D}"/>
  `,shield:`
    <path d="M16 4.8 L25.5 8.5 V15.8 C25.5 21.6 21.4 25.5 16 27.4 C10.6 25.5 6.5 21.6 6.5 15.8 V8.5 Z" fill="${me}" stroke="${S}" stroke-width="${D}"/>
    <path d="M16 7.4 L23 10.2 V15.6 C23 19.8 20 22.8 16 24.4 C12 22.8 9 19.8 9 15.6 V10.2 Z" fill="${we}"/>
    <polyline points="12.2,16.2 14.9,19 20.2,13.4" fill="none" stroke="${ve}" stroke-width="2.6"/>
  `,compass:`
    <circle cx="16" cy="16" r="11.2" fill="${tt}" stroke="${S}" stroke-width="${D}"/>
    <circle cx="16" cy="16" r="8.2" fill="${Q}" opacity="0.28"/>
    <polygon points="21.5,10.5 18.2,18.2 14,14" fill="${Pe}" stroke="${S}" stroke-width="${V}"/>
    <polygon points="10.5,21.5 14,14 18.2,18.2" fill="${O}" stroke="${S}" stroke-width="${V}"/>
    <circle cx="16" cy="16" r="2" fill="${S}"/>
  `,ticket:`
    <path d="M5 10.5 C5 9.2 6 8.2 7.3 8.2 H24.7 C26 8.2 27 9.2 27 10.5 V13.4 A2.6 2.6 0 0 0 27 18.6 V21.5 C27 22.8 26 23.8 24.7 23.8 H7.3 C6 23.8 5 22.8 5 21.5 V18.6 A2.6 2.6 0 0 0 5 13.4 Z" fill="${O}" stroke="${S}" stroke-width="${D}"/>
    <line x1="11.5" y1="9.2" x2="11.5" y2="22.8" stroke="${Ne}" stroke-width="2" stroke-dasharray="2.5 2.5"/>
    <polygon points="19.5,11.8 20.8,14.5 23.8,14.9 21.6,17 22.1,20 19.5,18.6 16.9,20 17.4,17 15.2,14.9 18.2,14.5" fill="${be}" stroke="${S}" stroke-width="1.5"/>
  `,crown:`
    <path d="M5.5 22.5 L7.5 10.5 L12.5 15.5 L16 8 L19.5 15.5 L24.5 10.5 L26.5 22.5 Z" fill="${O}" stroke="${S}" stroke-width="${D}"/>
    <rect x="6" y="21.8" width="20" height="4.2" rx="1.8" fill="${be}" stroke="${S}" stroke-width="${D}"/>
    <circle cx="16" cy="18.2" r="2" fill="${Pe}" stroke="${S}" stroke-width="1.4"/>
  `,clock:`
    <circle cx="16" cy="16.5" r="10.8" fill="${O}" stroke="${S}" stroke-width="${D}"/>
    <circle cx="16" cy="16.5" r="7.8" fill="${ve}" stroke="${S}" stroke-width="${V}"/>
    <path d="M16 12 V16.8 L19.6 18.8" fill="none" stroke="${Ue}" stroke-width="2.4"/>
    <line x1="13" y1="4.5" x2="19" y2="4.5" stroke="${S}" stroke-width="2.4"/>
  `,close:`
    <path d="M9.5 9.5 L22.5 22.5 M22.5 9.5 L9.5 22.5" fill="none" stroke="${S}" stroke-width="3.2"/>
  `,arrowRight:`
    <path d="M5.5 12 H16.5 V7.2 L26.5 16 L16.5 24.8 V20 H5.5 Z" fill="${O}" stroke="${S}" stroke-width="${D}"/>
  `,arrowDown:`
    <path d="M12 5.5 H20 V16.5 H24.8 L16 26.5 L7.2 16.5 H12 Z" fill="${O}" stroke="${S}" stroke-width="${D}"/>
  `,arrowUp:`
    <path d="M16 5.5 L24.8 15.5 H20 V26.5 H12 V15.5 H7.2 Z" fill="${O}" stroke="${S}" stroke-width="${D}"/>
  `,rotateCw:`
    <path d="M23.5 14 A8 8 0 1 0 22 21.2" fill="none" stroke="${S}" stroke-width="2.6"/>
    <polygon points="23.5,8 27,15.5 19.5,14.8" fill="${O}" stroke="${S}" stroke-width="${V}"/>
  `,infinity:`
    <path d="M10.8 11.4 C7.5 11.4 5.5 13.5 5.5 16 C5.5 18.5 7.5 20.6 10.8 20.6 C14.4 20.6 17.6 11.4 21.2 11.4 C24.5 11.4 26.5 13.5 26.5 16 C26.5 18.5 24.5 20.6 21.2 20.6 C17.6 20.6 14.4 11.4 10.8 11.4 Z" fill="none" stroke="${S}" stroke-width="3"/>
  `,share:`
    <polygon points="27,6 5,14.5 13.5,18.2 22.8,10.8 16.2,20.5 22.2,26" fill="${Q}" stroke="${S}" stroke-width="${D}"/>
    <polygon points="13.5,18.2 15.2,25.5 19.2,22.2 16.2,20.5" fill="${Lt}" stroke="${S}" stroke-width="${V}"/>
  `},wr={parcel:`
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
  `};function J(e,t="md",i=""){const r=typeof t=="number"?t:ai[t],a=si[e];return`<svg class="ui-ico ${i}" width="${r}" height="${r}" viewBox="0 0 32 32" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${a}</g></svg>`}function ee(e,t="md",i=""){const r=typeof t=="number"?t:ai[t],a=wr[e]??si[e];return`<svg class="ui-ico ui-ico-mono ${i}" width="${r}" height="${r}" viewBox="0 0 32 32" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${a}</g></svg>`}const br=Date.UTC(2026,11,6),li="lpe_daily_parcel_v1",Rt=["suitcase","customs","safe"],Ht=["wax_sealed","inspected","dusty","no_address"],Sr={common:"⬜",rare:"🟦",epic:"🟪",legendary:"🟨",mythic:"🟥"};function Qe(e=new Date){const t=e.getUTCFullYear(),i=String(e.getUTCMonth()+1).padStart(2,"0"),r=String(e.getUTCDate()).padStart(2,"0");return`${t}-${i}-${r}`}function ni(e=Qe()){const t=e.split("-").map(Number);if(t.length!==3||t.some(r=>!Number.isFinite(r)))return 1;const i=Date.UTC(t[0],t[1]-1,t[2]);return Math.max(1,Math.floor((i-br)/864e5)+1)}function Cr(e){let t=2166136261;for(let i=0;i<e.length;i+=1)t^=e.charCodeAt(i),t=Math.imul(t,16777619)>>>0;return t||1}function Mr(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function kt(e,t,i){let r=Se.filter(o=>o.rarity===e&&!t.has(o.id));r.length===0&&(r=Se.filter(o=>!t.has(o.id)));const a=r[Math.floor(i()*r.length)]||Se[0];return t.add(a.id),a}function Tr(e){return{ru:`Посылка дня #${e}`,en:`Daily Box #${e}`,tr:`Günün Kolisi #${e}`,es:`Caja del día #${e}`,de:`Tagespaket #${e}`}}function vr(e=Qe()){const t=ni(e),i=Mr(Cr(`lost-parcels-daily:${e}`)),r=i()<.4?"common":"rare",a=i()<.45?"rare":"epic",o=i(),u=o<.52?"epic":o<.92?"legendary":"mythic",l=new Set,d=[kt(r,l,i),kt(a,l,i),kt(u,l,i)],n=d.map((h,s)=>{const y=s===2?!0:i()<.55;return{uid:`daily_${e}_${s}`,templateId:h.id,rarity:h.rarity,baseValue:h.baseValue,isDirty:y,isMystery:s===2&&(h.rarity==="legendary"||h.rarity==="mythic"),guaranteedStamp:s===2&&h.rarity==="mythic",restored:!1,restoreBonusPct:0,authenticStamp:!1,rarityUpgraded:!1}}),c=Number(n.reduce((h,s,y)=>h+(d[y]?.weightKg||1.2)+(s.isDirty?.1:0),.6).toFixed(1)),f=Rt[Math.floor(i()*Rt.length)]||"customs",w=Ht[Math.floor(i()*Ht.length)]||"wax_sealed",k=d[2]?.rattle||"mystery";return{uid:`daily_parcel_${e}`,tier:f,price:0,weightKg:c,stickerText:Tr(t),originCode:`DAY-${String(t).padStart(3,"0")}`,conditionId:w,rattle:k,isGoldenFree:!0,dailyChallengeDate:e,items:n,xrayRevealed:!1}}function Pr(e=Qe()){try{const t=localStorage.getItem(li);if(!t)return null;const i=JSON.parse(t);if(i&&i.date===e&&typeof i.num=="number"&&Array.isArray(i.rarities)&&typeof i.totalValue=="number")return{date:i.date,num:i.num,rarities:i.rarities,totalValue:Math.max(0,Math.round(i.totalValue)),donatedCount:typeof i.donatedCount=="number"?i.donatedCount:0}}catch{}return null}function Ar(e=Qe()){return Pr(e)!==null}function Br(e){const t=e.dailyChallengeDate||Qe(),i=ni(t),r=e.items.map(l=>l.rarity);let a=0,o=0;for(const l of e.items)l.soldPrice===0?(o+=1,a+=Math.round(l.baseValue)):typeof l.soldPrice=="number"&&l.soldPrice>0?a+=Math.round(l.soldPrice):a+=Math.round(l.baseValue);const u={date:t,num:i,rarities:r,totalValue:a,donatedCount:o};try{localStorage.setItem(li,JSON.stringify(u))}catch{}return u}function Fr(e){return e.map(t=>Sr[t]||"⬜").join(" ")}function Wo(e,t,i){const r=Fr(t.rarities);switch(e){case"ru":return`Lost Parcels #${t.num}
${r} · ${i}
Сегодня у всех одна посылка. Сможешь выторговать больше?`;case"tr":return`Lost Parcels #${t.num}
${r} · ${i}
Bugün herkes aynı koliyi açıyor. Rekorumu geçebilir misin?`;case"es":return`Lost Parcels #${t.num}
${r} · ${i}
Hoy todos abren la misma caja. Puedes superar mi trato?`;case"de":return`Lost Parcels #${t.num}
${r} · ${i}
Heute öffnen alle dasselbe Paket. Schaffst du mehr Gewinn?`;default:return`Lost Parcels #${t.num}
${r} · ${i}
Same mystery box for everyone today. Beat my deal:`}}const _t=Xt,Ct=0;let Gt=1;function di(e){return Gt+=1,`${e}_${Date.now().toString(36)}_${Gt}`}function hi(e){const t=Object.entries(e),i=t.reduce((a,[,o])=>a+Math.max(0,o),0);let r=Math.random()*i;for(const[a,o]of t)if(r-=Math.max(0,o),r<=0)return a;return t[0][0]}function Lr(e,t,i){const r=Math.max(0,e),a={common:56*Math.exp(-.48*r),rare:28+r*11,epic:11+r*13+r*r*2.2,legendary:3.8+r*7.2+r*r*2.6,mythic:.8+r*2.4+r*r*1.9};let o=hi(a);if(t){const u=he.indexOf(t);he.indexOf(o)<u&&(o=t)}if(i){const u=he.indexOf(i);he.indexOf(o)>u&&(o=i)}return o}function Dr(e,t,i,r){let a=Se.filter(u=>u.rarity===e);a.length===0&&(a=Se);const o=i;if(o>0&&Math.random()<o){const u=a.filter(l=>!t.has(l.id));if(u.length>0)return u[Math.floor(Math.random()*u.length)]}return a[Math.floor(Math.random()*a.length)]||Se[0]}function qe(e,t,i,r){let a=Lr(e,r?.minRarity,r?.maxRarity);r?.allowLuckyBump!==!1&&t.upgrades.luck>=10&&!r?.maxRarity&&(a==="common"||a==="rare")&&Math.random()<.12&&(a=$i(a));const o=Ni(t),u=Dr(a,i,o),l=r?.forceDirty!==void 0?r.forceDirty:Math.random()<.3,d=r?.allowMystery??!0,n=r?.forceMystery===!0?!0:d&&l&&he.indexOf(u.rarity)>=1&&Math.random()<.42;return{uid:di("itm"),templateId:u.id,rarity:u.rarity,baseValue:u.baseValue,isDirty:l,isMystery:n,guaranteedStamp:!!r?.guaranteedStamp,restored:!1,restoreBonusPct:0,authenticStamp:!1,rarityUpgraded:!1}}function ue(e,t){const i=typeof t=="string"?{forcedTier:t}:t??{},r=ce(e.currentLocation),a=new Set(e.collectionIds),o=e.parcelsOpened===0&&!i.forcedTier,u=o?Ct:pt(e),l=!i.forcedTier&&e.money<u,d=e.parcelsOpened===2&&!i.forcedTier&&!i.skipShowcase&&!l&&e.currentLocation==="garage"&&e.money>=100,n=e.parcelsOpened===4&&!i.forcedTier&&!i.skipShowcase&&!l&&e.currentLocation==="garage"&&e.money>=110;let c;o||l?c="cardboard":i.forcedTier?c=i.forcedTier:d?c="suitcase":n?c="customs":i.expressPity?c=r.order>=2?"safe":r.order===1?"customs":"suitcase":c=hi(r.parcelWeights);const f=Ce[c],w=e.upgrades.luck*.065,k=f.rarityBoost+r.rarityBonus+w,h=zi(e,c),s=e.parcelsOpened>=8&&!o&&!d&&!n&&!l&&!i.expressPity&&c!=="golden"&&Math.random()<h;let y=o?2:s?1:f.minItems+Math.floor(Math.random()*(f.maxItems-f.minItems+1));!o&&!s&&!l&&y<4&&Math.random()<Zi(e)&&(y+=1);const p=[];for(let Z=0;Z<y;Z++){if(o){p.push(qe(k,e,a,{minRarity:Z===0?"rare":void 0,maxRarity:Z===0?"rare":"common",forceDirty:Z===0,guaranteedStamp:Z===0,allowMystery:!1,allowLuckyBump:!1}));continue}if(d&&Z===0){p.push(qe(k,e,a,{minRarity:"rare",forceDirty:!0,forceMystery:!0}));continue}if(n&&Z===0){p.push(qe(k,e,a,{minRarity:"epic"}));continue}if(s){const oe=c==="safe"||c==="customs"?"rare":"common";p.push(qe(Math.max(0,k*.35),e,a,{maxRarity:oe,allowLuckyBump:!1}));continue}let j;Z===0&&(j=c==="golden"?"legendary":f.guaranteedRarity),p.push(qe(k,e,a,{minRarity:j}))}const m=[...p].sort((Z,j)=>he.indexOf(j.rarity)-he.indexOf(Z.rarity))[0],B=Ae[m.templateId],T=p.reduce((Z,j)=>{const oe=Ae[j.templateId];return Z+(oe?oe.weightKg:.6)},.35),g=B?gt.filter(Z=>Z.hintCollection===B.collection):[],F=g.length>0?g:gt,H=F[Math.floor(Math.random()*F.length)],M=c==="safe"?mt.filter(Z=>Z!=="inspected"):mt,P=M[Math.floor(Math.random()*M.length)],C=Jt(e),_=xt(e.currentLocation);let K=c==="golden"||l?0:Math.max(_t,Math.round(f.basePrice*r.costMultiplier*C*(.9+Math.random()*.2)));!o&&!l&&c===_&&e.money>=u&&K>e.money&&(K=Math.max(_t,e.money)),d&&K>e.money*.72&&(K=Math.max(90,Math.floor(e.money*.72))),n&&K>e.money*.65&&(K=Math.max(110,Math.floor(e.money*.65)));const te=l?0:o?Ct:K;let ie=0;if(!o&&!l&&e.upgrades.luck>=5&&Math.random()<.15){const Z=te>0?te:Math.round(f.basePrice*r.costMultiplier||320);ie=Math.max(25,Math.round(Z*(.24+Math.random()*.14)))}return{uid:di("pcl"),tier:c,price:te,weightKg:Math.round(T*10)/10,stickerText:H.text,originCode:H.originCode,conditionId:P,rattle:B?B.rattle:"rustle",isGoldenFree:c==="golden",hiddenStashCoins:ie,items:p,xrayRevealed:!1}}const Er="https://t.me/LostParcelsGameBot/play?startapp=invite",Rr="https://t.me/LostParcelsGameBot/play?startapp=ref_story",Ko="https://t.me/LostParcelsGameBot/play?startapp=ref_daily",Hr="https://danyaaguy.github.io/lost-parcels-tg/story-card.jpg",_r="@LostParcelsGameBot",zo=2,Vt=2,Zo=3,Mt="lpe_tg_share_day_v1",It="lpe_tg_invite_claimed_v1",Tt="lpe_tg_homescreen_v1";let Oe=null;function He(){return window.Telegram?.WebApp}function lt(e,t){if(!e)return!1;if(typeof e.isVersionAtLeast!="function")return!0;try{return e.isVersionAtLeast(t)}catch{return!1}}function ci(){const e=new Date,t=e.getFullYear(),i=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${t}-${i}-${r}`}function No(){try{return localStorage.getItem(Mt)!==ci()}catch{return!1}}function Uo(){try{const e=ci();return localStorage.getItem(Mt)===e?!1:(localStorage.setItem(Mt,e),!0)}catch{return!1}}function qo(){try{return localStorage.getItem(Tt)==="1"}catch{return!1}}function jo(){try{return localStorage.getItem(Tt)==="1"?!1:(localStorage.setItem(Tt,"1"),!0)}catch{return!1}}function Gr(){try{const t=He()?.initDataUnsafe?.start_param;if(typeof t=="string"&&t.trim())return t.trim();const i=new URLSearchParams(window.location.search).get("tgWebAppStartParam");if(i&&i.trim())return i.trim()}catch{}return""}function Vr(){try{const e=Gr();return!e||e!=="invite"&&!e.startsWith("ref_")||localStorage.getItem(It)==="1"?null:(localStorage.setItem(It,"1"),e.slice(0,48))}catch{return null}}function Xo(e){switch(e){case"ru":return"Открываю потерянные посылки в Lost Parcels. Заходи по ссылке, дадут +2 рентгена на старт:";case"tr":return"Lost Parcels oyununda kayıp kolileri açıyorum. Bu linkten girersen +2 Röntgen hediye:";case"es":return"Estoy abriendo paquetes perdidos en Lost Parcels. Entra por este enlace y recibe +2 Rayos X:";case"de":return"Ich öffne verlorene Pakete in Lost Parcels. Über den Link gibt es +2 Röntgen zum Start:";default:return"Been playing Lost Parcels in Telegram (opening lost packages and fixing finds). Use my link for +2 X-Ray scans:"}}function Yo(e,t,i,r){const a=r?`, ${r}`:"";switch(e){case"ru":return`Выбил «${t}» (${i}${a}) в Lost Parcels. Попробуй найти круче:`;case"tr":return`Lost Parcels'ta "${t}" (${i}${a}) buldum. Daha iyisini çıkarabilir misin?`;case"es":return`Saqué "${t}" (${i}${a}) en Lost Parcels. A ver si mejoras mi hallazgo:`;case"de":return`Ich habe "${t}" (${i}${a}) in Lost Parcels gefunden. Schaffst du mehr?`;default:return`Just unboxed "${t}" (${i}${a}) in Lost Parcels. See what you can find:`}}function Qo(e,t,i,r){if(t&&i){const a=r?`, ${r}`:"";switch(e){case"ru":return`Находка в Lost Parcels: «${t}» (${i}${a})`;case"tr":return`Lost Parcels buluntusu: "${t}" (${i}${a})`;case"es":return`Hallazgo en Lost Parcels: "${t}" (${i}${a})`;case"de":return`Fund in Lost Parcels: "${t}" (${i}${a})`;default:return`Unboxed "${t}" (${i}${a}) in Lost Parcels`}}switch(e){case"ru":return"Открываю потерянные посылки и продаю находки на аукционе в Lost Parcels";case"tr":return"Lost Parcels oyununda kayıp kolileri açıp müzayedede satıyorum";case"es":return"Abriendo paquetes perdidos y vendiendo hallazgos en Lost Parcels";case"de":return"Öffne verlorene Pakete und verkaufe Funde in Lost Parcels";default:return"Opening unclaimed parcels and auctioning rare finds in Lost Parcels"}}function Jo(e,t=Er){const i=`https://t.me/share/url?url=${encodeURIComponent(t)}&text=${encodeURIComponent(e)}`;try{const r=He();return typeof r?.openTelegramLink=="function"?(r.openTelegramLink(i),!0):(window.open(i,"_blank","noopener,noreferrer"),!0)}catch{return!1}}function xo(){try{const e=He();return typeof e?.shareToStory=="function"&&lt(e,"7.8")}catch{return!1}}function ea(e,t){try{const i=He();if(typeof i?.shareToStory!="function"||!lt(i,"7.8"))return!1;const r=i.initDataUnsafe?.user?.is_premium===!0,a={};if(r)a.text=e.slice(0,2048),a.widget_link={url:Rr,name:(t.trim()||"Play Lost Parcels").slice(0,48)};else{const o=` ${_r}`,u=Math.max(0,200-o.length);a.text=`${e.slice(0,u).trimEnd()}${o}`}return i.shareToStory(Hr,a),!0}catch{return!1}}function Ir(){try{const e=He();return typeof e?.addToHomeScreen=="function"&&lt(e,"8.0")}catch{return!1}}function ta(e){try{const t=He();if(!Ir()){e("unsupported");return}if(typeof t?.checkHomeScreenStatus=="function"){t.checkHomeScreenStatus(i=>{e(i||"unknown")});return}e("unknown")}catch{e("unknown")}}function ia(e){try{const t=He();if(typeof t?.addToHomeScreen!="function"||!lt(t,"8.0"))return!1;if(typeof t.offEvent=="function"&&Oe&&(t.offEvent("homeScreenAdded",Oe),Oe=null),typeof t.onEvent=="function"){const i=()=>{typeof t.offEvent=="function"&&t.offEvent("homeScreenAdded",i),Oe===i&&(Oe=null),e()};Oe=i,t.onEvent("homeScreenAdded",i)}return t.addToHomeScreen(),!0}catch{return!1}}const Or=["no_ads","unlimited_xray","vip_pass","master_pass","tycoon_bundle"];new Set(Or);function Ot(e){const t=e.replace("#",""),i=t.length===3?t.split("").map(a=>a+a).join(""):t,r=Number.parseInt(i,16);return Number.isNaN(r)?[128,128,128]:[r>>16&255,r>>8&255,r&255]}function Wr(e,t,i){const r=a=>Math.max(0,Math.min(255,Math.round(a)));return"#"+[r(e),r(t),r(i)].map(a=>a.toString(16).padStart(2,"0")).join("")}function rt(e,t,i){const[r,a,o]=Ot(e),[u,l,d]=Ot(t);return Wr(r+(u-r)*i,a+(l-a)*i,o+(d-o)*i)}function Kr(e,t){if(t)return{xray:!0,c1:"#45CCFF",c1Hi:"#B8ECFF",c1Sh:"#0A85D1",c2:"#0B96EA",c2Hi:"#7CD9FF",c2Sh:"#074C82",ink:"#A5E3FF",sw:2.8,swM:2,swS:1.4,hi:"#E0F6FF",cream:"#7CD9FF",creamSh:"#1E8ED1",dark:"#063357",darkHi:"#0D558A",metal:"#5BD1FF",metalHi:"#C7F0FF",metalSh:"#0C74B5",gold:"#7AD9FF",goldHi:"#D4F4FF",goldMid:"#3BBFF5",goldSh:"#0A6BA8",wood:"#2AAAE8",woodHi:"#74D6FF",woodSh:"#0B5A91",ruby:"#7AD9FF",rubyHi:"#D4F4FF",rubySh:"#1888CC",emerald:"#7AD9FF",emeraldHi:"#D4F4FF",emeraldSh:"#127AB8",sky:"#66D4FF",skyHi:"#D4F4FF",skySh:"#0D79BD",glass:"rgba(186, 236, 255, 0.45)"};const i=e.accent,r=e.accent2;return{xray:!1,c1:i,c1Hi:rt(i,"#FFFDF6",.42),c1Sh:rt(i,"#2B1B12",.28),c2:r,c2Hi:rt(r,"#FFFDF6",.36),c2Sh:rt(r,"#2B1B12",.32),ink:"#2B1B12",sw:3.4,swM:2.3,swS:1.7,hi:"#FFFDF6",cream:"#FFF6E3",creamSh:"#E7D3B0",dark:"#251D2B",darkHi:"#42364D",metal:"#D7E0EA",metalHi:"#FFFDF6",metalSh:"#94A3B8",gold:"#FFE44D",goldHi:"#FFF6AC",goldMid:"#FFAD14",goldSh:"#CC7206",wood:"#C97538",woodHi:"#E8A062",woodSh:"#8B4519",ruby:"#F43F5E",rubyHi:"#FF9AB0",rubySh:"#B31939",emerald:"#1CC968",emeraldHi:"#85F5B4",emeraldSh:"#0E8540",sky:"#38BDF8",skyHi:"#B3EAFF",skySh:"#0B7CC4",glass:"rgba(255, 253, 246, 0.55)"}}function q(e,t,i,r){if(r.xray)return"";const a=i*.28;return`<path d="M${e} ${t-i} L${e+a} ${t-a} L${e+i} ${t} L${e+a} ${t+a} L${e} ${t+i} L${e-a} ${t+a} L${e-i} ${t} L${e-a} ${t-a} Z" fill="${r.hi}" stroke="${r.ink}" stroke-width="1.3"/>`}const zr={art_sketch:e=>`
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
  `},Zr={a_key:e=>`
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
  `,a_compass:e=>`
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
  `},Nr={g_powerbank:e=>`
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
  `},Ur={l_shades:e=>`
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
  `},qr={r_cassette:e=>`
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
  `},jr={s_cipher:e=>`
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
  `},Wt={...Nr,...qr,...Zr,...Ur,...zr,...jr};function Xr(e,t){const i=!!t?.xray,r=Kr(e,i),o=(Wt[e.id]??Wt.s_blackbox)(r);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" ${t?.size?`width="${t.size}" height="${t.size}"`:""}><g stroke-linejoin="round" stroke-linecap="round"${i?' fill-opacity="0.46"':""}>${o}</g></svg>`}const ke="#2B1B12";function Yr(e){switch(e){case"garage":return{deckTop:"#4A403A",deckBottom:"#61544B",backRailFill:"#E8DCC8",chassisTop:"#56473F",chassisBottom:"#332823",bumperMode:"gold",legFill:"#6B5240",legHighlight:"#8A6B54",rollerFill:"#FFF3D6",rollerSpoke:"#7A685C",rollerHub:"#FF8C1A",lcdBezel:"#5E4F46",lcdTextActive:"#42E879"};case"pickup":return{deckTop:"#3A4754",deckBottom:"#4E6070",backRailFill:"#EAF5FC",chassisTop:"#365878",chassisBottom:"#21384F",bumperMode:"sky",legFill:"#C5D8E8",legHighlight:"#E6F2FA",legAccent:"#0A92E6",rollerFill:"#F4FAFF",rollerSpoke:"#6E8CA6",rollerHub:"#38BDF8",lcdBezel:"#40607D",lcdTextActive:"#5EEAD4"};case"customs":return{deckTop:"#323A4A",deckBottom:"#465166",backRailFill:"#CBD5E1",chassisTop:"#374258",chassisBottom:"#1F2636",bumperMode:"hazard",legFill:"#4C5A70",legHighlight:"#6B7C96",legAccent:"#F59E0B",rollerFill:"#E2E8F0",rollerSpoke:"#52627A",rollerHub:"#FACC15",lcdBezel:"#435068",lcdTextActive:"#A3E635"};case"auction_house":return{deckTop:"#4D2136",deckBottom:"#692E4A",backRailFill:"#F6DFAD",chassisTop:"#632642",chassisBottom:"#3B1226",bumperMode:"brass",legFill:"#5E243B",legHighlight:"#7D3552",legAccent:"#F2C96B",rollerFill:"#FFF1CC",rollerSpoke:"#9C7338",rollerHub:"#F59E0B",lcdBezel:"#6B2E48",lcdTextActive:"#FDE047"};case"secret_vault":return{deckTop:"#1D332E",deckBottom:"#2A4A42",backRailFill:"#86B8A8",chassisTop:"#213F38",chassisBottom:"#112420",bumperMode:"neon",legFill:"#2F4D46",legHighlight:"#487066",legAccent:"#34D399",rollerFill:"#D1FAE5",rollerSpoke:"#2C6355",rollerHub:"#10B981",lcdBezel:"#274A41",lcdTextActive:"#34D399",underGlow:"rgba(52, 211, 153, 0.34)"}}}function I(e,t,i,r,a,o){const u=Math.max(0,Math.min(o,r/2,a/2));e.beginPath(),e.moveTo(t+u,i),e.arcTo(t+r,i,t+r,i+a,u),e.arcTo(t+r,i+a,t,i+a,u),e.arcTo(t,i+a,t,i,u),e.arcTo(t,i,t+r,i,u),e.closePath()}class Qr{constructor(){b(this,"cacheCanvas",null);b(this,"cacheKey","")}invalidate(){this.cacheKey=""}draw(t,i,r,a,o,u,l){const d=Math.round(r),n=Math.round(a),c=Math.round(u),f=Math.round(l),w=`${i}|${hr()}|${d}|${n}|${o}|${c}|${f}`;if(!this.cacheCanvas||this.cacheKey!==w){this.cacheCanvas=this.cacheCanvas||document.createElement("canvas"),this.cacheCanvas.width=Math.max(1,Math.round(d*o)),this.cacheCanvas.height=Math.max(1,Math.round(n*o));const k=this.cacheCanvas.getContext("2d");k&&(k.save(),k.scale(o,o),k.clearRect(0,0,d,n),Jr(k,i,d,n,c,f),k.restore()),this.cacheKey=w}t.drawImage(this.cacheCanvas,0,0,r,a)}}function Jr(e,t,i,r,a,o){switch(e.save(),e.lineJoin="round",e.lineCap="round",t){case"garage":xr(e,i,r,a,o);break;case"pickup":eo(e,i,r,a,o);break;case"customs":to(e,i,r,a,o);break;case"auction_house":io(e,i,r,a,o);break;case"secret_vault":ro(e,i,r,a,o);break}const u=e.createRadialGradient(i/2,a*.56,Math.min(i,a)*.28,i/2,a*.54,Math.max(i,r)*.78);u.addColorStop(0,"rgba(0, 0, 0, 0)"),u.addColorStop(1,t==="secret_vault"||t==="auction_house"?"rgba(18, 10, 14, 0.24)":"rgba(43, 27, 18, 0.14)"),e.fillStyle=u,e.fillRect(0,0,i,r),e.restore()}function xr(e,t,i,r,a){const o="#6E4528",u="rgba(72, 40, 20, 0.44)",l=e.createLinearGradient(0,0,0,r);l.addColorStop(0,"#D7B98E"),l.addColorStop(.58,"#CEAB7C"),l.addColorStop(1,"#BE9666"),e.fillStyle=l,e.fillRect(0,0,t,r),e.fillStyle="rgba(255, 248, 232, 0.08)";for(let v=18;v<t;v+=46)e.fillRect(v,0,20,r);const d=Math.round(r*.58),n=r-d;e.fillStyle="#A65B3B",e.fillRect(0,d,t,n);const c=16,f=36,w=["#C4754F","#BA6B45","#CD8059","#B2633E"];for(let v=0;d+v*c<r;v++){const G=d+v*c,E=v%2*(f*.5);for(let z=-1;z*f+E<t+f;z++){const Y=z*f+E;e.fillStyle=w[Math.abs(z*3+v*5)%w.length],e.fillRect(Y+1.4,G+1.4,f-2.8,c-2.8)}}e.fillStyle="rgba(54, 28, 14, 0.18)",e.fillRect(0,d+3,t,5),e.fillStyle="#865330",e.fillRect(0,d-7,t,9),e.fillStyle="#B0764B",e.fillRect(0,d-7,t,3),e.fillStyle=u,e.fillRect(0,d-7,t,1.8),e.fillRect(0,d+2,t,1.8);const k=Math.min(322,Math.max(210,t*.58)),h=(t-k)/2,s=Math.max(54,r*.19),y=r-s,p=Math.min(72,Math.max(44,y*.25)),m=s+p,B=r-m;e.fillStyle="#8E5832",e.strokeStyle=o,e.lineWidth=2.4,I(e,h-11,s-9,k+22,y+12,7),e.fill(),e.stroke(),e.save(),e.beginPath(),e.rect(h,s,k,y),e.clip();const T=e.createLinearGradient(0,m,0,r);T.addColorStop(0,"#D4EEFF"),T.addColorStop(.48,"#EEF8FF"),T.addColorStop(.76,"#FFF7DF"),T.addColorStop(1,"#F3E7CC"),e.fillStyle=T,e.fillRect(h,s,k,y),e.fillStyle="rgba(255, 255, 255, 0.88)";const g=m+B*.22;e.beginPath(),e.arc(h+k*.24,g,15,0,Math.PI*2),e.arc(h+k*.31,g-5,19,0,Math.PI*2),e.arc(h+k*.39,g,14,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(h+k*.72,g+8,12,0,Math.PI*2),e.arc(h+k*.78,g+4,15,0,Math.PI*2),e.arc(h+k*.84,g+9,11,0,Math.PI*2),e.fill();const F=m+B*.74;e.fillStyle="#BFE0A4",e.beginPath(),e.moveTo(h-10,r),e.lineTo(h-10,F-12),e.quadraticCurveTo(h+k*.28,F-38,h+k*.56,F-16),e.quadraticCurveTo(h+k*.82,F-34,h+k+10,F-10),e.lineTo(h+k+10,r),e.closePath(),e.fill(),e.fillStyle="#CFE9B3",e.beginPath(),e.moveTo(h-10,r),e.lineTo(h-10,F+2),e.quadraticCurveTo(h+k*.45,F-16,h+k+10,F+4),e.lineTo(h+k+10,r),e.closePath(),e.fill();const H=m+B*.78,M=(v,G,E,z,Y)=>{e.fillStyle="#A68360",e.fillRect(v-E*.16,G-E*.2,E*.32,E*.72),e.fillStyle=z,e.beginPath(),e.arc(v-E*.45,G-E*.3,E*.68,0,Math.PI*2),e.arc(v+E*.45,G-E*.26,E*.64,0,Math.PI*2),e.fill(),e.fillStyle=Y,e.beginPath(),e.arc(v,G-E*.7,E*.76,0,Math.PI*2),e.fill()},P=(v,G,E,z,Y)=>{e.fillStyle="#FFF8E8",e.strokeStyle="rgba(130, 102, 74, 0.48)",e.lineWidth=1.5,I(e,v,G-z,E,z,3),e.fill(),e.stroke(),e.fillStyle=Y,e.beginPath(),e.moveTo(v-6,G-z+2),e.lineTo(v+E/2,G-z-z*.52),e.lineTo(v+E+6,G-z+2),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#C9E9FA",e.fillRect(v+E*.2,G-z*.68,E*.22,z*.32),e.fillRect(v+E*.58,G-z*.68,E*.22,z*.32)};M(h+k*.08,H-6,17,"#89C474","#9FD687"),P(h+k*.14,H-2,Math.min(54,k*.18),32,"#E69B6A"),M(h+k*.36,H-4,14,"#7FB96A","#94CC7D"),P(h+k*.72,H-2,Math.min(50,k*.17),30,"#82B5D9"),M(h+k*.92,H-7,18,"#85BF70","#9BD484");const C=H-8,_=22;e.fillStyle="#EFE2C6",e.strokeStyle="rgba(138, 108, 76, 0.38)",e.lineWidth=1.2;for(let v=h-2;v<h+k+4;v+=14)e.beginPath(),e.moveTo(v,C+_),e.lineTo(v,C+4),e.lineTo(v+5.5,C),e.lineTo(v+11,C+4),e.lineTo(v+11,C+_),e.closePath(),e.fill(),e.stroke();e.fillStyle="#E0CFAF",e.fillRect(h,C+8,k,3.5),e.fillRect(h,C+16,k,3.5);const K=C+_-2,te=e.createLinearGradient(0,K,0,r);te.addColorStop(0,"#EFE4CA"),te.addColorStop(1,"#DFD2B6"),e.fillStyle=te,e.fillRect(h,K,k,r-K);const ie=e.createRadialGradient(t/2,m+B*.56,18,t/2,m+B*.54,k*.62);ie.addColorStop(0,"rgba(255, 252, 240, 0.36)"),ie.addColorStop(1,"rgba(255, 252, 240, 0.08)"),e.fillStyle=ie,e.fillRect(h,m,k,B),e.fillStyle="#6D7682",e.fillRect(h,s,5.5,y),e.fillRect(h+k-5.5,s,5.5,y);const Z=e.createLinearGradient(0,m,0,m+20);Z.addColorStop(0,"rgba(43, 27, 18, 0.28)"),Z.addColorStop(1,"rgba(43, 27, 18, 0)"),e.fillStyle=Z,e.fillRect(h,m,k,20);const j=e.createLinearGradient(0,s,0,m);j.addColorStop(0,"#D9C8AA"),j.addColorStop(.55,"#EFE2C9"),j.addColorStop(1,"#DFCEB0"),e.fillStyle=j,e.fillRect(h,s,k,p);const oe=Math.max(15,p/3.2);for(let v=s+oe;v<m-6;v+=oe)e.fillStyle="rgba(110, 69, 40, 0.24)",e.fillRect(h+5,v,k-10,2.4),e.fillStyle="rgba(255, 252, 242, 0.5)",e.fillRect(h+5,v+2.4,k-10,1.8);e.fillStyle="#4A382E",e.fillRect(h,m-6,k,6),e.fillStyle="#8F9AA6",e.strokeStyle=o,e.lineWidth=1.6,I(e,t/2-18,m-13,36,7,3),e.fill(),e.stroke();const Te=e.createLinearGradient(0,s,0,s+14);Te.addColorStop(0,"rgba(54, 28, 14, 0.28)"),Te.addColorStop(1,"rgba(54, 28, 14, 0)"),e.fillStyle=Te,e.fillRect(h,s,k,14),e.restore(),e.strokeStyle=o,e.lineWidth=2.4,e.strokeRect(h,s,k,y);const X=Math.min(14,Math.max(9,t*.026)),x=15;e.fillStyle="#7D4B28",e.strokeStyle="#532F16",e.lineWidth=2,e.fillRect(0,x-2,X,r-x+2),e.strokeRect(0,x-2,X,r-x+2),e.fillRect(t-X,x-2,X,r-x+2),e.strokeRect(t-X,x-2,X,r-x+2);const Be=Math.min(54,Math.max(32,h-X+10));if(Be>=28)for(const v of[-1,1])e.save(),v===1&&(e.translate(t,0),e.scale(-1,1)),e.fillStyle="#8F5A34",e.strokeStyle="#532F16",e.lineWidth=2,e.beginPath(),e.moveTo(X,x+Be),e.lineTo(X+Be,x),e.lineTo(X+Be-14,x),e.lineTo(X,x+Be-14),e.closePath(),e.fill(),e.stroke(),e.restore();e.fillStyle="#7D4B28",e.fillRect(0,0,t,x),e.fillStyle="#A36B42",e.fillRect(0,2,t,4),e.fillStyle="#532F16",e.fillRect(0,x-2.5,t,2.5);const Ze=h-11-X,ye=t-(h+k+11)-X;if(Ze>=46&&r>140){const v=Math.min(98,Ze-10),G=Math.min(114,Math.max(70,d-76)),E=X+Math.max(5,(Ze-v)*.5),z=Math.max(66,Math.min(d-G-16,r*.22));e.fillStyle="rgba(54, 28, 14, 0.16)",I(e,E+4,z+5,v,G,7),e.fill(),e.fillStyle="#99653D",e.strokeStyle=o,e.lineWidth=2.1,I(e,E,z,v,G,7),e.fill(),e.stroke(),e.fillStyle="#DBB080",I(e,E+4.5,z+4.5,v-9,G-9,4),e.fill(),e.fillStyle="rgba(92, 56, 30, 0.28)";for(let se=E+12;se<E+v-8;se+=12)for(let ge=z+12;ge<z+G-8;ge+=12)e.beginPath(),e.arc(se,ge,1.35,0,Math.PI*2),e.fill();const Y=E+v*.27,fe=E+v*.55,_e=E+v*.8,de=z+15,Fe=Math.min(68,G-30);e.strokeStyle="#536270",e.lineWidth=6.2,e.beginPath(),e.moveTo(Y,de+9),e.lineTo(Y,de+Fe-6),e.stroke(),e.fillStyle="#536270",e.beginPath(),e.arc(Y,de+8,7.8,.35,Math.PI*2-.35),e.fill(),e.fillStyle="#DBB080",e.beginPath(),e.arc(Y,de+4.5,3.6,0,Math.PI*2),e.fill();const ae=Math.max(20,Fe*.38);if(e.fillStyle="#EE7A2E",I(e,fe-5,de+2,10,ae,4),e.fill(),e.strokeStyle=o,e.lineWidth=1.6,e.stroke(),e.strokeStyle="#536270",e.lineWidth=3.4,e.beginPath(),e.moveTo(fe,de+2+ae),e.lineTo(fe,de+Fe-2),e.stroke(),v>=62&&(e.fillStyle="#F7CD46",I(e,_e-5.5,de+10,11,Math.max(24,Fe*.46),4),e.fill(),e.strokeStyle=o,e.lineWidth=1.6,e.stroke(),e.fillStyle="#536270",e.fillRect(_e-2.2,de+16,4.4,9)),r-d>82){const se=d+Math.min(54,(r-d)*.42);e.fillStyle="rgba(54, 28, 14, 0.18)",e.fillRect(E+2,se+7,v-4,4),e.fillStyle="#9E683E",e.strokeStyle=o,e.lineWidth=1.9,I(e,E,se,v,8,2.5),e.fill(),e.stroke();const ge=Math.min(26,v*.34),Ge=30;e.fillStyle="#5BA2C4",e.strokeStyle=o,e.lineWidth=1.9,I(e,E+6,se-Ge,ge,Ge,4),e.fill(),e.stroke(),e.fillStyle="#E8F6FC",e.fillRect(E+8,se-Ge+9,ge-4,9);const nt=Math.min(36,v-ge-16);nt>=18&&ze(e,E+v-nt-5,se-24,nt,24,"#E0AC76","#FFE44D",o)}}if(ye>=46&&r>140){const v=Math.min(104,ye-10),G=t-X-Math.max(5,(ye-v)*.5)-v,E=Math.max(d-10,r*.54),z=r-E,Y=Math.max(96,Math.min(E-52,r*.34));if(E-Y>=46){e.fillStyle="rgba(54, 28, 14, 0.16)",e.fillRect(G+2,Y+7,v-4,4),e.fillStyle="#9E683E",e.strokeStyle=o,e.lineWidth=1.9,I(e,G,Y,v,8,2.5),e.fill(),e.stroke();const ae=Math.min(11.5,v*.135),se=Math.min(44,Math.max(22,v-ae*2-18));ze(e,G+6,Y-28,se,28,"#DFAA75","#F7D75C",o);const ge=G+v-ae-6,Ge=Y-ae-1;e.beginPath(),e.arc(ge,Ge,ae,0,Math.PI*2),e.fillStyle="#F7D75C",e.fill(),e.strokeStyle=o,e.lineWidth=1.9,e.stroke(),e.beginPath(),e.arc(ge,Ge,ae*.44,0,Math.PI*2),e.fillStyle="#D7B98E",e.fill(),e.stroke()}e.fillStyle="rgba(54, 28, 14, 0.2)",I(e,G+4,E+4,v,z,5),e.fill();const fe=e.createLinearGradient(G,E,G+v,E);fe.addColorStop(0,"#DE5252"),fe.addColorStop(.75,"#CA3F3F"),fe.addColorStop(1,"#B33232"),e.fillStyle=fe,e.strokeStyle="#5E2020",e.lineWidth=2.1,I(e,G,E,v,z+6,5),e.fill(),e.stroke(),e.fillStyle="#D9A773",e.strokeStyle=o,e.lineWidth=2,I(e,G-3,E-5,v+6,9,3),e.fill(),e.stroke();const _e=E+11,de=Math.max(24,(z-16)/4);for(let ae=_e;ae<r-14;ae+=de){const se=Math.min(20,de-6);e.fillStyle="#B83636",e.strokeStyle="#6B2424",e.lineWidth=1.5,I(e,G+7,ae,v-14,se,2.5),e.fill(),e.stroke(),e.fillStyle="#F2EFE9",I(e,G+v*.28,ae+4,v*.44,4,2),e.fill()}const Fe=Math.min(46,v*.56);ze(e,G+(v-Fe)/2,E-31,Fe,26,"#E09A6D","#EF7B88",o)}const R=i-a;if(R>4){const v=e.createLinearGradient(0,a,0,i);v.addColorStop(0,"#AEA196"),v.addColorStop(.32,"#C4B7AA"),v.addColorStop(1,"#ACA092"),e.fillStyle=v,e.fillRect(0,a,t,R);const G=e.createLinearGradient(0,a,0,i);G.addColorStop(0,"rgba(255, 246, 206, 0.36)"),G.addColorStop(1,"rgba(255, 246, 206, 0.14)"),e.fillStyle=G,e.beginPath(),e.moveTo(h+6,a),e.lineTo(h+k-6,a),e.lineTo(Math.min(t-8,h+k+42),i),e.lineTo(Math.max(8,h-42),i),e.closePath(),e.fill(),e.strokeStyle="rgba(72, 44, 24, 0.14)",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,a+R*.36),e.lineTo(t,a+R*.36),e.moveTo(t*.32,a),e.lineTo(t*.24,i),e.moveTo(t*.68,a),e.lineTo(t*.76,i),e.stroke();const E=e.createLinearGradient(0,a,0,a+Math.min(24,R*.5));E.addColorStop(0,"rgba(43, 27, 18, 0.24)"),E.addColorStop(1,"rgba(43, 27, 18, 0)"),e.fillStyle=E,e.fillRect(0,a,t,Math.min(24,R*.5))}}function eo(e,t,i,r,a){const o="#4C7A9C",u=e.createLinearGradient(0,0,0,r);u.addColorStop(0,"#E3F3FC"),u.addColorStop(.6,"#CFEAF9"),u.addColorStop(1,"#BADFF4"),e.fillStyle=u,e.fillRect(0,0,t,r),e.fillStyle="rgba(255, 255, 255, 0.22)";for(let B=24;B<t;B+=64)e.fillRect(B,0,2,r);const l=Math.round(r*.74);e.fillStyle="#EEF7FC",e.fillRect(0,l,t,r-l),e.fillStyle="#D6A46E",e.fillRect(0,l-5,t,6),e.fillStyle="rgba(76, 122, 156, 0.35)",e.fillRect(0,l-5,t,1.5),e.fillRect(0,l+1,t,1.4);const d=Math.min(326,Math.max(206,t*.59)),n=(t-d)/2,c=Math.max(66,r*.2),f=Math.max(96,l-c-6);e.fillStyle="#0A92E6",e.strokeStyle=o,e.lineWidth=2.2,I(e,n-8,c-27,d+16,28,7),e.fill(),e.stroke(),e.fillStyle="rgba(255, 255, 255, 0.24)",e.fillRect(n+4,c-24,d-8,6),ze(e,n+6,c-21,18,15,"#F2B46E","#FFE44D",o),e.fillStyle="#FFFDF6",e.font="900 12.5px ui-rounded, system-ui, sans-serif",e.textAlign="right",e.textBaseline="middle",e.fillText("№ 07",n+d-6,c-13),e.save(),I(e,n,c,d,f,5),e.clip();const w=e.createLinearGradient(0,c,0,c+f);w.addColorStop(0,"#F0FAFF"),w.addColorStop(.65,"#CEECFD"),w.addColorStop(1,"#BCE2FA"),e.fillStyle=w,e.fillRect(n,c,d,f),e.fillStyle="rgba(255, 255, 255, 0.85)",e.beginPath(),e.arc(n+d*.28,c+f*.26,12,0,Math.PI*2),e.arc(n+d*.34,c+f*.23,15,0,Math.PI*2),e.arc(n+d*.41,c+f*.27,11,0,Math.PI*2),e.fill();const k=c+f,h=[[.02,.16,.42,"#B6D9EE"],[.16,.15,.56,"#A3CEEA"],[.3,.18,.36,"#BCE0F4"],[.48,.16,.48,"#A6D1EC"],[.64,.19,.6,"#96C5E5"],[.82,.18,.4,"#B2D7EE"]];for(const[B,T,g,F]of h){const H=n+d*B,M=d*T,P=f*g;e.fillStyle=F,e.fillRect(H,k-P,M,P),e.fillStyle="rgba(255, 253, 245, 0.55)";for(let C=k-P+7;C<k-12;C+=11)for(let _=H+5;_<H+M-7;_+=9)e.fillRect(_,C,4,5)}e.fillStyle="#9AD5BC";for(const B of[.1,.22,.72,.88])e.beginPath(),e.arc(n+d*B,k-4,14,0,Math.PI*2),e.fill();e.fillStyle="rgba(255, 255, 255, 0.34)",e.beginPath(),e.moveTo(n+d*.14,c),e.lineTo(n+d*.26,c),e.lineTo(n+d*.06,c+f),e.lineTo(n-d*.04,c+f),e.closePath(),e.fill(),e.beginPath(),e.moveTo(n+d*.31,c),e.lineTo(n+d*.36,c),e.lineTo(n+d*.16,c+f),e.lineTo(n+d*.11,c+f),e.closePath(),e.fill(),e.strokeStyle="rgba(76, 122, 156, 0.45)",e.lineWidth=2.4,e.beginPath(),e.moveTo(n+d*.33,c),e.lineTo(n+d*.33,c+f),e.moveTo(n+d*.67,c),e.lineTo(n+d*.67,c+f),e.stroke(),e.restore(),e.strokeStyle=o,e.lineWidth=2.2,I(e,n,c,d,f,5),e.stroke(),e.fillStyle="#E0B482",I(e,n-6,c+f-2,d+12,8,3),e.fill(),e.stroke();const s=n-14,y=t-(n+d)-14,p=(B,T,g,F)=>{const H=r-g;e.fillStyle="#F7FBFE",e.strokeStyle=o,e.lineWidth=2.1,I(e,B,g,T,H+4,6),e.fill(),e.stroke(),e.fillStyle="#D5E9F6",e.fillRect(B+5,g+5,T-10,H-5);const M=H>150?3:2,P=H/M,C=[["#E5B27C","#F7D75C"],["#9AD6F5","#0A92E6"],["#E6A290","#F4728A"],["#DEC08D","#8AC98E"]];for(let _=0;_<M;_++){const K=g+(_+1)*P,[te,ie]=C[(_+F)%C.length],Z=Math.min(T-18,Math.max(30,T*.58)),j=Math.min(P-14,38);if(j>14){const oe=_%2===0?B+8:B+T-Z-8;if(ze(e,oe,K-7-j,Z,j,te,ie,o),T>=78&&j>18){const Te=_%2===0?oe+Z+5:B+8,X=Math.min(26,T-Z-21);X>=15&&ze(e,Te,K-7-(j-7),X,j-7,"#BCE3FA","#38BDF8",o)}}e.fillStyle="#DFB280",e.fillRect(B+2,K-7,T-4,7.5),e.fillStyle=o,e.fillRect(B+2,K-7,T-4,1.5),e.fillStyle=_%2===0?"#38BDF8":"#FFAD14",I(e,B+T*.5-11,K-5,22,3.8,1.5),e.fill()}};if(s>=50&&r>130){const B=Math.min(118,s-6),T=Math.max(8,(s-B)*.5);p(T,B,Math.max(54,r*.22),0)}if(y>=50&&r>130){const B=Math.min(118,y-6),T=t-Math.max(8,(y-B)*.5)-B,g=Math.min(24,B*.32),F=Math.max(68,r*.19),H=Math.max(F+g+12,r*.36);if(p(T,B,H,2),r>165){const M=T+B/2,P=F;e.beginPath(),e.arc(M,P+2,g,0,Math.PI*2),e.fillStyle="rgba(30, 56, 78, 0.14)",e.fill(),e.beginPath(),e.arc(M,P,g,0,Math.PI*2),e.fillStyle="#FFFDF8",e.fill(),e.strokeStyle=o,e.lineWidth=2.8,e.stroke();for(let C=0;C<12;C++){const _=C*Math.PI/6,K=C%3===0;e.strokeStyle=K?o:"rgba(76, 122, 156, 0.42)",e.lineWidth=K?2:1.2,e.beginPath(),e.moveTo(M+Math.cos(_)*(g-(K?6.5:4.5)),P+Math.sin(_)*(g-(K?6.5:4.5))),e.lineTo(M+Math.cos(_)*(g-2.5),P+Math.sin(_)*(g-2.5)),e.stroke()}}}e.fillStyle="#F7FBFE",e.fillRect(0,0,t,10),e.fillStyle="rgba(76, 122, 156, 0.25)",e.fillRect(0,10,t,2);const m=i-a;if(m>4){const B=e.createLinearGradient(0,a,0,i);B.addColorStop(0,"#C2D7E6"),B.addColorStop(.28,"#DBEAF4"),B.addColorStop(1,"#C7DCEB"),e.fillStyle=B,e.fillRect(0,a,t,m),e.strokeStyle="rgba(76, 122, 156, 0.18)",e.lineWidth=1.3,e.beginPath(),e.moveTo(0,a+m*.32),e.lineTo(t,a+m*.32),e.moveTo(0,a+m*.68),e.lineTo(t,a+m*.68);for(let g=1;g<=5;g++){const F=t/6*g,H=t/2+(F-t/2)*1.24;e.moveTo(F,a),e.lineTo(H,i)}e.stroke();const T=e.createLinearGradient(0,a,0,a+Math.min(22,m*.48));T.addColorStop(0,"rgba(30, 56, 78, 0.2)"),T.addColorStop(1,"rgba(30, 56, 78, 0)"),e.fillStyle=T,e.fillRect(0,a,t,Math.min(22,m*.48))}}function to(e,t,i,r,a){const o="#3B4861",u=e.createLinearGradient(0,0,0,r);u.addColorStop(0,"#AEBBD1"),u.addColorStop(.55,"#BCC9DF"),u.addColorStop(1,"#98A8C2"),e.fillStyle=u,e.fillRect(0,0,t,r);for(let P=0;P<t;P+=18)e.fillStyle="rgba(51, 65, 85, 0.08)",e.fillRect(P,0,6,r),e.fillStyle="rgba(255, 255, 255, 0.14)",e.fillRect(P+6,0,3,r);const l=Math.round(r*.72);e.fillStyle="#8998B0",e.fillRect(0,l,t,r-l);const d=13;e.save(),e.beginPath(),e.rect(0,l-d,t,d),e.clip(),e.fillStyle="#E6C255",e.fillRect(0,l-d,t,d),e.fillStyle="#475569";for(let P=-20;P<t+26;P+=28)e.beginPath(),e.moveTo(P,l),e.lineTo(P+12,l),e.lineTo(P+21,l-d),e.lineTo(P+9,l-d),e.closePath(),e.fill();e.restore(),e.fillStyle=o,e.fillRect(0,l-d,t,2),e.fillRect(0,l,t,2);const n=Math.min(352,Math.max(222,t*.66)),c=(t-n)/2,f=Math.max(46,r*.15),w=Math.min(104,Math.max(56,r*.27));e.save(),I(e,c,f,n,w,6),e.clip();const k=e.createLinearGradient(0,f,0,f+w);k.addColorStop(0,"#E3ECF8"),k.addColorStop(1,"#C3D3E8"),e.fillStyle=k,e.fillRect(c,f,n,w),e.strokeStyle="#7E95B5",e.lineWidth=3.6;const h=c+n*.68,s=f+w;e.beginPath(),e.moveTo(h,s),e.lineTo(h+9,f+14),e.moveTo(h+28,s),e.lineTo(h+19,f+14),e.moveTo(h-54,f+20),e.lineTo(h+46,f+14),e.stroke(),e.fillStyle="#9BB0CC",e.fillRect(c+12,s-30,62,30),e.fillStyle="#8CA2C0",e.fillRect(c+80,s-22,56,22),e.fillStyle="#A8BBD6",e.fillRect(c+24,s-50,48,20),e.strokeStyle="rgba(59, 72, 97, 0.44)",e.lineWidth=2.6;for(let P=1;P<=3;P++){const C=c+n/4*P;e.beginPath(),e.moveTo(C,f),e.lineTo(C,f+w),e.stroke()}e.restore(),e.strokeStyle=o,e.lineWidth=2.5,I(e,c,f,n,w,6),e.stroke();const y=Math.min(324,Math.max(248,t*.62)),p=(t-y)/2,m=Math.max(f+w+12,r*.44),B=r-m;if(B>54){e.fillStyle="#6D7E99",e.strokeStyle=o,e.lineWidth=2.4,e.beginPath(),e.moveTo(p,r),e.lineTo(p,m+18),e.lineTo(p+18,m),e.lineTo(p+y-18,m),e.lineTo(p+y,m+18),e.lineTo(p+y,r),e.lineTo(p+y-24,r),e.lineTo(p+y-24,m+22),e.lineTo(p+24,m+22),e.lineTo(p+24,r),e.closePath(),e.fill(),e.stroke();const C=e.createLinearGradient(0,m+22,0,r);C.addColorStop(0,"#D4DFEE"),C.addColorStop(1,"#BCCAE0"),e.fillStyle=C,e.fillRect(p+24,m+22,y-48,B-22),e.fillStyle="#475569",I(e,p+32,m+6,y-64,11,3),e.fill(),e.fillStyle="#38BDF8",e.fillRect(p+42,m+9.5,30,4),e.fillStyle="#FACC15",e.fillRect(p+y-72,m+9.5,30,4)}const T=Math.min(32,Math.max(20,r*.085));e.fillStyle="#475569",e.fillRect(0,0,t,7),e.fillRect(0,T,t,5.5),e.strokeStyle="#586882",e.lineWidth=3,e.beginPath();for(let P=0;P<t;P+=36)e.moveTo(P,7),e.lineTo(P+18,T),e.lineTo(P+36,7);e.stroke();const g=Math.min(34,Math.max(20,t*.064)),F=12,H=t-12-g;for(const P of[F,H]){e.fillStyle="#73849E",e.strokeStyle=o,e.lineWidth=2.2,e.fillRect(P,0,g,r),e.strokeRect(P,0,g,r),e.fillStyle="#5A6A82",e.fillRect(P+5,0,g-10,r),e.fillStyle="#CBD5E1";for(let C=36;C<r-16;C+=38)e.beginPath(),e.arc(P+g/2,C,2.4,0,Math.PI*2),e.fill()}if(r>140){const P=F+g,C=Math.max(82,r*.36);e.fillStyle="#475569",e.strokeStyle=o,e.lineWidth=1.9,e.fillRect(P,C,18,6.5),e.strokeRect(P,C,18,6.5),e.fillStyle="#F59E0B",I(e,P+4,C-14,14,14.5,5),e.fill(),e.stroke()}if(r>140){const P=Math.min(76,Math.max(58,H-(p+y)+28)),C=H-P-6,_=Math.max(76,r*.34);C>p+y-14&&(e.fillStyle="#F7DF88",e.strokeStyle=o,e.lineWidth=2,I(e,C,_,P,28,5),e.fill(),e.stroke(),e.fillStyle="#2B3548",e.font="900 12px ui-monospace, Menlo, monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(L("customsBayPlate"),C+P/2,_+14.5,P-8))}const M=i-a;if(M>4){const P=e.createLinearGradient(0,a,0,i);P.addColorStop(0,"#7E8BA0"),P.addColorStop(.32,"#96A3B8"),P.addColorStop(1,"#7D8A9E"),e.fillStyle=P,e.fillRect(0,a,t,M),e.strokeStyle="rgba(245, 200, 75, 0.55)",e.lineWidth=3,e.beginPath(),e.moveTo(t*.08,a+6),e.lineTo(t*.02,i-4),e.moveTo(t*.92,a+6),e.lineTo(t*.98,i-4),e.stroke();const C=e.createLinearGradient(0,a,0,a+Math.min(26,M*.52));C.addColorStop(0,"rgba(15, 23, 42, 0.3)"),C.addColorStop(1,"rgba(15, 23, 42, 0)"),e.fillStyle=C,e.fillRect(0,a,t,Math.min(26,M*.52))}}function io(e,t,i,r,a){const o="#4D162E",u="#F7DC8C",l="#D9A243",d=e.createLinearGradient(0,0,0,r);d.addColorStop(0,"#8C3858"),d.addColorStop(.55,"#9F4668"),d.addColorStop(1,"#782B49"),e.fillStyle=d,e.fillRect(0,0,t,r),e.fillStyle="rgba(255, 224, 178, 0.065)";for(let T=0;T<t;T+=34)e.fillRect(T,0,15,r);const n=Math.round(r*.72);e.fillStyle="#6E2643",e.fillRect(0,n,t,r-n),e.fillStyle=l,e.fillRect(0,n-4,t,4.5),e.fillStyle=u,e.fillRect(0,n-4,t,1.8);const c=Math.min(326,Math.max(222,t*.6)),f=(t-c)/2,w=Math.max(56,r*.15),k=c/2,h=Math.min(r-42,w+Math.min(k*.64,r*.36));e.fillStyle=l,e.strokeStyle=o,e.lineWidth=2.6,e.beginPath(),e.moveTo(f-11,r),e.lineTo(f-11,h),e.quadraticCurveTo(f-11,w-10,t/2,w-10),e.quadraticCurveTo(f+c+11,w-10,f+c+11,h),e.lineTo(f+c+11,r),e.closePath(),e.fill(),e.stroke();const s=e.createRadialGradient(t/2,r*.52,24,t/2,r*.5,c*.72);s.addColorStop(0,"#FFF6E8"),s.addColorStop(.65,"#F5DEC4"),s.addColorStop(1,"#DFBE9D"),e.fillStyle=s,e.beginPath(),e.moveTo(f,r),e.lineTo(f,h),e.quadraticCurveTo(f,w,t/2,w),e.quadraticCurveTo(f+c,w,f+c,h),e.lineTo(f+c,r),e.closePath(),e.fill(),e.strokeStyle=o,e.lineWidth=2,e.stroke(),e.strokeStyle="rgba(217, 162, 67, 0.54)",e.lineWidth=2,e.beginPath(),e.moveTo(f+11,r),e.lineTo(f+11,h+3),e.quadraticCurveTo(f+11,w+11,t/2,w+11),e.quadraticCurveTo(f+c-11,w+11,f+c-11,h+3),e.lineTo(f+c-11,r),e.stroke();const y=Math.min(82,Math.max(46,t*.155)),p=f-14-y*.52;if(p>=44&&r>150){const T=Math.min(68,Math.max(46,p*.85)),g=Math.min(58,Math.max(40,r*.16)),F=Math.max(82,r*.3);for(const H of[-1,1]){const M=H<0?f-T-18:f+c+18;M<12||M+T>t-12||(e.fillStyle="rgba(255, 240, 178, 0.16)",e.beginPath(),e.moveTo(M+T*.25,F-7),e.lineTo(M+T*.75,F-7),e.lineTo(M+T,F+g),e.lineTo(M,F+g),e.closePath(),e.fill(),e.fillStyle=l,e.strokeStyle=o,e.lineWidth=1.6,I(e,M+T*.24,F-12,T*.52,6,3),e.fill(),e.stroke(),e.fillStyle=l,e.strokeStyle=o,e.lineWidth=2.1,I(e,M,F,T,g,5),e.fill(),e.stroke(),e.fillStyle="#FDF4E3",e.fillRect(M+7,F+7,T-14,g-14),e.fillStyle=H<0?"#E89B72":"#7FAED4",e.beginPath(),e.arc(M+T*.4,F+g*.42,Math.min(9,T*.14),0,Math.PI*2),e.fill(),e.fillStyle=H<0?"#8FA986":"#C98A9C",e.beginPath(),e.moveTo(M+7,F+g-7),e.lineTo(M+T*.5,F+g*.54),e.lineTo(M+T-7,F+g-7),e.closePath(),e.fill())}}const m=Math.round(r*.62);for(const T of[-1,1]){e.save(),T===1&&(e.translate(t,0),e.scale(-1,1));const g=e.createLinearGradient(0,0,y,0);g.addColorStop(0,"#5E1331"),g.addColorStop(.55,"#8A214A"),g.addColorStop(1,"#6C183A"),e.fillStyle=g,e.strokeStyle=o,e.lineWidth=2.4,e.beginPath(),e.moveTo(0,0),e.lineTo(y,0),e.quadraticCurveTo(y*.92,m*.58,y*.44,m),e.quadraticCurveTo(y*.66,(m+r)*.52,y*.56,r),e.lineTo(0,r),e.closePath(),e.fill(),e.stroke(),e.strokeStyle="rgba(235, 130, 168, 0.28)",e.lineWidth=3,e.beginPath(),e.moveTo(y*.34,8),e.quadraticCurveTo(y*.32,m*.6,y*.2,m),e.moveTo(y*.64,8),e.quadraticCurveTo(y*.58,m*.58,y*.32,m),e.stroke(),e.fillStyle=u,e.strokeStyle=o,e.lineWidth=1.9,I(e,-2,m-5,y*.54,10,5),e.fill(),e.stroke(),e.restore()}e.fillStyle="#571530",e.fillRect(0,0,t,13),e.fillStyle=l,e.fillRect(0,9,t,5),e.fillStyle=u,e.fillRect(0,9,t,2);const B=i-a;if(B>4){const T=e.createLinearGradient(0,a,0,i);T.addColorStop(0,"#784E37"),T.addColorStop(.32,"#9A6B4F"),T.addColorStop(1,"#7D533B"),e.fillStyle=T,e.fillRect(0,a,t,B),e.strokeStyle="rgba(62, 32, 18, 0.22)",e.lineWidth=1.2;for(let M=22;M<t;M+=38)e.beginPath(),e.moveTo(M,a),e.lineTo(M+(M-t/2)*.16,i),e.stroke();const g=Math.min(260,t*.6),F=Math.min(310,t*.72);e.fillStyle="#9E1F46",e.beginPath(),e.moveTo(t/2-g/2,a),e.lineTo(t/2+g/2,a),e.lineTo(t/2+F/2,i),e.lineTo(t/2-F/2,i),e.closePath(),e.fill(),e.strokeStyle="#F2C96B",e.lineWidth=2.6,e.beginPath(),e.moveTo(t/2-g/2+8,a),e.lineTo(t/2-F/2+10,i),e.moveTo(t/2+g/2-8,a),e.lineTo(t/2+F/2-10,i),e.stroke();const H=e.createLinearGradient(0,a,0,a+Math.min(26,B*.5));H.addColorStop(0,"rgba(34, 8, 18, 0.36)"),H.addColorStop(1,"rgba(34, 8, 18, 0)"),e.fillStyle=H,e.fillRect(0,a,t,Math.min(26,B*.5))}}function ro(e,t,i,r,a){const o="#152723",u=e.createLinearGradient(0,0,0,r);u.addColorStop(0,"#223A35"),u.addColorStop(.55,"#2E4E46"),u.addColorStop(1,"#1E3530"),e.fillStyle=u,e.fillRect(0,0,t,r),e.strokeStyle="rgba(134, 239, 172, 0.07)",e.lineWidth=1.4;for(let y=48;y<t;y+=72)e.beginPath(),e.moveTo(y,0),e.lineTo(y,r),e.stroke();e.beginPath(),e.moveTo(0,r*.45),e.lineTo(t,r*.45),e.stroke();const l=e.createRadialGradient(t/2,r*.54,24,t/2,r*.54,Math.min(t*.56,r*.85));l.addColorStop(0,"rgba(110, 231, 183, 0.34)"),l.addColorStop(.55,"rgba(52, 211, 153, 0.14)"),l.addColorStop(1,"rgba(16, 185, 129, 0)"),e.fillStyle=l,e.fillRect(0,0,t,r);const d=Math.min(r*.45,t*.33,162),n=t/2,c=Math.max(d+46,r*.56);e.beginPath(),e.arc(n,c,d+16,0,Math.PI*2),e.fillStyle="#1B302B",e.fill(),e.strokeStyle=o,e.lineWidth=2.8,e.stroke(),e.fillStyle="#3B5C54",e.strokeStyle=o,e.lineWidth=2.4,I(e,n+d-6,c-d*.48,28,24,5),e.fill(),e.stroke(),I(e,n+d-6,c+d*.28,28,24,5),e.fill(),e.stroke();const f=e.createRadialGradient(n,c-d*.2,14,n,c,d);f.addColorStop(0,"#6F9F91"),f.addColorStop(.65,"#4A7368"),f.addColorStop(1,"#33524A"),e.beginPath(),e.arc(n,c,d,0,Math.PI*2),e.fillStyle=f,e.fill(),e.strokeStyle=o,e.lineWidth=2.8,e.stroke();for(let y=0;y<12;y++){const p=y*Math.PI*2/12,m=n+Math.cos(p)*(d-11),B=c+Math.sin(p)*(d-11);e.beginPath(),e.arc(m,B,4.4,0,Math.PI*2),e.fillStyle="#99C7B9",e.fill(),e.strokeStyle=o,e.lineWidth=1.5,e.stroke()}e.beginPath(),e.arc(n,c,d*.72,0,Math.PI*2),e.strokeStyle="rgba(21, 39, 35, 0.55)",e.lineWidth=2.6,e.stroke(),e.strokeStyle="#8BC2B2",e.lineWidth=5.5;for(let y=0;y<6;y++){const p=y*Math.PI/3+Math.PI/6;e.beginPath(),e.moveTo(n+Math.cos(p)*(d*.18),c+Math.sin(p)*(d*.18)),e.lineTo(n+Math.cos(p)*(d*.62),c+Math.sin(p)*(d*.62)),e.stroke()}e.beginPath(),e.arc(n,c,d*.22,0,Math.PI*2),e.fillStyle="#2B4740",e.fill(),e.strokeStyle="#34D399",e.lineWidth=2.6,e.stroke();const w=n-d-26,k=t-(n+d+26),h=(y,p)=>{const m=Math.max(54,r*.18),B=r-m;e.fillStyle="#1B302B",e.strokeStyle=o,e.lineWidth=2.3,I(e,y,m,p,B+4,7),e.fill(),e.stroke(),e.fillStyle="#26423B",e.fillRect(y+5,m+8,p-10,B-8);for(let T=m+14;T<r-18;T+=24)e.fillStyle="#142420",I(e,y+8,T,p-16,16,3.5),e.fill(),e.fillStyle="rgba(110, 231, 183, 0.2)",e.fillRect(y+12,T+6.5,Math.max(12,p-38),3)};if(w>=42&&r>130){const y=Math.min(86,w-4);h(10,y)}if(k>=42&&r>130){const y=Math.min(86,k-4);h(t-10-y,y)}e.fillStyle="#162824",e.fillRect(0,0,t,13),e.fillStyle="rgba(52, 211, 153, 0.38)",e.fillRect(0,13,t,2);const s=i-a;if(s>4){const y=e.createLinearGradient(0,a,0,i);y.addColorStop(0,"#182A26"),y.addColorStop(.32,"#243C36"),y.addColorStop(1,"#172723"),e.fillStyle=y,e.fillRect(0,a,t,s),e.strokeStyle="rgba(110, 231, 183, 0.12)",e.lineWidth=1.2,e.beginPath(),e.moveTo(0,a+s*.4),e.lineTo(t,a+s*.4);for(let m=1;m<=5;m++){const B=t/6*m,T=t/2+(B-t/2)*1.28;e.moveTo(B,a),e.lineTo(T,i)}e.stroke();const p=e.createLinearGradient(0,a,0,a+Math.min(28,s*.6));p.addColorStop(0,"rgba(52, 211, 153, 0.24)"),p.addColorStop(1,"rgba(52, 211, 153, 0)"),e.fillStyle=p,e.fillRect(0,a,t,Math.min(28,s*.6))}}function ze(e,t,i,r,a,o,u,l){e.fillStyle=o,e.strokeStyle=l,e.lineWidth=2,I(e,t,i,r,a,4.5),e.fill(),e.stroke(),e.fillStyle="rgba(255, 255, 255, 0.22)",e.fillRect(t+2.5,i+2.5,r-5,4),e.fillStyle=u;const d=Math.max(6,Math.min(10,r*.2));e.fillRect(t+r/2-d/2,i+1,d,Math.min(a*.46,15))}function oo(e,t,i,r,a){if(e.save(),t==="garage")for(let o=0;o<11;o++){const u=o*1.73+.5,l=(a*(.04+o%3*.015)+u*.37)%1,d=34+l*Math.max(60,r-48),n=24+l*Math.min(120,i*.28),c=i/2+Math.sin(a*.7+u*3.1)*n*.78,f=Math.sin(l*Math.PI)*.55;e.fillStyle=`rgba(255, 246, 196, ${f.toFixed(3)})`,e.beginPath(),e.arc(c,d,1.5+o%3*.65,0,Math.PI*2),e.fill()}else if(t==="pickup"){const o=Math.min(326,Math.max(206,i*.59)),u=(i-o)/2,l=i-(u+o)-14;if(l>=50&&r>165){const d=Math.min(118,l-6),n=i-Math.max(8,(l-d)*.5)-d,c=Math.min(24,d*.32),f=n+d/2,w=Math.max(68,r*.19),k=a*.08-Math.PI/2,h=Math.floor(a)%60/60*Math.PI*2-Math.PI/2;e.strokeStyle="#33536B",e.lineWidth=2.5,e.lineCap="round",e.beginPath(),e.moveTo(f,w),e.lineTo(f+Math.cos(k)*(c*.54),w+Math.sin(k)*(c*.54)),e.stroke(),e.strokeStyle="#E6224C",e.lineWidth=1.7,e.beginPath(),e.moveTo(f,w),e.lineTo(f+Math.cos(h)*(c*.72),w+Math.sin(h)*(c*.72)),e.stroke(),e.beginPath(),e.arc(f,w,2.8,0,Math.PI*2),e.fillStyle="#0A92E6",e.fill()}}else if(t==="customs"){if(r>140){const u=12+Math.min(34,Math.max(20,i*.064))+11,l=Math.max(82,r*.36)-7,d=.5+.5*Math.sin(a*3.8),n=e.createRadialGradient(u,l,3,u,l,32+d*18);n.addColorStop(0,`rgba(251, 191, 36, ${(.36+d*.34).toFixed(3)})`),n.addColorStop(1,"rgba(251, 191, 36, 0)"),e.fillStyle=n,e.beginPath(),e.arc(u,l,50,0,Math.PI*2),e.fill()}}else if(t==="auction_house")for(let o=0;o<9;o++){const u=o*2.17+.3,l=Math.pow(.5+.5*Math.sin(a*1.9+u*2.3),3);if(l<.08)continue;const d=i/2+Math.sin(u*4.7)*Math.min(130,i*.3),n=44+u*43%Math.max(60,r-72),c=2.4+l*4;e.fillStyle=`rgba(255, 240, 170, ${(l*.72).toFixed(3)})`,e.beginPath(),e.moveTo(d,n-c),e.lineTo(d+c*.32,n-c*.32),e.lineTo(d+c,n),e.lineTo(d+c*.32,n+c*.32),e.lineTo(d,n+c),e.lineTo(d-c*.32,n+c*.32),e.lineTo(d-c,n),e.lineTo(d-c*.32,n-c*.32),e.closePath(),e.fill()}else if(t==="secret_vault"){const o=Math.min(r*.45,i*.33,162),u=i/2,l=Math.max(o+46,r*.56),d=.45+.55*Math.sin(a*2.1);e.strokeStyle=`rgba(52, 211, 153, ${(.2+d*.28).toFixed(3)})`,e.lineWidth=3.8,e.beginPath(),e.arc(u,l,o+7,0,Math.PI*2),e.stroke();const n=u-o-26,c=i-(u+o+26),f=(w,k,h)=>{const s=Math.max(54,r*.18);let y=0;for(let p=s+14;p<r-18;p+=24){const m=Math.sin(a*(1.8+y%4*.7)+y*1.9+h)>-.15;e.fillStyle=m?y%5===0?"#38BDF8":y%7===0?"#FBBF24":"#34D399":"rgba(52, 211, 153, 0.16)",e.beginPath(),e.arc(w+k-15,p+8,2.8,0,Math.PI*2),e.fill(),y++}};if(n>=42&&r>130&&f(10,Math.min(86,n-4),0),c>=42&&r>130){const w=Math.min(86,c-4);f(i-10-w,w,2.4)}}e.restore()}function ao(e,t,i,r,a){e.save(),e.lineJoin="round",e.lineCap="round";const o=i/2,u=Math.min(204,i*.46);if(t==="garage"){const l=e.createLinearGradient(o,32,o,r);l.addColorStop(0,"rgba(255, 228, 102, 0.42)"),l.addColorStop(.7,"rgba(255, 228, 102, 0.12)"),l.addColorStop(1,"rgba(255, 228, 102, 0.02)"),e.fillStyle=l,e.beginPath(),e.moveTo(o-26,31),e.lineTo(o+26,31),e.lineTo(o+u,r),e.lineTo(o-u,r),e.closePath(),e.fill(),e.strokeStyle=ke,e.lineWidth=3,e.beginPath(),e.moveTo(o,0),e.lineTo(o,14),e.stroke(),e.fillStyle="#FF8C1A",e.beginPath(),e.moveTo(o-12,13),e.lineTo(o+12,13),e.lineTo(o+32,31),e.lineTo(o-32,31),e.closePath(),e.fill(),e.fillStyle="rgba(255, 255, 255, 0.24)",e.beginPath(),e.moveTo(o-10,15),e.lineTo(o-3,15),e.lineTo(o-14,29),e.lineTo(o-24,29),e.closePath(),e.fill(),e.strokeStyle=ke,e.lineWidth=2.6,e.beginPath(),e.moveTo(o-12,13),e.lineTo(o+12,13),e.lineTo(o+32,31),e.lineTo(o-32,31),e.closePath(),e.stroke(),e.fillStyle="#FFE866",e.beginPath(),e.arc(o,32,8,0,Math.PI),e.fill(),e.lineWidth=2,e.stroke()}else if(t==="pickup"){const l=Math.min(154,i*.34),d=e.createLinearGradient(o,28,o,r);d.addColorStop(0,"rgba(255, 255, 255, 0.44)"),d.addColorStop(.65,"rgba(224, 244, 255, 0.14)"),d.addColorStop(1,"rgba(224, 244, 255, 0.02)"),e.fillStyle=d,e.beginPath(),e.moveTo(o-l*.46,28),e.lineTo(o+l*.46,28),e.lineTo(o+u*1.08,r),e.lineTo(o-u*1.08,r),e.closePath(),e.fill(),e.strokeStyle=ke,e.lineWidth=2.2,e.beginPath(),e.moveTo(o-l*.36,0),e.lineTo(o-l*.36,15),e.moveTo(o+l*.36,0),e.lineTo(o+l*.36,15),e.stroke(),e.fillStyle="#0A92E6",e.strokeStyle=ke,e.lineWidth=2.4,I(e,o-l/2,14,l,11,5),e.fill(),e.stroke(),e.fillStyle="#FFFFFF",I(e,o-l/2+7,23,l-14,6,2.5),e.fill(),e.lineWidth=1.8,e.stroke()}else if(t==="customs"){const l=e.createLinearGradient(o,34,o,r);l.addColorStop(0,"rgba(254, 249, 195, 0.38)"),l.addColorStop(.7,"rgba(226, 232, 240, 0.12)"),l.addColorStop(1,"rgba(226, 232, 240, 0.01)"),e.fillStyle=l,e.beginPath(),e.moveTo(o-32,33),e.lineTo(o+32,33),e.lineTo(o+u,r),e.lineTo(o-u,r),e.closePath(),e.fill(),e.fillStyle="#475569",e.strokeStyle=ke,e.lineWidth=2.2,e.fillRect(o-5.5,0,11,15),e.strokeRect(o-5.5,0,11,15),e.fillStyle="#3B4861",e.beginPath(),e.moveTo(o-17,14),e.lineTo(o+17,14),e.lineTo(o+38,33),e.lineTo(o-38,33),e.closePath(),e.fill(),e.lineWidth=2.6,e.stroke(),e.fillStyle="#FACC15",e.fillRect(o-24,21,48,4.5),e.fillStyle="#FEF9C3",e.beginPath(),e.arc(o,33,11.5,0,Math.PI),e.fill(),e.strokeStyle=ke,e.lineWidth=1.9,e.stroke()}else if(t==="auction_house"){const l=.94+.06*Math.sin(a*2.4),d=e.createLinearGradient(o,36,o,r);d.addColorStop(0,`rgba(255, 235, 150, ${(.42*l).toFixed(3)})`),d.addColorStop(.7,"rgba(255, 224, 130, 0.11)"),d.addColorStop(1,"rgba(255, 224, 130, 0)"),e.fillStyle=d,e.beginPath(),e.moveTo(o-42,32),e.lineTo(o+42,32),e.lineTo(o+u*1.06,r),e.lineTo(o-u*1.06,r),e.closePath(),e.fill(),e.strokeStyle=ke,e.lineWidth=4,e.beginPath(),e.moveTo(o,0),e.lineTo(o,28),e.stroke(),e.strokeStyle="#F2C96B",e.lineWidth=2.2,e.stroke(),e.strokeStyle=ke,e.lineWidth=5,e.beginPath(),e.moveTo(o-46,22),e.quadraticCurveTo(o-23,35,o,26),e.quadraticCurveTo(o+23,35,o+46,22),e.stroke(),e.strokeStyle="#F7DC8C",e.lineWidth=2.4,e.stroke();for(const[n,c]of[[o-46,18],[o-22,23],[o,21],[o+22,23],[o+46,18]])e.fillStyle="#FFF7C2",e.strokeStyle=ke,e.lineWidth=1.8,e.beginPath(),e.arc(n,c,5.4,0,Math.PI*2),e.fill(),e.stroke();e.fillStyle="#FFFDF6",e.strokeStyle=ke,e.lineWidth=1.8,e.beginPath(),e.moveTo(o,28),e.lineTo(o+5.5,36),e.lineTo(o,43),e.lineTo(o-5.5,36),e.closePath(),e.fill(),e.stroke()}else{const l=Math.min(164,i*.34),d=.9+.1*Math.sin(a*3),n=e.createLinearGradient(o,28,o,r);n.addColorStop(0,`rgba(110, 231, 183, ${(.34*d).toFixed(3)})`),n.addColorStop(.55,"rgba(52, 211, 153, 0.11)"),n.addColorStop(1,"rgba(16, 185, 129, 0.01)"),e.fillStyle=n,e.beginPath(),e.moveTo(o-l*.44,28),e.lineTo(o+l*.44,28),e.lineTo(o+u*1.06,r),e.lineTo(o-u*1.06,r),e.closePath(),e.fill(),e.fillStyle="#25423B",e.strokeStyle=ke,e.lineWidth=2.5,e.beginPath(),e.moveTo(o-l*.42,0),e.lineTo(o+l*.42,0),e.lineTo(o+l*.5,22),e.lineTo(o-l*.5,22),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#34D399",I(e,o-l*.4,20,l*.8,6.5,3),e.fill(),e.lineWidth=1.9,e.stroke(),e.fillStyle="#D1FAE5",e.fillRect(o-l*.34,22,l*.68,2.5)}e.restore()}class ra{constructor(){b(this,"cacheCanvas",null);b(this,"cacheKey","")}draw(t,i,r,a,o){const u=Math.round(r),l=Math.round(a),d=`${i}|${u}|${l}|${o}`;if(!this.cacheCanvas||this.cacheKey!==d){this.cacheCanvas=this.cacheCanvas||document.createElement("canvas"),this.cacheCanvas.width=Math.max(1,Math.round(u*o)),this.cacheCanvas.height=Math.max(1,Math.round(l*o));const n=this.cacheCanvas.getContext("2d");n&&(n.save(),n.scale(o,o),n.clearRect(0,0,u,l),so(n,i,u,l),n.restore()),this.cacheKey=d}t.drawImage(this.cacheCanvas,0,0,r,a)}}function so(e,t,i,r){if(e.save(),e.lineJoin="round",e.lineCap="round",t==="garage"){const o=e.createLinearGradient(0,0,0,r);o.addColorStop(0,"#E8C597"),o.addColorStop(.5,"#DFB682"),o.addColorStop(1,"#CE9F6A"),e.fillStyle=o,e.fillRect(0,0,i,r);const u=44;for(let l=0;l<r;l+=u)e.fillStyle="rgba(116, 70, 32, 0.14)",e.fillRect(0,l,i,2),e.fillStyle="rgba(255, 245, 224, 0.2)",e.fillRect(0,l+2,i,1.5),e.strokeStyle="rgba(130, 82, 42, 0.1)",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,l+18),e.bezierCurveTo(i*.33,l+12,i*.66,l+24,i,l+16),e.stroke()}else if(t==="pickup"){const o=e.createLinearGradient(0,0,0,r);o.addColorStop(0,"#D4EEFC"),o.addColorStop(1,"#BBE1F7"),e.fillStyle=o,e.fillRect(0,0,i,r),e.strokeStyle="rgba(10, 146, 230, 0.14)",e.lineWidth=1;const u=30;e.beginPath();for(let l=u;l<i;l+=u)e.moveTo(l,0),e.lineTo(l,r);for(let l=u;l<r;l+=u)e.moveTo(0,l),e.lineTo(i,l);e.stroke()}else if(t==="customs"){const o=e.createLinearGradient(0,0,i,r);o.addColorStop(0,"#B9C7DC"),o.addColorStop(.5,"#CED9E9"),o.addColorStop(1,"#A4B5CE"),e.fillStyle=o,e.fillRect(0,0,i,r),e.fillStyle="rgba(255, 255, 255, 0.16)",e.beginPath(),e.moveTo(i*.15,0),e.lineTo(i*.42,0),e.lineTo(i*.1,r),e.lineTo(-i*.12,r),e.closePath(),e.fill()}else if(t==="auction_house"){const o=e.createRadialGradient(i/2,r/2,24,i/2,r/2,Math.max(i,r)*.68);o.addColorStop(0,"#A53B62"),o.addColorStop(1,"#681B38"),e.fillStyle=o,e.fillRect(0,0,i,r)}else{const o=e.createRadialGradient(i/2,r/2,20,i/2,r/2,Math.max(i,r)*.68);o.addColorStop(0,"#335950"),o.addColorStop(1,"#1B302B"),e.fillStyle=o,e.fillRect(0,0,i,r),e.strokeStyle="rgba(52, 211, 153, 0.11)",e.lineWidth=1;const u=30;e.beginPath();for(let l=u;l<i;l+=u)e.moveTo(l,0),e.lineTo(l,r);for(let l=u;l<r;l+=u)e.moveTo(0,l),e.lineTo(i,l);e.stroke()}const a=e.createRadialGradient(i/2,r/2,Math.min(i,r)*.16,i/2,r/2,Math.max(i,r)*.72);a.addColorStop(0,"rgba(255, 255, 255, 0.08)"),a.addColorStop(1,"rgba(20, 12, 8, 0.18)"),e.fillStyle=a,e.fillRect(0,0,i,r),e.restore()}function oa(e){let t="";switch(e){case"garage":t=`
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
        <polygon points="134,22 226,22 348,420 12,420" fill="url(#trCone)"/>
        <g class="trade-bg-lamp">
          <line x1="148" y1="-8" x2="148" y2="14" stroke="#2B1B12" stroke-width="1.8"/>
          <line x1="212" y1="-8" x2="212" y2="14" stroke="#2B1B12" stroke-width="1.8"/>
          <rect x="132" y="13" width="96" height="8" rx="4" fill="#0A92E6" stroke="#2B1B12" stroke-width="2"/>
          <rect x="138" y="20" width="84" height="4" rx="2" fill="#FFFFFF" stroke="#2B1B12" stroke-width="1.3"/>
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
        <polygon points="152,26 208,26 340,420 20,420" fill="url(#trCone)"/>
        <g class="trade-bg-lamp">
          <line x1="180" y1="-8" x2="180" y2="22" stroke="#2B1B12" stroke-width="2.6"/>
          <path d="M154,18 Q167,28 180,22 Q193,28 206,18" fill="none" stroke="#2B1B12" stroke-width="3.6" stroke-linecap="round"/>
          <path d="M154,18 Q167,28 180,22 Q193,28 206,18" fill="none" stroke="#F7DC8C" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="154" cy="15" r="3.8" fill="#FFF7C2" stroke="#2B1B12" stroke-width="1.5"/>
          <circle cx="180" cy="18" r="3.8" fill="#FFF7C2" stroke="#2B1B12" stroke-width="1.5"/>
          <circle cx="206" cy="15" r="3.8" fill="#FFF7C2" stroke="#2B1B12" stroke-width="1.5"/>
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
        <polygon points="134,22 226,22 346,420 14,420" fill="url(#trCone)"/>
        <g class="trade-bg-lamp">
          <rect x="148" y="-8" width="64" height="16" fill="#1E3530" stroke="#2B1B12" stroke-width="1.8"/>
          <polygon points="140,4 220,4 228,19 132,19" fill="#25423B" stroke="#2B1B12" stroke-width="2"/>
          <rect x="142" y="17" width="76" height="4.5" rx="2" fill="#34D399" stroke="#2B1B12" stroke-width="1.4"/>
        </g>
      `;break}return`<svg class="trade-bg-svg" viewBox="0 0 360 280" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${t}</svg>`}const pe="#2B1B12",ot="rgba(43, 27, 18, 0.48)";function Re(e,t){let i=2166136261;for(let r=0;r<e.length;r++)i^=e.charCodeAt(r),i=Math.imul(i,16777619);return Math.abs(i)%Math.max(1,t)}function lo(e){return e.startsWith("CUS")||e.startsWith("TYO")||e.startsWith("X-")?{header:"#E6224C",tint:"#FFE2EA"}:e.startsWith("SEL")||e.startsWith("GVA")?{header:"#0A92E6",tint:"#DDF3FF"}:{header:"#C77406",tint:"#FEF3C7"}}function Kt(e,t,i,r,a,o,u,l){switch(e.save(),e.lineJoin="round",e.lineCap="round",t.conditionId){case"dented":{const d=Re(t.uid,4);if(d===0)e.fillStyle="rgba(43, 27, 18, 0.22)",e.beginPath(),e.moveTo(i+12,r+16),e.lineTo(i+30,r+12),e.lineTo(i+46,r+2),e.lineTo(i+36,r+30),e.lineTo(i+8,r+40),e.closePath(),e.fill(),e.strokeStyle="rgba(255, 253, 246, 0.45)",e.lineWidth=2.4,e.beginPath(),e.moveTo(i+44,r+6),e.lineTo(i+34,r+28),e.lineTo(i+10,r+38),e.stroke(),e.strokeStyle=ot,e.lineWidth=2,e.beginPath(),e.moveTo(i+14,r+17),e.lineTo(i+32,r+25),e.lineTo(i+48,r+18),e.moveTo(i+32,r+25),e.lineTo(i+26,r+45),e.moveTo(i+8,r+39),e.lineTo(i+22,r+50),e.stroke(),e.strokeStyle="rgba(43, 27, 18, 0.34)",e.lineWidth=1.8,e.beginPath(),e.moveTo(i+a-24,r+o-5),e.lineTo(i+a-9,r+o-18),e.moveTo(i+a-15,r+o-5),e.lineTo(i+a-5,r+o-12),e.stroke();else if(d===1){const n=i+a;e.fillStyle="rgba(43, 27, 18, 0.22)",e.beginPath(),e.moveTo(n-12,r+16),e.lineTo(n-30,r+12),e.lineTo(n-46,r+2),e.lineTo(n-36,r+30),e.lineTo(n-8,r+40),e.closePath(),e.fill(),e.strokeStyle="rgba(255, 253, 246, 0.45)",e.lineWidth=2.4,e.beginPath(),e.moveTo(n-44,r+6),e.lineTo(n-34,r+28),e.lineTo(n-10,r+38),e.stroke(),e.strokeStyle=ot,e.lineWidth=2,e.beginPath(),e.moveTo(n-14,r+17),e.lineTo(n-32,r+25),e.lineTo(n-48,r+18),e.moveTo(n-32,r+25),e.lineTo(n-26,r+45),e.moveTo(n-8,r+39),e.lineTo(n-22,r+50),e.stroke(),e.strokeStyle="rgba(43, 27, 18, 0.34)",e.lineWidth=1.8,e.beginPath(),e.moveTo(i+22,r+o-5),e.lineTo(i+8,r+o-18),e.moveTo(i+14,r+o-5),e.lineTo(i+5,r+o-12),e.stroke()}else if(d===2){const n=i+a*.5;e.fillStyle="rgba(43, 27, 18, 0.19)",e.beginPath(),e.moveTo(n-46,r+2),e.quadraticCurveTo(n,r+20,n+46,r+2),e.lineTo(n+30,r+34),e.quadraticCurveTo(n,r+42,n-30,r+34),e.closePath(),e.fill(),e.strokeStyle="rgba(255, 253, 246, 0.42)",e.lineWidth=2.2,e.beginPath(),e.moveTo(n-32,r+32),e.quadraticCurveTo(n,r+40,n+32,r+32),e.stroke(),e.strokeStyle=ot,e.lineWidth=1.9,e.beginPath(),e.moveTo(n-42,r+14),e.lineTo(n-18,r+24),e.lineTo(n+16,r+26),e.lineTo(n+40,r+13),e.moveTo(n-18,r+24),e.lineTo(n-26,r+46),e.moveTo(n+16,r+26),e.lineTo(n+26,r+44),e.stroke()}else{const n=r+o*.52;e.fillStyle="rgba(43, 27, 18, 0.2)",e.beginPath(),e.moveTo(i,n-26),e.lineTo(i+13,n),e.lineTo(i,n+26),e.lineTo(i+32,n+12),e.lineTo(i+34,n-12),e.closePath(),e.fill();const c=i+a;e.beginPath(),e.moveTo(c,n-24),e.lineTo(c-12,n+2),e.lineTo(c,n+26),e.lineTo(c-30,n+14),e.lineTo(c-32,n-10),e.closePath(),e.fill(),e.strokeStyle=ot,e.lineWidth=2,e.beginPath(),e.moveTo(i+12,n),e.lineTo(i+44,n-10),e.moveTo(i+12,n),e.lineTo(i+40,n+14),e.moveTo(c-11,n+2),e.lineTo(c-42,n-8),e.moveTo(c-11,n+2),e.lineTo(c-38,n+14),e.stroke()}break}case"dusty":{const d=Re(t.uid,3);if(d===0){const n=[[i+26,r+20,16,.56],[i+50,r+14,12,.46],[i+18,r+42,11,.44],[i+a-24,r+18,15,.52],[i+a-32,r+o-16,13,.44],[i+36,r+o-14,11,.38]];for(const[c,f,w,k]of n)e.fillStyle=`rgba(238, 229, 210, ${k})`,e.beginPath(),e.arc(c,f,w,0,Math.PI*2),e.fill();e.fillStyle="rgba(244, 236, 218, 0.46)",e.fillRect(i+4,r+2,a-8,9),e.strokeStyle="rgba(255, 253, 246, 0.86)",e.lineWidth=1.7,e.beginPath(),e.moveTo(i+2,r+2),e.lineTo(i+48,r+15),e.moveTo(i+2,r+2),e.lineTo(i+18,r+46),e.moveTo(i+2,r+2),e.lineTo(i+34,r+34),e.moveTo(i+11,r+26),e.quadraticCurveTo(i+22,r+21,i+29,r+10),e.moveTo(i+17,r+42),e.quadraticCurveTo(i+34,r+30,i+44,r+15),e.stroke()}else if(d===1){const n=i+a;e.fillStyle="rgba(238, 229, 210, 0.44)",e.beginPath(),e.ellipse(i+a*.38,r+o*.46,56,22,-.25,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(n-36,r+28,32,18,.2,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(43, 27, 18, 0.12)",e.lineWidth=4,e.beginPath(),e.moveTo(i+28,r+58),e.quadraticCurveTo(i+58,r+42,i+92,r+48),e.moveTo(i+34,r+68),e.quadraticCurveTo(i+64,r+52,i+96,r+58),e.stroke(),e.strokeStyle="rgba(255, 253, 246, 0.88)",e.lineWidth=1.7,e.beginPath(),e.moveTo(n-2,r+2),e.lineTo(n-48,r+14),e.moveTo(n-2,r+2),e.lineTo(n-16,r+46),e.moveTo(n-2,r+2),e.lineTo(n-34,r+34),e.moveTo(n-10,r+26),e.quadraticCurveTo(n-22,r+20,n-29,r+9),e.moveTo(n-15,r+42),e.quadraticCurveTo(n-33,r+30,n-44,r+14),e.moveTo(n-34,r+34),e.lineTo(n-34,r+56),e.stroke(),e.fillStyle=pe,e.beginPath(),e.arc(n-34,r+57,2.4,0,Math.PI*2),e.fill()}else{e.fillStyle="rgba(92, 62, 38, 0.16)",e.beginPath(),e.arc(i+44,r+64,22,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(92, 62, 38, 0.24)",e.lineWidth=1.8,e.stroke(),e.fillStyle="rgba(92, 62, 38, 0.13)",e.beginPath(),e.arc(i+62,r+76,13,0,Math.PI*2),e.fill();const n=[[i+20,r+o-12,20,.56],[i+48,r+o-8,15,.44],[i+a-22,r+o-14,18,.5],[i+a*.5,r+12,26,.36]];for(const[c,f,w,k]of n)e.fillStyle=`rgba(232, 222, 200, ${k})`,e.beginPath(),e.arc(c,f,w,0,Math.PI*2),e.fill();e.strokeStyle="rgba(255, 253, 246, 0.8)",e.lineWidth=1.6,e.beginPath(),e.moveTo(i+2,r+o-2),e.lineTo(i+38,r+o-12),e.moveTo(i+2,r+o-2),e.lineTo(i+14,r+o-38),e.moveTo(i+2,r+o-2),e.lineTo(i+28,r+o-28),e.moveTo(i+9,r+o-24),e.quadraticCurveTo(i+19,r+o-18,i+25,r+o-9),e.stroke(),e.fillStyle="rgba(255, 250, 236, 0.7)";for(const[c,f,w]of[[i+30,r+28,2],[i+86,r+22,1.8],[i+a-44,r+36,2.2],[i+58,r+102,1.7],[i+a-28,r+62,1.9]])e.beginPath(),e.arc(c,f,w,0,Math.PI*2),e.fill()}break}case"wax_sealed":{const d=Re(t.uid,2),n=(c,f,w,k)=>{e.strokeStyle=pe,e.lineWidth=5,e.beginPath(),e.moveTo(c,f),e.lineTo(w,k),e.stroke(),e.strokeStyle="#EAD2A3",e.lineWidth=2.4,e.beginPath(),e.moveTo(c,f),e.lineTo(w,k),e.stroke()};if(d===0)n(i+2,l,i+a-2,l),n(u,r+2,u,r+o-2),e.save(),e.translate(u,l),e.fillStyle="rgba(43, 27, 18, 0.24)",e.beginPath(),e.arc(1,2,9.5,0,Math.PI*2),e.fill(),e.fillStyle="#C81E45",e.strokeStyle=pe,e.lineWidth=2,e.beginPath(),e.ellipse(0,0,9.5,8.8,.2,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8A112F",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,5.5,0,Math.PI*2),e.stroke(),e.fillStyle="rgba(255, 253, 246, 0.45)",e.beginPath(),e.arc(-2.6,-2.5,1.8,0,Math.PI*2),e.fill(),e.restore();else{const c=i+a*.28,f=i+a*.72;n(c,r+2,c,r+o-2),n(f,r+2,f,r+o-2),e.save(),e.translate(c,l),e.fillStyle="rgba(43, 27, 18, 0.22)",e.beginPath(),e.roundRect(-8,-6,17,15,4),e.fill(),e.fillStyle="#B8A99A",e.strokeStyle=pe,e.lineWidth=2,e.beginPath(),e.roundRect(-8.5,-7,17,14,4),e.fill(),e.stroke(),e.strokeStyle="#6E6055",e.lineWidth=1.5,e.beginPath(),e.moveTo(-4,-2),e.lineTo(4,-2),e.moveTo(-4,2),e.lineTo(4,2),e.stroke(),e.restore()}break}}e.restore()}function zt(e,t,i,r,a=.04){const c=lo(t.originCode).header,f=Ee(t.stickerText),w=t.conditionId==="no_address";if(e.save(),e.translate(i,r),e.rotate(a),e.lineJoin="round",e.lineCap="round",w){const s=Re(t.uid,2);e.fillStyle="rgba(255, 248, 232, 0.38)",e.beginPath(),e.roundRect(-51,-26,102,52,6),e.fill(),e.strokeStyle="rgba(43, 27, 18, 0.2)",e.setLineDash([4,3]),e.lineWidth=1.2,e.stroke(),e.setLineDash([]);const y=(p=0,m=0)=>{e.beginPath(),s===0?(e.moveTo(-45+p,-26+m),e.lineTo(45+p,-26+m),e.quadraticCurveTo(51+p,-26+m,51+p,-20+m),e.lineTo(51+p,6+m),e.lineTo(37+p,10+m),e.lineTo(27+p,-26+32.5+m),e.lineTo(13+p,13+m),e.lineTo(-1+p,9+m),e.lineTo(-19+p,17+m),e.lineTo(-33+p,13+m),e.lineTo(-45+p,19+m),e.lineTo(-51+p,15+m),e.lineTo(-51+p,-20+m),e.quadraticCurveTo(-51+p,-26+m,-45+p,-26+m)):(e.moveTo(-45+p,-26+m),e.lineTo(45+p,-26+m),e.quadraticCurveTo(51+p,-26+m,51+p,-20+m),e.lineTo(51+p,17+m),e.lineTo(39+p,12+m),e.lineTo(29+p,18+m),e.lineTo(17+p,-26+35.5+m),e.lineTo(-3+p,13+m),e.lineTo(-15+p,7+m),e.lineTo(-31+p,11+m),e.lineTo(-43+p,-26+32.5+m),e.lineTo(-51+p,10+m),e.lineTo(-51+p,-20+m),e.quadraticCurveTo(-51+p,-26+m,-45+p,-26+m)),e.closePath()};e.fillStyle="rgba(43, 27, 18, 0.18)",y(1.5,2.5),e.fill(),e.save(),y(0,0),e.fillStyle="#FFFDF6",e.fill(),e.clip(),e.fillStyle=c,e.fillRect(-51,-26,102,17),e.strokeStyle=pe,e.lineWidth=1.6,e.beginPath(),e.moveTo(-51,-9),e.lineTo(51,-9),e.stroke(),e.fillStyle="#FFFDF6",e.font='900 10.5px "Nunito Variable", ui-rounded, -apple-system, sans-serif',e.textAlign="left",e.textBaseline="middle",e.fillText(t.originCode,-51+5.5,-26+17/2+.5),e.textAlign="right",e.font="800 9.5px ui-monospace, monospace",e.fillText(St(t.weightKg),51-5.5,-26+17/2+.5),e.fillStyle=pe,e.textAlign="left",e.font='900 9.6px "Nunito Variable", ui-rounded, -apple-system, sans-serif',e.fillText(f,-51+5.5,-1,90),e.restore(),e.strokeStyle=pe,e.lineWidth=2,y(0,0),e.stroke(),e.restore();return}e.fillStyle="rgba(43, 27, 18, 0.18)",e.beginPath(),e.roundRect(-51+1.5,-26+2.5,102,52,6),e.fill(),e.fillStyle="#FFFDF6",e.beginPath(),e.roundRect(-51,-26,102,52,6),e.fill(),e.fillStyle=c,e.beginPath(),e.roundRect(-51,-26,102,17,[6,6,0,0]),e.fill(),e.strokeStyle=pe,e.lineWidth=2.1,e.beginPath(),e.roundRect(-51,-26,102,52,6),e.stroke(),e.lineWidth=1.6,e.beginPath(),e.moveTo(-51,-9),e.lineTo(51,-9),e.stroke(),e.fillStyle="#FFFDF6",e.font='900 10.5px "Nunito Variable", ui-rounded, -apple-system, sans-serif',e.textAlign="left",e.textBaseline="middle",e.fillText(t.originCode,-51+5.5,-26+17/2+.5),e.textAlign="right",e.font="800 9.5px ui-monospace, monospace",e.fillText(St(t.weightKg),51-5.5,-26+17/2+.5),e.fillStyle=pe,e.textAlign="left",e.font='900 10px "Nunito Variable", ui-rounded, -apple-system, sans-serif',e.fillText(f,-51+5.5,-9+10.5,91),e.fillStyle=pe;const k=[2.2,1.2,3.2,1.2,2.2,2.2,1.2,3.2,1.2,2.2,1.2,3.2,2.2,1.2,2.2,1.2,2.5];let h=-45;for(const s of k){if(h+s>45)break;e.fillRect(h,26-15.5,s,9.5),h+=s+2.3}e.restore()}const Me="#2B1B12",st="#FFFDF6",Xe="#FFE44D",no="#42E879",aa="#45CCFF",ho="#F05E1A",sa="#E6224C",la="#7630D9",na="#6223BD",da="rgba(118, 48, 217, 0.38)";function co(e,t,i,r,a,o=Me,u=1.5){const l=r*.33;e.beginPath();for(let d=0;d<8;d++){const n=Math.PI*d/4,c=d%2===0?r:l,f=t+Math.cos(n)*c,w=i+Math.sin(n)*c;d===0?e.moveTo(f,w):e.lineTo(f,w)}e.closePath(),e.fillStyle=a,e.fill(),e.strokeStyle=o,e.lineWidth=u,e.lineJoin="round",e.stroke()}function ha(e,t,i,r,a=Me,o=1.35){e.fillStyle=r,e.strokeStyle=a,e.lineWidth=o,e.beginPath(),e.roundRect(-t/2,-i/2,t,i,Math.min(2.2,i*.38)),e.fill(),e.stroke()}function ca(e,t,i,r=Me,a=1.35){e.fillStyle=i,e.strokeStyle=r,e.lineWidth=a,e.beginPath(),e.arc(0,0,t,0,Math.PI*2),e.fill(),e.stroke(),t>=2.8&&(e.fillStyle=st,e.beginPath(),e.arc(-t*.28,-t*.28,t*.28,0,Math.PI*2),e.fill())}function ua(e,t,i,r,a,o,u){const l=u?.dash??[6,5],d=u?.lineWidth??2.6;e.save(),e.translate(t,i),u?.rotation&&e.rotate(u.rotation),e.lineCap="round",e.setLineDash(l),e.globalAlpha=o*.72,e.strokeStyle=Me,e.lineWidth=d+2.2,e.beginPath(),e.arc(0,0,r,0,Math.PI*2),e.stroke(),e.globalAlpha=o,e.strokeStyle=a,e.lineWidth=d,e.beginPath(),e.arc(0,0,r,0,Math.PI*2),e.stroke(),e.setLineDash([]),e.restore()}function ka(e,t,i,r,a=Xe){const o=r==="down"?3.5:-3.5;e.save(),e.lineCap="round",e.lineJoin="round",e.beginPath(),e.moveTo(t-6,i-o),e.lineTo(t,i+o),e.lineTo(t+6,i-o),e.strokeStyle=Me,e.lineWidth=5.6,e.stroke(),e.strokeStyle=a,e.lineWidth=2.6,e.stroke(),e.restore()}function ui(){return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function ya(e,t,i,r=[Xe,st,no],a=14){if(!ui())for(let o=0;o<a;o++){const u=Math.PI*2*o/a+(Math.random()-.5)*.35,l=54+Math.random()*72,d=Math.round(Math.cos(u)*l),n=Math.round(Math.sin(u)*l-14),c=14+Math.round(Math.random()*10),f=Math.round((Math.random()-.5)*140),w=Math.round(Math.random()*75),k=r[o%r.length],h=document.createElement("span");h.className="pop-spark-particle",h.setAttribute("aria-hidden","true"),h.style.left=`${t}%`,h.style.top=`${i}%`,h.style.setProperty("--sx",`${d}px`),h.style.setProperty("--sy",`${n}px`),h.style.setProperty("--srot",`${f}deg`),h.style.animationDelay=`${w}ms`,h.innerHTML=`<svg width="${c}" height="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5 L14.8 9.2 L22.5 12 L14.8 14.8 L12 22.5 L9.2 14.8 L1.5 12 L9.2 9.2 Z" fill="${k}" stroke="${Me}" stroke-width="2.1" stroke-linejoin="round"/></svg>`,e.appendChild(h),window.setTimeout(()=>h.remove(),680+w)}}const uo={glass:"rattleGlass",metal:"rattleMetal",ticking:"rattleTicking",rustle:"rattleRustle",mystery:"rattleMystery"};class ko{constructor(t,i,r){b(this,"root");b(this,"parcel");b(this,"cb");b(this,"stageEl",null);b(this,"canvas",null);b(this,"ctx",null);b(this,"resizeObserver",null);b(this,"resizeHandler");b(this,"canvasW",0);b(this,"canvasH",0);b(this,"hasDrawnOnce",!1);b(this,"lastXrayBtnKey","");b(this,"sceneCache",new Qr);b(this,"rafId",0);b(this,"lastTs",0);b(this,"beltOffset",0);b(this,"beltTravel",0);b(this,"slideProgress",0);b(this,"exiting",!1);b(this,"destroyed",!1);b(this,"xrayBusy",!1);b(this,"shakeTimer",0);b(this,"soundWaveTimer",0);b(this,"xrayTimer",0);b(this,"rattleBubbleText","");b(this,"rattleBubbleTimer",0);b(this,"skipTimer",null);b(this,"unsubscribeLifecycle",null);b(this,"visibilityHandler");b(this,"keyHandler");b(this,"loop",t=>{if(this.destroyed)return;const i=Math.min(.05,Math.max(.001,(t-this.lastTs)/1e3));this.lastTs=t,document.hidden||A.isPaused||A.isAdOpen||this.cb.isModalOpen()?(!this.hasDrawnOnce||!this.exiting&&this.slideProgress<1)&&(!this.exiting&&this.slideProgress<1&&(this.slideProgress=1),this.draw(),this.hasDrawnOnce=!0):(this.update(i),this.draw(),this.hasDrawnOnce=!0),this.rafId=requestAnimationFrame(this.loop)});this.root=t,this.parcel=i,this.cb=r,this.resizeHandler=()=>{if(this.destroyed)return;const a=this.canvas?.clientWidth||this.stageEl?.clientWidth||0,o=this.canvas?.clientHeight||this.stageEl?.clientHeight||0;a>0&&o>0&&(this.canvasW=a,this.canvasH=o),this.hasDrawnOnce=!1},this.visibilityHandler=()=>{!document.hidden&&!this.destroyed&&(this.sceneCache.invalidate(),this.hasDrawnOnce=!1,this.lastTs=performance.now())},this.keyHandler=a=>{if(document.hidden||A.isPaused||A.isAdOpen||this.cb.isModalOpen()||a.repeat||a.metaKey||a.ctrlKey||a.altKey)return;const o=a.target?.tagName;if(!(o==="INPUT"||o==="TEXTAREA"||o==="SELECT"))if(a.code==="Space"){if(o==="BUTTON")return;if(a.preventDefault(),this.isQuickOpenFreeParcel()){this.handleBuy();return}this.triggerShake()}else if(a.code==="KeyX")this.triggerXray();else if(a.code==="Enter"||a.code==="KeyB"){if(a.code==="Enter"&&o==="BUTTON")return;this.handleBuy()}else(a.code==="ArrowRight"||a.code==="KeyS")&&this.handleSkip()}}mount(){this.destroyed=!1,this.renderDom(),window.addEventListener("keydown",this.keyHandler),window.addEventListener("resize",this.resizeHandler),document.addEventListener("visibilitychange",this.visibilityHandler),window.addEventListener("pageshow",this.visibilityHandler),this.unsubscribeLifecycle?.(),this.unsubscribeLifecycle=A.onLifecycle({onPause:()=>{},onResume:()=>{this.destroyed||(this.sceneCache.invalidate(),this.hasDrawnOnce=!1,this.lastTs=performance.now())}}),this.lastTs=performance.now(),this.loop(this.lastTs)}destroy(){this.destroyed=!0,cancelAnimationFrame(this.rafId),this.skipTimer!==null&&(clearTimeout(this.skipTimer),this.skipTimer=null),this.unsubscribeLifecycle?.(),this.unsubscribeLifecycle=null,this.resizeObserver?.disconnect(),this.resizeObserver=null,window.removeEventListener("keydown",this.keyHandler),window.removeEventListener("resize",this.resizeHandler),document.removeEventListener("visibilitychange",this.visibilityHandler),window.removeEventListener("pageshow",this.visibilityHandler)}isParcelFree(){return this.parcel.price<=0||!!this.parcel.isGoldenFree}setParcel(t){this.skipTimer!==null&&(clearTimeout(this.skipTimer),this.skipTimer=null),this.parcel=t,this.slideProgress=0,this.exiting=!1,this.shakeTimer=0,this.soundWaveTimer=0,this.xrayTimer=0,this.rattleBubbleTimer=0,this.rattleBubbleText="",this.hasDrawnOnce=!1,this.syncParcelUi()}isQuickOpenFreeParcel(){return this.isParcelFree()&&($.data.parcelsOpened===0||!!this.parcel.isGoldenFree)}updateMicroHint(){const t=this.root.querySelector(".shake-micro-hint");if(!t)return;const i=A.isTouchDevice();if(this.isQuickOpenFreeParcel()){t.classList.add("is-free-cta");const r=this.parcel.isGoldenFree?i?"goldenBoxHint":"goldenBoxHintDesktop":i?"firstBoxHint":"firstBoxHintDesktop";t.innerHTML=`${J("sparkle","sm")} ${L(r)}`}else t.classList.remove("is-free-cta"),t.innerHTML=`${J("tap","sm")} ${L(i?"shakeHint":"shakeHintDesktop")}`}syncParcelUi(){const t=Ce[this.parcel.tier],i=this.isParcelFree(),r=!!this.parcel.isGoldenFree,a=i?L("freeGoldenBadge"):le(this.parcel.price),o=L(i?"openParcelFree":"buyParcel"),u=this.root.querySelector(".conveyor-tier-badge");if(u){u.style.setProperty("--tier-color",t.badgeColor),u.classList.toggle("is-boosted",r);const f=u.querySelector('[data-role="tier-name"]');f&&(f.textContent=Ee(t.name));const w=u.querySelector('[data-role="tier-boost-tag"]');w&&(r?(w.innerHTML=ee("sparkle","xs"),w.style.display="inline-flex"):w.style.display="none")}const l=this.root.querySelector('[data-role="buy-label"]');l&&(l.textContent=o);const d=this.root.querySelector(".btn-price");d&&(d.textContent=a);const n=this.root.querySelector(".xray-overlay");n&&(n.style.display="none",n.innerHTML="");const c=this.root.querySelector(".rattle-bubble");c&&(c.style.display="none"),this.updateMicroHint(),this.refreshButtons()}refreshButtons(){const t=this.root.querySelector('[data-action="skip"]'),i=this.root.querySelector('[data-action="xray"]'),r=this.root.querySelector('[data-action="buy"]'),a=this.root.querySelector('[data-action="golden-claim"]'),o=this.root.querySelector('[data-role="golden-streak"]'),u=$.goldenEventReady&&A.isRewardedAvailable();if(a&&(a.style.display=u?"inline-flex":"none"),o){const l=$.data.parcelsOpened||0,d=l%5,n=!u&&!this.parcel.isGoldenFree&&l>=1;if(o.style.display=n?"inline-flex":"none",n){o.classList.toggle("is-almost",d===4),o.title=`${L("goldenShort")} (${d}/5)`;const c=o.querySelector('[data-role="streak-count"]');c&&(c.textContent=`${d}/5`),o.querySelectorAll(".golden-pip").forEach((f,w)=>{f.classList.toggle("filled",w<d)})}}if(t){const l=!!this.parcel.isGoldenFree||$.data.parcelsOpened===0;t.disabled=l,t.classList.toggle("btn-disabled",l)}if(i){const l=A.hasPurchase("unlimited_xray"),d=Le($.data),n=$.data.xrayCharges,c=$.getXrayNextRegenSec(),f=A.isRewardedAvailable(),w=`${l?1:0}|${n}|${d}|${c}|${this.parcel.xrayRevealed?1:0}|${f?1:0}`;if(w!==this.lastXrayBtnKey)if(this.lastXrayBtnKey=w,l)i.innerHTML=`
            <span class="btn-buy-top">${ee("xray","md")}<span>${L("xrayScan")}</span></span>
            <span class="btn-sub-pill is-inf">${ee("infinity","xs")}</span>
          `,i.disabled=!1,i.classList.remove("btn-ad","btn-disabled");else if(n>0||this.parcel.xrayRevealed){const h=n<d&&c>0?` (${ct(c)})`:"";i.innerHTML=`
            <span class="btn-buy-top">${ee("xray","md")}<span>${L("xrayScan")}</span></span>
            <span class="btn-sub-pill">${n}/${d}${h}</span>
          `,i.disabled=!1,i.classList.remove("btn-ad","btn-disabled")}else if(f){const h=c>0?` (${ct(c)})`:"";i.innerHTML=`
            <span class="btn-buy-top"><span>${L("xrayRefillAd")}</span></span>
            <span class="btn-sub-pill">0/${d}${h}</span>
          `,i.disabled=!1,i.classList.remove("btn-disabled"),i.classList.add("btn-ad")}else{const h=c>0?` (${ct(c)})`:"";i.innerHTML=`
            <span class="btn-buy-top">${ee("xray","md")}<span>${L("xrayScan")}</span></span>
            <span class="btn-sub-pill">0/${d}${h}</span>
          `,i.disabled=!0,i.classList.remove("btn-ad"),i.classList.add("btn-disabled")}const k=Ke($.data)?.id==="first_xray"&&($.data.missionStats?.xrays||0)===0&&!this.parcel.xrayRevealed;i.classList.toggle("btn-xray-pulse",k)}if(r){const l=this.isParcelFree()||$.data.money>=this.parcel.price;r.classList.toggle("btn-disabled",!l),r.classList.toggle("btn-pulse-cta",$.data.parcelsOpened===0)}}renderDom(){const t=Ce[this.parcel.tier],i=this.isParcelFree(),r=!!this.parcel.isGoldenFree,a=i?L("freeGoldenBadge"):le(this.parcel.price),o=L(i?"openParcelFree":"buyParcel"),u=i||$.data.money>=this.parcel.price,l=r?ee("sparkle","xs"):"";this.lastXrayBtnKey="",this.hasDrawnOnce=!1,this.root.innerHTML=`
      <div class="phase-conveyor">
        <div class="conveyor-stage">
          <canvas class="conveyor-canvas"></canvas>
          <div class="xray-overlay" style="display:none"></div>
          <div class="rattle-bubble" style="display:none"></div>
          <div class="conveyor-tier-badge ${r?"is-boosted":""}" style="--tier-color:${t.badgeColor}">
            <span class="tier-dot"></span>
            <span data-role="tier-name">${Ee(t.name)}</span>
            <span class="tier-boost-tag" data-role="tier-boost-tag" style="display:${r?"inline-flex":"none"}">${l}</span>
          </div>
          <button
            class="golden-fab"
            type="button"
            data-action="golden-claim"
            style="display:none"
            title="${L("goldenBanner")}"
          >
            ${ee("sparkle","sm")}
            <span>${L("goldenShortAd")}</span>
          </button>
          <div class="golden-streak-pill" data-role="golden-streak" style="display:none" title="${L("goldenShort")}">
            ${ee("sparkle","xs")}
            <span class="golden-streak-pips" aria-hidden="true">
              <span class="golden-pip"></span><span class="golden-pip"></span><span class="golden-pip"></span><span class="golden-pip"></span><span class="golden-pip"></span>
            </span>
            <span class="golden-streak-count" data-role="streak-count">1/5</span>
          </div>
          <button class="shake-micro-hint" type="button" data-action="hint-cta">${J("tap","sm")} ${L("shakeHint")}</button>
        </div>

        <div class="conveyor-actions">
          <button class="btn btn-secondary btn-skip ${r?"btn-disabled":""}" type="button" data-action="skip" ${r?"disabled":""}>
            ${ee("skip","md")}<span>${L("skipParcel")}</span>
          </button>
          <button class="btn btn-xray" type="button" data-action="xray"></button>
          <button class="btn btn-primary btn-buy ${u?"":"btn-disabled"}" type="button" data-action="buy">
            <span class="btn-buy-top">${ee("parcel","md")}<span data-role="buy-label">${o}</span></span>
            <span class="btn-price">${a}</span>
          </button>
        </div>
      </div>
    `,this.stageEl=this.root.querySelector(".conveyor-stage"),this.canvas=this.root.querySelector(".conveyor-canvas"),this.ctx=this.canvas?.getContext("2d")||null,this.canvasW=0,this.canvasH=0,this.resizeObserver?.disconnect(),this.resizeObserver=null;const d=this.stageEl??this.canvas;d&&typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(c=>{const f=c[0]?.contentRect;f&&f.width>0&&f.height>0&&(this.canvasW=f.width,this.canvasH=f.height,this.hasDrawnOnce=!1)}),this.resizeObserver.observe(d)),this.resizeCanvas();const n=()=>{if(this.isQuickOpenFreeParcel()){this.handleBuy();return}this.triggerShake()};this.canvas?.addEventListener("pointerdown",n),this.root.querySelector('[data-action="hint-cta"]')?.addEventListener("click",n),this.root.querySelector('[data-action="skip"]')?.addEventListener("click",()=>{this.handleSkip()}),this.root.querySelector('[data-action="xray"]')?.addEventListener("click",()=>{this.triggerXray()}),this.root.querySelector('[data-action="buy"]')?.addEventListener("click",()=>{this.handleBuy()}),this.root.querySelector('[data-action="golden-claim"]')?.addEventListener("click",()=>{W.playClick(),this.cb.onClaimGolden()}),this.updateMicroHint(),this.refreshButtons()}resizeCanvas(){if(!this.canvas)return!1;const t=this.canvas.clientWidth||this.stageEl?.clientWidth||this.canvasW,i=this.canvas.clientHeight||this.stageEl?.clientHeight||this.canvasH;if(t<10||i<10)return!1;this.canvasW=t,this.canvasH=i;const r=Math.min(window.devicePixelRatio||1,2),a=Math.max(1,Math.round(t*r)),o=Math.max(1,Math.round(i*r));return(this.canvas.width!==a||this.canvas.height!==o)&&(this.canvas.width=a,this.canvas.height=o),!0}triggerShake(){if(this.exiting||this.xrayBusy||this.destroyed)return;this.shakeTimer=.48,this.soundWaveTimer=.7,W.playRattle(this.parcel.rattle),this.rattleBubbleText=L(uo[this.parcel.rattle]),this.rattleBubbleTimer=1.65;const t=this.root.querySelector(".rattle-bubble");t&&(t.innerHTML=`${J("soundWave","md")}<span>${this.rattleBubbleText}</span>`,t.style.display="inline-flex",t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop")),$.data.parcelsOpened===0&&U.trackTutorialStep("first_shake",1),$.data.tutorialStep===0&&($.advanceTutorial(1),this.refreshButtons())}async triggerXray(){if(!(this.exiting||this.xrayBusy||this.destroyed)){if(this.parcel.xrayRevealed){if(this.xrayTimer>.2)return;this.xrayTimer=3,W.playXray(),this.showXrayOverlay();return}if(!A.hasPurchase("unlimited_xray")&&$.data.xrayCharges<=0){if(!A.isRewardedAvailable())return;this.xrayBusy=!0;try{await A.showRewardedVideo()?($.refillXray(3),W.playUpgrade(),this.destroyed||this.refreshButtons()):this.destroyed||this.cb.onToast(L("adUnavailable"))}finally{this.xrayBusy=!1}return}this.xrayTimer>.2||$.useXrayCharge()&&(this.parcel.xrayRevealed=!0,this.xrayTimer=3,$.data.parcelsOpened<=2&&U.trackTutorialStep("first_xray",2),W.playXray(),this.showXrayOverlay(),this.refreshButtons())}}showXrayOverlay(){const t=this.root.querySelector(".xray-overlay");if(!t)return;const i=_i($.data),r=Gi($.data),a=Vi($.data);let o=0;const u=this.parcel.items.map(n=>{const c=Ae[n.templateId];if(!c)return"";const f=ft[n.rarity],w=i&&!$.data.collectionIds.includes(c.id),k=r&&n.isDirty;return a&&(o+=Qt(n,$.data)),`
          <div class="xray-item" style="--rar:${f.color}">
            ${w?`<span class="xray-new-tag">${L("xrayNewShort")}</span>`:""}
            ${k?`<span class="xray-dirty-tag" title="${L("scrubTitle")}">${ee("sparkle","xs")}</span>`:""}
            <div class="xray-svg">${Xr(c,{xray:!0,size:96})}</div>
            <div class="xray-rar">${Ee(f.name)}</div>
          </div>
        `}).join("");let l="";if(a){const n=this.parcel.price,c=n<=0||o>=n*1.15,f=!c&&o>=n*.85,w=c?"is-profit":f?"is-even":"is-risk",k=L(c?"xrayVerdictProfit":f?"xrayVerdictFair":"xrayVerdictRisk");l=`<div class="xray-verdict ${w}"><span>${k}</span><b>~${le(o)}</b></div>`}const d=this.parcel.items.length<=1?"is-one":this.parcel.items.length===2?"is-two":"is-three";t.innerHTML=`<div class="xray-scanline"></div><div class="xray-stack"><div class="xray-items ${d}">${u}</div>${l}</div>`,t.style.display="flex"}handleSkip(){if(this.exiting||this.xrayBusy||this.destroyed||this.parcel.isGoldenFree||$.data.parcelsOpened===0)return;W.playSkip(),this.exiting=!0,this.slideProgress=Math.max(1,this.slideProgress);const t=1+$.data.upgrades.speed*.14,i=Math.max(115,Math.min(250,Math.round(240/t)));this.skipTimer=window.setTimeout(()=>{this.skipTimer=null,this.cb.onSkip()},i)}handleBuy(){if(!(this.exiting||this.xrayBusy||this.destroyed)){if(We($.data.parcelsOpened),!this.isParcelFree()&&!$.spendMoney(this.parcel.price)){W.playError(),this.cb.onToast(L("notEnoughCoins"));return}W.playClick(),$.advanceTutorial(2),this.cb.onBuy(this.parcel)}}update(t){const i=1+$.data.upgrades.speed*.14;let r=0;if(!this.exiting&&this.slideProgress<1?(this.slideProgress=Math.min(1,this.slideProgress+t*2.5*i),r=t*165*i):this.exiting?(this.slideProgress+=t*3.6*i,r=t*230*i):r=0,this.beltTravel+=r,this.beltOffset=this.beltTravel%32,this.shakeTimer>0&&(this.shakeTimer=Math.max(0,this.shakeTimer-t)),this.soundWaveTimer>0&&(this.soundWaveTimer=Math.max(0,this.soundWaveTimer-t)),this.rattleBubbleTimer>0&&(this.rattleBubbleTimer=Math.max(0,this.rattleBubbleTimer-t),this.rattleBubbleTimer===0)){const a=this.root.querySelector(".rattle-bubble");a&&(a.style.display="none")}if(this.xrayTimer>0&&(this.xrayTimer=Math.max(0,this.xrayTimer-t),this.xrayTimer===0)){const a=this.root.querySelector(".xray-overlay");a&&(a.style.display="none")}}draw(){if(!this.canvas||!this.ctx||!this.resizeCanvas())return;const t=this.ctx,i=Math.min(window.devicePixelRatio||1,2),r=this.canvas.width/i,a=this.canvas.height/i;t.save(),t.scale(i,i),t.clearRect(0,0,r,a);const o=ce($.data.currentLocation),u=Yr(o.id),l=performance.now()*.001,d=a*.72,n=20,c=d-n,f=Math.min(62,Math.max(Math.min(52,a*.28),a*.16)),w=d+f;this.sceneCache.draw(t,o.id,r,a,i,c,w),oo(t,o.id,r,c,l),ao(t,o.id,r,c,l);const k=Math.max(0,a-w);if(k>0)for(const R of[r*.17,r*.83])t.fillStyle="rgba(20, 12, 8, 0.24)",t.beginPath(),t.ellipse(R,a-2,16,4.5,0,0,Math.PI*2),t.fill(),t.fillStyle=u.legFill,t.fillRect(R-9,w,18,k),t.fillStyle=u.legHighlight,t.fillRect(R-7,w,5,k),t.fillStyle="rgba(20, 12, 8, 0.28)",t.fillRect(R-11,w,22,6),u.legAccent&&(t.fillStyle=u.legAccent,t.fillRect(R-9,w+Math.min(18,k*.32),18,4.5)),t.strokeStyle="#2B1B12",t.lineWidth=2.4,t.strokeRect(R-9,w,18,k);const h=t.createLinearGradient(0,c,0,d);h.addColorStop(0,u.deckTop),h.addColorStop(1,u.deckBottom),t.fillStyle=h,t.fillRect(0,c,r,n),t.fillStyle=u.backRailFill,t.fillRect(0,c-4.5,r,5.5),t.fillStyle="#2B1B12",t.fillRect(0,c-5.5,r,2.2),t.fillRect(0,c+.5,r,2);const s=32;for(let R=-s+this.beltOffset;R<r+s;R+=s)t.fillStyle="rgba(43, 27, 18, 0.36)",t.fillRect(R,c+3,4,n-4),t.fillStyle="rgba(255, 250, 240, 0.16)",t.fillRect(R+4,c+3,2,n-4);const y=t.createLinearGradient(0,d,0,w);if(y.addColorStop(0,u.chassisTop),y.addColorStop(1,u.chassisBottom),t.fillStyle=y,t.fillRect(0,d,r,f),u.bumperMode==="hazard"){t.save(),t.beginPath(),t.rect(0,d,r,9.5),t.clip(),t.fillStyle="#FFE44D",t.fillRect(0,d,r,9.5),t.fillStyle="#2B1B12";for(let R=-18;R<r+24;R+=22)t.beginPath(),t.moveTo(R,d+9.5),t.lineTo(R+9,d+9.5),t.lineTo(R+15,d),t.lineTo(R+6,d),t.closePath(),t.fill();t.restore()}else{const R=t.createLinearGradient(0,d,0,d+9.5);if(u.bumperMode==="sky"?(R.addColorStop(0,"#7DD3FC"),R.addColorStop(1,"#0284C7")):u.bumperMode==="brass"?(R.addColorStop(0,"#FFF1B8"),R.addColorStop(.55,"#F2C96B"),R.addColorStop(1,"#B87B1E")):u.bumperMode==="neon"?(R.addColorStop(0,"#6EE7B7"),R.addColorStop(1,"#059669")):(R.addColorStop(0,"#FFE44D"),R.addColorStop(1,"#FFAD14")),t.fillStyle=R,t.fillRect(0,d,r,9.5),u.bumperMode==="brass"){t.fillStyle="#7C4B0C";for(let v=16;v<r-8;v+=34)t.beginPath(),t.arc(v,d+4.8,1.4,0,Math.PI*2),t.fill()}}t.fillStyle="#2B1B12",t.fillRect(0,d-1.2,r,2.4),t.fillRect(0,d+8.5,r,2.2),t.fillRect(0,w-2.4,r,2.6),u.underGlow&&(t.fillStyle=u.underGlow,t.fillRect(0,w,r,3));for(let R=-s+this.beltOffset;R<r+s;R+=s)t.fillStyle=u.deckTop,t.fillRect(R-1,d-2.5,6,5),t.strokeStyle="#2B1B12",t.lineWidth=1.8,t.strokeRect(R-1,d-2.5,6,5);const p=d+9+(f-11)*.5,m=Math.min(11.5,(f-22)*.48);t.fillStyle="#1D1815",t.fillRect(0,p-m-3,r,m*2+6),t.strokeStyle="#2B1B12",t.lineWidth=2,t.beginPath(),t.moveTo(0,p-m-3),t.lineTo(r,p-m-3),t.moveTo(0,p+m+3),t.lineTo(r,p+m+3),t.stroke();const B=this.beltTravel/Math.max(8,m);for(let R=26;R<r-12;R+=48)Math.abs(R-r/2)<62||(t.save(),t.translate(R,p),t.beginPath(),t.arc(0,0,m,0,Math.PI*2),t.fillStyle=u.rollerFill,t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=2.3,t.stroke(),t.rotate(B),t.strokeStyle=u.rollerSpoke,t.lineWidth=2,t.beginPath(),t.moveTo(-m+3,0),t.lineTo(m-3,0),t.moveTo(0,-m+3),t.lineTo(0,m-3),t.stroke(),t.beginPath(),t.arc(0,0,3.2,0,Math.PI*2),t.fillStyle=u.rollerHub,t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=1.6,t.stroke(),t.restore());const T=104,g=30,F=r/2-T/2,H=p-g/2;t.fillStyle=u.lcdBezel,t.beginPath(),t.roundRect(F-5,H-4,T+10,g+8,9),t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=2.4,t.stroke(),t.fillStyle="#181412",t.beginPath(),t.roundRect(F,H,T,g,6),t.fill(),t.strokeStyle="#2B1B12",t.lineWidth=1.8,t.stroke();const M=!this.exiting&&this.slideProgress>.92;let P=M?u.lcdTextActive:"#857970",C=null;M&&Wi($.data)&&(this.parcel.weightKg>=3.2||this.parcel.items.length>=3?(P="#FFE44D",C="#42E879"):this.parcel.weightKg<=1.15&&this.parcel.items.length===1&&(P="#FF8FA3",C="#FF4D6D")),t.fillStyle=P,t.font="800 13px ui-monospace, SFMono-Regular, Menlo, monospace",t.textAlign="center",t.textBaseline="middle";const _=L("weightUnit").toUpperCase(),K=M?St(this.parcel.weightKg,!0):`---${cr()}- ${_}`;t.fillText(K,r/2+(C?4:0),p+.5),C&&(t.fillStyle=C,t.beginPath(),t.arc(F+10,p+.5,3.2,0,Math.PI*2),t.fill());const te=R=>1-Math.pow(1-Math.min(1,R),3);let ie=r/2;this.exiting?ie=r/2+r*.85*(this.slideProgress-1):ie=-110+(r/2+110)*te(this.slideProgress);const Z=this.shakeTimer>0?Math.sin(this.shakeTimer*52)*.14*(this.shakeTimer/.48):0,j=this.shakeTimer>0?Math.abs(Math.sin(this.shakeTimer*26))*12:0,oe=d-8,Te=oe-j,X=Math.max(0,Math.min(1,(r-380)/380)),x=.78+X*.34,Be=.38,Ze=.56+X*.06,ye=Math.min(x,a*Be/186,r*Ze/224);if(t.fillStyle="rgba(43, 27, 18, 0.28)",t.beginPath(),t.ellipse(ie,oe+1.5,Math.max(46,(88-j*.8)*ye),7*ye,0,0,Math.PI*2),t.fill(),this.soundWaveTimer>0){const R=1-this.soundWaveTimer/.7,v=Math.max(0,1-R*R);t.save(),t.lineCap="round",t.lineJoin="round",t.globalAlpha=v;for(const G of[-1,1]){const E=ie+G*(88*ye+R*26),z=Te-78*ye,Y=G>0?0:Math.PI,fe=15+R*18;t.beginPath(),t.arc(E,z,fe,Y-.68,Y+.68),t.strokeStyle=Me,t.lineWidth=7,t.stroke(),t.strokeStyle=ho,t.lineWidth=3.4,t.stroke();const _e=26+R*26;t.globalAlpha=v*.85,t.beginPath(),t.arc(E+G*2,z,_e,Y-.56,Y+.56),t.strokeStyle=Me,t.lineWidth=5.4,t.stroke(),t.strokeStyle=Xe,t.lineWidth=2.4,t.stroke(),t.globalAlpha=v}t.restore()}t.save(),t.translate(ie,Te),t.scale(ye,ye),t.rotate(Z),this.drawParcelArt(t,this.parcel,l),t.restore(),t.restore()}drawParcelArt(t,i,r){const a=i.tier,o=Ce[a],u=i.conditionId,l=u==="dented",d=u==="inspected",n=l?Re(i.uid,4):-1,c=d?Re(i.uid,2):-1,f=u==="wax_sealed"?Re(i.uid,2):-1,w=a==="suitcase"?220:208,k=a==="suitcase"?142:156,h=-w/2,s=-k,y=21,p=17,m="#2B1B12";t.lineJoin="round",t.lineCap="round";const B=(T,g=14)=>{const F=(H,M,P,C)=>{const _=(H+M)/2,K=M-H;t.fillStyle=C,t.strokeStyle=m,t.lineWidth=2.2,t.beginPath(),t.moveTo(H,T+4),t.quadraticCurveTo(H+K*.12,T-P*.9,_-K*.14,T-P),t.quadraticCurveTo(_,T-P*.6,_+K*.16,T-P*.92),t.quadraticCurveTo(M-K*.08,T-P*.78,M,T+4),t.closePath(),t.fill(),t.stroke()};F(-60,4,g,"#EAD6B2"),F(-12,58,g*.88,"#FFF3D6"),F(-34,24,g*.62,"#FFFDF6")};if(a==="golden"){const g=114*(.92+.08*Math.sin(r*3.2)),F=t.createRadialGradient(0,-k/2,18,0,-k/2,g);F.addColorStop(0,"rgba(255, 228, 77, 0.62)"),F.addColorStop(1,"rgba(255, 228, 77, 0)"),t.fillStyle=F,t.beginPath(),t.arc(0,-k/2,g,0,Math.PI*2),t.fill();const H=[[h-14,s-16,9.5,0,Xe],[h+w+15,s-8,8.5,1.7,st],[h-18,-32,7.5,3.1,st],[h+w+14,-46,9,4.6,Xe]];for(const[M,P,C,_,K]of H){const te=.35+.65*Math.pow(.5+.5*Math.sin(r*3.4+_),2);t.save(),t.translate(M,P+Math.sin(r*2.2+_)*3),t.globalAlpha=.5+te*.5,co(t,0,0,C*(.65+te*.4),K,Me,1.5),t.restore()}}if(a==="suitcase"){const T=d&&c%2===1;if(t.save(),d){const M=T?h+14:h+w-14;t.translate(M,s),t.rotate(T?-.09:.09),t.translate(-M,-s-10)}else l&&(t.translate(0,s),t.rotate(n===1?.045:-.045),t.translate(0,-s));t.strokeStyle=m,t.lineWidth=11,t.beginPath(),t.moveTo(-26,s-6),t.lineTo(-26,s-23),t.lineTo(26,s-23),t.lineTo(26,s-6),t.stroke(),t.strokeStyle="#FFAD14",t.lineWidth=5.5,t.stroke(),t.fillStyle=o.colorMain,t.beginPath(),t.roundRect(h+5,s-11,w-10,22,10),t.fill(),t.strokeStyle=m,t.lineWidth=2.8,t.stroke(),t.restore(),d&&(t.fillStyle="#24160F",t.beginPath(),t.roundRect(h+10,s-9,w-20,14,4),t.fill(),B(s+2,9));const g=()=>{const M=h+w;t.beginPath(),l&&n===1?(t.moveTo(h+15,s),t.lineTo(M-48,s),t.lineTo(M-30,s+12),t.lineTo(M-14,s+16),t.lineTo(M-9,s+36),t.lineTo(M,s+56),t.lineTo(M,-15),t.quadraticCurveTo(M,0,M-15,0),t.lineTo(h+15,0),t.quadraticCurveTo(h,0,h,-15),t.lineTo(h,s+15),t.quadraticCurveTo(h,s,h+15,s),t.closePath()):l&&n===3?(t.moveTo(h+15,s),t.lineTo(M-15,s),t.quadraticCurveTo(M,s,M,s+15),t.lineTo(M,s+40),t.lineTo(M-10,s+k*.54),t.lineTo(M,s+k-38),t.lineTo(M,-15),t.quadraticCurveTo(M,0,M-15,0),t.lineTo(h+15,0),t.quadraticCurveTo(h,0,h,-15),t.lineTo(h,s+k-38),t.lineTo(h+11,s+k*.52),t.lineTo(h,s+40),t.lineTo(h,s+15),t.quadraticCurveTo(h,s,h+15,s),t.closePath()):l&&n===2?(t.moveTo(h+15,s),t.lineTo(h+56,s),t.quadraticCurveTo(0,s+16,M-56,s),t.lineTo(M-15,s),t.quadraticCurveTo(M,s,M,s+15),t.lineTo(M,-15),t.quadraticCurveTo(M,0,M-15,0),t.lineTo(h+15,0),t.quadraticCurveTo(h,0,h,-15),t.lineTo(h,s+15),t.quadraticCurveTo(h,s,h+15,s),t.closePath()):l?(t.moveTo(h+48,s),t.lineTo(M-15,s),t.quadraticCurveTo(M,s,M,s+15),t.lineTo(M,-15),t.quadraticCurveTo(M,0,M-15,0),t.lineTo(h+15,0),t.quadraticCurveTo(h,0,h,-15),t.lineTo(h,s+56),t.lineTo(h+9,s+36),t.lineTo(h+14,s+16),t.lineTo(h+30,s+12),t.closePath()):t.roundRect(h,s,w,k,15)},F=t.createLinearGradient(0,s,0,0);F.addColorStop(0,o.colorMain),F.addColorStop(1,o.colorDark),t.fillStyle=F,g(),t.fill(),t.save(),g(),t.clip(),t.fillStyle="rgba(255, 255, 255, 0.24)",t.beginPath(),t.roundRect(h+10,s+6,w-20,10,5),t.fill(),t.fillStyle="rgba(43, 27, 18, 0.16)",t.beginPath(),t.roundRect(h+2,-14,w-4,12,[0,0,12,12]),t.fill(),t.restore(),t.strokeStyle=m,t.lineWidth=3,g(),t.stroke(),t.lineWidth=2.2;const H=T?1:0;for(let M=0;M<2;M++){const P=M===0?h+20:h+w-36;t.save(),d&&M===H?(t.translate(P+8,s+52),t.rotate(T?.18:-.18),t.fillStyle="#6B341C",t.strokeStyle=m,t.fillRect(-8,-42,16,40),t.strokeRect(-8,-42,16,40),t.fillRect(-8,0,16,k-54),t.strokeRect(-8,0,16,k-54),t.fillStyle="#FFE44D",t.beginPath(),t.roundRect(-11,-12,22,14,3.5),t.fill(),t.stroke()):(t.save(),g(),t.clip(),t.fillStyle="#6B341C",t.strokeStyle=m,t.fillRect(P,s+1,16,k-2),t.strokeRect(P,s+1,16,k-2),t.fillStyle="#FFE44D",t.beginPath(),t.roundRect(P-3,s+40,22,14,3.5),t.fill(),t.stroke(),t.restore()),t.restore()}t.save(),g(),t.clip(),Kt(t,i,h,s,w,k,0,s+Math.round(k*.38)),t.restore(),t.strokeStyle=m,t.lineWidth=3,g(),t.stroke(),zt(t,i,0,s+k-36,.025);return}else{const T=a==="cardboard"||a==="fragile"||a==="golden",g=h+w;if(d&&T)if(c===0){t.fillStyle=o.colorDark,t.strokeStyle=m,t.lineWidth=2.6,t.beginPath(),t.moveTo(h+p,s-y),t.lineTo(g-p,s-y),t.lineTo(g-p+8,s-y-28),t.lineTo(h+p-8,s-y-28),t.closePath(),t.fill(),t.fillStyle="rgba(43, 27, 18, 0.14)",t.fill(),t.stroke();const C=t.createLinearGradient(0,s-y,0,s);C.addColorStop(0,"#543828"),C.addColorStop(1,"#24160F"),t.fillStyle=C,t.beginPath(),t.moveTo(h+p,s-y),t.lineTo(g-p,s-y),t.lineTo(g,s),t.lineTo(h,s),t.closePath(),t.fill(),t.strokeStyle=m,t.lineWidth=2.8,t.stroke(),t.fillStyle=o.colorMain,t.strokeStyle=m,t.lineWidth=2.6,t.beginPath(),t.moveTo(h+p,s-y),t.lineTo(h,s),t.lineTo(h-36,s-32),t.lineTo(h+p-36,s-y-32),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill(),t.fillStyle=o.tapeColor,t.beginPath(),t.moveTo(h-24,s-21),t.lineTo(h-36,s-32),t.lineTo(h+p-36,s-y-32),t.lineTo(h+p-24,s-y-21),t.closePath(),t.fill(),t.strokeStyle=m,t.lineWidth=2.6,t.beginPath(),t.moveTo(h+p,s-y),t.lineTo(h,s),t.lineTo(h-36,s-32),t.lineTo(h+p-36,s-y-32),t.closePath(),t.stroke(),t.fillStyle=o.colorMain,t.beginPath(),t.moveTo(g-p,s-y),t.lineTo(g,s),t.lineTo(g+36,s-28),t.lineTo(g-p+36,s-y-28),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill(),t.fillStyle=o.tapeColor,t.beginPath(),t.moveTo(g+24,s-19),t.lineTo(g+36,s-28),t.lineTo(g-p+36,s-y-28),t.lineTo(g-p+24,s-y-19),t.closePath(),t.fill(),t.strokeStyle=m,t.lineWidth=2.6,t.beginPath(),t.moveTo(g-p,s-y),t.lineTo(g,s),t.lineTo(g+36,s-28),t.lineTo(g-p+36,s-y-28),t.closePath(),t.stroke(),B(s+2,14)}else{const C=t.createLinearGradient(0,s-y,0,s);C.addColorStop(0,"#543828"),C.addColorStop(1,"#24160F"),t.fillStyle=C,t.beginPath(),t.moveTo(h+p,s-y),t.lineTo(g-p,s-y),t.lineTo(g,s),t.lineTo(h,s),t.closePath(),t.fill(),t.strokeStyle=m,t.lineWidth=2.8,t.stroke(),B(s+2,10),t.fillStyle=o.colorMain,t.strokeStyle=m,t.lineWidth=2.6,t.beginPath(),t.moveTo(h+p,s-y),t.lineTo(h,s),t.lineTo(-14,s-16),t.lineTo(-6,s-y-14),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.24)",t.fill(),t.stroke(),t.fillStyle=o.colorMain,t.beginPath(),t.moveTo(g-p,s-y),t.lineTo(g,s),t.lineTo(14,s-12),t.lineTo(6,s-y-11),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill(),t.stroke()}else if(d&&!T){const C=c%2===1;t.fillStyle="#24160F",t.beginPath(),t.moveTo(h+6,C?s-2:s-15),t.lineTo(g-6,C?s-15:s-2),t.lineTo(g,s+2),t.lineTo(h,s+2),t.closePath(),t.fill(),B(s+2,9),t.save();const _=C?h:g;t.translate(_,s),t.rotate(C?-.09:.09),t.translate(-_,-s),t.fillStyle=o.colorMain,t.beginPath(),t.moveTo(h+p,s-y),t.lineTo(g-p,s-y),t.lineTo(g,s),t.lineTo(h,s),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.28)",t.fill(),t.strokeStyle=m,t.lineWidth=2.8,t.stroke(),t.restore()}else if(l&&n===0)t.fillStyle=o.colorMain,t.beginPath(),t.moveTo(h+p+16,s-y+7),t.lineTo(g-p,s-y),t.lineTo(g,s),t.lineTo(h+46,s),t.lineTo(h+28,s+13),t.lineTo(h+12,s+17),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.25)",t.fill(),t.fillStyle="rgba(43, 27, 18, 0.2)",t.beginPath(),t.moveTo(h+p+16,s-y+7),t.lineTo(h+58,s-y+2),t.lineTo(h+46,s),t.lineTo(h+28,s+13),t.lineTo(h+12,s+17),t.closePath(),t.fill(),t.strokeStyle=m,t.lineWidth=2.8,t.beginPath(),t.moveTo(h+p+16,s-y+7),t.lineTo(g-p,s-y),t.lineTo(g,s),t.lineTo(h+46,s),t.lineTo(h+28,s+13),t.lineTo(h+12,s+17),t.closePath(),t.stroke();else if(l&&n===1)t.fillStyle=o.colorMain,t.beginPath(),t.moveTo(h+p,s-y),t.lineTo(g-p-16,s-y+7),t.lineTo(g-12,s+17),t.lineTo(g-28,s+13),t.lineTo(g-46,s),t.lineTo(h,s),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.25)",t.fill(),t.fillStyle="rgba(43, 27, 18, 0.2)",t.beginPath(),t.moveTo(g-p-16,s-y+7),t.lineTo(g-58,s-y+2),t.lineTo(g-46,s),t.lineTo(g-28,s+13),t.lineTo(g-12,s+17),t.closePath(),t.fill(),t.strokeStyle=m,t.lineWidth=2.8,t.beginPath(),t.moveTo(h+p,s-y),t.lineTo(g-p-16,s-y+7),t.lineTo(g-12,s+17),t.lineTo(g-28,s+13),t.lineTo(g-46,s),t.lineTo(h,s),t.closePath(),t.stroke();else if(l&&n===2)t.fillStyle=o.colorMain,t.beginPath(),t.moveTo(h+p,s-y),t.quadraticCurveTo(0,s-y+13,g-p,s-y),t.lineTo(g,s),t.lineTo(g-48,s),t.quadraticCurveTo(0,s+19,h+48,s),t.lineTo(h,s),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.22)",t.fill(),t.fillStyle="rgba(43, 27, 18, 0.16)",t.beginPath(),t.moveTo(-40,s-y+5),t.quadraticCurveTo(0,s-y+14,40,s-y+5),t.lineTo(48,s+2),t.quadraticCurveTo(0,s+19,-48,s+2),t.closePath(),t.fill(),t.strokeStyle=m,t.lineWidth=2.8,t.beginPath(),t.moveTo(h+p,s-y),t.quadraticCurveTo(0,s-y+13,g-p,s-y),t.lineTo(g,s),t.lineTo(g-48,s),t.quadraticCurveTo(0,s+19,h+48,s),t.lineTo(h,s),t.closePath(),t.stroke();else{const C=n===3?p+4:p;t.fillStyle=o.colorMain,t.beginPath(),t.moveTo(h+C,s-y),t.lineTo(g-C,s-y),t.lineTo(g,s),t.lineTo(h,s),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.28)",t.fill(),t.strokeStyle=m,t.lineWidth=2.8,t.stroke()}const F=()=>{t.beginPath(),l&&n===0?(t.moveTo(h+46,s),t.lineTo(g-3,s),t.quadraticCurveTo(g,s,g,s+3),t.lineTo(g,-9),t.quadraticCurveTo(g,0,g-9,0),t.lineTo(h+9,0),t.quadraticCurveTo(h,0,h,-9),t.lineTo(h,s+60),t.lineTo(h+8,s+39),t.lineTo(h+12,s+17),t.lineTo(h+28,s+13),t.closePath()):l&&n===1?(t.moveTo(h+3,s),t.lineTo(g-46,s),t.lineTo(g-28,s+13),t.lineTo(g-12,s+17),t.lineTo(g-8,s+39),t.lineTo(g,s+60),t.lineTo(g,-9),t.quadraticCurveTo(g,0,g-9,0),t.lineTo(h+9,0),t.quadraticCurveTo(h,0,h,-9),t.lineTo(h,s+3),t.quadraticCurveTo(h,s,h+3,s),t.closePath()):l&&n===2?(t.moveTo(h+3,s),t.lineTo(h+48,s),t.quadraticCurveTo(0,s+19,g-48,s),t.lineTo(g-3,s),t.quadraticCurveTo(g,s,g,s+3),t.lineTo(g,-9),t.quadraticCurveTo(g,0,g-9,0),t.lineTo(h+9,0),t.quadraticCurveTo(h,0,h,-9),t.lineTo(h,s+3),t.quadraticCurveTo(h,s,h+3,s),t.closePath()):l&&n===3?(t.moveTo(h+3,s),t.lineTo(g-3,s),t.quadraticCurveTo(g,s,g,s+3),t.lineTo(g,s+46),t.lineTo(g-12,s+k*.54),t.lineTo(g,s+k-40),t.lineTo(g,-9),t.quadraticCurveTo(g,0,g-9,0),t.lineTo(h+9,0),t.quadraticCurveTo(h,0,h,-9),t.lineTo(h,s+k-40),t.lineTo(h+13,s+k*.52),t.lineTo(h,s+44),t.lineTo(h,s+3),t.quadraticCurveTo(h,s,h+3,s),t.closePath()):t.roundRect(h,s,w,k,[3,3,9,9])},H=t.createLinearGradient(0,s,0,0);if(H.addColorStop(0,o.colorMain),H.addColorStop(1,o.colorDark),t.fillStyle=H,F(),t.fill(),t.save(),F(),t.clip(),t.fillStyle="rgba(255, 255, 255, 0.26)",t.fillRect(h+4,s+3,w-8,8),t.fillStyle="rgba(43, 27, 18, 0.15)",t.beginPath(),t.roundRect(h+2,-13,w-4,11,[0,0,6,6]),t.fill(),t.restore(),t.strokeStyle=m,t.lineWidth=3,F(),t.stroke(),T){if(d)c===0?(t.fillStyle="rgba(43, 27, 18, 0.22)",t.beginPath(),t.moveTo(h-2,s+26),t.lineTo(g+2,s+26),t.lineTo(g,s+34),t.lineTo(h,s+34),t.closePath(),t.fill(),t.fillStyle=o.colorMain,t.strokeStyle=m,t.lineWidth=2.8,t.beginPath(),t.moveTo(h,s),t.lineTo(g,s),t.lineTo(g+6,s+26),t.lineTo(h-6,s+26),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.16)",t.fillRect(h+2,s+2,w-4,6),t.stroke(),t.fillStyle=o.tapeColor,t.strokeStyle=m,t.lineWidth=2.1,t.beginPath(),t.moveTo(-18,s+12),t.lineTo(18,s+12),t.lineTo(16,s+46),t.lineTo(7,s+40),t.lineTo(0,s+48),t.lineTo(-8,s+41),t.lineTo(-17,s+46),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.36)",t.fillRect(-11,s+14,6,24),t.stroke()):(t.fillStyle=o.tapeColor,t.strokeStyle=m,t.lineWidth=2.1,t.beginPath(),t.roundRect(-18,s,36,48,[0,0,5,5]),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.36)",t.fillRect(-11,s+2,6,42),t.stroke(),t.strokeStyle=m,t.lineWidth=2.2,t.beginPath(),t.moveTo(0,s),t.lineTo(-1.5,s+20),t.lineTo(1,s+34),t.stroke());else{const C=Math.round(k*.4);n===2?(t.fillStyle=o.tapeColor,t.strokeStyle=m,t.lineWidth=2.2,t.beginPath(),t.moveTo(-15.5,s-y+6),t.quadraticCurveTo(0,s-y+9,15.5,s-y+6),t.lineTo(19,s+8),t.quadraticCurveTo(0,s+12,-19,s+8),t.closePath(),t.fill(),t.stroke(),t.fillStyle=o.tapeColor,t.beginPath(),t.moveTo(-19,s+8),t.quadraticCurveTo(0,s+12,19,s+8),t.lineTo(19,s+C),t.quadraticCurveTo(19,s+C+5,14,s+C+5),t.lineTo(-14,s+C+5),t.quadraticCurveTo(-19,s+C+5,-19,s+C),t.closePath(),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.4)",t.fillRect(-12,s+11,6.5,C-12),t.stroke()):(t.strokeStyle="rgba(43, 27, 18, 0.26)",t.lineWidth=1.8,t.beginPath(),t.moveTo(n===0?h+36:h+p*.5,s-y*.5),t.lineTo(n===1?g-36:g-p*.5,s-y*.5),t.stroke(),t.fillStyle=o.tapeColor,t.beginPath(),t.moveTo(-15.5,s-y),t.lineTo(15.5,s-y),t.lineTo(19,s),t.lineTo(-19,s),t.closePath(),t.fill(),t.strokeStyle=m,t.lineWidth=2.2,t.stroke(),t.fillStyle=o.tapeColor,t.beginPath(),t.roundRect(-19,s,38,C,[0,0,5,5]),t.fill(),t.fillStyle="rgba(255, 255, 255, 0.42)",t.fillRect(-12,s+2,6.5,C-6),t.strokeStyle=m,t.lineWidth=2.2,t.beginPath(),t.roundRect(-19,s,38,C,[0,0,5,5]),t.stroke())}t.strokeStyle="rgba(43, 27, 18, 0.34)",t.lineWidth=2;for(const C of[h+18,h+29])t.beginPath(),t.moveTo(C,-14),t.lineTo(C,-28),t.moveTo(C-3.5,-24),t.lineTo(C,-28.5),t.lineTo(C+3.5,-24),t.stroke();t.beginPath(),t.moveTo(h+13,-10),t.lineTo(h+34,-10),t.stroke()}else if(a==="customs"){t.fillStyle="#FFE44D",t.fillRect(h+8,s+k-22,w-16,13),t.fillStyle=m;for(let C=h+12;C<h+w-20;C+=22)t.fillRect(C,s+k-22,10,13);t.strokeStyle=m,t.lineWidth=2.2,t.strokeRect(h+8,s+k-22,w-16,13),t.fillStyle="#FFF3D6";for(const[C,_]of[...n===0?[]:[[h+14,s+14]],...n===1?[]:[[h+w-14,s+14]],[h+14,s+k-34],[h+w-14,s+k-34]])t.beginPath(),t.arc(C,_,4.2,0,Math.PI*2),t.fill(),t.stroke()}else a==="safe"&&(t.save(),F(),t.clip(),t.strokeStyle=m,t.lineWidth=2.5,t.beginPath(),t.roundRect(h+14,s+12,w-28,k-24,7),t.stroke(),t.fillStyle="#FFF3D6",t.lineWidth=2.2,n!==0&&(t.fillRect(h+6,s+24,10,18),t.strokeRect(h+6,s+24,10,18)),t.fillRect(h+6,s+k-42,10,18),t.strokeRect(h+6,s+k-42,10,18),t.beginPath(),t.arc(4,s+k/2,23,0,Math.PI*2),t.fillStyle="#2B3540",t.fill(),t.strokeStyle=m,t.lineWidth=2.6,t.stroke(),t.beginPath(),t.arc(4,s+k/2,16,0,Math.PI*2),t.strokeStyle="#45CCFF",t.lineWidth=3,t.stroke(),t.beginPath(),t.arc(4,s+k/2,7,0,Math.PI*2),t.fillStyle="#45CCFF",t.fill(),t.strokeStyle=m,t.lineWidth=2.1,t.stroke(),t.restore());if(u==="wax_sealed"){const C=(_,K)=>{t.strokeStyle=m,t.lineWidth=5,t.beginPath(),t.moveTo(_,s-y),t.lineTo(K,s),t.stroke(),t.strokeStyle="#EAD2A3",t.lineWidth=2.4,t.stroke()};if(f===0)C(0,0);else{const _=h+w*.28,K=h+w*.72;C(_*.84,_),C(K*.84,K)}}const M=0,P=T?s+Math.round(k*.44):s+Math.round(k*.38);t.save(),F(),t.clip(),Kt(t,i,h,s,w,k,M,P),t.restore(),d&&T&&c===0||(t.strokeStyle=m,t.lineWidth=3,F(),t.stroke())}zt(t,i,h+w-56,s+k-37,.035)}}const Zt=375,Nt=680,yo=720,Ut=800,fo=1.8;function go(e,t){const i=Math.max(1,e),r=Math.max(1,t),a=i/r,o=Math.max(0,Math.min(1,(a-.75)/.5)),u=Nt+o*(yo-Nt);let l=1;if(r<u||i<Zt)l=Math.min(r/u,i/Zt);else if(a>=1.15&&r>Ut){const c=Math.min(fo,r/Ut,i/860);l=Math.max(1,c)}Math.abs(l-1)<.004&&(l=1);const d=Math.max(1,Math.round(i/l)),n=Math.max(1,Math.round(r/l));return{realW:i,realH:r,logicalW:d,logicalH:n,scale:l,isDesktop:d>=720}}class mo{constructor(t){b(this,"target");b(this,"current");b(this,"rafId",null);b(this,"onResize");this.target=t,this.current=this.measureAndApply(),this.onResize=()=>{this.rafId===null&&(this.rafId=window.requestAnimationFrame(()=>{this.rafId=null,this.current=this.measureAndApply()}))},window.addEventListener("resize",this.onResize),window.addEventListener("orientationchange",this.onResize),window.visualViewport?.addEventListener("resize",this.onResize)}get metrics(){return this.current}measureAndApply(){const t=window.visualViewport?.width??window.innerWidth,i=window.visualViewport?.height??window.innerHeight,r=go(t,i),a=document.documentElement.style;return a.setProperty("--vp-w",`${r.logicalW}px`),a.setProperty("--vp-h",`${r.logicalH}px`),a.setProperty("--vp-scale",String(r.scale)),document.documentElement.classList.toggle("vp-desktop",r.isDesktop),this.target.style.width=`${r.logicalW}px`,this.target.style.height=`${r.logicalH}px`,this.target.style.transform=r.scale===1?"":`scale(${r.scale})`,r}destroy(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null),window.removeEventListener("resize",this.onResize),window.removeEventListener("orientationchange",this.onResize),window.visualViewport?.removeEventListener("resize",this.onResize)}}function yt(){return!0}class po{constructor(t){b(this,"root");b(this,"activeTab","warehouse");b(this,"phase","conveyor");b(this,"currentParcel");b(this,"modalOpen",!1);b(this,"modalDismissible",!0);b(this,"activeController",null);b(this,"activeRefresh",null);b(this,"conveyorRef",null);b(this,"viewportScaler",null);b(this,"unsubscribeStore",null);b(this,"coinBumpTimer",null);b(this,"goldenClaiming",!1);b(this,"shortcutPrompting",!1);b(this,"skipStreak",0);b(this,"cycleSeq",0);b(this,"renderSeq",0);b(this,"gameReadyEmitted",!1);b(this,"pendingProgressionTrack",null);b(this,"tickTimer",0);b(this,"autoClaimTimer",null);b(this,"autoClaimMissionId",null);b(this,"lastKnownMoney",0);b(this,"lastBoostsHtml","");b(this,"lastMissionHtml","");b(this,"escHandler");this.root=t;const i=$.data.activeSession;if(i&&i.parcel&&i.parcel.items.length>0){this.currentParcel=i.parcel;const r=i.parcel.items.some(o=>o.isDirty&&!o.restored);i.parcel.items.some(o=>o.soldPrice===void 0)?i.phase==="unbox"&&i.parcel.unboxed?(this.phase=r?"restore":"trade",$.setActiveSession({phase:this.phase,parcel:this.currentParcel},!1)):i.phase==="restore"&&!r?(this.phase="trade",$.setActiveSession({phase:"trade",parcel:this.currentParcel},!1)):this.phase=i.phase:($.setActiveSession(null,!1),this.currentParcel=$.data.pendingGoldenCrates>0?ue($.data,"golden"):ue($.data),this.phase="conveyor")}else this.currentParcel=$.data.pendingGoldenCrates>0?ue($.data,"golden"):ue($.data);this.lastKnownMoney=$.data.money,this.escHandler=r=>{r.key==="Escape"&&this.modalOpen&&this.modalDismissible&&(W.playClick(),this.close())}}mount(){this.renderShell(),this.applyLocationTheme(),this.renderCurrentView(),$.pendingOfflineCoins>0&&this.tryShowOfflineModal();{const t=Vr();t&&($.refillXray(Vt),$.saveNow(!0),A.trackEvent("milestone_reached",{milestone_id:"tg_invite_welcome",target_id:t,location_id:$.data.currentLocation}),this.toast(`${L("tgInviteWelcomeToast")} +${Vt} ${L("xrayScan")}`))}this.syncGameplayApi(),window.addEventListener("keydown",this.escHandler),this.unsubscribeStore=$.subscribe(()=>{this.updateHud(),this.applyLocationTheme(),this.conveyorRef?.refreshButtons(),this.activeRefresh?.()}),this.tickTimer=window.setInterval(()=>{if(!(document.hidden||A.isPaused)){if($.tick(),!this.modalOpen&&!A.isAdOpen){const t=$.collectOnlineManagerTick();t>0&&(W.playCoins(),this.toast(`${L("managerShiftToast")} +${le(t)}`))}this.updateActiveBoostsBar(),this.updateMissionBanner(),this.conveyorRef?.refreshButtons()}},1e3)}onAppResume(){$.checkBackgroundReturnOffline()>0&&this.tryShowOfflineModal()}onGameReady(){if(this.gameReadyEmitted)return;this.gameReadyEmitted=!0;const t=this.pendingProgressionTrack;this.pendingProgressionTrack=null,t?.()}onStoreDataUpdated(){this.updateHud(),this.conveyorRef?.refreshButtons(),this.activeRefresh?.()}flushInitialProgressionIfPending(){if(this.gameReadyEmitted=!0,this.pendingProgressionTrack){const t=this.pendingProgressionTrack;this.pendingProgressionTrack=null,t()}}tryShowOfflineModal(){if($.pendingOfflineCoins<=0||this.modalOpen)return;const t=$.pendingOfflineCoins;re(async()=>{const{showOfflineModal:i}=await import("./Modals-gmfz7KWJ.js");return{showOfflineModal:i}},__vite__mapDeps([0,1]),import.meta.url).then(({showOfflineModal:i})=>{$.pendingOfflineCoins<=0||this.modalOpen||i(this,Math.max(t,$.pendingOfflineCoins),()=>{this.updateHud()},r=>this.toast(r))})}destroy(){clearInterval(this.tickTimer),this.clearMissionAutoClaim(),this.coinBumpTimer!==null&&(clearTimeout(this.coinBumpTimer),this.coinBumpTimer=null),this.unsubscribeStore?.(),this.unsubscribeStore=null,window.removeEventListener("keydown",this.escHandler),this.viewportScaler?.destroy(),this.viewportScaler=null,this.activeController?.destroy(),this.activeController=null,this.activeRefresh=null}isPhaseLocked(){return this.activeTab==="warehouse"&&this.phase!=="conveyor"}renderShell(){this.viewportScaler?.destroy(),this.viewportScaler=null,this.root.innerHTML=`
      <div class="app-viewport">
        <div class="app-shell">
        <header class="hud-bar">
          <div class="hud-left">
            <div class="hud-money">
              <span class="coin-icon">${J("ruble","md")}</span>
              <span class="hud-money-val">${le($.data.money)}</span>
            </div>
            <button class="hud-loc-pill" type="button" data-act="go-locations"></button>
          </div>
          <div class="active-boosts-bar" style="display:none"></div>
          <div class="hud-right">
            <button class="icon-btn daily-btn" type="button" data-modal="daily" aria-label="${L("dailyTitle")}">${J("gift","md")}<span class="dot"></span></button>
            ${A.isLeaderboardAvailable()?`<button class="icon-btn" type="button" data-modal="lb" aria-label="${L("leaderboardTitle")}">${J("trophy","md")}</button>`:""}
            <button class="icon-btn" type="button" data-modal="shop" aria-label="${L("shopTitle")}" style="${yt()?"":"display:none"}">${J("shop","md")}</button>
            <button class="icon-btn mute-btn" type="button" data-act="mute" aria-label="${L("soundOn")}">${J("soundOn","md")}</button>
          </div>
        </header>

        <div class="mission-banner" style="display:none"></div>

        <main class="main-stage"></main>

        <footer class="bottom-dock">
          <nav class="bottom-nav">
            <button class="nav-btn active" type="button" data-tab="warehouse">
              <span class="nav-ico">${J("parcel","lg")}</span>
              <span>${L("tabWarehouse")}</span>
            </button>
            <button class="nav-btn" type="button" data-tab="museum">
              <span class="nav-bonus-badge" style="display:none"></span>
              <span class="nav-ico">${J("museum","lg")}</span>
              <span>${L("tabMuseum")}</span>
            </button>
            <button class="nav-btn" type="button" data-tab="upgrades">
              <span class="nav-dot" data-dot="upgrades" style="display:none"></span>
              <span class="nav-ico">${J("upgrade","lg")}</span>
              <span>${L("tabUpgrades")}</span>
            </button>
            <button class="nav-btn" type="button" data-tab="locations">
              <span class="nav-dot" data-dot="locations" style="display:none"></span>
              <span class="nav-ico">${J("map","lg")}</span>
              <span>${L("tabLocations")}</span>
            </button>
          </nav>
          <div class="phase-stepper" style="display:none"></div>
        </footer>

        <div class="toast-host"></div>
        <div class="modal-host" style="display:none"></div>
        </div>
      </div>
    `;const t=this.root.querySelector(".app-viewport");t&&(this.viewportScaler=new mo(t)),this.root.querySelectorAll("[data-tab]").forEach(i=>{i.addEventListener("click",()=>{if(this.isPhaseLocked())return;const r=i.dataset.tab;r!==this.activeTab&&(W.playClick(),this.activeTab=r,r!=="warehouse"?U.trackTabOpened(r,$.data.parcelsOpened):this.phase==="conveyor"&&this.ensureAffordableOrBailoutParcel(),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi())})}),this.root.querySelector('[data-act="go-locations"]')?.addEventListener("click",()=>{this.isPhaseLocked()||this.activeTab!=="locations"&&(W.playClick(),this.activeTab="locations",U.trackTabOpened("locations",$.data.parcelsOpened),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi())}),this.root.querySelector('[data-modal="daily"]')?.addEventListener("click",()=>{W.playClick(),U.trackTabOpened("daily",$.data.parcelsOpened),re(async()=>{const{showDailyModal:i}=await import("./Modals-gmfz7KWJ.js");return{showDailyModal:i}},__vite__mapDeps([0,1]),import.meta.url).then(({showDailyModal:i})=>{i(this,()=>this.grantGoldenParcelSafely(),r=>this.toast(r),()=>this.startDailyParcelSafely())})}),this.root.querySelector('[data-modal="lb"]')?.addEventListener("click",()=>{W.playClick(),U.trackTabOpened("leaderboard",$.data.parcelsOpened),A.getLeaderboardMode()==="native_popup"?A.openNativeLeaderboard($.data.totalEarned):re(async()=>{const{showLeaderboardModal:i}=await import("./Modals-gmfz7KWJ.js");return{showLeaderboardModal:i}},__vite__mapDeps([0,1]),import.meta.url).then(({showLeaderboardModal:i})=>i(this))}),this.root.querySelector('[data-modal="shop"]')?.addEventListener("click",()=>{W.playClick(),U.trackTabOpened("shop",$.data.parcelsOpened),this.openShop()}),this.root.querySelector(".active-boosts-bar")?.addEventListener("click",i=>{const r=i.target;if(r?.closest('[data-act="shortcut"]')){W.playClick(),this.handleShortcutClick();return}r?.closest(".boost-hud-pill")&&yt()&&(W.playClick(),this.openShop())}),this.root.querySelector(".mission-banner")?.addEventListener("click",i=>{const r=i.target;if(r?.closest('[data-act="claim-mission"]')){this.claimActiveMission(!1);return}const o=r?.closest("[data-go-tab]")?.dataset.goTab;o&&!this.isPhaseLocked()&&o!==this.activeTab&&(W.playClick(),this.activeTab=o,o!=="warehouse"&&U.trackTabOpened(o,$.data.parcelsOpened),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi())}),this.root.querySelector('[data-act="mute"]')?.addEventListener("click",()=>{$.toggleMute()}),this.root.querySelector(".modal-host")?.addEventListener("click",i=>{this.modalOpen&&this.modalDismissible&&i.target===i.currentTarget&&(W.playClick(),this.close())}),this.updateHud()}async handleShortcutClick(){if(!(this.shortcutPrompting||$.data.shortcutAdded)){this.shortcutPrompting=!0;try{const{accepted:t,kind:i}=await A.promptShortcut();t&&($.markShortcutAdded(),W.playUpgrade(),i==="shortcut"?($.refillXray(2),this.toast(L("shortcutAddedToast"))):this.toast(L("favoriteAddedToast"))),this.updateActiveBoostsBar()}finally{this.shortcutPrompting=!1}}}openWebDemoLimitModal(){}openShop(){re(async()=>{const{showShopModal:t}=await import("./Modals-gmfz7KWJ.js");return{showShopModal:t}},__vite__mapDeps([0,1]),import.meta.url).then(({showShopModal:t})=>{t(this,{onToast:i=>this.toast(i),onUpdated:()=>{this.updateHud(),this.conveyorRef?.refreshButtons()}})})}ensureAffordableOrBailoutParcel(){if(this.currentParcel.isGoldenFree)return;const t=$.data.parcelsOpened===0?Ct:pt($.data);$.data.money<t&&this.currentParcel.price>$.data.money&&(this.currentParcel=ue($.data))}async claimGoldenEvent(){if(!this.goldenClaiming){this.goldenClaiming=!0;try{await A.showRewardedVideo()?($.consumeGoldenEvent(),U.trackMilestone("golden_claimed","golden_crate",$.data.currentLocation,$.data.parcelsOpened),this.grantGoldenParcelSafely()):this.toast(L("adUnavailable"))}finally{this.goldenClaiming=!1}}}startDailyParcelSafely(){if(We($.data.parcelsOpened),Ar())return;if(this.isPhaseLocked()){this.toast(L("dailyBoxBusyToast"));return}const t=vr();this.skipStreak=0,this.activeTab="warehouse",this.currentParcel=t,this.phase="unbox",$.setActiveSession({phase:"unbox",parcel:t},!0),A.trackEvent("milestone_reached",{milestone_id:"daily_parcel_start",target_id:t.dailyChallengeDate||"",location_id:$.data.currentLocation}),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi()}grantGoldenParcelSafely(){if(this.isPhaseLocked()||this.phase==="conveyor"&&this.currentParcel.isGoldenFree){this.toast(L("goldenBanner"));return}this.spawnGoldenParcel()}spawnGoldenParcel(){this.skipStreak=0,this.activeTab="warehouse",this.phase="conveyor",this.currentParcel=ue($.data,"golden"),this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi(),W.playRarityFanfare("legendary")}applyLocationTheme(){const t=ce($.data.currentLocation);document.documentElement.dataset.location=t.id,document.documentElement.style.setProperty("--page-bg",t.themeBg),document.documentElement.style.setProperty("--accent",t.themeAccent)}updateHud(){const t=this.root.querySelector(".hud-money-val");if(t&&(t.textContent=le($.data.money)),$.data.money>this.lastKnownMoney){const y=$.data.money-this.lastKnownMoney;this.triggerCoinJuice(y)}this.lastKnownMoney=$.data.money;const i=ce($.data.currentLocation),r=Yt($.data.collectionIds),a=this.root.querySelector(".hud-loc-pill");if(a){a.innerHTML=`
        <span class="loc-name-full">${Ee(i.name)}</span>
        <span class="loc-name-short">${Ee(i.shortName)}</span>
      `,a.title=Ee(i.name);const y=this.isPhaseLocked();a.disabled=y,a.classList.toggle("is-locked",y)}const o=this.root.querySelector(".mute-btn");o&&(o.innerHTML=J(W.isMuted?"soundOff":"soundOn","md"),o.setAttribute("aria-label",W.isMuted?L("soundOff"):L("soundOn")));const u=this.root.querySelector(".daily-btn .dot");u&&(u.style.display=$.canClaimDaily()?"block":"none");const l=this.root.querySelector('[data-modal="shop"]');l&&(l.style.display=yt()?"":"none");const d=this.root.querySelector(".nav-bonus-badge");d&&(r.totalPct>0?(d.textContent=ur(r.totalPct,{signed:!0}),d.style.display="inline-flex"):d.style.display="none");const n=vt.some(y=>{const p=$.data.upgrades[y.id];return p<y.maxLevel&&$.data.money>=qt(y.id,p)}),c=this.root.querySelector('[data-dot="upgrades"]');c&&(c.style.display=n?"block":"none");const f=Ye.some(y=>!$.data.unlockedLocations.includes(y.id)&&$.canUnlockLocation(y.id)&&$.data.money>=y.unlockCost),w=this.root.querySelector('[data-dot="locations"]');w&&(w.style.display=f?"block":"none");const k=Ke($.data),h=k?k.getProgress($.data):null,s=k&&h&&!h.done&&k.goTab&&!this.isPhaseLocked()&&(k.goTab==="upgrades"&&n||k.goTab==="locations"&&f)?k.goTab:null;this.root.querySelectorAll("[data-tab]").forEach(y=>{y.classList.toggle("is-mission-target",!!s&&y.dataset.tab===s&&this.activeTab!==s)}),this.updateActiveBoostsBar(),this.updateMissionBanner()}clearMissionAutoClaim(){this.autoClaimTimer!==null&&(window.clearTimeout(this.autoClaimTimer),this.autoClaimTimer=null),this.autoClaimMissionId=null}claimActiveMission(t=!1){this.clearMissionAutoClaim();const i=$.claimCurrentMission();if(!i)return!1;const r=i.freeGolden?`+${le(i.coins)} + ${L("goldenShort")}!`:`+${le(i.coins)}`;return this.toast(`${L("missionClaimedToast")} ${r}`),i.freeGolden&&(!t||this.activeTab==="warehouse")&&this.grantGoldenParcelSafely(),!0}updateMissionBanner(){const t=this.root.querySelector(".mission-banner");if(!t)return;const i=Ke($.data);if(!i||this.isPhaseLocked()){this.clearMissionAutoClaim(),this.lastMissionHtml!==""&&(this.lastMissionHtml="",t.style.display="none",t.innerHTML="");return}const r=i.getProgress($.data);if(r.done&&!this.modalOpen&&!A.isAdOpen&&!document.hidden&&(this.activeTab==="warehouse"||!i.rewardGolden&&this.activeTab!=="locations")){if(this.autoClaimMissionId!==i.id){this.clearMissionAutoClaim();const c=i.id;this.autoClaimMissionId=c,this.autoClaimTimer=window.setTimeout(()=>{if(this.autoClaimTimer=null,this.isPhaseLocked()||this.modalOpen||A.isAdOpen){this.autoClaimMissionId=null;return}const f=Ke($.data);if(!f||f.id!==c||!f.getProgress($.data).done){this.autoClaimMissionId=null;return}this.claimActiveMission(!0)},750)}}else this.clearMissionAutoClaim();if(this.activeTab==="locations"||this.activeTab!=="warehouse"&&!r.done){this.lastMissionHtml!==""&&(this.lastMissionHtml="",t.style.display="none",t.innerHTML="");return}const o=r.done?100:Math.max(0,Math.min(100,Math.round(r.current/Math.max(1,r.target)*100))),u=i.isMoneyProgress?`${le(r.current)} / ${le(r.target)}`:`${r.current}/${r.target}`,l=i.rewardGolden?`+${le(i.rewardCoins)} + ${L("goldenShort")}`:`+${le(i.rewardCoins)}`,d=!r.done&&!!i.goTab&&i.goTab!==this.activeTab,n=`
      <div
        class="mission-card ${r.done?"is-ready":""} ${d?"is-clickable":""}"
        ${r.done?'data-act="claim-mission" role="button" tabindex="0"':d?`data-go-tab="${i.goTab}" role="button" tabindex="0"`:""}
      >
        <div class="mission-ico">${J(i.icon,"md")}</div>
        <div class="mission-body">
          <div class="mission-top-row">
            <span class="mission-title">${L(i.titleKey)}</span>
            <span class="mission-count">${u}</span>
          </div>
          <div class="mission-bar">
            <div class="mission-bar-fill" style="width:${o}%"></div>
          </div>
        </div>
        ${r.done?`<button class="mission-claim-btn" type="button" data-act="claim-mission">${L("claimBtn")} ${i.rewardGolden?ee("star","xs"):`+${le(i.rewardCoins)}`}</button>`:`<span class="mission-reward-chip">${l}${d?" ›":""}</span>`}
      </div>
    `;n!==this.lastMissionHtml&&(this.lastMissionHtml=n,t.style.display="block",t.innerHTML=n)}updateActiveBoostsBar(){const t=this.root.querySelector(".active-boosts-bar");if(!t)return;const i=$.data.boosters,r=[],a=Oi($.data);if(a>0){const l=Math.floor(a/60),d=String(a%60).padStart(2,"0");r.push(`<span class="boost-hud-pill is-happy" title="${L("shopHappyHourTitle")}">${ee("clock","xs")}<b>+25%</b><span>${l}:${d}</span></span>`)}i.auctionTickets>0&&r.push(`<span class="boost-hud-pill is-ticket" title="${L("shopTicketTitle")}">${ee("ticket","xs")}<span>×${i.auctionTickets}</span></span>`);const o=A.getShortcutMode();if(o&&!$.data.shortcutAdded&&$.data.parcelsOpened>=3){const l=L(o==="shortcut"?"shortcutBtn":"favoriteBtn");r.push(`<button type="button" class="boost-hud-pill is-shortcut" data-act="shortcut">${ee("star","xs")}<span>${l}</span></button>`)}const u=r.join("");if(u!==this.lastBoostsHtml){if(this.lastBoostsHtml=u,!u){t.style.display="none",t.innerHTML="";return}t.style.display="flex",t.innerHTML=u}}updateBottomDock(){const t=this.root.querySelector(".bottom-nav"),i=this.root.querySelector(".phase-stepper"),r=this.isPhaseLocked(),a=this.root.querySelector(".hud-loc-pill");if(a&&(a.disabled=r,a.classList.toggle("is-locked",r)),this.updateMissionBanner(),!t||!i)return;if(!r){t.style.display="grid",i.style.display="none";return}t.style.display="none",i.style.display="flex";const u=this.currentParcel.items.some(d=>d.isDirty)?[{id:"unbox",label:L("stepUnbox"),icon:"parcel"},{id:"restore",label:L("stepRestore"),icon:"sponge"},{id:"trade",label:L("stepTrade"),icon:"cash"}]:[{id:"unbox",label:L("stepUnbox"),icon:"parcel"},{id:"trade",label:L("stepTrade"),icon:"cash"}],l=u.findIndex(d=>d.id===this.phase);i.innerHTML=u.map((d,n)=>{const c=n<l?"done":n===l?"active":"todo",f=ee(c==="done"?"check":d.icon,"sm");return`<span class="step-pill ${c}"><span class="step-ico">${f}</span><span>${d.label}</span></span>`}).join("")}updateNavTabs(){this.root.querySelectorAll("[data-tab]").forEach(t=>{t.classList.toggle("active",t.dataset.tab===this.activeTab)})}syncGameplayApi(){const t=this.activeTab==="warehouse"&&!this.modalOpen;A.setGameplayActive(t)}getTelemetryCtx(){return{parcelTier:this.currentParcel.tier,locationId:$.data.currentLocation,parcelsOpened:$.data.parcelsOpened,tutorialDone:$.data.tutorialStep>=3}}renderCurrentView(){const t=++this.renderSeq;this.activeController?.destroy(),this.activeController=null,this.activeRefresh=null,this.conveyorRef=null;const i=this.root.querySelector(".main-stage");if(!i)return;if(i.innerHTML="",this.activeTab==="museum"){this.updateBottomDock(),Promise.all([re(()=>import("./Panels-03bpSwQa.js"),__vite__mapDeps([2,1]),import.meta.url),re(()=>import("./Modals-gmfz7KWJ.js"),__vite__mapDeps([0,1]),import.meta.url)]).then(([{renderMuseumPanel:a},{showMuseumExhibitModal:o}])=>{t!==this.renderSeq||!i.isConnected||a(i,(u,l,d)=>{o(this,u,l,d)})});return}if(this.activeTab==="upgrades"){this.updateBottomDock(),re(async()=>{const{renderUpgradesPanel:a}=await import("./Panels-03bpSwQa.js");return{renderUpgradesPanel:a}},__vite__mapDeps([2,1]),import.meta.url).then(({renderUpgradesPanel:a})=>{if(t!==this.renderSeq||!i.isConnected)return;const o=a(i,(u,l)=>this.toast(u,l));this.activeRefresh=()=>o.refresh()});return}if(this.activeTab==="locations"){this.updateBottomDock(),re(async()=>{const{renderLocationsPanel:a}=await import("./Panels-03bpSwQa.js");return{renderLocationsPanel:a}},__vite__mapDeps([2,1]),import.meta.url).then(({renderLocationsPanel:a})=>{if(t!==this.renderSeq||!i.isConnected)return;const o=a(i,u=>this.toast(u),()=>{this.skipStreak=0,this.currentParcel=$.data.pendingGoldenCrates>0||this.currentParcel.isGoldenFree?ue($.data,"golden"):ue($.data),this.activeTab="warehouse",this.phase="conveyor",this.updateNavTabs(),this.renderCurrentView(),this.syncGameplayApi()});this.activeController={destroy:()=>o.destroy()},this.activeRefresh=()=>o.refresh()});return}const r=(a,o,u)=>{const l=()=>U.trackProgressionStart(a,o,this.getTelemetryCtx(),u);this.gameReadyEmitted?l():this.pendingProgressionTrack=l};if(this.phase==="conveyor"){r("conveyor",1,`cycle_${this.cycleSeq}`);const a=new ko(i,this.currentParcel,{onBuy:o=>{We($.data.parcelsOpened),this.flushInitialProgressionIfPending(),this.skipStreak=0;const u=o.isGoldenFree?"golden":o.price===0?"free":"paid";U.trackProgressionComplete("conveyor_buy",1,{parcelTier:o.tier,locationId:$.data.currentLocation,parcelsOpened:$.data.parcelsOpened,tutorialDone:$.data.tutorialStep>=3},u),$.data.parcelsOpened===0&&U.trackTutorialStep("first_buy",3),o.isGoldenFree&&$.consumeQueuedGoldenCrate(),this.currentParcel=o,this.phase="unbox",$.setActiveSession({phase:"unbox",parcel:o},!0),this.renderCurrentView()},onSkip:()=>{this.skipStreak+=1;const o=$.data.money>=pt($.data);Ki($.data)&&this.skipStreak>=4&&o?(this.skipStreak=0,this.currentParcel=ue($.data,{expressPity:!0}),this.toast(L("expressPityToast"))):this.currentParcel=ue($.data,{skipShowcase:!0}),a.setParcel(this.currentParcel)},onClaimGolden:()=>{We($.data.parcelsOpened),this.claimGoldenEvent()},onDemoLimit:()=>this.openWebDemoLimitModal(),onToast:o=>this.toast(o),isModalOpen:()=>this.modalOpen});a.mount(),this.activeController=a,this.conveyorRef=a}else this.phase==="unbox"?(r("unbox",2,this.currentParcel.uid),re(async()=>{const{PhaseUnbox:a}=await import("./PhaseUnbox-B4ST1J-B.js");return{PhaseUnbox:a}},__vite__mapDeps([3,1]),import.meta.url).then(({PhaseUnbox:a})=>{if(t!==this.renderSeq||!i.isConnected)return;const o=new a(i,this.currentParcel,u=>{U.trackProgressionComplete("unbox",2,this.getTelemetryCtx()),$.data.parcelsOpened===1&&(U.trackTutorialStep("first_unbox",4),U.trackTutorialStep("tutorial_completed",7));const l=u.items.some(d=>d.isDirty&&!d.restored);this.phase=l?"restore":"trade",$.setActiveSession({phase:this.phase,parcel:u},!0),this.renderCurrentView()});o.mount(),this.activeController=o})):this.phase==="restore"?(r("restore",3,this.currentParcel.uid),re(async()=>{const{PhaseRestore:a}=await import("./PhaseRestore-D1NZ5MRt.js");return{PhaseRestore:a}},__vite__mapDeps([4,1]),import.meta.url).then(({PhaseRestore:a})=>{if(t!==this.renderSeq||!i.isConnected)return;const o=new a(i,this.currentParcel.items,()=>{U.trackProgressionComplete("restore",3,this.getTelemetryCtx()),$.data.parcelsOpened<=2&&U.trackTutorialStep("first_restore",5),this.phase="trade",$.setActiveSession({phase:"trade",parcel:this.currentParcel},!0),this.renderCurrentView()});o.mount(),this.activeController=o,this.activeRefresh=()=>o.refresh()})):this.phase==="trade"&&(r("trade",4,this.currentParcel.uid),re(async()=>{const{PhaseTrade:a}=await import("./PhaseTrade-t0A-jd5x.js");return{PhaseTrade:a}},__vite__mapDeps([5,1]),import.meta.url).then(({PhaseTrade:a})=>{if(t!==this.renderSeq||!i.isConnected)return;const o=new a(i,this.currentParcel.items,async u=>{const l=this.getTelemetryCtx();U.trackProgressionComplete("trade",4,l,u),U.trackProgressionComplete("parcel_cycle",5,l,u),$.data.parcelsOpened<=1&&U.trackTutorialStep("first_sale",6),this.cycleSeq+=1;const d=this.currentParcel.items.some(k=>k.rarity==="epic"||k.rarity==="legendary"||k.rarity==="mythic"),n=this.currentParcel.dailyChallengeDate?Br(this.currentParcel):null;n&&A.trackEvent("milestone_reached",{milestone_id:"daily_parcel_done",target_id:n.date,location_id:$.data.currentLocation}),$.setActiveSession(null,!0);const c=$.data.parcelsOpened;if((c>=5?await A.tryShowInterstitial():!1)||$.data.parcelsOpened>=5&&Date.now()-($.data.lastReviewPromptAt||0)>=12096e5&&(d||$.data.parcelsOpened===5||$.data.unlockedLocations.length>=2)&&(await A.maybeRequestReview()).prompted&&$.markReviewPrompted(),!this.currentParcel.isGoldenFree&&c>0&&c%5===0&&($.queueGoldenCrate(1),this.toast(`${L("goldenShort")}!`)),$.data.pendingGoldenCrates>0){this.spawnGoldenParcel(),n?re(async()=>{const{showDailyParcelResultModal:k}=await import("./Modals-gmfz7KWJ.js");return{showDailyParcelResultModal:k}},__vite__mapDeps([0,1]),import.meta.url).then(({showDailyParcelResultModal:k})=>{k(this,n,h=>this.toast(h))}):We($.data.parcelsOpened);return}this.currentParcel=ue($.data),this.phase="conveyor",this.renderCurrentView(),this.updateMissionBanner(),n?re(async()=>{const{showDailyParcelResultModal:k}=await import("./Modals-gmfz7KWJ.js");return{showDailyParcelResultModal:k}},__vite__mapDeps([0,1]),import.meta.url).then(({showDailyParcelResultModal:k})=>{k(this,n,h=>this.toast(h))}):We($.data.parcelsOpened)},(u,l)=>this.toast(u,l));o.mount(),this.activeController=o,this.activeRefresh=()=>o.refresh()}));this.updateBottomDock()}open(t,i,r){const a=this.root.querySelector(".modal-host");a&&(this.modalOpen=!0,this.modalDismissible=r?.dismissible??!0,this.syncGameplayApi(),a.innerHTML=t,a.style.display="flex",i(a))}close(){const t=this.root.querySelector(".modal-host");t&&(this.modalOpen=!1,this.modalDismissible=!0,t.style.display="none",t.innerHTML="",this.syncGameplayApi(),this.updateHud(),$.pendingOfflineCoins>0&&this.tryShowOfflineModal())}toast(t,i){const r=this.root.querySelector(".toast-host");if(!r)return;const a=document.createElement("div");if(a.className="toast-pill",i){a.innerHTML=J(i,"sm");const o=document.createElement("span");o.textContent=t,a.appendChild(o)}else a.textContent=t;r.appendChild(a),window.setTimeout(()=>{a.classList.add("fade-out"),window.setTimeout(()=>a.remove(),260)},1800)}triggerCoinJuice(t){const i=this.root.querySelector(".hud-money"),r=()=>{!i||!i.isConnected||(i.classList.remove("money-bump"),i.offsetWidth,i.classList.add("money-bump"))},a=this.root.querySelector(".app-shell");if(!a||ui()){r();return}const o=a.getBoundingClientRect(),u=a.clientWidth||o.width||1,l=a.clientHeight||o.height||1,d=o.width>0?o.width/u:1,n=o.height>0?o.height/l:1,f=(i?.querySelector(".coin-icon")??i)?.getBoundingClientRect(),w=f?(f.left+f.width/2-o.left)/d:u*.14,k=f?(f.top+f.height/2-o.top)/n:28,h=t>=1e3?7:4,s=640,y=50;for(let p=0;p<h;p++){const m=document.createElement("div");m.className="fly-coin",m.innerHTML=J("ruble","lg");const B=u*(.46+(Math.random()-.5)*.34),T=l*(.56+(Math.random()-.5)*.16),g=w-B,F=k-T,H=g*.32+(Math.random()-.5)*34,M=F*.25-32-Math.random()*18;m.style.left=`${B.toFixed(1)}px`,m.style.top=`${T.toFixed(1)}px`,m.style.setProperty("--coin-mx",`${H.toFixed(1)}px`),m.style.setProperty("--coin-my",`${M.toFixed(1)}px`),m.style.setProperty("--coin-dx",`${g.toFixed(1)}px`),m.style.setProperty("--coin-dy",`${F.toFixed(1)}px`),m.style.animationDelay=`${p*y}ms`,a.appendChild(m),window.setTimeout(()=>m.remove(),s+p*y+60)}this.coinBumpTimer!==null&&clearTimeout(this.coinBumpTimer),this.coinBumpTimer=window.setTimeout(()=>{this.coinBumpTimer=null,r()},Math.round(s*.82))}}function $o(){if(typeof CanvasRenderingContext2D>"u")return;const e=CanvasRenderingContext2D.prototype;typeof e.roundRect!="function"&&(e.roundRect=function(t,i,r,a,o=0){const u=w=>{if(typeof w=="number")return Number.isFinite(w)?Math.max(0,w):0;if(w&&typeof w=="object"&&"x"in w){const k=Number(w.x);return Number.isFinite(k)?Math.max(0,k):0}return 0};let l=0,d=0,n=0,c=0;typeof o=="number"?l=d=n=c=u(o):Array.isArray(o)?o.length===1?l=d=n=c=u(o[0]):o.length===2?(l=n=u(o[0]),d=c=u(o[1])):o.length===3?(l=u(o[0]),d=c=u(o[1]),n=u(o[2])):o.length>=4&&(l=u(o[0]),d=u(o[1]),n=u(o[2]),c=u(o[3])):o&&typeof o=="object"&&(l=d=n=c=u(o));const f=Math.min(Math.abs(r),Math.abs(a))/2;l=Math.min(l,f),d=Math.min(d,f),n=Math.min(n,f),c=Math.min(c,f),this.moveTo(t+l,i),this.lineTo(t+r-d,i),this.arcTo(t+r,i,t+r,i+d,d),this.lineTo(t+r,i+a-n),this.arcTo(t+r,i+a,t+r-n,i+a,n),this.lineTo(t+c,i+a),this.arcTo(t,i+a,t,i+a-c,c),this.lineTo(t,i+l),this.arcTo(t,i,t+l,i,l),this.closePath()})}function wo(){window.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("dragstart",e=>e.preventDefault()),document.addEventListener("gesturestart",e=>{e.preventDefault()},{passive:!1})}async function bo(){$o(),wo(),document.documentElement.dataset.device=A.getDeviceType();const e=()=>{document.hidden||A.isAdOpen||W.resumeFromGesture()};window.addEventListener("pointerdown",e,{capture:!0,passive:!0}),window.addEventListener("pointerup",e,{capture:!0,passive:!0}),window.addEventListener("click",e,{capture:!0,passive:!0}),window.addEventListener("touchend",e,{capture:!0,passive:!0}),window.addEventListener("keydown",e,{capture:!0,passive:!0});let t=null;try{dr(A.getSupportedLanguage()),A.onLifecycle({onPause:()=>{W.setSystemMuted(!0),$.saveNow(!0,!0)},onResume:()=>{W.setSystemMuted(A.isPlatformAudioMuted()),t?.onAppResume()},onAudioMute:a=>{W.setSystemMuted(a||A.isPaused||A.isAdOpen)}}),A.onAuthChange(()=>$.syncAfterAuth()),A.onStoreDataChange(()=>{$.syncStoreEntitlements(!1),t?.onStoreDataUpdated()});const i=()=>$.saveNow(!0,!0);window.addEventListener("beforeunload",i),window.addEventListener("pagehide",i),W.setMusicTrack("./audio/bgm.mp3",.28),await $.load(),A.setLoadingProgress(88);const r=document.getElementById("app");if(!r)return;t=new po(r),t.mount(),A.setLoadingProgress(95)}catch(i){console.error("[LPE] Bootstrap error:",i)}finally{let i=!1;const r=async()=>{if(i)return;i=!0;const a=A.loadingReady();W.prefetchMusicBytes(),await a,U.markReady(),t?.onGameReady(),W.preloadAndTryAutoplay(0),window.setTimeout(()=>{re(()=>import("./PhaseUnbox-B4ST1J-B.js"),__vite__mapDeps([3,1]),import.meta.url)},900)};requestAnimationFrame(()=>{r()}),window.setTimeout(()=>{r()},120)}}const fa=Object.freeze(Object.defineProperty({__proto__:null,bootstrapGame:bo},Symbol.toStringTag,{value:"Module"}));export{jo as $,ka as A,zt as B,qi as C,De as D,ni as E,Pr as F,Fr as G,Ir as H,Ae as I,ta as J,xo as K,No as L,Wo as M,ea as N,Uo as O,Xe as P,Jo as Q,he as R,Yo as S,zo as T,hr as U,Qo as V,ra as W,Oi as X,qo as Y,Zo as Z,ia as _,Ce as a,Ko as a0,Xo as a1,Ai as a2,Ye as a3,wi as a4,oi as a5,ur as a6,pi as a7,Mo as a8,vt as a9,Se as aa,qt as ab,Go as ac,Vo as ad,Ro as ae,Ho as af,_o as ag,$i as ah,sa as ai,vo as aj,To as ak,Po as al,Ke as am,Ui as an,Do as ao,Oo as ap,oa as aq,Ao as ar,Bo as as,Fo as at,Lo as au,ya as av,U as aw,Eo as ax,ct as ay,fa as az,ee as b,st as c,aa as d,no as e,$ as f,ft as g,Qt as h,la as i,da as j,na as k,Ee as l,Io as m,le as n,ce as o,Re as p,Me as q,Xr as r,W as s,L as t,J as u,co as v,ha as w,ca as x,Kt as y,ua as z};
