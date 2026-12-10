const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./devShopPanel-DVlnltv0.js","./bootstrapGame-CuGUE0JE.js","./index-BqFSKlVT.js","./telegramShare-blfvx5go.js","./bootstrapGame-B57ubYrr.css"])))=>i.map(i=>d[i]);
import{b as Wa,p as i,l as Xa,_ as ja}from"./index-BqFSKlVT.js";import{s as d,D as Ta,g as Ya,a as Za,b as Qa,c as Ka,p as Ba,d as La,t as a,f as B,u as f,h as ya,e as za,i as Ja,M as ae,j as g,k as p,l as Da,m as va,n as ee,R as $a,o as te,q as U,r as se,v as I,w as J,x as ma,y as oe,z as ie,A as le,T as ba,B as de,C as ne,E as re,F as ce,G as ue,H as pe}from"./bootstrapGame-CuGUE0JE.js";import{d as ha,e as sa,f as T,g as j,h as qa,o as oa,j as V,k as G,l as fa,m as K,n as ye,p as ga,a as aa,b as Ra,q as Q,i as Aa,s as Ma}from"./telegramShare-blfvx5go.js";function A(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ea(t,e=!1){return t.map(s=>{const o=$a[s];return`<span class="rar-tag ${e?"is-compact":""} ${o.darkText?"rar-dark":""}" style="background:${o.color}">${U(o.name)}</span>`}).join("")}function Ha(t){const e=$a[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${e.color}" aria-hidden="true"></i><b>${U(e.name)}</b></span>`}function ta(t){const e=i.getProductPriceInfo(t);return e?.currencyCode==="XTR"&&e.value?`<span>${A(e.value)}</span>${g("tgStar",19,"iap-star-ico")}`:A(e?.label||i.getProductPrice(t))}function Fa(t,e,s,o){const u=t.querySelector('[data-act="tg-remind"]');u?.addEventListener("click",async()=>{if(o?.())return;u.disabled=!0,p.playClick();const y=await i.requestBotReminders();t.isConnected&&(y?(d.refillXray(1),p.playUpgrade(),i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:e,location_id:d.data.currentLocation}),s(a("tgRemindEnabledToast")),u.remove()):u.disabled=!1)})}function ke(t,e,s,o){const u=i.isRewardedAvailable();t.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${g("ruble","hero")}</div>
      <div class="modal-head-group">
        <div class="modal-title">${a("offlineTitle")}</div>
        <div class="modal-desc">${a("offlineDesc")}</div>
      </div>
      <div class="modal-big-amount">+${B(e)}</div>
      <div class="modal-actions">
        ${u?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${f("video","sm")} ${a("collectDoubleAd")} (+${B(e*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${a("collectNormal")}
        </button>
      </div>
    </div>
  `,y=>{let $=!1;const b=Array.from(y.querySelectorAll("button")),c=l=>{b.forEach(r=>{r.disabled=l})};y.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{$||d.pendingOfflineCoins<=0||($=!0,c(!0),d.claimOfflineCoins(1),p.playCoins(),t.close(),s())}),y.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if($||d.pendingOfflineCoins<=0)return;$=!0,c(!0);const l=await i.showRewardedVideo("offline_double");if(y.isConnected){if(d.pendingOfflineCoins<=0){t.close();return}l?(d.claimOfflineCoins(2),p.playRarityFanfare("epic"),t.close(),s()):($=!1,c(!1),o?.(a("adUnavailable")))}})},{dismissible:!1})}function Ca(t){const e="#2B1B12",s="#FFF394",o="#FFE44D",u="#FFAD14",y="#DF8708",$="#FFFDF6",b=(r,v,n,m,x=!1)=>{const q=n*.72,L=m?Math.max(2,n*.14):Math.max(1.8,n*.12),k=x?u:o,C=x?"#EA930C":u,S=n/16,H=m?`<path d="M${(r+3.4*S).toFixed(1)} ${(v-3*S).toFixed(1)} A${(4.4*S).toFixed(1)} ${(4.4*S).toFixed(1)} 0 1 0 ${(r+3.4*S).toFixed(1)} ${(v+3*S).toFixed(1)} M${r.toFixed(1)} ${(v-5.8*S).toFixed(1)} V${(v+5.8*S).toFixed(1)}" fill="none" stroke="${e}" stroke-width="${(2.3*S).toFixed(1)}"/>`:"";return`
      <circle cx="${r}" cy="${(v+L).toFixed(1)}" r="${n}" fill="${y}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${r}" cy="${v}" r="${n}" fill="${k}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${r}" cy="${v}" r="${q.toFixed(1)}" fill="${C}"/>
      <path d="M${(r-n*.62).toFixed(1)} ${(v-n*.34).toFixed(1)} A${(n*.72).toFixed(1)} ${(n*.72).toFixed(1)} 0 0 1 ${(r+n*.25).toFixed(1)} ${(v-n*.68).toFixed(1)}" fill="none" stroke="${$}" stroke-width="2.2" opacity="0.88"/>
      ${H}
    `},c=(r,v,n,m,x,q=!1)=>{const L=(r-n).toFixed(1),k=(r+n).toFixed(1),C=(v+x).toFixed(1),S=v.toFixed(1),H=`M${L} ${S} V${C} A${n} ${m} 0 0 0 ${k} ${C} V${S} Z`,ia=`M${(r+n*.25).toFixed(1)} ${S} V${(v+x+m*.968).toFixed(1)} A${n} ${m} 0 0 0 ${k} ${C} V${S} Z`,Y=`M${(r-n*.68).toFixed(1)} ${(v+m*.62).toFixed(1)} V${(v+x+m*.62).toFixed(1)}`,la=q?`
        <ellipse cx="${r}" cy="${S}" rx="${(n*.64).toFixed(1)}" ry="${(m*.56).toFixed(1)}" fill="${u}"/>
        <path d="M${(r-n*.56).toFixed(1)} ${(v-m*.2).toFixed(1)} Q${r} ${(v-m*.78).toFixed(1)} ${(r+n*.44).toFixed(1)} ${(v-m*.26).toFixed(1)}" fill="none" stroke="${$}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${H}" fill="${u}"/>
      <path d="${ia}" fill="${y}" opacity="0.72"/>
      <path d="${Y}" stroke="${s}" stroke-width="3" opacity="0.7"/>
      <path d="${H}" fill="none" stroke="${e}" stroke-width="2.4"/>
      <ellipse cx="${r}" cy="${S}" rx="${n}" ry="${m}" fill="${o}" stroke="${e}" stroke-width="2.4"/>
      ${la}
    `};let l="";switch(t){case 1:l=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${b(32,27,17,!0,!1)}
      `;break;case 2:l=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${b(40.5,23,13.5,!1,!0)}
        ${b(23.5,30,15.2,!0,!1)}
      `;break;case 3:l=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${c(32,37.5,16,6.2,5.5,!1)}
        ${c(33.2,29.5,16,6.2,5.5,!1)}
        ${c(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:l=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${c(41,38.5,13,5.1,4.8,!1)}
        ${c(41.8,31.5,13,5.1,4.8,!1)}
        ${c(40.5,24.5,13,5.1,4.8,!1)}
        ${c(41.2,17.5,13,5.1,4.8,!0)}
        ${c(22.5,40,12.8,5,4.8,!1)}
        ${c(21.5,33,12.8,5,4.8,!0)}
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
        <circle cx="32" cy="33.5" r="6" fill="${u}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${e}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${c(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:l=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${u}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${u}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${e}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${e}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${u}" stroke="${e}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${u}" stroke="${e}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${o}" stroke="${e}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${$}" stroke-width="1.8" opacity="0.9"/>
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
        <polygon points="32,36 54,25 54,46 32,57" fill="${u}"/>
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
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${$}" stroke="${e}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${l}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${l}</g></svg>`}function Ea(){const t=new Date,e=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+1,0,0,0),s=Math.max(0,Math.floor((e-t.getTime())/1e3)),o=String(Math.floor(s/3600)).padStart(2,"0"),u=String(Math.floor(s%3600/60)).padStart(2,"0"),y=String(s%60).padStart(2,"0");return`${o}:${u}:${y}`}function be(t,e,s,o,u,y){const $=d.canClaimDaily(),b=d.data.dailyStreak%Ta.length,c=$?b:-1,l=Ta.map((h,E)=>Ya(E,d.data)),r=l[b],v=Za(),n=Qa(),m=Ka(),x=Ba(),q=!!u,L=q?La():0,k=h=>$?h<b:b===0?!0:h<b,C=(h,E)=>{const D=k(E),P=E===c;return`
      <div
        class="daily-cell ${D?"claimed":""} ${P?"today":""}"
        ${P?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          <span>${P?a("dailyTodayTag"):`${a("dayLabel")} ${h.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${Ca(h.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${B(h.coins)}</div>
          <div class="daily-xray-chip">${f("xray","xs")} <span>+${h.xrayCharges}</span></div>
        </div>
      </div>
    `},S=l.slice(0,6).map(C).join(""),H=l[6],ia=k(6),Y=c===6,la=`
    <div
      class="daily-cell day7 ${ia?"claimed":""} ${Y?"today":""}"
      ${Y?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${Ca(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${a("dayLabel")} 7</span>
          ${Y?`<span class="daily-grand-pill">${a("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${B(H.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item">${f("xray","xs")} +${H.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${f("parcel","xs")} ${a("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `,Ua={open_parcels:"dqOpenParcels",clean_items:"dqCleanItems",sell_items:"dqSellItems"};let da=!1,na=!1,Sa=!1;const ra=()=>d.data.parcelsOpened>=2&&!oe()&&J(na);let N=y?.initialTab??(!$&&(ya()||n&&ra())?"tasks":"rewards");const ca=()=>{const h=ne(d.data),E=h.quests.map(R=>{const z=Math.max(0,Math.min(100,Math.round(R.progress/R.target*100))),W=R.done&&!R.claimed;return`
          <div class="dq-card${W?" is-ready":""}${R.claimed?" is-claimed":""}">
            <div class="dq-main">
              <div class="dq-head">
                <span class="dq-title">${a(Ua[R.id])}</span>
                <span class="dq-count">${R.progress}/${R.target}</span>
              </div>
              <div class="dq-bar-track"><div class="dq-bar-fill" style="width:${z}%"></div></div>
              <div class="dq-rewards">
                ${R.rewardXray>0?`<span class="dq-reward-chip">${f("xray","xs")} +${R.rewardXray}</span>`:""}
                <span class="dq-reward-chip is-coin">+${B(R.rewardCoins)}</span>
              </div>
            </div>
            <div class="dq-cta">
              ${R.claimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${f("check","xs")} ${a("dqDoneLabel")}</button>`:`<button class="btn ${W?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest="${R.id}" ${W?"":"disabled"}>${a("dqClaimShort")}</button>`}
            </div>
          </div>
        `}).join(""),D=Math.round(h.claimedCount/h.totalCount*100),P=`
      <div class="dq-card dq-bonus-card${h.bonusReady?" is-ready":""}${h.bonusClaimed?" is-claimed":""}">
        <div class="dq-main">
          <div class="dq-head">
            <span class="dq-title">${a("dqBonusTitle")}</span>
            <span class="dq-count">${h.claimedCount}/${h.totalCount}</span>
          </div>
          <div class="dq-bar-track"><div class="dq-bar-fill is-gold" style="width:${D}%"></div></div>
          <div class="dq-rewards">
            <span class="dq-reward-chip">${f("xray","xs")} +${h.bonusXray}</span>
            <span class="dq-reward-chip is-coin">+${B(h.bonusCoins)}</span>
          </div>
        </div>
        <div class="dq-cta">
          ${h.bonusClaimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${f("check","xs")} ${a("dqDoneLabel")}</button>`:`<button class="btn ${h.bonusReady?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest-bonus="1" ${h.bonusReady?"":"disabled"}>${a("dqClaimShort")}</button>`}
        </div>
      </div>
    `;return`
      <div class="shop-section-label">${a("dailyQuestsSecTitle")}</div>
      <div class="dq-list">${E}${P}</div>
    `},Ia=()=>{const h=j(),E=!Aa(),D=!da&&aa()?`
        <div class="shop-row" data-role="tg-home-row">
          <div class="shop-icon">${g("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${E?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${G} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${E?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${f("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",P=`
      <div class="shop-row">
        <div class="shop-icon">${g("share","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("tgShareInviteTitle")}</b>
            ${h?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${T} ${f("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-invite-desc">${h?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
        </div>
        <button class="btn btn-tg-share" type="button" data-act="tg-invite">${f("share","sm")} ${a("tgShareBtn")}</button>
      </div>
    `,R=sa()?`
      <div class="shop-row">
        <div class="shop-icon">${g("sparkle","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("tgStoryTitle")}</b>
            ${h?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#7C4DFF">+${T} ${f("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-story-desc">${h?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
        </div>
        <button class="btn btn-tg-story" type="button" data-act="tg-story">${f("sparkle","sm")} ${a("tgStoryBtn")}</button>
      </div>
      `:"";return`
      <div class="shop-section-label">${a("shopSecBonuses")}</div>
      <div class="shop-list">${D}${P}${R}</div>
    `},Va=$||!n,Oa=ya()||ra();t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${g("gift","lg")} ${a("dailyTitle")}</div>
        <div class="modal-seg-tabs" role="tablist">
          <button class="modal-seg-tab${N==="rewards"?" is-active":""}" type="button" role="tab" data-daily-tab="rewards">
            <span>${a("dailyTabRewards")}</span>
            <span class="tab-dot" data-tab-dot="rewards" style="display:${Va?"block":"none"}"></span>
          </button>
          <button class="modal-seg-tab${N==="tasks"?" is-active":""}" type="button" role="tab" data-daily-tab="tasks">
            <span>${a("dailyTabTasks")}</span>
            <span class="tab-dot" data-tab-dot="tasks" style="display:${Oa?"block":"none"}"></span>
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
                <div class="shop-icon">${g("parcel","lg")}</div>
                <div class="daily-challenge-info">
                  <div class="daily-challenge-title">
                    <span>${a("dailyBoxTitle")} #${n.num}</span>
                  </div>
                  <div class="daily-challenge-rarities" aria-label="${A(n.rarities.join(", "))}">
                    ${ea(n.rarities,!0)}
                  </div>
                  <div class="daily-challenge-meta">
                    <span>${a("dailyBoxTomorrowHint")} #${x.num}:</span> ${Ha(x.topRarity)}
                  </div>
                </div>
              </div>
              <button class="btn btn-tg-share btn-wide daily-challenge-cta" type="button" data-act="daily-box-share">
                ${f("share","sm")} ${a("duelShareBtn")}
              </button>
            </div>
          `:`
            <div class="daily-challenge-card">
              <div class="shop-icon">${g("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("dailyBoxTitle")} #${v}</span>
                  ${m.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${a("dailyBoxStreakBadge")} ${m.current}${a("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">${a("dailyBoxDesc")}</div>
                <div class="daily-challenge-meta">
                  ${a("dailyBoxStreakReward")}: <span style="white-space:nowrap">${za}${a("dayShortSuffix")} = +${Ja} ${f("xray","xs")}</span>
                </div>
              </div>
              <button class="btn btn-tg-home" type="button" data-act="daily-box-open">${a("dailyBoxOpenBtn")}</button>
            </div>
          `:""}
      ${q?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${g("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${L}/${ae}</span>
                </div>
                <div class="daily-challenge-desc">
                  ${L>0?a("duelCardDesc"):a("duelCardEmpty")}
                </div>
              </div>
              <button class="btn ${L<=0?"btn-secondary btn-disabled":"btn-tg-share"}" type="button" data-act="friend-duel-open" ${L<=0?"disabled":""}>
                ${a("duelCardBtn")}
              </button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${$?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${f("check","md")} ${a("claimBtn")} ${B(r.coins)}
              </button>
              ${i.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${f("video","sm")} ${a("collectDoubleAd")} (${B(r.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${a("claimedToday")}</div>
                <div class="daily-countdown-row">
                  <span>${a("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${Ea()}</b>
                </div>
              </div>
            `}
        ${i.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${f("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
      <div class="daily-tab-panel" data-daily-panel="tasks" style="display:${N==="tasks"?"flex":"none"}"></div>
      </div>
    </div>
  `,h=>{let E=!1;const D=h.querySelector('[data-daily-panel="tasks"]'),P=h.querySelector('[data-daily-panel="rewards"]'),R=()=>{const w=h.querySelector('[data-tab-dot="tasks"]');w&&(w.style.display=ya()||ra()?"block":"none")},z=()=>{if(!D||Sa)return;Sa=!0,y?.onTasksViewed?.();const w=J(na)?`
            <div class="shop-task-section" data-role="adsgram-task-section">
              <div class="shop-section-label">${a("shopSecFreeTask")}</div>
              <div class="shop-list">${ka()}</div>
            </div>
          `:"";D.innerHTML=`
          ${w}
          <div class="dq-section" data-role="dq-section">${ca()}</div>
          <div class="dq-social-section">${Ia()}</div>
        `;const _=()=>{const M=D.querySelector('[data-role="dq-section"]');M&&(M.querySelectorAll("[data-claim-quest]").forEach(F=>{F.addEventListener("click",()=>{if(E)return;const Z=F.dataset.claimQuest;if(!Z)return;const O=re(Z,d.data);O&&(d.addMoney(O.coins),O.xray>0&&d.refillXray(O.xray),d.saveNow(!0),p.playRarityFanfare("rare"),i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:Z,location_id:d.data.currentLocation}),s(O.xray>0?`+${B(O.coins)} • +${O.xray} ${a("xrayScan")}`:`+${B(O.coins)}`),y?.onUpdated?.(),M.innerHTML=ca(),_(),R())})}),M.querySelector("[data-claim-quest-bonus]")?.addEventListener("click",()=>{if(E)return;const F=ce(d.data);F&&(d.addMoney(F.coins),d.refillXray(F.xray),d.saveNow(!0),p.playRarityFanfare("legendary"),i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:"all_bonus",location_id:d.data.currentLocation}),s(`+${B(F.coins)} • +${F.xray} ${a("xrayScan")}`),y?.onUpdated?.(),M.innerHTML=ca(),_(),R())}))};_(),wa(D,{source:"daily_tasks",onUnavailable:()=>{na=!0,R()},onRewarded:()=>{R(),y?.onUpdated?.(),h.isConnected&&t.close()},onGoldenGranted:e,onToast:s,onUpdated:()=>{y?.onUpdated?.(),R()}});const X=()=>{D.querySelectorAll('[data-role="tg-share-pill"]').forEach(Z=>Z.remove());const M=D.querySelector('[data-role="tg-invite-desc"]');M&&(M.textContent=a("tgShareInviteDesc"));const F=D.querySelector('[data-role="tg-story-desc"]');F&&(F.textContent=a("tgStoryDesc"))};D.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{E||(p.playClick(),K(Ma(I()))&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"tasks_invite",location_id:d.data.currentLocation}),V()&&(d.refillXray(T),p.playUpgrade(),s(`+${T} ${a("xrayScan")}!`),y?.onUpdated?.(),X())))}),D.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{E||(p.playClick(),oa(ga(I()),a("tgStoryWidgetName"))&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"tasks_story",location_id:d.data.currentLocation}),V()&&(d.refillXray(T),p.playUpgrade(),s(`+${T} ${a("xrayScan")}!`),y?.onUpdated?.(),X())))}),D.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(E)return;p.playClick(),fa(()=>{da=!0,i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:d.data.currentLocation}),Q()&&(d.refillXray(G),p.playUpgrade(),s(a("tgHomeAddedToast")),y?.onUpdated?.()),D.isConnected&&D.querySelector('[data-role="tg-home-row"]')?.remove()})&&i.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:d.data.currentLocation})}),aa()&&Ra(M=>{(M==="unsupported"||M==="added")&&(da=!0,M==="added"&&Q()&&(d.refillXray(G),p.playUpgrade(),s(a("tgHomeAddedToast")),y?.onUpdated?.()),D.isConnected&&D.querySelector('[data-role="tg-home-row"]')?.remove())})};let W=!1;const xa=()=>{W||(W=!0,ie.trackTabOpened("tasks",d.data.parcelsOpened))},Ga=w=>{E||(N=w,h.querySelectorAll("[data-daily-tab]").forEach(_=>{_.classList.toggle("is-active",_.dataset.dailyTab===w)}),P&&(P.style.display=w==="rewards"?"flex":"none"),D&&(D.style.display=w==="tasks"?"flex":"none"),w==="tasks"&&(xa(),z()))};h.querySelectorAll("[data-daily-tab]").forEach(w=>{w.addEventListener("click",()=>{const _=w.dataset.dailyTab;!_||_===N||(p.playClick(),Ga(_))})}),N==="tasks"&&(xa(),z());const Na=Array.from(h.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),ua=w=>{t.setDismissible(!w),Na.forEach(_=>{_ instanceof HTMLButtonElement?_.disabled=w:_.setAttribute("aria-disabled",w?"true":"false")})},_a=w=>{const _=d.claimDaily(w);_&&(s(`+${B(_.coins)} • +${_.xrayCharges} ${a("xrayScan")}`),t.close(),_.freeGolden&&e())};h.querySelectorAll('[data-act="claim"]').forEach(w=>{const _=()=>{E||(E=!0,ua(!0),_a(1))};w.addEventListener("click",_),w.tagName!=="BUTTON"&&w.addEventListener("keydown",X=>{(X.key==="Enter"||X.key===" ")&&(X.preventDefault(),_())})}),h.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(E)return;E=!0,ua(!0);const w=await i.showRewardedVideo("daily_double");if(!h.isConnected){if(w){const _=d.claimDaily(2);_&&(s(`+${B(_.coins)} • +${_.xrayCharges} ${a("xrayScan")}`),_.freeGolden&&e())}return}w?_a(2):(E=!1,ua(!1),s(a("adUnavailable")))}),h.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{E||(p.playClick(),t.close(),o?.())}),h.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{n&&(p.playClick(),Pa(n,s))}),h.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{E||L<=0||(p.playClick(),t.close(),u?.())}),Fa(h,"daily_modal",s,()=>E),h.querySelectorAll('[data-act="close"]').forEach(w=>{w.addEventListener("click",()=>{E||(p.playClick(),t.close())})});const pa=h.querySelector('[data-role="daily-timer"]');if(pa){const w=window.setInterval(()=>{if(!pa.isConnected){window.clearInterval(w);return}if(d.canClaimDaily()){window.clearInterval(w),be(t,e,s,o,u,y);return}pa.textContent=Ea()},1e3)}},{onClose:()=>ha()})}function Pa(t,e){const s=B(t.totalValue),o=Da(I(),t,s),u=t.totalValue>0?va(`d${t.num}`,t.totalValue):qa;return K(o,u)?(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:d.data.currentLocation}),V()?(d.refillXray(T),p.playUpgrade(),e(`+${T} ${a("xrayScan")}!`),!0):!1):!1}function ve(t,e){const s=B(t.totalValue),o=le(I(),t,s),u=va(t.seed,Math.max(1,t.totalValue));return K(o,u)?(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:d.data.currentLocation}),V()?(d.refillXray(T),p.playUpgrade(),e(`+${T} ${a("xrayScan")}!`),!0):!1):!1}function we(t,e,s){const o=B(e.totalValue),u=sa(),y=Ba(e.date);t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="modal-title">${g("trophy","lg")} ${a("dailyBoxDoneTitle")} #${e.num}</div>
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
          <span>${a("dailyBoxTomorrowHint")} #${y.num}:</span> ${Ha(y.topRarity)}
        </div>
      </div>
      <div class="modal-desc daily-result-sub">${a("dailyBoxResultSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${f("share","sm")} ${a("duelShareBtn")}${j()?` (+${T} ${a("xrayScan")})`:""}
        </button>
        ${u?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${f("sparkle","sm")} ${a("tgStoryTitle")}
              </button>`:""}
        ${i.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${f("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,$=>{const b=$.querySelector('[data-act="share-daily"]'),c=()=>{b&&(b.innerHTML=`${f("share","sm")} ${a("duelShareBtn")}`)};b?.addEventListener("click",()=>{p.playClick(),Pa(e,s)&&c()}),$.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{p.playClick();const l=Da(I(),e,o).replace(/\n/g," | "),r=e.totalValue>0?va(`d${e.num}`,e.totalValue):qa;oa(l,a("tgStoryWidgetName"),r)&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${e.num}`,location_id:d.data.currentLocation}),V()&&(d.refillXray(T),p.playUpgrade(),s(`+${T} ${a("xrayScan")}!`),c()))}),Fa($,"daily_result",s),$.querySelectorAll('[data-act="close"]').forEach(l=>{l.addEventListener("click",()=>{p.playClick(),t.close()})})})}function Se(t,e,s){const o=e.dailyNum?`${a("dailyBoxTitle")} #${e.dailyNum}`:"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="modal-title">${g("trophy","lg")} ${a("duelInviteTitle")}</div>
      ${o?`<div class="daily-streak-pill">${A(o)}</div>`:""}
      <div class="daily-result-card">
        <div class="duel-score-label">${a("duelInviteTarget")}</div>
        <div class="daily-result-total">${B(e.targetScore)}</div>
      </div>
      <div class="modal-desc daily-result-sub">${a("duelInviteSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${f("parcel","md")} ${a("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,u=>{u.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{p.playClick(),t.close(),s()}),u.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{p.playClick(),t.close()})})})}function xe(t,e,s,o){const u=e.outcome==="win"?a("duelResultWinTitle"):e.outcome==="tie"?a("duelResultTieTitle"):e.outcome==="loss"?a("duelResultLossTitle"):a("duelResultNewTitle"),y=La()>0,$=e.diff>0?"+":e.diff<0?"-":"",b=e.outcome==="win"?"is-win":e.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="modal-title">${g("trophy","lg")} ${u}</div>
      ${e.outcome==="win"?`<div class="daily-streak-pill">${a("duelResultWinBonus")} +${ee} ${a("xrayScan")}</div>`:""}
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
              <div class="duel-diff-pill ${b}">${$}${B(Math.abs(e.diff))}</div>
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
          ${f("share","sm")} ${a("duelShareBtn")}${j()?` (+${T} ${a("xrayScan")})`:""}
        </button>
        ${y?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${a("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,c=>{const l=c.querySelector('[data-act="share-duel"]');l?.addEventListener("click",()=>{p.playClick(),ve(e,o)&&l&&(l.innerHTML=`${f("share","sm")} ${a("duelShareBtn")}`)}),c.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{p.playClick(),t.close(),s()}),c.querySelectorAll('[data-act="close"]').forEach(r=>{r.addEventListener("click",()=>{p.playClick(),t.close()})})})}function $e(){const t=ue(),e=Math.max(1,Math.floor(t/36e5)),s=Math.floor(e/24),o=e%24;return s>0?`${s}${a("dayShortSuffix")} ${o}${a("hourShortSuffix")}`:`${o}${a("hourShortSuffix")}`}async function _e(t){let e=null,s=null,o="weekly",u=0;const y=b=>b.map((c,l)=>{const r=c.isPlayer&&c.name==="YOU"?a("playerYou"):c.name||a("playerGuest"),v=A(r),n=l>0?b[l-1].rank:0,m=n>0&&c.rank>n+1?'<div class="lb-divider">• • •</div>':"",x=c.rank===1?" rank-1":c.rank===2?" rank-2":c.rank===3?" rank-3":"";return`${m}
            <div class="lb-row${x}${c.isPlayer?" me":""}">
              <span class="lb-rank">#${c.rank}</span>
              <span class="lb-name">${v}</span>
              <span class="lb-score">${B(c.score)}</span>
            </div>
          `}).join(""),$=async b=>{const c=++u;s&&(s.style.display=b==="weekly"?"flex":"none",b==="weekly"&&(s.innerHTML=`${f("clock","xs")} <span>${a("lbWeeklyResetIn")}: <b>${A($e())}</b></span>`));const l=b==="weekly"?i.getCachedWeeklyWealthLeaderboardSync():i.getCachedWealthLeaderboardSync();e&&(l&&l.length>0?e.innerHTML=y(l):e.innerHTML='<div class="modal-hint">…</div>');const r=b==="weekly"?await i.loadWeeklyWealthLeaderboard(d.getWeeklyEarned()):await i.loadWealthLeaderboard(d.data.totalEarned);if(c!==u||!e||!e.isConnected)return;if(r.entries.length>0){e.innerHTML=y(r.entries);return}if(!r.ok){const n=i.isSessionExpired()?a("sessionExpiredToast"):a("lbLoadError");e.innerHTML=`
        <div class="lb-error-box">
          <div class="modal-hint">${n}</div>
          <button class="btn btn-secondary lb-retry-btn" type="button" data-act="lb-retry">${a("retryBtn")}</button>
        </div>
      `,e.querySelector('[data-act="lb-retry"]')?.addEventListener("click",()=>{p.playClick(),$(b)});return}const v=i.isSessionExpired()?a("sessionExpiredToast"):b==="weekly"?a("lbWeeklyEmpty"):a("leaderboardEmpty");e.innerHTML=`<div class="modal-hint">${v}</div>`};t.open(`
    <div class="modal-card modal-wide lb-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="lb-modal-head">
        <div class="modal-title">${g("trophy","lg")} ${a("leaderboardTitle")}</div>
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
  `,b=>{e=b.querySelector(".lb-list"),s=b.querySelector('[data-role="lb-reset-bar"]'),b.querySelectorAll("[data-lb-tab]").forEach(c=>{c.addEventListener("click",()=>{const l=c.dataset.lbTab;!l||l===o||(p.playClick(),o=l,b.querySelectorAll("[data-lb-tab]").forEach(r=>{r.classList.toggle("is-active",r.dataset.lbTab===l)}),$(l))})}),b.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{p.playClick(),t.close()})})}),await $(o)}function me(){return Wa()}function ka(){return`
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
  `}function wa(t,e){const s=t.querySelector('[data-role="adsgram-task-wrap"]'),o=s?.querySelector("adsgram-task");if(!s||!o)return;let u=0;const y=c=>{c&&pe();const l=s.closest('[data-role="adsgram-task-section"]');l?l.remove():s.remove(),e.onUnavailable?.(),e.onUpdated()};o.addEventListener("reward",()=>{const c=Date.now();c-u<1500||(u=c,de(),d.queueGoldenCrate(1),p.playRarityFanfare("legendary"),i.haptic("success"),i.trackEvent("ad_task_reward",{block_id:ba,source:e.source,reward:"golden_crate"}),i.reportAdConversion(2),e.onToast(`${a("shopTaskToast")}: ${a("goldenShort")}!`),e.onUpdated(),e.onRewarded?.(),e.onGoldenGranted?.())});let $=!1;const b=(c,l)=>{$||($=!0,i.trackEvent("ad_task_error",{block_id:ba,source:e.source,reason:c.slice(0,32)})),y(l)};o.addEventListener("onBannerNotFound",()=>b("banner_not_found",!0)),o.addEventListener("bannerNotFound",()=>b("banner_not_found",!0)),o.addEventListener("onError",()=>b("sdk_error",!1)),o.addEventListener("error",()=>b("sdk_error",!1)),o.addEventListener("onTooLongSession",()=>b("too_long_session",!1)),o.addEventListener("tooLongSession",()=>b("too_long_session",!1))}function Te(t,e){const s=(l,r,v,n,m)=>{if(!i.isProductVisibleInShop(l))return"";const x=i.hasPurchase(l),q=ta(l),L=!x&&m?.badge?`<span class="shop-bundle-pill">${A(m.badge)}</span>`:"";return`
      <div class="shop-row ${m?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${m?.featured?"is-bundle":""}">${g(r,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${v}</b>
            ${L}
          </div>
          <div class="shop-desc">${n}</div>
        </div>
        <button class="btn ${x?"btn-secondary btn-disabled":"btn-primary"} iap-price-btn" type="button" data-buy="${l}" ${x?"disabled":""}>
          ${x?`${f("check","sm")} ${a("purchased")}`:q}
        </button>
      </div>
    `};let o=!1,u=!1;const y=()=>{const r=[i.hasPurchase("pack_starter")?"":s("pack_starter","gift",a("iapPackStarterTitle"),a("iapPackStarterDesc"),{featured:!0,badge:a("iapPackStarterBadge")}),s("pack_boost","xray",a("iapPackBoostTitle"),a("iapPackBoostDesc"),{badge:a("iapPackBoostBadge")}),s("pack_golden","gift",a("iapPackGoldenTitle"),a("iapPackGoldenDesc"),{badge:a("iapPackGoldenBadge")}),s("pack_mega","crown",a("iapPackMegaTitle"),a("iapPackMegaDesc"),{featured:!0,badge:a("iapPackMegaBadge")})].filter(Boolean).join(""),v=[s("tycoon_bundle","crown",a("iapTycoonBundleTitle"),a("iapTycoonBundleDesc"),{featured:!0,badge:a("iapBundleBadge")}),s("no_ads","noAds",a("iapNoAdsTitle"),a("iapNoAdsDesc")),s("vip_pass","star",a("iapVipPassTitle"),a("iapVipPassDesc")),s("master_pass","polisher",a("iapMasterPassTitle"),a("iapMasterPassDesc")),s("unlimited_xray","xray",a("iapXrayTitle"),a("iapXrayDesc"))].filter(Boolean).join(""),n=j(),m=`
        <div class="shop-row">
          <div class="shop-icon">${g("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgShareInviteTitle")}</b>
              ${n?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${T} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc" data-role="tg-invite-desc">${n?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${f("share","sm")} ${a("tgShareBtn")}</button>
        </div>
        `,x=sa()?`
        <div class="shop-row">
          <div class="shop-icon">${g("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgStoryTitle")}</b>
              ${n?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#7C4DFF">+${T} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc" data-role="tg-story-desc">${n?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${f("sparkle","sm")} ${a("tgStoryBtn")}</button>
        </div>
        `:"",q=!Aa(),L=!o&&aa()?`
        <div class="shop-row" data-role="tg-home-row">
          <div class="shop-icon">${g("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${q?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${G} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${q?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${f("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",k=J(u)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${a("shopSecFreeTask")}</div>
        <div class="shop-list">${ka()}</div>
      </div>
      `:"",C=`
      <div class="shop-section-label">${a("shopSecBonuses")}</div>
      <div class="shop-list">
        ${L}
        ${m}
        ${x}
      </div>
      `;return`
      ${k}
      ${r?`
            <div class="shop-section-label">${a("shopSecQuickPacks")}</div>
            <div class="shop-list">${r}</div>
          `:""}
      ${v?`
            <div class="shop-section-label">${a("shopSecPremium")}</div>
            <div class="shop-list">${v}</div>
          `:""}
      ${C}
    `};let $=null;const b=["pack_starter","pack_boost","pack_golden","pack_mega","no_ads","unlimited_xray","vip_pass","master_pass","tycoon_bundle"],c=()=>b.map(l=>`${l}:${i.isProductVisibleInShop(l)?1:0}:${i.hasPurchase(l)?1:0}:${i.getProductPrice(l)}`).join("|");t.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${g("shop","lg")} ${a("shopTitle")}</div>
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
  `,l=>{let r=!1,v=c();const n=l.querySelector('[data-role="shop-body"]'),m=()=>{n&&(v=c(),n.innerHTML=y(),L())};$=i.onStoreDataChange(()=>{if(r||!l.isConnected)return;c()!==v&&m()});const x=()=>{n?.querySelectorAll('[data-role="tg-share-pill"]').forEach(S=>S.remove());const k=n?.querySelector('[data-role="tg-invite-desc"]');k&&(k.textContent=a("tgShareInviteDesc"));const C=n?.querySelector('[data-role="tg-story-desc"]');C&&(C.textContent=a("tgStoryDesc"))},q=k=>{r=k,t.setDismissible(!k),l.querySelectorAll(".shop-body button").forEach(C=>{C.dataset.buy?C.disabled=k||i.hasPurchase(C.dataset.buy):C.disabled=k})},L=()=>{n&&(n.querySelectorAll("[data-buy]").forEach(k=>{k.addEventListener("click",async()=>{if(r)return;const C=k.dataset.buy;q(!0);const S=await i.buyProduct(C,"shop");if(S.ok){const H=ma(C,S.orderId);H.granted?(e.onToast(H.toastText),e.onUpdated(),H.grantedGolden?(l.isConnected&&t.close(),e.onGoldenGranted?.()):l.isConnected&&q(!1)):(d.onIapPurchased(),p.playRarityFanfare("legendary"),e.onToast(`${a("purchased")}!`),e.onUpdated(),l.isConnected&&t.close())}else S.sessionExpired&&e.onToast(a("sessionExpiredToast")),l.isConnected&&(i.hasPurchase(C)?(q(!1),m()):q(!1))})}),wa(n,{source:"shop",onUnavailable:()=>{u=!0},onRewarded:()=>{l.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),n.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{r||(p.playClick(),K(Ma(I()))&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:d.data.currentLocation}),V()&&(d.refillXray(T),p.playUpgrade(),e.onToast(`+${T} ${a("xrayScan")}!`),e.onUpdated(),x())))}),n.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{r||(p.playClick(),oa(ga(I()),a("tgStoryWidgetName"))&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:d.data.currentLocation}),V()&&(d.refillXray(T),p.playUpgrade(),e.onToast(`+${T} ${a("xrayScan")}!`),e.onUpdated(),x())))}),n.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(r)return;p.playClick(),fa(()=>{o=!0,i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:d.data.currentLocation}),Q()&&(d.refillXray(G),p.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),l.isConnected&&l.querySelector('[data-role="tg-home-row"]')?.remove()})&&i.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:d.data.currentLocation})}))};if(L(),l.querySelectorAll('[data-act="close"]').forEach(k=>{k.addEventListener("click",()=>{r||(p.playClick(),t.close())})}),aa()&&Ra(k=>{(k==="unsupported"||k==="added")&&(o=!0,k==="added"&&Q()&&(d.refillXray(G),p.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),l.isConnected&&l.querySelector('[data-role="tg-home-row"]')?.remove())}),l.querySelectorAll("[data-legal]").forEach(k=>{k.addEventListener("click",C=>{const S=window.Telegram?.WebApp;typeof S?.openLink=="function"&&(C.preventDefault(),S.openLink(k.href))})}),me()&&e.devActions){const k=l.querySelector('[data-role="shop-dev-slot"]'),C=e.devActions;k&&Xa(()=>ja(()=>import("./devShopPanel-DVlnltv0.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url)).then(S=>{!S||!k.isConnected||S.mountShopDevPanel(k,t,C,{isBusy:()=>r,setBusy:q,rerenderBody:m})})}},{onClose:()=>{$?.(),$=null,ha()}})}function Ce(t,e){const s=!i.hasPurchase("pack_starter")&&i.isProductVisibleInShop("pack_starter"),o=s?"pack_starter":"pack_boost",u=s||i.isProductVisibleInShop("pack_boost"),y=J(!1);if(!u&&!y)return!1;const $=ta(o),b=o==="pack_starter"?a("iapPackStarterTitle"):a("iapPackBoostTitle"),c=o==="pack_starter"?a("iapPackStarterDesc"):a("iapPackBoostDesc"),l=o==="pack_starter"?a("iapPackStarterBadge"):a("starterOfferBadge"),v=u?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${g(o==="pack_starter"?"gift":"xray","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${b}</b>
            <span class="shop-bundle-pill">${A(l)}</span>
          </div>
          <div class="shop-desc">${c}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${$}
        </button>
      </div>
    `:"",n=y?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${u?`<div class="starter-offer-or">${A(a("starterOfferOrFree"))}</div>`:""}
        ${ka()}
      </div>
    `:"";return i.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${u?o:"noiap"}_${y?"task":"notask"}`,location_id:d.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${g("sparkle","lg")} ${a("starterOfferTitle")}</div>
        <div class="starter-offer-sub">${a("starterOfferSub")}</div>
      </div>
      ${v}
      ${n}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${a("starterOfferLater")}</button>
    </div>
  `,m=>{let x=!1;const q=m.querySelector('[data-act="buy-starter"]');q?.addEventListener("click",async()=>{if(x)return;x=!0,t.setDismissible(!1),q.disabled=!0;const L=await i.buyProduct(o,"starter_offer");if(L.ok){const k=ma(o,L.orderId);i.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:o,location_id:d.data.currentLocation}),e.onToast(k.toastText),e.onUpdated(),m.isConnected&&t.close(),k.grantedGolden&&e.onGoldenGranted?.()}else L.sessionExpired&&e.onToast(a("sessionExpiredToast")),m.isConnected&&(x=!1,i.hasPurchase(o)?t.close():q.disabled=!1)}),wa(m,{source:"starter_offer",onUnavailable:()=>{!u&&m.isConnected&&t.close()},onRewarded:()=>{m.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),m.querySelectorAll('[data-act="close"]').forEach(L=>{L.addEventListener("click",()=>{x||(p.playClick(),t.close())})})},{dismissible:!1}),!0}function Ee(t,e){const s=i.isProductVisibleInShop("tycoon_bundle")&&!i.hasPurchase("tycoon_bundle"),o=i.isProductVisibleInShop("pack_mega");if(!s&&!o)return!1;const u=s?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${g("crown","xl")}</div>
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
    `:"",y=o?`
      <div class="shop-row">
        <div class="shop-icon">${g("gift","xl")}</div>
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
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${g("crown","lg")} ${a("tycoonOfferTitle")}</div>
        <div class="starter-offer-sub">${a("tycoonOfferSub")}</div>
      </div>
      ${u}
      ${y}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${a("starterOfferLater")}</button>
    </div>
  `,$=>{let b=!1;const c=Array.from($.querySelectorAll("[data-buy-offer]")),l=r=>{b=r,c.forEach(v=>{v.disabled=r})};c.forEach(r=>{r.addEventListener("click",async()=>{if(b)return;const v=r.dataset.buyOffer;l(!0);const n=await i.buyProduct(v,"tycoon_offer");if(n.ok){const m=ma(v,n.orderId);m.granted?(e.onToast(m.toastText),e.onUpdated(),$.isConnected&&t.close(),m.grantedGolden&&e.onGoldenGranted?.()):(d.onIapPurchased(),p.playRarityFanfare("mythic"),i.haptic("success"),e.onToast(`${a("purchased")}!`),e.onUpdated(),$.isConnected&&t.close()),i.trackEvent("milestone_reached",{milestone_id:"tycoon_offer_bought",target_id:v,location_id:d.data.currentLocation})}else n.sessionExpired&&e.onToast(a("sessionExpiredToast")),$.isConnected&&l(!1)})}),$.querySelectorAll('[data-act="close"]').forEach(r=>{r.addEventListener("click",()=>{b||(p.playClick(),t.close())})})},{dismissible:!1}),!0}function Be(t,e,s,o,u){const y=$a[e.rarity],$=!o&&s.cityId==="tokyo"&&!d.data.unlockedLocations.includes("akihabara"),b=!o&&!s.cityId&&e.rarity==="common"&&te(d.data.currentLocation).order>=3,c=$?"museumHintTokyo":b?"museumHintCommonLondon":e.rarity==="common"?"museumHintCommon":e.rarity==="rare"||e.rarity==="epic"?"museumHintMid":"museumHintHigh",l=a("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${y.color}; --rar-glow:${y.glow}; --hall-color:${s.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${g(s.icon,"sm")}
        <span>${U(s.name)}</span>
      </div>

      <div class="exhibit-stage ${o?"is-owned":"is-locked"} ${e.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${se(e,{size:118})}</div>
      </div>

      <div class="exhibit-title">${o?U(e.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${y.darkText?"rar-dark":""}" style="background:${y.color}">${U(y.name)}</span>
      </div>

      ${o?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${a("estValue")}: <b>${B(e.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${l}</div>
            </div>
            ${sa()?`<div class="exhibit-share-row">
                    <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                      ${f("share","sm")} ${a("tgShareBtn")}${j()?` +${T}`:""}
                    </button>
                    <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                      ${f("sparkle","sm")} ${a("tgStoryBtn")}
                    </button>
                  </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                    ${f("share","sm")} ${a("tgShareBtn")}${j()?` (+${T} ${a("xrayScan")})`:""}
                  </button>`}
          `:`<div class="exhibit-hint-box">${a(c)}</div>`}
    </div>
  `,r=>{if(o){const v=r.querySelector('[data-act="tg-share-exhibit"]'),n=r.querySelector('[data-act="tg-story-exhibit"]'),m=()=>{v&&(v.innerHTML=`${f("share","sm")} ${a("tgShareBtn")}`)};v?.addEventListener("click",()=>{p.playClick(),K(ye(I(),U(e.name),U(y.name),B(e.baseValue)))&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${e.rarity}`,location_id:d.data.currentLocation}),V()&&(d.refillXray(T),p.playUpgrade(),u?.(`+${T} ${a("xrayScan")}!`,"xray"),m()))}),n?.addEventListener("click",()=>{p.playClick(),oa(ga(I(),U(e.name),U(y.name),B(e.baseValue)),a("tgStoryWidgetName"))&&(i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${e.rarity}`,location_id:d.data.currentLocation}),V()&&(d.refillXray(T),p.playUpgrade(),u?.(`+${T} ${a("xrayScan")}!`,"xray"),m()))})}r.querySelectorAll('[data-act="close"]').forEach(v=>{v.addEventListener("click",()=>{p.playClick(),t.close()})})})}function Le(t){p.playRarityFanfare("mythic"),i.haptic("success"),i.trackEvent("milestone_reached",{milestone_id:"tokyo_city_unlocked",target_id:"akihabara",location_id:"akihabara"}),t.open(`
    <div class="modal-card modal-wide tokyo-welcome-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="tokyo-welcome-hero">
        <div class="tokyo-welcome-crest">${g("torii",38)}</div>
        <div class="modal-title">${a("tokyoWelcomeTitle")}</div>
        <div class="tokyo-welcome-sub">${a("tokyoWelcomeSub")}</div>
      </div>
      <div class="tokyo-welcome-list">
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${g("map","md")}</span>
          <span>${a("tokyoWelcomeRow1")}</span>
        </div>
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${g("museum","md")}</span>
          <span>${a("tokyoWelcomeRow2")}</span>
        </div>
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${g("sparkle","md")}</span>
          <span>${a("tokyoWelcomeRow3")}</span>
        </div>
      </div>
      <button class="btn btn-primary btn-wide tokyo-welcome-cta" type="button" data-act="close">
        ${f("parcel","sm")} ${a("tokyoWelcomeBtn")}
      </button>
    </div>
  `,e=>{e.querySelectorAll('[data-act="close"]').forEach(s=>{s.addEventListener("click",()=>{p.playClick(),t.close()})})})}function De(t,e){i.trackEvent("milestone_reached",{milestone_id:"home_nudge_shown",target_id:"legendary_find",location_id:d.data.currentLocation}),t.open(`
    <div class="modal-card starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${g("parcel","lg")} ${a("tgHomeTitle")}</div>
        <div class="starter-offer-sub">${a("tgHomeDescBonus")}</div>
      </div>
      <div class="modal-actions">
        <button class="btn btn-tg-home btn-wide" type="button" data-act="add-home">
          ${a("tgHomeBtn")} (+${G} ${f("xray","sm")})
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("starterOfferLater")}</button>
      </div>
    </div>
  `,s=>{let o=!1;s.querySelector('[data-act="add-home"]')?.addEventListener("click",()=>{if(o)return;o=!0,p.playClick(),fa(()=>{Q()&&(d.refillXray(G),p.playUpgrade(),i.haptic("success"),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),i.trackEvent("milestone_reached",{milestone_id:"home_nudge_added",target_id:"legendary_find",location_id:d.data.currentLocation}),s.isConnected&&t.close()})?window.setTimeout(()=>{o=!1},1500):(o=!1,s.isConnected&&t.close())}),s.querySelectorAll('[data-act="close"]').forEach(u=>{u.addEventListener("click",()=>{p.playClick(),t.close()})})},{onClose:()=>ha()})}export{me as isDevToolsEnabled,be as showDailyModal,we as showDailyParcelResultModal,Se as showDuelInviteModal,xe as showDuelResultModal,De as showHomeScreenNudgeModal,_e as showLeaderboardModal,Be as showMuseumExhibitModal,ke as showOfflineModal,Te as showShopModal,Ce as showStarterOfferModal,Le as showTokyoWelcomeModal,Ee as showTycoonOfferModal};
