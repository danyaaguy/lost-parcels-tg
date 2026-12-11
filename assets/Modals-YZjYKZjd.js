const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./devShopPanel-gI_tAIO9.js","./bootstrapGame-VALWCRzR.js","./index-DpBpWvy-.js","./telegramShare-Crlop_8G.js","./bootstrapGame-H_YsYr7s.css"])))=>i.map(i=>d[i]);
import{b as da,p as n,l as ca,_ as ua}from"./index-DpBpWvy-.js";import{g as $e,s as l,C as he,t as e,u as m,a as oe,b as h,D as Ve,c as pa,d as ya,e as fa,f as ba,p as je,h as R,i as T,j as Te,k as va,l as Ye,m as De,n as ma,o as $a,q as ue,R as de,r as ha,v as X,w as ka,x as W,y as ve,z as Le,A as Ae,B as ga,E as wa,F as xa,T as me,G as Sa,H as We,I as Ge,J as Be,W as te,K as ke,L as Qe,M as Ee,N as ie,O as Ca,P as _a,Q as Ta,S as Ea,U as La,V as Ke,X as Ba,Y as Ra,Z as Ze,_ as Pa,$ as Ma,a0 as qa}from"./bootstrapGame-VALWCRzR.js";import{d as ze,e as He,f as H,g as ce,h as Je,o as Fe,j as Z,k as ne,l as ea,m as xe,n as Da,p as aa,a as Oe,b as Aa,q as Re,i as Ha,s as Fa}from"./telegramShare-Crlop_8G.js";function D(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ge(t,a=!1){return t.map(o=>{const s=de[o];return`<span class="rar-tag ${a?"is-compact":""} ${s.darkText?"rar-dark":""}" style="background:${s.color}">${X(s.name)}</span>`}).join("")}function ta(t){const a=de[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${a.color}" aria-hidden="true"></i><b>${X(a.name)}</b></span>`}function j(t){const a=n.getProductPriceInfo(t);return a?.currencyCode==="XTR"&&a.value?`<span>${D(a.value)}</span>${m("tgStar",19,"iap-star-ico")}`:D(a?.label||n.getProductPrice(t))}function sa(t,a,o,s){const d=t.querySelector('[data-act="tg-remind"]');d?.addEventListener("click",async()=>{if(s?.())return;d.disabled=!0,h.playClick();const y=await n.requestBotReminders();t.isConnected&&(y?(l.refillXray(1),h.playUpgrade(),n.haptic("success"),n.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:a,location_id:l.data.currentLocation}),o(e("tgRemindEnabledToast")),d.remove()):d.disabled=!1)})}function Ya(t,a,o,s){const d=n.isRewardedAvailable();t.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${m("ruble","hero")}</div>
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
  `,y=>{let g=!1;const w=Array.from(y.querySelectorAll("button")),f=i=>{w.forEach(u=>{u.disabled=i})};y.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{g||l.pendingOfflineCoins<=0||(g=!0,f(!0),l.claimOfflineCoins(1),h.playCoins(),t.close(),o())}),y.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(g||l.pendingOfflineCoins<=0)return;g=!0,f(!0);const i=await n.showRewardedVideo("offline_double");if(y.isConnected){if(l.pendingOfflineCoins<=0){t.close();return}i?(l.claimOfflineCoins(2),h.playRarityFanfare("epic"),t.close(),o()):(g=!1,f(!1),s?.(e("adUnavailable")))}})},{dismissible:!1})}function Ne(t){const a="#2B1B12",o="#FFF394",s="#FFE44D",d="#FFAD14",y="#DF8708",g="#FFFDF6",w=(u,v,c,b,S=!1)=>{const $=c*.72,C=b?Math.max(2,c*.14):Math.max(1.8,c*.12),r=S?d:s,k=S?"#EA930C":d,p=c/16,_=b?`<path d="M${(u+3.4*p).toFixed(1)} ${(v-3*p).toFixed(1)} A${(4.4*p).toFixed(1)} ${(4.4*p).toFixed(1)} 0 1 0 ${(u+3.4*p).toFixed(1)} ${(v+3*p).toFixed(1)} M${u.toFixed(1)} ${(v-5.8*p).toFixed(1)} V${(v+5.8*p).toFixed(1)}" fill="none" stroke="${a}" stroke-width="${(2.3*p).toFixed(1)}"/>`:"";return`
      <circle cx="${u}" cy="${(v+C).toFixed(1)}" r="${c}" fill="${y}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${u}" cy="${v}" r="${c}" fill="${r}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${u}" cy="${v}" r="${$.toFixed(1)}" fill="${k}"/>
      <path d="M${(u-c*.62).toFixed(1)} ${(v-c*.34).toFixed(1)} A${(c*.72).toFixed(1)} ${(c*.72).toFixed(1)} 0 0 1 ${(u+c*.25).toFixed(1)} ${(v-c*.68).toFixed(1)}" fill="none" stroke="${g}" stroke-width="2.2" opacity="0.88"/>
      ${_}
    `},f=(u,v,c,b,S,$=!1)=>{const C=(u-c).toFixed(1),r=(u+c).toFixed(1),k=(v+S).toFixed(1),p=v.toFixed(1),_=`M${C} ${p} V${k} A${c} ${b} 0 0 0 ${r} ${k} V${p} Z`,B=`M${(u+c*.25).toFixed(1)} ${p} V${(v+S+b*.968).toFixed(1)} A${c} ${b} 0 0 0 ${r} ${k} V${p} Z`,U=`M${(u-c*.68).toFixed(1)} ${(v+b*.62).toFixed(1)} V${(v+S+b*.62).toFixed(1)}`,F=$?`
        <ellipse cx="${u}" cy="${p}" rx="${(c*.64).toFixed(1)}" ry="${(b*.56).toFixed(1)}" fill="${d}"/>
        <path d="M${(u-c*.56).toFixed(1)} ${(v-b*.2).toFixed(1)} Q${u} ${(v-b*.78).toFixed(1)} ${(u+c*.44).toFixed(1)} ${(v-b*.26).toFixed(1)}" fill="none" stroke="${g}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${_}" fill="${d}"/>
      <path d="${B}" fill="${y}" opacity="0.72"/>
      <path d="${U}" stroke="${o}" stroke-width="3" opacity="0.7"/>
      <path d="${_}" fill="none" stroke="${a}" stroke-width="2.4"/>
      <ellipse cx="${u}" cy="${p}" rx="${c}" ry="${b}" fill="${s}" stroke="${a}" stroke-width="2.4"/>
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
        ${f(32,37.5,16,6.2,5.5,!1)}
        ${f(33.2,29.5,16,6.2,5.5,!1)}
        ${f(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:i=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${f(41,38.5,13,5.1,4.8,!1)}
        ${f(41.8,31.5,13,5.1,4.8,!1)}
        ${f(40.5,24.5,13,5.1,4.8,!1)}
        ${f(41.2,17.5,13,5.1,4.8,!0)}
        ${f(22.5,40,12.8,5,4.8,!1)}
        ${f(21.5,33,12.8,5,4.8,!0)}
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
        ${f(46.5,43.5,8.2,3.6,3.2,!1)}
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
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${i}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${i}</g></svg>`}function Xe(){const t=new Date,a=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+1,0,0,0),o=Math.max(0,Math.floor((a-t.getTime())/1e3)),s=String(Math.floor(o/3600)).padStart(2,"0"),d=String(Math.floor(o%3600/60)).padStart(2,"0"),y=String(o%60).padStart(2,"0");return`${s}:${d}:${y}`}function Ua(t,a,o,s,d,y){const g=l.canClaimDaily(),w=l.data.dailyStreak%Ve.length,f=g?w:-1,i=Ve.map((x,M)=>pa(M,l.data)),u=i[w],v=ya(),c=fa(),b=ba(),S=je(),$=x=>g?x<w:w===0?!0:x<w,C=(x,M)=>{const q=$(M),N=M===f;return`
      <div
        class="daily-cell ${q?"claimed":""} ${N?"today":""}"
        ${N?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          <span>${N?e("dailyTodayTag"):`${e("dayLabel")} ${x.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${Ne(x.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${R(x.coins)}</div>
          <div class="daily-xray-chip">${T("xray","xs")} <span>+${x.xrayCharges}</span></div>
        </div>
      </div>
    `},r=i.slice(0,6).map(C).join(""),k=i[6],p=$(6),_=f===6,B=`
    <div
      class="daily-cell day7 ${p?"claimed":""} ${_?"today":""}"
      ${_?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${Ne(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${e("dayLabel")} 7</span>
          ${_?`<span class="daily-grand-pill">${e("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${R(k.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item">${T("xray","xs")} +${k.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${T("parcel","xs")} ${e("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `,U={open_parcels:"dqOpenParcels",clean_items:"dqCleanItems",sell_items:"dqSellItems"};let F=!1,V=!1,z=!1;const J=()=>l.data.parcelsOpened>=2&&ga(V);let Y=y?.initialTab??(!g&&(Te()||J())?"tasks":"rewards");const E=()=>{const x=Ca(l.data),M=x.quests.map(A=>{const be=Math.max(0,Math.min(100,Math.round(A.progress/A.target*100))),ee=A.done&&!A.claimed;return`
          <div class="dq-card${ee?" is-ready":""}${A.claimed?" is-claimed":""}">
            <div class="dq-main">
              <div class="dq-head">
                <span class="dq-title">${e(U[A.id])}</span>
                <span class="dq-count">${A.progress}/${A.target}</span>
              </div>
              <div class="dq-bar-track"><div class="dq-bar-fill" style="width:${be}%"></div></div>
              <div class="dq-rewards">
                ${A.rewardXray>0?`<span class="dq-reward-chip">${T("xray","xs")} +${A.rewardXray}</span>`:""}
                <span class="dq-reward-chip is-coin">+${R(A.rewardCoins)}</span>
              </div>
            </div>
            <div class="dq-cta">
              ${A.claimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${T("check","xs")} ${e("dqDoneLabel")}</button>`:`<button class="btn ${ee?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest="${A.id}" ${ee?"":"disabled"}>${e("dqClaimShort")}</button>`}
            </div>
          </div>
        `}).join(""),q=Math.round(x.claimedCount/x.totalCount*100),N=`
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
      <div class="dq-list">${M}${N}</div>
    `},G=()=>{const x=ce(),M=!Ha(),q=!F&&Oe()?`
        <div class="shop-row" data-role="tg-home-row">
          <div class="shop-icon">${m("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgHomeTitle")}</b>
              ${M?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${ne} ${T("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${M?e("tgHomeDescBonus"):e("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${T("star","sm")} ${e("tgHomeBtn")}</button>
        </div>
        `:"",N=`
      <div class="shop-row">
        <div class="shop-icon">${m("share","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("tgShareInviteTitle")}</b>
            ${x?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${H} ${T("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-invite-desc">${x?e("tgShareInviteDescBonus"):e("tgShareInviteDesc")}</div>
        </div>
        <button class="btn btn-tg-share" type="button" data-act="tg-invite">${T("share","sm")} ${e("tgShareBtn")}</button>
      </div>
    `,A=He()?`
      <div class="shop-row">
        <div class="shop-icon">${m("sparkle","xl")}</div>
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
      <div class="shop-list">${q}${N}${A}</div>
    `},Se=g||!c,ia=Te()||J();t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${m("gift","lg")} ${e("dailyTitle")}</div>
        <div class="modal-seg-tabs" role="tablist">
          <button class="modal-seg-tab${Y==="rewards"?" is-active":""}" type="button" role="tab" data-daily-tab="rewards">
            <span>${e("dailyTabRewards")}</span>
            <span class="tab-dot" data-tab-dot="rewards" style="display:${Se?"block":"none"}"></span>
          </button>
          <button class="modal-seg-tab${Y==="tasks"?" is-active":""}" type="button" role="tab" data-daily-tab="tasks">
            <span>${e("dailyTabTasks")}</span>
            <span class="tab-dot" data-tab-dot="tasks" style="display:${ia?"block":"none"}"></span>
          </button>
        </div>
      </div>
      <div class="modal-scroll-body">
      <div class="daily-tab-panel" data-daily-panel="rewards" style="display:${Y==="rewards"?"flex":"none"}">
      <div class="daily-grid">
        ${r}
        ${B}
      </div>
      ${s||c?c?`
            <div class="daily-challenge-card is-done">
              <div class="daily-challenge-main">
                <div class="shop-icon">${m("parcel","lg")}</div>
                <div class="daily-challenge-info">
                  <div class="daily-challenge-title">
                    <span>${e("dailyBoxTitle")} #${c.num}</span>
                  </div>
                  <div class="daily-challenge-rarities" aria-label="${D(c.rarities.join(", "))}">
                    ${ge(c.rarities,!0)}
                  </div>
                  <div class="daily-challenge-meta">
                    <span>${e("dailyBoxTomorrowHint")} #${S.num}</span> ${ta(S.topRarity)}
                  </div>
                </div>
              </div>
              <button class="btn btn-tg-share btn-wide daily-challenge-cta" type="button" data-act="daily-box-share">
                ${T("share","sm")} ${e("duelShareBtn")}
              </button>
            </div>
          `:`
            <div class="daily-challenge-card">
              <div class="shop-icon">${m("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${e("dailyBoxTitle")} #${v}</span>
                  ${b.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${e("dailyBoxStreakBadge")} ${b.current}${e("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">
                  ${e("dailyBoxStreakHint").replace("{cup}",se(Ke)).replace("{d}",String(va)).replace("{xray}",Q(qa))}
                </div>
              </div>
              <button class="btn btn-tg-home" type="button" data-act="daily-box-open">${e("dailyBoxOpenBtn")}</button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${g?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${T("check","md")} ${e("claimBtn")} ${R(u.coins)}
              </button>
              ${n.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${T("video","sm")} ${e("collectDoubleAd")} (${R(u.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${e("claimedToday")}</div>
                <div class="daily-countdown-row">
                  <span>${e("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${Xe()}</b>
                </div>
              </div>
            `}
        ${n.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${T("clock","sm")} ${e("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
      <div class="daily-tab-panel" data-daily-panel="tasks" style="display:${Y==="tasks"?"flex":"none"}"></div>
      </div>
    </div>
  `,x=>{let M=!1;const q=x.querySelector('[data-daily-panel="tasks"]'),N=x.querySelector('[data-daily-panel="rewards"]'),A=()=>{const L=x.querySelector('[data-tab-dot="tasks"]');L&&(L.style.display=Te()||J()?"block":"none")},be=()=>{if(!q||z)return;z=!0,y?.onTasksViewed?.();const L=ue(V)?`
            <div class="shop-task-section" data-role="adsgram-task-section">
              <div class="shop-section-label">${e("shopSecFreeTask")}</div>
              <div class="shop-list">${ye()}</div>
            </div>
          `:"";q.innerHTML=`
          ${L}
          <div class="dq-section" data-role="dq-section">${E()}</div>
          <div class="dq-social-section">${G()}</div>
        `;const P=()=>{const I=q.querySelector('[data-role="dq-section"]');I&&(I.querySelectorAll("[data-claim-quest]").forEach(O=>{O.addEventListener("click",()=>{if(M)return;const le=O.dataset.claimQuest;if(!le)return;const K=_a(le,l.data);K&&(l.addMoney(K.coins),K.xray>0&&l.refillXray(K.xray),l.saveNow(!0),h.playRarityFanfare("rare"),n.haptic("success"),n.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:le,location_id:l.data.currentLocation}),o(K.xray>0?`+${R(K.coins)} • +${K.xray} ${e("xrayScan")}`:`+${R(K.coins)}`),y?.onUpdated?.(),I.innerHTML=E(),P(),A())})}),I.querySelector("[data-claim-quest-bonus]")?.addEventListener("click",()=>{if(M)return;const O=Ta(l.data);O&&(l.addMoney(O.coins),l.refillXray(O.xray),l.saveNow(!0),h.playRarityFanfare("legendary"),n.haptic("success"),n.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:"all_bonus",location_id:l.data.currentLocation}),o(`+${R(O.coins)} • +${O.xray} ${e("xrayScan")}`),y?.onUpdated?.(),I.innerHTML=E(),P(),A())}))};P(),fe(q,{source:"daily_tasks",onUnavailable:()=>{V=!0,A()},onRewarded:()=>{A(),y?.onUpdated?.(),x.isConnected&&t.close()},onGoldenGranted:a,onToast:o,onUpdated:()=>{y?.onUpdated?.(),A()}});const ae=()=>{q.querySelectorAll('[data-role="tg-share-pill"]').forEach(le=>le.remove());const I=q.querySelector('[data-role="tg-invite-desc"]');I&&(I.textContent=e("tgShareInviteDesc"));const O=q.querySelector('[data-role="tg-story-desc"]');O&&(O.textContent=e("tgStoryDesc"))};q.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{M||(h.playClick(),xe(Fa(W()))&&(n.haptic("success"),n.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"tasks_invite",location_id:l.data.currentLocation}),Z()&&(l.refillXray(H),h.playUpgrade(),o(`+${H} ${e("xrayScan")}!`),y?.onUpdated?.(),ae())))}),q.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{M||(h.playClick(),Fe(aa(W()),e("tgStoryWidgetName"))&&(n.haptic("success"),n.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"tasks_story",location_id:l.data.currentLocation}),Z()&&(l.refillXray(H),h.playUpgrade(),o(`+${H} ${e("xrayScan")}!`),y?.onUpdated?.(),ae())))}),q.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(M)return;h.playClick(),ea(()=>{F=!0,n.haptic("success"),n.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:l.data.currentLocation}),Re()&&(l.refillXray(ne),h.playUpgrade(),o(e("tgHomeAddedToast")),y?.onUpdated?.()),q.isConnected&&q.querySelector('[data-role="tg-home-row"]')?.remove()})&&n.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:l.data.currentLocation})}),Oe()&&Aa(I=>{(I==="unsupported"||I==="added")&&(F=!0,I==="added"&&Re()&&(l.refillXray(ne),h.playUpgrade(),o(e("tgHomeAddedToast")),y?.onUpdated?.()),q.isConnected&&q.querySelector('[data-role="tg-home-row"]')?.remove())})};let ee=!1;const Ue=()=>{ee||(ee=!0,wa.trackTabOpened("tasks",l.data.parcelsOpened))},na=L=>{M||(Y=L,x.querySelectorAll("[data-daily-tab]").forEach(P=>{P.classList.toggle("is-active",P.dataset.dailyTab===L)}),N&&(N.style.display=L==="rewards"?"flex":"none"),q&&(q.style.display=L==="tasks"?"flex":"none"),L==="tasks"&&(Ue(),be()))};x.querySelectorAll("[data-daily-tab]").forEach(L=>{L.addEventListener("click",()=>{const P=L.dataset.dailyTab;!P||P===Y||(h.playClick(),na(P))})}),Y==="tasks"&&(Ue(),be());const ra=Array.from(x.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),Ce=L=>{t.setDismissible(!L),ra.forEach(P=>{P instanceof HTMLButtonElement?P.disabled=L:P.setAttribute("aria-disabled",L?"true":"false")})},Ie=L=>{const P=l.claimDaily(L);P&&(o(`+${R(P.coins)} • +${P.xrayCharges} ${e("xrayScan")}`),t.close(),P.freeGolden&&a())};x.querySelectorAll('[data-act="claim"]').forEach(L=>{const P=()=>{M||(M=!0,Ce(!0),Ie(1))};L.addEventListener("click",P),L.tagName!=="BUTTON"&&L.addEventListener("keydown",ae=>{(ae.key==="Enter"||ae.key===" ")&&(ae.preventDefault(),P())})}),x.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(M)return;M=!0,Ce(!0);const L=await n.showRewardedVideo("daily_double");if(!x.isConnected){if(L){const P=l.claimDaily(2);P&&(o(`+${R(P.coins)} • +${P.xrayCharges} ${e("xrayScan")}`),P.freeGolden&&a())}return}L?Ie(2):(M=!1,Ce(!1),o(e("adUnavailable")))}),x.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{M||(h.playClick(),t.close(),s?.())}),x.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{c&&(h.playClick(),oa(c,o))}),sa(x,"daily_modal",o,()=>M),x.querySelectorAll('[data-act="close"]').forEach(L=>{L.addEventListener("click",()=>{M||(h.playClick(),t.close())})});const _e=x.querySelector('[data-role="daily-timer"]');if(_e){const L=window.setInterval(()=>{if(!_e.isConnected){window.clearInterval(L);return}if(l.canClaimDaily()){window.clearInterval(L),Ua(t,a,o,s,d,y);return}_e.textContent=Xe()},1e3)}},{onClose:()=>ze()})}function oa(t,a){const o=R(t.totalValue),s=Ye(W(),t,o),d=t.totalValue>0?De(`d${t.num}`,t.totalValue):Je;return xe(s,d)?(n.haptic("success"),n.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:l.data.currentLocation}),Z()?(l.refillXray(H),h.playUpgrade(),a(`+${H} ${e("xrayScan")}!`),!0):!1):!1}function Ia(t,a){const o=R(t.totalValue),s=xa(W(),t,o),d=De(t.seed,Math.max(1,t.totalValue));return xe(s,d)?(n.haptic("success"),n.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:l.data.currentLocation}),Z()?(l.refillXray(H),h.playUpgrade(),a(`+${H} ${e("xrayScan")}!`),!0):!1):!1}function Qa(t,a,o){const s=R(a.totalValue),d=He(),y=je(a.date);t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="modal-title">${m("trophy","lg")} ${e("dailyBoxDoneTitle")} #${a.num}</div>
      <div class="daily-streak-row">
        <div class="daily-streak-pill">
          ${e("dailyBoxStreakBadge")}: <b>${a.streak}${e("dayShortSuffix")}</b>
        </div>
        ${a.streakRewardXray>0?`<div class="daily-streak-pill is-bonus">+${a.streakRewardXray} ${e("xrayScan")}</div>`:""}
      </div>
      <div class="daily-result-card">
        <div class="daily-result-total">${s}</div>
        <div class="daily-result-rarities" aria-label="${D(a.rarities.join(", "))}">
          ${ge(a.rarities)}
        </div>
        <div class="daily-result-tomorrow">
          <span>${e("dailyBoxTomorrowHint")} #${y.num}</span> ${ta(y.topRarity)}
        </div>
      </div>
      <div class="modal-desc daily-result-sub">${e("dailyBoxResultSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${T("share","sm")} ${e("duelShareBtn")}${ce()?` (+${H} ${e("xrayScan")})`:""}
        </button>
        ${d?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${T("sparkle","sm")} ${e("tgStoryTitle")}
              </button>`:""}
        ${n.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${T("clock","sm")} ${e("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,g=>{const w=g.querySelector('[data-act="share-daily"]'),f=()=>{w&&(w.innerHTML=`${T("share","sm")} ${e("duelShareBtn")}`)};w?.addEventListener("click",()=>{h.playClick(),oa(a,o)&&f()}),g.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{h.playClick();const i=Ye(W(),a,s).replace(/\n/g," | "),u=a.totalValue>0?De(`d${a.num}`,a.totalValue):Je;Fe(i,e("tgStoryWidgetName"),u)&&(n.haptic("success"),n.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${a.num}`,location_id:l.data.currentLocation}),Z()&&(l.refillXray(H),h.playUpgrade(),o(`+${H} ${e("xrayScan")}!`),f()))}),sa(g,"daily_result",o),g.querySelectorAll('[data-act="close"]').forEach(i=>{i.addEventListener("click",()=>{h.playClick(),t.close()})})})}function Ka(t,a,o){const s=a.dailyNum?`${e("dailyBoxTitle")} #${a.dailyNum}`:"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="modal-title">${m("trophy","lg")} ${e("duelInviteTitle")}</div>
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
    `,d=>{d.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{h.playClick(),t.close(),o()}),d.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{h.playClick(),t.close()})})})}function Za(t,a,o,s){const d=a.outcome==="win"?e("duelResultWinTitle"):a.outcome==="tie"?e("duelResultTieTitle"):a.outcome==="loss"?e("duelResultLossTitle"):e("duelResultNewTitle"),y=ma()>0,g=a.diff>0?"+":a.diff<0?"-":"",w=a.outcome==="win"?"is-win":a.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="modal-title">${m("trophy","lg")} ${d}</div>
      ${a.outcome==="win"?`<div class="daily-streak-pill">${e("duelResultWinBonus")} +${$a} ${e("xrayScan")}</div>`:""}
      ${a.targetScore>0?`
            <div class="daily-result-card">
              <div class="daily-result-rarities" aria-label="${D(a.rarities.join(", "))}">
                ${ge(a.rarities)}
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
                ${ge(a.rarities)}
              </div>
            </div>
            <div class="modal-desc daily-result-sub">${e("duelResultNewSub")}</div>
          `}
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${T("share","sm")} ${e("duelShareBtn")}${ce()?` (+${H} ${e("xrayScan")})`:""}
        </button>
        ${y?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${e("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,f=>{const i=f.querySelector('[data-act="share-duel"]');i?.addEventListener("click",()=>{h.playClick(),Ia(a,s)&&i&&(i.innerHTML=`${T("share","sm")} ${e("duelShareBtn")}`)}),f.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{h.playClick(),t.close(),o()}),f.querySelectorAll('[data-act="close"]').forEach(u=>{u.addEventListener("click",()=>{h.playClick(),t.close()})})})}function Va(){const t=Ba(),a=Math.max(1,Math.floor(t/36e5)),o=Math.floor(a/24),s=a%24;return o>0?`${o}${e("dayShortSuffix")} ${s}${e("hourShortSuffix")}`:`${s}${e("hourShortSuffix")}`}function pe(t){const a=Math.max(1,Math.floor(t)),o=W();if(o==="ru"){const s=a%100,d=a%10,y=s>=11&&s<=14?"коллекционных ящиков":d===1?"коллекционный ящик":d>=2&&d<=4?"коллекционных ящика":"коллекционных ящиков";return`${a} ${y}`}return o==="ko"?`${e("collectorCrateShort")} ${a}개`:`${a} ${e("collectorCrateShort")}`}function re(t){const a=Math.max(0,Math.round(t));return a<1e3?String(a):String(a).replace(/\B(?=(\d{3})+(?!\d))/g," ")}function se(t){const a=Math.max(0,Math.floor(t));if(W()==="ru"){const o=a%100,s=a%10,d=o>=11&&o<=14?"кубков":s===1?"кубок":s>=2&&s<=4?"кубка":"кубков";return`${a} ${d}`}return W()==="ko"?`${e("cupToLabel")} ${a}`:`${a} ${e("cupToLabel")}`}function we(t){return t.collectorCrates>0?"collectorCrate":t.xray>0?"xray":"ruble"}function Pe(t){const a=[];return t.collectorCrates>0&&a.push(pe(t.collectorCrates)),t.coins>0&&a.push(R(t.coins)),t.xray>0&&a.push(Q(t.xray)),t.happyHourMin>0&&a.push(e("happyHourShort")),a.join(", ")}function la(t){return`${e("levelShort").replace(/\.+$/,"")}. ${t}`}function Me(t){const a=Math.max(0,Math.floor(t));if(W()==="ru"){const o=a%100,s=a%10,d=o>=11&&o<=14?"наград":s===1?"награду":s>=2&&s<=4?"награды":"наград";return`${a} ${d}`}return String(a)}function Q(t){const a=Math.max(0,Math.floor(t));if(W()==="ru"){const o=a%100,s=a%10,d=o>=11&&o<=14?"рентгенов":s===1?"рентген":s>=2&&s<=4?"рентгена":"рентгенов";return`${a} ${d}`}return e("xrayCountLabel").replace("{n}",String(a))}function qe(t){const a=[];return t.collectorCrates>0&&a.push(pe(t.collectorCrates)),t.coins>0&&a.push(`+${R(t.coins)}`),t.xray>0&&a.push(Q(t.xray)),t.happyHourMin>0&&a.push(e("happyHourShort")),a.length>0?`${e("cupTierClaimedToast")} ${a.join(", ")}`:e("cupTierClaimedToast")}async function Wa(t,a={}){let o=null,s=null,d=null,y=null,g="weekly",w=0,f=!1,i=!1,u=a.prevCupResult??null,v={bracketNo:1,bracketCount:0,bracketCap:20};const c=()=>{const r=Be(l.data),k=Qe(l.data),p=ve(l.data),_=Ea(l.data),B=te.filter(E=>r>=E.points).length;let U="";if(We(l.data,u)&&u){const E=La(u.rank,l.data),G=[];E&&(E.collectorCrates>0&&G.push(pe(E.collectorCrates)),E.xray>0&&G.push(Q(E.xray)),E.coins>0&&G.push(R(E.coins))),U=`
        <div class="cup-prev-banner">
          <div class="cup-prev-ico">${m(u.rank===1?"crown":"trophy","lg")}</div>
          <div class="cup-prev-info">
            <b>${e("cupPrevResultTitle").replace("{rank}",String(u.rank))}</b>
            <span>${G.length>0?G.join(", "):e("cupPrevResultSub")}</span>
          </div>
          <button class="btn btn-primary cup-prev-claim-btn" type="button" data-act="claim-prev-cup">${e("dqClaimShort")}</button>
        </div>
      `}const F=[];for(const E of te)ie(l.data,E.index,"free")&&F.push({tierIndex:E.index,track:"free"}),ie(l.data,E.index,"gold")&&F.push({tierIndex:E.index,track:"gold"});let V="";if(F.length>0){const E=F[0],G=ke(E.tierIndex,E.track,l.data);if(G){const Se=F.length>1?`<span>${e("cupReadyMoreLabel").replace("{n}",Me(F.length))}</span>`:"";V=`
          <div class="cup-reward-row is-ready">
            <div class="cup-reward-ico">${m(we(G),"md")}</div>
            <div class="cup-reward-info">
              <b>${Pe(G)}</b>
              ${Se}
            </div>
            <button class="btn btn-primary cup-claim-btn" type="button" data-claim-cup="${E.tierIndex}:${E.track}">
              ${e("claimBtn")}
            </button>
          </div>
        `}}else if(_.nextTier){const E=ke(_.nextTier.index,"free",l.data);V=`
        <div class="cup-reward-row">
          <div class="cup-reward-ico">${m(E?we(E):"collectorCrate","md")}</div>
          <div class="cup-reward-info">
            <span>${e("cupNextPrizeLabel")}</span>
            <b>${E?Pe(E):""}</b>
          </div>
          <button class="btn btn-secondary btn-disabled cup-claim-btn" type="button" disabled>${e("claimBtn")}</button>
        </div>
      `}else V=`
        <div class="cup-reward-row is-done">
          <div class="cup-reward-info"><b>${k?e("cupAllDone"):e("cupAllFreeDone")}</b></div>
        </div>
      `;const z=i?`
        <div class="cup-rules-box">
          <div class="cup-rules-title">${e("cupRulesTitle")}</div>
          <div class="cup-rules-grid">
            ${["common","rare","epic","legendary","mythic"].map(E=>`
                  <div class="cup-rule-item">
                    <span class="cup-rule-dot" style="background:${de[E].color}"></span>
                    <span class="cup-rule-name">${X(de[E].name)}</span>
                    <b>+${Ma[E]}</b>
                  </div>
                `).join("")}
            <div class="cup-rule-item">
              <span class="cup-rule-dot is-daily"></span>
              <span class="cup-rule-name">${e("dailyBoxTitle")}</span>
              <b>+${Ke}</b>
            </div>
          </div>
          <div class="cup-rules-note">${e("cupRulesPassNote")}</div>
        </div>
      `:"",Y=!k&&n.isProductVisibleInShop("weekly_pass")?`
            <div class="cup-pass-bar">
              <div class="cup-pass-info">
                <b>${e("iapWeeklyPassTitle")}</b>
                <span>${p>0?e("cupPassReadySub").replace("{n}",Me(p)):e("cupPassCtaSub")}</span>
              </div>
              <button class="btn btn-primary cup-pass-btn iap-price-btn" type="button" data-act="buy-cup-pass">
                ${j("weekly_pass")}
              </button>
            </div>
          `:"";return`
      ${U}
      <div class="cup-summary-card">
        <div class="cup-summary-head">
          <div class="cup-track-left">
            <span class="cup-stage-title">${e("cupStageLabel").replace("{cur}",String(B)).replace("{max}",String(te.length))}</span>
            ${k?`<span class="cup-pass-tag">${e("iapWeeklyPassBadge")}</span>`:""}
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
        ${z}
        <div class="cup-summary-prog-row">
          <div class="cup-bar-track"><div class="cup-bar-fill" style="width:${_.pct}%"></div></div>
          <span class="cup-prog-val">${re(r)} / ${re(_.target)}</span>
        </div>
        ${V}
        ${Y}
      </div>
    `},b=(r,k)=>r.map((p,_)=>{const B=p.isPlayer&&p.name==="YOU"?e("playerYou"):p.name||e("playerGuest"),U=D(B),F=_>0?r[_-1].rank:0,V=F>0&&p.rank>F+1?'<div class="lb-divider">• • •</div>':"",z=p.rank===1?" rank-1":p.rank===2?" rank-2":p.rank===3?" rank-3":"",J=k==="weekly"?`<span class="lb-score">${m("trophy",15)}<span>${re(p.score)}</span></span>`:`<span class="lb-score">${m("ruble",15)}<span>${Ra(p.score)}</span></span>`;return`${V}
            <div class="lb-row${z}${p.isPlayer?" me":""}">
              <span class="lb-rank">#${p.rank}</span>
              <span class="lb-name">${U}</span>
              ${J}
            </div>
          `}).join(""),S=r=>{if(!d)return;if(g!=="weekly"||!r||r.entries.length===0){d.style.display="none";return}const k=r.bracketNo||v.bracketNo||1,p=r.bracketCap||v.bracketCap||20,_=r.bracketCount??r.entries.length??v.bracketCount;v={bracketNo:k,bracketCount:_,bracketCap:p},d.style.display="block",d.textContent=e("cupLeagueMeta").replace("{n}",String(k)).replace("{cur}",String(Math.max(1,_))).replace("{cap}",String(p))},$=()=>{s&&(s.querySelectorAll("[data-claim-cup]").forEach(r=>{r.addEventListener("click",()=>{if(f)return;const[k,p]=(r.dataset.claimCup||"").split(":"),_=Number(k);if(!Number.isInteger(_)||p!=="free"&&p!=="gold")return;const B=l.claimWeeklyCupTier(_,p);B&&(n.haptic("success"),a.onToast?.(qe(B)),a.onUpdated?.(),s&&s.isConnected&&(s.innerHTML=c(),$()),B.collectorCrates>0&&a.onGoldenGranted?.())})}),s.querySelector('[data-act="claim-prev-cup"]')?.addEventListener("click",()=>{if(f||!u)return;const r=l.claimPrevWeeklyCupPayout(u);r&&(u=null,n.haptic("success"),a.onToast?.(qe(r)),a.onPrevCupClaimed?.(),a.onUpdated?.(),s&&s.isConnected&&(s.innerHTML=c(),$()),r.collectorCrates>0&&a.onGoldenGranted?.())}),s.querySelector('[data-act="toggle-cup-rules"]')?.addEventListener("click",()=>{f||(h.playClick(),i=!i,s&&s.isConnected&&(s.innerHTML=c(),$()))}),s.querySelector('[data-act="open-cup-rewards"]')?.addEventListener("click",()=>{f||(h.playClick(),Oa(t,{onToast:r=>a.onToast?.(r),onUpdated:()=>a.onUpdated?.(),onGoldenGranted:a.onGoldenGranted},{mode:"all_rewards",onBackToLeaderboard:()=>{Wa(t,a)}}))}),s.querySelectorAll('[data-act="buy-cup-pass"]').forEach(r=>{r.addEventListener("click",async()=>{if(f||l.hasWeeklyPass())return;f=!0,t.setDismissible(!1),r.disabled=!0;const k=await n.buyProduct("weekly_pass","leaderboard");if(f=!1,t.setDismissible(!0),k.ok){const p=oe("weekly_pass",k.orderId);p.toastText&&a.onToast?.(p.toastText),a.onUpdated?.(),s&&s.isConnected&&(s.innerHTML=c(),$()),C("weekly")}else k.sessionExpired?a.onToast?.(e("sessionExpiredToast")):k.invoiceFailed&&a.onToast?.(e("invoiceRetryToast")),r.isConnected&&(r.disabled=!1)})}))},C=async r=>{const k=++w;if(s&&(s.style.display=r==="weekly"?"flex":"none",r==="weekly"&&(s.innerHTML=c(),$())),y&&(y.style.display=r==="weekly"?"flex":"none",r==="weekly"&&(y.innerHTML=`${T("clock","xs")} <span>${e("lbWeeklyResetIn")} <b>${D(Va())}</b></span>`)),r==="weekly"){const B=n.getCachedWeeklyCupLeaderboardSync();S(B),o&&(B&&B.entries.length>0?o.innerHTML=b(B.entries,"weekly"):o.innerHTML='<div class="modal-hint">…</div>'),u||n.getPrevCupResult().then(U=>{!U||!s||!s.isConnected||g!=="weekly"||We(l.data,U)&&(u=U,s.innerHTML=c(),$())})}else{S(null);const B=n.getCachedWealthLeaderboardSync();o&&(B&&B.length>0?o.innerHTML=b(B,"all"):o.innerHTML='<div class="modal-hint">…</div>')}const p=r==="weekly"?await n.loadWeeklyCupLeaderboard(l.getWeeklyCupPoints(),{passActive:l.hasWeeklyPass(),crowns:l.data.cupCrowns||0}):await n.loadWealthLeaderboard(l.data.totalEarned);if(k!==w||!o||!o.isConnected)return;if(r==="weekly"&&S(p),p.entries.length>0){o.innerHTML=b(p.entries,r);return}if(!p.ok){const B=n.isSessionExpired()?e("sessionExpiredToast"):e("lbLoadError");o.innerHTML=`
        <div class="lb-error-box">
          <div class="modal-hint">${B}</div>
          <button class="btn btn-secondary lb-retry-btn" type="button" data-act="lb-retry">${e("retryBtn")}</button>
        </div>
      `,o.querySelector('[data-act="lb-retry"]')?.addEventListener("click",()=>{h.playClick(),C(r)});return}const _=n.isSessionExpired()?e("sessionExpiredToast"):r==="weekly"?e("lbWeeklyEmpty"):e("leaderboardEmpty");o.innerHTML=`
      <div class="lb-empty-card">
        <div class="lb-empty-ico">${m("trophy","md")}</div>
        <div class="lb-empty-text">${_}</div>
      </div>
    `};t.open(`
    <div class="modal-card modal-wide lb-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="lb-modal-head">
        <div class="modal-title">${m("trophy","lg")} ${e("leaderboardTitle")}</div>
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
  `,r=>{o=r.querySelector(".lb-list"),s=r.querySelector('[data-role="cup-panel"]'),d=r.querySelector('[data-role="cup-league-meta"]'),y=r.querySelector('[data-role="lb-reset-bar"]'),r.querySelectorAll("[data-lb-tab]").forEach(k=>{k.addEventListener("click",()=>{if(f)return;const p=k.dataset.lbTab;!p||p===g||(h.playClick(),g=p,r.querySelectorAll("[data-lb-tab]").forEach(_=>{_.classList.toggle("is-active",_.dataset.lbTab===p)}),C(p))})}),r.querySelectorAll('[data-act="close"]').forEach(k=>{k.addEventListener("click",()=>{f||(h.playClick(),t.close())})})}),await C(g)}function Ga(){return da()}function ye(t){return`
    <div class="shop-task-wrap" data-role="adsgram-task-wrap">
      <adsgram-task
        data-block-id="${D(me)}"
        
        class="adsgram-task-card"
      >
        <span slot="reward" class="adsgram-task-reward">${D(t||e("shopTaskRewardGolden"))}</span>
        <div slot="button" class="btn btn-ad adsgram-task-btn">${D(e("shopTaskGo"))}</div>
        <div slot="claim" class="btn btn-primary adsgram-task-btn">${D(e("shopTaskClaim"))}</div>
        <div slot="done" class="btn btn-secondary adsgram-task-btn">${D(e("shopTaskDone"))}</div>
      </adsgram-task>
    </div>
  `}function fe(t,a){const o=t.querySelector('[data-role="adsgram-task-wrap"]'),s=o?.querySelector("adsgram-task");if(!o||!s)return;let d=0;const y=f=>{f&&Pa();const i=o.closest('[data-role="adsgram-task-section"]');i?i.remove():o.remove(),a.onUnavailable?.(),a.onUpdated()};s.addEventListener("reward",()=>{const f=Date.now();if(f-d<1500)return;if(d=f,Sa(),(a.rewardKind??"golden_crate")==="xray_5"){l.refillXray(5),h.playUpgrade(),n.haptic("success"),n.trackEvent("ad_task_reward",{block_id:me,source:a.source,reward:"xray_5"}),n.reportAdConversion(2),a.onToast(`+${Q(5)}!`),a.onUpdated(),a.onRewarded?.();return}a.skipQueueGolden||l.queueGoldenCrate(1),h.playRarityFanfare("legendary"),n.haptic("success"),n.trackEvent("ad_task_reward",{block_id:me,source:a.source,reward:"golden_crate"}),n.reportAdConversion(2),a.onToast(`${e("shopTaskToast")} - ${e("goldenShort")}!`),a.onUpdated(),a.onRewarded?.(),a.onGoldenGranted?.()});let g=!1;const w=(f,i)=>{g||(g=!0,n.trackEvent("ad_task_error",{block_id:me,source:a.source,reason:f.slice(0,32)})),y(i)};s.addEventListener("onBannerNotFound",()=>w("banner_not_found",!0)),s.addEventListener("bannerNotFound",()=>w("banner_not_found",!0)),s.addEventListener("onError",()=>w("sdk_error",!1)),s.addEventListener("error",()=>w("sdk_error",!1)),s.addEventListener("onTooLongSession",()=>w("too_long_session",!1)),s.addEventListener("tooLongSession",()=>w("too_long_session",!1))}function za(t,a){const o=(i,u,v,c,b)=>{if(!n.isProductVisibleInShop(i))return"";const S=b?.ownedOverride??n.hasPurchase(i),$=j(i),C=!S&&b?.badge?`<span class="shop-bundle-pill ${b.badgeClass||""}">${D(b.badge)}</span>`:"";return`
      <div class="shop-row ${b?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${b?.featured?"is-bundle":""}">${m(u,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${v}</b>
            ${C}
          </div>
          <div class="shop-desc">${c}</div>
        </div>
        <button class="btn ${S?"btn-secondary btn-disabled":"btn-primary"} iap-price-btn" type="button" data-buy="${i}" ${S?"disabled":""}>
          ${S?`${T("check","sm")} ${b?.ownedLabel||e("purchased")}`:$}
        </button>
      </div>
    `},s=()=>{if(!n.isProductVisibleInShop("customs_safe"))return"";const i=$e(l.data),u=Ge(l.data),v=Le(l.data),c=Ae(i),b=Math.max(0,Math.min(100,Math.round(u/he*100))),S=e("iapSafeDesc").replace("{xray}",Q(c.xray)).replace("{cup}",se(c.cupPoints));return`
      <div class="shop-row ${v?"shop-row-bundle":""}">
        <div class="shop-icon ${v?"is-bundle":"is-safe"}">${m("safe","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapSafeTitle")}</b>
            <span class="shop-title-lv">${la(i)}</span>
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
          ${v?j("customs_safe"):`${u}/${he}`}
        </button>
      </div>
    `};let d=!1;const y=()=>{const i=n.hasPurchase("pack_starter")?"":o("pack_starter","gift",e("iapPackStarterTitle"),e("iapPackStarterDesc"),{featured:!0,badge:e("iapPackStarterBadge")}),u=l.hasWeeklyPass(),v=[i,s(),o("collector_vault","collectorCrate",e("iapCollectorVaultTitle"),e("iapCollectorVaultDesc").replace("{cup}",se(Ze))),o("weekly_pass","trophy",e("iapWeeklyPassTitle"),e("iapWeeklyPassDesc"),{featured:!1,ownedOverride:u,ownedLabel:e("cupPassActiveBadge")})].filter(Boolean).join(""),c=[o("no_ads","noAds",e("iapNoAdsTitle"),e("iapNoAdsDesc")),o("tycoon_bundle","crown",e("iapTycoonBundleTitle"),e("iapTycoonBundleDesc"),{featured:!0,badge:e("iapBundleBadge")})].filter(Boolean).join("");return`
      ${ue(d)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${e("shopSecFreeTask")}</div>
        <div class="shop-list">${ye()}</div>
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
    `};let g=null;const w=["pack_starter","customs_safe","collector_vault","weekly_pass","no_ads","tycoon_bundle"],f=()=>[...w.map(i=>`${i}:${n.isProductVisibleInShop(i)?1:0}:${n.hasPurchase(i)?1:0}:${n.getProductPrice(i)}`),`safe:${Ge(l.data)}:${$e(l.data)}`,`pass:${l.hasWeeklyPass()?1:0}`].join("|");t.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${m("shop","lg")} ${e("shopTitle")}</div>
      </div>
      <div class="modal-scroll-body">
      <div class="shop-body" data-role="shop-body">${y()}</div>
      <div class="shop-legal-links">
        <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
        <span aria-hidden="true">&bull;</span>
        <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
      </div>
      <div data-role="shop-dev-slot"></div>
      </div>
    </div>
  `,i=>{let u=!1,v=f();const c=i.querySelector('[data-role="shop-body"]'),b=()=>{c&&(v=f(),c.innerHTML=y(),C())};g=n.onStoreDataChange(()=>{if(u||!i.isConnected)return;f()!==v&&b()});const S=r=>r==="customs_safe"?!Le(l.data):r==="weekly_pass"?l.hasWeeklyPass():n.hasPurchase(r),$=r=>{u=r,t.setDismissible(!r),i.querySelectorAll(".shop-body button").forEach(k=>{k.dataset.buy?k.disabled=r||S(k.dataset.buy):k.disabled=r})},C=()=>{c&&(c.querySelectorAll("[data-buy]").forEach(r=>{r.addEventListener("click",async()=>{if(u)return;const k=r.dataset.buy;if(S(k))return;$(!0);const p=await n.buyProduct(k,"shop");if(p.ok){const _=oe(k,p.orderId);_.granted?(a.onToast(_.toastText),a.onUpdated(),_.grantedGolden?(i.isConnected&&t.close(),a.onGoldenGranted?.()):i.isConnected&&($(!1),b())):(l.onIapPurchased(),h.playRarityFanfare("legendary"),a.onToast(`${e("purchased")}!`),a.onUpdated(),i.isConnected&&t.close())}else p.sessionExpired?a.onToast(e("sessionExpiredToast")):p.invoiceFailed&&a.onToast(e("invoiceRetryToast")),i.isConnected&&($(!1),S(k)&&b())})}),fe(c,{source:"shop",onUnavailable:()=>{d=!0},onRewarded:()=>{i.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}))};if(C(),i.querySelectorAll('[data-act="close"]').forEach(r=>{r.addEventListener("click",()=>{u||(h.playClick(),t.close())})}),i.querySelectorAll("[data-legal]").forEach(r=>{r.addEventListener("click",k=>{const p=window.Telegram?.WebApp;typeof p?.openLink=="function"&&(k.preventDefault(),p.openLink(r.href))})}),Ga()&&a.devActions){const r=i.querySelector('[data-role="shop-dev-slot"]'),k=a.devActions;r&&ca(()=>ua(()=>import("./devShopPanel-gI_tAIO9.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url)).then(p=>{!p||!r.isConnected||p.mountShopDevPanel(r,t,k,{isBusy:()=>u,setBusy:$,rerenderBody:b})})}},{onClose:()=>{g?.(),g=null}})}function Ja(t,a){const o=!n.hasPurchase("pack_starter")&&n.isProductVisibleInShop("pack_starter"),s="pack_starter",d=o,y=ue(!1);if(!d&&!y)return!1;const g=j(s),w=e("iapPackStarterTitle"),f=e("iapPackStarterDesc"),i=e("iapPackStarterBadge"),v=d?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${m("gift","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${w}</b>
            <span class="shop-bundle-pill">${D(i)}</span>
          </div>
          <div class="shop-desc">${f}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${g}
        </button>
      </div>
    `:"",c=y?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${d?`<div class="starter-offer-or">${D(e("starterOfferOrFree"))}</div>`:""}
        ${ye()}
      </div>
    `:"";return n.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${d?s:"noiap"}_${y?"task":"notask"}`,location_id:l.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${m("sparkle","lg")} ${e("starterOfferTitle")}</div>
        <div class="starter-offer-sub">${e("starterOfferSub")}</div>
      </div>
      ${v}
      ${c}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
    </div>
  `,b=>{let S=!1;const $=b.querySelector('[data-act="buy-starter"]');$?.addEventListener("click",async()=>{if(S)return;S=!0,t.setDismissible(!1),$.disabled=!0;const C=await n.buyProduct(s,"starter_offer");if(C.ok){const r=oe(s,C.orderId);n.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:s,location_id:l.data.currentLocation}),a.onToast(r.toastText),a.onUpdated(),b.isConnected&&t.close(),r.grantedGolden&&a.onGoldenGranted?.()}else C.sessionExpired?a.onToast(e("sessionExpiredToast")):C.invoiceFailed&&a.onToast(e("invoiceRetryToast")),b.isConnected&&(S=!1,n.hasPurchase(s)?t.close():$.disabled=!1)}),fe(b,{source:"starter_offer",onUnavailable:()=>{!d&&b.isConnected&&t.close()},onRewarded:()=>{b.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}),b.querySelectorAll('[data-act="close"]').forEach(C=>{C.addEventListener("click",()=>{S||(h.playClick(),t.close())})})},{dismissible:!1}),!0}function et(t,a){return ue(!1)?(t.open(`
    <div class="modal-card modal-wide starter-offer-modal golden-event-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${m("gift","lg")} ${e("goldenShort")}</div>
        <div class="starter-offer-sub">${e("goldenModalSub")}</div>
      </div>
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${ye()}
        <div class="starter-offer-or">${D(e("goldenModalOrVideo"))}</div>
      </div>
      <button class="btn btn-ad btn-wide" type="button" data-act="watch-golden-video">
        ${T("video","sm")} ${e("goldenWatchVideoBtn")}
      </button>
    </div>
  `,o=>{let s=!1;o.querySelector('[data-act="watch-golden-video"]')?.addEventListener("click",async()=>{s||(s=!0,h.playClick(),t.close(),await a.onWatchVideo())}),fe(o,{source:"golden_modal",skipQueueGolden:!0,onRewarded:()=>{o.isConnected&&t.close(),a.onTaskCompleted()},onToast:a.onToast,onUpdated:a.onUpdated}),o.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{s||(h.playClick(),t.close())})})},{dismissible:!0}),!0):!1}function at(t,a){const o=ue(!1),s=n.isRewardedAvailable(),d=!n.hasPurchase("pack_starter")&&n.isProductVisibleInShop("pack_starter")?"pack_starter":Le(l.data)&&n.isProductVisibleInShop("customs_safe")?"customs_safe":n.isProductVisibleInShop("collector_vault")?"collector_vault":null;if(!o&&!s&&!d)return!1;let y="";if(d==="pack_starter")y=`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${m("gift","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapPackStarterTitle")}</b>
            <span class="shop-bundle-pill">${D(e("iapPackStarterBadge"))}</span>
          </div>
          <div class="shop-desc">${e("iapPackStarterDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-xray-pack">
          ${j("pack_starter")}
        </button>
      </div>
    `;else if(d==="customs_safe"){const i=$e(l.data),u=Ae(i),v=e("iapSafeDesc").replace("{xray}",Q(u.xray)).replace("{cup}",se(u.cupPoints));y=`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${m("safe","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapSafeTitle")}</b>
            <span class="shop-title-lv">${la(i)}</span>
          </div>
          <div class="shop-desc">${v}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-xray-pack">
          ${j("customs_safe")}
        </button>
      </div>
    `}else d==="collector_vault"&&(y=`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${m("collectorCrate","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapCollectorVaultTitle")}</b>
          </div>
          <div class="shop-desc">${e("iapCollectorVaultDesc").replace("{cup}",se(Ze))}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-xray-pack">
          ${j("collector_vault")}
        </button>
      </div>
    `);const g=o?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${ye(e("shopTaskRewardXray"))}
        ${s?`<div class="starter-offer-or">${D(e("goldenModalOrVideo"))}</div>`:""}
      </div>
    `:"",w=s?`
      <button class="btn btn-ad btn-wide" type="button" data-act="watch-xray-video">
        ${T("video","sm")} ${e("xrayRefillVideoBtn")}
      </button>
    `:"",f=y?`
      ${o||s?`<div class="starter-offer-or" data-role="xray-pack-divider">${D(e("xrayRefillOrPack"))}</div>`:""}
      ${y}
    `:"";return n.trackEvent("milestone_reached",{milestone_id:"xray_refill_shown",target_id:`${o?"task":"notask"}_${d||"noiap"}`,location_id:l.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal xray-refill-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${m("xray","lg")} ${e("xrayRefillTitle")}</div>
        <div class="starter-offer-sub">${e("xrayRefillSub")}</div>
      </div>
      ${g}
      ${w}
      ${f}
    </div>
  `,i=>{let u=!1;const v=i.querySelector('[data-act="watch-xray-video"]'),c=i.querySelector('[data-act="buy-xray-pack"]');v?.addEventListener("click",async()=>{u||(u=!0,h.playClick(),t.close(),await a.onWatchVideo())}),c?.addEventListener("click",async()=>{if(u||!d)return;u=!0,t.setDismissible(!1),c.disabled=!0,v&&(v.disabled=!0);const b=await n.buyProduct(d,"xray_refill");if(b.ok){const S=oe(d,b.orderId);n.trackEvent("milestone_reached",{milestone_id:"xray_refill_bought",target_id:d,location_id:l.data.currentLocation}),a.onToast(S.toastText),a.onUpdated(),i.isConnected&&t.close(),S.grantedGolden&&a.onGoldenGranted?.()}else b.sessionExpired?a.onToast(e("sessionExpiredToast")):b.invoiceFailed&&a.onToast(e("invoiceRetryToast")),i.isConnected&&(u=!1,t.setDismissible(!0),c.disabled=!1,v&&(v.disabled=!1))}),fe(i,{source:"xray_refill",rewardKind:"xray_5",onUnavailable:()=>{s||(i.querySelector('[data-role="xray-pack-divider"]')?.remove(),!d&&i.isConnected&&t.close())},onRewarded:()=>{i.isConnected&&t.close()},onToast:a.onToast,onUpdated:a.onUpdated}),i.querySelectorAll('[data-act="close"]').forEach(b=>{b.addEventListener("click",()=>{u||(h.playClick(),t.close())})})},{dismissible:!0}),!0}function tt(t,a){if(!n.isProductVisibleInShop("customs_safe"))return!1;const o=$e(l.data),s=Ae(o);return n.trackEvent("milestone_reached",{milestone_id:"safe_offer_shown",target_id:`lv${o}`,location_id:l.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide offer-visual-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="offer-hero-badge is-safe">
        ${m("safe","hero")}
      </div>
      <div class="modal-head-group">
        <div class="modal-title">${e("iapSafeOfferTitle")}</div>
        <div class="starter-offer-sub">${e("iapSafeOfferSub")}</div>
      </div>
      <div class="safe-modal-meter">
        <div class="safe-charge-bar is-full"><div class="safe-charge-fill" style="width:100%"></div></div>
        <span class="safe-meter-val">${he}/${he}</span>
      </div>
      <div class="offer-loot-grid">
        <div class="offer-loot-chip">${m("collectorCrate","md")}<span>${pe(1)}</span></div>
        <div class="offer-loot-chip">${m("xray","md")}<span>${Q(s.xray)}</span></div>
        <div class="offer-loot-chip">${m("ruble","md")}<span>${e("happyHourShort")}</span></div>
        <div class="offer-loot-chip">${m("trophy","md")}<span>${se(s.cupPoints)}</span></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary btn-wide iap-price-btn" type="button" data-act="buy-safe">
          <span>${e("safeCrackBtn")}</span><span class="iap-btn-cta-price">${j("customs_safe")}</span>
        </button>
        <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
      </div>
    </div>
  `,d=>{let y=!1;const g=d.querySelector('[data-act="buy-safe"]');g?.addEventListener("click",async()=>{if(y)return;y=!0,t.setDismissible(!1),g.disabled=!0;const w=await n.buyProduct("customs_safe","safe_offer");if(w.ok){const f=oe("customs_safe",w.orderId);n.trackEvent("milestone_reached",{milestone_id:"safe_offer_bought",target_id:`lv${o}`,location_id:l.data.currentLocation}),a.onToast(f.toastText),a.onUpdated(),d.isConnected&&t.close(),f.grantedGolden&&a.onGoldenGranted?.()}else w.sessionExpired?a.onToast(e("sessionExpiredToast")):w.invoiceFailed&&a.onToast(e("invoiceRetryToast")),d.isConnected&&(y=!1,t.setDismissible(!0),g.disabled=!1)}),d.querySelectorAll('[data-act="close"]').forEach(w=>{w.addEventListener("click",()=>{y||(h.playClick(),t.close())})})},{dismissible:!1}),!0}function Oa(t,a,o){const s=o?.mode??"offer",d=!l.hasWeeklyPass()&&n.isProductVisibleInShop("weekly_pass");if(s==="offer"&&!d)return!1;const y=()=>{const f=Be(l.data),i=Math.max(1,ve(l.data)),v=te.filter(c=>f>=c.points).map(c=>{const b=ke(c.index,"gold",l.data);return b?`
          <div class="pass-offer-tier-row">
            <span class="pass-offer-ico">${m(we(b),"md")}</span>
            <span class="pass-offer-tier-text">${Pe(b)}</span>
            <span class="pass-offer-pts">${m("trophy",14)}<span>${re(c.points)}</span></span>
          </div>
        `:""}).join("");return`
      <div class="modal-card modal-wide offer-visual-modal" role="dialog" aria-modal="true">
        <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
        <div class="offer-hero-badge is-gold">
          ${m("trophy","hero")}
        </div>
        <div class="modal-head-group">
          <div class="modal-title">${e("iapWeeklyPassOfferTitle")}</div>
          <div class="starter-offer-sub">${e("iapWeeklyPassOfferSub").replace("{n}",Me(i))}</div>
        </div>
        <div class="pass-offer-list">${v}</div>
        <div class="modal-actions">
          <button class="btn btn-primary btn-wide iap-price-btn" type="button" data-act="buy-weekly-pass">
            <span>${e("iapWeeklyPassTitle")}</span><span class="iap-btn-cta-price">${j("weekly_pass")}</span>
          </button>
          <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
        </div>
      </div>
    `},g=()=>{const f=Be(l.data),i=Qe(l.data),u=$=>{const C=m(we($),22);if($.coins>0)return`<span class="cup-tile-ico">${C}</span><span class="cup-tile-val is-coins">${R($.coins)}</span>`;if($.collectorCrates>0)return`<span class="cup-tile-ico">${C}</span><span class="cup-tile-val">${pe($.collectorCrates)}</span>`;const r=$.happyHourMin>0?`<span class="cup-tile-sub">${e("happyHourShort")}</span>`:"";return`<span class="cup-tile-ico">${C}</span><span class="cup-tile-val">${Q($.xray)}</span>${r}`},v=($,C)=>{const r=ke($,C,l.data);if(!r)return"";const k=Ee(l.data,$,C),p=ie(l.data,$,C),_=["cup-ladder-tile",C==="gold"?"is-gold":"is-free",k?"is-claimed":"",p?"is-ready":""].filter(Boolean).join(" "),B=`
        <div class="cup-tile-body">
          ${u(r)}
        </div>
        ${p?`<span class="cup-tile-cta">${e("claimBtn")}</span>`:""}
      `;return p?`<button class="${_}" type="button" data-claim-cup="${$}:${C}">${B}</button>`:`<div class="${_}">${B}</div>`},c=te.find($=>f<$.points)?.index??-1,b=te.map($=>{const C=f>=$.points,r=Ee(l.data,$.index,"free"),k=Ee(l.data,$.index,"gold"),p=ie(l.data,$.index,"free"),_=ie(l.data,$.index,"gold"),B=p||_,U=C&&!B&&r&&(!i||k),F=$.index===c,V=["cup-ladder-pts",B?"is-ready":U?"is-done":F?"is-next":""].filter(Boolean).join(" ");return`
        <div class="cup-ladder-row ${C?"is-reached":""}">
          <div class="${V}">${re($.points)}</div>
          ${v($.index,"free")}
          ${v($.index,"gold")}
        </div>
      `}).join(""),S=!i&&n.isProductVisibleInShop("weekly_pass")?`
        <button class="btn btn-primary btn-wide iap-price-btn" type="button" data-act="buy-weekly-pass">
          <span>${e("iapWeeklyPassTitle")}</span><span class="iap-btn-cta-price">${j("weekly_pass")}</span>
        </button>
      `:i?`<div class="cup-pass-active">${m("check",15)}<span>${e("cupPassActiveLine")}</span></div>`:"";return`
      <div class="cup-ladder">
        <div class="cup-ladder-head">
          <span class="cup-ladder-col-lbl">${e("cupColLabel")}</span>
          <span class="cup-ladder-col-lbl">${e("cupFreeRow")}</span>
          <span class="cup-ladder-col-lbl is-gold">${e("cupGoldRow")}</span>
        </div>
        ${b}
      </div>
      ${S?`<div class="cup-all-footer">${S}</div>`:""}
    `};if(s==="offer"){const f=Math.max(1,ve(l.data));n.trackEvent("milestone_reached",{milestone_id:"weekly_pass_offer_shown",target_id:`ready_${f}`,location_id:l.data.currentLocation})}const w=s==="offer"?y():`
        <div class="modal-card modal-wide offer-visual-modal cup-all-modal has-scroll-body" role="dialog" aria-modal="true">
          <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
          <div class="lb-modal-head">
            <div class="modal-title">${m("trophy","lg")} ${e("cupAllRewardsTitle")}</div>
          </div>
          <div class="modal-scroll-body" data-role="cup-all-body">
            ${g()}
          </div>
        </div>
      `;return t.open(w,f=>{let i=!1;const u=()=>{i||(h.playClick(),o?.onBackToLeaderboard?o.onBackToLeaderboard():t.close())},v=()=>{const c=f.querySelector('[data-act="buy-weekly-pass"]');c?.addEventListener("click",async()=>{if(i||l.hasWeeklyPass())return;i=!0,t.setDismissible(!1),c.disabled=!0;const b=await n.buyProduct("weekly_pass",s==="offer"?"weekly_pass_offer":"leaderboard");if(b.ok){const S=oe("weekly_pass",b.orderId);if(s==="offer"){const $=Math.max(1,ve(l.data));n.trackEvent("milestone_reached",{milestone_id:"weekly_pass_offer_bought",target_id:`ready_${$}`,location_id:l.data.currentLocation})}if(a.onToast(S.toastText),a.onUpdated(),i=!1,t.setDismissible(!0),s==="all_rewards"){const $=f.querySelector('[data-role="cup-all-body"]');$&&$.isConnected&&($.innerHTML=g(),v())}else f.isConnected&&t.close()}else b.sessionExpired?a.onToast(e("sessionExpiredToast")):b.invoiceFailed&&a.onToast(e("invoiceRetryToast")),f.isConnected&&(i=!1,t.setDismissible(!0),c.disabled=!1)}),f.querySelectorAll("[data-claim-cup]").forEach(b=>{b.addEventListener("click",()=>{if(i)return;const[S,$]=(b.dataset.claimCup||"").split(":"),C=Number(S);if(!Number.isInteger(C)||$!=="free"&&$!=="gold")return;const r=l.claimWeeklyCupTier(C,$);if(!r)return;n.haptic("success"),a.onToast(qe(r)),a.onUpdated(),r.collectorCrates>0&&a.onGoldenGranted?.();const k=f.querySelector('[data-role="cup-all-body"]');k&&k.isConnected&&(k.innerHTML=g(),v())})})};v(),f.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",u)})},{dismissible:s==="all_rewards"}),!0}function st(t,a,o,s,d){const y=de[a.rarity],g=!s&&o.cityId==="tokyo"&&!l.data.unlockedLocations.includes("akihabara"),w=!s&&!o.cityId&&a.rarity==="common"&&ha(l.data.currentLocation).order>=3,f=g?"museumHintTokyo":w?"museumHintCommonLondon":a.rarity==="common"?"museumHintCommon":a.rarity==="rare"||a.rarity==="epic"?"museumHintMid":"museumHintHigh",i=e("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${y.color}; --rar-glow:${y.glow}; --hall-color:${o.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${m(o.icon,"sm")}
        <span>${X(o.name)}</span>
      </div>

      <div class="exhibit-stage ${s?"is-owned":"is-locked"} ${a.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${ka(a,{size:118})}</div>
      </div>

      <div class="exhibit-title">${s?X(a.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${y.darkText?"rar-dark":""}" style="background:${y.color}">${X(y.name)}</span>
      </div>

      ${s?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${e("estValue")}: <b>${R(a.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${i}</div>
            </div>
            ${He()?`<div class="exhibit-share-row">
                    <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                      ${T("share","sm")} ${e("tgShareBtn")}${ce()?` +${H}`:""}
                    </button>
                    <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                      ${T("sparkle","sm")} ${e("tgStoryBtn")}
                    </button>
                  </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                    ${T("share","sm")} ${e("tgShareBtn")}${ce()?` (+${H} ${e("xrayScan")})`:""}
                  </button>`}
          `:`<div class="exhibit-hint-box">${e(f)}</div>`}
    </div>
  `,u=>{if(s){const v=u.querySelector('[data-act="tg-share-exhibit"]'),c=u.querySelector('[data-act="tg-story-exhibit"]'),b=()=>{v&&(v.innerHTML=`${T("share","sm")} ${e("tgShareBtn")}`)};v?.addEventListener("click",()=>{h.playClick(),xe(Da(W(),X(a.name),X(y.name),R(a.baseValue)))&&(n.haptic("success"),n.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${a.rarity}`,location_id:l.data.currentLocation}),Z()&&(l.refillXray(H),h.playUpgrade(),d?.(`+${H} ${e("xrayScan")}!`,"xray"),b()))}),c?.addEventListener("click",()=>{h.playClick(),Fe(aa(W(),X(a.name),X(y.name),R(a.baseValue)),e("tgStoryWidgetName"))&&(n.haptic("success"),n.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${a.rarity}`,location_id:l.data.currentLocation}),Z()&&(l.refillXray(H),h.playUpgrade(),d?.(`+${H} ${e("xrayScan")}!`,"xray"),b()))})}u.querySelectorAll('[data-act="close"]').forEach(v=>{v.addEventListener("click",()=>{h.playClick(),t.close()})})})}function ot(t){h.playRarityFanfare("mythic"),n.haptic("success"),n.trackEvent("milestone_reached",{milestone_id:"tokyo_city_unlocked",target_id:"akihabara",location_id:"akihabara"}),t.open(`
    <div class="modal-card modal-wide tokyo-welcome-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="tokyo-welcome-hero">
        <div class="tokyo-welcome-crest">${m("torii",38)}</div>
        <div class="modal-title">${e("tokyoWelcomeTitle")}</div>
        <div class="tokyo-welcome-sub">${e("tokyoWelcomeSub")}</div>
      </div>
      <div class="tokyo-welcome-list">
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${m("map","md")}</span>
          <span>${e("tokyoWelcomeRow1")}</span>
        </div>
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${m("museum","md")}</span>
          <span>${e("tokyoWelcomeRow2")}</span>
        </div>
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${m("sparkle","md")}</span>
          <span>${e("tokyoWelcomeRow3")}</span>
        </div>
      </div>
      <button class="btn btn-primary btn-wide tokyo-welcome-cta" type="button" data-act="close">
        ${T("parcel","sm")} ${e("tokyoWelcomeBtn")}
      </button>
    </div>
  `,a=>{a.querySelectorAll('[data-act="close"]').forEach(o=>{o.addEventListener("click",()=>{h.playClick(),t.close()})})})}function lt(t,a){n.trackEvent("milestone_reached",{milestone_id:"home_nudge_shown",target_id:"legendary_find",location_id:l.data.currentLocation}),t.open(`
    <div class="modal-card starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${m("parcel","lg")} ${e("tgHomeTitle")}</div>
        <div class="starter-offer-sub">${e("tgHomeDescBonus")}</div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-tg-home btn-wide" type="button" data-act="add-home">
          ${e("tgHomeBtn")} (+${ne} ${T("xray","sm")})
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("starterOfferLater")}</button>
      </div>
    </div>
  `,o=>{let s=!1;o.querySelector('[data-act="add-home"]')?.addEventListener("click",()=>{if(s)return;s=!0,h.playClick(),ea(()=>{Re()&&(l.refillXray(ne),h.playUpgrade(),n.haptic("success"),a.onToast(e("tgHomeAddedToast")),a.onUpdated()),n.trackEvent("milestone_reached",{milestone_id:"home_nudge_added",target_id:"legendary_find",location_id:l.data.currentLocation}),o.isConnected&&t.close()})?window.setTimeout(()=>{s=!1},1500):(s=!1,o.isConnected&&t.close())}),o.querySelectorAll('[data-act="close"]').forEach(d=>{d.addEventListener("click",()=>{h.playClick(),t.close()})})},{onClose:()=>ze()})}export{Ga as isDevToolsEnabled,tt as showCustomsSafeModal,Ua as showDailyModal,Qa as showDailyParcelResultModal,Ka as showDuelInviteModal,Za as showDuelResultModal,et as showGoldenEventModal,lt as showHomeScreenNudgeModal,Wa as showLeaderboardModal,st as showMuseumExhibitModal,Ya as showOfflineModal,za as showShopModal,Ja as showStarterOfferModal,ot as showTokyoWelcomeModal,Oa as showWeeklyPassModal,at as showXrayRefillModal};
