const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./devShopPanel-BKtB6FB0.js","./bootstrapGame-nLHpxo-K.js","./index-BB8glJEc.js","./telegramShare-CJWtIMYQ.js","./bootstrapGame-CLr3kwFJ.css"])))=>i.map(i=>d[i]);
import{b as Oa,p as d,l as Ga,_ as Wa}from"./index-BB8glJEc.js";import{s as n,D as wa,g as Na,a as Xa,b as ja,c as Ya,p as _a,d as Ta,t as a,f as C,u as f,h as pa,e as N,i as Za,j as Qa,M as Ka,k as g,l as $,m as Ca,n as va,o as za,R as ba,q as Ja,r as H,v as ae,w as P,x as $a,y as ee,T as ya,z as te,A as se,B as ie,C as oe,E as le,F as de}from"./bootstrapGame-nLHpxo-K.js";import{a as Ea,b as sa,d as _,e as j,f as Ba,o as ia,g as U,h as K,i as re,j as ma,k as J,l as La,m as Da,n as qa,p as X,q as Ra,s as aa}from"./telegramShare-CJWtIMYQ.js";function D(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ea(t,e=!1){return t.map(s=>{const i=ba[s];return`<span class="rar-tag ${e?"is-compact":""} ${i.darkText?"rar-dark":""}" style="background:${i.color}">${H(i.name)}</span>`}).join("")}function Aa(t){const e=ba[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${e.color}" aria-hidden="true"></i><b>${H(e.name)}</b></span>`}function ta(t){const e=d.getProductPriceInfo(t);return e?.currencyCode==="XTR"&&e.value?`<span>${D(e.value)}</span>${g("tgStar",19,"iap-star-ico")}`:D(e?.label||d.getProductPrice(t))}function Ma(t,e,s,i){const u=t.querySelector('[data-act="tg-remind"]');u?.addEventListener("click",async()=>{if(i?.())return;u.disabled=!0,$.playClick();const y=await d.requestBotReminders();t.isConnected&&(y?(n.refillXray(1),$.playUpgrade(),d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:e,location_id:n.data.currentLocation}),s(a("tgRemindEnabledToast")),u.remove()):u.disabled=!1)})}function $e(t,e,s,i){const u=d.isRewardedAvailable();t.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${g("ruble","hero")}</div>
      <div class="modal-head-group">
        <div class="modal-title">${a("offlineTitle")}</div>
        <div class="modal-desc">${a("offlineDesc")}</div>
      </div>
      <div class="modal-big-amount">+${C(e)}</div>
      <div class="modal-actions">
        ${u?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${f("video","sm")} ${a("collectDoubleAd")} (+${C(e*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${a("collectNormal")}
        </button>
      </div>
    </div>
  `,y=>{let o=!1;const b=Array.from(y.querySelectorAll("button")),l=m=>{b.forEach(p=>{p.disabled=m})};y.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{o||n.pendingOfflineCoins<=0||(o=!0,l(!0),n.claimOfflineCoins(1),$.playCoins(),t.close(),s())}),y.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(o||n.pendingOfflineCoins<=0)return;o=!0,l(!0);const m=await d.showRewardedVideo("offline_double");if(y.isConnected){if(n.pendingOfflineCoins<=0){t.close();return}m?(n.claimOfflineCoins(2),$.playRarityFanfare("epic"),t.close(),s()):(o=!1,l(!1),i?.(a("adUnavailable")))}})},{dismissible:!1})}function xa(t){const e="#2B1B12",s="#FFF394",i="#FFE44D",u="#FFAD14",y="#DF8708",o="#FFFDF6",b=(p,c,v,r,k=!1)=>{const x=v*.72,L=r?Math.max(2,v*.14):Math.max(1.8,v*.12),A=k?u:i,V=k?"#EA930C":u,q=v/16,O=r?`<path d="M${(p+3.4*q).toFixed(1)} ${(c-3*q).toFixed(1)} A${(4.4*q).toFixed(1)} ${(4.4*q).toFixed(1)} 0 1 0 ${(p+3.4*q).toFixed(1)} ${(c+3*q).toFixed(1)} M${p.toFixed(1)} ${(c-5.8*q).toFixed(1)} V${(c+5.8*q).toFixed(1)}" fill="none" stroke="${e}" stroke-width="${(2.3*q).toFixed(1)}"/>`:"";return`
      <circle cx="${p}" cy="${(c+L).toFixed(1)}" r="${v}" fill="${y}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${p}" cy="${c}" r="${v}" fill="${A}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${p}" cy="${c}" r="${x.toFixed(1)}" fill="${V}"/>
      <path d="M${(p-v*.62).toFixed(1)} ${(c-v*.34).toFixed(1)} A${(v*.72).toFixed(1)} ${(v*.72).toFixed(1)} 0 0 1 ${(p+v*.25).toFixed(1)} ${(c-v*.68).toFixed(1)}" fill="none" stroke="${o}" stroke-width="2.2" opacity="0.88"/>
      ${O}
    `},l=(p,c,v,r,k,x=!1)=>{const L=(p-v).toFixed(1),A=(p+v).toFixed(1),V=(c+k).toFixed(1),q=c.toFixed(1),O=`M${L} ${q} V${V} A${v} ${r} 0 0 0 ${A} ${V} V${q} Z`,oa=`M${(p+v*.25).toFixed(1)} ${q} V${(c+k+r*.968).toFixed(1)} A${v} ${r} 0 0 0 ${A} ${V} V${q} Z`,Y=`M${(p-v*.68).toFixed(1)} ${(c+r*.62).toFixed(1)} V${(c+k+r*.62).toFixed(1)}`,la=x?`
        <ellipse cx="${p}" cy="${q}" rx="${(v*.64).toFixed(1)}" ry="${(r*.56).toFixed(1)}" fill="${u}"/>
        <path d="M${(p-v*.56).toFixed(1)} ${(c-r*.2).toFixed(1)} Q${p} ${(c-r*.78).toFixed(1)} ${(p+v*.44).toFixed(1)} ${(c-r*.26).toFixed(1)}" fill="none" stroke="${o}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${O}" fill="${u}"/>
      <path d="${oa}" fill="${y}" opacity="0.72"/>
      <path d="${Y}" stroke="${s}" stroke-width="3" opacity="0.7"/>
      <path d="${O}" fill="none" stroke="${e}" stroke-width="2.4"/>
      <ellipse cx="${p}" cy="${q}" rx="${v}" ry="${r}" fill="${i}" stroke="${e}" stroke-width="2.4"/>
      ${la}
    `};let m="";switch(t){case 1:m=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${b(32,27,17,!0,!1)}
      `;break;case 2:m=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${b(40.5,23,13.5,!1,!0)}
        ${b(23.5,30,15.2,!0,!1)}
      `;break;case 3:m=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${l(32,37.5,16,6.2,5.5,!1)}
        ${l(33.2,29.5,16,6.2,5.5,!1)}
        ${l(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:m=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${l(41,38.5,13,5.1,4.8,!1)}
        ${l(41.8,31.5,13,5.1,4.8,!1)}
        ${l(40.5,24.5,13,5.1,4.8,!1)}
        ${l(41.2,17.5,13,5.1,4.8,!0)}
        ${l(22.5,40,12.8,5,4.8,!1)}
        ${l(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:m=`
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
        ${l(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:m=`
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
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${o}" stroke-width="1.8" opacity="0.9"/>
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
      `;break;default:return m=`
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
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${o}" stroke="${e}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${m}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${m}</g></svg>`}function Sa(){const t=new Date,e=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+1,0,0,0),s=Math.max(0,Math.floor((e-t.getTime())/1e3)),i=String(Math.floor(s/3600)).padStart(2,"0"),u=String(Math.floor(s%3600/60)).padStart(2,"0"),y=String(s%60).padStart(2,"0");return`${i}:${u}:${y}`}function ne(t,e,s,i,u,y){const o=n.canClaimDaily(),b=n.data.dailyStreak%wa.length,l=o?b:-1,m=wa.map((h,T)=>Na(T,n.data)),p=m[b],c=Xa(),v=ja(),r=Ya(),k=_a(),x=!!u,L=x?Ta():0,A=h=>o?h<b:b===0?!0:h<b,V=(h,T)=>{const E=A(T),F=T===l;return`
      <div
        class="daily-cell ${E?"claimed":""} ${F?"today":""}"
        ${F?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          <span>${F?a("dailyTodayTag"):`${a("dayLabel")} ${h.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${xa(h.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${C(h.coins)}</div>
          <div class="daily-xray-chip">${f("xray","xs")} <span>+${h.xrayCharges}</span></div>
        </div>
      </div>
    `},q=m.slice(0,6).map(V).join(""),O=m[6],oa=A(6),Y=l===6,la=`
    <div
      class="daily-cell day7 ${oa?"claimed":""} ${Y?"today":""}"
      ${Y?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${xa(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${a("dayLabel")} 7</span>
          ${Y?`<span class="daily-grand-pill">${a("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${C(O.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item">${f("xray","xs")} +${O.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${f("parcel","xs")} ${a("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `,Ha={open_parcels:"dqOpenParcels",clean_items:"dqCleanItems",sell_items:"dqSellItems"};let da=!1,ra=!1,ga=!1,G=y?.initialTab??(!o&&(pa()||v&&N(!1))?"tasks":"rewards");const na=()=>{const h=se(n.data),T=h.quests.map(B=>{const z=Math.max(0,Math.min(100,Math.round(B.progress/B.target*100))),Z=B.done&&!B.claimed;return`
          <div class="dq-card${Z?" is-ready":""}${B.claimed?" is-claimed":""}">
            <div class="dq-main">
              <div class="dq-head">
                <span class="dq-title">${a(Ha[B.id])}</span>
                <span class="dq-count">${B.progress}/${B.target}</span>
              </div>
              <div class="dq-bar-track"><div class="dq-bar-fill" style="width:${z}%"></div></div>
              <div class="dq-rewards">
                ${B.rewardXray>0?`<span class="dq-reward-chip">${f("xray","xs")} +${B.rewardXray}</span>`:""}
                <span class="dq-reward-chip is-coin">+${C(B.rewardCoins)}</span>
              </div>
            </div>
            <div class="dq-cta">
              ${B.claimed?`<button class="btn btn-secondary dq-claim-btn" type="button" disabled>${f("check","xs")} ${a("dqDoneLabel")}</button>`:`<button class="btn ${Z?"btn-primary":"btn-secondary"} dq-claim-btn" type="button" data-claim-quest="${B.id}" ${Z?"":"disabled"}>${a("dqClaimShort")}</button>`}
            </div>
          </div>
        `}).join(""),E=Math.round(h.claimedCount/h.totalCount*100),F=`
      <div class="dq-card dq-bonus-card${h.bonusReady?" is-ready":""}${h.bonusClaimed?" is-claimed":""}">
        <div class="dq-main">
          <div class="dq-head">
            <span class="dq-title">${a("dqBonusTitle")}</span>
            <span class="dq-count">${h.claimedCount}/${h.totalCount}</span>
          </div>
          <div class="dq-bar-track"><div class="dq-bar-fill is-gold" style="width:${E}%"></div></div>
          <div class="dq-rewards">
            <span class="dq-reward-chip">${f("xray","xs")} +${h.bonusXray}</span>
            <span class="dq-reward-chip is-coin">+${C(h.bonusCoins)}</span>
          </div>
        </div>
        <div class="dq-cta">
          ${h.bonusClaimed?`<button class="btn btn-secondary dq-claim-btn" type="button" disabled>${f("check","xs")} ${a("dqDoneLabel")}</button>`:`<button class="btn ${h.bonusReady?"btn-primary":"btn-secondary"} dq-claim-btn" type="button" data-claim-quest-bonus="1" ${h.bonusReady?"":"disabled"}>${a("dqClaimShort")}</button>`}
        </div>
      </div>
    `;return`
      <div class="shop-section-label">${a("dailyQuestsSecTitle")}</div>
      <div class="dq-list">${T}${F}</div>
    `},Pa=()=>{const h=j(),T=!qa(),E=!da&&J()?`
        <div class="shop-row" data-role="tg-home-row">
          <div class="shop-icon">${g("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${T?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${X} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${T?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${f("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",F=`
      <div class="shop-row">
        <div class="shop-icon">${g("share","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("tgShareInviteTitle")}</b>
            ${h?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${_} ${f("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-invite-desc">${h?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
        </div>
        <button class="btn btn-tg-share" type="button" data-act="tg-invite">${f("share","sm")} ${a("tgShareBtn")}</button>
      </div>
    `,B=sa()?`
      <div class="shop-row">
        <div class="shop-icon">${g("sparkle","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("tgStoryTitle")}</b>
            ${h?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#7C4DFF">+${_} ${f("xray","xs")}</span>`:""}
          </div>
          <div class="shop-desc" data-role="tg-story-desc">${h?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
        </div>
        <button class="btn btn-tg-story" type="button" data-act="tg-story">${f("sparkle","sm")} ${a("tgStoryBtn")}</button>
      </div>
      `:"";return`
      <div class="shop-section-label">${a("shopSecBonuses")}</div>
      <div class="shop-list">${E}${F}${B}</div>
    `},Ua=o||!v,Ia=pa()||N(!1);t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${g("gift","lg")} ${a("dailyTitle")}</div>
        <div class="modal-seg-tabs" role="tablist">
          <button class="modal-seg-tab${G==="rewards"?" is-active":""}" type="button" role="tab" data-daily-tab="rewards">
            <span>${a("dailyTabRewards")}</span>
            <span class="tab-dot" data-tab-dot="rewards" style="display:${Ua?"block":"none"}"></span>
          </button>
          <button class="modal-seg-tab${G==="tasks"?" is-active":""}" type="button" role="tab" data-daily-tab="tasks">
            <span>${a("dailyTabTasks")}</span>
            <span class="tab-dot" data-tab-dot="tasks" style="display:${Ia?"block":"none"}"></span>
          </button>
        </div>
      </div>
      <div class="modal-scroll-body">
      <div class="daily-tab-panel" data-daily-panel="rewards" style="display:${G==="rewards"?"flex":"none"}">
      <div class="daily-grid">
        ${q}
        ${la}
      </div>
      ${i||v?v?`
            <div class="daily-challenge-card is-done">
              <div class="daily-challenge-main">
                <div class="shop-icon">${g("parcel","lg")}</div>
                <div class="daily-challenge-info">
                  <div class="daily-challenge-title">
                    <span>${a("dailyBoxTitle")} #${v.num}</span>
                  </div>
                  <div class="daily-challenge-rarities" aria-label="${D(v.rarities.join(", "))}">
                    ${ea(v.rarities,!0)}
                  </div>
                  <div class="daily-challenge-meta">
                    <span>${a("dailyBoxTomorrowHint")} #${k.num}:</span> ${Aa(k.topRarity)}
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
                  <span>${a("dailyBoxTitle")} #${c}</span>
                  ${r.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${a("dailyBoxStreakBadge")} ${r.current}${a("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">${a("dailyBoxDesc")}</div>
                <div class="daily-challenge-meta">
                  ${a("dailyBoxStreakReward")}: <span style="white-space:nowrap">${Za}${a("dayShortSuffix")} = +${Qa} ${f("xray","xs")}</span>
                </div>
              </div>
              <button class="btn btn-tg-home" type="button" data-act="daily-box-open">${a("dailyBoxOpenBtn")}</button>
            </div>
          `:""}
      ${x?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${g("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${L}/${Ka}</span>
                </div>
                <div class="daily-challenge-desc">
                  ${L>0?a("duelCardDesc"):a("duelCardEmpty")}
                </div>
              </div>
              <button class="btn btn-tg-share" type="button" data-act="friend-duel-open" ${L<=0?"disabled":""}>
                ${a("duelCardBtn")}
              </button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${o?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${f("check","md")} ${a("claimBtn")} ${C(p.coins)}
              </button>
              ${d.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${f("video","sm")} ${a("collectDoubleAd")} (${C(p.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${a("claimedToday")}</div>
                <div class="daily-countdown-row">
                  <span>${a("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${Sa()}</b>
                </div>
              </div>
            `}
        ${d.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${f("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
      <div class="daily-tab-panel" data-daily-panel="tasks" style="display:${G==="tasks"?"flex":"none"}"></div>
      </div>
    </div>
  `,h=>{let T=!1;const E=h.querySelector('[data-daily-panel="tasks"]'),F=h.querySelector('[data-daily-panel="rewards"]'),B=()=>{const w=h.querySelector('[data-tab-dot="tasks"]');w&&(w.style.display=pa()||N(ra)?"block":"none")},z=()=>{if(!E||ga)return;ga=!0,y?.onTasksViewed?.();const w=N(ra)?`
            <div class="shop-task-section" data-role="adsgram-task-section">
              <div class="shop-section-label">${a("shopSecFreeTask")}</div>
              <div class="shop-list">${ha()}</div>
            </div>
          `:"";E.innerHTML=`
          ${w}
          <div class="dq-section" data-role="dq-section">${na()}</div>
          <div class="dq-social-section">${Pa()}</div>
        `;const S=()=>{const R=E.querySelector('[data-role="dq-section"]');R&&(R.querySelectorAll("[data-claim-quest]").forEach(M=>{M.addEventListener("click",()=>{if(T)return;const Q=M.dataset.claimQuest;if(!Q)return;const I=ie(Q,n.data);I&&(n.addMoney(I.coins),I.xray>0&&n.refillXray(I.xray),n.saveNow(!0),$.playRarityFanfare("rare"),d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:Q,location_id:n.data.currentLocation}),s(I.xray>0?`+${C(I.coins)} • +${I.xray} ${a("xrayScan")}`:`+${C(I.coins)}`),y?.onUpdated?.(),R.innerHTML=na(),S(),B())})}),R.querySelector("[data-claim-quest-bonus]")?.addEventListener("click",()=>{if(T)return;const M=oe(n.data);M&&(n.addMoney(M.coins),n.refillXray(M.xray),n.saveNow(!0),$.playRarityFanfare("legendary"),d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"daily_quest_claimed",target_id:"all_bonus",location_id:n.data.currentLocation}),s(`+${C(M.coins)} • +${M.xray} ${a("xrayScan")}`),y?.onUpdated?.(),R.innerHTML=na(),S(),B())}))};S(),fa(E,{source:"daily_tasks",onUnavailable:()=>{ra=!0,B()},onRewarded:()=>{B(),y?.onUpdated?.(),h.isConnected&&t.close()},onGoldenGranted:e,onToast:s,onUpdated:()=>{y?.onUpdated?.(),B()}});const W=()=>{E.querySelectorAll('[data-role="tg-share-pill"]').forEach(Q=>Q.remove());const R=E.querySelector('[data-role="tg-invite-desc"]');R&&(R.textContent=a("tgShareInviteDesc"));const M=E.querySelector('[data-role="tg-story-desc"]');M&&(M.textContent=a("tgStoryDesc"))};E.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{T||($.playClick(),K(Ra(P()))&&(d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"tasks_invite",location_id:n.data.currentLocation}),U()&&(n.refillXray(_),$.playUpgrade(),s(`+${_} ${a("xrayScan")}!`),y?.onUpdated?.(),W())))}),E.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{T||($.playClick(),ia(ma(P()),a("tgStoryWidgetName"))&&(d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"tasks_story",location_id:n.data.currentLocation}),U()&&(n.refillXray(_),$.playUpgrade(),s(`+${_} ${a("xrayScan")}!`),y?.onUpdated?.(),W())))}),E.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(T)return;$.playClick(),Da(()=>{da=!0,d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:n.data.currentLocation}),aa()&&(n.refillXray(X),$.playUpgrade(),s(a("tgHomeAddedToast")),y?.onUpdated?.()),E.isConnected&&E.querySelector('[data-role="tg-home-row"]')?.remove()})&&d.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:n.data.currentLocation})}),J()&&La(R=>{(R==="unsupported"||R==="added")&&(da=!0,R==="added"&&aa()&&(n.refillXray(X),$.playUpgrade(),s(a("tgHomeAddedToast")),y?.onUpdated?.()),E.isConnected&&E.querySelector('[data-role="tg-home-row"]')?.remove())})},Z=w=>{T||(G=w,h.querySelectorAll("[data-daily-tab]").forEach(S=>{S.classList.toggle("is-active",S.dataset.dailyTab===w)}),F&&(F.style.display=w==="rewards"?"flex":"none"),E&&(E.style.display=w==="tasks"?"flex":"none"),w==="tasks"&&z())};h.querySelectorAll("[data-daily-tab]").forEach(w=>{w.addEventListener("click",()=>{const S=w.dataset.dailyTab;!S||S===G||($.playClick(),Z(S))})}),G==="tasks"&&z();const Va=Array.from(h.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),ca=w=>{t.setDismissible(!w),Va.forEach(S=>{S instanceof HTMLButtonElement?S.disabled=w:S.setAttribute("aria-disabled",w?"true":"false")})},ka=w=>{const S=n.claimDaily(w);S&&(s(`+${C(S.coins)} • +${S.xrayCharges} ${a("xrayScan")}`),t.close(),S.freeGolden&&e())};h.querySelectorAll('[data-act="claim"]').forEach(w=>{const S=()=>{T||(T=!0,ca(!0),ka(1))};w.addEventListener("click",S),w.tagName!=="BUTTON"&&w.addEventListener("keydown",W=>{(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),S())})}),h.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(T)return;T=!0,ca(!0);const w=await d.showRewardedVideo("daily_double");if(!h.isConnected){if(w){const S=n.claimDaily(2);S&&(s(`+${C(S.coins)} • +${S.xrayCharges} ${a("xrayScan")}`),S.freeGolden&&e())}return}w?ka(2):(T=!1,ca(!1),s(a("adUnavailable")))}),h.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{T||($.playClick(),t.close(),i?.())}),h.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{v&&($.playClick(),Fa(v,s))}),h.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{T||L<=0||($.playClick(),t.close(),u?.())}),Ma(h,"daily_modal",s,()=>T),h.querySelectorAll('[data-act="close"]').forEach(w=>{w.addEventListener("click",()=>{T||($.playClick(),t.close())})});const ua=h.querySelector('[data-role="daily-timer"]');if(ua){const w=window.setInterval(()=>{if(!ua.isConnected){window.clearInterval(w);return}if(n.canClaimDaily()){window.clearInterval(w),ne(t,e,s,i,u,y);return}ua.textContent=Sa()},1e3)}},{onClose:()=>Ea()})}function Fa(t,e){const s=C(t.totalValue),i=Ca(P(),t,s),u=t.totalValue>0?va(`d${t.num}`,t.totalValue):Ba;return K(i,u)?(d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:n.data.currentLocation}),U()?(n.refillXray(_),$.playUpgrade(),e(`+${_} ${a("xrayScan")}!`),!0):!1):!1}function ce(t,e){const s=C(t.totalValue),i=ee(P(),t,s),u=va(t.seed,Math.max(1,t.totalValue));return K(i,u)?(d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:n.data.currentLocation}),U()?(n.refillXray(_),$.playUpgrade(),e(`+${_} ${a("xrayScan")}!`),!0):!1):!1}function me(t,e,s){const i=C(e.totalValue),u=sa(),y=_a(e.date);t.open(`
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
        <div class="daily-result-total">${i}</div>
        <div class="daily-result-rarities" aria-label="${D(e.rarities.join(", "))}">
          ${ea(e.rarities)}
        </div>
        <div class="daily-result-tomorrow">
          <span>${a("dailyBoxTomorrowHint")} #${y.num}:</span> ${Aa(y.topRarity)}
        </div>
      </div>
      <div class="modal-desc daily-result-sub">${a("dailyBoxResultSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${f("share","sm")} ${a("duelShareBtn")}${j()?` (+${_} ${a("xrayScan")})`:""}
        </button>
        ${u?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${f("sparkle","sm")} ${a("tgStoryTitle")}
              </button>`:""}
        ${d.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${f("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,o=>{const b=o.querySelector('[data-act="share-daily"]'),l=()=>{b&&(b.innerHTML=`${f("share","sm")} ${a("duelShareBtn")}`)};b?.addEventListener("click",()=>{$.playClick(),Fa(e,s)&&l()}),o.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{$.playClick();const m=Ca(P(),e,i).replace(/\n/g," | "),p=e.totalValue>0?va(`d${e.num}`,e.totalValue):Ba;ia(m,a("tgStoryWidgetName"),p)&&(d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${e.num}`,location_id:n.data.currentLocation}),U()&&(n.refillXray(_),$.playUpgrade(),s(`+${_} ${a("xrayScan")}!`),l()))}),Ma(o,"daily_result",s),o.querySelectorAll('[data-act="close"]').forEach(m=>{m.addEventListener("click",()=>{$.playClick(),t.close()})})})}function he(t,e,s){const i=e.dailyNum?`${a("dailyBoxTitle")} #${e.dailyNum}`:"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="modal-title">${g("trophy","lg")} ${a("duelInviteTitle")}</div>
      ${i?`<div class="daily-streak-pill">${D(i)}</div>`:""}
      <div class="daily-result-card">
        <div class="duel-score-label">${a("duelInviteTarget")}</div>
        <div class="daily-result-total">${C(e.targetScore)}</div>
      </div>
      <div class="modal-desc daily-result-sub">${a("duelInviteSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${f("parcel","md")} ${a("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,u=>{u.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{$.playClick(),t.close(),s()}),u.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{$.playClick(),t.close()})})})}function fe(t,e,s,i){const u=e.outcome==="win"?a("duelResultWinTitle"):e.outcome==="tie"?a("duelResultTieTitle"):e.outcome==="loss"?a("duelResultLossTitle"):a("duelResultNewTitle"),y=Ta()>0,o=e.diff>0?"+":e.diff<0?"-":"",b=e.outcome==="win"?"is-win":e.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="modal-title">${g("trophy","lg")} ${u}</div>
      ${e.outcome==="win"?`<div class="daily-streak-pill">${a("duelResultWinBonus")} +${za} ${a("xrayScan")}</div>`:""}
      ${e.targetScore>0?`
            <div class="daily-result-card">
              <div class="daily-result-rarities" aria-label="${D(e.rarities.join(", "))}">
                ${ea(e.rarities)}
              </div>
              <div class="duel-score-grid">
                <div class="duel-score-box ${e.outcome==="win"?"is-win":""}">
                  <div class="duel-score-label">${a("duelResultYou")}</div>
                  <div class="duel-score-val">${C(e.totalValue)}</div>
                </div>
                <div class="duel-score-box ${e.outcome==="loss"?"is-win":""}">
                  <div class="duel-score-label">${a("duelResultFriend")}</div>
                  <div class="duel-score-val">${C(e.targetScore)}</div>
                </div>
              </div>
              <div class="duel-diff-pill ${b}">${o}${C(Math.abs(e.diff))}</div>
            </div>
          `:`
            <div class="daily-result-card">
              <div class="daily-result-total">${C(e.totalValue)}</div>
              <div class="daily-result-rarities" aria-label="${D(e.rarities.join(", "))}">
                ${ea(e.rarities)}
              </div>
            </div>
            <div class="modal-desc daily-result-sub">${a("duelResultNewSub")}</div>
          `}
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${f("share","sm")} ${a("duelShareBtn")}${j()?` (+${_} ${a("xrayScan")})`:""}
        </button>
        ${y?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${a("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,l=>{const m=l.querySelector('[data-act="share-duel"]');m?.addEventListener("click",()=>{$.playClick(),ce(e,i)&&m&&(m.innerHTML=`${f("share","sm")} ${a("duelShareBtn")}`)}),l.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{$.playClick(),t.close(),s()}),l.querySelectorAll('[data-act="close"]').forEach(p=>{p.addEventListener("click",()=>{$.playClick(),t.close()})})})}function ue(){const t=le(),e=Math.max(1,Math.floor(t/36e5)),s=Math.floor(e/24),i=e%24;return s>0?`${s}${a("dayShortSuffix")} ${i}${a("hourShortSuffix")}`:`${i}${a("hourShortSuffix")}`}async function ge(t){let e=null,s=null,i="weekly",u=0;const y=async o=>{const b=++u;e&&(e.innerHTML='<div class="modal-hint">…</div>'),s&&(s.style.display=o==="weekly"?"flex":"none",o==="weekly"&&(s.innerHTML=`${f("clock","xs")} <span>${a("lbWeeklyResetIn")}: <b>${D(ue())}</b></span>`));let l;if(o==="weekly"){const c=n.getWeeklyEarned();c>0&&await d.submitWeeklyWealthScore(c,!0),l=await d.getWeeklyWealthLeaderboard()}else await d.submitWealthScore(n.data.totalEarned,!0),l=await d.getWealthLeaderboard();if(b!==u||!e||!e.isConnected)return;const m=d.isSessionExpired()?a("sessionExpiredToast"):o==="weekly"?a("lbWeeklyEmpty"):a("leaderboardEmpty"),p=l.length===0?`<div class="modal-hint">${m}</div>`:l.map((c,v)=>{const r=c.isPlayer&&c.name==="YOU"?a("playerYou"):c.name||a("playerGuest"),k=D(r),x=v>0?l[v-1].rank:0,L=x>0&&c.rank>x+1?'<div class="lb-divider">• • •</div>':"",A=c.rank===1?" rank-1":c.rank===2?" rank-2":c.rank===3?" rank-3":"";return`${L}
            <div class="lb-row${A}${c.isPlayer?" me":""}">
              <span class="lb-rank">#${c.rank}</span>
              <span class="lb-name">${k}</span>
              <span class="lb-score">${C(c.score)}</span>
            </div>
          `}).join("");e.innerHTML=p};t.open(`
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
  `,o=>{e=o.querySelector(".lb-list"),s=o.querySelector('[data-role="lb-reset-bar"]'),o.querySelectorAll("[data-lb-tab]").forEach(b=>{b.addEventListener("click",()=>{const l=b.dataset.lbTab;!l||l===i||($.playClick(),i=l,o.querySelectorAll("[data-lb-tab]").forEach(m=>{m.classList.toggle("is-active",m.dataset.lbTab===l)}),y(l))})}),o.querySelectorAll('[data-act="close"]').forEach(b=>{b.addEventListener("click",()=>{$.playClick(),t.close()})})}),await y(i)}function pe(){return Oa()}function ha(){return`
    <div class="shop-task-wrap" data-role="adsgram-task-wrap">
      <adsgram-task
        data-block-id="${D(ya)}"
        
        class="adsgram-task-card"
      >
        <span slot="reward" class="adsgram-task-reward">${D(a("shopTaskRewardGolden"))}</span>
        <div slot="button" class="btn btn-ad adsgram-task-btn">${D(a("shopTaskGo"))}</div>
        <div slot="claim" class="btn btn-primary adsgram-task-btn">${D(a("shopTaskClaim"))}</div>
        <div slot="done" class="btn btn-secondary adsgram-task-btn">${D(a("shopTaskDone"))}</div>
      </adsgram-task>
    </div>
  `}function fa(t,e){const s=t.querySelector('[data-role="adsgram-task-wrap"]'),i=s?.querySelector("adsgram-task");if(!s||!i)return;let u=0;const y=()=>{de();const l=s.closest('[data-role="adsgram-task-section"]');l?l.remove():s.remove(),e.onUnavailable?.(),e.onUpdated()};i.addEventListener("reward",()=>{const l=Date.now();l-u<1500||(u=l,te(),n.queueGoldenCrate(1),$.playRarityFanfare("legendary"),d.haptic("success"),d.trackEvent("ad_task_reward",{block_id:ya,source:e.source,reward:"golden_crate"}),e.onToast(`${a("shopTaskToast")}: ${a("goldenShort")}!`),e.onUpdated(),e.onRewarded?.(),e.onGoldenGranted?.())});let o=!1;const b=l=>{o||(o=!0,d.trackEvent("ad_task_error",{block_id:ya,source:e.source,reason:l.slice(0,32)})),y()};i.addEventListener("onBannerNotFound",()=>b("banner_not_found")),i.addEventListener("bannerNotFound",()=>b("banner_not_found")),i.addEventListener("onError",()=>b("sdk_error")),i.addEventListener("error",()=>b("sdk_error")),i.addEventListener("tooLongSession",()=>b("too_long_session"))}function ke(t,e){const s=(o,b,l,m,p)=>{if(!d.isProductVisibleInShop(o))return"";const c=d.hasPurchase(o),v=ta(o),r=!c&&p?.badge?`<span class="shop-bundle-pill">${D(p.badge)}</span>`:"";return`
      <div class="shop-row ${p?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${p?.featured?"is-bundle":""}">${g(b,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${l}</b>
            ${r}
          </div>
          <div class="shop-desc">${m}</div>
        </div>
        <button class="btn ${c?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${o}" ${c?"disabled":""}>
          ${c?`${f("check","sm")} ${a("purchased")}`:v}
        </button>
      </div>
    `};let i=!1,u=!1;const y=()=>{const b=[d.hasPurchase("pack_starter")?"":s("pack_starter","gift",a("iapPackStarterTitle"),a("iapPackStarterDesc"),{featured:!0,badge:a("iapPackStarterBadge")}),s("pack_boost","xray",a("iapPackBoostTitle"),a("iapPackBoostDesc"),{badge:a("iapPackBoostBadge")}),s("pack_golden","gift",a("iapPackGoldenTitle"),a("iapPackGoldenDesc"),{badge:a("iapPackGoldenBadge")}),s("pack_mega","crown",a("iapPackMegaTitle"),a("iapPackMegaDesc"),{featured:!0,badge:a("iapPackMegaBadge")})].filter(Boolean).join(""),l=[s("tycoon_bundle","crown",a("iapTycoonBundleTitle"),a("iapTycoonBundleDesc"),{featured:!0,badge:a("iapBundleBadge")}),s("no_ads","noAds",a("iapNoAdsTitle"),a("iapNoAdsDesc")),s("vip_pass","star",a("iapVipPassTitle"),a("iapVipPassDesc")),s("master_pass","polisher",a("iapMasterPassTitle"),a("iapMasterPassDesc")),s("unlimited_xray","xray",a("iapXrayTitle"),a("iapXrayDesc"))].filter(Boolean).join(""),m=j(),p=`
        <div class="shop-row">
          <div class="shop-icon">${g("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgShareInviteTitle")}</b>
              ${m?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${_} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc" data-role="tg-invite-desc">${m?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${f("share","sm")} ${a("tgShareBtn")}</button>
        </div>
        `,c=sa()?`
        <div class="shop-row">
          <div class="shop-icon">${g("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgStoryTitle")}</b>
              ${m?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#7C4DFF">+${_} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc" data-role="tg-story-desc">${m?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${f("sparkle","sm")} ${a("tgStoryBtn")}</button>
        </div>
        `:"",v=!qa(),r=!i&&J()?`
        <div class="shop-row" data-role="tg-home-row">
          <div class="shop-icon">${g("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${v?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${X} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${v?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${f("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",k=N(u)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${a("shopSecFreeTask")}</div>
        <div class="shop-list">${ha()}</div>
      </div>
      `:"",x=`
      <div class="shop-section-label">${a("shopSecBonuses")}</div>
      <div class="shop-list">
        ${r}
        ${p}
        ${c}
      </div>
      `;return`
      ${k}
      ${b?`
            <div class="shop-section-label">${a("shopSecQuickPacks")}</div>
            <div class="shop-list">${b}</div>
          `:""}
      ${l?`
            <div class="shop-section-label">${a("shopSecPremium")}</div>
            <div class="shop-list">${l}</div>
          `:""}
      ${x}
    `};t.open(`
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
  `,o=>{let b=!1;const l=o.querySelector('[data-role="shop-body"]'),m=()=>{l&&(l.innerHTML=y(),v())},p=()=>{l?.querySelectorAll('[data-role="tg-share-pill"]').forEach(x=>x.remove());const r=l?.querySelector('[data-role="tg-invite-desc"]');r&&(r.textContent=a("tgShareInviteDesc"));const k=l?.querySelector('[data-role="tg-story-desc"]');k&&(k.textContent=a("tgStoryDesc"))},c=r=>{b=r,t.setDismissible(!r),o.querySelectorAll(".shop-body button").forEach(k=>{k.dataset.buy?k.disabled=r||d.hasPurchase(k.dataset.buy):k.disabled=r})},v=()=>{l&&(l.querySelectorAll("[data-buy]").forEach(r=>{r.addEventListener("click",async()=>{if(b)return;const k=r.dataset.buy;c(!0);const x=await d.buyProduct(k);if(x.ok){const L=$a(k,x.orderId);L.granted?(e.onToast(L.toastText),e.onUpdated(),L.grantedGolden?(o.isConnected&&t.close(),e.onGoldenGranted?.()):o.isConnected&&c(!1)):(n.onIapPurchased(),$.playRarityFanfare("legendary"),e.onToast(`${a("purchased")}!`),e.onUpdated(),o.isConnected&&t.close())}else x.sessionExpired&&e.onToast(a("sessionExpiredToast")),o.isConnected&&c(!1)})}),fa(l,{source:"shop",onUnavailable:()=>{u=!0},onRewarded:()=>{o.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),l.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{b||($.playClick(),K(Ra(P()))&&(d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:n.data.currentLocation}),U()&&(n.refillXray(_),$.playUpgrade(),e.onToast(`+${_} ${a("xrayScan")}!`),e.onUpdated(),p())))}),l.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{b||($.playClick(),ia(ma(P()),a("tgStoryWidgetName"))&&(d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:n.data.currentLocation}),U()&&(n.refillXray(_),$.playUpgrade(),e.onToast(`+${_} ${a("xrayScan")}!`),e.onUpdated(),p())))}),l.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(b)return;$.playClick(),Da(()=>{i=!0,d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:n.data.currentLocation}),aa()&&(n.refillXray(X),$.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),o.isConnected&&o.querySelector('[data-role="tg-home-row"]')?.remove()})&&d.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:n.data.currentLocation})}))};if(v(),o.querySelectorAll('[data-act="close"]').forEach(r=>{r.addEventListener("click",()=>{b||($.playClick(),t.close())})}),J()&&La(r=>{(r==="unsupported"||r==="added")&&(i=!0,r==="added"&&aa()&&(n.refillXray(X),$.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),o.isConnected&&o.querySelector('[data-role="tg-home-row"]')?.remove())}),o.querySelectorAll("[data-legal]").forEach(r=>{r.addEventListener("click",k=>{const x=window.Telegram?.WebApp;typeof x?.openLink=="function"&&(k.preventDefault(),x.openLink(r.href))})}),pe()&&e.devActions){const r=o.querySelector('[data-role="shop-dev-slot"]'),k=e.devActions;r&&Ga(()=>Wa(()=>import("./devShopPanel-BKtB6FB0.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url)).then(x=>{!x||!r.isConnected||x.mountShopDevPanel(r,t,k,{isBusy:()=>b,setBusy:c,rerenderBody:m})})}},{onClose:()=>Ea()})}function we(t,e){const s=!d.hasPurchase("pack_starter")&&d.isProductVisibleInShop("pack_starter"),i=s?"pack_starter":"pack_boost",u=s||d.isProductVisibleInShop("pack_boost"),y=N(!1);if(!u&&!y)return!1;const o=ta(i),b=i==="pack_starter"?a("iapPackStarterTitle"):a("iapPackBoostTitle"),l=i==="pack_starter"?a("iapPackStarterDesc"):a("iapPackBoostDesc"),m=i==="pack_starter"?a("iapPackStarterBadge"):a("starterOfferBadge"),c=u?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${g(i==="pack_starter"?"gift":"xray","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${b}</b>
            <span class="shop-bundle-pill">${D(m)}</span>
          </div>
          <div class="shop-desc">${l}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${o}
        </button>
      </div>
    `:"",v=y?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${u?`<div class="starter-offer-or">${D(a("starterOfferOrFree"))}</div>`:""}
        ${ha()}
      </div>
    `:"";return d.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${u?i:"noiap"}_${y?"task":"notask"}`,location_id:n.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${g("sparkle","lg")} ${a("starterOfferTitle")}</div>
        <div class="starter-offer-sub">${a("starterOfferSub")}</div>
      </div>
      ${c}
      ${v}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${a("starterOfferLater")}</button>
    </div>
  `,r=>{let k=!1;const x=r.querySelector('[data-act="buy-starter"]');x?.addEventListener("click",async()=>{if(k)return;k=!0,t.setDismissible(!1),x.disabled=!0;const L=await d.buyProduct(i);if(L.ok){const A=$a(i,L.orderId);d.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:i,location_id:n.data.currentLocation}),e.onToast(A.toastText),e.onUpdated(),r.isConnected&&t.close(),A.grantedGolden&&e.onGoldenGranted?.()}else L.sessionExpired&&e.onToast(a("sessionExpiredToast")),r.isConnected&&(k=!1,t.setDismissible(!0),x.disabled=!1)}),fa(r,{source:"starter_offer",onUnavailable:()=>{!u&&r.isConnected&&t.close()},onRewarded:()=>{r.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),r.querySelectorAll('[data-act="close"]').forEach(L=>{L.addEventListener("click",()=>{k||($.playClick(),t.close())})})}),!0}function xe(t,e){const s=d.isProductVisibleInShop("tycoon_bundle")&&!d.hasPurchase("tycoon_bundle"),i=d.isProductVisibleInShop("pack_mega");if(!s&&!i)return!1;const u=s?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${g("crown","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("iapTycoonBundleTitle")}</b>
            <span class="shop-bundle-pill">${D(a("iapBundleBadge"))}</span>
          </div>
          <div class="shop-desc">${a("iapTycoonBundleDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-buy-offer="tycoon_bundle">
          ${ta("tycoon_bundle")}
        </button>
      </div>
    `:"",y=i?`
      <div class="shop-row">
        <div class="shop-icon">${g("gift","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("iapPackMegaTitle")}</b>
            <span class="shop-bundle-pill">${D(a("iapPackMegaBadge"))}</span>
          </div>
          <div class="shop-desc">${a("iapPackMegaDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-buy-offer="pack_mega">
          ${ta("pack_mega")}
        </button>
      </div>
    `:"";return d.trackEvent("milestone_reached",{milestone_id:"tycoon_offer_shown",target_id:`${s?"tycoon":"notycoon"}_${i?"mega":"nomega"}`,location_id:n.data.currentLocation}),t.open(`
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
  `,o=>{let b=!1;const l=Array.from(o.querySelectorAll("[data-buy-offer]")),m=p=>{b=p,t.setDismissible(!p),l.forEach(c=>{c.disabled=p})};l.forEach(p=>{p.addEventListener("click",async()=>{if(b)return;const c=p.dataset.buyOffer;m(!0);const v=await d.buyProduct(c);if(v.ok){const r=$a(c,v.orderId);r.granted?(e.onToast(r.toastText),e.onUpdated(),o.isConnected&&t.close(),r.grantedGolden&&e.onGoldenGranted?.()):(n.onIapPurchased(),$.playRarityFanfare("mythic"),d.haptic("success"),e.onToast(`${a("purchased")}!`),e.onUpdated(),o.isConnected&&t.close()),d.trackEvent("milestone_reached",{milestone_id:"tycoon_offer_bought",target_id:c,location_id:n.data.currentLocation})}else v.sessionExpired&&e.onToast(a("sessionExpiredToast")),o.isConnected&&m(!1)})}),o.querySelectorAll('[data-act="close"]').forEach(p=>{p.addEventListener("click",()=>{b||($.playClick(),t.close())})})}),!0}function Se(t,e,s,i,u){const y=ba[e.rarity],o=!i&&s.cityId==="tokyo"&&!n.data.unlockedLocations.includes("akihabara"),b=!i&&!s.cityId&&e.rarity==="common"&&Ja(n.data.currentLocation).order>=3,l=o?"museumHintTokyo":b?"museumHintCommonLondon":e.rarity==="common"?"museumHintCommon":e.rarity==="rare"||e.rarity==="epic"?"museumHintMid":"museumHintHigh",m=a("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${y.color}; --rar-glow:${y.glow}; --hall-color:${s.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${g("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${g(s.icon,"sm")}
        <span>${H(s.name)}</span>
      </div>

      <div class="exhibit-stage ${i?"is-owned":"is-locked"} ${e.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${ae(e,{size:118})}</div>
      </div>

      <div class="exhibit-title">${i?H(e.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${y.darkText?"rar-dark":""}" style="background:${y.color}">${H(y.name)}</span>
      </div>

      ${i?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${a("estValue")}: <b>${C(e.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${m}</div>
            </div>
            ${sa()?`<div class="exhibit-share-row">
                    <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                      ${f("share","sm")} ${a("tgShareBtn")}${j()?` +${_}`:""}
                    </button>
                    <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                      ${f("sparkle","sm")} ${a("tgStoryBtn")}
                    </button>
                  </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                    ${f("share","sm")} ${a("tgShareBtn")}${j()?` (+${_} ${a("xrayScan")})`:""}
                  </button>`}
          `:`<div class="exhibit-hint-box">${a(l)}</div>`}
    </div>
  `,p=>{if(i){const c=p.querySelector('[data-act="tg-share-exhibit"]'),v=p.querySelector('[data-act="tg-story-exhibit"]'),r=()=>{c&&(c.innerHTML=`${f("share","sm")} ${a("tgShareBtn")}`)};c?.addEventListener("click",()=>{$.playClick(),K(re(P(),H(e.name),H(y.name),C(e.baseValue)))&&(d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${e.rarity}`,location_id:n.data.currentLocation}),U()&&(n.refillXray(_),$.playUpgrade(),u?.(`+${_} ${a("xrayScan")}!`,"xray"),r()))}),v?.addEventListener("click",()=>{$.playClick(),ia(ma(P(),H(e.name),H(y.name),C(e.baseValue)),a("tgStoryWidgetName"))&&(d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${e.rarity}`,location_id:n.data.currentLocation}),U()&&(n.refillXray(_),$.playUpgrade(),u?.(`+${_} ${a("xrayScan")}!`,"xray"),r()))})}p.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{$.playClick(),t.close()})})})}function _e(t){$.playRarityFanfare("mythic"),d.haptic("success"),d.trackEvent("milestone_reached",{milestone_id:"tokyo_city_unlocked",target_id:"akihabara",location_id:"akihabara"}),t.open(`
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
  `,e=>{e.querySelectorAll('[data-act="close"]').forEach(s=>{s.addEventListener("click",()=>{$.playClick(),t.close()})})})}export{pe as isDevToolsEnabled,ne as showDailyModal,me as showDailyParcelResultModal,he as showDuelInviteModal,fe as showDuelResultModal,ge as showLeaderboardModal,Se as showMuseumExhibitModal,$e as showOfflineModal,ke as showShopModal,we as showStarterOfferModal,_e as showTokyoWelcomeModal,xe as showTycoonOfferModal};
