const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./devShopPanel-BZI2Sqbl.js","./bootstrapGame-BcapYTrO.js","./index-C5Ns3gM4.js","./telegramShare-BS5xLlPv.js","./bootstrapGame-CLr3kwFJ.css"])))=>i.map(i=>d[i]);
import{b as Ga,p as o,l as Wa,_ as Na}from"./index-C5Ns3gM4.js";import{s as n,D as Sa,g as Xa,a as ja,b as Ya,c as Za,p as Ta,d as Ca,t as a,f as B,u as g,h as ya,e as Qa,i as Ka,M as za,j as k,k as v,l as Ea,m as va,n as Ja,R as $a,o as ae,q as U,r as ee,v as I,w as z,x as ha,y as te,z as se,T as ba,A as ie,B as oe,C as le,E as de,F as ne,G as re}from"./bootstrapGame-BcapYTrO.js";import{a as Ba,b as sa,d as T,e as X,f as La,o as ia,g as V,h as Q,i as ce,j as ma,k as J,l as Da,m as qa,n as Ra,p as N,q as Aa,s as aa}from"./telegramShare-BS5xLlPv.js";function A(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ea(t,e=!1){return t.map(s=>{const i=$a[s];return`<span class="rar-tag ${e?"is-compact":""} ${i.darkText?"rar-dark":""}" style="background:${i.color}">${U(i.name)}</span>`}).join("")}function Ma(t){const e=$a[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${e.color}" aria-hidden="true"></i><b>${U(e.name)}</b></span>`}function ta(t){const e=o.getProductPriceInfo(t);return e?.currencyCode==="XTR"&&e.value?`<span>${A(e.value)}</span>${k("tgStar",19,"iap-star-ico")}`:A(e?.label||o.getProductPrice(t))}function Fa(t,e,s,i){const u=t.querySelector('[data-act="tg-remind"]');u?.addEventListener("click",async()=>{if(i?.())return;u.disabled=!0,v.playClick();const y=await o.requestBotReminders();t.isConnected&&(y?(n.refillXray(1),v.playUpgrade(),o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:e,location_id:n.data.currentLocation}),s(a("tgRemindEnabledToast")),u.remove()):u.disabled=!1)})}function me(t,e,s,i){const u=o.isRewardedAvailable();t.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${k("ruble","hero")}</div>
      <div class="modal-head-group">
        <div class="modal-title">${a("offlineTitle")}</div>
        <div class="modal-desc">${a("offlineDesc")}</div>
      </div>
      <div class="modal-big-amount">+${B(e)}</div>
      <div class="modal-actions">
        ${u?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${g("video","sm")} ${a("collectDoubleAd")} (+${B(e*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${a("collectNormal")}
        </button>
      </div>
    </div>
  `,y=>{let b=!1;const m=Array.from(y.querySelectorAll("button")),p=l=>{m.forEach(r=>{r.disabled=l})};y.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{b||n.pendingOfflineCoins<=0||(b=!0,p(!0),n.claimOfflineCoins(1),v.playCoins(),t.close(),s())}),y.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(b||n.pendingOfflineCoins<=0)return;b=!0,p(!0);const l=await o.showRewardedVideo("offline_double");if(y.isConnected){if(n.pendingOfflineCoins<=0){t.close();return}l?(n.claimOfflineCoins(2),v.playRarityFanfare("epic"),t.close(),s()):(b=!1,p(!1),i?.(a("adUnavailable")))}})},{dismissible:!1})}function xa(t){const e="#2B1B12",s="#FFF394",i="#FFE44D",u="#FFAD14",y="#DF8708",b="#FFFDF6",m=(r,c,d,$,x=!1)=>{const L=d*.72,D=$?Math.max(2,d*.14):Math.max(1.8,d*.12),f=x?u:i,C=x?"#EA930C":u,S=d/16,F=$?`<path d="M${(r+3.4*S).toFixed(1)} ${(c-3*S).toFixed(1)} A${(4.4*S).toFixed(1)} ${(4.4*S).toFixed(1)} 0 1 0 ${(r+3.4*S).toFixed(1)} ${(c+3*S).toFixed(1)} M${r.toFixed(1)} ${(c-5.8*S).toFixed(1)} V${(c+5.8*S).toFixed(1)}" fill="none" stroke="${e}" stroke-width="${(2.3*S).toFixed(1)}"/>`:"";return`
      <circle cx="${r}" cy="${(c+D).toFixed(1)}" r="${d}" fill="${y}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${r}" cy="${c}" r="${d}" fill="${f}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${r}" cy="${c}" r="${L.toFixed(1)}" fill="${C}"/>
      <path d="M${(r-d*.62).toFixed(1)} ${(c-d*.34).toFixed(1)} A${(d*.72).toFixed(1)} ${(d*.72).toFixed(1)} 0 0 1 ${(r+d*.25).toFixed(1)} ${(c-d*.68).toFixed(1)}" fill="none" stroke="${b}" stroke-width="2.2" opacity="0.88"/>
      ${F}
    `},p=(r,c,d,$,x,L=!1)=>{const D=(r-d).toFixed(1),f=(r+d).toFixed(1),C=(c+x).toFixed(1),S=c.toFixed(1),F=`M${D} ${S} V${C} A${d} ${$} 0 0 0 ${f} ${C} V${S} Z`,oa=`M${(r+d*.25).toFixed(1)} ${S} V${(c+x+$*.968).toFixed(1)} A${d} ${$} 0 0 0 ${f} ${C} V${S} Z`,j=`M${(r-d*.68).toFixed(1)} ${(c+$*.62).toFixed(1)} V${(c+x+$*.62).toFixed(1)}`,la=L?`
        <ellipse cx="${r}" cy="${S}" rx="${(d*.64).toFixed(1)}" ry="${($*.56).toFixed(1)}" fill="${u}"/>
        <path d="M${(r-d*.56).toFixed(1)} ${(c-$*.2).toFixed(1)} Q${r} ${(c-$*.78).toFixed(1)} ${(r+d*.44).toFixed(1)} ${(c-$*.26).toFixed(1)}" fill="none" stroke="${b}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${F}" fill="${u}"/>
      <path d="${oa}" fill="${y}" opacity="0.72"/>
      <path d="${j}" stroke="${s}" stroke-width="3" opacity="0.7"/>
      <path d="${F}" fill="none" stroke="${e}" stroke-width="2.4"/>
      <ellipse cx="${r}" cy="${S}" rx="${d}" ry="${$}" fill="${i}" stroke="${e}" stroke-width="2.4"/>
      ${la}
    `};let l="";switch(t){case 1:l=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${m(32,27,17,!0,!1)}
      `;break;case 2:l=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${m(40.5,23,13.5,!1,!0)}
        ${m(23.5,30,15.2,!0,!1)}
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
        <circle cx="32" cy="33.5" r="8.5" fill="${i}" stroke="${e}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${u}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${e}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${p(46.5,43.5,8.2,3.6,3.2,!1)}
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
        <circle cx="32" cy="21.8" r="6.5" fill="${i}" stroke="${e}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${b}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${i}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${i}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${e}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${e}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${i}" stroke="${e}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${e}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${e}" stroke-width="1.7"/>
      `;break;default:return l=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${s}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${i}"/>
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
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${b}" stroke="${e}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${l}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${l}</g></svg>`}function _a(){const t=new Date,e=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+1,0,0,0),s=Math.max(0,Math.floor((e-t.getTime())/1e3)),i=String(Math.floor(s/3600)).padStart(2,"0"),u=String(Math.floor(s%3600/60)).padStart(2,"0"),y=String(s%60).padStart(2,"0");return`${i}:${u}:${y}`}function ue(t,e,s,i,u,y){const b=n.canClaimDaily(),m=n.data.dailyStreak%Sa.length,p=b?m:-1,l=Sa.map((h,E)=>Xa(E,n.data)),r=l[m],c=ja(),d=Ya(),$=Za(),x=Ta(),L=!!u,D=L?Ca():0,f=h=>b?h<m:m===0?!0:h<m,C=(h,E)=>{const q=f(E),H=E===p;return`
      <div
        class="daily-cell ${q?"claimed":""} ${H?"today":""}"
        ${H?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          <span>${H?a("dailyTodayTag"):`${a("dayLabel")} ${h.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${xa(h.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${B(h.coins)}</div>
          <div class="daily-xray-chip">${g("xray","xs")} <span>+${h.xrayCharges}</span></div>
        </div>
      </div>
    `},S=l.slice(0,6).map(C).join(""),F=l[6],oa=f(6),j=p===6,la=`
    <div
      class="daily-cell day7 ${oa?"claimed":""} ${j?"today":""}"
      ${j?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${xa(7)}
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
  `,Ha={open_parcels:"dqOpenParcels",clean_items:"dqCleanItems",sell_items:"dqSellItems"};let da=!1,na=!1,ka=!1;const ra=()=>n.data.parcelsOpened>=2&&!te()&&z(na);let G=y?.initialTab??(!b&&(ya()||d&&ra())?"tasks":"rewards");const ca=()=>{const h=oe(n.data),E=h.quests.map(R=>{const K=Math.max(0,Math.min(100,Math.round(R.progress/R.target*100))),Y=R.done&&!R.claimed;return`
          <div class="dq-card${Y?" is-ready":""}${R.claimed?" is-claimed":""}">
            <div class="dq-main">
              <div class="dq-head">
                <span class="dq-title">${a(Ha[R.id])}</span>
                <span class="dq-count">${R.progress}/${R.target}</span>
              </div>
              <div class="dq-bar-track"><div class="dq-bar-fill" style="width:${K}%"></div></div>
              <div class="dq-rewards">
                ${R.rewardXray>0?`<span class="dq-reward-chip">${g("xray","xs")} +${R.rewardXray}</span>`:""}
                <span class="dq-reward-chip is-coin">+${B(R.rewardCoins)}</span>
              </div>
            </div>
            <div class="dq-cta">
              ${R.claimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${g("check","xs")} ${a("dqDoneLabel")}</button>`:`<button class="btn ${Y?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest="${R.id}" ${Y?"":"disabled"}>${a("dqClaimShort")}</button>`}
            </div>
          </div>
        `}).join(""),q=Math.round(h.claimedCount/h.totalCount*100),H=`
      <div class="dq-card dq-bonus-card${h.bonusReady?" is-ready":""}${h.bonusClaimed?" is-claimed":""}">
        <div class="dq-main">
          <div class="dq-head">
            <span class="dq-title">${a("dqBonusTitle")}</span>
            <span class="dq-count">${h.claimedCount}/${h.totalCount}</span>
          </div>
          <div class="dq-bar-track"><div class="dq-bar-fill is-gold" style="width:${q}%"></div></div>
          <div class="dq-rewards">
            <span class="dq-reward-chip">${g("xray","xs")} +${h.bonusXray}</span>
            <span class="dq-reward-chip is-coin">+${B(h.bonusCoins)}</span>
          </div>
        </div>
        <div class="dq-cta">
          ${h.bonusClaimed?`<button class="btn btn-secondary btn-disabled dq-claim-btn" type="button" disabled>${g("check","xs")} ${a("dqDoneLabel")}</button>`:`<button class="btn ${h.bonusReady?"btn-primary":"btn-secondary btn-disabled"} dq-claim-btn" type="button" data-claim-quest-bonus="1" ${h.bonusReady?"":"disabled"}>${a("dqClaimShort")}</button>`}
        </div>
      </div>
    `;return`
      <div class="shop-section-label">${a("dailyQuestsSecTitle")}</div>
      <div class="dq-list">${E}${H}</div>
    `},Ua=()=>{const h=X(),E=!Ra(),q=!da&&J()?`
        <div class="shop-row" data-role="tg-home-row">
          <div class="shop-icon">${k("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${E?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${N} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${E?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${g("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",H=`
      <div class="shop-row">
        <div class="shop-icon">${k("share","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("tgShareInviteTitle")}</b>
            ${h?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${T} ${g("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-invite-desc">${h?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
        </div>
        <button class="btn btn-tg-share" type="button" data-act="tg-invite">${g("share","sm")} ${a("tgShareBtn")}</button>
      </div>
    `,R=sa()?`
      <div class="shop-row">
        <div class="shop-icon">${k("sparkle","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("tgStoryTitle")}</b>
            ${h?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#7C4DFF">+${T} ${g("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-story-desc">${h?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
        </div>
        <button class="btn btn-tg-story" type="button" data-act="tg-story">${g("sparkle","sm")} ${a("tgStoryBtn")}</button>
      </div>
      `:"";return`
      <div class="shop-section-label">${a("shopSecBonuses")}</div>
      <div class="shop-list">${q}${H}${R}</div>
    `},Ia=b||!d,Va=ya()||ra();t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${k("gift","lg")} ${a("dailyTitle")}</div>
        <div class="modal-seg-tabs" role="tablist">
          <button class="modal-seg-tab${G==="rewards"?" is-active":""}" type="button" role="tab" data-daily-tab="rewards">
            <span>${a("dailyTabRewards")}</span>
            <span class="tab-dot" data-tab-dot="rewards" style="display:${Ia?"block":"none"}"></span>
          </button>
          <button class="modal-seg-tab${G==="tasks"?" is-active":""}" type="button" role="tab" data-daily-tab="tasks">
            <span>${a("dailyTabTasks")}</span>
            <span class="tab-dot" data-tab-dot="tasks" style="display:${Va?"block":"none"}"></span>
          </button>
        </div>
      </div>
      <div class="modal-scroll-body">
      <div class="daily-tab-panel" data-daily-panel="rewards" style="display:${G==="rewards"?"flex":"none"}">
      <div class="daily-grid">
        ${S}
        ${la}
      </div>
      ${i||d?d?`
            <div class="daily-challenge-card is-done">
              <div class="daily-challenge-main">
                <div class="shop-icon">${k("parcel","lg")}</div>
                <div class="daily-challenge-info">
                  <div class="daily-challenge-title">
                    <span>${a("dailyBoxTitle")} #${d.num}</span>
                  </div>
                  <div class="daily-challenge-rarities" aria-label="${A(d.rarities.join(", "))}">
                    ${ea(d.rarities,!0)}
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
                  <span>${a("dailyBoxTitle")} #${c}</span>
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
        ${b?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${g("check","md")} ${a("claimBtn")} ${B(r.coins)}
              </button>
              ${o.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${g("video","sm")} ${a("collectDoubleAd")} (${B(r.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${a("claimedToday")}</div>
                <div class="daily-countdown-row">
                  <span>${a("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${_a()}</b>
                </div>
              </div>
            `}
        ${o.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${g("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
      <div class="daily-tab-panel" data-daily-panel="tasks" style="display:${G==="tasks"?"flex":"none"}"></div>
      </div>
    </div>
  `,h=>{let E=!1;const q=h.querySelector('[data-daily-panel="tasks"]'),H=h.querySelector('[data-daily-panel="rewards"]'),R=()=>{const w=h.querySelector('[data-tab-dot="tasks"]');w&&(w.style.display=ya()||ra()?"block":"none")},K=()=>{if(!q||ka)return;ka=!0,y?.onTasksViewed?.();const w=z(na)?`
            <div class="shop-task-section" data-role="adsgram-task-section">
              <div class="shop-section-label">${a("shopSecFreeTask")}</div>
              <div class="shop-list">${fa()}</div>
            </div>
          `:"";q.innerHTML=`
          ${w}
          <div class="dq-section" data-role="dq-section">${ca()}</div>
          <div class="dq-social-section">${Ua()}</div>
        `;const _=()=>{const M=q.querySelector('[data-role="dq-section"]');M&&(M.querySelectorAll("[data-claim-quest]").forEach(P=>{P.addEventListener("click",()=>{if(E)return;const Z=P.dataset.claimQuest;if(!Z)return;const O=le(Z,n.data);O&&(n.addMoney(O.coins),O.xray>0&&n.refillXray(O.xray),n.saveNow(!0),v.playRarityFanfare("rare"),o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:Z,location_id:n.data.currentLocation}),s(O.xray>0?`+${B(O.coins)} • +${O.xray} ${a("xrayScan")}`:`+${B(O.coins)}`),y?.onUpdated?.(),M.innerHTML=ca(),_(),R())})}),M.querySelector("[data-claim-quest-bonus]")?.addEventListener("click",()=>{if(E)return;const P=de(n.data);P&&(n.addMoney(P.coins),n.refillXray(P.xray),n.saveNow(!0),v.playRarityFanfare("legendary"),o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:"all_bonus",location_id:n.data.currentLocation}),s(`+${B(P.coins)} • +${P.xray} ${a("xrayScan")}`),y?.onUpdated?.(),M.innerHTML=ca(),_(),R())}))};_(),ga(q,{source:"daily_tasks",onUnavailable:()=>{na=!0,R()},onRewarded:()=>{R(),y?.onUpdated?.(),h.isConnected&&t.close()},onGoldenGranted:e,onToast:s,onUpdated:()=>{y?.onUpdated?.(),R()}});const W=()=>{q.querySelectorAll('[data-role="tg-share-pill"]').forEach(Z=>Z.remove());const M=q.querySelector('[data-role="tg-invite-desc"]');M&&(M.textContent=a("tgShareInviteDesc"));const P=q.querySelector('[data-role="tg-story-desc"]');P&&(P.textContent=a("tgStoryDesc"))};q.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{E||(v.playClick(),Q(Aa(I()))&&(o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"tasks_invite",location_id:n.data.currentLocation}),V()&&(n.refillXray(T),v.playUpgrade(),s(`+${T} ${a("xrayScan")}!`),y?.onUpdated?.(),W())))}),q.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{E||(v.playClick(),ia(ma(I()),a("tgStoryWidgetName"))&&(o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"tasks_story",location_id:n.data.currentLocation}),V()&&(n.refillXray(T),v.playUpgrade(),s(`+${T} ${a("xrayScan")}!`),y?.onUpdated?.(),W())))}),q.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(E)return;v.playClick(),qa(()=>{da=!0,o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:n.data.currentLocation}),aa()&&(n.refillXray(N),v.playUpgrade(),s(a("tgHomeAddedToast")),y?.onUpdated?.()),q.isConnected&&q.querySelector('[data-role="tg-home-row"]')?.remove()})&&o.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:n.data.currentLocation})}),J()&&Da(M=>{(M==="unsupported"||M==="added")&&(da=!0,M==="added"&&aa()&&(n.refillXray(N),v.playUpgrade(),s(a("tgHomeAddedToast")),y?.onUpdated?.()),q.isConnected&&q.querySelector('[data-role="tg-home-row"]')?.remove())})},Y=w=>{E||(G=w,h.querySelectorAll("[data-daily-tab]").forEach(_=>{_.classList.toggle("is-active",_.dataset.dailyTab===w)}),H&&(H.style.display=w==="rewards"?"flex":"none"),q&&(q.style.display=w==="tasks"?"flex":"none"),w==="tasks"&&K())};h.querySelectorAll("[data-daily-tab]").forEach(w=>{w.addEventListener("click",()=>{const _=w.dataset.dailyTab;!_||_===G||(v.playClick(),Y(_))})}),G==="tasks"&&K();const Oa=Array.from(h.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),ua=w=>{t.setDismissible(!w),Oa.forEach(_=>{_ instanceof HTMLButtonElement?_.disabled=w:_.setAttribute("aria-disabled",w?"true":"false")})},wa=w=>{const _=n.claimDaily(w);_&&(s(`+${B(_.coins)} • +${_.xrayCharges} ${a("xrayScan")}`),t.close(),_.freeGolden&&e())};h.querySelectorAll('[data-act="claim"]').forEach(w=>{const _=()=>{E||(E=!0,ua(!0),wa(1))};w.addEventListener("click",_),w.tagName!=="BUTTON"&&w.addEventListener("keydown",W=>{(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),_())})}),h.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(E)return;E=!0,ua(!0);const w=await o.showRewardedVideo("daily_double");if(!h.isConnected){if(w){const _=n.claimDaily(2);_&&(s(`+${B(_.coins)} • +${_.xrayCharges} ${a("xrayScan")}`),_.freeGolden&&e())}return}w?wa(2):(E=!1,ua(!1),s(a("adUnavailable")))}),h.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{E||(v.playClick(),t.close(),i?.())}),h.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{d&&(v.playClick(),Pa(d,s))}),h.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{E||D<=0||(v.playClick(),t.close(),u?.())}),Fa(h,"daily_modal",s,()=>E),h.querySelectorAll('[data-act="close"]').forEach(w=>{w.addEventListener("click",()=>{E||(v.playClick(),t.close())})});const pa=h.querySelector('[data-role="daily-timer"]');if(pa){const w=window.setInterval(()=>{if(!pa.isConnected){window.clearInterval(w);return}if(n.canClaimDaily()){window.clearInterval(w),ue(t,e,s,i,u,y);return}pa.textContent=_a()},1e3)}},{onClose:()=>Ba()})}function Pa(t,e){const s=B(t.totalValue),i=Ea(I(),t,s),u=t.totalValue>0?va(`d${t.num}`,t.totalValue):La;return Q(i,u)?(o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:n.data.currentLocation}),V()?(n.refillXray(T),v.playUpgrade(),e(`+${T} ${a("xrayScan")}!`),!0):!1):!1}function pe(t,e){const s=B(t.totalValue),i=se(I(),t,s),u=va(t.seed,Math.max(1,t.totalValue));return Q(i,u)?(o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:n.data.currentLocation}),V()?(n.refillXray(T),v.playUpgrade(),e(`+${T} ${a("xrayScan")}!`),!0):!1):!1}function fe(t,e,s){const i=B(e.totalValue),u=sa(),y=Ta(e.date);t.open(`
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
        <div class="daily-result-total">${i}</div>
        <div class="daily-result-rarities" aria-label="${A(e.rarities.join(", "))}">
          ${ea(e.rarities)}
        </div>
        <div class="daily-result-tomorrow">
          <span>${a("dailyBoxTomorrowHint")} #${y.num}:</span> ${Ma(y.topRarity)}
        </div>
      </div>
      <div class="modal-desc daily-result-sub">${a("dailyBoxResultSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${g("share","sm")} ${a("duelShareBtn")}${X()?` (+${T} ${a("xrayScan")})`:""}
        </button>
        ${u?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${g("sparkle","sm")} ${a("tgStoryTitle")}
              </button>`:""}
        ${o.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${g("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,b=>{const m=b.querySelector('[data-act="share-daily"]'),p=()=>{m&&(m.innerHTML=`${g("share","sm")} ${a("duelShareBtn")}`)};m?.addEventListener("click",()=>{v.playClick(),Pa(e,s)&&p()}),b.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{v.playClick();const l=Ea(I(),e,i).replace(/\n/g," | "),r=e.totalValue>0?va(`d${e.num}`,e.totalValue):La;ia(l,a("tgStoryWidgetName"),r)&&(o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${e.num}`,location_id:n.data.currentLocation}),V()&&(n.refillXray(T),v.playUpgrade(),s(`+${T} ${a("xrayScan")}!`),p()))}),Fa(b,"daily_result",s),b.querySelectorAll('[data-act="close"]').forEach(l=>{l.addEventListener("click",()=>{v.playClick(),t.close()})})})}function ge(t,e,s){const i=e.dailyNum?`${a("dailyBoxTitle")} #${e.dailyNum}`:"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-title">${k("trophy","lg")} ${a("duelInviteTitle")}</div>
      ${i?`<div class="daily-streak-pill">${A(i)}</div>`:""}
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
    `,u=>{u.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{v.playClick(),t.close(),s()}),u.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{v.playClick(),t.close()})})})}function ke(t,e,s,i){const u=e.outcome==="win"?a("duelResultWinTitle"):e.outcome==="tie"?a("duelResultTieTitle"):e.outcome==="loss"?a("duelResultLossTitle"):a("duelResultNewTitle"),y=Ca()>0,b=e.diff>0?"+":e.diff<0?"-":"",m=e.outcome==="win"?"is-win":e.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-title">${k("trophy","lg")} ${u}</div>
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
              <div class="duel-diff-pill ${m}">${b}${B(Math.abs(e.diff))}</div>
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
        ${y?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${a("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,p=>{const l=p.querySelector('[data-act="share-duel"]');l?.addEventListener("click",()=>{v.playClick(),pe(e,i)&&l&&(l.innerHTML=`${g("share","sm")} ${a("duelShareBtn")}`)}),p.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{v.playClick(),t.close(),s()}),p.querySelectorAll('[data-act="close"]').forEach(r=>{r.addEventListener("click",()=>{v.playClick(),t.close()})})})}function ye(){const t=ne(),e=Math.max(1,Math.floor(t/36e5)),s=Math.floor(e/24),i=e%24;return s>0?`${s}${a("dayShortSuffix")} ${i}${a("hourShortSuffix")}`:`${i}${a("hourShortSuffix")}`}async function we(t){let e=null,s=null,i="weekly",u=0;const y=async b=>{const m=++u;e&&(e.innerHTML='<div class="modal-hint">…</div>'),s&&(s.style.display=b==="weekly"?"flex":"none",b==="weekly"&&(s.innerHTML=`${g("clock","xs")} <span>${a("lbWeeklyResetIn")}: <b>${A(ye())}</b></span>`));let p;if(b==="weekly"){const c=n.getWeeklyEarned();c>0&&await o.submitWeeklyWealthScore(c,!0),p=await o.getWeeklyWealthLeaderboard()}else await o.submitWealthScore(n.data.totalEarned,!0),p=await o.getWealthLeaderboard();if(m!==u||!e||!e.isConnected)return;const l=o.isSessionExpired()?a("sessionExpiredToast"):b==="weekly"?a("lbWeeklyEmpty"):a("leaderboardEmpty"),r=p.length===0?`<div class="modal-hint">${l}</div>`:p.map((c,d)=>{const $=c.isPlayer&&c.name==="YOU"?a("playerYou"):c.name||a("playerGuest"),x=A($),L=d>0?p[d-1].rank:0,D=L>0&&c.rank>L+1?'<div class="lb-divider">• • •</div>':"",f=c.rank===1?" rank-1":c.rank===2?" rank-2":c.rank===3?" rank-3":"";return`${D}
            <div class="lb-row${f}${c.isPlayer?" me":""}">
              <span class="lb-rank">#${c.rank}</span>
              <span class="lb-name">${x}</span>
              <span class="lb-score">${B(c.score)}</span>
            </div>
          `}).join("");e.innerHTML=r};t.open(`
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
  `,b=>{e=b.querySelector(".lb-list"),s=b.querySelector('[data-role="lb-reset-bar"]'),b.querySelectorAll("[data-lb-tab]").forEach(m=>{m.addEventListener("click",()=>{const p=m.dataset.lbTab;!p||p===i||(v.playClick(),i=p,b.querySelectorAll("[data-lb-tab]").forEach(l=>{l.classList.toggle("is-active",l.dataset.lbTab===p)}),y(p))})}),b.querySelectorAll('[data-act="close"]').forEach(m=>{m.addEventListener("click",()=>{v.playClick(),t.close()})})}),await y(i)}function be(){return Ga()}function fa(){return`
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
  `}function ga(t,e){const s=t.querySelector('[data-role="adsgram-task-wrap"]'),i=s?.querySelector("adsgram-task");if(!s||!i)return;let u=0;const y=p=>{p&&re();const l=s.closest('[data-role="adsgram-task-section"]');l?l.remove():s.remove(),e.onUnavailable?.(),e.onUpdated()};i.addEventListener("reward",()=>{const p=Date.now();p-u<1500||(u=p,ie(),n.queueGoldenCrate(1),v.playRarityFanfare("legendary"),o.haptic("success"),o.trackEvent("ad_task_reward",{block_id:ba,source:e.source,reward:"golden_crate"}),e.onToast(`${a("shopTaskToast")}: ${a("goldenShort")}!`),e.onUpdated(),e.onRewarded?.(),e.onGoldenGranted?.())});let b=!1;const m=(p,l)=>{b||(b=!0,o.trackEvent("ad_task_error",{block_id:ba,source:e.source,reason:p.slice(0,32)})),y(l)};i.addEventListener("onBannerNotFound",()=>m("banner_not_found",!0)),i.addEventListener("bannerNotFound",()=>m("banner_not_found",!0)),i.addEventListener("onError",()=>m("sdk_error",!1)),i.addEventListener("error",()=>m("sdk_error",!1)),i.addEventListener("onTooLongSession",()=>m("too_long_session",!1)),i.addEventListener("tooLongSession",()=>m("too_long_session",!1))}function Se(t,e){const s=(l,r,c,d,$)=>{if(!o.isProductVisibleInShop(l))return"";const x=o.hasPurchase(l),L=ta(l),D=!x&&$?.badge?`<span class="shop-bundle-pill">${A($.badge)}</span>`:"";return`
      <div class="shop-row ${$?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${$?.featured?"is-bundle":""}">${k(r,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${c}</b>
            ${D}
          </div>
          <div class="shop-desc">${d}</div>
        </div>
        <button class="btn ${x?"btn-secondary btn-disabled":"btn-primary"} iap-price-btn" type="button" data-buy="${l}" ${x?"disabled":""}>
          ${x?`${g("check","sm")} ${a("purchased")}`:L}
        </button>
      </div>
    `};let i=!1,u=!1;const y=()=>{const r=[o.hasPurchase("pack_starter")?"":s("pack_starter","gift",a("iapPackStarterTitle"),a("iapPackStarterDesc"),{featured:!0,badge:a("iapPackStarterBadge")}),s("pack_boost","xray",a("iapPackBoostTitle"),a("iapPackBoostDesc"),{badge:a("iapPackBoostBadge")}),s("pack_golden","gift",a("iapPackGoldenTitle"),a("iapPackGoldenDesc"),{badge:a("iapPackGoldenBadge")}),s("pack_mega","crown",a("iapPackMegaTitle"),a("iapPackMegaDesc"),{featured:!0,badge:a("iapPackMegaBadge")})].filter(Boolean).join(""),c=[s("tycoon_bundle","crown",a("iapTycoonBundleTitle"),a("iapTycoonBundleDesc"),{featured:!0,badge:a("iapBundleBadge")}),s("no_ads","noAds",a("iapNoAdsTitle"),a("iapNoAdsDesc")),s("vip_pass","star",a("iapVipPassTitle"),a("iapVipPassDesc")),s("master_pass","polisher",a("iapMasterPassTitle"),a("iapMasterPassDesc")),s("unlimited_xray","xray",a("iapXrayTitle"),a("iapXrayDesc"))].filter(Boolean).join(""),d=X(),$=`
        <div class="shop-row">
          <div class="shop-icon">${k("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgShareInviteTitle")}</b>
              ${d?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${T} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc" data-role="tg-invite-desc">${d?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${g("share","sm")} ${a("tgShareBtn")}</button>
        </div>
        `,x=sa()?`
        <div class="shop-row">
          <div class="shop-icon">${k("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgStoryTitle")}</b>
              ${d?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#7C4DFF">+${T} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc" data-role="tg-story-desc">${d?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${g("sparkle","sm")} ${a("tgStoryBtn")}</button>
        </div>
        `:"",L=!Ra(),D=!i&&J()?`
        <div class="shop-row" data-role="tg-home-row">
          <div class="shop-icon">${k("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${L?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${N} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${L?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${g("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",f=z(u)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${a("shopSecFreeTask")}</div>
        <div class="shop-list">${fa()}</div>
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
      ${r?`
            <div class="shop-section-label">${a("shopSecQuickPacks")}</div>
            <div class="shop-list">${r}</div>
          `:""}
      ${c?`
            <div class="shop-section-label">${a("shopSecPremium")}</div>
            <div class="shop-list">${c}</div>
          `:""}
      ${C}
    `};let b=null;const m=["pack_starter","pack_boost","pack_golden","pack_mega","no_ads","unlimited_xray","vip_pass","master_pass","tycoon_bundle"],p=()=>m.map(l=>`${l}:${o.isProductVisibleInShop(l)?1:0}:${o.hasPurchase(l)?1:0}:${o.getProductPrice(l)}`).join("|");t.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${k("shop","lg")} ${a("shopTitle")}</div>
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
  `,l=>{let r=!1,c=p();const d=l.querySelector('[data-role="shop-body"]'),$=()=>{d&&(c=p(),d.innerHTML=y(),D())};b=o.onStoreDataChange(()=>{if(r||!l.isConnected)return;p()!==c&&$()});const x=()=>{d?.querySelectorAll('[data-role="tg-share-pill"]').forEach(S=>S.remove());const f=d?.querySelector('[data-role="tg-invite-desc"]');f&&(f.textContent=a("tgShareInviteDesc"));const C=d?.querySelector('[data-role="tg-story-desc"]');C&&(C.textContent=a("tgStoryDesc"))},L=f=>{r=f,t.setDismissible(!f),l.querySelectorAll(".shop-body button").forEach(C=>{C.dataset.buy?C.disabled=f||o.hasPurchase(C.dataset.buy):C.disabled=f})},D=()=>{d&&(d.querySelectorAll("[data-buy]").forEach(f=>{f.addEventListener("click",async()=>{if(r)return;const C=f.dataset.buy;L(!0);const S=await o.buyProduct(C);if(S.ok){const F=ha(C,S.orderId);F.granted?(e.onToast(F.toastText),e.onUpdated(),F.grantedGolden?(l.isConnected&&t.close(),e.onGoldenGranted?.()):l.isConnected&&L(!1)):(n.onIapPurchased(),v.playRarityFanfare("legendary"),e.onToast(`${a("purchased")}!`),e.onUpdated(),l.isConnected&&t.close())}else S.sessionExpired&&e.onToast(a("sessionExpiredToast")),l.isConnected&&(o.hasPurchase(C)?(L(!1),$()):L(!1))})}),ga(d,{source:"shop",onUnavailable:()=>{u=!0},onRewarded:()=>{l.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),d.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{r||(v.playClick(),Q(Aa(I()))&&(o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:n.data.currentLocation}),V()&&(n.refillXray(T),v.playUpgrade(),e.onToast(`+${T} ${a("xrayScan")}!`),e.onUpdated(),x())))}),d.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{r||(v.playClick(),ia(ma(I()),a("tgStoryWidgetName"))&&(o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:n.data.currentLocation}),V()&&(n.refillXray(T),v.playUpgrade(),e.onToast(`+${T} ${a("xrayScan")}!`),e.onUpdated(),x())))}),d.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(r)return;v.playClick(),qa(()=>{i=!0,o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:n.data.currentLocation}),aa()&&(n.refillXray(N),v.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),l.isConnected&&l.querySelector('[data-role="tg-home-row"]')?.remove()})&&o.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:n.data.currentLocation})}))};if(D(),l.querySelectorAll('[data-act="close"]').forEach(f=>{f.addEventListener("click",()=>{r||(v.playClick(),t.close())})}),J()&&Da(f=>{(f==="unsupported"||f==="added")&&(i=!0,f==="added"&&aa()&&(n.refillXray(N),v.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),l.isConnected&&l.querySelector('[data-role="tg-home-row"]')?.remove())}),l.querySelectorAll("[data-legal]").forEach(f=>{f.addEventListener("click",C=>{const S=window.Telegram?.WebApp;typeof S?.openLink=="function"&&(C.preventDefault(),S.openLink(f.href))})}),be()&&e.devActions){const f=l.querySelector('[data-role="shop-dev-slot"]'),C=e.devActions;f&&Wa(()=>Na(()=>import("./devShopPanel-BZI2Sqbl.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url)).then(S=>{!S||!f.isConnected||S.mountShopDevPanel(f,t,C,{isBusy:()=>r,setBusy:L,rerenderBody:$})})}},{onClose:()=>{b?.(),b=null,Ba()}})}function xe(t,e){const s=!o.hasPurchase("pack_starter")&&o.isProductVisibleInShop("pack_starter"),i=s?"pack_starter":"pack_boost",u=s||o.isProductVisibleInShop("pack_boost"),y=z(!1);if(!u&&!y)return!1;const b=ta(i),m=i==="pack_starter"?a("iapPackStarterTitle"):a("iapPackBoostTitle"),p=i==="pack_starter"?a("iapPackStarterDesc"):a("iapPackBoostDesc"),l=i==="pack_starter"?a("iapPackStarterBadge"):a("starterOfferBadge"),c=u?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${k(i==="pack_starter"?"gift":"xray","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${m}</b>
            <span class="shop-bundle-pill">${A(l)}</span>
          </div>
          <div class="shop-desc">${p}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${b}
        </button>
      </div>
    `:"",d=y?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${u?`<div class="starter-offer-or">${A(a("starterOfferOrFree"))}</div>`:""}
        ${fa()}
      </div>
    `:"";return o.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${u?i:"noiap"}_${y?"task":"notask"}`,location_id:n.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${k("sparkle","lg")} ${a("starterOfferTitle")}</div>
        <div class="starter-offer-sub">${a("starterOfferSub")}</div>
      </div>
      ${c}
      ${d}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${a("starterOfferLater")}</button>
    </div>
  `,$=>{let x=!1;const L=$.querySelector('[data-act="buy-starter"]');L?.addEventListener("click",async()=>{if(x)return;x=!0,t.setDismissible(!1),L.disabled=!0;const D=await o.buyProduct(i);if(D.ok){const f=ha(i,D.orderId);o.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:i,location_id:n.data.currentLocation}),e.onToast(f.toastText),e.onUpdated(),$.isConnected&&t.close(),f.grantedGolden&&e.onGoldenGranted?.()}else D.sessionExpired&&e.onToast(a("sessionExpiredToast")),$.isConnected&&(x=!1,o.hasPurchase(i)?t.close():L.disabled=!1)}),ga($,{source:"starter_offer",onUnavailable:()=>{!u&&$.isConnected&&t.close()},onRewarded:()=>{$.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),$.querySelectorAll('[data-act="close"]').forEach(D=>{D.addEventListener("click",()=>{x||(v.playClick(),t.close())})})},{dismissible:!1}),!0}function _e(t,e){const s=o.isProductVisibleInShop("tycoon_bundle")&&!o.hasPurchase("tycoon_bundle"),i=o.isProductVisibleInShop("pack_mega");if(!s&&!i)return!1;const u=s?`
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
    `:"",y=i?`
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
    `:"";return o.trackEvent("milestone_reached",{milestone_id:"tycoon_offer_shown",target_id:`${s?"tycoon":"notycoon"}_${i?"mega":"nomega"}`,location_id:n.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${k("crown","lg")} ${a("tycoonOfferTitle")}</div>
        <div class="starter-offer-sub">${a("tycoonOfferSub")}</div>
      </div>
      ${u}
      ${y}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${a("starterOfferLater")}</button>
    </div>
  `,b=>{let m=!1;const p=Array.from(b.querySelectorAll("[data-buy-offer]")),l=r=>{m=r,p.forEach(c=>{c.disabled=r})};p.forEach(r=>{r.addEventListener("click",async()=>{if(m)return;const c=r.dataset.buyOffer;l(!0);const d=await o.buyProduct(c);if(d.ok){const $=ha(c,d.orderId);$.granted?(e.onToast($.toastText),e.onUpdated(),b.isConnected&&t.close(),$.grantedGolden&&e.onGoldenGranted?.()):(n.onIapPurchased(),v.playRarityFanfare("mythic"),o.haptic("success"),e.onToast(`${a("purchased")}!`),e.onUpdated(),b.isConnected&&t.close()),o.trackEvent("milestone_reached",{milestone_id:"tycoon_offer_bought",target_id:c,location_id:n.data.currentLocation})}else d.sessionExpired&&e.onToast(a("sessionExpiredToast")),b.isConnected&&l(!1)})}),b.querySelectorAll('[data-act="close"]').forEach(r=>{r.addEventListener("click",()=>{m||(v.playClick(),t.close())})})},{dismissible:!1}),!0}function Te(t,e,s,i,u){const y=$a[e.rarity],b=!i&&s.cityId==="tokyo"&&!n.data.unlockedLocations.includes("akihabara"),m=!i&&!s.cityId&&e.rarity==="common"&&ae(n.data.currentLocation).order>=3,p=b?"museumHintTokyo":m?"museumHintCommonLondon":e.rarity==="common"?"museumHintCommon":e.rarity==="rare"||e.rarity==="epic"?"museumHintMid":"museumHintHigh",l=a("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${y.color}; --rar-glow:${y.glow}; --hall-color:${s.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${k("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${k(s.icon,"sm")}
        <span>${U(s.name)}</span>
      </div>

      <div class="exhibit-stage ${i?"is-owned":"is-locked"} ${e.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${ee(e,{size:118})}</div>
      </div>

      <div class="exhibit-title">${i?U(e.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${y.darkText?"rar-dark":""}" style="background:${y.color}">${U(y.name)}</span>
      </div>

      ${i?`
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
  `,r=>{if(i){const c=r.querySelector('[data-act="tg-share-exhibit"]'),d=r.querySelector('[data-act="tg-story-exhibit"]'),$=()=>{c&&(c.innerHTML=`${g("share","sm")} ${a("tgShareBtn")}`)};c?.addEventListener("click",()=>{v.playClick(),Q(ce(I(),U(e.name),U(y.name),B(e.baseValue)))&&(o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${e.rarity}`,location_id:n.data.currentLocation}),V()&&(n.refillXray(T),v.playUpgrade(),u?.(`+${T} ${a("xrayScan")}!`,"xray"),$()))}),d?.addEventListener("click",()=>{v.playClick(),ia(ma(I(),U(e.name),U(y.name),B(e.baseValue)),a("tgStoryWidgetName"))&&(o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${e.rarity}`,location_id:n.data.currentLocation}),V()&&(n.refillXray(T),v.playUpgrade(),u?.(`+${T} ${a("xrayScan")}!`,"xray"),$()))})}r.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{v.playClick(),t.close()})})})}function Ce(t){v.playRarityFanfare("mythic"),o.haptic("success"),o.trackEvent("milestone_reached",{milestone_id:"tokyo_city_unlocked",target_id:"akihabara",location_id:"akihabara"}),t.open(`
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
  `,e=>{e.querySelectorAll('[data-act="close"]').forEach(s=>{s.addEventListener("click",()=>{v.playClick(),t.close()})})})}export{be as isDevToolsEnabled,ue as showDailyModal,fe as showDailyParcelResultModal,ge as showDuelInviteModal,ke as showDuelResultModal,we as showLeaderboardModal,Te as showMuseumExhibitModal,me as showOfflineModal,Se as showShopModal,xe as showStarterOfferModal,Ce as showTokyoWelcomeModal,_e as showTycoonOfferModal};
