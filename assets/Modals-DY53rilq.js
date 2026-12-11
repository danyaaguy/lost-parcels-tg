const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./devShopPanel-B7kY1Slm.js","./bootstrapGame-C9-QdYCZ.js","./index-BaVjunJv.js","./telegramShare-DFJejyMs.js","./bootstrapGame-Dk5kkMzp.css"])))=>i.map(i=>d[i]);
import{b as ca,p as r,l as ua,_ as pa}from"./index-BaVjunJv.js";import{g as he,s as i,C as ke,t as e,u as $,a as J,b as g,D as We,c as ya,d as fa,e as ba,f as va,p as Ye,h as R,i as T,j as Ee,k as ma,l as Qe,m as Ae,n as $a,o as ha,q as pe,R as ce,r as ka,v as j,w as ga,x as W,y as me,z as Be,A as He,B as wa,E as xa,F as Sa,T as $e,G as Ca,H as Ge,I as Oe,J as Re,W as le,K as ge,L as Ke,M as Le,N as ne,O as _a,P as Ta,Q as Ea,S as La,U as Ba,V as Ze,X as ze,Y as Ra,Z as Ma,_ as Je,$ as Pa,a0 as qa,a1 as Da}from"./bootstrapGame-C9-QdYCZ.js";import{d as ea,e as Fe,f as A,g as ue,h as aa,o as Ue,j as ee,k as re,l as ta,m as Se,n as Aa,q as sa,a as Ne,b as Ha,s as Me,i as Fa,t as Ua}from"./telegramShare-DFJejyMs.js";function H(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function we(t,a=!1){return t.map(l=>{const s=ce[l];return`<span class="rar-tag ${a?"is-compact":""} ${s.darkText?"rar-dark":""}" style="background:${s.color}">${j(s.name)}</span>`}).join("")}function la(t){const a=ce[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${a.color}" aria-hidden="true"></i><b>${j(a.name)}</b></span>`}function N(t){const a=r.getProductPriceInfo(t);return a?.currencyCode==="XTR"&&a.value?`<span>${H(a.value)}</span>${$("tgStar",19,"iap-star-ico")}`:H(a?.label||r.getProductPrice(t))}function ia(t,a,l,s){const d=t.querySelector('[data-act="tg-remind"]');d?.addEventListener("click",async()=>{if(s?.())return;d.disabled=!0,g.playClick();const y=await r.requestBotReminders();t.isConnected&&(y?(i.refillXray(1),g.playUpgrade(),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:a,location_id:i.data.currentLocation}),l(e("tgRemindEnabledToast")),d.remove()):d.disabled=!1)})}function Qa(t,a,l,s){const d=r.isRewardedAvailable();t.open(`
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
  `,y=>{let k=!1;const w=Array.from(y.querySelectorAll("button")),c=o=>{w.forEach(f=>{f.disabled=o})};y.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{k||i.pendingOfflineCoins<=0||(k=!0,c(!0),i.claimOfflineCoins(1),g.playCoins(),t.close(),l())}),y.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(k||i.pendingOfflineCoins<=0)return;k=!0,c(!0);const o=await r.showRewardedVideo("offline_double");if(y.isConnected){if(i.pendingOfflineCoins<=0){t.close();return}o?(i.claimOfflineCoins(2),g.playRarityFanfare("epic"),t.close(),l()):(k=!1,c(!1),s?.(e("adUnavailable")))}})},{dismissible:!1})}function Xe(t){const a="#2B1B12",l="#FFF394",s="#FFE44D",d="#FFAD14",y="#DF8708",k="#FFFDF6",w=(f,b,u,m,S=!1)=>{const v=u*.72,x=m?Math.max(2,u*.14):Math.max(1.8,u*.12),n=S?d:s,h=S?"#EA930C":d,p=u/16,_=m?`<path d="M${(f+3.4*p).toFixed(1)} ${(b-3*p).toFixed(1)} A${(4.4*p).toFixed(1)} ${(4.4*p).toFixed(1)} 0 1 0 ${(f+3.4*p).toFixed(1)} ${(b+3*p).toFixed(1)} M${f.toFixed(1)} ${(b-5.8*p).toFixed(1)} V${(b+5.8*p).toFixed(1)}" fill="none" stroke="${a}" stroke-width="${(2.3*p).toFixed(1)}"/>`:"";return`
      <circle cx="${f}" cy="${(b+x).toFixed(1)}" r="${u}" fill="${y}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${f}" cy="${b}" r="${u}" fill="${n}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${f}" cy="${b}" r="${v.toFixed(1)}" fill="${h}"/>
      <path d="M${(f-u*.62).toFixed(1)} ${(b-u*.34).toFixed(1)} A${(u*.72).toFixed(1)} ${(u*.72).toFixed(1)} 0 0 1 ${(f+u*.25).toFixed(1)} ${(b-u*.68).toFixed(1)}" fill="none" stroke="${k}" stroke-width="2.2" opacity="0.88"/>
      ${_}
    `},c=(f,b,u,m,S,v=!1)=>{const x=(f-u).toFixed(1),n=(f+u).toFixed(1),h=(b+S).toFixed(1),p=b.toFixed(1),_=`M${x} ${p} V${h} A${u} ${m} 0 0 0 ${n} ${h} V${p} Z`,B=`M${(f+u*.25).toFixed(1)} ${p} V${(b+S+m*.968).toFixed(1)} A${u} ${m} 0 0 0 ${n} ${h} V${p} Z`,U=`M${(f-u*.68).toFixed(1)} ${(b+m*.62).toFixed(1)} V${(b+S+m*.62).toFixed(1)}`,F=v?`
        <ellipse cx="${f}" cy="${p}" rx="${(u*.64).toFixed(1)}" ry="${(m*.56).toFixed(1)}" fill="${d}"/>
        <path d="M${(f-u*.56).toFixed(1)} ${(b-m*.2).toFixed(1)} Q${f} ${(b-m*.78).toFixed(1)} ${(f+u*.44).toFixed(1)} ${(b-m*.26).toFixed(1)}" fill="none" stroke="${k}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${_}" fill="${d}"/>
      <path d="${B}" fill="${y}" opacity="0.72"/>
      <path d="${U}" stroke="${l}" stroke-width="3" opacity="0.7"/>
      <path d="${_}" fill="none" stroke="${a}" stroke-width="2.4"/>
      <ellipse cx="${f}" cy="${p}" rx="${u}" ry="${m}" fill="${s}" stroke="${a}" stroke-width="2.4"/>
      ${F}
    `};let o="";switch(t){case 1:o=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${w(32,27,17,!0,!1)}
      `;break;case 2:o=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${w(40.5,23,13.5,!1,!0)}
        ${w(23.5,30,15.2,!0,!1)}
      `;break;case 3:o=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${c(32,37.5,16,6.2,5.5,!1)}
        ${c(33.2,29.5,16,6.2,5.5,!1)}
        ${c(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:o=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${c(41,38.5,13,5.1,4.8,!1)}
        ${c(41.8,31.5,13,5.1,4.8,!1)}
        ${c(40.5,24.5,13,5.1,4.8,!1)}
        ${c(41.2,17.5,13,5.1,4.8,!0)}
        ${c(22.5,40,12.8,5,4.8,!1)}
        ${c(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:o=`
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
        ${c(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:o=`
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
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${k}" stroke-width="1.8" opacity="0.9"/>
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
      `;break;default:return o=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${l}"/>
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
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${k}" stroke="${a}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${o}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${o}</g></svg>`}function je(){const t=new Date,a=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+1,0,0,0),l=Math.max(0,Math.floor((a-t.getTime())/1e3)),s=String(Math.floor(l/3600)).padStart(2,"0"),d=String(Math.floor(l%3600/60)).padStart(2,"0"),y=String(l%60).padStart(2,"0");return`${s}:${d}:${y}`}function Ia(t,a,l,s,d,y){const k=i.canClaimDaily(),w=i.data.dailyStreak%We.length,c=k?w:-1,o=We.map((C,P)=>ya(P,i.data)),f=o[w],b=fa(),u=ba(),m=va(),S=Ye(),v=C=>k?C<w:w===0?!0:C<w,x=(C,P)=>{const q=v(P),X=P===c;return`
      <div
        class="daily-cell ${q?"claimed":""} ${X?"today":""}"
        ${X?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          <span>${X?e("dailyTodayTag"):`${e("dayLabel")} ${C.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${Xe(C.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${R(C.coins)}</div>
          <div class="daily-xray-chip">${T("xray","xs")} <span>+${C.xrayCharges}</span></div>
        </div>
      </div>
    `},n=o.slice(0,6).map(x).join(""),h=o[6],p=v(6),_=c===6,B=`
    <div
      class="daily-cell day7 ${p?"claimed":""} ${_?"today":""}"
      ${_?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${Xe(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${e("dayLabel")} 7</span>
          ${_?`<span class="daily-grand-pill">${e("dailyTodayTag")}</span>`:""}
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
  `,U={open_parcels:"dqOpenParcels",clean_items:"dqCleanItems",sell_items:"dqSellItems"};let F=!1,V=!1,ae=!1;const z=()=>i.data.parcelsOpened>=2&&wa(V);let Y=y?.initialTab??(!k&&(Ee()||z())?"tasks":"rewards");const ie=()=>{const C=_a(i.data),P=C.quests.map(D=>{const ve=Math.max(0,Math.min(100,Math.round(D.progress/D.target*100))),te=D.done&&!D.claimed;return`
          <div class="dq-card${te?" is-ready":""}${D.claimed?" is-claimed":""}">
            <div class="dq-main">
              <div class="dq-head">
                <span class="dq-title">${e(U[D.id])}</span>
                <span class="dq-count">${D.progress}/${D.target}</span>
              </div>
              <div class="dq-bar-track"><div class="dq-bar-fill" style="width:${ve}%"></div></div>
              <div class="dq-rewards">
                ${D.rewardXray>0?`<span class="dq-reward-chip">${T("xray","xs")} +${D.rewardXray}</span>`:""}
                <span class="dq-reward-chip is-coin">+${R(D.rewardCoins)}</span>
              </div>
            </div>
            <div class="dq-cta">
              ${D.claimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${T("check","xs")} ${e("dqDoneLabel")}</button>`:`<button class="btn ${te?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest="${D.id}" ${te?"":"disabled"}>${e("dqClaimShort")}</button>`}
            </div>
          </div>
        `}).join(""),q=Math.round(C.claimedCount/C.totalCount*100),X=`
      <div class="dq-card dq-bonus-card${C.bonusReady?" is-ready":""}${C.bonusClaimed?" is-claimed":""}">
        <div class="dq-main">
          <div class="dq-head">
            <span class="dq-title">${e("dqBonusTitle")}</span>
            <span class="dq-count">${C.claimedCount}/${C.totalCount}</span>
          </div>
          <div class="dq-bar-track"><div class="dq-bar-fill is-gold" style="width:${q}%"></div></div>
          <div class="dq-rewards">
            <span class="dq-reward-chip">${T("xray","xs")} +${C.bonusXray}</span>
            <span class="dq-reward-chip is-coin">+${R(C.bonusCoins)}</span>
          </div>
        </div>
        <div class="dq-cta">
          ${C.bonusClaimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${T("check","xs")} ${e("dqDoneLabel")}</button>`:`<button class="btn ${C.bonusReady?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest-bonus="1" ${C.bonusReady?"":"disabled"}>${e("dqClaimShort")}</button>`}
        </div>
      </div>
    `;return`
      <div class="shop-section-label">${e("dailyQuestsSecTitle")}</div>
      <div class="dq-list">${P}${X}</div>
    `},L=()=>{const C=ue(),P=!Fa(),q=!F&&Ne()?`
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
            ${C?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${A} ${T("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-invite-desc">${C?e("tgShareInviteDescBonus"):e("tgShareInviteDesc")}</div>
        </div>
        <button class="btn btn-tg-share" type="button" data-act="tg-invite">${T("gift","sm")} ${e("tgGiftFriendBtn")}</button>
      </div>
    `,D=Fe()?`
      <div class="shop-row">
        <div class="shop-icon">${$("sparkle","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("tgStoryTitle")}</b>
            ${C?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#7C4DFF">+${A} ${T("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-story-desc">${C?e("tgStoryDescBonus"):e("tgStoryDesc")}</div>
        </div>
        <button class="btn btn-tg-story" type="button" data-act="tg-story">${T("sparkle","sm")} ${e("tgStoryBtn")}</button>
      </div>
      `:"";return`
      <div class="shop-section-label">${e("shopSecBonuses")}</div>
      <div class="shop-list">${q}${X}${D}</div>
    `},G=k||!u,Ce=Ee()||z();t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${$("gift","lg")} ${e("dailyTitle")}</div>
        <div class="modal-seg-tabs" role="tablist">
          <button class="modal-seg-tab${Y==="rewards"?" is-active":""}" type="button" role="tab" data-daily-tab="rewards">
            <span>${e("dailyTabRewards")}</span>
            <span class="tab-dot" data-tab-dot="rewards" style="display:${G?"block":"none"}"></span>
          </button>
          <button class="modal-seg-tab${Y==="tasks"?" is-active":""}" type="button" role="tab" data-daily-tab="tasks">
            <span>${e("dailyTabTasks")}</span>
            <span class="tab-dot" data-tab-dot="tasks" style="display:${Ce?"block":"none"}"></span>
          </button>
        </div>
      </div>
      <div class="modal-scroll-body">
      <div class="daily-tab-panel" data-daily-panel="rewards" style="display:${Y==="rewards"?"flex":"none"}">
      <div class="daily-grid">
        ${n}
        ${B}
      </div>
      ${s||u?u?`
            <div class="daily-challenge-card is-done">
              <div class="daily-challenge-main">
                <div class="shop-icon">${$("parcel","lg")}</div>
                <div class="daily-challenge-info">
                  <div class="daily-challenge-title">
                    <span>${e("dailyBoxTitle")} #${u.num}</span>
                  </div>
                  <div class="daily-challenge-rarities" aria-label="${H(u.rarities.join(", "))}">
                    ${we(u.rarities,!0)}
                  </div>
                  <div class="daily-challenge-meta">
                    <span>${e("dailyBoxTomorrowHint")} #${S.num}</span> ${la(S.topRarity)}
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
                  <span>${e("dailyBoxTitle")} #${b}</span>
                  ${m.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${e("dailyBoxStreakBadge")} ${m.current}${e("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">
                  ${e("dailyBoxStreakHint").replace("{cup}",Z(ze)).replace("{d}",String(ma)).replace("{xray}",Q(Da))}
                </div>
              </div>
              <button class="btn btn-tg-home" type="button" data-act="daily-box-open">${e("dailyBoxOpenBtn")}</button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${k?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${T("check","md")} ${e("claimBtn")} ${R(f.coins)}
              </button>
              ${r.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${T("video","sm")} ${e("collectDoubleAd")} (${R(f.coins*2)})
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
  `,C=>{let P=!1;const q=C.querySelector('[data-daily-panel="tasks"]'),X=C.querySelector('[data-daily-panel="rewards"]'),D=()=>{const E=C.querySelector('[data-tab-dot="tasks"]');E&&(E.style.display=Ee()||z()?"block":"none")},ve=()=>{if(!q||ae)return;ae=!0,y?.onTasksViewed?.();const E=pe(V)?`
            <div class="shop-task-section" data-role="adsgram-task-section">
              <div class="shop-section-label">${e("shopSecFreeTask")}</div>
              <div class="shop-list">${fe()}</div>
            </div>
          `:"";q.innerHTML=`
          ${E}
          <div class="dq-section" data-role="dq-section">${ie()}</div>
          <div class="dq-social-section">${L()}</div>
        `;const M=()=>{const I=q.querySelector('[data-role="dq-section"]');I&&(I.querySelectorAll("[data-claim-quest]").forEach(O=>{O.addEventListener("click",()=>{if(P)return;const oe=O.dataset.claimQuest;if(!oe)return;const K=Ta(oe,i.data);K&&(i.addMoney(K.coins),K.xray>0&&i.refillXray(K.xray),i.saveNow(!0),g.playRarityFanfare("rare"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:oe,location_id:i.data.currentLocation}),l(K.xray>0?`+${R(K.coins)} • +${K.xray} ${e("xrayScan")}`:`+${R(K.coins)}`),y?.onUpdated?.(),I.innerHTML=ie(),M(),D())})}),I.querySelector("[data-claim-quest-bonus]")?.addEventListener("click",()=>{if(P)return;const O=Ea(i.data);O&&(i.addMoney(O.coins),i.refillXray(O.xray),i.saveNow(!0),g.playRarityFanfare("legendary"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:"all_bonus",location_id:i.data.currentLocation}),l(`+${R(O.coins)} • +${O.xray} ${e("xrayScan")}`),y?.onUpdated?.(),I.innerHTML=ie(),M(),D())}))};M(),be(q,{source:"daily_tasks",onUnavailable:()=>{V=!0,D()},onRewarded:()=>{D(),y?.onUpdated?.(),C.isConnected&&t.close()},onGoldenGranted:a,onToast:l,onUpdated:()=>{y?.onUpdated?.(),D()}});const se=()=>{q.querySelectorAll('[data-role="tg-share-pill"]').forEach(oe=>oe.remove());const I=q.querySelector('[data-role="tg-invite-desc"]');I&&(I.textContent=e("tgShareInviteDesc"));const O=q.querySelector('[data-role="tg-story-desc"]');O&&(O.textContent=e("tgStoryDesc"))};q.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{P||(g.playClick(),Se(Ua(W()))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"tasks_invite",location_id:i.data.currentLocation}),ee()&&(i.refillXray(A),g.playUpgrade(),l(`+${A} ${e("xrayScan")}!`),y?.onUpdated?.(),se())))}),q.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{P||(g.playClick(),Ue(sa(W()),e("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"tasks_story",location_id:i.data.currentLocation}),ee()&&(i.refillXray(A),g.playUpgrade(),l(`+${A} ${e("xrayScan")}!`),y?.onUpdated?.(),se())))}),q.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(P)return;g.playClick(),ta(()=>{F=!0,r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:i.data.currentLocation}),Me()&&(i.refillXray(re),g.playUpgrade(),l(e("tgHomeAddedToast")),y?.onUpdated?.()),q.isConnected&&q.querySelector('[data-role="tg-home-row"]')?.remove()})&&r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:i.data.currentLocation})}),Ne()&&Ha(I=>{(I==="unsupported"||I==="added")&&(F=!0,I==="added"&&Me()&&(i.refillXray(re),g.playUpgrade(),l(e("tgHomeAddedToast")),y?.onUpdated?.()),q.isConnected&&q.querySelector('[data-role="tg-home-row"]')?.remove())})};let te=!1;const Ie=()=>{te||(te=!0,xa.trackTabOpened("tasks",i.data.parcelsOpened))},ra=E=>{P||(Y=E,C.querySelectorAll("[data-daily-tab]").forEach(M=>{M.classList.toggle("is-active",M.dataset.dailyTab===E)}),X&&(X.style.display=E==="rewards"?"flex":"none"),q&&(q.style.display=E==="tasks"?"flex":"none"),E==="tasks"&&(Ie(),ve()))};C.querySelectorAll("[data-daily-tab]").forEach(E=>{E.addEventListener("click",()=>{const M=E.dataset.dailyTab;!M||M===Y||(g.playClick(),ra(M))})}),Y==="tasks"&&(Ie(),ve());const da=Array.from(C.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),_e=E=>{t.setDismissible(!E),da.forEach(M=>{M instanceof HTMLButtonElement?M.disabled=E:M.setAttribute("aria-disabled",E?"true":"false")})},Ve=E=>{const M=i.claimDaily(E);M&&(l(`+${R(M.coins)} • +${M.xrayCharges} ${e("xrayScan")}`),t.close(),M.freeGolden&&a())};C.querySelectorAll('[data-act="claim"]').forEach(E=>{const M=()=>{P||(P=!0,_e(!0),Ve(1))};E.addEventListener("click",M),E.tagName!=="BUTTON"&&E.addEventListener("keydown",se=>{(se.key==="Enter"||se.key===" ")&&(se.preventDefault(),M())})}),C.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(P)return;P=!0,_e(!0);const E=await r.showRewardedVideo("daily_double");if(!C.isConnected){if(E){const M=i.claimDaily(2);M&&(l(`+${R(M.coins)} • +${M.xrayCharges} ${e("xrayScan")}`),M.freeGolden&&a())}return}E?Ve(2):(P=!1,_e(!1),l(e("adUnavailable")))}),C.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{P||(g.playClick(),t.close(),s?.())}),C.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{u&&(g.playClick(),oa(u,l))}),ia(C,"daily_modal",l,()=>P),C.querySelectorAll('[data-act="close"]').forEach(E=>{E.addEventListener("click",()=>{P||(g.playClick(),t.close())})});const Te=C.querySelector('[data-role="daily-timer"]');if(Te){const E=window.setInterval(()=>{if(!Te.isConnected){window.clearInterval(E);return}if(i.canClaimDaily()){window.clearInterval(E),Ia(t,a,l,s,d,y);return}Te.textContent=je()},1e3)}},{onClose:()=>ea()})}function oa(t,a){const l=R(t.totalValue),s=Qe(W(),t,l),d=t.totalValue>0?Ae(`d${t.num}`,t.totalValue):aa;return Se(s,d)?(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:i.data.currentLocation}),ee()?(i.refillXray(A),g.playUpgrade(),a(`+${A} ${e("xrayScan")}!`),!0):!1):!1}function Va(t,a){const l=R(t.totalValue),s=Sa(W(),t,l),d=Ae(t.seed,Math.max(1,t.totalValue));return Se(s,d)?(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:i.data.currentLocation}),ee()?(i.refillXray(A),g.playUpgrade(),a(`+${A} ${e("xrayScan")}!`),!0):!1):!1}function Ka(t,a,l){const s=R(a.totalValue),d=Fe(),y=Ye(a.date);t.open(`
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
        <div class="daily-result-rarities" aria-label="${H(a.rarities.join(", "))}">
          ${we(a.rarities)}
        </div>
        <div class="daily-result-tomorrow">
          <span>${e("dailyBoxTomorrowHint")} #${y.num}</span> ${la(y.topRarity)}
        </div>
      </div>
      <div class="modal-desc daily-result-sub">${e("dailyBoxResultSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${T("share","sm")} ${e("duelShareBtn")}${ue()?` (+${A} ${e("xrayScan")})`:""}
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
    `,k=>{const w=k.querySelector('[data-act="share-daily"]'),c=()=>{w&&(w.innerHTML=`${T("share","sm")} ${e("duelShareBtn")}`)};w?.addEventListener("click",()=>{g.playClick(),oa(a,l)&&c()}),k.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{g.playClick();const o=Qe(W(),a,s).replace(/\n/g," | "),f=a.totalValue>0?Ae(`d${a.num}`,a.totalValue):aa;Ue(o,e("tgStoryWidgetName"),f)&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${a.num}`,location_id:i.data.currentLocation}),ee()&&(i.refillXray(A),g.playUpgrade(),l(`+${A} ${e("xrayScan")}!`),c()))}),ia(k,"daily_result",l),k.querySelectorAll('[data-act="close"]').forEach(o=>{o.addEventListener("click",()=>{g.playClick(),t.close()})})})}function Za(t,a,l){const s=a.dailyNum?`${e("dailyBoxTitle")} #${a.dailyNum}`:"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-title">${$("trophy","lg")} ${e("duelInviteTitle")}</div>
      ${s?`<div class="daily-streak-pill">${H(s)}</div>`:""}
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
    `,d=>{d.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{g.playClick(),t.close(),l()}),d.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{g.playClick(),t.close()})})})}function za(t,a,l,s){const d=a.outcome==="win"?e("duelResultWinTitle"):a.outcome==="tie"?e("duelResultTieTitle"):a.outcome==="loss"?e("duelResultLossTitle"):e("duelResultNewTitle"),y=$a()>0,k=a.diff>0?"+":a.diff<0?"-":"",w=a.outcome==="win"?"is-win":a.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-title">${$("trophy","lg")} ${d}</div>
      ${a.outcome==="win"?`<div class="daily-streak-pill">${e("duelResultWinBonus")} +${ha} ${e("xrayScan")}</div>`:""}
      ${a.targetScore>0?`
            <div class="daily-result-card">
              <div class="daily-result-rarities" aria-label="${H(a.rarities.join(", "))}">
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
              <div class="duel-diff-pill ${w}">${k}${R(Math.abs(a.diff))}</div>
            </div>
          `:`
            <div class="daily-result-card">
              <div class="daily-result-total">${R(a.totalValue)}</div>
              <div class="daily-result-rarities" aria-label="${H(a.rarities.join(", "))}">
                ${we(a.rarities)}
              </div>
            </div>
            <div class="modal-desc daily-result-sub">${e("duelResultNewSub")}</div>
          `}
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${T("share","sm")} ${e("duelShareBtn")}${ue()?` (+${A} ${e("xrayScan")})`:""}
        </button>
        ${y?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${e("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,c=>{const o=c.querySelector('[data-act="share-duel"]');o?.addEventListener("click",()=>{g.playClick(),Va(a,s)&&o&&(o.innerHTML=`${T("share","sm")} ${e("duelShareBtn")}`)}),c.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{g.playClick(),t.close(),l()}),c.querySelectorAll('[data-act="close"]').forEach(f=>{f.addEventListener("click",()=>{g.playClick(),t.close()})})})}function Wa(){const t=Ra(),a=Math.max(1,Math.floor(t/36e5)),l=Math.floor(a/24),s=a%24;return l>0?`${l}${e("dayShortSuffix")} ${s}${e("hourShortSuffix")}`:`${s}${e("hourShortSuffix")}`}function ye(t){const a=Math.max(1,Math.floor(t)),l=W();if(l==="ru"){const s=a%100,d=a%10,y=s>=11&&s<=14?"коллекционных ящиков":d===1?"коллекционный ящик":d>=2&&d<=4?"коллекционных ящика":"коллекционных ящиков";return`${a} ${y}`}return l==="ko"?`${e("collectorCrateShort")} ${a}개`:`${a} ${e("collectorCrateShort")}`}function de(t){const a=Math.max(0,Math.round(t));return a<1e3?String(a):String(a).replace(/\B(?=(\d{3})+(?!\d))/g," ")}function Z(t){const a=Math.max(0,Math.floor(t));if(W()==="ru"){const l=a%100,s=a%10,d=l>=11&&l<=14?"кубков":s===1?"кубок":s>=2&&s<=4?"кубка":"кубков";return`${a} ${d}`}return W()==="ko"?`${e("cupToLabel")} ${a}`:`${a} ${e("cupToLabel")}`}function xe(t){return t.collectorCrates>0?"collectorCrate":t.xray>0?"xray":"ruble"}function Pe(t){const a=[];return t.collectorCrates>0&&a.push(ye(t.collectorCrates)),t.coins>0&&a.push(R(t.coins)),t.xray>0&&a.push(Q(t.xray)),t.happyHourMin>0&&a.push(e("happyHourShort")),a.join(", ")}function na(t){return`${e("levelShort").replace(/\.+$/,"")}. ${t}`}function qe(t){const a=Math.max(0,Math.floor(t));if(W()==="ru"){const l=a%100,s=a%10,d=l>=11&&l<=14?"наград":s===1?"награду":s>=2&&s<=4?"награды":"наград";return`${a} ${d}`}return String(a)}function Q(t){const a=Math.max(0,Math.floor(t));if(W()==="ru"){const l=a%100,s=a%10,d=l>=11&&l<=14?"рентгенов":s===1?"рентген":s>=2&&s<=4?"рентгена":"рентгенов";return`${a} ${d}`}return e("xrayCountLabel").replace("{n}",String(a))}function De(t){const a=[];return t.collectorCrates>0&&a.push(ye(t.collectorCrates)),t.coins>0&&a.push(`+${R(t.coins)}`),t.xray>0&&a.push(Q(t.xray)),t.happyHourMin>0&&a.push(e("happyHourShort")),a.length>0?`${e("cupTierClaimedToast")} ${a.join(", ")}`:e("cupTierClaimedToast")}async function Ga(t,a={}){let l=null,s=null,d=null,y=null,k="weekly",w=0,c=!1,o=!1,f=a.prevCupResult??null,b={bracketNo:1,bracketCount:0,bracketCap:20};const u=()=>{const n=Re(i.data),h=Ke(i.data),p=me(i.data),_=La(i.data),B=le.filter(L=>n>=L.points).length;let U="";if(Ge(i.data,f)&&f){const L=Ba(f.rank,i.data),G=[];L&&(L.collectorCrates>0&&G.push(ye(L.collectorCrates)),L.xray>0&&G.push(Q(L.xray)),L.coins>0&&G.push(R(L.coins))),U=`
        <div class="cup-prev-banner">
          <div class="cup-prev-ico">${$(f.rank===1?"crown":"trophy","lg")}</div>
          <div class="cup-prev-info">
            <b>${e("cupPrevResultTitle").replace("{rank}",String(f.rank))}</b>
            <span>${G.length>0?G.join(", "):e("cupPrevResultSub")}</span>
          </div>
          <button class="btn btn-primary cup-prev-claim-btn" type="button" data-act="claim-prev-cup">${e("dqClaimShort")}</button>
        </div>
      `}const F=[];for(const L of le)ne(i.data,L.index,"free")&&F.push({tierIndex:L.index,track:"free"}),ne(i.data,L.index,"gold")&&F.push({tierIndex:L.index,track:"gold"});let V="";if(F.length>0){const L=F[0],G=ge(L.tierIndex,L.track,i.data);if(G){const Ce=F.length>1?`<span>${e("cupReadyMoreLabel").replace("{n}",qe(F.length))}</span>`:"";V=`
          <div class="cup-reward-row is-ready">
            <div class="cup-reward-ico">${$(xe(G),"md")}</div>
            <div class="cup-reward-info">
              <b>${Pe(G)}</b>
              ${Ce}
            </div>
            <button class="btn btn-primary cup-claim-btn" type="button" data-claim-cup="${L.tierIndex}:${L.track}">
              ${e("claimBtn")}
            </button>
          </div>
        `}}else if(_.nextTier){const L=ge(_.nextTier.index,"free",i.data);V=`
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
      `;const ae=o?`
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
      `:"",z=!h&&r.isProductVisibleInShop("weekly_pass"),Y=h&&r.isProductVisibleInShop("mythic_vault"),ie=z?`
            <div class="cup-pass-bar">
              <div class="cup-pass-info">
                <b>${e("iapWeeklyPassTitle")}</b>
                <span>${p>0?e("cupPassReadySub").replace("{n}",qe(p)):e("cupPassCtaSub")}</span>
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
            <span class="cup-stage-title">${e("cupStageLabel").replace("{cur}",String(B)).replace("{max}",String(le.length))}</span>
            ${h?`<span class="cup-pass-tag">${e("iapWeeklyPassBadge")}</span>`:""}
            <button
              class="cup-info-btn ${o?"is-open":""}"
              type="button"
              data-act="toggle-cup-rules"
              aria-label="${H(e("cupRulesTitle"))}"
              aria-expanded="${o?"true":"false"}"
            >i</button>
          </div>
          <button class="cup-all-btn" type="button" data-act="open-cup-rewards">
            <span>${e("cupAllRewardsBtn")}</span><span aria-hidden="true">›</span>
          </button>
        </div>
        ${ae}
        <div class="cup-summary-prog-row">
          <div class="cup-bar-track"><div class="cup-bar-fill" style="width:${_.pct}%"></div></div>
          <span class="cup-prog-val">${de(n)} / ${de(_.target)}</span>
        </div>
        ${V}
        ${ie}
      </div>
    `},m=(n,h)=>n.map((p,_)=>{const B=p.isPlayer&&p.name==="YOU"?e("playerYou"):p.name||e("playerGuest"),U=H(B),F=_>0?n[_-1].rank:0,V=F>0&&p.rank>F+1?'<div class="lb-divider">• • •</div>':"",ae=p.rank===1?" rank-1":p.rank===2?" rank-2":p.rank===3?" rank-3":"",z=h==="weekly"?`<span class="lb-score">${$("trophy",15)}<span>${de(p.score)}</span></span>`:`<span class="lb-score">${$("ruble",15)}<span>${Ma(p.score)}</span></span>`;return`${V}
            <div class="lb-row${ae}${p.isPlayer?" me":""}">
              <span class="lb-rank">#${p.rank}</span>
              <span class="lb-name">${U}</span>
              ${z}
            </div>
          `}).join(""),S=n=>{if(!d)return;if(k!=="weekly"||!n||n.entries.length===0){d.style.display="none";return}const h=n.bracketNo||b.bracketNo||1,p=n.bracketCap||b.bracketCap||20,_=n.bracketCount??n.entries.length??b.bracketCount;b={bracketNo:h,bracketCount:_,bracketCap:p},d.style.display="block",d.textContent=e("cupLeagueMeta").replace("{n}",String(h)).replace("{cur}",String(Math.max(1,_))).replace("{cap}",String(p))},v=()=>{s&&(s.querySelectorAll("[data-claim-cup]").forEach(n=>{n.addEventListener("click",()=>{if(c)return;const[h,p]=(n.dataset.claimCup||"").split(":"),_=Number(h);if(!Number.isInteger(_)||p!=="free"&&p!=="gold")return;const B=i.claimWeeklyCupTier(_,p);B&&(r.haptic("success"),a.onToast?.(De(B)),a.onUpdated?.(),s&&s.isConnected&&(s.innerHTML=u(),v()),B.collectorCrates>0&&a.onGoldenGranted?.())})}),s.querySelector('[data-act="claim-prev-cup"]')?.addEventListener("click",()=>{if(c||!f)return;const n=i.claimPrevWeeklyCupPayout(f);n&&(f=null,r.haptic("success"),a.onToast?.(De(n)),a.onPrevCupClaimed?.(),a.onUpdated?.(),s&&s.isConnected&&(s.innerHTML=u(),v()),n.collectorCrates>0&&a.onGoldenGranted?.())}),s.querySelector('[data-act="toggle-cup-rules"]')?.addEventListener("click",()=>{c||(g.playClick(),o=!o,s&&s.isConnected&&(s.innerHTML=u(),v()))}),s.querySelector('[data-act="open-cup-rewards"]')?.addEventListener("click",()=>{c||(g.playClick(),Na(t,{onToast:n=>a.onToast?.(n),onUpdated:()=>a.onUpdated?.(),onGoldenGranted:a.onGoldenGranted},{mode:"all_rewards",onBackToLeaderboard:()=>{Ga(t,a)}}))}),s.querySelectorAll('[data-act="buy-cup-pass"]').forEach(n=>{n.addEventListener("click",async()=>{if(c||i.hasWeeklyPass())return;c=!0,t.setDismissible(!1),n.disabled=!0;const h=await r.buyProduct("weekly_pass","leaderboard");if(c=!1,t.setDismissible(!0),h.ok){const p=J("weekly_pass",h.orderId);p.toastText&&a.onToast?.(p.toastText),a.onUpdated?.(),s&&s.isConnected&&(s.innerHTML=u(),v()),x("weekly")}else h.sessionExpired?a.onToast?.(e("sessionExpiredToast")):h.invoiceFailed&&a.onToast?.(e("invoiceRetryToast")),n.isConnected&&(n.disabled=!1)})}),s.querySelectorAll('[data-act="buy-cup-mythic"]').forEach(n=>{n.addEventListener("click",async()=>{if(c)return;c=!0,t.setDismissible(!1),n.disabled=!0;const h=await r.buyProduct("mythic_vault","leaderboard");if(c=!1,t.setDismissible(!0),h.ok){const p=J("mythic_vault",h.orderId);p.toastText&&a.onToast?.(p.toastText),a.onUpdated?.(),p.grantedGolden?(s&&s.isConnected&&t.close(),a.onGoldenGranted?.()):(s&&s.isConnected&&(s.innerHTML=u(),v()),x("weekly"))}else h.sessionExpired?a.onToast?.(e("sessionExpiredToast")):h.invoiceFailed&&a.onToast?.(e("invoiceRetryToast")),n.isConnected&&(n.disabled=!1)})}))},x=async n=>{const h=++w;if(s&&(s.style.display=n==="weekly"?"flex":"none",n==="weekly"&&(s.innerHTML=u(),v())),y&&(y.style.display=n==="weekly"?"flex":"none",n==="weekly"&&(y.innerHTML=`${T("clock","xs")} <span>${e("lbWeeklyResetIn")} <b>${H(Wa())}</b></span>`)),n==="weekly"){const B=r.getCachedWeeklyCupLeaderboardSync();S(B),l&&(B&&B.entries.length>0?l.innerHTML=m(B.entries,"weekly"):l.innerHTML='<div class="modal-hint">…</div>'),f||r.getPrevCupResult().then(U=>{!U||!s||!s.isConnected||k!=="weekly"||Ge(i.data,U)&&(f=U,s.innerHTML=u(),v())})}else{S(null);const B=r.getCachedWealthLeaderboardSync();l&&(B&&B.length>0?l.innerHTML=m(B,"all"):l.innerHTML='<div class="modal-hint">…</div>')}const p=n==="weekly"?await r.loadWeeklyCupLeaderboard(i.getWeeklyCupPoints(),{passActive:i.hasWeeklyPass(),crowns:i.data.cupCrowns||0}):await r.loadWealthLeaderboard(i.data.totalEarned);if(h!==w||!l||!l.isConnected)return;if(n==="weekly"&&S(p),p.entries.length>0){l.innerHTML=m(p.entries,n);return}if(!p.ok){const B=r.isSessionExpired()?e("sessionExpiredToast"):e("lbLoadError");l.innerHTML=`
        <div class="lb-error-box">
          <div class="modal-hint">${B}</div>
          <button class="btn btn-secondary lb-retry-btn" type="button" data-act="lb-retry">${e("retryBtn")}</button>
        </div>
      `,l.querySelector('[data-act="lb-retry"]')?.addEventListener("click",()=>{g.playClick(),x(n)});return}const _=r.isSessionExpired()?e("sessionExpiredToast"):n==="weekly"?e("lbWeeklyEmpty"):e("leaderboardEmpty");l.innerHTML=`
      <div class="lb-empty-card">
        <div class="lb-empty-ico">${$("trophy","md")}</div>
        <div class="lb-empty-text">${_}</div>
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
  `,n=>{l=n.querySelector(".lb-list"),s=n.querySelector('[data-role="cup-panel"]'),d=n.querySelector('[data-role="cup-league-meta"]'),y=n.querySelector('[data-role="lb-reset-bar"]'),n.querySelectorAll("[data-lb-tab]").forEach(h=>{h.addEventListener("click",()=>{if(c)return;const p=h.dataset.lbTab;!p||p===k||(g.playClick(),k=p,n.querySelectorAll("[data-lb-tab]").forEach(_=>{_.classList.toggle("is-active",_.dataset.lbTab===p)}),x(p))})}),n.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{c||(g.playClick(),t.close())})})}),await x(k)}function Oa(){return ca()}function fe(t){return`
    <div class="shop-task-wrap" data-role="adsgram-task-wrap">
      <adsgram-task
        data-block-id="${H($e)}"
        
        class="adsgram-task-card"
      >
        <span slot="reward" class="adsgram-task-reward">${H(t||e("shopTaskRewardGolden"))}</span>
        <div slot="button" class="btn btn-ad adsgram-task-btn">${H(e("shopTaskGo"))}</div>
        <div slot="claim" class="btn btn-primary adsgram-task-btn">${H(e("shopTaskClaim"))}</div>
        <div slot="done" class="btn btn-secondary adsgram-task-btn">${H(e("shopTaskDone"))}</div>
      </adsgram-task>
    </div>
  `}function be(t,a){const l=t.querySelector('[data-role="adsgram-task-wrap"]'),s=l?.querySelector("adsgram-task");if(!l||!s)return;let d=0;const y=c=>{c&&Pa();const o=l.closest('[data-role="adsgram-task-section"]');o?o.remove():l.remove(),a.onUnavailable?.(),a.onUpdated()};s.addEventListener("reward",()=>{const c=Date.now();if(c-d<1500)return;if(d=c,Ca(),(a.rewardKind??"golden_crate")==="xray_5"){i.refillXray(5),g.playUpgrade(),r.haptic("success"),r.trackEvent("ad_task_reward",{block_id:$e,source:a.source,reward:"xray_5"}),r.reportAdConversion(2),a.onToast(`+${Q(5)}!`),a.onUpdated(),a.onRewarded?.();return}a.skipQueueGolden||i.queueGoldenCrate(1),g.playRarityFanfare("legendary"),r.haptic("success"),r.trackEvent("ad_task_reward",{block_id:$e,source:a.source,reward:"golden_crate"}),r.reportAdConversion(2),a.onToast(`${e("shopTaskToast")} - ${e("goldenShort")}!`),a.onUpdated(),a.onRewarded?.(),a.onGoldenGranted?.()});let k=!1;const w=(c,o)=>{k||(k=!0,r.trackEvent("ad_task_error",{block_id:$e,source:a.source,reason:c.slice(0,32)})),y(o)};s.addEventListener("onBannerNotFound",()=>w("banner_not_found",!0)),s.addEventListener("bannerNotFound",()=>w("banner_not_found",!0)),s.addEventListener("onError",()=>w("sdk_error",!1)),s.addEventListener("error",()=>w("sdk_error",!1)),s.addEventListener("onTooLongSession",()=>w("too_long_session",!1)),s.addEventListener("tooLongSession",()=>w("too_long_session",!1))}function Ja(t,a){const l=(o,f,b,u,m)=>{if(!r.isProductVisibleInShop(o))return"";const S=m?.ownedOverride??r.hasPurchase(o),v=N(o),x=!S&&m?.badge?`<span class="shop-bundle-pill ${m.badgeClass||""}">${H(m.badge)}</span>`:"";return`
      <div class="shop-row ${m?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${m?.featured?"is-bundle":""}">${$(f,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${b}</b>
            ${x}
          </div>
          <div class="shop-desc">${u}</div>
        </div>
        <button class="btn ${S?"btn-secondary btn-disabled":"btn-primary"} iap-price-btn" type="button" data-buy="${o}" ${S?"disabled":""}>
          ${S?`${T("check","sm")} ${m?.ownedLabel||e("purchased")}`:v}
        </button>
      </div>
    `},s=()=>{if(!r.isProductVisibleInShop("customs_safe"))return"";const o=he(i.data),f=Oe(i.data),b=Be(i.data),u=He(o),m=Math.max(0,Math.min(100,Math.round(f/ke*100))),S=e("iapSafeDesc").replace("{xray}",Q(u.xray)).replace("{cup}",Z(u.cupPoints));return`
      <div class="shop-row ${b?"shop-row-bundle":""}">
        <div class="shop-icon ${b?"is-bundle":"is-safe"}">${$("safe","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapSafeTitle")}</b>
            <span class="shop-title-lv">${na(o)}</span>
          </div>
          <div class="shop-desc">${S}</div>
          ${b?"":`
                <div class="safe-charge-row">
                  <div class="safe-charge-bar"><div class="safe-charge-fill" style="width:${m}%"></div></div>
                </div>
              `}
        </div>
        <button
          class="btn ${b?"btn-primary":"btn-secondary btn-disabled"} iap-price-btn"
          type="button"
          data-buy="customs_safe"
          ${b?"":"disabled"}
        >
          ${b?N("customs_safe"):`${f}/${ke}`}
        </button>
      </div>
    `};let d=!1;const y=()=>{const o=r.hasPurchase("pack_starter")?"":l("pack_starter","gift",e("iapPackStarterTitle"),e("iapPackStarterDesc"),{featured:!0,badge:e("iapPackStarterBadge")}),f=i.hasWeeklyPass(),b=[o,s(),l("collector_vault","collectorCrate",e("iapCollectorVaultTitle"),e("iapCollectorVaultDesc").replace("{cup}",Z(Je))),l("weekly_pass","trophy",e("iapWeeklyPassTitle"),e("iapWeeklyPassDesc"),{featured:!1,ownedOverride:f,ownedLabel:e("cupPassActiveBadge")}),l("mythic_vault","crown",e("iapMythicVaultTitle"),e("iapMythicVaultDesc").replace("{cup}",Z(Ze)),{featured:!0})].filter(Boolean).join(""),u=[l("no_ads","noAds",e("iapNoAdsTitle"),e("iapNoAdsDesc")),l("tycoon_bundle","crown",e("iapTycoonBundleTitle"),e("iapTycoonBundleDesc"),{featured:!0,badge:e("iapBundleBadge")})].filter(Boolean).join("");return`
      ${pe(d)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${e("shopSecFreeTask")}</div>
        <div class="shop-list">${fe()}</div>
      </div>
      `:""}
      ${b?`
            <div class="shop-section-label">${e("shopSecQuickPacks")}</div>
            <div class="shop-list">${b}</div>
          `:""}
      ${u?`
            <div class="shop-section-label">${e("shopSecPremium")}</div>
            <div class="shop-list">${u}</div>
          `:""}
    `};let k=null;const w=["pack_starter","customs_safe","collector_vault","weekly_pass","mythic_vault","no_ads","tycoon_bundle"],c=()=>[...w.map(o=>`${o}:${r.isProductVisibleInShop(o)?1:0}:${r.hasPurchase(o)?1:0}:${r.getProductPrice(o)}`),`safe:${Oe(i.data)}:${he(i.data)}`,`pass:${i.hasWeeklyPass()?1:0}`].join("|");t.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${$("shop","lg")} ${e("shopTitle")}</div>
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
  `,o=>{let f=!1,b=c();const u=o.querySelector('[data-role="shop-body"]'),m=()=>{u&&(b=c(),u.innerHTML=y(),x())};k=r.onStoreDataChange(()=>{if(f||!o.isConnected)return;c()!==b&&m()});const S=n=>n==="customs_safe"?!Be(i.data):n==="weekly_pass"?i.hasWeeklyPass():r.hasPurchase(n),v=n=>{f=n,t.setDismissible(!n),o.querySelectorAll(".shop-body button").forEach(h=>{h.dataset.buy?h.disabled=n||S(h.dataset.buy):h.disabled=n})},x=()=>{u&&(u.querySelectorAll("[data-buy]").forEach(n=>{n.addEventListener("click",async()=>{if(f)return;const h=n.dataset.buy;if(S(h))return;v(!0);const p=await r.buyProduct(h,"shop");if(p.ok){const _=J(h,p.orderId);_.granted?(a.onToast(_.toastText),a.onUpdated(),_.grantedGolden?(o.isConnected&&t.close(),a.onGoldenGranted?.()):o.isConnected&&(v(!1),m())):(i.onIapPurchased(),g.playRarityFanfare("legendary"),a.onToast(`${e("purchased")}!`),a.onUpdated(),o.isConnected&&t.close())}else p.sessionExpired?a.onToast(e("sessionExpiredToast")):p.invoiceFailed&&a.onToast(e("invoiceRetryToast")),o.isConnected&&(v(!1),S(h)&&m())})}),be(u,{source:"shop",onUnavailable:()=>{d=!0},onRewarded:()=>{o.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}))};if(x(),o.querySelectorAll('[data-act="close"]').forEach(n=>{n.addEventListener("click",()=>{f||(g.playClick(),t.close())})}),o.querySelectorAll("[data-legal]").forEach(n=>{n.addEventListener("click",h=>{const p=window.Telegram?.WebApp;typeof p?.openLink=="function"&&(h.preventDefault(),p.openLink(n.href))})}),Oa()&&a.devActions){const n=o.querySelector('[data-role="shop-dev-slot"]'),h=a.devActions;n&&ua(()=>pa(()=>import("./devShopPanel-B7kY1Slm.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url)).then(p=>{!p||!n.isConnected||p.mountShopDevPanel(n,t,h,{isBusy:()=>f,setBusy:v,rerenderBody:m})})}},{onClose:()=>{k?.(),k=null}})}function et(t,a){const l=!r.hasPurchase("pack_starter")&&r.isProductVisibleInShop("pack_starter"),s="pack_starter",d=l,y=pe(!1);if(!d&&!y)return!1;const k=N(s),w=e("iapPackStarterTitle"),c=e("iapPackStarterDesc"),o=e("iapPackStarterBadge"),b=d?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${$("gift","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${w}</b>
            <span class="shop-bundle-pill">${H(o)}</span>
          </div>
          <div class="shop-desc">${c}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${k}
        </button>
      </div>
    `:"",u=y?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${d?`<div class="starter-offer-or">${H(e("starterOfferOrFree"))}</div>`:""}
        ${fe()}
      </div>
    `:"";return r.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${d?s:"noiap"}_${y?"task":"notask"}`,location_id:i.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${$("sparkle","lg")} ${e("starterOfferTitle")}</div>
        <div class="starter-offer-sub">${e("starterOfferSub")}</div>
      </div>
      ${b}
      ${u}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
    </div>
  `,m=>{let S=!1;const v=m.querySelector('[data-act="buy-starter"]');v?.addEventListener("click",async()=>{if(S)return;S=!0,t.setDismissible(!1),v.disabled=!0;const x=await r.buyProduct(s,"starter_offer");if(x.ok){const n=J(s,x.orderId);r.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:s,location_id:i.data.currentLocation}),a.onToast(n.toastText),a.onUpdated(),m.isConnected&&t.close(),n.grantedGolden&&a.onGoldenGranted?.()}else x.sessionExpired?a.onToast(e("sessionExpiredToast")):x.invoiceFailed&&a.onToast(e("invoiceRetryToast")),m.isConnected&&(S=!1,r.hasPurchase(s)?t.close():v.disabled=!1)}),be(m,{source:"starter_offer",onUnavailable:()=>{!d&&m.isConnected&&t.close()},onRewarded:()=>{m.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}),m.querySelectorAll('[data-act="close"]').forEach(x=>{x.addEventListener("click",()=>{S||(g.playClick(),t.close())})})},{dismissible:!1}),!0}function at(t,a){if(!pe(!1))return!1;const l=r.isRewardedAvailable();return t.open(`
    <div class="modal-card modal-wide starter-offer-modal golden-event-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${$("gift","lg")} ${e("goldenShort")}</div>
        <div class="starter-offer-sub">${e("goldenModalSub")}</div>
      </div>
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${fe()}
      </div>
      ${l?`<button class="btn btn-ad btn-wide" type="button" data-act="watch-golden-video" hidden>
              ${T("video","sm")} ${e("goldenWatchVideoBtn")}
            </button>`:""}
    </div>
  `,s=>{let d=!1;const y=s.querySelector('[data-act="watch-golden-video"]'),k=s.querySelector('[data-role="adsgram-task-wrap"]');let w=l&&y&&k?window.setTimeout(()=>{w=null,s.isConnected&&k.isConnected&&k.offsetHeight<16&&(y.hidden=!1)},4500):null;const c=()=>{w!==null&&(window.clearTimeout(w),w=null)};y?.addEventListener("click",async()=>{d||(d=!0,c(),g.playClick(),t.close(),await a.onWatchVideo())}),be(s,{source:"golden_modal",skipQueueGolden:!0,onUnavailable:()=>{c(),y&&s.isConnected?y.hidden=!1:s.isConnected&&t.close()},onRewarded:()=>{c(),s.isConnected&&t.close(),a.onTaskCompleted()},onToast:a.onToast,onUpdated:a.onUpdated}),s.querySelectorAll('[data-act="close"]').forEach(o=>{o.addEventListener("click",()=>{d||(c(),g.playClick(),t.close())})})},{dismissible:!0}),!0}function tt(t,a){const l=pe(!1),s=r.isRewardedAvailable(),d=!r.hasPurchase("pack_starter")&&r.isProductVisibleInShop("pack_starter")?"pack_starter":Be(i.data)&&r.isProductVisibleInShop("customs_safe")?"customs_safe":r.isProductVisibleInShop("collector_vault")?"collector_vault":null;if(!l&&!s&&!d)return!1;let y="";if(d==="pack_starter")y=`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${$("gift","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapPackStarterTitle")}</b>
            <span class="shop-bundle-pill">${H(e("iapPackStarterBadge"))}</span>
          </div>
          <div class="shop-desc">${e("iapPackStarterDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-xray-pack">
          ${N("pack_starter")}
        </button>
      </div>
    `;else if(d==="customs_safe"){const o=he(i.data),f=He(o),b=e("iapSafeDesc").replace("{xray}",Q(f.xray)).replace("{cup}",Z(f.cupPoints));y=`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${$("safe","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapSafeTitle")}</b>
            <span class="shop-title-lv">${na(o)}</span>
          </div>
          <div class="shop-desc">${b}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-xray-pack">
          ${N("customs_safe")}
        </button>
      </div>
    `}else d==="collector_vault"&&(y=`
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
    `);const k=l?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${fe(e("shopTaskRewardXray"))}
      </div>
    `:"",w=s?`
      <button class="btn btn-ad btn-wide" type="button" data-act="watch-xray-video"${l?" hidden":""}>
        ${T("video","sm")} ${e("xrayRefillVideoBtn")}
      </button>
    `:"",c=y?`
      ${l||s?`<div class="starter-offer-or" data-role="xray-pack-divider">${H(e("xrayRefillOrPack"))}</div>`:""}
      ${y}
    `:"";return r.trackEvent("milestone_reached",{milestone_id:"xray_refill_shown",target_id:`${l?"task":"notask"}_${d||"noiap"}`,location_id:i.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal xray-refill-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${$("xray","lg")} ${e("xrayRefillTitle")}</div>
        <div class="starter-offer-sub">${e("xrayRefillSub")}</div>
      </div>
      ${k}
      ${w}
      ${c}
    </div>
  `,o=>{let f=!1;const b=o.querySelector('[data-act="watch-xray-video"]'),u=o.querySelector('[data-act="buy-xray-pack"]'),m=o.querySelector('[data-role="adsgram-task-wrap"]');let S=l&&s&&b&&m?window.setTimeout(()=>{S=null,o.isConnected&&m.isConnected&&m.offsetHeight<16&&(b.hidden=!1)},4500):null;const v=()=>{S!==null&&(window.clearTimeout(S),S=null)};b?.addEventListener("click",async()=>{f||(f=!0,v(),g.playClick(),t.close(),await a.onWatchVideo())}),u?.addEventListener("click",async()=>{if(f||!d)return;f=!0,v(),t.setDismissible(!1),u.disabled=!0,b&&(b.disabled=!0);const x=await r.buyProduct(d,"xray_refill");if(x.ok){const n=J(d,x.orderId);r.trackEvent("milestone_reached",{milestone_id:"xray_refill_bought",target_id:d,location_id:i.data.currentLocation}),a.onToast(n.toastText),a.onUpdated(),o.isConnected&&t.close(),n.grantedGolden&&a.onGoldenGranted?.()}else x.sessionExpired?a.onToast(e("sessionExpiredToast")):x.invoiceFailed&&a.onToast(e("invoiceRetryToast")),o.isConnected&&(f=!1,t.setDismissible(!0),u.disabled=!1,b&&(b.disabled=!1))}),be(o,{source:"xray_refill",rewardKind:"xray_5",onUnavailable:()=>{v(),s&&b&&o.isConnected?b.hidden=!1:(o.querySelector('[data-role="xray-pack-divider"]')?.remove(),!d&&o.isConnected&&t.close())},onRewarded:()=>{v(),o.isConnected&&t.close()},onToast:a.onToast,onUpdated:a.onUpdated}),o.querySelectorAll('[data-act="close"]').forEach(x=>{x.addEventListener("click",()=>{f||(v(),g.playClick(),t.close())})})},{dismissible:!0}),!0}function st(t,a){if(!r.isProductVisibleInShop("customs_safe"))return!1;const l=he(i.data),s=He(l);return r.trackEvent("milestone_reached",{milestone_id:"safe_offer_shown",target_id:`lv${l}`,location_id:i.data.currentLocation}),t.open(`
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
  `,d=>{let y=!1;const k=d.querySelector('[data-act="buy-safe"]');k?.addEventListener("click",async()=>{if(y)return;y=!0,t.setDismissible(!1),k.disabled=!0;const w=await r.buyProduct("customs_safe","safe_offer");if(w.ok){const c=J("customs_safe",w.orderId);r.trackEvent("milestone_reached",{milestone_id:"safe_offer_bought",target_id:`lv${l}`,location_id:i.data.currentLocation}),a.onToast(c.toastText),a.onUpdated(),d.isConnected&&t.close(),c.grantedGolden&&a.onGoldenGranted?.()}else w.sessionExpired?a.onToast(e("sessionExpiredToast")):w.invoiceFailed&&a.onToast(e("invoiceRetryToast")),d.isConnected&&(y=!1,t.setDismissible(!0),k.disabled=!1)}),d.querySelectorAll('[data-act="close"]').forEach(w=>{w.addEventListener("click",()=>{y||(g.playClick(),t.close())})})},{dismissible:!1}),!0}function Na(t,a,l){const s=l?.mode??"offer",d=!i.hasWeeklyPass()&&r.isProductVisibleInShop("weekly_pass");if(s==="offer"&&!d)return!1;const y=()=>{const c=Re(i.data),o=Math.max(1,me(i.data)),b=le.filter(u=>c>=u.points).map(u=>{const m=ge(u.index,"gold",i.data);return m?`
          <div class="pass-offer-tier-row">
            <span class="pass-offer-ico">${$(xe(m),"md")}</span>
            <span class="pass-offer-tier-text">${Pe(m)}</span>
            <span class="pass-offer-pts">${$("trophy",14)}<span>${de(u.points)}</span></span>
          </div>
        `:""}).join("");return`
      <div class="modal-card modal-wide offer-visual-modal" role="dialog" aria-modal="true">
        <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
        <div class="offer-hero-badge is-gold">
          ${$("trophy","hero")}
        </div>
        <div class="modal-head-group">
          <div class="modal-title">${e("iapWeeklyPassOfferTitle")}</div>
          <div class="starter-offer-sub">${e("iapWeeklyPassOfferSub").replace("{n}",qe(o))}</div>
        </div>
        <div class="pass-offer-list">${b}</div>
        <div class="modal-actions">
          <button class="btn btn-primary btn-wide iap-price-btn" type="button" data-act="buy-weekly-pass">
            <span>${e("iapWeeklyPassTitle")}</span><span class="iap-btn-cta-price">${N("weekly_pass")}</span>
          </button>
          <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
        </div>
      </div>
    `},k=()=>{const c=Re(i.data),o=Ke(i.data),f=v=>{const x=$(xe(v),22);if(v.coins>0)return`<span class="cup-tile-ico">${x}</span><span class="cup-tile-val is-coins">${R(v.coins)}</span>`;if(v.collectorCrates>0)return`<span class="cup-tile-ico">${x}</span><span class="cup-tile-val">${ye(v.collectorCrates)}</span>`;const n=v.happyHourMin>0?`<span class="cup-tile-sub">${e("happyHourShort")}</span>`:"";return`<span class="cup-tile-ico">${x}</span><span class="cup-tile-val">${Q(v.xray)}</span>${n}`},b=(v,x)=>{const n=ge(v,x,i.data);if(!n)return"";const h=Le(i.data,v,x),p=ne(i.data,v,x),_=["cup-ladder-tile",x==="gold"?"is-gold":"is-free",h?"is-claimed":"",p?"is-ready":""].filter(Boolean).join(" "),B=`
        <div class="cup-tile-body">
          ${f(n)}
        </div>
        ${p?`<span class="cup-tile-cta">${e("claimBtn")}</span>`:""}
      `;return p?`<button class="${_}" type="button" data-claim-cup="${v}:${x}">${B}</button>`:`<div class="${_}">${B}</div>`},u=le.find(v=>c<v.points)?.index??-1,m=le.map(v=>{const x=c>=v.points,n=Le(i.data,v.index,"free"),h=Le(i.data,v.index,"gold"),p=ne(i.data,v.index,"free"),_=ne(i.data,v.index,"gold"),B=p||_,U=x&&!B&&n&&(!o||h),F=v.index===u,V=["cup-ladder-pts",B?"is-ready":U?"is-done":F?"is-next":""].filter(Boolean).join(" ");return`
        <div class="cup-ladder-row ${x?"is-reached":""}">
          <div class="${V}">${de(v.points)}</div>
          ${b(v.index,"free")}
          ${b(v.index,"gold")}
        </div>
      `}).join(""),S=!o&&r.isProductVisibleInShop("weekly_pass")?`
        <button class="btn btn-primary btn-wide iap-price-btn" type="button" data-act="buy-weekly-pass">
          <span>${e("iapWeeklyPassTitle")}</span><span class="iap-btn-cta-price">${N("weekly_pass")}</span>
        </button>
      `:o?`<div class="cup-pass-active">${$("check",15)}<span>${e("cupPassActiveLine")}</span></div>`:"";return`
      <div class="cup-ladder">
        <div class="cup-ladder-head">
          <span class="cup-ladder-col-lbl">${e("cupColLabel")}</span>
          <span class="cup-ladder-col-lbl">${e("cupFreeRow")}</span>
          <span class="cup-ladder-col-lbl is-gold">${e("cupGoldRow")}</span>
        </div>
        ${m}
      </div>
      ${S?`<div class="cup-all-footer">${S}</div>`:""}
    `};if(s==="offer"){const c=Math.max(1,me(i.data));r.trackEvent("milestone_reached",{milestone_id:"weekly_pass_offer_shown",target_id:`ready_${c}`,location_id:i.data.currentLocation})}const w=s==="offer"?y():`
        <div class="modal-card modal-wide offer-visual-modal cup-all-modal has-scroll-body" role="dialog" aria-modal="true">
          <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
          <div class="lb-modal-head">
            <div class="modal-title">${$("trophy","lg")} ${e("cupAllRewardsTitle")}</div>
          </div>
          <div class="modal-scroll-body" data-role="cup-all-body">
            ${k()}
          </div>
        </div>
      `;return t.open(w,c=>{let o=!1;const f=()=>{o||(g.playClick(),l?.onBackToLeaderboard?l.onBackToLeaderboard():t.close())},b=()=>{const u=c.querySelector('[data-act="buy-weekly-pass"]');u?.addEventListener("click",async()=>{if(o||i.hasWeeklyPass())return;o=!0,t.setDismissible(!1),u.disabled=!0;const m=await r.buyProduct("weekly_pass",s==="offer"?"weekly_pass_offer":"leaderboard");if(m.ok){const S=J("weekly_pass",m.orderId);if(s==="offer"){const v=Math.max(1,me(i.data));r.trackEvent("milestone_reached",{milestone_id:"weekly_pass_offer_bought",target_id:`ready_${v}`,location_id:i.data.currentLocation})}if(a.onToast(S.toastText),a.onUpdated(),o=!1,t.setDismissible(!0),s==="all_rewards"){const v=c.querySelector('[data-role="cup-all-body"]');v&&v.isConnected&&(v.innerHTML=k(),b())}else c.isConnected&&t.close()}else m.sessionExpired?a.onToast(e("sessionExpiredToast")):m.invoiceFailed&&a.onToast(e("invoiceRetryToast")),c.isConnected&&(o=!1,t.setDismissible(!0),u.disabled=!1)}),c.querySelectorAll("[data-claim-cup]").forEach(m=>{m.addEventListener("click",()=>{if(o)return;const[S,v]=(m.dataset.claimCup||"").split(":"),x=Number(S);if(!Number.isInteger(x)||v!=="free"&&v!=="gold")return;const n=i.claimWeeklyCupTier(x,v);if(!n)return;r.haptic("success"),a.onToast(De(n)),a.onUpdated(),n.collectorCrates>0&&a.onGoldenGranted?.();const h=c.querySelector('[data-role="cup-all-body"]');h&&h.isConnected&&(h.innerHTML=k(),b())})})};b(),c.querySelectorAll('[data-act="close"]').forEach(u=>{u.addEventListener("click",f)})},{dismissible:s==="all_rewards"}),!0}function lt(t,a,l,s,d){const y=ce[a.rarity],k=!s&&l.cityId==="tokyo"&&!i.data.unlockedLocations.includes("akihabara"),w=!s&&!l.cityId&&a.rarity==="common"&&ka(i.data.currentLocation).order>=3,c=k?"museumHintTokyo":w?"museumHintCommonLondon":a.rarity==="common"?"museumHintCommon":a.rarity==="rare"||a.rarity==="epic"?"museumHintMid":"museumHintHigh",o=e("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${y.color}; --rar-glow:${y.glow}; --hall-color:${l.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${$(l.icon,"sm")}
        <span>${j(l.name)}</span>
      </div>

      <div class="exhibit-stage ${s?"is-owned":"is-locked"} ${a.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${ga(a,{size:118})}</div>
      </div>

      <div class="exhibit-title">${s?j(a.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${y.darkText?"rar-dark":""}" style="background:${y.color}">${j(y.name)}</span>
      </div>

      ${s?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${e("estValue")}: <b>${R(a.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${o}</div>
            </div>
            ${Fe()?`<div class="exhibit-share-row">
                    <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                      ${T("share","sm")} ${e("tgShareBtn")}${ue()?` +${A}`:""}
                    </button>
                    <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                      ${T("sparkle","sm")} ${e("tgStoryBtn")}
                    </button>
                  </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                    ${T("share","sm")} ${e("tgShareBtn")}${ue()?` (+${A} ${e("xrayScan")})`:""}
                  </button>`}
          `:`<div class="exhibit-hint-box">${e(c)}</div>`}
    </div>
  `,f=>{if(s){const b=f.querySelector('[data-act="tg-share-exhibit"]'),u=f.querySelector('[data-act="tg-story-exhibit"]'),m=()=>{b&&(b.innerHTML=`${T("share","sm")} ${e("tgShareBtn")}`)};b?.addEventListener("click",()=>{g.playClick(),Se(Aa(W(),j(a.name),j(y.name),R(a.baseValue)))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${a.rarity}`,location_id:i.data.currentLocation}),ee()&&(i.refillXray(A),g.playUpgrade(),d?.(`+${A} ${e("xrayScan")}!`,"xray"),m()))}),u?.addEventListener("click",()=>{g.playClick(),Ue(sa(W(),j(a.name),j(y.name),R(a.baseValue)),e("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${a.rarity}`,location_id:i.data.currentLocation}),ee()&&(i.refillXray(A),g.playUpgrade(),d?.(`+${A} ${e("xrayScan")}!`,"xray"),m()))})}f.querySelectorAll('[data-act="close"]').forEach(b=>{b.addEventListener("click",()=>{g.playClick(),t.close()})})})}function it(t){g.playRarityFanfare("mythic"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tokyo_city_unlocked",target_id:"akihabara",location_id:"akihabara"}),t.open(`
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
  `,a=>{a.querySelectorAll('[data-act="close"]').forEach(l=>{l.addEventListener("click",()=>{g.playClick(),t.close()})})})}function ot(t,a){r.trackEvent("milestone_reached",{milestone_id:"home_nudge_shown",target_id:"legendary_find",location_id:i.data.currentLocation}),t.open(`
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
  `,l=>{let s=!1;l.querySelector('[data-act="add-home"]')?.addEventListener("click",()=>{if(s)return;s=!0,g.playClick(),ta(()=>{Me()&&(i.refillXray(re),g.playUpgrade(),r.haptic("success"),a.onToast(e("tgHomeAddedToast")),a.onUpdated()),r.trackEvent("milestone_reached",{milestone_id:"home_nudge_added",target_id:"legendary_find",location_id:i.data.currentLocation}),l.isConnected&&t.close()})?window.setTimeout(()=>{s=!1},1500):(s=!1,l.isConnected&&t.close())}),l.querySelectorAll('[data-act="close"]').forEach(d=>{d.addEventListener("click",()=>{g.playClick(),t.close()})})},{onClose:()=>ea()})}export{Oa as isDevToolsEnabled,st as showCustomsSafeModal,Ia as showDailyModal,Ka as showDailyParcelResultModal,Za as showDuelInviteModal,za as showDuelResultModal,at as showGoldenEventModal,ot as showHomeScreenNudgeModal,Ga as showLeaderboardModal,lt as showMuseumExhibitModal,Qa as showOfflineModal,Ja as showShopModal,et as showStarterOfferModal,it as showTokyoWelcomeModal,Na as showWeeklyPassModal,tt as showXrayRefillModal};
