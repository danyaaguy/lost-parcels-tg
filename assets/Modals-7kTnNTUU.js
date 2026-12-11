const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./devShopPanel-BDjMeP5U.js","./bootstrapGame-N6zokUfK.js","./index-D_TLHui7.js","./telegramShare-DFbhPpZf.js","./bootstrapGame-DGe3mCsV.css"])))=>i.map(i=>d[i]);
import{b as na,p as r,l as ra,_ as da}from"./index-D_TLHui7.js";import{g as Te,s as o,C as be,t as e,u as $,a as ce,b as k,D as Ue,c as ca,d as ua,e as pa,f as ya,p as Xe,h as M,i as T,j as Ce,k as ba,l as je,m as Pe,n as fa,o as va,q as ne,R as re,r as ma,v as X,w as $a,x as O,y as ye,z as Ye,A as ha,B as ka,E as ga,T as Ee,F as wa,G as Ie,H as We,I as Le,W as te,J as fe,K as Qe,L as _e,M as le,N as xa,O as Sa,P as Ca,Q as _a,S as Ta,U as Ze,V as Ea,X as La,Y as Oe,Z as Ba,_ as Ma,$ as Ra,a0 as qa}from"./bootstrapGame-N6zokUfK.js";import{d as Ke,e as De,f as A,g as de,h as ze,o as Ae,j as Q,k as oe,l as Je,m as he,n as Pa,p as ea,a as Ge,b as Da,q as Be,i as Aa,s as Ha}from"./telegramShare-DFbhPpZf.js";function H(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ve(t,a=!1){return t.map(l=>{const s=re[l];return`<span class="rar-tag ${a?"is-compact":""} ${s.darkText?"rar-dark":""}" style="background:${s.color}">${X(s.name)}</span>`}).join("")}function aa(t){const a=re[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${a.color}" aria-hidden="true"></i><b>${X(a.name)}</b></span>`}function Z(t){const a=r.getProductPriceInfo(t);return a?.currencyCode==="XTR"&&a.value?`<span>${H(a.value)}</span>${$("tgStar",19,"iap-star-ico")}`:H(a?.label||r.getProductPrice(t))}function ta(t,a,l,s){const d=t.querySelector('[data-act="tg-remind"]');d?.addEventListener("click",async()=>{if(s?.())return;d.disabled=!0,k.playClick();const y=await r.requestBotReminders();t.isConnected&&(y?(o.refillXray(1),k.playUpgrade(),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:a,location_id:o.data.currentLocation}),l(e("tgRemindEnabledToast")),d.remove()):d.disabled=!1)})}function Ya(t,a,l,s){const d=r.isRewardedAvailable();t.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${$("ruble","hero")}</div>
      <div class="modal-head-group">
        <div class="modal-title">${e("offlineTitle")}</div>
        <div class="modal-desc">${e("offlineDesc")}</div>
      </div>
      <div class="modal-big-amount">+${M(a)}</div>
      <div class="modal-actions">
        ${d?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${T("video","sm")} ${e("collectDoubleAd")} (+${M(a*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${e("collectNormal")}
        </button>
      </div>
    </div>
  `,y=>{let g=!1;const x=Array.from(y.querySelectorAll("button")),p=n=>{x.forEach(b=>{b.disabled=n})};y.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{g||o.pendingOfflineCoins<=0||(g=!0,p(!0),o.claimOfflineCoins(1),k.playCoins(),t.close(),l())}),y.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(g||o.pendingOfflineCoins<=0)return;g=!0,p(!0);const n=await r.showRewardedVideo("offline_double");if(y.isConnected){if(o.pendingOfflineCoins<=0){t.close();return}n?(o.claimOfflineCoins(2),k.playRarityFanfare("epic"),t.close(),l()):(g=!1,p(!1),s?.(e("adUnavailable")))}})},{dismissible:!1})}function Ve(t){const a="#2B1B12",l="#FFF394",s="#FFE44D",d="#FFAD14",y="#DF8708",g="#FFFDF6",x=(b,m,c,f,S=!1)=>{const v=c*.72,C=f?Math.max(2,c*.14):Math.max(1.8,c*.12),i=S?d:s,h=S?"#EA930C":d,u=c/16,_=f?`<path d="M${(b+3.4*u).toFixed(1)} ${(m-3*u).toFixed(1)} A${(4.4*u).toFixed(1)} ${(4.4*u).toFixed(1)} 0 1 0 ${(b+3.4*u).toFixed(1)} ${(m+3*u).toFixed(1)} M${b.toFixed(1)} ${(m-5.8*u).toFixed(1)} V${(m+5.8*u).toFixed(1)}" fill="none" stroke="${a}" stroke-width="${(2.3*u).toFixed(1)}"/>`:"";return`
      <circle cx="${b}" cy="${(m+C).toFixed(1)}" r="${c}" fill="${y}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${b}" cy="${m}" r="${c}" fill="${i}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${b}" cy="${m}" r="${v.toFixed(1)}" fill="${h}"/>
      <path d="M${(b-c*.62).toFixed(1)} ${(m-c*.34).toFixed(1)} A${(c*.72).toFixed(1)} ${(c*.72).toFixed(1)} 0 0 1 ${(b+c*.25).toFixed(1)} ${(m-c*.68).toFixed(1)}" fill="none" stroke="${g}" stroke-width="2.2" opacity="0.88"/>
      ${_}
    `},p=(b,m,c,f,S,v=!1)=>{const C=(b-c).toFixed(1),i=(b+c).toFixed(1),h=(m+S).toFixed(1),u=m.toFixed(1),_=`M${C} ${u} V${h} A${c} ${f} 0 0 0 ${i} ${h} V${u} Z`,B=`M${(b+c*.25).toFixed(1)} ${u} V${(m+S+f*.968).toFixed(1)} A${c} ${f} 0 0 0 ${i} ${h} V${u} Z`,U=`M${(b-c*.68).toFixed(1)} ${(m+f*.62).toFixed(1)} V${(m+S+f*.62).toFixed(1)}`,F=v?`
        <ellipse cx="${b}" cy="${u}" rx="${(c*.64).toFixed(1)}" ry="${(f*.56).toFixed(1)}" fill="${d}"/>
        <path d="M${(b-c*.56).toFixed(1)} ${(m-f*.2).toFixed(1)} Q${b} ${(m-f*.78).toFixed(1)} ${(b+c*.44).toFixed(1)} ${(m-f*.26).toFixed(1)}" fill="none" stroke="${g}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${_}" fill="${d}"/>
      <path d="${B}" fill="${y}" opacity="0.72"/>
      <path d="${U}" stroke="${l}" stroke-width="3" opacity="0.7"/>
      <path d="${_}" fill="none" stroke="${a}" stroke-width="2.4"/>
      <ellipse cx="${b}" cy="${u}" rx="${c}" ry="${f}" fill="${s}" stroke="${a}" stroke-width="2.4"/>
      ${F}
    `};let n="";switch(t){case 1:n=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${x(32,27,17,!0,!1)}
      `;break;case 2:n=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${x(40.5,23,13.5,!1,!0)}
        ${x(23.5,30,15.2,!0,!1)}
      `;break;case 3:n=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${p(32,37.5,16,6.2,5.5,!1)}
        ${p(33.2,29.5,16,6.2,5.5,!1)}
        ${p(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:n=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${p(41,38.5,13,5.1,4.8,!1)}
        ${p(41.8,31.5,13,5.1,4.8,!1)}
        ${p(40.5,24.5,13,5.1,4.8,!1)}
        ${p(41.2,17.5,13,5.1,4.8,!0)}
        ${p(22.5,40,12.8,5,4.8,!1)}
        ${p(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:n=`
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
      `;break;case 6:n=`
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
      `;break;default:return n=`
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
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${g}" stroke="${a}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${n}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${n}</g></svg>`}function Ne(){const t=new Date,a=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+1,0,0,0),l=Math.max(0,Math.floor((a-t.getTime())/1e3)),s=String(Math.floor(l/3600)).padStart(2,"0"),d=String(Math.floor(l%3600/60)).padStart(2,"0"),y=String(l%60).padStart(2,"0");return`${s}:${d}:${y}`}function Fa(t,a,l,s,d,y){const g=o.canClaimDaily(),x=o.data.dailyStreak%Ue.length,p=g?x:-1,n=Ue.map((w,q)=>ca(q,o.data)),b=n[x],m=ua(),c=pa(),f=ya(),S=Xe(),v=w=>g?w<x:x===0?!0:w<x,C=(w,q)=>{const P=v(q),N=q===p;return`
      <div
        class="daily-cell ${P?"claimed":""} ${N?"today":""}"
        ${N?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          <span>${N?e("dailyTodayTag"):`${e("dayLabel")} ${w.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${Ve(w.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${M(w.coins)}</div>
          <div class="daily-xray-chip">${T("xray","xs")} <span>+${w.xrayCharges}</span></div>
        </div>
      </div>
    `},i=n.slice(0,6).map(C).join(""),h=n[6],u=v(6),_=p===6,B=`
    <div
      class="daily-cell day7 ${u?"claimed":""} ${_?"today":""}"
      ${_?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${Ve(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${e("dayLabel")} 7</span>
          ${_?`<span class="daily-grand-pill">${e("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${M(h.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item">${T("xray","xs")} +${h.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${T("parcel","xs")} ${e("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `,U={open_parcels:"dqOpenParcels",clean_items:"dqCleanItems",sell_items:"dqSellItems"};let F=!1,W=!1,z=!1;const J=()=>o.data.parcelsOpened>=2&&!ha()&&ne(W);let j=y?.initialTab??(!g&&(Ce()||J())?"tasks":"rewards");const E=()=>{const w=xa(o.data),q=w.quests.map(D=>{const pe=Math.max(0,Math.min(100,Math.round(D.progress/D.target*100))),ee=D.done&&!D.claimed;return`
          <div class="dq-card${ee?" is-ready":""}${D.claimed?" is-claimed":""}">
            <div class="dq-main">
              <div class="dq-head">
                <span class="dq-title">${e(U[D.id])}</span>
                <span class="dq-count">${D.progress}/${D.target}</span>
              </div>
              <div class="dq-bar-track"><div class="dq-bar-fill" style="width:${pe}%"></div></div>
              <div class="dq-rewards">
                ${D.rewardXray>0?`<span class="dq-reward-chip">${T("xray","xs")} +${D.rewardXray}</span>`:""}
                <span class="dq-reward-chip is-coin">+${M(D.rewardCoins)}</span>
              </div>
            </div>
            <div class="dq-cta">
              ${D.claimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${T("check","xs")} ${e("dqDoneLabel")}</button>`:`<button class="btn ${ee?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest="${D.id}" ${ee?"":"disabled"}>${e("dqClaimShort")}</button>`}
            </div>
          </div>
        `}).join(""),P=Math.round(w.claimedCount/w.totalCount*100),N=`
      <div class="dq-card dq-bonus-card${w.bonusReady?" is-ready":""}${w.bonusClaimed?" is-claimed":""}">
        <div class="dq-main">
          <div class="dq-head">
            <span class="dq-title">${e("dqBonusTitle")}</span>
            <span class="dq-count">${w.claimedCount}/${w.totalCount}</span>
          </div>
          <div class="dq-bar-track"><div class="dq-bar-fill is-gold" style="width:${P}%"></div></div>
          <div class="dq-rewards">
            <span class="dq-reward-chip">${T("xray","xs")} +${w.bonusXray}</span>
            <span class="dq-reward-chip is-coin">+${M(w.bonusCoins)}</span>
          </div>
        </div>
        <div class="dq-cta">
          ${w.bonusClaimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${T("check","xs")} ${e("dqDoneLabel")}</button>`:`<button class="btn ${w.bonusReady?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest-bonus="1" ${w.bonusReady?"":"disabled"}>${e("dqClaimShort")}</button>`}
        </div>
      </div>
    `;return`
      <div class="shop-section-label">${e("dailyQuestsSecTitle")}</div>
      <div class="dq-list">${q}${N}</div>
    `},G=()=>{const w=de(),q=!Aa(),P=!F&&Ge()?`
        <div class="shop-row" data-role="tg-home-row">
          <div class="shop-icon">${$("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgHomeTitle")}</b>
              ${q?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${oe} ${T("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${q?e("tgHomeDescBonus"):e("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${T("star","sm")} ${e("tgHomeBtn")}</button>
        </div>
        `:"",N=`
      <div class="shop-row">
        <div class="shop-icon">${$("share","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("tgShareInviteTitle")}</b>
            ${w?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${A} ${T("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-invite-desc">${w?e("tgShareInviteDescBonus"):e("tgShareInviteDesc")}</div>
        </div>
        <button class="btn btn-tg-share" type="button" data-act="tg-invite">${T("share","sm")} ${e("tgShareBtn")}</button>
      </div>
    `,D=De()?`
      <div class="shop-row">
        <div class="shop-icon">${$("sparkle","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("tgStoryTitle")}</b>
            ${w?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#7C4DFF">+${A} ${T("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-story-desc">${w?e("tgStoryDescBonus"):e("tgStoryDesc")}</div>
        </div>
        <button class="btn btn-tg-story" type="button" data-act="tg-story">${T("sparkle","sm")} ${e("tgStoryBtn")}</button>
      </div>
      `:"";return`
      <div class="shop-section-label">${e("shopSecBonuses")}</div>
      <div class="shop-list">${P}${N}${D}</div>
    `},we=g||!c,la=Ce()||J();t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${$("gift","lg")} ${e("dailyTitle")}</div>
        <div class="modal-seg-tabs" role="tablist">
          <button class="modal-seg-tab${j==="rewards"?" is-active":""}" type="button" role="tab" data-daily-tab="rewards">
            <span>${e("dailyTabRewards")}</span>
            <span class="tab-dot" data-tab-dot="rewards" style="display:${we?"block":"none"}"></span>
          </button>
          <button class="modal-seg-tab${j==="tasks"?" is-active":""}" type="button" role="tab" data-daily-tab="tasks">
            <span>${e("dailyTabTasks")}</span>
            <span class="tab-dot" data-tab-dot="tasks" style="display:${la?"block":"none"}"></span>
          </button>
        </div>
      </div>
      <div class="modal-scroll-body">
      <div class="daily-tab-panel" data-daily-panel="rewards" style="display:${j==="rewards"?"flex":"none"}">
      <div class="daily-grid">
        ${i}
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
                  <div class="daily-challenge-rarities" aria-label="${H(c.rarities.join(", "))}">
                    ${ve(c.rarities,!0)}
                  </div>
                  <div class="daily-challenge-meta">
                    <span>${e("dailyBoxTomorrowHint")} #${S.num}</span> ${aa(S.topRarity)}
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
                  <span>${e("dailyBoxTitle")} #${m}</span>
                  ${f.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${e("dailyBoxStreakBadge")} ${f.current}${e("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">
                  ${e("dailyBoxStreakHint").replace("{cup}",me(Ze)).replace("{d}",String(ba)).replace("{xray}",K(qa))}
                </div>
              </div>
              <button class="btn btn-tg-home" type="button" data-act="daily-box-open">${e("dailyBoxOpenBtn")}</button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${g?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${T("check","md")} ${e("claimBtn")} ${M(b.coins)}
              </button>
              ${r.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${T("video","sm")} ${e("collectDoubleAd")} (${M(b.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${e("claimedToday")}</div>
                <div class="daily-countdown-row">
                  <span>${e("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${Ne()}</b>
                </div>
              </div>
            `}
        ${r.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${T("clock","sm")} ${e("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
      <div class="daily-tab-panel" data-daily-panel="tasks" style="display:${j==="tasks"?"flex":"none"}"></div>
      </div>
    </div>
  `,w=>{let q=!1;const P=w.querySelector('[data-daily-panel="tasks"]'),N=w.querySelector('[data-daily-panel="rewards"]'),D=()=>{const L=w.querySelector('[data-tab-dot="tasks"]');L&&(L.style.display=Ce()||J()?"block":"none")},pe=()=>{if(!P||z)return;z=!0,y?.onTasksViewed?.();const L=ne(W)?`
            <div class="shop-task-section" data-role="adsgram-task-section">
              <div class="shop-section-label">${e("shopSecFreeTask")}</div>
              <div class="shop-list">${ke()}</div>
            </div>
          `:"";P.innerHTML=`
          ${L}
          <div class="dq-section" data-role="dq-section">${E()}</div>
          <div class="dq-social-section">${G()}</div>
        `;const R=()=>{const I=P.querySelector('[data-role="dq-section"]');I&&(I.querySelectorAll("[data-claim-quest]").forEach(V=>{V.addEventListener("click",()=>{if(q)return;const se=V.dataset.claimQuest;if(!se)return;const Y=Sa(se,o.data);Y&&(o.addMoney(Y.coins),Y.xray>0&&o.refillXray(Y.xray),o.saveNow(!0),k.playRarityFanfare("rare"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:se,location_id:o.data.currentLocation}),l(Y.xray>0?`+${M(Y.coins)} • +${Y.xray} ${e("xrayScan")}`:`+${M(Y.coins)}`),y?.onUpdated?.(),I.innerHTML=E(),R(),D())})}),I.querySelector("[data-claim-quest-bonus]")?.addEventListener("click",()=>{if(q)return;const V=Ca(o.data);V&&(o.addMoney(V.coins),o.refillXray(V.xray),o.saveNow(!0),k.playRarityFanfare("legendary"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:"all_bonus",location_id:o.data.currentLocation}),l(`+${M(V.coins)} • +${V.xray} ${e("xrayScan")}`),y?.onUpdated?.(),I.innerHTML=E(),R(),D())}))};R(),ge(P,{source:"daily_tasks",onUnavailable:()=>{W=!0,D()},onRewarded:()=>{D(),y?.onUpdated?.(),w.isConnected&&t.close()},onGoldenGranted:a,onToast:l,onUpdated:()=>{y?.onUpdated?.(),D()}});const ae=()=>{P.querySelectorAll('[data-role="tg-share-pill"]').forEach(se=>se.remove());const I=P.querySelector('[data-role="tg-invite-desc"]');I&&(I.textContent=e("tgShareInviteDesc"));const V=P.querySelector('[data-role="tg-story-desc"]');V&&(V.textContent=e("tgStoryDesc"))};P.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{q||(k.playClick(),he(Ha(O()))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"tasks_invite",location_id:o.data.currentLocation}),Q()&&(o.refillXray(A),k.playUpgrade(),l(`+${A} ${e("xrayScan")}!`),y?.onUpdated?.(),ae())))}),P.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{q||(k.playClick(),Ae(ea(O()),e("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"tasks_story",location_id:o.data.currentLocation}),Q()&&(o.refillXray(A),k.playUpgrade(),l(`+${A} ${e("xrayScan")}!`),y?.onUpdated?.(),ae())))}),P.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(q)return;k.playClick(),Je(()=>{F=!0,r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:o.data.currentLocation}),Be()&&(o.refillXray(oe),k.playUpgrade(),l(e("tgHomeAddedToast")),y?.onUpdated?.()),P.isConnected&&P.querySelector('[data-role="tg-home-row"]')?.remove()})&&r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:o.data.currentLocation})}),Ge()&&Da(I=>{(I==="unsupported"||I==="added")&&(F=!0,I==="added"&&Be()&&(o.refillXray(oe),k.playUpgrade(),l(e("tgHomeAddedToast")),y?.onUpdated?.()),P.isConnected&&P.querySelector('[data-role="tg-home-row"]')?.remove())})};let ee=!1;const He=()=>{ee||(ee=!0,ka.trackTabOpened("tasks",o.data.parcelsOpened))},oa=L=>{q||(j=L,w.querySelectorAll("[data-daily-tab]").forEach(R=>{R.classList.toggle("is-active",R.dataset.dailyTab===L)}),N&&(N.style.display=L==="rewards"?"flex":"none"),P&&(P.style.display=L==="tasks"?"flex":"none"),L==="tasks"&&(He(),pe()))};w.querySelectorAll("[data-daily-tab]").forEach(L=>{L.addEventListener("click",()=>{const R=L.dataset.dailyTab;!R||R===j||(k.playClick(),oa(R))})}),j==="tasks"&&(He(),pe());const ia=Array.from(w.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),xe=L=>{t.setDismissible(!L),ia.forEach(R=>{R instanceof HTMLButtonElement?R.disabled=L:R.setAttribute("aria-disabled",L?"true":"false")})},Fe=L=>{const R=o.claimDaily(L);R&&(l(`+${M(R.coins)} • +${R.xrayCharges} ${e("xrayScan")}`),t.close(),R.freeGolden&&a())};w.querySelectorAll('[data-act="claim"]').forEach(L=>{const R=()=>{q||(q=!0,xe(!0),Fe(1))};L.addEventListener("click",R),L.tagName!=="BUTTON"&&L.addEventListener("keydown",ae=>{(ae.key==="Enter"||ae.key===" ")&&(ae.preventDefault(),R())})}),w.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(q)return;q=!0,xe(!0);const L=await r.showRewardedVideo("daily_double");if(!w.isConnected){if(L){const R=o.claimDaily(2);R&&(l(`+${M(R.coins)} • +${R.xrayCharges} ${e("xrayScan")}`),R.freeGolden&&a())}return}L?Fe(2):(q=!1,xe(!1),l(e("adUnavailable")))}),w.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{q||(k.playClick(),t.close(),s?.())}),w.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{c&&(k.playClick(),sa(c,l))}),ta(w,"daily_modal",l,()=>q),w.querySelectorAll('[data-act="close"]').forEach(L=>{L.addEventListener("click",()=>{q||(k.playClick(),t.close())})});const Se=w.querySelector('[data-role="daily-timer"]');if(Se){const L=window.setInterval(()=>{if(!Se.isConnected){window.clearInterval(L);return}if(o.canClaimDaily()){window.clearInterval(L),Fa(t,a,l,s,d,y);return}Se.textContent=Ne()},1e3)}},{onClose:()=>Ke()})}function sa(t,a){const l=M(t.totalValue),s=je(O(),t,l),d=t.totalValue>0?Pe(`d${t.num}`,t.totalValue):ze;return he(s,d)?(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:o.data.currentLocation}),Q()?(o.refillXray(A),k.playUpgrade(),a(`+${A} ${e("xrayScan")}!`),!0):!1):!1}function Ua(t,a){const l=M(t.totalValue),s=ga(O(),t,l),d=Pe(t.seed,Math.max(1,t.totalValue));return he(s,d)?(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:o.data.currentLocation}),Q()?(o.refillXray(A),k.playUpgrade(),a(`+${A} ${e("xrayScan")}!`),!0):!1):!1}function Qa(t,a,l){const s=M(a.totalValue),d=De(),y=Xe(a.date);t.open(`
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
          ${ve(a.rarities)}
        </div>
        <div class="daily-result-tomorrow">
          <span>${e("dailyBoxTomorrowHint")} #${y.num}</span> ${aa(y.topRarity)}
        </div>
      </div>
      <div class="modal-desc daily-result-sub">${e("dailyBoxResultSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${T("share","sm")} ${e("duelShareBtn")}${de()?` (+${A} ${e("xrayScan")})`:""}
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
    `,g=>{const x=g.querySelector('[data-act="share-daily"]'),p=()=>{x&&(x.innerHTML=`${T("share","sm")} ${e("duelShareBtn")}`)};x?.addEventListener("click",()=>{k.playClick(),sa(a,l)&&p()}),g.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{k.playClick();const n=je(O(),a,s).replace(/\n/g," | "),b=a.totalValue>0?Pe(`d${a.num}`,a.totalValue):ze;Ae(n,e("tgStoryWidgetName"),b)&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${a.num}`,location_id:o.data.currentLocation}),Q()&&(o.refillXray(A),k.playUpgrade(),l(`+${A} ${e("xrayScan")}!`),p()))}),ta(g,"daily_result",l),g.querySelectorAll('[data-act="close"]').forEach(n=>{n.addEventListener("click",()=>{k.playClick(),t.close()})})})}function Za(t,a,l){const s=a.dailyNum?`${e("dailyBoxTitle")} #${a.dailyNum}`:"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-title">${$("trophy","lg")} ${e("duelInviteTitle")}</div>
      ${s?`<div class="daily-streak-pill">${H(s)}</div>`:""}
      <div class="daily-result-card">
        <div class="duel-score-label">${e("duelInviteTarget")}</div>
        <div class="daily-result-total">${M(a.targetScore)}</div>
      </div>
      <div class="modal-desc daily-result-sub">${e("duelInviteSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${T("parcel","md")} ${e("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,d=>{d.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{k.playClick(),t.close(),l()}),d.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{k.playClick(),t.close()})})})}function Ka(t,a,l,s){const d=a.outcome==="win"?e("duelResultWinTitle"):a.outcome==="tie"?e("duelResultTieTitle"):a.outcome==="loss"?e("duelResultLossTitle"):e("duelResultNewTitle"),y=fa()>0,g=a.diff>0?"+":a.diff<0?"-":"",x=a.outcome==="win"?"is-win":a.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-title">${$("trophy","lg")} ${d}</div>
      ${a.outcome==="win"?`<div class="daily-streak-pill">${e("duelResultWinBonus")} +${va} ${e("xrayScan")}</div>`:""}
      ${a.targetScore>0?`
            <div class="daily-result-card">
              <div class="daily-result-rarities" aria-label="${H(a.rarities.join(", "))}">
                ${ve(a.rarities)}
              </div>
              <div class="duel-score-grid">
                <div class="duel-score-box ${a.outcome==="win"?"is-win":""}">
                  <div class="duel-score-label">${e("duelResultYou")}</div>
                  <div class="duel-score-val">${M(a.totalValue)}</div>
                </div>
                <div class="duel-score-box ${a.outcome==="loss"?"is-win":""}">
                  <div class="duel-score-label">${e("duelResultFriend")}</div>
                  <div class="duel-score-val">${M(a.targetScore)}</div>
                </div>
              </div>
              <div class="duel-diff-pill ${x}">${g}${M(Math.abs(a.diff))}</div>
            </div>
          `:`
            <div class="daily-result-card">
              <div class="daily-result-total">${M(a.totalValue)}</div>
              <div class="daily-result-rarities" aria-label="${H(a.rarities.join(", "))}">
                ${ve(a.rarities)}
              </div>
            </div>
            <div class="modal-desc daily-result-sub">${e("duelResultNewSub")}</div>
          `}
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${T("share","sm")} ${e("duelShareBtn")}${de()?` (+${A} ${e("xrayScan")})`:""}
        </button>
        ${y?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${e("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,p=>{const n=p.querySelector('[data-act="share-duel"]');n?.addEventListener("click",()=>{k.playClick(),Ua(a,s)&&n&&(n.innerHTML=`${T("share","sm")} ${e("duelShareBtn")}`)}),p.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{k.playClick(),t.close(),l()}),p.querySelectorAll('[data-act="close"]').forEach(b=>{b.addEventListener("click",()=>{k.playClick(),t.close()})})})}function Ia(){const t=Ea(),a=Math.max(1,Math.floor(t/36e5)),l=Math.floor(a/24),s=a%24;return l>0?`${l}${e("dayShortSuffix")} ${s}${e("hourShortSuffix")}`:`${s}${e("hourShortSuffix")}`}function ue(t){const a=Math.max(1,Math.floor(t)),l=O();if(l==="ru"){const s=a%100,d=a%10,y=s>=11&&s<=14?"коллекционных ящиков":d===1?"коллекционный ящик":d>=2&&d<=4?"коллекционных ящика":"коллекционных ящиков";return`${a} ${y}`}return l==="ko"?`${e("collectorCrateShort")} ${a}개`:`${a} ${e("collectorCrateShort")}`}function ie(t){const a=Math.max(0,Math.round(t));return a<1e3?String(a):String(a).replace(/\B(?=(\d{3})+(?!\d))/g," ")}function me(t){const a=Math.max(0,Math.floor(t));if(O()==="ru"){const l=a%100,s=a%10,d=l>=11&&l<=14?"кубков":s===1?"кубок":s>=2&&s<=4?"кубка":"кубков";return`${a} ${d}`}return O()==="ko"?`${e("cupToLabel")} ${a}`:`${a} ${e("cupToLabel")}`}function $e(t){return t.collectorCrates>0?"collectorCrate":t.xray>0?"xray":"ruble"}function Me(t){const a=[];return t.collectorCrates>0&&a.push(ue(t.collectorCrates)),t.coins>0&&a.push(M(t.coins)),t.xray>0&&a.push(K(t.xray)),t.happyHourMin>0&&a.push(e("happyHourShort")),a.join(", ")}function Wa(t){return`${e("levelShort").replace(/\.+$/,"")}. ${t}`}function Re(t){const a=Math.max(0,Math.floor(t));if(O()==="ru"){const l=a%100,s=a%10,d=l>=11&&l<=14?"наград":s===1?"награду":s>=2&&s<=4?"награды":"наград";return`${a} ${d}`}return String(a)}function K(t){const a=Math.max(0,Math.floor(t));if(O()==="ru"){const l=a%100,s=a%10,d=l>=11&&l<=14?"рентгенов":s===1?"рентген":s>=2&&s<=4?"рентгена":"рентгенов";return`${a} ${d}`}return e("xrayCountLabel").replace("{n}",String(a))}function qe(t){const a=[];return t.collectorCrates>0&&a.push(ue(t.collectorCrates)),t.coins>0&&a.push(`+${M(t.coins)}`),t.xray>0&&a.push(K(t.xray)),t.happyHourMin>0&&a.push(e("happyHourShort")),a.length>0?`${e("cupTierClaimedToast")} ${a.join(", ")}`:e("cupTierClaimedToast")}async function Oa(t,a={}){let l=null,s=null,d=null,y=null,g="weekly",x=0,p=!1,n=!1,b=a.prevCupResult??null,m={bracketNo:1,bracketCount:0,bracketCap:20};const c=()=>{const i=Le(o.data),h=Qe(o.data),u=ye(o.data),_=_a(o.data),B=te.filter(E=>i>=E.points).length;let U="";if(Ie(o.data,b)&&b){const E=Ta(b.rank,o.data),G=[];E&&(E.collectorCrates>0&&G.push(ue(E.collectorCrates)),E.xray>0&&G.push(K(E.xray)),E.coins>0&&G.push(M(E.coins))),U=`
        <div class="cup-prev-banner">
          <div class="cup-prev-ico">${$(b.rank===1?"crown":"trophy","lg")}</div>
          <div class="cup-prev-info">
            <b>${e("cupPrevResultTitle").replace("{rank}",String(b.rank))}</b>
            <span>${G.length>0?G.join(", "):e("cupPrevResultSub")}</span>
          </div>
          <button class="btn btn-primary cup-prev-claim-btn" type="button" data-act="claim-prev-cup">${e("dqClaimShort")}</button>
        </div>
      `}const F=[];for(const E of te)le(o.data,E.index,"free")&&F.push({tierIndex:E.index,track:"free"}),le(o.data,E.index,"gold")&&F.push({tierIndex:E.index,track:"gold"});let W="";if(F.length>0){const E=F[0],G=fe(E.tierIndex,E.track,o.data);if(G){const we=F.length>1?`<span>${e("cupReadyMoreLabel").replace("{n}",Re(F.length))}</span>`:"";W=`
          <div class="cup-reward-row is-ready">
            <div class="cup-reward-ico">${$($e(G),"md")}</div>
            <div class="cup-reward-info">
              <b>${Me(G)}</b>
              ${we}
            </div>
            <button class="btn btn-primary cup-claim-btn" type="button" data-claim-cup="${E.tierIndex}:${E.track}">
              ${e("claimBtn")}
            </button>
          </div>
        `}}else if(_.nextTier){const E=fe(_.nextTier.index,"free",o.data);W=`
        <div class="cup-reward-row">
          <div class="cup-reward-ico">${$(E?$e(E):"collectorCrate","md")}</div>
          <div class="cup-reward-info">
            <span>${e("cupNextPrizeLabel")}</span>
            <b>${E?Me(E):""}</b>
          </div>
          <button class="btn btn-secondary btn-disabled cup-claim-btn" type="button" disabled>${e("claimBtn")}</button>
        </div>
      `}else W=`
        <div class="cup-reward-row is-done">
          <div class="cup-reward-ico is-done">${$("check","md")}</div>
          <div class="cup-reward-info"><b>${h?e("cupAllDone"):e("cupAllFreeDone")}</b></div>
        </div>
      `;const z=n?`
        <div class="cup-rules-box">
          <div class="cup-rules-title">${e("cupRulesTitle")}</div>
          <div class="cup-rules-grid">
            ${["common","rare","epic","legendary","mythic"].map(E=>`
                  <div class="cup-rule-item">
                    <span class="cup-rule-dot" style="background:${re[E].color}"></span>
                    <span class="cup-rule-name">${X(re[E].name)}</span>
                    <b>+${Ra[E]}</b>
                  </div>
                `).join("")}
            <div class="cup-rule-item">
              <span class="cup-rule-dot is-daily"></span>
              <span class="cup-rule-name">${e("dailyBoxTitle")}</span>
              <b>+${Ze}</b>
            </div>
          </div>
          <div class="cup-rules-note">${e("cupRulesPassNote")}</div>
        </div>
      `:"",j=!h&&r.isProductVisibleInShop("weekly_pass")?`
            <div class="cup-pass-bar">
              <div class="cup-pass-info">
                <b>${e("iapWeeklyPassTitle")}</b>
                <span>${u>0?e("cupPassReadySub").replace("{n}",Re(u)):e("cupPassCtaSub")}</span>
              </div>
              <button class="btn btn-primary cup-pass-btn iap-price-btn" type="button" data-act="buy-cup-pass">
                ${Z("weekly_pass")}
              </button>
            </div>
          `:"";return`
      ${U}
      <div class="cup-summary-card">
        <div class="cup-summary-head">
          <div class="cup-track-left">
            <span class="cup-stage-title">${e("cupStageLabel").replace("{cur}",String(B)).replace("{max}",String(te.length))}</span>
            ${h?`<span class="cup-pass-tag">${e("iapWeeklyPassBadge")}</span>`:""}
            <button
              class="cup-info-btn ${n?"is-open":""}"
              type="button"
              data-act="toggle-cup-rules"
              aria-label="${H(e("cupRulesTitle"))}"
              aria-expanded="${n?"true":"false"}"
            >i</button>
          </div>
          <button class="cup-all-btn" type="button" data-act="open-cup-rewards">
            <span>${e("cupAllRewardsBtn")}</span><span aria-hidden="true">›</span>
          </button>
        </div>
        ${z}
        <div class="cup-summary-prog-row">
          <div class="cup-bar-track"><div class="cup-bar-fill" style="width:${_.pct}%"></div></div>
          <span class="cup-prog-val">${ie(i)} / ${ie(_.target)}</span>
        </div>
        ${W}
        ${j}
      </div>
    `},f=(i,h)=>i.map((u,_)=>{const B=u.isPlayer&&u.name==="YOU"?e("playerYou"):u.name||e("playerGuest"),U=H(B),F=_>0?i[_-1].rank:0,W=F>0&&u.rank>F+1?'<div class="lb-divider">• • •</div>':"",z=u.rank===1?" rank-1":u.rank===2?" rank-2":u.rank===3?" rank-3":"",J=h==="weekly"?`<span class="lb-score">${$("trophy",15)}<span>${ie(u.score)}</span></span>`:`<span class="lb-score">${$("ruble",15)}<span>${La(u.score)}</span></span>`;return`${W}
            <div class="lb-row${z}${u.isPlayer?" me":""}">
              <span class="lb-rank">#${u.rank}</span>
              <span class="lb-name">${U}</span>
              ${J}
            </div>
          `}).join(""),S=i=>{if(!d)return;if(g!=="weekly"||!i||i.entries.length===0){d.style.display="none";return}const h=i.bracketNo||m.bracketNo||1,u=i.bracketCap||m.bracketCap||20,_=i.bracketCount??i.entries.length??m.bracketCount;m={bracketNo:h,bracketCount:_,bracketCap:u},d.style.display="block",d.textContent=e("cupLeagueMeta").replace("{n}",String(h)).replace("{cur}",String(Math.max(1,_))).replace("{cap}",String(u))},v=()=>{s&&(s.querySelectorAll("[data-claim-cup]").forEach(i=>{i.addEventListener("click",()=>{if(p)return;const[h,u]=(i.dataset.claimCup||"").split(":"),_=Number(h);if(!Number.isInteger(_)||u!=="free"&&u!=="gold")return;const B=o.claimWeeklyCupTier(_,u);B&&(r.haptic("success"),a.onToast?.(qe(B)),a.onUpdated?.(),s&&s.isConnected&&(s.innerHTML=c(),v()),B.collectorCrates>0&&a.onGoldenGranted?.())})}),s.querySelector('[data-act="claim-prev-cup"]')?.addEventListener("click",()=>{if(p||!b)return;const i=o.claimPrevWeeklyCupPayout(b);i&&(b=null,r.haptic("success"),a.onToast?.(qe(i)),a.onPrevCupClaimed?.(),a.onUpdated?.(),s&&s.isConnected&&(s.innerHTML=c(),v()),i.collectorCrates>0&&a.onGoldenGranted?.())}),s.querySelector('[data-act="toggle-cup-rules"]')?.addEventListener("click",()=>{p||(k.playClick(),n=!n,s&&s.isConnected&&(s.innerHTML=c(),v()))}),s.querySelector('[data-act="open-cup-rewards"]')?.addEventListener("click",()=>{p||(k.playClick(),Va(t,{onToast:i=>a.onToast?.(i),onUpdated:()=>a.onUpdated?.(),onGoldenGranted:a.onGoldenGranted},{mode:"all_rewards",onBackToLeaderboard:()=>{Oa(t,a)}}))}),s.querySelectorAll('[data-act="buy-cup-pass"]').forEach(i=>{i.addEventListener("click",async()=>{if(p||o.hasWeeklyPass())return;p=!0,t.setDismissible(!1),i.disabled=!0;const h=await r.buyProduct("weekly_pass","leaderboard");if(p=!1,t.setDismissible(!0),h.ok){const u=ce("weekly_pass",h.orderId);u.toastText&&a.onToast?.(u.toastText),a.onUpdated?.(),s&&s.isConnected&&(s.innerHTML=c(),v()),C("weekly")}else h.sessionExpired&&a.onToast?.(e("sessionExpiredToast")),i.isConnected&&(i.disabled=!1)})}))},C=async i=>{const h=++x;if(s&&(s.style.display=i==="weekly"?"flex":"none",i==="weekly"&&(s.innerHTML=c(),v())),y&&(y.style.display=i==="weekly"?"flex":"none",i==="weekly"&&(y.innerHTML=`${T("clock","xs")} <span>${e("lbWeeklyResetIn")} <b>${H(Ia())}</b></span>`)),i==="weekly"){const B=r.getCachedWeeklyCupLeaderboardSync();S(B),l&&(B&&B.entries.length>0?l.innerHTML=f(B.entries,"weekly"):l.innerHTML='<div class="modal-hint">…</div>'),b||r.getPrevCupResult().then(U=>{!U||!s||!s.isConnected||g!=="weekly"||Ie(o.data,U)&&(b=U,s.innerHTML=c(),v())})}else{S(null);const B=r.getCachedWealthLeaderboardSync();l&&(B&&B.length>0?l.innerHTML=f(B,"all"):l.innerHTML='<div class="modal-hint">…</div>')}const u=i==="weekly"?await r.loadWeeklyCupLeaderboard(o.getWeeklyCupPoints(),{passActive:o.hasWeeklyPass(),crowns:o.data.cupCrowns||0}):await r.loadWealthLeaderboard(o.data.totalEarned);if(h!==x||!l||!l.isConnected)return;if(i==="weekly"&&S(u),u.entries.length>0){l.innerHTML=f(u.entries,i);return}if(!u.ok){const B=r.isSessionExpired()?e("sessionExpiredToast"):e("lbLoadError");l.innerHTML=`
        <div class="lb-error-box">
          <div class="modal-hint">${B}</div>
          <button class="btn btn-secondary lb-retry-btn" type="button" data-act="lb-retry">${e("retryBtn")}</button>
        </div>
      `,l.querySelector('[data-act="lb-retry"]')?.addEventListener("click",()=>{k.playClick(),C(i)});return}const _=r.isSessionExpired()?e("sessionExpiredToast"):i==="weekly"?e("lbWeeklyEmpty"):e("leaderboardEmpty");l.innerHTML=`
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
  `,i=>{l=i.querySelector(".lb-list"),s=i.querySelector('[data-role="cup-panel"]'),d=i.querySelector('[data-role="cup-league-meta"]'),y=i.querySelector('[data-role="lb-reset-bar"]'),i.querySelectorAll("[data-lb-tab]").forEach(h=>{h.addEventListener("click",()=>{if(p)return;const u=h.dataset.lbTab;!u||u===g||(k.playClick(),g=u,i.querySelectorAll("[data-lb-tab]").forEach(_=>{_.classList.toggle("is-active",_.dataset.lbTab===u)}),C(u))})}),i.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{p||(k.playClick(),t.close())})})}),await C(g)}function Ga(){return na()}function ke(){return`
    <div class="shop-task-wrap" data-role="adsgram-task-wrap">
      <adsgram-task
        data-block-id="${H(Ee)}"
        
        class="adsgram-task-card"
      >
        <span slot="reward" class="adsgram-task-reward">${H(e("shopTaskRewardGolden"))}</span>
        <div slot="button" class="btn btn-ad adsgram-task-btn">${H(e("shopTaskGo"))}</div>
        <div slot="claim" class="btn btn-primary adsgram-task-btn">${H(e("shopTaskClaim"))}</div>
        <div slot="done" class="btn btn-secondary adsgram-task-btn">${H(e("shopTaskDone"))}</div>
      </adsgram-task>
    </div>
  `}function ge(t,a){const l=t.querySelector('[data-role="adsgram-task-wrap"]'),s=l?.querySelector("adsgram-task");if(!l||!s)return;let d=0;const y=p=>{p&&Ma();const n=l.closest('[data-role="adsgram-task-section"]');n?n.remove():l.remove(),a.onUnavailable?.(),a.onUpdated()};s.addEventListener("reward",()=>{const p=Date.now();p-d<1500||(d=p,wa(),a.skipQueueGolden||o.queueGoldenCrate(1),k.playRarityFanfare("legendary"),r.haptic("success"),r.trackEvent("ad_task_reward",{block_id:Ee,source:a.source,reward:"golden_crate"}),r.reportAdConversion(2),a.onToast(`${e("shopTaskToast")} - ${e("goldenShort")}!`),a.onUpdated(),a.onRewarded?.(),a.onGoldenGranted?.())});let g=!1;const x=(p,n)=>{g||(g=!0,r.trackEvent("ad_task_error",{block_id:Ee,source:a.source,reason:p.slice(0,32)})),y(n)};s.addEventListener("onBannerNotFound",()=>x("banner_not_found",!0)),s.addEventListener("bannerNotFound",()=>x("banner_not_found",!0)),s.addEventListener("onError",()=>x("sdk_error",!1)),s.addEventListener("error",()=>x("sdk_error",!1)),s.addEventListener("onTooLongSession",()=>x("too_long_session",!1)),s.addEventListener("tooLongSession",()=>x("too_long_session",!1))}function za(t,a){const l=(n,b,m,c,f)=>{if(!r.isProductVisibleInShop(n))return"";const S=f?.ownedOverride??r.hasPurchase(n),v=Z(n),C=!S&&f?.badge?`<span class="shop-bundle-pill ${f.badgeClass||""}">${H(f.badge)}</span>`:"";return`
      <div class="shop-row ${f?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${f?.featured?"is-bundle":""}">${$(b,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${m}</b>
            ${C}
          </div>
          <div class="shop-desc">${c}</div>
        </div>
        <button class="btn ${S?"btn-secondary btn-disabled":"btn-primary"} iap-price-btn" type="button" data-buy="${n}" ${S?"disabled":""}>
          ${S?`${T("check","sm")} ${f?.ownedLabel||e("purchased")}`:v}
        </button>
      </div>
    `},s=()=>{if(!r.isProductVisibleInShop("customs_safe"))return"";const n=Te(o.data),b=We(o.data),m=Oe(o.data),c=Ye(n),f=Math.max(0,Math.min(100,Math.round(b/be*100))),S=e("iapSafeDesc").replace("{xray}",K(c.xray)).replace("{cup}",me(c.cupPoints));return`
      <div class="shop-row ${m?"shop-row-bundle":""}">
        <div class="shop-icon ${m?"is-bundle":"is-safe"}">${$("safe","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapSafeTitle")}</b>
            <span class="shop-title-lv">${Wa(n)}</span>
          </div>
          <div class="shop-desc">${S}</div>
          ${m?"":`
                <div class="safe-charge-row">
                  <div class="safe-charge-bar"><div class="safe-charge-fill" style="width:${f}%"></div></div>
                </div>
              `}
        </div>
        <button
          class="btn ${m?"btn-primary":"btn-secondary btn-disabled"} iap-price-btn"
          type="button"
          data-buy="customs_safe"
          ${m?"":"disabled"}
        >
          ${m?Z("customs_safe"):`${b}/${be}`}
        </button>
      </div>
    `};let d=!1;const y=()=>{const n=r.hasPurchase("pack_starter")?"":l("pack_starter","gift",e("iapPackStarterTitle"),e("iapPackStarterDesc"),{featured:!0,badge:e("iapPackStarterBadge")}),b=o.hasWeeklyPass(),m=[n,s(),l("collector_vault","collectorCrate",e("iapCollectorVaultTitle"),e("iapCollectorVaultDesc").replace("{cup}",me(Ba))),l("weekly_pass","trophy",e("iapWeeklyPassTitle"),e("iapWeeklyPassDesc"),{featured:!1,ownedOverride:b,ownedLabel:e("cupPassActiveBadge")})].filter(Boolean).join(""),c=[l("no_ads","noAds",e("iapNoAdsTitle"),e("iapNoAdsDesc")),l("tycoon_bundle","crown",e("iapTycoonBundleTitle"),e("iapTycoonBundleDesc"),{featured:!0,badge:e("iapBundleBadge")})].filter(Boolean).join("");return`
      ${ne(d)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${e("shopSecFreeTask")}</div>
        <div class="shop-list">${ke()}</div>
      </div>
      `:""}
      ${m?`
            <div class="shop-section-label">${e("shopSecQuickPacks")}</div>
            <div class="shop-list">${m}</div>
          `:""}
      ${c?`
            <div class="shop-section-label">${e("shopSecPremium")}</div>
            <div class="shop-list">${c}</div>
          `:""}
    `};let g=null;const x=["pack_starter","customs_safe","collector_vault","weekly_pass","no_ads","tycoon_bundle"],p=()=>[...x.map(n=>`${n}:${r.isProductVisibleInShop(n)?1:0}:${r.hasPurchase(n)?1:0}:${r.getProductPrice(n)}`),`safe:${We(o.data)}:${Te(o.data)}`,`pass:${o.hasWeeklyPass()?1:0}`].join("|");t.open(`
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
  `,n=>{let b=!1,m=p();const c=n.querySelector('[data-role="shop-body"]'),f=()=>{c&&(m=p(),c.innerHTML=y(),C())};g=r.onStoreDataChange(()=>{if(b||!n.isConnected)return;p()!==m&&f()});const S=i=>i==="customs_safe"?!Oe(o.data):i==="weekly_pass"?o.hasWeeklyPass():r.hasPurchase(i),v=i=>{b=i,t.setDismissible(!i),n.querySelectorAll(".shop-body button").forEach(h=>{h.dataset.buy?h.disabled=i||S(h.dataset.buy):h.disabled=i})},C=()=>{c&&(c.querySelectorAll("[data-buy]").forEach(i=>{i.addEventListener("click",async()=>{if(b)return;const h=i.dataset.buy;if(S(h))return;v(!0);const u=await r.buyProduct(h,"shop");if(u.ok){const _=ce(h,u.orderId);_.granted?(a.onToast(_.toastText),a.onUpdated(),_.grantedGolden?(n.isConnected&&t.close(),a.onGoldenGranted?.()):n.isConnected&&(v(!1),f())):(o.onIapPurchased(),k.playRarityFanfare("legendary"),a.onToast(`${e("purchased")}!`),a.onUpdated(),n.isConnected&&t.close())}else u.sessionExpired&&a.onToast(e("sessionExpiredToast")),n.isConnected&&(v(!1),S(h)&&f())})}),ge(c,{source:"shop",onUnavailable:()=>{d=!0},onRewarded:()=>{n.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}))};if(C(),n.querySelectorAll('[data-act="close"]').forEach(i=>{i.addEventListener("click",()=>{b||(k.playClick(),t.close())})}),n.querySelectorAll("[data-legal]").forEach(i=>{i.addEventListener("click",h=>{const u=window.Telegram?.WebApp;typeof u?.openLink=="function"&&(h.preventDefault(),u.openLink(i.href))})}),Ga()&&a.devActions){const i=n.querySelector('[data-role="shop-dev-slot"]'),h=a.devActions;i&&ra(()=>da(()=>import("./devShopPanel-BDjMeP5U.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url)).then(u=>{!u||!i.isConnected||u.mountShopDevPanel(i,t,h,{isBusy:()=>b,setBusy:v,rerenderBody:f})})}},{onClose:()=>{g?.(),g=null}})}function Ja(t,a){const l=!r.hasPurchase("pack_starter")&&r.isProductVisibleInShop("pack_starter"),s="pack_starter",d=l,y=ne(!1);if(!d&&!y)return!1;const g=Z(s),x=e("iapPackStarterTitle"),p=e("iapPackStarterDesc"),n=e("iapPackStarterBadge"),m=d?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${$("gift","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${x}</b>
            <span class="shop-bundle-pill">${H(n)}</span>
          </div>
          <div class="shop-desc">${p}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${g}
        </button>
      </div>
    `:"",c=y?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${d?`<div class="starter-offer-or">${H(e("starterOfferOrFree"))}</div>`:""}
        ${ke()}
      </div>
    `:"";return r.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${d?s:"noiap"}_${y?"task":"notask"}`,location_id:o.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${$("sparkle","lg")} ${e("starterOfferTitle")}</div>
        <div class="starter-offer-sub">${e("starterOfferSub")}</div>
      </div>
      ${m}
      ${c}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
    </div>
  `,f=>{let S=!1;const v=f.querySelector('[data-act="buy-starter"]');v?.addEventListener("click",async()=>{if(S)return;S=!0,t.setDismissible(!1),v.disabled=!0;const C=await r.buyProduct(s,"starter_offer");if(C.ok){const i=ce(s,C.orderId);r.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:s,location_id:o.data.currentLocation}),a.onToast(i.toastText),a.onUpdated(),f.isConnected&&t.close(),i.grantedGolden&&a.onGoldenGranted?.()}else C.sessionExpired&&a.onToast(e("sessionExpiredToast")),f.isConnected&&(S=!1,r.hasPurchase(s)?t.close():v.disabled=!1)}),ge(f,{source:"starter_offer",onUnavailable:()=>{!d&&f.isConnected&&t.close()},onRewarded:()=>{f.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}),f.querySelectorAll('[data-act="close"]').forEach(C=>{C.addEventListener("click",()=>{S||(k.playClick(),t.close())})})},{dismissible:!1}),!0}function et(t,a){return ne(!1)?(t.open(`
    <div class="modal-card modal-wide starter-offer-modal golden-event-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${$("gift","lg")} ${e("goldenShort")}</div>
        <div class="starter-offer-sub">${e("goldenModalSub")}</div>
      </div>
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${ke()}
        <div class="starter-offer-or">${H(e("goldenModalOrVideo"))}</div>
      </div>
      <button class="btn btn-ad btn-wide" type="button" data-act="watch-golden-video">
        ${T("video","sm")} ${e("goldenWatchVideoBtn")}
      </button>
    </div>
  `,l=>{let s=!1;l.querySelector('[data-act="watch-golden-video"]')?.addEventListener("click",async()=>{s||(s=!0,k.playClick(),t.close(),await a.onWatchVideo())}),ge(l,{source:"golden_modal",skipQueueGolden:!0,onRewarded:()=>{l.isConnected&&t.close(),a.onTaskCompleted()},onToast:a.onToast,onUpdated:a.onUpdated}),l.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{s||(k.playClick(),t.close())})})},{dismissible:!0}),!0):!1}function at(t,a){if(!r.isProductVisibleInShop("customs_safe"))return!1;const l=Te(o.data),s=Ye(l);return r.trackEvent("milestone_reached",{milestone_id:"safe_offer_shown",target_id:`lv${l}`,location_id:o.data.currentLocation}),t.open(`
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
        <span class="safe-meter-val">${be}/${be}</span>
      </div>
      <div class="offer-loot-grid">
        <div class="offer-loot-chip">${$("collectorCrate","md")}<span>${ue(1)}</span></div>
        <div class="offer-loot-chip">${$("xray","md")}<span>${K(s.xray)}</span></div>
        <div class="offer-loot-chip">${$("ruble","md")}<span>${e("happyHourShort")}</span></div>
        <div class="offer-loot-chip">${$("trophy","md")}<span>${me(s.cupPoints)}</span></div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-primary btn-wide iap-price-btn" type="button" data-act="buy-safe">
          <span>${e("safeCrackBtn")}</span><span class="iap-btn-cta-price">${Z("customs_safe")}</span>
        </button>
        <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
      </div>
    </div>
  `,d=>{let y=!1;const g=d.querySelector('[data-act="buy-safe"]');g?.addEventListener("click",async()=>{if(y)return;y=!0,t.setDismissible(!1),g.disabled=!0;const x=await r.buyProduct("customs_safe","safe_offer");if(x.ok){const p=ce("customs_safe",x.orderId);r.trackEvent("milestone_reached",{milestone_id:"safe_offer_bought",target_id:`lv${l}`,location_id:o.data.currentLocation}),a.onToast(p.toastText),a.onUpdated(),d.isConnected&&t.close(),p.grantedGolden&&a.onGoldenGranted?.()}else x.sessionExpired&&a.onToast(e("sessionExpiredToast")),d.isConnected&&(y=!1,t.setDismissible(!0),g.disabled=!1)}),d.querySelectorAll('[data-act="close"]').forEach(x=>{x.addEventListener("click",()=>{y||(k.playClick(),t.close())})})},{dismissible:!1}),!0}function Va(t,a,l){const s=l?.mode??"offer",d=!o.hasWeeklyPass()&&r.isProductVisibleInShop("weekly_pass");if(s==="offer"&&!d)return!1;const y=()=>{const p=Le(o.data),n=Math.max(1,ye(o.data)),m=te.filter(c=>p>=c.points).map(c=>{const f=fe(c.index,"gold",o.data);return f?`
          <div class="pass-offer-tier-row">
            <span class="pass-offer-ico">${$($e(f),"md")}</span>
            <span class="pass-offer-tier-text">${Me(f)}</span>
            <span class="pass-offer-pts">${$("trophy",14)}<span>${ie(c.points)}</span></span>
          </div>
        `:""}).join("");return`
      <div class="modal-card modal-wide offer-visual-modal" role="dialog" aria-modal="true">
        <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
        <div class="offer-hero-badge is-gold">
          ${$("trophy","hero")}
        </div>
        <div class="modal-head-group">
          <div class="modal-title">${e("iapWeeklyPassOfferTitle")}</div>
          <div class="starter-offer-sub">${e("iapWeeklyPassOfferSub").replace("{n}",Re(n))}</div>
        </div>
        <div class="pass-offer-list">${m}</div>
        <div class="modal-actions">
          <button class="btn btn-primary btn-wide iap-price-btn" type="button" data-act="buy-weekly-pass">
            <span>${e("iapWeeklyPassTitle")}</span><span class="iap-btn-cta-price">${Z("weekly_pass")}</span>
          </button>
          <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
        </div>
      </div>
    `},g=()=>{const p=Le(o.data),n=Qe(o.data),b=v=>{const C=$($e(v),22);if(v.coins>0)return`<span class="cup-tile-ico">${C}</span><span class="cup-tile-val is-coins">${M(v.coins)}</span>`;if(v.collectorCrates>0)return`<span class="cup-tile-ico">${C}</span><span class="cup-tile-val">${ue(v.collectorCrates)}</span>`;const i=v.happyHourMin>0?`<span class="cup-tile-sub">${e("happyHourShort")}</span>`:"";return`<span class="cup-tile-ico">${C}</span><span class="cup-tile-val">${K(v.xray)}</span>${i}`},m=(v,C)=>{const i=fe(v,C,o.data);if(!i)return"";const h=_e(o.data,v,C),u=le(o.data,v,C),_=["cup-ladder-tile",C==="gold"?"is-gold":"is-free",h?"is-claimed":"",u?"is-ready":""].filter(Boolean).join(" "),B=`
        <div class="cup-tile-body">
          ${b(i)}
        </div>
        ${u?`<span class="cup-tile-cta">${e("claimBtn")}</span>`:""}
      `;return u?`<button class="${_}" type="button" data-claim-cup="${v}:${C}">${B}</button>`:`<div class="${_}">${B}</div>`},c=te.find(v=>p<v.points)?.index??-1,f=te.map(v=>{const C=p>=v.points,i=_e(o.data,v.index,"free"),h=_e(o.data,v.index,"gold"),u=le(o.data,v.index,"free"),_=le(o.data,v.index,"gold"),B=u||_,U=C&&!B&&i&&(!n||h),F=v.index===c,W=["cup-ladder-pts",B?"is-ready":U?"is-done":F?"is-next":""].filter(Boolean).join(" ");return`
        <div class="cup-ladder-row ${C?"is-reached":""}">
          <div class="${W}">${ie(v.points)}</div>
          ${m(v.index,"free")}
          ${m(v.index,"gold")}
        </div>
      `}).join(""),S=!n&&r.isProductVisibleInShop("weekly_pass")?`
        <button class="btn btn-primary btn-wide iap-price-btn" type="button" data-act="buy-weekly-pass">
          <span>${e("iapWeeklyPassTitle")}</span><span class="iap-btn-cta-price">${Z("weekly_pass")}</span>
        </button>
      `:n?`<div class="cup-pass-active">${$("check",15)}<span>${e("cupPassActiveLine")}</span></div>`:"";return`
      <div class="cup-ladder">
        <div class="cup-ladder-head">
          <span class="cup-ladder-col-lbl">${e("cupColLabel")}</span>
          <span class="cup-ladder-col-lbl">${e("cupFreeRow")}</span>
          <span class="cup-ladder-col-lbl is-gold">${e("cupGoldRow")}</span>
        </div>
        ${f}
      </div>
      ${S?`<div class="cup-all-footer">${S}</div>`:""}
    `};if(s==="offer"){const p=Math.max(1,ye(o.data));r.trackEvent("milestone_reached",{milestone_id:"weekly_pass_offer_shown",target_id:`ready_${p}`,location_id:o.data.currentLocation})}const x=s==="offer"?y():`
        <div class="modal-card modal-wide offer-visual-modal cup-all-modal has-scroll-body" role="dialog" aria-modal="true">
          <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
          <div class="lb-modal-head">
            <div class="modal-title">${$("trophy","lg")} ${e("cupAllRewardsTitle")}</div>
          </div>
          <div class="modal-scroll-body" data-role="cup-all-body">
            ${g()}
          </div>
        </div>
      `;return t.open(x,p=>{let n=!1;const b=()=>{n||(k.playClick(),l?.onBackToLeaderboard?l.onBackToLeaderboard():t.close())},m=()=>{const c=p.querySelector('[data-act="buy-weekly-pass"]');c?.addEventListener("click",async()=>{if(n||o.hasWeeklyPass())return;n=!0,t.setDismissible(!1),c.disabled=!0;const f=await r.buyProduct("weekly_pass",s==="offer"?"weekly_pass_offer":"leaderboard");if(f.ok){const S=ce("weekly_pass",f.orderId);if(s==="offer"){const v=Math.max(1,ye(o.data));r.trackEvent("milestone_reached",{milestone_id:"weekly_pass_offer_bought",target_id:`ready_${v}`,location_id:o.data.currentLocation})}if(a.onToast(S.toastText),a.onUpdated(),n=!1,t.setDismissible(!0),s==="all_rewards"){const v=p.querySelector('[data-role="cup-all-body"]');v&&v.isConnected&&(v.innerHTML=g(),m())}else p.isConnected&&t.close()}else f.sessionExpired&&a.onToast(e("sessionExpiredToast")),p.isConnected&&(n=!1,t.setDismissible(!0),c.disabled=!1)}),p.querySelectorAll("[data-claim-cup]").forEach(f=>{f.addEventListener("click",()=>{if(n)return;const[S,v]=(f.dataset.claimCup||"").split(":"),C=Number(S);if(!Number.isInteger(C)||v!=="free"&&v!=="gold")return;const i=o.claimWeeklyCupTier(C,v);if(!i)return;r.haptic("success"),a.onToast(qe(i)),a.onUpdated(),i.collectorCrates>0&&a.onGoldenGranted?.();const h=p.querySelector('[data-role="cup-all-body"]');h&&h.isConnected&&(h.innerHTML=g(),m())})})};m(),p.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",b)})},{dismissible:s==="all_rewards"}),!0}function tt(t,a,l,s,d){const y=re[a.rarity],g=!s&&l.cityId==="tokyo"&&!o.data.unlockedLocations.includes("akihabara"),x=!s&&!l.cityId&&a.rarity==="common"&&ma(o.data.currentLocation).order>=3,p=g?"museumHintTokyo":x?"museumHintCommonLondon":a.rarity==="common"?"museumHintCommon":a.rarity==="rare"||a.rarity==="epic"?"museumHintMid":"museumHintHigh",n=e("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${y.color}; --rar-glow:${y.glow}; --hall-color:${l.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${$(l.icon,"sm")}
        <span>${X(l.name)}</span>
      </div>

      <div class="exhibit-stage ${s?"is-owned":"is-locked"} ${a.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${$a(a,{size:118})}</div>
      </div>

      <div class="exhibit-title">${s?X(a.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${y.darkText?"rar-dark":""}" style="background:${y.color}">${X(y.name)}</span>
      </div>

      ${s?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${e("estValue")}: <b>${M(a.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${n}</div>
            </div>
            ${De()?`<div class="exhibit-share-row">
                    <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                      ${T("share","sm")} ${e("tgShareBtn")}${de()?` +${A}`:""}
                    </button>
                    <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                      ${T("sparkle","sm")} ${e("tgStoryBtn")}
                    </button>
                  </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                    ${T("share","sm")} ${e("tgShareBtn")}${de()?` (+${A} ${e("xrayScan")})`:""}
                  </button>`}
          `:`<div class="exhibit-hint-box">${e(p)}</div>`}
    </div>
  `,b=>{if(s){const m=b.querySelector('[data-act="tg-share-exhibit"]'),c=b.querySelector('[data-act="tg-story-exhibit"]'),f=()=>{m&&(m.innerHTML=`${T("share","sm")} ${e("tgShareBtn")}`)};m?.addEventListener("click",()=>{k.playClick(),he(Pa(O(),X(a.name),X(y.name),M(a.baseValue)))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${a.rarity}`,location_id:o.data.currentLocation}),Q()&&(o.refillXray(A),k.playUpgrade(),d?.(`+${A} ${e("xrayScan")}!`,"xray"),f()))}),c?.addEventListener("click",()=>{k.playClick(),Ae(ea(O(),X(a.name),X(y.name),M(a.baseValue)),e("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${a.rarity}`,location_id:o.data.currentLocation}),Q()&&(o.refillXray(A),k.playUpgrade(),d?.(`+${A} ${e("xrayScan")}!`,"xray"),f()))})}b.querySelectorAll('[data-act="close"]').forEach(m=>{m.addEventListener("click",()=>{k.playClick(),t.close()})})})}function st(t){k.playRarityFanfare("mythic"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tokyo_city_unlocked",target_id:"akihabara",location_id:"akihabara"}),t.open(`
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
  `,a=>{a.querySelectorAll('[data-act="close"]').forEach(l=>{l.addEventListener("click",()=>{k.playClick(),t.close()})})})}function lt(t,a){r.trackEvent("milestone_reached",{milestone_id:"home_nudge_shown",target_id:"legendary_find",location_id:o.data.currentLocation}),t.open(`
    <div class="modal-card starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${$("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${$("parcel","lg")} ${e("tgHomeTitle")}</div>
        <div class="starter-offer-sub">${e("tgHomeDescBonus")}</div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-tg-home btn-wide" type="button" data-act="add-home">
          ${e("tgHomeBtn")} (+${oe} ${T("xray","sm")})
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("starterOfferLater")}</button>
      </div>
    </div>
  `,l=>{let s=!1;l.querySelector('[data-act="add-home"]')?.addEventListener("click",()=>{if(s)return;s=!0,k.playClick(),Je(()=>{Be()&&(o.refillXray(oe),k.playUpgrade(),r.haptic("success"),a.onToast(e("tgHomeAddedToast")),a.onUpdated()),r.trackEvent("milestone_reached",{milestone_id:"home_nudge_added",target_id:"legendary_find",location_id:o.data.currentLocation}),l.isConnected&&t.close()})?window.setTimeout(()=>{s=!1},1500):(s=!1,l.isConnected&&t.close())}),l.querySelectorAll('[data-act="close"]').forEach(d=>{d.addEventListener("click",()=>{k.playClick(),t.close()})})},{onClose:()=>Ke()})}export{Ga as isDevToolsEnabled,at as showCustomsSafeModal,Fa as showDailyModal,Qa as showDailyParcelResultModal,Za as showDuelInviteModal,Ka as showDuelResultModal,et as showGoldenEventModal,lt as showHomeScreenNudgeModal,Oa as showLeaderboardModal,tt as showMuseumExhibitModal,Ya as showOfflineModal,za as showShopModal,Ja as showStarterOfferModal,st as showTokyoWelcomeModal,Va as showWeeklyPassModal};
