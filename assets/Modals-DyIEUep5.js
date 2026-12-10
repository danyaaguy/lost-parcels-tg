const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./devShopPanel-ClX7OhiW.js","./bootstrapGame-B3S8chbw.js","./index-xluJGgUN.js","./telegramShare-CdYBOale.js","./bootstrapGame-CLr3kwFJ.css"])))=>i.map(i=>d[i]);
import{b as Ga,p as i,l as Na,_ as Wa}from"./index-xluJGgUN.js";import{s as d,D as _a,g as Xa,a as ja,b as Ya,c as Za,p as Ea,d as Ba,t as a,f as B,u as g,h as ya,e as Qa,i as Ka,M as za,j as k,k as y,l as La,m as va,n as Ja,R as $a,o as ae,q as U,r as ee,v as I,w as J,x as ma,y as te,z as se,T as ba,A as oe,B as ie,C as le,E as de,F as ne,G as re}from"./bootstrapGame-B3S8chbw.js";import{d as ha,e as sa,f as T,g as X,h as Da,o as oa,j as V,k as G,l as fa,m as K,n as ce,p as ga,a as aa,b as qa,q as Q,i as Ra,s as Aa}from"./telegramShare-CdYBOale.js";function A(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ea(t,e=!1){return t.map(s=>{const o=$a[s];return`<span class="rar-tag ${e?"is-compact":""} ${o.darkText?"rar-dark":""}" style="background:${o.color}">${U(o.name)}</span>`}).join("")}function Ma(t){const e=$a[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${e.color}" aria-hidden="true"></i><b>${U(e.name)}</b></span>`}function ta(t){const e=i.getProductPriceInfo(t);return e?.currencyCode==="XTR"&&e.value?`<span>${A(e.value)}</span>${k("tgStar",19,"iap-star-ico")}`:A(e?.label||i.getProductPrice(t))}function Fa(t,e,s,o){const r=t.querySelector('[data-act="tg-remind"]');r?.addEventListener("click",async()=>{if(o?.())return;r.disabled=!0,y.playClick();const b=await i.requestBotReminders();t.isConnected&&(b?(d.refillXray(1),y.playUpgrade(),i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:e,location_id:d.data.currentLocation}),s(a("tgRemindEnabledToast")),r.remove()):r.disabled=!1)})}function he(t,e,s,o){const r=i.isRewardedAvailable();t.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${k("ruble","hero")}</div>
      <div class="modal-head-group">
        <div class="modal-title">${a("offlineTitle")}</div>
        <div class="modal-desc">${a("offlineDesc")}</div>
      </div>
      <div class="modal-big-amount">+${B(e)}</div>
      <div class="modal-actions">
        ${r?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${g("video","sm")} ${a("collectDoubleAd")} (+${B(e*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${a("collectNormal")}
        </button>
      </div>
    </div>
  `,b=>{let v=!1;const h=Array.from(b.querySelectorAll("button")),p=l=>{h.forEach(c=>{c.disabled=l})};b.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{v||d.pendingOfflineCoins<=0||(v=!0,p(!0),d.claimOfflineCoins(1),y.playCoins(),t.close(),s())}),b.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(v||d.pendingOfflineCoins<=0)return;v=!0,p(!0);const l=await i.showRewardedVideo("offline_double");if(b.isConnected){if(d.pendingOfflineCoins<=0){t.close();return}l?(d.claimOfflineCoins(2),y.playRarityFanfare("epic"),t.close(),s()):(v=!1,p(!1),o?.(a("adUnavailable")))}})},{dismissible:!1})}function Ta(t){const e="#2B1B12",s="#FFF394",o="#FFE44D",r="#FFAD14",b="#DF8708",v="#FFFDF6",h=(c,u,n,$,x=!1)=>{const L=n*.72,D=$?Math.max(2,n*.14):Math.max(1.8,n*.12),f=x?r:o,C=x?"#EA930C":r,S=n/16,F=$?`<path d="M${(c+3.4*S).toFixed(1)} ${(u-3*S).toFixed(1)} A${(4.4*S).toFixed(1)} ${(4.4*S).toFixed(1)} 0 1 0 ${(c+3.4*S).toFixed(1)} ${(u+3*S).toFixed(1)} M${c.toFixed(1)} ${(u-5.8*S).toFixed(1)} V${(u+5.8*S).toFixed(1)}" fill="none" stroke="${e}" stroke-width="${(2.3*S).toFixed(1)}"/>`:"";return`
      <circle cx="${c}" cy="${(u+D).toFixed(1)}" r="${n}" fill="${b}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${c}" cy="${u}" r="${n}" fill="${f}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${c}" cy="${u}" r="${L.toFixed(1)}" fill="${C}"/>
      <path d="M${(c-n*.62).toFixed(1)} ${(u-n*.34).toFixed(1)} A${(n*.72).toFixed(1)} ${(n*.72).toFixed(1)} 0 0 1 ${(c+n*.25).toFixed(1)} ${(u-n*.68).toFixed(1)}" fill="none" stroke="${v}" stroke-width="2.2" opacity="0.88"/>
      ${F}
    `},p=(c,u,n,$,x,L=!1)=>{const D=(c-n).toFixed(1),f=(c+n).toFixed(1),C=(u+x).toFixed(1),S=u.toFixed(1),F=`M${D} ${S} V${C} A${n} ${$} 0 0 0 ${f} ${C} V${S} Z`,ia=`M${(c+n*.25).toFixed(1)} ${S} V${(u+x+$*.968).toFixed(1)} A${n} ${$} 0 0 0 ${f} ${C} V${S} Z`,j=`M${(c-n*.68).toFixed(1)} ${(u+$*.62).toFixed(1)} V${(u+x+$*.62).toFixed(1)}`,la=L?`
        <ellipse cx="${c}" cy="${S}" rx="${(n*.64).toFixed(1)}" ry="${($*.56).toFixed(1)}" fill="${r}"/>
        <path d="M${(c-n*.56).toFixed(1)} ${(u-$*.2).toFixed(1)} Q${c} ${(u-$*.78).toFixed(1)} ${(c+n*.44).toFixed(1)} ${(u-$*.26).toFixed(1)}" fill="none" stroke="${v}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${F}" fill="${r}"/>
      <path d="${ia}" fill="${b}" opacity="0.72"/>
      <path d="${j}" stroke="${s}" stroke-width="3" opacity="0.7"/>
      <path d="${F}" fill="none" stroke="${e}" stroke-width="2.4"/>
      <ellipse cx="${c}" cy="${S}" rx="${n}" ry="${$}" fill="${o}" stroke="${e}" stroke-width="2.4"/>
      ${la}
    `};let l="";switch(t){case 1:l=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${h(32,27,17,!0,!1)}
      `;break;case 2:l=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${h(40.5,23,13.5,!1,!0)}
        ${h(23.5,30,15.2,!0,!1)}
      `;break;case 3:l=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${p(32,37.5,16,6.2,5.5,!1)}
        ${p(33.2,29.5,16,6.2,5.5,!1)}
        ${p(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:l=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${p(41,38.5,13,5.1,4.8,!1)}
        ${p(41.8,31.5,13,5.1,4.8,!1)}
        ${p(40.5,24.5,13,5.1,4.8,!1)}
        ${p(41.2,17.5,13,5.1,4.8,!0)}
        ${p(22.5,40,12.8,5,4.8,!1)}
        ${p(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:l=`
        <ellipse cx="32" cy="50" rx="21" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        <!-- Soft scalloped gathered sack top -->
        <path d="M23.5 16.5 C20.5 10.5 25 8 28.8 11.5 C30.6 8.2 33.4 8.2 35.2 11.5 C39 8 43.5 10.5 40.5 16.5 Z" fill="#E6A154" stroke="${e}" stroke-width="2.4"/>
        <!-- Plump sack body -->
        <path d="M32 16.5 C42.5 16.5 48.5 24 47.5 36.2 C46.8 45.2 40.5 48.5 32 48.5 C23.5 48.5 17.2 45.2 16.5 36.2 C15.5 24 21.5 16.5 32 16.5 Z" fill="#F4B86A"/>
        <path d="M38.5 19 C45 23.5 47 36 41.5 46.5 C45.8 44.5 47.8 39 47.5 34 C47 25.5 43.5 20.5 38.5 19 Z" fill="#D98D3E" opacity="0.62"/>
        <path d="M22.5 24.5 C20.2 28.5 19.8 34.5 21 39.5" fill="none" stroke="#FDE2B5" stroke-width="2.8" opacity="0.85"/>
        <path d="M32 16.5 C42.5 16.5 48.5 24 47.5 36.2 C46.8 45.2 40.5 48.5 32 48.5 C23.5 48.5 17.2 45.2 16.5 36.2 C15.5 24 21.5 16.5 32 16.5 Z" fill="none" stroke="${e}" stroke-width="2.6"/>
        <!-- Crimson drawstring collar & tie -->
        <rect x="22" y="14.5" width="20" height="5" rx="2.5" fill="#E6224C" stroke="${e}" stroke-width="2.2"/>
        <circle cx="42" cy="17" r="2.6" fill="#FF5E7E" stroke="${e}" stroke-width="1.8"/>
        <!-- Crisp centered gold medallion with ₵ emblem -->
        <circle cx="32" cy="33.5" r="8.5" fill="${o}" stroke="${e}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${r}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${e}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${p(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:l=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${r}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${r}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${e}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${e}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${r}" stroke="${e}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${r}" stroke="${e}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${o}" stroke="${e}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${v}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${o}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${o}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${e}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${e}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${o}" stroke="${e}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${e}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${e}" stroke-width="1.7"/>
      `;break;default:return l=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${s}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${o}"/>
        <polygon points="32,36 54,25 54,46 32,57" fill="${r}"/>
        <!-- Exact parametric crimson-coral silk ribbon aligned flush to both cube axes -->
        <!-- Left-front vertical ribbon + top cross -->
        <polygon points="18.6,29.3 23.4,31.7 23.4,52.7 18.6,50.3" fill="#FF4D6D"/>
        <polygon points="40.6,18.3 45.4,20.7 23.4,31.7 18.6,29.3" fill="#FF5E7E"/>
        <!-- Right-front vertical ribbon + top cross -->
        <polygon points="40.6,31.7 45.4,29.3 45.4,50.3 40.6,52.7" fill="#D91C45"/>
        <polygon points="18.6,20.7 23.4,18.3 45.4,29.3 40.6,31.7" fill="#E6224C"/>
        <!-- Subtle ribbon seam lines under main box ink -->
        <path d="M18.6,50.3 V29.3 L40.6,18.3 M23.4,52.7 V31.7 L45.4,20.7" fill="none" stroke="${e}" stroke-width="1.4" opacity="0.55"/>
        <path d="M40.6,52.7 V31.7 L18.6,20.7 M45.4,50.3 V29.3 L23.4,18.3" fill="none" stroke="${e}" stroke-width="1.4" opacity="0.55"/>
        <!-- Crisp Pop-Craft outer & inner cube edges -->
        <polygon points="32,14 54,25 54,46 32,57 10,46 10,25" fill="none" stroke="${e}" stroke-width="2.7"/>
        <path d="M10 25 L32 36 L54 25 M32 36 V57" fill="none" stroke="${e}" stroke-width="2.2"/>
        <!-- Plush Pop-Craft silk bow centered at top face (32, 24.5) -->
        <path d="M32 24.5 C24 13.5 15.5 16.5 19.5 23 C22 26.5 28 26.2 32 24.5 Z" fill="#FF5E7E" stroke="${e}" stroke-width="2.3"/>
        <path d="M32 24.5 C40 13.5 48.5 16.5 44.5 23 C42 26.5 36 26.2 32 24.5 Z" fill="#E6224C" stroke="${e}" stroke-width="2.3"/>
        <path d="M23.5 21 C25 19.5 27.5 20.5 29.2 22.8" fill="none" stroke="#FFA3B5" stroke-width="1.8" opacity="0.8"/>
        <ellipse cx="32" cy="24.5" rx="4.2" ry="3.4" fill="#FF4D6D" stroke="${e}" stroke-width="2.2"/>
        <circle cx="31" cy="23.7" r="1.2" fill="#FFA3B5"/>
        <!-- Crisp well-spaced floating sparkle cleanly outside box -->
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${v}" stroke="${e}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${l}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${l}</g></svg>`}function Ca(){const t=new Date,e=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+1,0,0,0),s=Math.max(0,Math.floor((e-t.getTime())/1e3)),o=String(Math.floor(s/3600)).padStart(2,"0"),r=String(Math.floor(s%3600/60)).padStart(2,"0"),b=String(s%60).padStart(2,"0");return`${o}:${r}:${b}`}function ue(t,e,s,o,r,b){const v=d.canClaimDaily(),h=d.data.dailyStreak%_a.length,p=v?h:-1,l=_a.map((m,E)=>Xa(E,d.data)),c=l[h],u=ja(),n=Ya(),$=Za(),x=Ea(),L=!!r,D=L?Ba():0,f=m=>v?m<h:h===0?!0:m<h,C=(m,E)=>{const q=f(E),P=E===p;return`
      <div
        class="daily-cell ${q?"claimed":""} ${P?"today":""}"
        ${P?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          <span>${P?a("dailyTodayTag"):`${a("dayLabel")} ${m.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${Ta(m.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${B(m.coins)}</div>
          <div class="daily-xray-chip">${g("xray","xs")} <span>+${m.xrayCharges}</span></div>
        </div>
      </div>
    `},S=l.slice(0,6).map(C).join(""),F=l[6],ia=f(6),j=p===6,la=`
    <div
      class="daily-cell day7 ${ia?"claimed":""} ${j?"today":""}"
      ${j?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${Ta(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${a("dayLabel")} 7</span>
          ${j?`<span class="daily-grand-pill">${a("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${B(F.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item">${g("xray","xs")} +${F.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${g("parcel","xs")} ${a("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `,Pa={open_parcels:"dqOpenParcels",clean_items:"dqCleanItems",sell_items:"dqSellItems"};let da=!1,na=!1,Sa=!1;const ra=()=>d.data.parcelsOpened>=2&&!te()&&J(na);let N=b?.initialTab??(!v&&(ya()||n&&ra())?"tasks":"rewards");const ca=()=>{const m=ie(d.data),E=m.quests.map(R=>{const z=Math.max(0,Math.min(100,Math.round(R.progress/R.target*100))),Y=R.done&&!R.claimed;return`
          <div class="dq-card${Y?" is-ready":""}${R.claimed?" is-claimed":""}">
            <div class="dq-main">
              <div class="dq-head">
                <span class="dq-title">${a(Pa[R.id])}</span>
                <span class="dq-count">${R.progress}/${R.target}</span>
              </div>
              <div class="dq-bar-track"><div class="dq-bar-fill" style="width:${z}%"></div></div>
              <div class="dq-rewards">
                ${R.rewardXray>0?`<span class="dq-reward-chip">${g("xray","xs")} +${R.rewardXray}</span>`:""}
                <span class="dq-reward-chip is-coin">+${B(R.rewardCoins)}</span>
              </div>
            </div>
            <div class="dq-cta">
              ${R.claimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${g("check","xs")} ${a("dqDoneLabel")}</button>`:`<button class="btn ${Y?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest="${R.id}" ${Y?"":"disabled"}>${a("dqClaimShort")}</button>`}
            </div>
          </div>
        `}).join(""),q=Math.round(m.claimedCount/m.totalCount*100),P=`
      <div class="dq-card dq-bonus-card${m.bonusReady?" is-ready":""}${m.bonusClaimed?" is-claimed":""}">
        <div class="dq-main">
          <div class="dq-head">
            <span class="dq-title">${a("dqBonusTitle")}</span>
            <span class="dq-count">${m.claimedCount}/${m.totalCount}</span>
          </div>
          <div class="dq-bar-track"><div class="dq-bar-fill is-gold" style="width:${q}%"></div></div>
          <div class="dq-rewards">
            <span class="dq-reward-chip">${g("xray","xs")} +${m.bonusXray}</span>
            <span class="dq-reward-chip is-coin">+${B(m.bonusCoins)}</span>
          </div>
        </div>
        <div class="dq-cta">
          ${m.bonusClaimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${g("check","xs")} ${a("dqDoneLabel")}</button>`:`<button class="btn ${m.bonusReady?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest-bonus="1" ${m.bonusReady?"":"disabled"}>${a("dqClaimShort")}</button>`}
        </div>
      </div>
    `;return`
      <div class="shop-section-label">${a("dailyQuestsSecTitle")}</div>
      <div class="dq-list">${E}${P}</div>
    `},Ua=()=>{const m=X(),E=!Ra(),q=!da&&aa()?`
        <div class="shop-row" data-role="tg-home-row">
          <div class="shop-icon">${k("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${E?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${G} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${E?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${g("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",P=`
      <div class="shop-row">
        <div class="shop-icon">${k("share","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("tgShareInviteTitle")}</b>
            ${m?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${T} ${g("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-invite-desc">${m?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
        </div>
        <button class="btn btn-tg-share" type="button" data-act="tg-invite">${g("share","sm")} ${a("tgShareBtn")}</button>
      </div>
    `,R=sa()?`
      <div class="shop-row">
        <div class="shop-icon">${k("sparkle","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("tgStoryTitle")}</b>
            ${m?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#7C4DFF">+${T} ${g("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-story-desc">${m?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
        </div>
        <button class="btn btn-tg-story" type="button" data-act="tg-story">${g("sparkle","sm")} ${a("tgStoryBtn")}</button>
      </div>
      `:"";return`
      <div class="shop-section-label">${a("shopSecBonuses")}</div>
      <div class="shop-list">${q}${P}${R}</div>
    `},Ia=v||!n,Va=ya()||ra();t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${k("gift","lg")} ${a("dailyTitle")}</div>
        <div class="modal-seg-tabs" role="tablist">
          <button class="modal-seg-tab${N==="rewards"?" is-active":""}" type="button" role="tab" data-daily-tab="rewards">
            <span>${a("dailyTabRewards")}</span>
            <span class="tab-dot" data-tab-dot="rewards" style="display:${Ia?"block":"none"}"></span>
          </button>
          <button class="modal-seg-tab${N==="tasks"?" is-active":""}" type="button" role="tab" data-daily-tab="tasks">
            <span>${a("dailyTabTasks")}</span>
            <span class="tab-dot" data-tab-dot="tasks" style="display:${Va?"block":"none"}"></span>
          </button>
        </div>
      </div>
      <div class="modal-scroll-body">
      <div class="daily-tab-panel" data-daily-panel="rewards" style="display:${N==="rewards"?"flex":"none"}">
      <div class="daily-grid">
        ${S}
        ${la}
      </div>
      ${o||n?n?`
            <div class="daily-challenge-card is-done">
              <div class="daily-challenge-main">
                <div class="shop-icon">${k("parcel","lg")}</div>
                <div class="daily-challenge-info">
                  <div class="daily-challenge-title">
                    <span>${a("dailyBoxTitle")} #${n.num}</span>
                  </div>
                  <div class="daily-challenge-rarities" aria-label="${A(n.rarities.join(", "))}">
                    ${ea(n.rarities,!0)}
                  </div>
                  <div class="daily-challenge-meta">
                    <span>${a("dailyBoxTomorrowHint")} #${x.num}:</span> ${Ma(x.topRarity)}
                  </div>
                </div>
              </div>
              <button class="btn btn-tg-share btn-wide daily-challenge-cta" type="button" data-act="daily-box-share">
                ${g("share","sm")} ${a("duelShareBtn")}
              </button>
            </div>
          `:`
            <div class="daily-challenge-card">
              <div class="shop-icon">${k("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("dailyBoxTitle")} #${u}</span>
                  ${$.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${a("dailyBoxStreakBadge")} ${$.current}${a("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">${a("dailyBoxDesc")}</div>
                <div class="daily-challenge-meta">
                  ${a("dailyBoxStreakReward")}: <span style="white-space:nowrap">${Qa}${a("dayShortSuffix")} = +${Ka} ${g("xray","xs")}</span>
                </div>
              </div>
              <button class="btn btn-tg-home" type="button" data-act="daily-box-open">${a("dailyBoxOpenBtn")}</button>
            </div>
          `:""}
      ${L?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${k("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${D}/${za}</span>
                </div>
                <div class="daily-challenge-desc">
                  ${D>0?a("duelCardDesc"):a("duelCardEmpty")}
                </div>
              </div>
              <button class="btn ${D<=0?"btn-secondary btn-disabled":"btn-tg-share"}" type="button" data-act="friend-duel-open" ${D<=0?"disabled":""}>
                ${a("duelCardBtn")}
              </button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${v?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${g("check","md")} ${a("claimBtn")} ${B(c.coins)}
              </button>
              ${i.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${g("video","sm")} ${a("collectDoubleAd")} (${B(c.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${a("claimedToday")}</div>
                <div class="daily-countdown-row">
                  <span>${a("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${Ca()}</b>
                </div>
              </div>
            `}
        ${i.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${g("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
      <div class="daily-tab-panel" data-daily-panel="tasks" style="display:${N==="tasks"?"flex":"none"}"></div>
      </div>
    </div>
  `,m=>{let E=!1;const q=m.querySelector('[data-daily-panel="tasks"]'),P=m.querySelector('[data-daily-panel="rewards"]'),R=()=>{const w=m.querySelector('[data-tab-dot="tasks"]');w&&(w.style.display=ya()||ra()?"block":"none")},z=()=>{if(!q||Sa)return;Sa=!0,b?.onTasksViewed?.();const w=J(na)?`
            <div class="shop-task-section" data-role="adsgram-task-section">
              <div class="shop-section-label">${a("shopSecFreeTask")}</div>
              <div class="shop-list">${ka()}</div>
            </div>
          `:"";q.innerHTML=`
          ${w}
          <div class="dq-section" data-role="dq-section">${ca()}</div>
          <div class="dq-social-section">${Ua()}</div>
        `;const _=()=>{const M=q.querySelector('[data-role="dq-section"]');M&&(M.querySelectorAll("[data-claim-quest]").forEach(H=>{H.addEventListener("click",()=>{if(E)return;const Z=H.dataset.claimQuest;if(!Z)return;const O=le(Z,d.data);O&&(d.addMoney(O.coins),O.xray>0&&d.refillXray(O.xray),d.saveNow(!0),y.playRarityFanfare("rare"),i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:Z,location_id:d.data.currentLocation}),s(O.xray>0?`+${B(O.coins)} • +${O.xray} ${a("xrayScan")}`:`+${B(O.coins)}`),b?.onUpdated?.(),M.innerHTML=ca(),_(),R())})}),M.querySelector("[data-claim-quest-bonus]")?.addEventListener("click",()=>{if(E)return;const H=de(d.data);H&&(d.addMoney(H.coins),d.refillXray(H.xray),d.saveNow(!0),y.playRarityFanfare("legendary"),i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:"all_bonus",location_id:d.data.currentLocation}),s(`+${B(H.coins)} • +${H.xray} ${a("xrayScan")}`),b?.onUpdated?.(),M.innerHTML=ca(),_(),R())}))};_(),wa(q,{source:"daily_tasks",onUnavailable:()=>{na=!0,R()},onRewarded:()=>{R(),b?.onUpdated?.(),m.isConnected&&t.close()},onGoldenGranted:e,onToast:s,onUpdated:()=>{b?.onUpdated?.(),R()}});const W=()=>{q.querySelectorAll('[data-role="tg-share-pill"]').forEach(Z=>Z.remove());const M=q.querySelector('[data-role="tg-invite-desc"]');M&&(M.textContent=a("tgShareInviteDesc"));const H=q.querySelector('[data-role="tg-story-desc"]');H&&(H.textContent=a("tgStoryDesc"))};q.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{E||(y.playClick(),K(Aa(I()))&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"tasks_invite",location_id:d.data.currentLocation}),V()&&(d.refillXray(T),y.playUpgrade(),s(`+${T} ${a("xrayScan")}!`),b?.onUpdated?.(),W())))}),q.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{E||(y.playClick(),oa(ga(I()),a("tgStoryWidgetName"))&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"tasks_story",location_id:d.data.currentLocation}),V()&&(d.refillXray(T),y.playUpgrade(),s(`+${T} ${a("xrayScan")}!`),b?.onUpdated?.(),W())))}),q.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(E)return;y.playClick(),fa(()=>{da=!0,i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:d.data.currentLocation}),Q()&&(d.refillXray(G),y.playUpgrade(),s(a("tgHomeAddedToast")),b?.onUpdated?.()),q.isConnected&&q.querySelector('[data-role="tg-home-row"]')?.remove()})&&i.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:d.data.currentLocation})}),aa()&&qa(M=>{(M==="unsupported"||M==="added")&&(da=!0,M==="added"&&Q()&&(d.refillXray(G),y.playUpgrade(),s(a("tgHomeAddedToast")),b?.onUpdated?.()),q.isConnected&&q.querySelector('[data-role="tg-home-row"]')?.remove())})},Y=w=>{E||(N=w,m.querySelectorAll("[data-daily-tab]").forEach(_=>{_.classList.toggle("is-active",_.dataset.dailyTab===w)}),P&&(P.style.display=w==="rewards"?"flex":"none"),q&&(q.style.display=w==="tasks"?"flex":"none"),w==="tasks"&&z())};m.querySelectorAll("[data-daily-tab]").forEach(w=>{w.addEventListener("click",()=>{const _=w.dataset.dailyTab;!_||_===N||(y.playClick(),Y(_))})}),N==="tasks"&&z();const Oa=Array.from(m.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),ua=w=>{t.setDismissible(!w),Oa.forEach(_=>{_ instanceof HTMLButtonElement?_.disabled=w:_.setAttribute("aria-disabled",w?"true":"false")})},xa=w=>{const _=d.claimDaily(w);_&&(s(`+${B(_.coins)} • +${_.xrayCharges} ${a("xrayScan")}`),t.close(),_.freeGolden&&e())};m.querySelectorAll('[data-act="claim"]').forEach(w=>{const _=()=>{E||(E=!0,ua(!0),xa(1))};w.addEventListener("click",_),w.tagName!=="BUTTON"&&w.addEventListener("keydown",W=>{(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),_())})}),m.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(E)return;E=!0,ua(!0);const w=await i.showRewardedVideo("daily_double");if(!m.isConnected){if(w){const _=d.claimDaily(2);_&&(s(`+${B(_.coins)} • +${_.xrayCharges} ${a("xrayScan")}`),_.freeGolden&&e())}return}w?xa(2):(E=!1,ua(!1),s(a("adUnavailable")))}),m.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{E||(y.playClick(),t.close(),o?.())}),m.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{n&&(y.playClick(),Ha(n,s))}),m.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{E||D<=0||(y.playClick(),t.close(),r?.())}),Fa(m,"daily_modal",s,()=>E),m.querySelectorAll('[data-act="close"]').forEach(w=>{w.addEventListener("click",()=>{E||(y.playClick(),t.close())})});const pa=m.querySelector('[data-role="daily-timer"]');if(pa){const w=window.setInterval(()=>{if(!pa.isConnected){window.clearInterval(w);return}if(d.canClaimDaily()){window.clearInterval(w),ue(t,e,s,o,r,b);return}pa.textContent=Ca()},1e3)}},{onClose:()=>ha()})}function Ha(t,e){const s=B(t.totalValue),o=La(I(),t,s),r=t.totalValue>0?va(`d${t.num}`,t.totalValue):Da;return K(o,r)?(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:d.data.currentLocation}),V()?(d.refillXray(T),y.playUpgrade(),e(`+${T} ${a("xrayScan")}!`),!0):!1):!1}function pe(t,e){const s=B(t.totalValue),o=se(I(),t,s),r=va(t.seed,Math.max(1,t.totalValue));return K(o,r)?(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:d.data.currentLocation}),V()?(d.refillXray(T),y.playUpgrade(),e(`+${T} ${a("xrayScan")}!`),!0):!1):!1}function fe(t,e,s){const o=B(e.totalValue),r=sa(),b=Ea(e.date);t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-title">${k("trophy","lg")} ${a("dailyBoxDoneTitle")} #${e.num}</div>
      <div class="daily-streak-row">
        <div class="daily-streak-pill">
          ${a("dailyBoxStreakBadge")}: <b>${e.streak}${a("dayShortSuffix")}</b>
        </div>
        ${e.streakRewardXray>0?`<div class="daily-streak-pill is-bonus">+${e.streakRewardXray} ${a("xrayScan")}</div>`:""}
      </div>
      <div class="daily-result-card">
        <div class="daily-result-total">${o}</div>
        <div class="daily-result-rarities" aria-label="${A(e.rarities.join(", "))}">
          ${ea(e.rarities)}
        </div>
        <div class="daily-result-tomorrow">
          <span>${a("dailyBoxTomorrowHint")} #${b.num}:</span> ${Ma(b.topRarity)}
        </div>
      </div>
      <div class="modal-desc daily-result-sub">${a("dailyBoxResultSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${g("share","sm")} ${a("duelShareBtn")}${X()?` (+${T} ${a("xrayScan")})`:""}
        </button>
        ${r?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${g("sparkle","sm")} ${a("tgStoryTitle")}
              </button>`:""}
        ${i.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${g("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,v=>{const h=v.querySelector('[data-act="share-daily"]'),p=()=>{h&&(h.innerHTML=`${g("share","sm")} ${a("duelShareBtn")}`)};h?.addEventListener("click",()=>{y.playClick(),Ha(e,s)&&p()}),v.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{y.playClick();const l=La(I(),e,o).replace(/\n/g," | "),c=e.totalValue>0?va(`d${e.num}`,e.totalValue):Da;oa(l,a("tgStoryWidgetName"),c)&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${e.num}`,location_id:d.data.currentLocation}),V()&&(d.refillXray(T),y.playUpgrade(),s(`+${T} ${a("xrayScan")}!`),p()))}),Fa(v,"daily_result",s),v.querySelectorAll('[data-act="close"]').forEach(l=>{l.addEventListener("click",()=>{y.playClick(),t.close()})})})}function ge(t,e,s){const o=e.dailyNum?`${a("dailyBoxTitle")} #${e.dailyNum}`:"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-title">${k("trophy","lg")} ${a("duelInviteTitle")}</div>
      ${o?`<div class="daily-streak-pill">${A(o)}</div>`:""}
      <div class="daily-result-card">
        <div class="duel-score-label">${a("duelInviteTarget")}</div>
        <div class="daily-result-total">${B(e.targetScore)}</div>
      </div>
      <div class="modal-desc daily-result-sub">${a("duelInviteSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${g("parcel","md")} ${a("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,r=>{r.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{y.playClick(),t.close(),s()}),r.querySelectorAll('[data-act="close"]').forEach(b=>{b.addEventListener("click",()=>{y.playClick(),t.close()})})})}function ke(t,e,s,o){const r=e.outcome==="win"?a("duelResultWinTitle"):e.outcome==="tie"?a("duelResultTieTitle"):e.outcome==="loss"?a("duelResultLossTitle"):a("duelResultNewTitle"),b=Ba()>0,v=e.diff>0?"+":e.diff<0?"-":"",h=e.outcome==="win"?"is-win":e.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-title">${k("trophy","lg")} ${r}</div>
      ${e.outcome==="win"?`<div class="daily-streak-pill">${a("duelResultWinBonus")} +${Ja} ${a("xrayScan")}</div>`:""}
      ${e.targetScore>0?`
            <div class="daily-result-card">
              <div class="daily-result-rarities" aria-label="${A(e.rarities.join(", "))}">
                ${ea(e.rarities)}
              </div>
              <div class="duel-score-grid">
                <div class="duel-score-box ${e.outcome==="win"?"is-win":""}">
                  <div class="duel-score-label">${a("duelResultYou")}</div>
                  <div class="duel-score-val">${B(e.totalValue)}</div>
                </div>
                <div class="duel-score-box ${e.outcome==="loss"?"is-win":""}">
                  <div class="duel-score-label">${a("duelResultFriend")}</div>
                  <div class="duel-score-val">${B(e.targetScore)}</div>
                </div>
              </div>
              <div class="duel-diff-pill ${h}">${v}${B(Math.abs(e.diff))}</div>
            </div>
          `:`
            <div class="daily-result-card">
              <div class="daily-result-total">${B(e.totalValue)}</div>
              <div class="daily-result-rarities" aria-label="${A(e.rarities.join(", "))}">
                ${ea(e.rarities)}
              </div>
            </div>
            <div class="modal-desc daily-result-sub">${a("duelResultNewSub")}</div>
          `}
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${g("share","sm")} ${a("duelShareBtn")}${X()?` (+${T} ${a("xrayScan")})`:""}
        </button>
        ${b?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${a("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,p=>{const l=p.querySelector('[data-act="share-duel"]');l?.addEventListener("click",()=>{y.playClick(),pe(e,o)&&l&&(l.innerHTML=`${g("share","sm")} ${a("duelShareBtn")}`)}),p.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{y.playClick(),t.close(),s()}),p.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{y.playClick(),t.close()})})})}function ye(){const t=ne(),e=Math.max(1,Math.floor(t/36e5)),s=Math.floor(e/24),o=e%24;return s>0?`${s}${a("dayShortSuffix")} ${o}${a("hourShortSuffix")}`:`${o}${a("hourShortSuffix")}`}async function we(t){let e=null,s=null,o="weekly",r=0;const b=async v=>{const h=++r;e&&(e.innerHTML='<div class="modal-hint">…</div>'),s&&(s.style.display=v==="weekly"?"flex":"none",v==="weekly"&&(s.innerHTML=`${g("clock","xs")} <span>${a("lbWeeklyResetIn")}: <b>${A(ye())}</b></span>`));let p;if(v==="weekly"){const u=d.getWeeklyEarned();u>0&&await i.submitWeeklyWealthScore(u,!0),p=await i.getWeeklyWealthLeaderboard()}else await i.submitWealthScore(d.data.totalEarned,!0),p=await i.getWealthLeaderboard();if(h!==r||!e||!e.isConnected)return;const l=i.isSessionExpired()?a("sessionExpiredToast"):v==="weekly"?a("lbWeeklyEmpty"):a("leaderboardEmpty"),c=p.length===0?`<div class="modal-hint">${l}</div>`:p.map((u,n)=>{const $=u.isPlayer&&u.name==="YOU"?a("playerYou"):u.name||a("playerGuest"),x=A($),L=n>0?p[n-1].rank:0,D=L>0&&u.rank>L+1?'<div class="lb-divider">• • •</div>':"",f=u.rank===1?" rank-1":u.rank===2?" rank-2":u.rank===3?" rank-3":"";return`${D}
            <div class="lb-row${f}${u.isPlayer?" me":""}">
              <span class="lb-rank">#${u.rank}</span>
              <span class="lb-name">${x}</span>
              <span class="lb-score">${B(u.score)}</span>
            </div>
          `}).join("");e.innerHTML=c};t.open(`
    <div class="modal-card modal-wide lb-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="lb-modal-head">
        <div class="modal-title">${k("trophy","lg")} ${a("leaderboardTitle")}</div>
        <div class="modal-seg-tabs" role="tablist">
          <button class="modal-seg-tab is-active" type="button" role="tab" data-lb-tab="weekly">
            <span>${a("lbTabWeekly")}</span>
          </button>
          <button class="modal-seg-tab" type="button" role="tab" data-lb-tab="all">
            <span>${a("lbTabAllTime")}</span>
          </button>
        </div>
      </div>
      <div class="modal-scroll-body">
        <div class="lb-list"><div class="modal-hint">…</div></div>
      </div>
      <div class="lb-reset-bar" data-role="lb-reset-bar"></div>
    </div>
  `,v=>{e=v.querySelector(".lb-list"),s=v.querySelector('[data-role="lb-reset-bar"]'),v.querySelectorAll("[data-lb-tab]").forEach(h=>{h.addEventListener("click",()=>{const p=h.dataset.lbTab;!p||p===o||(y.playClick(),o=p,v.querySelectorAll("[data-lb-tab]").forEach(l=>{l.classList.toggle("is-active",l.dataset.lbTab===p)}),b(p))})}),v.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{y.playClick(),t.close()})})}),await b(o)}function be(){return Ga()}function ka(){return`
    <div class="shop-task-wrap" data-role="adsgram-task-wrap">
      <adsgram-task
        data-block-id="${A(ba)}"
        
        class="adsgram-task-card"
      >
        <span slot="reward" class="adsgram-task-reward">${A(a("shopTaskRewardGolden"))}</span>
        <div slot="button" class="btn btn-ad adsgram-task-btn">${A(a("shopTaskGo"))}</div>
        <div slot="claim" class="btn btn-primary adsgram-task-btn">${A(a("shopTaskClaim"))}</div>
        <div slot="done" class="btn btn-secondary adsgram-task-btn">${A(a("shopTaskDone"))}</div>
      </adsgram-task>
    </div>
  `}function wa(t,e){const s=t.querySelector('[data-role="adsgram-task-wrap"]'),o=s?.querySelector("adsgram-task");if(!s||!o)return;let r=0;const b=p=>{p&&re();const l=s.closest('[data-role="adsgram-task-section"]');l?l.remove():s.remove(),e.onUnavailable?.(),e.onUpdated()};o.addEventListener("reward",()=>{const p=Date.now();p-r<1500||(r=p,oe(),d.queueGoldenCrate(1),y.playRarityFanfare("legendary"),i.haptic("success"),i.trackEvent("ad_task_reward",{block_id:ba,source:e.source,reward:"golden_crate"}),i.reportAdConversion(1),e.onToast(`${a("shopTaskToast")}: ${a("goldenShort")}!`),e.onUpdated(),e.onRewarded?.(),e.onGoldenGranted?.())});let v=!1;const h=(p,l)=>{v||(v=!0,i.trackEvent("ad_task_error",{block_id:ba,source:e.source,reason:p.slice(0,32)})),b(l)};o.addEventListener("onBannerNotFound",()=>h("banner_not_found",!0)),o.addEventListener("bannerNotFound",()=>h("banner_not_found",!0)),o.addEventListener("onError",()=>h("sdk_error",!1)),o.addEventListener("error",()=>h("sdk_error",!1)),o.addEventListener("onTooLongSession",()=>h("too_long_session",!1)),o.addEventListener("tooLongSession",()=>h("too_long_session",!1))}function Se(t,e){const s=(l,c,u,n,$)=>{if(!i.isProductVisibleInShop(l))return"";const x=i.hasPurchase(l),L=ta(l),D=!x&&$?.badge?`<span class="shop-bundle-pill">${A($.badge)}</span>`:"";return`
      <div class="shop-row ${$?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${$?.featured?"is-bundle":""}">${k(c,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${u}</b>
            ${D}
          </div>
          <div class="shop-desc">${n}</div>
        </div>
        <button class="btn ${x?"btn-secondary btn-disabled":"btn-primary"} iap-price-btn" type="button" data-buy="${l}" ${x?"disabled":""}>
          ${x?`${g("check","sm")} ${a("purchased")}`:L}
        </button>
      </div>
    `};let o=!1,r=!1;const b=()=>{const c=[i.hasPurchase("pack_starter")?"":s("pack_starter","gift",a("iapPackStarterTitle"),a("iapPackStarterDesc"),{featured:!0,badge:a("iapPackStarterBadge")}),s("pack_boost","xray",a("iapPackBoostTitle"),a("iapPackBoostDesc"),{badge:a("iapPackBoostBadge")}),s("pack_golden","gift",a("iapPackGoldenTitle"),a("iapPackGoldenDesc"),{badge:a("iapPackGoldenBadge")}),s("pack_mega","crown",a("iapPackMegaTitle"),a("iapPackMegaDesc"),{featured:!0,badge:a("iapPackMegaBadge")})].filter(Boolean).join(""),u=[s("tycoon_bundle","crown",a("iapTycoonBundleTitle"),a("iapTycoonBundleDesc"),{featured:!0,badge:a("iapBundleBadge")}),s("no_ads","noAds",a("iapNoAdsTitle"),a("iapNoAdsDesc")),s("vip_pass","star",a("iapVipPassTitle"),a("iapVipPassDesc")),s("master_pass","polisher",a("iapMasterPassTitle"),a("iapMasterPassDesc")),s("unlimited_xray","xray",a("iapXrayTitle"),a("iapXrayDesc"))].filter(Boolean).join(""),n=X(),$=`
        <div class="shop-row">
          <div class="shop-icon">${k("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgShareInviteTitle")}</b>
              ${n?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${T} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc" data-role="tg-invite-desc">${n?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${g("share","sm")} ${a("tgShareBtn")}</button>
        </div>
        `,x=sa()?`
        <div class="shop-row">
          <div class="shop-icon">${k("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgStoryTitle")}</b>
              ${n?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#7C4DFF">+${T} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc" data-role="tg-story-desc">${n?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${g("sparkle","sm")} ${a("tgStoryBtn")}</button>
        </div>
        `:"",L=!Ra(),D=!o&&aa()?`
        <div class="shop-row" data-role="tg-home-row">
          <div class="shop-icon">${k("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${L?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${G} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${L?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${g("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",f=J(r)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${a("shopSecFreeTask")}</div>
        <div class="shop-list">${ka()}</div>
      </div>
      `:"",C=`
      <div class="shop-section-label">${a("shopSecBonuses")}</div>
      <div class="shop-list">
        ${D}
        ${$}
        ${x}
      </div>
      `;return`
      ${f}
      ${c?`
            <div class="shop-section-label">${a("shopSecQuickPacks")}</div>
            <div class="shop-list">${c}</div>
          `:""}
      ${u?`
            <div class="shop-section-label">${a("shopSecPremium")}</div>
            <div class="shop-list">${u}</div>
          `:""}
      ${C}
    `};let v=null;const h=["pack_starter","pack_boost","pack_golden","pack_mega","no_ads","unlimited_xray","vip_pass","master_pass","tycoon_bundle"],p=()=>h.map(l=>`${l}:${i.isProductVisibleInShop(l)?1:0}:${i.hasPurchase(l)?1:0}:${i.getProductPrice(l)}`).join("|");t.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${k("shop","lg")} ${a("shopTitle")}</div>
      </div>
      <div class="modal-scroll-body">
      <div class="shop-body" data-role="shop-body">${b()}</div>
      <div class="shop-legal-links">
        <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
        <span aria-hidden="true">&bull;</span>
        <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
      </div>
      <div data-role="shop-dev-slot"></div>
      </div>
    </div>
  `,l=>{let c=!1,u=p();const n=l.querySelector('[data-role="shop-body"]'),$=()=>{n&&(u=p(),n.innerHTML=b(),D())};v=i.onStoreDataChange(()=>{if(c||!l.isConnected)return;p()!==u&&$()});const x=()=>{n?.querySelectorAll('[data-role="tg-share-pill"]').forEach(S=>S.remove());const f=n?.querySelector('[data-role="tg-invite-desc"]');f&&(f.textContent=a("tgShareInviteDesc"));const C=n?.querySelector('[data-role="tg-story-desc"]');C&&(C.textContent=a("tgStoryDesc"))},L=f=>{c=f,t.setDismissible(!f),l.querySelectorAll(".shop-body button").forEach(C=>{C.dataset.buy?C.disabled=f||i.hasPurchase(C.dataset.buy):C.disabled=f})},D=()=>{n&&(n.querySelectorAll("[data-buy]").forEach(f=>{f.addEventListener("click",async()=>{if(c)return;const C=f.dataset.buy;L(!0);const S=await i.buyProduct(C);if(S.ok){const F=ma(C,S.orderId);F.granted?(e.onToast(F.toastText),e.onUpdated(),F.grantedGolden?(l.isConnected&&t.close(),e.onGoldenGranted?.()):l.isConnected&&L(!1)):(d.onIapPurchased(),y.playRarityFanfare("legendary"),e.onToast(`${a("purchased")}!`),e.onUpdated(),l.isConnected&&t.close())}else S.sessionExpired&&e.onToast(a("sessionExpiredToast")),l.isConnected&&(i.hasPurchase(C)?(L(!1),$()):L(!1))})}),wa(n,{source:"shop",onUnavailable:()=>{r=!0},onRewarded:()=>{l.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),n.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{c||(y.playClick(),K(Aa(I()))&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:d.data.currentLocation}),V()&&(d.refillXray(T),y.playUpgrade(),e.onToast(`+${T} ${a("xrayScan")}!`),e.onUpdated(),x())))}),n.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{c||(y.playClick(),oa(ga(I()),a("tgStoryWidgetName"))&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:d.data.currentLocation}),V()&&(d.refillXray(T),y.playUpgrade(),e.onToast(`+${T} ${a("xrayScan")}!`),e.onUpdated(),x())))}),n.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(c)return;y.playClick(),fa(()=>{o=!0,i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:d.data.currentLocation}),Q()&&(d.refillXray(G),y.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),l.isConnected&&l.querySelector('[data-role="tg-home-row"]')?.remove()})&&i.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:d.data.currentLocation})}))};if(D(),l.querySelectorAll('[data-act="close"]').forEach(f=>{f.addEventListener("click",()=>{c||(y.playClick(),t.close())})}),aa()&&qa(f=>{(f==="unsupported"||f==="added")&&(o=!0,f==="added"&&Q()&&(d.refillXray(G),y.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),l.isConnected&&l.querySelector('[data-role="tg-home-row"]')?.remove())}),l.querySelectorAll("[data-legal]").forEach(f=>{f.addEventListener("click",C=>{const S=window.Telegram?.WebApp;typeof S?.openLink=="function"&&(C.preventDefault(),S.openLink(f.href))})}),be()&&e.devActions){const f=l.querySelector('[data-role="shop-dev-slot"]'),C=e.devActions;f&&Na(()=>Wa(()=>import("./devShopPanel-ClX7OhiW.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url)).then(S=>{!S||!f.isConnected||S.mountShopDevPanel(f,t,C,{isBusy:()=>c,setBusy:L,rerenderBody:$})})}},{onClose:()=>{v?.(),v=null,ha()}})}function xe(t,e){const s=!i.hasPurchase("pack_starter")&&i.isProductVisibleInShop("pack_starter"),o=s?"pack_starter":"pack_boost",r=s||i.isProductVisibleInShop("pack_boost"),b=J(!1);if(!r&&!b)return!1;const v=ta(o),h=o==="pack_starter"?a("iapPackStarterTitle"):a("iapPackBoostTitle"),p=o==="pack_starter"?a("iapPackStarterDesc"):a("iapPackBoostDesc"),l=o==="pack_starter"?a("iapPackStarterBadge"):a("starterOfferBadge"),u=r?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${k(o==="pack_starter"?"gift":"xray","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${h}</b>
            <span class="shop-bundle-pill">${A(l)}</span>
          </div>
          <div class="shop-desc">${p}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${v}
        </button>
      </div>
    `:"",n=b?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${r?`<div class="starter-offer-or">${A(a("starterOfferOrFree"))}</div>`:""}
        ${ka()}
      </div>
    `:"";return i.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${r?o:"noiap"}_${b?"task":"notask"}`,location_id:d.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${k("sparkle","lg")} ${a("starterOfferTitle")}</div>
        <div class="starter-offer-sub">${a("starterOfferSub")}</div>
      </div>
      ${u}
      ${n}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${a("starterOfferLater")}</button>
    </div>
  `,$=>{let x=!1;const L=$.querySelector('[data-act="buy-starter"]');L?.addEventListener("click",async()=>{if(x)return;x=!0,t.setDismissible(!1),L.disabled=!0;const D=await i.buyProduct(o);if(D.ok){const f=ma(o,D.orderId);i.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:o,location_id:d.data.currentLocation}),e.onToast(f.toastText),e.onUpdated(),$.isConnected&&t.close(),f.grantedGolden&&e.onGoldenGranted?.()}else D.sessionExpired&&e.onToast(a("sessionExpiredToast")),$.isConnected&&(x=!1,i.hasPurchase(o)?t.close():L.disabled=!1)}),wa($,{source:"starter_offer",onUnavailable:()=>{!r&&$.isConnected&&t.close()},onRewarded:()=>{$.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),$.querySelectorAll('[data-act="close"]').forEach(D=>{D.addEventListener("click",()=>{x||(y.playClick(),t.close())})})},{dismissible:!1}),!0}function _e(t,e){const s=i.isProductVisibleInShop("tycoon_bundle")&&!i.hasPurchase("tycoon_bundle"),o=i.isProductVisibleInShop("pack_mega");if(!s&&!o)return!1;const r=s?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${k("crown","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("iapTycoonBundleTitle")}</b>
            <span class="shop-bundle-pill">${A(a("iapBundleBadge"))}</span>
          </div>
          <div class="shop-desc">${a("iapTycoonBundleDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-buy-offer="tycoon_bundle">
          ${ta("tycoon_bundle")}
        </button>
      </div>
    `:"",b=o?`
      <div class="shop-row">
        <div class="shop-icon">${k("gift","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("iapPackMegaTitle")}</b>
            <span class="shop-bundle-pill">${A(a("iapPackMegaBadge"))}</span>
          </div>
          <div class="shop-desc">${a("iapPackMegaDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-buy-offer="pack_mega">
          ${ta("pack_mega")}
        </button>
      </div>
    `:"";return i.trackEvent("milestone_reached",{milestone_id:"tycoon_offer_shown",target_id:`${s?"tycoon":"notycoon"}_${o?"mega":"nomega"}`,location_id:d.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${k("crown","lg")} ${a("tycoonOfferTitle")}</div>
        <div class="starter-offer-sub">${a("tycoonOfferSub")}</div>
      </div>
      ${r}
      ${b}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${a("starterOfferLater")}</button>
    </div>
  `,v=>{let h=!1;const p=Array.from(v.querySelectorAll("[data-buy-offer]")),l=c=>{h=c,p.forEach(u=>{u.disabled=c})};p.forEach(c=>{c.addEventListener("click",async()=>{if(h)return;const u=c.dataset.buyOffer;l(!0);const n=await i.buyProduct(u);if(n.ok){const $=ma(u,n.orderId);$.granted?(e.onToast($.toastText),e.onUpdated(),v.isConnected&&t.close(),$.grantedGolden&&e.onGoldenGranted?.()):(d.onIapPurchased(),y.playRarityFanfare("mythic"),i.haptic("success"),e.onToast(`${a("purchased")}!`),e.onUpdated(),v.isConnected&&t.close()),i.trackEvent("milestone_reached",{milestone_id:"tycoon_offer_bought",target_id:u,location_id:d.data.currentLocation})}else n.sessionExpired&&e.onToast(a("sessionExpiredToast")),v.isConnected&&l(!1)})}),v.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{h||(y.playClick(),t.close())})})},{dismissible:!1}),!0}function Te(t,e,s,o,r){const b=$a[e.rarity],v=!o&&s.cityId==="tokyo"&&!d.data.unlockedLocations.includes("akihabara"),h=!o&&!s.cityId&&e.rarity==="common"&&ae(d.data.currentLocation).order>=3,p=v?"museumHintTokyo":h?"museumHintCommonLondon":e.rarity==="common"?"museumHintCommon":e.rarity==="rare"||e.rarity==="epic"?"museumHintMid":"museumHintHigh",l=a("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${b.color}; --rar-glow:${b.glow}; --hall-color:${s.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${k(s.icon,"sm")}
        <span>${U(s.name)}</span>
      </div>

      <div class="exhibit-stage ${o?"is-owned":"is-locked"} ${e.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${ee(e,{size:118})}</div>
      </div>

      <div class="exhibit-title">${o?U(e.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${b.darkText?"rar-dark":""}" style="background:${b.color}">${U(b.name)}</span>
      </div>

      ${o?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${a("estValue")}: <b>${B(e.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${l}</div>
            </div>
            ${sa()?`<div class="exhibit-share-row">
                    <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                      ${g("share","sm")} ${a("tgShareBtn")}${X()?` +${T}`:""}
                    </button>
                    <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                      ${g("sparkle","sm")} ${a("tgStoryBtn")}
                    </button>
                  </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                    ${g("share","sm")} ${a("tgShareBtn")}${X()?` (+${T} ${a("xrayScan")})`:""}
                  </button>`}
          `:`<div class="exhibit-hint-box">${a(p)}</div>`}
    </div>
  `,c=>{if(o){const u=c.querySelector('[data-act="tg-share-exhibit"]'),n=c.querySelector('[data-act="tg-story-exhibit"]'),$=()=>{u&&(u.innerHTML=`${g("share","sm")} ${a("tgShareBtn")}`)};u?.addEventListener("click",()=>{y.playClick(),K(ce(I(),U(e.name),U(b.name),B(e.baseValue)))&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${e.rarity}`,location_id:d.data.currentLocation}),V()&&(d.refillXray(T),y.playUpgrade(),r?.(`+${T} ${a("xrayScan")}!`,"xray"),$()))}),n?.addEventListener("click",()=>{y.playClick(),oa(ga(I(),U(e.name),U(b.name),B(e.baseValue)),a("tgStoryWidgetName"))&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${e.rarity}`,location_id:d.data.currentLocation}),V()&&(d.refillXray(T),y.playUpgrade(),r?.(`+${T} ${a("xrayScan")}!`,"xray"),$()))})}c.querySelectorAll('[data-act="close"]').forEach(u=>{u.addEventListener("click",()=>{y.playClick(),t.close()})})})}function Ce(t){y.playRarityFanfare("mythic"),i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tokyo_city_unlocked",target_id:"akihabara",location_id:"akihabara"}),t.open(`
    <div class="modal-card modal-wide tokyo-welcome-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="tokyo-welcome-hero">
        <div class="tokyo-welcome-crest">${k("torii",38)}</div>
        <div class="modal-title">${a("tokyoWelcomeTitle")}</div>
        <div class="tokyo-welcome-sub">${a("tokyoWelcomeSub")}</div>
      </div>
      <div class="tokyo-welcome-list">
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${k("map","md")}</span>
          <span>${a("tokyoWelcomeRow1")}</span>
        </div>
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${k("museum","md")}</span>
          <span>${a("tokyoWelcomeRow2")}</span>
        </div>
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${k("sparkle","md")}</span>
          <span>${a("tokyoWelcomeRow3")}</span>
        </div>
      </div>
      <button class="btn btn-primary btn-wide tokyo-welcome-cta" type="button" data-act="close">
        ${g("parcel","sm")} ${a("tokyoWelcomeBtn")}
      </button>
    </div>
  `,e=>{e.querySelectorAll('[data-act="close"]').forEach(s=>{s.addEventListener("click",()=>{y.playClick(),t.close()})})})}function Ee(t,e){i.trackEvent("milestone_reached",{milestone_id:"home_nudge_shown",target_id:"legendary_find",location_id:d.data.currentLocation}),t.open(`
    <div class="modal-card starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${k("parcel","lg")} ${a("tgHomeTitle")}</div>
        <div class="starter-offer-sub">${a("tgHomeDescBonus")}</div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-tg-home btn-wide" type="button" data-act="add-home">
          ${a("tgHomeBtn")} (+${G} ${g("xray","sm")})
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("starterOfferLater")}</button>
      </div>
    </div>
  `,s=>{let o=!1;s.querySelector('[data-act="add-home"]')?.addEventListener("click",()=>{if(o)return;o=!0,y.playClick(),fa(()=>{Q()&&(d.refillXray(G),y.playUpgrade(),i.haptic("success"),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),i.trackEvent("milestone_reached",{milestone_id:"home_nudge_added",target_id:"legendary_find",location_id:d.data.currentLocation}),s.isConnected&&t.close()})?window.setTimeout(()=>{o=!1},1500):(o=!1,s.isConnected&&t.close())}),s.querySelectorAll('[data-act="close"]').forEach(r=>{r.addEventListener("click",()=>{y.playClick(),t.close()})})},{onClose:()=>ha()})}export{be as isDevToolsEnabled,ue as showDailyModal,fe as showDailyParcelResultModal,ge as showDuelInviteModal,ke as showDuelResultModal,Ee as showHomeScreenNudgeModal,we as showLeaderboardModal,Te as showMuseumExhibitModal,he as showOfflineModal,Se as showShopModal,xe as showStarterOfferModal,Ce as showTokyoWelcomeModal,_e as showTycoonOfferModal};
