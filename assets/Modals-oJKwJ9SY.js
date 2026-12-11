const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./devShopPanel-D8bYkIMt.js","./bootstrapGame-PzDtPw4J.js","./index-ChB9c0Ra.js","./telegramShare-DdEHpk5C.js","./bootstrapGame-H_YsYr7s.css"])))=>i.map(i=>d[i]);
import{b as ca,p as r,l as ua,_ as pa}from"./index-ChB9c0Ra.js";import{g as he,s as l,C as ke,t as e,u as $,a as J,b as k,D as Ge,c as ya,d as fa,e as ba,f as va,p as Ye,h as R,i as T,j as Ee,k as ma,l as Qe,m as Ae,n as $a,o as ha,q as pe,R as ce,r as ka,v as j,w as ga,x as G,y as me,z as Be,A as He,B as wa,E as xa,F as Sa,T as $e,G as _a,H as We,I as Oe,J as Re,W as oe,K as ge,L as Ke,M as Le,N as ne,O as Ca,P as Ta,Q as Ea,S as La,U as Ba,V as Ze,X as ze,Y as Ra,Z as Ma,_ as Je,$ as Pa,a0 as qa,a1 as Da}from"./bootstrapGame-PzDtPw4J.js";import{d as ea,e as Fe,f as H,g as ue,h as aa,o as Ue,j as ee,k as re,l as ta,m as Se,n as Aa,q as sa,a as Ne,b as Ha,s as Me,i as Fa,t as Ua}from"./telegramShare-DdEHpk5C.js";function D(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function we(t,a=!1){return t.map(o=>{const s=ce[o];return`<span class="rar-tag ${a?"is-compact":""} ${s.darkText?"rar-dark":""}" style="background:${s.color}">${j(s.name)}</span>`}).join("")}function oa(t){const a=ce[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${a.color}" aria-hidden="true"></i><b>${j(a.name)}</b></span>`}function N(t){const a=r.getProductPriceInfo(t);return a?.currencyCode==="XTR"&&a.value?`<span>${D(a.value)}</span>${$("tgStar",19,"iap-star-ico")}`:D(a?.label||r.getProductPrice(t))}function la(t,a,o,s){const d=t.querySelector('[data-act="tg-remind"]');d?.addEventListener("click",async()=>{if(s?.())return;d.disabled=!0,k.playClick();const f=await r.requestBotReminders();t.isConnected&&(f?(l.refillXray(1),k.playUpgrade(),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:a,location_id:l.data.currentLocation}),o(e("tgRemindEnabledToast")),d.remove()):d.disabled=!1)})}function Qa(t,a,o,s){const d=r.isRewardedAvailable();t.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${$("ruble","hero")}</div>
      <div class="modal-head-group">
        <div class="modal-title">${e("offlineTitle")}</div>
        <div class="modal-desc">${e("offlineDesc")}</div>
      </div>
      <div class="modal-big-amount">+${R(a)}</div>
      <div class="modal-actions">
        ${d?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${T("video","sm")} ${e("collectDoubleAd")} (+${R(a*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${e("collectNormal")}
        </button>
      </div>
    </div>
  `,f=>{let g=!1;const w=Array.from(f.querySelectorAll("button")),p=i=>{w.forEach(y=>{y.disabled=i})};f.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{g||l.pendingOfflineCoins<=0||(g=!0,p(!0),l.claimOfflineCoins(1),k.playCoins(),t.close(),o())}),f.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(g||l.pendingOfflineCoins<=0)return;g=!0,p(!0);const i=await r.showRewardedVideo("offline_double");if(f.isConnected){if(l.pendingOfflineCoins<=0){t.close();return}i?(l.claimOfflineCoins(2),k.playRarityFanfare("epic"),t.close(),o()):(g=!1,p(!1),s?.(e("adUnavailable")))}})},{dismissible:!1})}function Xe(t){const a="#2B1B12",o="#FFF394",s="#FFE44D",d="#FFAD14",f="#DF8708",g="#FFFDF6",w=(y,v,c,b,S=!1)=>{const m=c*.72,_=b?Math.max(2,c*.14):Math.max(1.8,c*.12),n=S?d:s,h=S?"#EA930C":d,u=c/16,C=b?`<path d="M${(y+3.4*u).toFixed(1)} ${(v-3*u).toFixed(1)} A${(4.4*u).toFixed(1)} ${(4.4*u).toFixed(1)} 0 1 0 ${(y+3.4*u).toFixed(1)} ${(v+3*u).toFixed(1)} M${y.toFixed(1)} ${(v-5.8*u).toFixed(1)} V${(v+5.8*u).toFixed(1)}" fill="none" stroke="${a}" stroke-width="${(2.3*u).toFixed(1)}"/>`:"";return`
      <circle cx="${y}" cy="${(v+_).toFixed(1)}" r="${c}" fill="${f}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${y}" cy="${v}" r="${c}" fill="${n}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${y}" cy="${v}" r="${m.toFixed(1)}" fill="${h}"/>
      <path d="M${(y-c*.62).toFixed(1)} ${(v-c*.34).toFixed(1)} A${(c*.72).toFixed(1)} ${(c*.72).toFixed(1)} 0 0 1 ${(y+c*.25).toFixed(1)} ${(v-c*.68).toFixed(1)}" fill="none" stroke="${g}" stroke-width="2.2" opacity="0.88"/>
      ${C}
    `},p=(y,v,c,b,S,m=!1)=>{const _=(y-c).toFixed(1),n=(y+c).toFixed(1),h=(v+S).toFixed(1),u=v.toFixed(1),C=`M${_} ${u} V${h} A${c} ${b} 0 0 0 ${n} ${h} V${u} Z`,B=`M${(y+c*.25).toFixed(1)} ${u} V${(v+S+b*.968).toFixed(1)} A${c} ${b} 0 0 0 ${n} ${h} V${u} Z`,U=`M${(y-c*.68).toFixed(1)} ${(v+b*.62).toFixed(1)} V${(v+S+b*.62).toFixed(1)}`,F=m?`
        <ellipse cx="${y}" cy="${u}" rx="${(c*.64).toFixed(1)}" ry="${(b*.56).toFixed(1)}" fill="${d}"/>
        <path d="M${(y-c*.56).toFixed(1)} ${(v-b*.2).toFixed(1)} Q${y} ${(v-b*.78).toFixed(1)} ${(y+c*.44).toFixed(1)} ${(v-b*.26).toFixed(1)}" fill="none" stroke="${g}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${C}" fill="${d}"/>
      <path d="${B}" fill="${f}" opacity="0.72"/>
      <path d="${U}" stroke="${o}" stroke-width="3" opacity="0.7"/>
      <path d="${C}" fill="none" stroke="${a}" stroke-width="2.4"/>
      <ellipse cx="${y}" cy="${u}" rx="${c}" ry="${b}" fill="${s}" stroke="${a}" stroke-width="2.4"/>
      ${F}
    `};let i="";switch(t){case 1:i=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${w(32,27,17,!0,!1)}
      `;break;case 2:i=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${w(40.5,23,13.5,!1,!0)}
        ${w(23.5,30,15.2,!0,!1)}
      `;break;case 3:i=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${p(32,37.5,16,6.2,5.5,!1)}
        ${p(33.2,29.5,16,6.2,5.5,!1)}
        ${p(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:i=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${p(41,38.5,13,5.1,4.8,!1)}
        ${p(41.8,31.5,13,5.1,4.8,!1)}
        ${p(40.5,24.5,13,5.1,4.8,!1)}
        ${p(41.2,17.5,13,5.1,4.8,!0)}
        ${p(22.5,40,12.8,5,4.8,!1)}
        ${p(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:i=`
        <ellipse cx="32" cy="50" rx="21" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        <!-- Soft scalloped gathered sack top -->
        <path d="M23.5 16.5 C20.5 10.5 25 8 28.8 11.5 C30.6 8.2 33.4 8.2 35.2 11.5 C39 8 43.5 10.5 40.5 16.5 Z" fill="#E6A154" stroke="${a}" stroke-width="2.4"/>
        <!-- Plump sack body -->
        <path d="M32 16.5 C42.5 16.5 48.5 24 47.5 36.2 C46.8 45.2 40.5 48.5 32 48.5 C23.5 48.5 17.2 45.2 16.5 36.2 C15.5 24 21.5 16.5 32 16.5 Z" fill="#F4B86A"/>
        <path d="M38.5 19 C45 23.5 47 36 41.5 46.5 C45.8 44.5 47.8 39 47.5 34 C47 25.5 43.5 20.5 38.5 19 Z" fill="#D98D3E" opacity="0.62"/>
        <path d="M22.5 24.5 C20.2 28.5 19.8 34.5 21 39.5" fill="none" stroke="#FDE2B5" stroke-width="2.8" opacity="0.85"/>
        <path d="M32 16.5 C42.5 16.5 48.5 24 47.5 36.2 C46.8 45.2 40.5 48.5 32 48.5 C23.5 48.5 17.2 45.2 16.5 36.2 C15.5 24 21.5 16.5 32 16.5 Z" fill="none" stroke="${a}" stroke-width="2.6"/>
        <!-- Crimson drawstring collar & tie -->
        <rect x="22" y="14.5" width="20" height="5" rx="2.5" fill="#E6224C" stroke="${a}" stroke-width="2.2"/>
        <circle cx="42" cy="17" r="2.6" fill="#FF5E7E" stroke="${a}" stroke-width="1.8"/>
        <!-- Crisp centered gold medallion with ₵ emblem -->
        <circle cx="32" cy="33.5" r="8.5" fill="${s}" stroke="${a}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${d}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${a}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${p(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:i=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${d}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${d}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${a}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${a}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${d}" stroke="${a}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${d}" stroke="${a}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${s}" stroke="${a}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${g}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${s}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${s}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${a}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${a}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${s}" stroke="${a}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${a}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${a}" stroke-width="1.7"/>
      `;break;default:return i=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${o}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${s}"/>
        <polygon points="32,36 54,25 54,46 32,57" fill="${d}"/>
        <!-- Exact parametric crimson-coral silk ribbon aligned flush to both cube axes -->
        <!-- Left-front vertical ribbon + top cross -->
        <polygon points="18.6,29.3 23.4,31.7 23.4,52.7 18.6,50.3" fill="#FF4D6D"/>
        <polygon points="40.6,18.3 45.4,20.7 23.4,31.7 18.6,29.3" fill="#FF5E7E"/>
        <!-- Right-front vertical ribbon + top cross -->
        <polygon points="40.6,31.7 45.4,29.3 45.4,50.3 40.6,52.7" fill="#D91C45"/>
        <polygon points="18.6,20.7 23.4,18.3 45.4,29.3 40.6,31.7" fill="#E6224C"/>
        <!-- Subtle ribbon seam lines under main box ink -->
        <path d="M18.6,50.3 V29.3 L40.6,18.3 M23.4,52.7 V31.7 L45.4,20.7" fill="none" stroke="${a}" stroke-width="1.4" opacity="0.55"/>
        <path d="M40.6,52.7 V31.7 L18.6,20.7 M45.4,50.3 V29.3 L23.4,18.3" fill="none" stroke="${a}" stroke-width="1.4" opacity="0.55"/>
        <!-- Crisp Pop-Craft outer & inner cube edges -->
        <polygon points="32,14 54,25 54,46 32,57 10,46 10,25" fill="none" stroke="${a}" stroke-width="2.7"/>
        <path d="M10 25 L32 36 L54 25 M32 36 V57" fill="none" stroke="${a}" stroke-width="2.2"/>
        <!-- Plush Pop-Craft silk bow centered at top face (32, 24.5) -->
        <path d="M32 24.5 C24 13.5 15.5 16.5 19.5 23 C22 26.5 28 26.2 32 24.5 Z" fill="#FF5E7E" stroke="${a}" stroke-width="2.3"/>
        <path d="M32 24.5 C40 13.5 48.5 16.5 44.5 23 C42 26.5 36 26.2 32 24.5 Z" fill="#E6224C" stroke="${a}" stroke-width="2.3"/>
        <path d="M23.5 21 C25 19.5 27.5 20.5 29.2 22.8" fill="none" stroke="#FFA3B5" stroke-width="1.8" opacity="0.8"/>
        <ellipse cx="32" cy="24.5" rx="4.2" ry="3.4" fill="#FF4D6D" stroke="${a}" stroke-width="2.2"/>
        <circle cx="31" cy="23.7" r="1.2" fill="#FFA3B5"/>
        <!-- Crisp well-spaced floating sparkle cleanly outside box -->
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${g}" stroke="${a}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${i}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${i}</g></svg>`}function je(){const t=new Date,a=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+1,0,0,0),o=Math.max(0,Math.floor((a-t.getTime())/1e3)),s=String(Math.floor(o/3600)).padStart(2,"0"),d=String(Math.floor(o%3600/60)).padStart(2,"0"),f=String(o%60).padStart(2,"0");return`${s}:${d}:${f}`}function Ia(t,a,o,s,d,f){const g=l.canClaimDaily(),w=l.data.dailyStreak%Ge.length,p=g?w:-1,i=Ge.map((x,P)=>ya(P,l.data)),y=i[w],v=fa(),c=ba(),b=va(),S=Ye(),m=x=>g?x<w:w===0?!0:x<w,_=(x,P)=>{const q=m(P),X=P===p;return`
      <div
        class="daily-cell ${q?"claimed":""} ${X?"today":""}"
        ${X?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          <span>${X?e("dailyTodayTag"):`${e("dayLabel")} ${x.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${Xe(x.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${R(x.coins)}</div>
          <div class="daily-xray-chip">${T("xray","xs")} <span>+${x.xrayCharges}</span></div>
        </div>
      </div>
    `},n=i.slice(0,6).map(_).join(""),h=i[6],u=m(6),C=p===6,B=`
    <div
      class="daily-cell day7 ${u?"claimed":""} ${C?"today":""}"
      ${C?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${Xe(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${e("dayLabel")} 7</span>
          ${C?`<span class="daily-grand-pill">${e("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${R(h.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item">${T("xray","xs")} +${h.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${T("parcel","xs")} ${e("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `,U={open_parcels:"dqOpenParcels",clean_items:"dqCleanItems",sell_items:"dqSellItems"};let F=!1,V=!1,ae=!1;const z=()=>l.data.parcelsOpened>=2&&wa(V);let Y=f?.initialTab??(!g&&(Ee()||z())?"tasks":"rewards");const le=()=>{const x=Ca(l.data),P=x.quests.map(A=>{const ve=Math.max(0,Math.min(100,Math.round(A.progress/A.target*100))),te=A.done&&!A.claimed;return`
          <div class="dq-card${te?" is-ready":""}${A.claimed?" is-claimed":""}">
            <div class="dq-main">
              <div class="dq-head">
                <span class="dq-title">${e(U[A.id])}</span>
                <span class="dq-count">${A.progress}/${A.target}</span>
              </div>
              <div class="dq-bar-track"><div class="dq-bar-fill" style="width:${ve}%"></div></div>
              <div class="dq-rewards">
                ${A.rewardXray>0?`<span class="dq-reward-chip">${T("xray","xs")} +${A.rewardXray}</span>`:""}
                <span class="dq-reward-chip is-coin">+${R(A.rewardCoins)}</span>
              </div>
            </div>
            <div class="dq-cta">
              ${A.claimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${T("check","xs")} ${e("dqDoneLabel")}</button>`:`<button class="btn ${te?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest="${A.id}" ${te?"":"disabled"}>${e("dqClaimShort")}</button>`}
            </div>
          </div>
        `}).join(""),q=Math.round(x.claimedCount/x.totalCount*100),X=`
      <div class="dq-card dq-bonus-card${x.bonusReady?" is-ready":""}${x.bonusClaimed?" is-claimed":""}">
        <div class="dq-main">
          <div class="dq-head">
            <span class="dq-title">${e("dqBonusTitle")}</span>
            <span class="dq-count">${x.claimedCount}/${x.totalCount}</span>
          </div>
          <div class="dq-bar-track"><div class="dq-bar-fill is-gold" style="width:${q}%"></div></div>
          <div class="dq-rewards">
            <span class="dq-reward-chip">${T("xray","xs")} +${x.bonusXray}</span>
            <span class="dq-reward-chip is-coin">+${R(x.bonusCoins)}</span>
          </div>
        </div>
        <div class="dq-cta">
          ${x.bonusClaimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${T("check","xs")} ${e("dqDoneLabel")}</button>`:`<button class="btn ${x.bonusReady?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest-bonus="1" ${x.bonusReady?"":"disabled"}>${e("dqClaimShort")}</button>`}
        </div>
      </div>
    `;return`
      <div class="shop-section-label">${e("dailyQuestsSecTitle")}</div>
      <div class="dq-list">${P}${X}</div>
    `},L=()=>{const x=ue(),P=!Fa(),q=!F&&Ne()?`
        <div class="shop-row" data-role="tg-home-row">
          <div class="shop-icon">${$("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgHomeTitle")}</b>
              ${P?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${re} ${T("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${P?e("tgHomeDescBonus"):e("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${T("star","sm")} ${e("tgHomeBtn")}</button>
        </div>
        `:"",X=`
      <div class="shop-row">
        <div class="shop-icon is-bundle">${$("gift","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("tgShareInviteTitle")}</b>
            ${x?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${H} ${T("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-invite-desc">${x?e("tgShareInviteDescBonus"):e("tgShareInviteDesc")}</div>
        </div>
        <button class="btn btn-tg-share" type="button" data-act="tg-invite">${T("gift","sm")} ${e("tgGiftFriendBtn")}</button>
      </div>
    `,A=Fe()?`
      <div class="shop-row">
        <div class="shop-icon">${$("sparkle","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("tgStoryTitle")}</b>
            ${x?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#7C4DFF">+${H} ${T("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-story-desc">${x?e("tgStoryDescBonus"):e("tgStoryDesc")}</div>
        </div>
        <button class="btn btn-tg-story" type="button" data-act="tg-story">${T("sparkle","sm")} ${e("tgStoryBtn")}</button>
      </div>
      `:"";return`
      <div class="shop-section-label">${e("shopSecBonuses")}</div>
      <div class="shop-list">${q}${X}${A}</div>
    `},W=g||!c,_e=Ee()||z();t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${$("gift","lg")} ${e("dailyTitle")}</div>
        <div class="modal-seg-tabs" role="tablist">
          <button class="modal-seg-tab${Y==="rewards"?" is-active":""}" type="button" role="tab" data-daily-tab="rewards">
            <span>${e("dailyTabRewards")}</span>
            <span class="tab-dot" data-tab-dot="rewards" style="display:${W?"block":"none"}"></span>
          </button>
          <button class="modal-seg-tab${Y==="tasks"?" is-active":""}" type="button" role="tab" data-daily-tab="tasks">
            <span>${e("dailyTabTasks")}</span>
            <span class="tab-dot" data-tab-dot="tasks" style="display:${_e?"block":"none"}"></span>
          </button>
        </div>
      </div>
      <div class="modal-scroll-body">
      <div class="daily-tab-panel" data-daily-panel="rewards" style="display:${Y==="rewards"?"flex":"none"}">
      <div class="daily-grid">
        ${n}
        ${B}
      </div>
      ${s||c?c?`
            <div class="daily-challenge-card is-done">
              <div class="daily-challenge-main">
                <div class="shop-icon">${$("parcel","lg")}</div>
                <div class="daily-challenge-info">
                  <div class="daily-challenge-title">
                    <span>${e("dailyBoxTitle")} #${c.num}</span>
                  </div>
                  <div class="daily-challenge-rarities" aria-label="${D(c.rarities.join(", "))}">
                    ${we(c.rarities,!0)}
                  </div>
                  <div class="daily-challenge-meta">
                    <span>${e("dailyBoxTomorrowHint")} #${S.num}</span> ${oa(S.topRarity)}
                  </div>
                </div>
              </div>
              <button class="btn btn-tg-share btn-wide daily-challenge-cta" type="button" data-act="daily-box-share">
                ${T("share","sm")} ${e("duelShareBtn")}
              </button>
            </div>
          `:`
            <div class="daily-challenge-card">
              <div class="shop-icon">${$("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${e("dailyBoxTitle")} #${v}</span>
                  ${b.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${e("dailyBoxStreakBadge")} ${b.current}${e("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">
                  ${e("dailyBoxStreakHint").replace("{cup}",Z(ze)).replace("{d}",String(ma)).replace("{xray}",Q(Da))}
                </div>
              </div>
              <button class="btn btn-tg-home" type="button" data-act="daily-box-open">${e("dailyBoxOpenBtn")}</button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${g?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${T("check","md")} ${e("claimBtn")} ${R(y.coins)}
              </button>
              ${r.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${T("video","sm")} ${e("collectDoubleAd")} (${R(y.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${e("claimedToday")}</div>
                <div class="daily-countdown-row">
                  <span>${e("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${je()}</b>
                </div>
              </div>
            `}
        ${r.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${T("clock","sm")} ${e("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
      <div class="daily-tab-panel" data-daily-panel="tasks" style="display:${Y==="tasks"?"flex":"none"}"></div>
      </div>
    </div>
  `,x=>{let P=!1;const q=x.querySelector('[data-daily-panel="tasks"]'),X=x.querySelector('[data-daily-panel="rewards"]'),A=()=>{const E=x.querySelector('[data-tab-dot="tasks"]');E&&(E.style.display=Ee()||z()?"block":"none")},ve=()=>{if(!q||ae)return;ae=!0,f?.onTasksViewed?.();const E=pe(V)?`
            <div class="shop-task-section" data-role="adsgram-task-section">
              <div class="shop-section-label">${e("shopSecFreeTask")}</div>
              <div class="shop-list">${fe()}</div>
            </div>
          `:"";q.innerHTML=`
          ${E}
          <div class="dq-section" data-role="dq-section">${le()}</div>
          <div class="dq-social-section">${L()}</div>
        `;const M=()=>{const I=q.querySelector('[data-role="dq-section"]');I&&(I.querySelectorAll("[data-claim-quest]").forEach(O=>{O.addEventListener("click",()=>{if(P)return;const ie=O.dataset.claimQuest;if(!ie)return;const K=Ta(ie,l.data);K&&(l.addMoney(K.coins),K.xray>0&&l.refillXray(K.xray),l.saveNow(!0),k.playRarityFanfare("rare"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:ie,location_id:l.data.currentLocation}),o(K.xray>0?`+${R(K.coins)} • +${K.xray} ${e("xrayScan")}`:`+${R(K.coins)}`),f?.onUpdated?.(),I.innerHTML=le(),M(),A())})}),I.querySelector("[data-claim-quest-bonus]")?.addEventListener("click",()=>{if(P)return;const O=Ea(l.data);O&&(l.addMoney(O.coins),l.refillXray(O.xray),l.saveNow(!0),k.playRarityFanfare("legendary"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:"all_bonus",location_id:l.data.currentLocation}),o(`+${R(O.coins)} • +${O.xray} ${e("xrayScan")}`),f?.onUpdated?.(),I.innerHTML=le(),M(),A())}))};M(),be(q,{source:"daily_tasks",onUnavailable:()=>{V=!0,A()},onRewarded:()=>{A(),f?.onUpdated?.(),x.isConnected&&t.close()},onGoldenGranted:a,onToast:o,onUpdated:()=>{f?.onUpdated?.(),A()}});const se=()=>{q.querySelectorAll('[data-role="tg-share-pill"]').forEach(ie=>ie.remove());const I=q.querySelector('[data-role="tg-invite-desc"]');I&&(I.textContent=e("tgShareInviteDesc"));const O=q.querySelector('[data-role="tg-story-desc"]');O&&(O.textContent=e("tgStoryDesc"))};q.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{P||(k.playClick(),Se(Ua(G()))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"tasks_invite",location_id:l.data.currentLocation}),ee()&&(l.refillXray(H),k.playUpgrade(),o(`+${H} ${e("xrayScan")}!`),f?.onUpdated?.(),se())))}),q.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{P||(k.playClick(),Ue(sa(G()),e("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"tasks_story",location_id:l.data.currentLocation}),ee()&&(l.refillXray(H),k.playUpgrade(),o(`+${H} ${e("xrayScan")}!`),f?.onUpdated?.(),se())))}),q.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(P)return;k.playClick(),ta(()=>{F=!0,r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:l.data.currentLocation}),Me()&&(l.refillXray(re),k.playUpgrade(),o(e("tgHomeAddedToast")),f?.onUpdated?.()),q.isConnected&&q.querySelector('[data-role="tg-home-row"]')?.remove()})&&r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:l.data.currentLocation})}),Ne()&&Ha(I=>{(I==="unsupported"||I==="added")&&(F=!0,I==="added"&&Me()&&(l.refillXray(re),k.playUpgrade(),o(e("tgHomeAddedToast")),f?.onUpdated?.()),q.isConnected&&q.querySelector('[data-role="tg-home-row"]')?.remove())})};let te=!1;const Ie=()=>{te||(te=!0,xa.trackTabOpened("tasks",l.data.parcelsOpened))},ra=E=>{P||(Y=E,x.querySelectorAll("[data-daily-tab]").forEach(M=>{M.classList.toggle("is-active",M.dataset.dailyTab===E)}),X&&(X.style.display=E==="rewards"?"flex":"none"),q&&(q.style.display=E==="tasks"?"flex":"none"),E==="tasks"&&(Ie(),ve()))};x.querySelectorAll("[data-daily-tab]").forEach(E=>{E.addEventListener("click",()=>{const M=E.dataset.dailyTab;!M||M===Y||(k.playClick(),ra(M))})}),Y==="tasks"&&(Ie(),ve());const da=Array.from(x.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),Ce=E=>{t.setDismissible(!E),da.forEach(M=>{M instanceof HTMLButtonElement?M.disabled=E:M.setAttribute("aria-disabled",E?"true":"false")})},Ve=E=>{const M=l.claimDaily(E);M&&(o(`+${R(M.coins)} • +${M.xrayCharges} ${e("xrayScan")}`),t.close(),M.freeGolden&&a())};x.querySelectorAll('[data-act="claim"]').forEach(E=>{const M=()=>{P||(P=!0,Ce(!0),Ve(1))};E.addEventListener("click",M),E.tagName!=="BUTTON"&&E.addEventListener("keydown",se=>{(se.key==="Enter"||se.key===" ")&&(se.preventDefault(),M())})}),x.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(P)return;P=!0,Ce(!0);const E=await r.showRewardedVideo("daily_double");if(!x.isConnected){if(E){const M=l.claimDaily(2);M&&(o(`+${R(M.coins)} • +${M.xrayCharges} ${e("xrayScan")}`),M.freeGolden&&a())}return}E?Ve(2):(P=!1,Ce(!1),o(e("adUnavailable")))}),x.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{P||(k.playClick(),t.close(),s?.())}),x.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{c&&(k.playClick(),ia(c,o))}),la(x,"daily_modal",o,()=>P),x.querySelectorAll('[data-act="close"]').forEach(E=>{E.addEventListener("click",()=>{P||(k.playClick(),t.close())})});const Te=x.querySelector('[data-role="daily-timer"]');if(Te){const E=window.setInterval(()=>{if(!Te.isConnected){window.clearInterval(E);return}if(l.canClaimDaily()){window.clearInterval(E),Ia(t,a,o,s,d,f);return}Te.textContent=je()},1e3)}},{onClose:()=>ea()})}function ia(t,a){const o=R(t.totalValue),s=Qe(G(),t,o),d=t.totalValue>0?Ae(`d${t.num}`,t.totalValue):aa;return Se(s,d)?(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:l.data.currentLocation}),ee()?(l.refillXray(H),k.playUpgrade(),a(`+${H} ${e("xrayScan")}!`),!0):!1):!1}function Va(t,a){const o=R(t.totalValue),s=Sa(G(),t,o),d=Ae(t.seed,Math.max(1,t.totalValue));return Se(s,d)?(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:l.data.currentLocation}),ee()?(l.refillXray(H),k.playUpgrade(),a(`+${H} ${e("xrayScan")}!`),!0):!1):!1}function Ka(t,a,o){const s=R(a.totalValue),d=Fe(),f=Ye(a.date);t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-title">${$("trophy","lg")} ${e("dailyBoxDoneTitle")} #${a.num}</div>
      <div class="daily-streak-row">
        <div class="daily-streak-pill">
          ${e("dailyBoxStreakBadge")}: <b>${a.streak}${e("dayShortSuffix")}</b>
        </div>
        ${a.streakRewardXray>0?`<div class="daily-streak-pill is-bonus">+${a.streakRewardXray} ${e("xrayScan")}</div>`:""}
      </div>
      <div class="daily-result-card">
        <div class="daily-result-total">${s}</div>
        <div class="daily-result-rarities" aria-label="${D(a.rarities.join(", "))}">
          ${we(a.rarities)}
        </div>
        <div class="daily-result-tomorrow">
          <span>${e("dailyBoxTomorrowHint")} #${f.num}</span> ${oa(f.topRarity)}
        </div>
      </div>
      <div class="modal-desc daily-result-sub">${e("dailyBoxResultSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${T("share","sm")} ${e("duelShareBtn")}${ue()?` (+${H} ${e("xrayScan")})`:""}
        </button>
        ${d?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${T("sparkle","sm")} ${e("tgStoryTitle")}
              </button>`:""}
        ${r.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${T("clock","sm")} ${e("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,g=>{const w=g.querySelector('[data-act="share-daily"]'),p=()=>{w&&(w.innerHTML=`${T("share","sm")} ${e("duelShareBtn")}`)};w?.addEventListener("click",()=>{k.playClick(),ia(a,o)&&p()}),g.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{k.playClick();const i=Qe(G(),a,s).replace(/\n/g," | "),y=a.totalValue>0?Ae(`d${a.num}`,a.totalValue):aa;Ue(i,e("tgStoryWidgetName"),y)&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${a.num}`,location_id:l.data.currentLocation}),ee()&&(l.refillXray(H),k.playUpgrade(),o(`+${H} ${e("xrayScan")}!`),p()))}),la(g,"daily_result",o),g.querySelectorAll('[data-act="close"]').forEach(i=>{i.addEventListener("click",()=>{k.playClick(),t.close()})})})}function Za(t,a,o){const s=a.dailyNum?`${e("dailyBoxTitle")} #${a.dailyNum}`:"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-title">${$("trophy","lg")} ${e("duelInviteTitle")}</div>
      ${s?`<div class="daily-streak-pill">${D(s)}</div>`:""}
      <div class="daily-result-card">
        <div class="duel-score-label">${e("duelInviteTarget")}</div>
        <div class="daily-result-total">${R(a.targetScore)}</div>
      </div>
      <div class="modal-desc daily-result-sub">${e("duelInviteSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${T("parcel","md")} ${e("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,d=>{d.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{k.playClick(),t.close(),o()}),d.querySelectorAll('[data-act="close"]').forEach(f=>{f.addEventListener("click",()=>{k.playClick(),t.close()})})})}function za(t,a,o,s){const d=a.outcome==="win"?e("duelResultWinTitle"):a.outcome==="tie"?e("duelResultTieTitle"):a.outcome==="loss"?e("duelResultLossTitle"):e("duelResultNewTitle"),f=$a()>0,g=a.diff>0?"+":a.diff<0?"-":"",w=a.outcome==="win"?"is-win":a.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-title">${$("trophy","lg")} ${d}</div>
      ${a.outcome==="win"?`<div class="daily-streak-pill">${e("duelResultWinBonus")} +${ha} ${e("xrayScan")}</div>`:""}
      ${a.targetScore>0?`
            <div class="daily-result-card">
              <div class="daily-result-rarities" aria-label="${D(a.rarities.join(", "))}">
                ${we(a.rarities)}
              </div>
              <div class="duel-score-grid">
                <div class="duel-score-box ${a.outcome==="win"?"is-win":""}">
                  <div class="duel-score-label">${e("duelResultYou")}</div>
                  <div class="duel-score-val">${R(a.totalValue)}</div>
                </div>
                <div class="duel-score-box ${a.outcome==="loss"?"is-win":""}">
                  <div class="duel-score-label">${e("duelResultFriend")}</div>
                  <div class="duel-score-val">${R(a.targetScore)}</div>
                </div>
              </div>
              <div class="duel-diff-pill ${w}">${g}${R(Math.abs(a.diff))}</div>
            </div>
          `:`
            <div class="daily-result-card">
              <div class="daily-result-total">${R(a.totalValue)}</div>
              <div class="daily-result-rarities" aria-label="${D(a.rarities.join(", "))}">
                ${we(a.rarities)}
              </div>
            </div>
            <div class="modal-desc daily-result-sub">${e("duelResultNewSub")}</div>
          `}
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${T("share","sm")} ${e("duelShareBtn")}${ue()?` (+${H} ${e("xrayScan")})`:""}
        </button>
        ${f?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${e("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,p=>{const i=p.querySelector('[data-act="share-duel"]');i?.addEventListener("click",()=>{k.playClick(),Va(a,s)&&i&&(i.innerHTML=`${T("share","sm")} ${e("duelShareBtn")}`)}),p.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{k.playClick(),t.close(),o()}),p.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{k.playClick(),t.close()})})})}function Ga(){const t=Ra(),a=Math.max(1,Math.floor(t/36e5)),o=Math.floor(a/24),s=a%24;return o>0?`${o}${e("dayShortSuffix")} ${s}${e("hourShortSuffix")}`:`${s}${e("hourShortSuffix")}`}function ye(t){const a=Math.max(1,Math.floor(t)),o=G();if(o==="ru"){const s=a%100,d=a%10,f=s>=11&&s<=14?"коллекционных ящиков":d===1?"коллекционный ящик":d>=2&&d<=4?"коллекционных ящика":"коллекционных ящиков";return`${a} ${f}`}return o==="ko"?`${e("collectorCrateShort")} ${a}개`:`${a} ${e("collectorCrateShort")}`}function de(t){const a=Math.max(0,Math.round(t));return a<1e3?String(a):String(a).replace(/\B(?=(\d{3})+(?!\d))/g," ")}function Z(t){const a=Math.max(0,Math.floor(t));if(G()==="ru"){const o=a%100,s=a%10,d=o>=11&&o<=14?"кубков":s===1?"кубок":s>=2&&s<=4?"кубка":"кубков";return`${a} ${d}`}return G()==="ko"?`${e("cupToLabel")} ${a}`:`${a} ${e("cupToLabel")}`}function xe(t){return t.collectorCrates>0?"collectorCrate":t.xray>0?"xray":"ruble"}function Pe(t){const a=[];return t.collectorCrates>0&&a.push(ye(t.collectorCrates)),t.coins>0&&a.push(R(t.coins)),t.xray>0&&a.push(Q(t.xray)),t.happyHourMin>0&&a.push(e("happyHourShort")),a.join(", ")}function na(t){return`${e("levelShort").replace(/\.+$/,"")}. ${t}`}function qe(t){const a=Math.max(0,Math.floor(t));if(G()==="ru"){const o=a%100,s=a%10,d=o>=11&&o<=14?"наград":s===1?"награду":s>=2&&s<=4?"награды":"наград";return`${a} ${d}`}return String(a)}function Q(t){const a=Math.max(0,Math.floor(t));if(G()==="ru"){const o=a%100,s=a%10,d=o>=11&&o<=14?"рентгенов":s===1?"рентген":s>=2&&s<=4?"рентгена":"рентгенов";return`${a} ${d}`}return e("xrayCountLabel").replace("{n}",String(a))}function De(t){const a=[];return t.collectorCrates>0&&a.push(ye(t.collectorCrates)),t.coins>0&&a.push(`+${R(t.coins)}`),t.xray>0&&a.push(Q(t.xray)),t.happyHourMin>0&&a.push(e("happyHourShort")),a.length>0?`${e("cupTierClaimedToast")} ${a.join(", ")}`:e("cupTierClaimedToast")}async function Wa(t,a={}){let o=null,s=null,d=null,f=null,g="weekly",w=0,p=!1,i=!1,y=a.prevCupResult??null,v={bracketNo:1,bracketCount:0,bracketCap:20};const c=()=>{const n=Re(l.data),h=Ke(l.data),u=me(l.data),C=La(l.data),B=oe.filter(L=>n>=L.points).length;let U="";if(We(l.data,y)&&y){const L=Ba(y.rank,l.data),W=[];L&&(L.collectorCrates>0&&W.push(ye(L.collectorCrates)),L.xray>0&&W.push(Q(L.xray)),L.coins>0&&W.push(R(L.coins))),U=`
        <div class="cup-prev-banner">
          <div class="cup-prev-ico">${$(y.rank===1?"crown":"trophy","lg")}</div>
          <div class="cup-prev-info">
            <b>${e("cupPrevResultTitle").replace("{rank}",String(y.rank))}</b>
            <span>${W.length>0?W.join(", "):e("cupPrevResultSub")}</span>
          </div>
          <button class="btn btn-primary cup-prev-claim-btn" type="button" data-act="claim-prev-cup">${e("dqClaimShort")}</button>
        </div>
      `}const F=[];for(const L of oe)ne(l.data,L.index,"free")&&F.push({tierIndex:L.index,track:"free"}),ne(l.data,L.index,"gold")&&F.push({tierIndex:L.index,track:"gold"});let V="";if(F.length>0){const L=F[0],W=ge(L.tierIndex,L.track,l.data);if(W){const _e=F.length>1?`<span>${e("cupReadyMoreLabel").replace("{n}",qe(F.length))}</span>`:"";V=`
          <div class="cup-reward-row is-ready">
            <div class="cup-reward-ico">${$(xe(W),"md")}</div>
            <div class="cup-reward-info">
              <b>${Pe(W)}</b>
              ${_e}
            </div>
            <button class="btn btn-primary cup-claim-btn" type="button" data-claim-cup="${L.tierIndex}:${L.track}">
              ${e("claimBtn")}
            </button>
          </div>
        `}}else if(C.nextTier){const L=ge(C.nextTier.index,"free",l.data);V=`
        <div class="cup-reward-row">
          <div class="cup-reward-ico">${$(L?xe(L):"collectorCrate","md")}</div>
          <div class="cup-reward-info">
            <span>${e("cupNextPrizeLabel")}</span>
            <b>${L?Pe(L):""}</b>
          </div>
          <button class="btn btn-secondary btn-disabled cup-claim-btn" type="button" disabled>${e("claimBtn")}</button>
        </div>
      `}else V=`
        <div class="cup-reward-row is-done">
          <div class="cup-reward-info"><b>${h?e("cupAllDone"):e("cupAllFreeDone")}</b></div>
        </div>
      `;const ae=i?`
        <div class="cup-rules-box">
          <div class="cup-rules-title">${e("cupRulesTitle")}</div>
          <div class="cup-rules-grid">
            ${["common","rare","epic","legendary","mythic"].map(L=>`
                  <div class="cup-rule-item">
                    <span class="cup-rule-dot" style="background:${ce[L].color}"></span>
                    <span class="cup-rule-name">${j(ce[L].name)}</span>
                    <b>+${qa[L]}</b>
                  </div>
                `).join("")}
            <div class="cup-rule-item">
              <span class="cup-rule-dot is-daily"></span>
              <span class="cup-rule-name">${e("dailyBoxTitle")}</span>
              <b>+${ze}</b>
            </div>
          </div>
          <div class="cup-rules-note">${e("cupRulesPassNote")}</div>
        </div>
      `:"",z=!h&&r.isProductVisibleInShop("weekly_pass"),Y=h&&r.isProductVisibleInShop("mythic_vault"),le=z?`
            <div class="cup-pass-bar">
              <div class="cup-pass-info">
                <b>${e("iapWeeklyPassTitle")}</b>
                <span>${u>0?e("cupPassReadySub").replace("{n}",qe(u)):e("cupPassCtaSub")}</span>
              </div>
              <button class="btn btn-primary cup-pass-btn iap-price-btn" type="button" data-act="buy-cup-pass">
                ${N("weekly_pass")}
              </button>
            </div>
          `:Y?`
            <div class="cup-pass-bar">
              <div class="cup-pass-info">
                <b>${e("iapMythicVaultTitle")}</b>
                <span>${e("cupMythicCtaSub").replace("{cup}",Z(Ze))}</span>
              </div>
              <button class="btn btn-primary cup-pass-btn iap-price-btn" type="button" data-act="buy-cup-mythic">
                ${N("mythic_vault")}
              </button>
            </div>
          `:"";return`
      ${U}
      <div class="cup-summary-card">
        <div class="cup-summary-head">
          <div class="cup-track-left">
            <span class="cup-stage-title">${e("cupStageLabel").replace("{cur}",String(B)).replace("{max}",String(oe.length))}</span>
            ${h?`<span class="cup-pass-tag">${e("iapWeeklyPassBadge")}</span>`:""}
            <button
              class="cup-info-btn ${i?"is-open":""}"
              type="button"
              data-act="toggle-cup-rules"
              aria-label="${D(e("cupRulesTitle"))}"
              aria-expanded="${i?"true":"false"}"
            >i</button>
          </div>
          <button class="cup-all-btn" type="button" data-act="open-cup-rewards">
            <span>${e("cupAllRewardsBtn")}</span><span aria-hidden="true">›</span>
          </button>
        </div>
        ${ae}
        <div class="cup-summary-prog-row">
          <div class="cup-bar-track"><div class="cup-bar-fill" style="width:${C.pct}%"></div></div>
          <span class="cup-prog-val">${de(n)} / ${de(C.target)}</span>
        </div>
        ${V}
        ${le}
      </div>
    `},b=(n,h)=>n.map((u,C)=>{const B=u.isPlayer&&u.name==="YOU"?e("playerYou"):u.name||e("playerGuest"),U=D(B),F=C>0?n[C-1].rank:0,V=F>0&&u.rank>F+1?'<div class="lb-divider">• • •</div>':"",ae=u.rank===1?" rank-1":u.rank===2?" rank-2":u.rank===3?" rank-3":"",z=h==="weekly"?`<span class="lb-score">${$("trophy",15)}<span>${de(u.score)}</span></span>`:`<span class="lb-score">${$("ruble",15)}<span>${Ma(u.score)}</span></span>`;return`${V}
            <div class="lb-row${ae}${u.isPlayer?" me":""}">
              <span class="lb-rank">#${u.rank}</span>
              <span class="lb-name">${U}</span>
              ${z}
            </div>
          `}).join(""),S=n=>{if(!d)return;if(g!=="weekly"||!n||n.entries.length===0){d.style.display="none";return}const h=n.bracketNo||v.bracketNo||1,u=n.bracketCap||v.bracketCap||20,C=n.bracketCount??n.entries.length??v.bracketCount;v={bracketNo:h,bracketCount:C,bracketCap:u},d.style.display="block",d.textContent=e("cupLeagueMeta").replace("{n}",String(h)).replace("{cur}",String(Math.max(1,C))).replace("{cap}",String(u))},m=()=>{s&&(s.querySelectorAll("[data-claim-cup]").forEach(n=>{n.addEventListener("click",()=>{if(p)return;const[h,u]=(n.dataset.claimCup||"").split(":"),C=Number(h);if(!Number.isInteger(C)||u!=="free"&&u!=="gold")return;const B=l.claimWeeklyCupTier(C,u);B&&(r.haptic("success"),a.onToast?.(De(B)),a.onUpdated?.(),s&&s.isConnected&&(s.innerHTML=c(),m()),B.collectorCrates>0&&a.onGoldenGranted?.())})}),s.querySelector('[data-act="claim-prev-cup"]')?.addEventListener("click",()=>{if(p||!y)return;const n=l.claimPrevWeeklyCupPayout(y);n&&(y=null,r.haptic("success"),a.onToast?.(De(n)),a.onPrevCupClaimed?.(),a.onUpdated?.(),s&&s.isConnected&&(s.innerHTML=c(),m()),n.collectorCrates>0&&a.onGoldenGranted?.())}),s.querySelector('[data-act="toggle-cup-rules"]')?.addEventListener("click",()=>{p||(k.playClick(),i=!i,s&&s.isConnected&&(s.innerHTML=c(),m()))}),s.querySelector('[data-act="open-cup-rewards"]')?.addEventListener("click",()=>{p||(k.playClick(),Na(t,{onToast:n=>a.onToast?.(n),onUpdated:()=>a.onUpdated?.(),onGoldenGranted:a.onGoldenGranted},{mode:"all_rewards",onBackToLeaderboard:()=>{Wa(t,a)}}))}),s.querySelectorAll('[data-act="buy-cup-pass"]').forEach(n=>{n.addEventListener("click",async()=>{if(p||l.hasWeeklyPass())return;p=!0,t.setDismissible(!1),n.disabled=!0;const h=await r.buyProduct("weekly_pass","leaderboard");if(p=!1,t.setDismissible(!0),h.ok){const u=J("weekly_pass",h.orderId);u.toastText&&a.onToast?.(u.toastText),a.onUpdated?.(),s&&s.isConnected&&(s.innerHTML=c(),m()),_("weekly")}else h.sessionExpired?a.onToast?.(e("sessionExpiredToast")):h.invoiceFailed&&a.onToast?.(e("invoiceRetryToast")),n.isConnected&&(n.disabled=!1)})}),s.querySelectorAll('[data-act="buy-cup-mythic"]').forEach(n=>{n.addEventListener("click",async()=>{if(p)return;p=!0,t.setDismissible(!1),n.disabled=!0;const h=await r.buyProduct("mythic_vault","leaderboard");if(p=!1,t.setDismissible(!0),h.ok){const u=J("mythic_vault",h.orderId);u.toastText&&a.onToast?.(u.toastText),a.onUpdated?.(),u.grantedGolden?(s&&s.isConnected&&t.close(),a.onGoldenGranted?.()):(s&&s.isConnected&&(s.innerHTML=c(),m()),_("weekly"))}else h.sessionExpired?a.onToast?.(e("sessionExpiredToast")):h.invoiceFailed&&a.onToast?.(e("invoiceRetryToast")),n.isConnected&&(n.disabled=!1)})}))},_=async n=>{const h=++w;if(s&&(s.style.display=n==="weekly"?"flex":"none",n==="weekly"&&(s.innerHTML=c(),m())),f&&(f.style.display=n==="weekly"?"flex":"none",n==="weekly"&&(f.innerHTML=`${T("clock","xs")} <span>${e("lbWeeklyResetIn")} <b>${D(Ga())}</b></span>`)),n==="weekly"){const B=r.getCachedWeeklyCupLeaderboardSync();S(B),o&&(B&&B.entries.length>0?o.innerHTML=b(B.entries,"weekly"):o.innerHTML='<div class="modal-hint">…</div>'),y||r.getPrevCupResult().then(U=>{!U||!s||!s.isConnected||g!=="weekly"||We(l.data,U)&&(y=U,s.innerHTML=c(),m())})}else{S(null);const B=r.getCachedWealthLeaderboardSync();o&&(B&&B.length>0?o.innerHTML=b(B,"all"):o.innerHTML='<div class="modal-hint">…</div>')}const u=n==="weekly"?await r.loadWeeklyCupLeaderboard(l.getWeeklyCupPoints(),{passActive:l.hasWeeklyPass(),crowns:l.data.cupCrowns||0}):await r.loadWealthLeaderboard(l.data.totalEarned);if(h!==w||!o||!o.isConnected)return;if(n==="weekly"&&S(u),u.entries.length>0){o.innerHTML=b(u.entries,n);return}if(!u.ok){const B=r.isSessionExpired()?e("sessionExpiredToast"):e("lbLoadError");o.innerHTML=`
        <div class="lb-error-box">
          <div class="modal-hint">${B}</div>
          <button class="btn btn-secondary lb-retry-btn" type="button" data-act="lb-retry">${e("retryBtn")}</button>
        </div>
      `,o.querySelector('[data-act="lb-retry"]')?.addEventListener("click",()=>{k.playClick(),_(n)});return}const C=r.isSessionExpired()?e("sessionExpiredToast"):n==="weekly"?e("lbWeeklyEmpty"):e("leaderboardEmpty");o.innerHTML=`
      <div class="lb-empty-card">
        <div class="lb-empty-ico">${$("trophy","md")}</div>
        <div class="lb-empty-text">${C}</div>
      </div>
    `};t.open(`
    <div class="modal-card modal-wide lb-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="lb-modal-head">
        <div class="modal-title">${$("trophy","lg")} ${e("leaderboardTitle")}</div>
        <div class="modal-seg-tabs" role="tablist">
          <button class="modal-seg-tab is-active" type="button" role="tab" data-lb-tab="weekly">
            <span>${e("lbTabWeekly")}</span>
          </button>
          <button class="modal-seg-tab" type="button" role="tab" data-lb-tab="all">
            <span>${e("lbTabAllTime")}</span>
          </button>
        </div>
      </div>
      <div class="modal-scroll-body">
        <div class="cup-panel" data-role="cup-panel"></div>
        <div class="cup-league-meta" data-role="cup-league-meta" style="display:none"></div>
        <div class="lb-list"><div class="modal-hint">…</div></div>
      </div>
      <div class="lb-reset-bar" data-role="lb-reset-bar"></div>
    </div>
  `,n=>{o=n.querySelector(".lb-list"),s=n.querySelector('[data-role="cup-panel"]'),d=n.querySelector('[data-role="cup-league-meta"]'),f=n.querySelector('[data-role="lb-reset-bar"]'),n.querySelectorAll("[data-lb-tab]").forEach(h=>{h.addEventListener("click",()=>{if(p)return;const u=h.dataset.lbTab;!u||u===g||(k.playClick(),g=u,n.querySelectorAll("[data-lb-tab]").forEach(C=>{C.classList.toggle("is-active",C.dataset.lbTab===u)}),_(u))})}),n.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{p||(k.playClick(),t.close())})})}),await _(g)}function Oa(){return ca()}function fe(t){return`
    <div class="shop-task-wrap" data-role="adsgram-task-wrap">
      <adsgram-task
        data-block-id="${D($e)}"
        
        class="adsgram-task-card"
      >
        <span slot="reward" class="adsgram-task-reward">${D(t||e("shopTaskRewardGolden"))}</span>
        <div slot="button" class="btn btn-ad adsgram-task-btn">${D(e("shopTaskGo"))}</div>
        <div slot="claim" class="btn btn-primary adsgram-task-btn">${D(e("shopTaskClaim"))}</div>
        <div slot="done" class="btn btn-secondary adsgram-task-btn">${D(e("shopTaskDone"))}</div>
      </adsgram-task>
    </div>
  `}function be(t,a){const o=t.querySelector('[data-role="adsgram-task-wrap"]'),s=o?.querySelector("adsgram-task");if(!o||!s)return;let d=0;const f=p=>{p&&Pa();const i=o.closest('[data-role="adsgram-task-section"]');i?i.remove():o.remove(),a.onUnavailable?.(),a.onUpdated()};s.addEventListener("reward",()=>{const p=Date.now();if(p-d<1500)return;if(d=p,_a(),(a.rewardKind??"golden_crate")==="xray_5"){l.refillXray(5),k.playUpgrade(),r.haptic("success"),r.trackEvent("ad_task_reward",{block_id:$e,source:a.source,reward:"xray_5"}),r.reportAdConversion(2),a.onToast(`+${Q(5)}!`),a.onUpdated(),a.onRewarded?.();return}a.skipQueueGolden||l.queueGoldenCrate(1),k.playRarityFanfare("legendary"),r.haptic("success"),r.trackEvent("ad_task_reward",{block_id:$e,source:a.source,reward:"golden_crate"}),r.reportAdConversion(2),a.onToast(`${e("shopTaskToast")} - ${e("goldenShort")}!`),a.onUpdated(),a.onRewarded?.(),a.onGoldenGranted?.()});let g=!1;const w=(p,i)=>{g||(g=!0,r.trackEvent("ad_task_error",{block_id:$e,source:a.source,reason:p.slice(0,32)})),f(i)};s.addEventListener("onBannerNotFound",()=>w("banner_not_found",!0)),s.addEventListener("bannerNotFound",()=>w("banner_not_found",!0)),s.addEventListener("onError",()=>w("sdk_error",!1)),s.addEventListener("error",()=>w("sdk_error",!1)),s.addEventListener("onTooLongSession",()=>w("too_long_session",!1)),s.addEventListener("tooLongSession",()=>w("too_long_session",!1))}function Ja(t,a){const o=(i,y,v,c,b)=>{if(!r.isProductVisibleInShop(i))return"";const S=b?.ownedOverride??r.hasPurchase(i),m=N(i),_=!S&&b?.badge?`<span class="shop-bundle-pill ${b.badgeClass||""}">${D(b.badge)}</span>`:"";return`
      <div class="shop-row ${b?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${b?.featured?"is-bundle":""}">${$(y,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${v}</b>
            ${_}
          </div>
          <div class="shop-desc">${c}</div>
        </div>
        <button class="btn ${S?"btn-secondary btn-disabled":"btn-primary"} iap-price-btn" type="button" data-buy="${i}" ${S?"disabled":""}>
          ${S?`${T("check","sm")} ${b?.ownedLabel||e("purchased")}`:m}
        </button>
      </div>
    `},s=()=>{if(!r.isProductVisibleInShop("customs_safe"))return"";const i=he(l.data),y=Oe(l.data),v=Be(l.data),c=He(i),b=Math.max(0,Math.min(100,Math.round(y/ke*100))),S=e("iapSafeDesc").replace("{xray}",Q(c.xray)).replace("{cup}",Z(c.cupPoints));return`
      <div class="shop-row ${v?"shop-row-bundle":""}">
        <div class="shop-icon ${v?"is-bundle":"is-safe"}">${$("safe","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapSafeTitle")}</b>
            <span class="shop-title-lv">${na(i)}</span>
          </div>
          <div class="shop-desc">${S}</div>
          ${v?"":`
                <div class="safe-charge-row">
                  <div class="safe-charge-bar"><div class="safe-charge-fill" style="width:${b}%"></div></div>
                </div>
              `}
        </div>
        <button
          class="btn ${v?"btn-primary":"btn-secondary btn-disabled"} iap-price-btn"
          type="button"
          data-buy="customs_safe"
          ${v?"":"disabled"}
        >
          ${v?N("customs_safe"):`${y}/${ke}`}
        </button>
      </div>
    `};let d=!1;const f=()=>{const i=r.hasPurchase("pack_starter")?"":o("pack_starter","gift",e("iapPackStarterTitle"),e("iapPackStarterDesc"),{featured:!0,badge:e("iapPackStarterBadge")}),y=l.hasWeeklyPass(),v=[i,s(),o("collector_vault","collectorCrate",e("iapCollectorVaultTitle"),e("iapCollectorVaultDesc").replace("{cup}",Z(Je))),o("weekly_pass","trophy",e("iapWeeklyPassTitle"),e("iapWeeklyPassDesc"),{featured:!1,ownedOverride:y,ownedLabel:e("cupPassActiveBadge")}),o("mythic_vault","crown",e("iapMythicVaultTitle"),e("iapMythicVaultDesc").replace("{cup}",Z(Ze)),{featured:!0})].filter(Boolean).join(""),c=[o("no_ads","noAds",e("iapNoAdsTitle"),e("iapNoAdsDesc")),o("tycoon_bundle","crown",e("iapTycoonBundleTitle"),e("iapTycoonBundleDesc"),{featured:!0,badge:e("iapBundleBadge")})].filter(Boolean).join("");return`
      ${pe(d)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${e("shopSecFreeTask")}</div>
        <div class="shop-list">${fe()}</div>
      </div>
      `:""}
      ${v?`
            <div class="shop-section-label">${e("shopSecQuickPacks")}</div>
            <div class="shop-list">${v}</div>
          `:""}
      ${c?`
            <div class="shop-section-label">${e("shopSecPremium")}</div>
            <div class="shop-list">${c}</div>
          `:""}
    `};let g=null;const w=["pack_starter","customs_safe","collector_vault","weekly_pass","mythic_vault","no_ads","tycoon_bundle"],p=()=>[...w.map(i=>`${i}:${r.isProductVisibleInShop(i)?1:0}:${r.hasPurchase(i)?1:0}:${r.getProductPrice(i)}`),`safe:${Oe(l.data)}:${he(l.data)}`,`pass:${l.hasWeeklyPass()?1:0}`].join("|");t.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${$("shop","lg")} ${e("shopTitle")}</div>
      </div>
      <div class="modal-scroll-body">
      <div class="shop-body" data-role="shop-body">${f()}</div>
      <div class="shop-legal-links">
        <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
        <span aria-hidden="true">&bull;</span>
        <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
      </div>
      <div data-role="shop-dev-slot"></div>
      </div>
    </div>
  `,i=>{let y=!1,v=p();const c=i.querySelector('[data-role="shop-body"]'),b=()=>{c&&(v=p(),c.innerHTML=f(),_())};g=r.onStoreDataChange(()=>{if(y||!i.isConnected)return;p()!==v&&b()});const S=n=>n==="customs_safe"?!Be(l.data):n==="weekly_pass"?l.hasWeeklyPass():r.hasPurchase(n),m=n=>{y=n,t.setDismissible(!n),i.querySelectorAll(".shop-body button").forEach(h=>{h.dataset.buy?h.disabled=n||S(h.dataset.buy):h.disabled=n})},_=()=>{c&&(c.querySelectorAll("[data-buy]").forEach(n=>{n.addEventListener("click",async()=>{if(y)return;const h=n.dataset.buy;if(S(h))return;m(!0);const u=await r.buyProduct(h,"shop");if(u.ok){const C=J(h,u.orderId);C.granted?(a.onToast(C.toastText),a.onUpdated(),C.grantedGolden?(i.isConnected&&t.close(),a.onGoldenGranted?.()):i.isConnected&&(m(!1),b())):(l.onIapPurchased(),k.playRarityFanfare("legendary"),a.onToast(`${e("purchased")}!`),a.onUpdated(),i.isConnected&&t.close())}else u.sessionExpired?a.onToast(e("sessionExpiredToast")):u.invoiceFailed&&a.onToast(e("invoiceRetryToast")),i.isConnected&&(m(!1),S(h)&&b())})}),be(c,{source:"shop",onUnavailable:()=>{d=!0},onRewarded:()=>{i.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}))};if(_(),i.querySelectorAll('[data-act="close"]').forEach(n=>{n.addEventListener("click",()=>{y||(k.playClick(),t.close())})}),i.querySelectorAll("[data-legal]").forEach(n=>{n.addEventListener("click",h=>{const u=window.Telegram?.WebApp;typeof u?.openLink=="function"&&(h.preventDefault(),u.openLink(n.href))})}),Oa()&&a.devActions){const n=i.querySelector('[data-role="shop-dev-slot"]'),h=a.devActions;n&&ua(()=>pa(()=>import("./devShopPanel-D8bYkIMt.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url)).then(u=>{!u||!n.isConnected||u.mountShopDevPanel(n,t,h,{isBusy:()=>y,setBusy:m,rerenderBody:b})})}},{onClose:()=>{g?.(),g=null}})}function et(t,a){const o=!r.hasPurchase("pack_starter")&&r.isProductVisibleInShop("pack_starter"),s="pack_starter",d=o,f=pe(!1);if(!d&&!f)return!1;const g=N(s),w=e("iapPackStarterTitle"),p=e("iapPackStarterDesc"),i=e("iapPackStarterBadge"),v=d?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${$("gift","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${w}</b>
            <span class="shop-bundle-pill">${D(i)}</span>
          </div>
          <div class="shop-desc">${p}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${g}
        </button>
      </div>
    `:"",c=f?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${d?`<div class="starter-offer-or">${D(e("starterOfferOrFree"))}</div>`:""}
        ${fe()}
      </div>
    `:"";return r.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${d?s:"noiap"}_${f?"task":"notask"}`,location_id:l.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${$("sparkle","lg")} ${e("starterOfferTitle")}</div>
        <div class="starter-offer-sub">${e("starterOfferSub")}</div>
      </div>
      ${v}
      ${c}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
    </div>
  `,b=>{let S=!1;const m=b.querySelector('[data-act="buy-starter"]');m?.addEventListener("click",async()=>{if(S)return;S=!0,t.setDismissible(!1),m.disabled=!0;const _=await r.buyProduct(s,"starter_offer");if(_.ok){const n=J(s,_.orderId);r.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:s,location_id:l.data.currentLocation}),a.onToast(n.toastText),a.onUpdated(),b.isConnected&&t.close(),n.grantedGolden&&a.onGoldenGranted?.()}else _.sessionExpired?a.onToast(e("sessionExpiredToast")):_.invoiceFailed&&a.onToast(e("invoiceRetryToast")),b.isConnected&&(S=!1,r.hasPurchase(s)?t.close():m.disabled=!1)}),be(b,{source:"starter_offer",onUnavailable:()=>{!d&&b.isConnected&&t.close()},onRewarded:()=>{b.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}),b.querySelectorAll('[data-act="close"]').forEach(_=>{_.addEventListener("click",()=>{S||(k.playClick(),t.close())})})},{dismissible:!1}),!0}function at(t,a){return pe(!1)?(t.open(`
    <div class="modal-card modal-wide starter-offer-modal golden-event-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${$("gift","lg")} ${e("goldenShort")}</div>
        <div class="starter-offer-sub">${e("goldenModalSub")}</div>
      </div>
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${fe()}
        <div class="starter-offer-or">${D(e("goldenModalOrVideo"))}</div>
      </div>
      <button class="btn btn-ad btn-wide" type="button" data-act="watch-golden-video">
        ${T("video","sm")} ${e("goldenWatchVideoBtn")}
      </button>
    </div>
  `,o=>{let s=!1;o.querySelector('[data-act="watch-golden-video"]')?.addEventListener("click",async()=>{s||(s=!0,k.playClick(),t.close(),await a.onWatchVideo())}),be(o,{source:"golden_modal",skipQueueGolden:!0,onRewarded:()=>{o.isConnected&&t.close(),a.onTaskCompleted()},onToast:a.onToast,onUpdated:a.onUpdated}),o.querySelectorAll('[data-act="close"]').forEach(f=>{f.addEventListener("click",()=>{s||(k.playClick(),t.close())})})},{dismissible:!0}),!0):!1}function tt(t,a){const o=pe(!1),s=r.isRewardedAvailable(),d=!r.hasPurchase("pack_starter")&&r.isProductVisibleInShop("pack_starter")?"pack_starter":Be(l.data)&&r.isProductVisibleInShop("customs_safe")?"customs_safe":r.isProductVisibleInShop("collector_vault")?"collector_vault":null;if(!o&&!s&&!d)return!1;let f="";if(d==="pack_starter")f=`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${$("gift","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapPackStarterTitle")}</b>
            <span class="shop-bundle-pill">${D(e("iapPackStarterBadge"))}</span>
          </div>
          <div class="shop-desc">${e("iapPackStarterDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-xray-pack">
          ${N("pack_starter")}
        </button>
      </div>
    `;else if(d==="customs_safe"){const i=he(l.data),y=He(i),v=e("iapSafeDesc").replace("{xray}",Q(y.xray)).replace("{cup}",Z(y.cupPoints));f=`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${$("safe","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapSafeTitle")}</b>
            <span class="shop-title-lv">${na(i)}</span>
          </div>
          <div class="shop-desc">${v}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-xray-pack">
          ${N("customs_safe")}
        </button>
      </div>
    `}else d==="collector_vault"&&(f=`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${$("collectorCrate","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapCollectorVaultTitle")}</b>
          </div>
          <div class="shop-desc">${e("iapCollectorVaultDesc").replace("{cup}",Z(Je))}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-xray-pack">
          ${N("collector_vault")}
        </button>
      </div>
    `);const g=o?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${fe(e("shopTaskRewardXray"))}
        ${s?`<div class="starter-offer-or">${D(e("goldenModalOrVideo"))}</div>`:""}
      </div>
    `:"",w=s?`
      <button class="btn btn-ad btn-wide" type="button" data-act="watch-xray-video">
        ${T("video","sm")} ${e("xrayRefillVideoBtn")}
      </button>
    `:"",p=f?`
      ${o||s?`<div class="starter-offer-or" data-role="xray-pack-divider">${D(e("xrayRefillOrPack"))}</div>`:""}
      ${f}
    `:"";return r.trackEvent("milestone_reached",{milestone_id:"xray_refill_shown",target_id:`${o?"task":"notask"}_${d||"noiap"}`,location_id:l.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal xray-refill-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${$("xray","lg")} ${e("xrayRefillTitle")}</div>
        <div class="starter-offer-sub">${e("xrayRefillSub")}</div>
      </div>
      ${g}
      ${w}
      ${p}
    </div>
  `,i=>{let y=!1;const v=i.querySelector('[data-act="watch-xray-video"]'),c=i.querySelector('[data-act="buy-xray-pack"]');v?.addEventListener("click",async()=>{y||(y=!0,k.playClick(),t.close(),await a.onWatchVideo())}),c?.addEventListener("click",async()=>{if(y||!d)return;y=!0,t.setDismissible(!1),c.disabled=!0,v&&(v.disabled=!0);const b=await r.buyProduct(d,"xray_refill");if(b.ok){const S=J(d,b.orderId);r.trackEvent("milestone_reached",{milestone_id:"xray_refill_bought",target_id:d,location_id:l.data.currentLocation}),a.onToast(S.toastText),a.onUpdated(),i.isConnected&&t.close(),S.grantedGolden&&a.onGoldenGranted?.()}else b.sessionExpired?a.onToast(e("sessionExpiredToast")):b.invoiceFailed&&a.onToast(e("invoiceRetryToast")),i.isConnected&&(y=!1,t.setDismissible(!0),c.disabled=!1,v&&(v.disabled=!1))}),be(i,{source:"xray_refill",rewardKind:"xray_5",onUnavailable:()=>{s||(i.querySelector('[data-role="xray-pack-divider"]')?.remove(),!d&&i.isConnected&&t.close())},onRewarded:()=>{i.isConnected&&t.close()},onToast:a.onToast,onUpdated:a.onUpdated}),i.querySelectorAll('[data-act="close"]').forEach(b=>{b.addEventListener("click",()=>{y||(k.playClick(),t.close())})})},{dismissible:!0}),!0}function st(t,a){if(!r.isProductVisibleInShop("customs_safe"))return!1;const o=he(l.data),s=He(o);return r.trackEvent("milestone_reached",{milestone_id:"safe_offer_shown",target_id:`lv${o}`,location_id:l.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide offer-visual-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="offer-hero-badge is-safe">
        ${$("safe","hero")}
      </div>
      <div class="modal-head-group">
        <div class="modal-title">${e("iapSafeOfferTitle")}</div>
        <div class="starter-offer-sub">${e("iapSafeOfferSub")}</div>
      </div>
      <div class="safe-modal-meter">
        <div class="safe-charge-bar is-full"><div class="safe-charge-fill" style="width:100%"></div></div>
        <span class="safe-meter-val">${ke}/${ke}</span>
      </div>
      <div class="offer-loot-grid">
        <div class="offer-loot-chip">${$("collectorCrate","md")}<span>${ye(1)}</span></div>
        <div class="offer-loot-chip">${$("xray","md")}<span>${Q(s.xray)}</span></div>
        <div class="offer-loot-chip">${$("ruble","md")}<span>${e("happyHourShort")}</span></div>
        <div class="offer-loot-chip">${$("trophy","md")}<span>${Z(s.cupPoints)}</span></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary btn-wide iap-price-btn" type="button" data-act="buy-safe">
          <span>${e("safeCrackBtn")}</span><span class="iap-btn-cta-price">${N("customs_safe")}</span>
        </button>
        <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
      </div>
    </div>
  `,d=>{let f=!1;const g=d.querySelector('[data-act="buy-safe"]');g?.addEventListener("click",async()=>{if(f)return;f=!0,t.setDismissible(!1),g.disabled=!0;const w=await r.buyProduct("customs_safe","safe_offer");if(w.ok){const p=J("customs_safe",w.orderId);r.trackEvent("milestone_reached",{milestone_id:"safe_offer_bought",target_id:`lv${o}`,location_id:l.data.currentLocation}),a.onToast(p.toastText),a.onUpdated(),d.isConnected&&t.close(),p.grantedGolden&&a.onGoldenGranted?.()}else w.sessionExpired?a.onToast(e("sessionExpiredToast")):w.invoiceFailed&&a.onToast(e("invoiceRetryToast")),d.isConnected&&(f=!1,t.setDismissible(!0),g.disabled=!1)}),d.querySelectorAll('[data-act="close"]').forEach(w=>{w.addEventListener("click",()=>{f||(k.playClick(),t.close())})})},{dismissible:!1}),!0}function Na(t,a,o){const s=o?.mode??"offer",d=!l.hasWeeklyPass()&&r.isProductVisibleInShop("weekly_pass");if(s==="offer"&&!d)return!1;const f=()=>{const p=Re(l.data),i=Math.max(1,me(l.data)),v=oe.filter(c=>p>=c.points).map(c=>{const b=ge(c.index,"gold",l.data);return b?`
          <div class="pass-offer-tier-row">
            <span class="pass-offer-ico">${$(xe(b),"md")}</span>
            <span class="pass-offer-tier-text">${Pe(b)}</span>
            <span class="pass-offer-pts">${$("trophy",14)}<span>${de(c.points)}</span></span>
          </div>
        `:""}).join("");return`
      <div class="modal-card modal-wide offer-visual-modal" role="dialog" aria-modal="true">
        <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
        <div class="offer-hero-badge is-gold">
          ${$("trophy","hero")}
        </div>
        <div class="modal-head-group">
          <div class="modal-title">${e("iapWeeklyPassOfferTitle")}</div>
          <div class="starter-offer-sub">${e("iapWeeklyPassOfferSub").replace("{n}",qe(i))}</div>
        </div>
        <div class="pass-offer-list">${v}</div>
        <div class="modal-actions">
          <button class="btn btn-primary btn-wide iap-price-btn" type="button" data-act="buy-weekly-pass">
            <span>${e("iapWeeklyPassTitle")}</span><span class="iap-btn-cta-price">${N("weekly_pass")}</span>
          </button>
          <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
        </div>
      </div>
    `},g=()=>{const p=Re(l.data),i=Ke(l.data),y=m=>{const _=$(xe(m),22);if(m.coins>0)return`<span class="cup-tile-ico">${_}</span><span class="cup-tile-val is-coins">${R(m.coins)}</span>`;if(m.collectorCrates>0)return`<span class="cup-tile-ico">${_}</span><span class="cup-tile-val">${ye(m.collectorCrates)}</span>`;const n=m.happyHourMin>0?`<span class="cup-tile-sub">${e("happyHourShort")}</span>`:"";return`<span class="cup-tile-ico">${_}</span><span class="cup-tile-val">${Q(m.xray)}</span>${n}`},v=(m,_)=>{const n=ge(m,_,l.data);if(!n)return"";const h=Le(l.data,m,_),u=ne(l.data,m,_),C=["cup-ladder-tile",_==="gold"?"is-gold":"is-free",h?"is-claimed":"",u?"is-ready":""].filter(Boolean).join(" "),B=`
        <div class="cup-tile-body">
          ${y(n)}
        </div>
        ${u?`<span class="cup-tile-cta">${e("claimBtn")}</span>`:""}
      `;return u?`<button class="${C}" type="button" data-claim-cup="${m}:${_}">${B}</button>`:`<div class="${C}">${B}</div>`},c=oe.find(m=>p<m.points)?.index??-1,b=oe.map(m=>{const _=p>=m.points,n=Le(l.data,m.index,"free"),h=Le(l.data,m.index,"gold"),u=ne(l.data,m.index,"free"),C=ne(l.data,m.index,"gold"),B=u||C,U=_&&!B&&n&&(!i||h),F=m.index===c,V=["cup-ladder-pts",B?"is-ready":U?"is-done":F?"is-next":""].filter(Boolean).join(" ");return`
        <div class="cup-ladder-row ${_?"is-reached":""}">
          <div class="${V}">${de(m.points)}</div>
          ${v(m.index,"free")}
          ${v(m.index,"gold")}
        </div>
      `}).join(""),S=!i&&r.isProductVisibleInShop("weekly_pass")?`
        <button class="btn btn-primary btn-wide iap-price-btn" type="button" data-act="buy-weekly-pass">
          <span>${e("iapWeeklyPassTitle")}</span><span class="iap-btn-cta-price">${N("weekly_pass")}</span>
        </button>
      `:i?`<div class="cup-pass-active">${$("check",15)}<span>${e("cupPassActiveLine")}</span></div>`:"";return`
      <div class="cup-ladder">
        <div class="cup-ladder-head">
          <span class="cup-ladder-col-lbl">${e("cupColLabel")}</span>
          <span class="cup-ladder-col-lbl">${e("cupFreeRow")}</span>
          <span class="cup-ladder-col-lbl is-gold">${e("cupGoldRow")}</span>
        </div>
        ${b}
      </div>
      ${S?`<div class="cup-all-footer">${S}</div>`:""}
    `};if(s==="offer"){const p=Math.max(1,me(l.data));r.trackEvent("milestone_reached",{milestone_id:"weekly_pass_offer_shown",target_id:`ready_${p}`,location_id:l.data.currentLocation})}const w=s==="offer"?f():`
        <div class="modal-card modal-wide offer-visual-modal cup-all-modal has-scroll-body" role="dialog" aria-modal="true">
          <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
          <div class="lb-modal-head">
            <div class="modal-title">${$("trophy","lg")} ${e("cupAllRewardsTitle")}</div>
          </div>
          <div class="modal-scroll-body" data-role="cup-all-body">
            ${g()}
          </div>
        </div>
      `;return t.open(w,p=>{let i=!1;const y=()=>{i||(k.playClick(),o?.onBackToLeaderboard?o.onBackToLeaderboard():t.close())},v=()=>{const c=p.querySelector('[data-act="buy-weekly-pass"]');c?.addEventListener("click",async()=>{if(i||l.hasWeeklyPass())return;i=!0,t.setDismissible(!1),c.disabled=!0;const b=await r.buyProduct("weekly_pass",s==="offer"?"weekly_pass_offer":"leaderboard");if(b.ok){const S=J("weekly_pass",b.orderId);if(s==="offer"){const m=Math.max(1,me(l.data));r.trackEvent("milestone_reached",{milestone_id:"weekly_pass_offer_bought",target_id:`ready_${m}`,location_id:l.data.currentLocation})}if(a.onToast(S.toastText),a.onUpdated(),i=!1,t.setDismissible(!0),s==="all_rewards"){const m=p.querySelector('[data-role="cup-all-body"]');m&&m.isConnected&&(m.innerHTML=g(),v())}else p.isConnected&&t.close()}else b.sessionExpired?a.onToast(e("sessionExpiredToast")):b.invoiceFailed&&a.onToast(e("invoiceRetryToast")),p.isConnected&&(i=!1,t.setDismissible(!0),c.disabled=!1)}),p.querySelectorAll("[data-claim-cup]").forEach(b=>{b.addEventListener("click",()=>{if(i)return;const[S,m]=(b.dataset.claimCup||"").split(":"),_=Number(S);if(!Number.isInteger(_)||m!=="free"&&m!=="gold")return;const n=l.claimWeeklyCupTier(_,m);if(!n)return;r.haptic("success"),a.onToast(De(n)),a.onUpdated(),n.collectorCrates>0&&a.onGoldenGranted?.();const h=p.querySelector('[data-role="cup-all-body"]');h&&h.isConnected&&(h.innerHTML=g(),v())})})};v(),p.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",y)})},{dismissible:s==="all_rewards"}),!0}function ot(t,a,o,s,d){const f=ce[a.rarity],g=!s&&o.cityId==="tokyo"&&!l.data.unlockedLocations.includes("akihabara"),w=!s&&!o.cityId&&a.rarity==="common"&&ka(l.data.currentLocation).order>=3,p=g?"museumHintTokyo":w?"museumHintCommonLondon":a.rarity==="common"?"museumHintCommon":a.rarity==="rare"||a.rarity==="epic"?"museumHintMid":"museumHintHigh",i=e("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${f.color}; --rar-glow:${f.glow}; --hall-color:${o.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${$(o.icon,"sm")}
        <span>${j(o.name)}</span>
      </div>

      <div class="exhibit-stage ${s?"is-owned":"is-locked"} ${a.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${ga(a,{size:118})}</div>
      </div>

      <div class="exhibit-title">${s?j(a.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${f.darkText?"rar-dark":""}" style="background:${f.color}">${j(f.name)}</span>
      </div>

      ${s?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${e("estValue")}: <b>${R(a.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${i}</div>
            </div>
            ${Fe()?`<div class="exhibit-share-row">
                    <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                      ${T("share","sm")} ${e("tgShareBtn")}${ue()?` +${H}`:""}
                    </button>
                    <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                      ${T("sparkle","sm")} ${e("tgStoryBtn")}
                    </button>
                  </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                    ${T("share","sm")} ${e("tgShareBtn")}${ue()?` (+${H} ${e("xrayScan")})`:""}
                  </button>`}
          `:`<div class="exhibit-hint-box">${e(p)}</div>`}
    </div>
  `,y=>{if(s){const v=y.querySelector('[data-act="tg-share-exhibit"]'),c=y.querySelector('[data-act="tg-story-exhibit"]'),b=()=>{v&&(v.innerHTML=`${T("share","sm")} ${e("tgShareBtn")}`)};v?.addEventListener("click",()=>{k.playClick(),Se(Aa(G(),j(a.name),j(f.name),R(a.baseValue)))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${a.rarity}`,location_id:l.data.currentLocation}),ee()&&(l.refillXray(H),k.playUpgrade(),d?.(`+${H} ${e("xrayScan")}!`,"xray"),b()))}),c?.addEventListener("click",()=>{k.playClick(),Ue(sa(G(),j(a.name),j(f.name),R(a.baseValue)),e("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${a.rarity}`,location_id:l.data.currentLocation}),ee()&&(l.refillXray(H),k.playUpgrade(),d?.(`+${H} ${e("xrayScan")}!`,"xray"),b()))})}y.querySelectorAll('[data-act="close"]').forEach(v=>{v.addEventListener("click",()=>{k.playClick(),t.close()})})})}function lt(t){k.playRarityFanfare("mythic"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tokyo_city_unlocked",target_id:"akihabara",location_id:"akihabara"}),t.open(`
    <div class="modal-card modal-wide tokyo-welcome-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="tokyo-welcome-hero">
        <div class="tokyo-welcome-crest">${$("torii",38)}</div>
        <div class="modal-title">${e("tokyoWelcomeTitle")}</div>
        <div class="tokyo-welcome-sub">${e("tokyoWelcomeSub")}</div>
      </div>
      <div class="tokyo-welcome-list">
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${$("map","md")}</span>
          <span>${e("tokyoWelcomeRow1")}</span>
        </div>
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${$("museum","md")}</span>
          <span>${e("tokyoWelcomeRow2")}</span>
        </div>
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${$("sparkle","md")}</span>
          <span>${e("tokyoWelcomeRow3")}</span>
        </div>
      </div>
      <button class="btn btn-primary btn-wide tokyo-welcome-cta" type="button" data-act="close">
        ${T("parcel","sm")} ${e("tokyoWelcomeBtn")}
      </button>
    </div>
  `,a=>{a.querySelectorAll('[data-act="close"]').forEach(o=>{o.addEventListener("click",()=>{k.playClick(),t.close()})})})}function it(t,a){r.trackEvent("milestone_reached",{milestone_id:"home_nudge_shown",target_id:"legendary_find",location_id:l.data.currentLocation}),t.open(`
    <div class="modal-card starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${$("parcel","lg")} ${e("tgHomeTitle")}</div>
        <div class="starter-offer-sub">${e("tgHomeDescBonus")}</div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-tg-home btn-wide" type="button" data-act="add-home">
          ${e("tgHomeBtn")} (+${re} ${T("xray","sm")})
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("starterOfferLater")}</button>
      </div>
    </div>
  `,o=>{let s=!1;o.querySelector('[data-act="add-home"]')?.addEventListener("click",()=>{if(s)return;s=!0,k.playClick(),ta(()=>{Me()&&(l.refillXray(re),k.playUpgrade(),r.haptic("success"),a.onToast(e("tgHomeAddedToast")),a.onUpdated()),r.trackEvent("milestone_reached",{milestone_id:"home_nudge_added",target_id:"legendary_find",location_id:l.data.currentLocation}),o.isConnected&&t.close()})?window.setTimeout(()=>{s=!1},1500):(s=!1,o.isConnected&&t.close())}),o.querySelectorAll('[data-act="close"]').forEach(d=>{d.addEventListener("click",()=>{k.playClick(),t.close()})})},{onClose:()=>ea()})}export{Oa as isDevToolsEnabled,st as showCustomsSafeModal,Ia as showDailyModal,Ka as showDailyParcelResultModal,Za as showDuelInviteModal,za as showDuelResultModal,at as showGoldenEventModal,it as showHomeScreenNudgeModal,Wa as showLeaderboardModal,ot as showMuseumExhibitModal,Qa as showOfflineModal,Ja as showShopModal,et as showStarterOfferModal,lt as showTokyoWelcomeModal,Na as showWeeklyPassModal,tt as showXrayRefillModal};
