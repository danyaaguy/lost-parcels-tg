const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./devShopPanel-BfaCOaCH.js","./bootstrapGame-DppqKqLF.js","./index-BtiIaqmK.js","./telegramShare-BRporEqz.js","./bootstrapGame-KvN6dJIH.css"])))=>i.map(i=>d[i]);
import{a as ma,p as u,l as ha,_ as fa}from"./index-BtiIaqmK.js";import{s as b,D as ea,g as ga,a as ka,b as wa,c as xa,p as la,d as da,t as a,f as x,u as g,e as Sa,h as _a,M as Ta,i as h,j as m,k as na,l as Z,m as Ca,R as K,n as Ea,o as D,r as Ba,q as F,v as ra,w as Q,x as La,T as Y,y as Da,z as Ra}from"./bootstrapGame-DppqKqLF.js";import{a as z,b as S,d as U,e as ca,o as J,f as M,g as O,h as Aa,i as ua,j as ta,k as Fa,l as Ma,m as Pa,n as j,p as Ha,q as qa,s as sa}from"./telegramShare-BRporEqz.js";function T(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function I(t,e=!1){return t.map(i=>{const o=K[i];return`<span class="rar-tag ${e?"is-compact":""} ${o.darkText?"rar-dark":""}" style="background:${o.color}">${D(o.name)}</span>`}).join("")}function pa(t){const e=K[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${e.color}" aria-hidden="true"></i><b>${D(e.name)}</b></span>`}function V(t){const e=u.getProductPriceInfo(t);return e?.currencyCode==="XTR"&&e.value?`<span>${T(e.value)}</span>${h("tgStar",19,"iap-star-ico")}`:T(e?.label||u.getProductPrice(t))}function ya(t,e,i,o){const c=t.querySelector('[data-act="tg-remind"]');c?.addEventListener("click",async()=>{if(o?.())return;c.disabled=!0,m.playClick();const y=await u.requestBotReminders();t.isConnected&&(y?(b.refillXray(1),m.playUpgrade(),u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:e,location_id:b.data.currentLocation}),i(a("tgRemindEnabledToast")),c.remove()):c.disabled=!1)})}function Xa(t,e,i,o){const c=u.isRewardedAvailable();t.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${h("ruble","hero")}</div>
      <div class="modal-head-group">
        <div class="modal-title">${a("offlineTitle")}</div>
        <div class="modal-desc">${a("offlineDesc")}</div>
      </div>
      <div class="modal-big-amount">+${x(e)}</div>
      <div class="modal-actions">
        ${c?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${g("video","sm")} ${a("collectDoubleAd")} (+${x(e*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${a("collectNormal")}
        </button>
      </div>
    </div>
  `,y=>{let s=!1;const p=Array.from(y.querySelectorAll("button")),l=$=>{p.forEach(d=>{d.disabled=$})};y.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{s||b.pendingOfflineCoins<=0||(s=!0,l(!0),b.claimOfflineCoins(1),m.playCoins(),t.close(),i())}),y.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(s||b.pendingOfflineCoins<=0)return;s=!0,l(!0);const $=await u.showRewardedVideo("offline_double");if(y.isConnected){if(b.pendingOfflineCoins<=0){t.close();return}$?(b.claimOfflineCoins(2),m.playRarityFanfare("epic"),t.close(),i()):(s=!1,l(!1),o?.(a("adUnavailable")))}})},{dismissible:!1})}function oa(t){const e="#2B1B12",i="#FFF394",o="#FFE44D",c="#FFAD14",y="#DF8708",s="#FFFDF6",p=(d,n,v,r,f=!1)=>{const w=v*.72,L=r?Math.max(2,v*.14):Math.max(1.8,v*.12),P=f?c:o,R=f?"#EA930C":c,_=v/16,H=r?`<path d="M${(d+3.4*_).toFixed(1)} ${(n-3*_).toFixed(1)} A${(4.4*_).toFixed(1)} ${(4.4*_).toFixed(1)} 0 1 0 ${(d+3.4*_).toFixed(1)} ${(n+3*_).toFixed(1)} M${d.toFixed(1)} ${(n-5.8*_).toFixed(1)} V${(n+5.8*_).toFixed(1)}" fill="none" stroke="${e}" stroke-width="${(2.3*_).toFixed(1)}"/>`:"";return`
      <circle cx="${d}" cy="${(n+L).toFixed(1)}" r="${v}" fill="${y}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${d}" cy="${n}" r="${v}" fill="${P}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${d}" cy="${n}" r="${w.toFixed(1)}" fill="${R}"/>
      <path d="M${(d-v*.62).toFixed(1)} ${(n-v*.34).toFixed(1)} A${(v*.72).toFixed(1)} ${(v*.72).toFixed(1)} 0 0 1 ${(d+v*.25).toFixed(1)} ${(n-v*.68).toFixed(1)}" fill="none" stroke="${s}" stroke-width="2.2" opacity="0.88"/>
      ${H}
    `},l=(d,n,v,r,f,w=!1)=>{const L=(d-v).toFixed(1),P=(d+v).toFixed(1),R=(n+f).toFixed(1),_=n.toFixed(1),H=`M${L} ${_} V${R} A${v} ${r} 0 0 0 ${P} ${R} V${_} Z`,q=`M${(d+v*.25).toFixed(1)} ${_} V${(n+f+r*.968).toFixed(1)} A${v} ${r} 0 0 0 ${P} ${R} V${_} Z`,G=`M${(d-v*.68).toFixed(1)} ${(n+r*.62).toFixed(1)} V${(n+f+r*.62).toFixed(1)}`,k=w?`
        <ellipse cx="${d}" cy="${_}" rx="${(v*.64).toFixed(1)}" ry="${(r*.56).toFixed(1)}" fill="${c}"/>
        <path d="M${(d-v*.56).toFixed(1)} ${(n-r*.2).toFixed(1)} Q${d} ${(n-r*.78).toFixed(1)} ${(d+v*.44).toFixed(1)} ${(n-r*.26).toFixed(1)}" fill="none" stroke="${s}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${H}" fill="${c}"/>
      <path d="${q}" fill="${y}" opacity="0.72"/>
      <path d="${G}" stroke="${i}" stroke-width="3" opacity="0.7"/>
      <path d="${H}" fill="none" stroke="${e}" stroke-width="2.4"/>
      <ellipse cx="${d}" cy="${_}" rx="${v}" ry="${r}" fill="${o}" stroke="${e}" stroke-width="2.4"/>
      ${k}
    `};let $="";switch(t){case 1:$=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${p(32,27,17,!0,!1)}
      `;break;case 2:$=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${p(40.5,23,13.5,!1,!0)}
        ${p(23.5,30,15.2,!0,!1)}
      `;break;case 3:$=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${l(32,37.5,16,6.2,5.5,!1)}
        ${l(33.2,29.5,16,6.2,5.5,!1)}
        ${l(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:$=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${l(41,38.5,13,5.1,4.8,!1)}
        ${l(41.8,31.5,13,5.1,4.8,!1)}
        ${l(40.5,24.5,13,5.1,4.8,!1)}
        ${l(41.2,17.5,13,5.1,4.8,!0)}
        ${l(22.5,40,12.8,5,4.8,!1)}
        ${l(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:$=`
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
        <circle cx="32" cy="33.5" r="6" fill="${c}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${e}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${l(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:$=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${c}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${c}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${e}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${e}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${c}" stroke="${e}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${c}" stroke="${e}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${o}" stroke="${e}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${s}" stroke-width="1.8" opacity="0.9"/>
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
      `;break;default:return $=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${i}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${o}"/>
        <polygon points="32,36 54,25 54,46 32,57" fill="${c}"/>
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
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${s}" stroke="${e}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${$}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${$}</g></svg>`}function ia(){const t=new Date,e=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()+1,0,0,0),i=Math.max(0,Math.floor((e-t.getTime())/1e3)),o=String(Math.floor(i/3600)).padStart(2,"0"),c=String(Math.floor(i%3600/60)).padStart(2,"0"),y=String(i%60).padStart(2,"0");return`${o}:${c}:${y}`}function Ua(t,e,i,o,c){const y=b.canClaimDaily(),s=b.data.dailyStreak%ea.length,p=y?s:-1,l=ea.map((k,B)=>ga(B,b.data)),$=l[s],d=ka(),n=wa(),v=xa(),r=la(),f=!!c,w=f?da():0,L=k=>y?k<s:s===0?!0:k<s,P=(k,B)=>{const N=L(B),A=B===p;return`
      <div
        class="daily-cell ${N?"claimed":""} ${A?"today":""}"
        ${A?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          <span>${A?a("dailyTodayTag"):`${a("dayLabel")} ${k.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${oa(k.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${x(k.coins)}</div>
          <div class="daily-xray-chip">${g("xray","xs")} <span>+${k.xrayCharges}</span></div>
        </div>
      </div>
    `},R=l.slice(0,6).map(P).join(""),_=l[6],H=L(6),q=p===6,G=`
    <div
      class="daily-cell day7 ${H?"claimed":""} ${q?"today":""}"
      ${q?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${oa(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${a("dayLabel")} 7</span>
          ${q?`<span class="daily-grand-pill">${a("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${x(_.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item">${g("xray","xs")} +${_.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${g("parcel","xs")} ${a("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${h("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${h("gift","lg")} ${a("dailyTitle")}</div>
        <div class="daily-subtitle">${a("dailySubtitle")}</div>
      </div>
      <div class="modal-scroll-body">
      <div class="daily-grid">
        ${R}
        ${G}
      </div>
      ${o||n?n?`
            <div class="daily-challenge-card is-done">
              <div class="daily-challenge-main">
                <div class="shop-icon">${h("parcel","lg")}</div>
                <div class="daily-challenge-info">
                  <div class="daily-challenge-title">
                    <span>${a("dailyBoxTitle")} #${n.num}</span>
                  </div>
                  <div class="daily-challenge-rarities" aria-label="${T(n.rarities.join(", "))}">
                    ${I(n.rarities,!0)}
                  </div>
                  <div class="daily-challenge-meta">
                    <span>${a("dailyBoxTomorrowHint")} #${r.num}:</span> ${pa(r.topRarity)}
                  </div>
                </div>
              </div>
              <button class="btn btn-tg-share btn-wide daily-challenge-cta" type="button" data-act="daily-box-share">
                ${g("share","sm")} ${a("duelShareBtn")}
              </button>
            </div>
          `:`
            <div class="daily-challenge-card">
              <div class="shop-icon">${h("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("dailyBoxTitle")} #${d}</span>
                  ${v.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${a("dailyBoxStreakBadge")} ${v.current}${a("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">${a("dailyBoxDesc")}</div>
                <div class="daily-challenge-meta">
                  ${a("dailyBoxStreakReward")}: <span style="white-space:nowrap">${Sa}${a("dayShortSuffix")} = +${_a} ${g("xray","xs")}</span>
                </div>
              </div>
              <button class="btn btn-tg-home" type="button" data-act="daily-box-open">${a("dailyBoxOpenBtn")}</button>
            </div>
          `:""}
      ${f?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${h("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${w}/${Ta}</span>
                </div>
                <div class="daily-challenge-desc">
                  ${w>0?a("duelCardDesc"):a("duelCardEmpty")}
                </div>
              </div>
              <button class="btn btn-tg-share" type="button" data-act="friend-duel-open" ${w<=0?"disabled":""}>
                ${a("duelCardBtn")}
              </button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${y?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${g("check","md")} ${a("claimBtn")} ${x($.coins)}
              </button>
              ${u.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${g("video","sm")} ${a("collectDoubleAd")} (${x($.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${a("claimedToday")}</div>
                <div class="daily-countdown-row">
                  <span>${a("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${ia()}</b>
                </div>
              </div>
            `}
        ${u.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${g("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
    </div>
  `,k=>{let B=!1;const N=Array.from(k.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),A=C=>{t.setDismissible(!C),N.forEach(E=>{E instanceof HTMLButtonElement?E.disabled=C:E.setAttribute("aria-disabled",C?"true":"false")})},aa=C=>{const E=b.claimDaily(C);E&&(i(`+${x(E.coins)} • +${E.xrayCharges} ${a("xrayScan")}`),t.close(),E.freeGolden&&e())};k.querySelectorAll('[data-act="claim"]').forEach(C=>{const E=()=>{B||(B=!0,A(!0),aa(1))};C.addEventListener("click",E),C.tagName!=="BUTTON"&&C.addEventListener("keydown",W=>{(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),E())})}),k.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(B)return;B=!0,A(!0);const C=await u.showRewardedVideo("daily_double");if(!k.isConnected){if(C){const E=b.claimDaily(2);E&&(i(`+${x(E.coins)} • +${E.xrayCharges} ${a("xrayScan")}`),E.freeGolden&&e())}return}C?aa(2):(B=!1,A(!1),i(a("adUnavailable")))}),k.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{B||(m.playClick(),t.close(),o?.())}),k.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{n&&(m.playClick(),$a(n,i))}),k.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{B||w<=0||(m.playClick(),t.close(),c?.())}),ya(k,"daily_modal",i,()=>B),k.querySelectorAll('[data-act="close"]').forEach(C=>{C.addEventListener("click",()=>{B||(m.playClick(),t.close())})});const X=k.querySelector('[data-role="daily-timer"]');if(X){const C=window.setInterval(()=>{if(!X.isConnected){window.clearInterval(C);return}if(b.canClaimDaily()){window.clearInterval(C),Ua(t,e,i,o,c);return}X.textContent=ia()},1e3)}})}function $a(t,e){const i=x(t.totalValue),o=na(F(),t,i),c=t.totalValue>0?Z(`d${t.num}`,t.totalValue):ca;return O(o,c)?(u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:b.data.currentLocation}),M()?(b.refillXray(S),m.playUpgrade(),e(`+${S} ${a("xrayScan")}!`),!0):!1):!1}function Ia(t,e){const i=x(t.totalValue),o=La(F(),t,i),c=Z(t.seed,Math.max(1,t.totalValue));return O(o,c)?(u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:b.data.currentLocation}),M()?(b.refillXray(S),m.playUpgrade(),e(`+${S} ${a("xrayScan")}!`),!0):!1):!1}function Wa(t,e,i){const o=x(e.totalValue),c=z(),y=la(e.date);t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${h("close","sm")}</button>
      <div class="modal-title">${h("trophy","lg")} ${a("dailyBoxDoneTitle")} #${e.num}</div>
      <div class="daily-streak-row">
        <div class="daily-streak-pill">
          ${a("dailyBoxStreakBadge")}: <b>${e.streak}${a("dayShortSuffix")}</b>
        </div>
        ${e.streakRewardXray>0?`<div class="daily-streak-pill is-bonus">+${e.streakRewardXray} ${a("xrayScan")}</div>`:""}
      </div>
      <div class="daily-result-card">
        <div class="daily-result-total">${o}</div>
        <div class="daily-result-rarities" aria-label="${T(e.rarities.join(", "))}">
          ${I(e.rarities)}
        </div>
        <div class="daily-result-tomorrow">
          <span>${a("dailyBoxTomorrowHint")} #${y.num}:</span> ${pa(y.topRarity)}
        </div>
      </div>
      <div class="modal-desc daily-result-sub">${a("dailyBoxResultSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${g("share","sm")} ${a("duelShareBtn")}${U()?` (+${S} ${a("xrayScan")})`:""}
        </button>
        ${c?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${g("sparkle","sm")} ${a("tgStoryTitle")}
              </button>`:""}
        ${u.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${g("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,s=>{const p=s.querySelector('[data-act="share-daily"]'),l=()=>{p&&(p.innerHTML=`${g("share","sm")} ${a("duelShareBtn")}`)};p?.addEventListener("click",()=>{m.playClick(),$a(e,i)&&l()}),s.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{m.playClick();const $=na(F(),e,o).replace(/\n/g," | "),d=e.totalValue>0?Z(`d${e.num}`,e.totalValue):ca;J($,a("tgStoryWidgetName"),d)&&(u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${e.num}`,location_id:b.data.currentLocation}),M()&&(b.refillXray(S),m.playUpgrade(),i(`+${S} ${a("xrayScan")}!`),l()))}),ya(s,"daily_result",i),s.querySelectorAll('[data-act="close"]').forEach($=>{$.addEventListener("click",()=>{m.playClick(),t.close()})})})}function ja(t,e,i){const o=e.dailyNum?`${a("dailyBoxTitle")} #${e.dailyNum}`:"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${h("close","sm")}</button>
      <div class="modal-title">${h("trophy","lg")} ${a("duelInviteTitle")}</div>
      ${o?`<div class="daily-streak-pill">${T(o)}</div>`:""}
      <div class="daily-result-card">
        <div class="duel-score-label">${a("duelInviteTarget")}</div>
        <div class="daily-result-total">${x(e.targetScore)}</div>
      </div>
      <div class="modal-desc daily-result-sub">${a("duelInviteSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${g("parcel","md")} ${a("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,c=>{c.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{m.playClick(),t.close(),i()}),c.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{m.playClick(),t.close()})})})}function Ya(t,e,i,o){const c=e.outcome==="win"?a("duelResultWinTitle"):e.outcome==="tie"?a("duelResultTieTitle"):e.outcome==="loss"?a("duelResultLossTitle"):a("duelResultNewTitle"),y=da()>0,s=e.diff>0?"+":e.diff<0?"-":"",p=e.outcome==="win"?"is-win":e.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${h("close","sm")}</button>
      <div class="modal-title">${h("trophy","lg")} ${c}</div>
      ${e.outcome==="win"?`<div class="daily-streak-pill">${a("duelResultWinBonus")} +${Ca} ${a("xrayScan")}</div>`:""}
      ${e.targetScore>0?`
            <div class="daily-result-card">
              <div class="daily-result-rarities" aria-label="${T(e.rarities.join(", "))}">
                ${I(e.rarities)}
              </div>
              <div class="duel-score-grid">
                <div class="duel-score-box ${e.outcome==="win"?"is-win":""}">
                  <div class="duel-score-label">${a("duelResultYou")}</div>
                  <div class="duel-score-val">${x(e.totalValue)}</div>
                </div>
                <div class="duel-score-box ${e.outcome==="loss"?"is-win":""}">
                  <div class="duel-score-label">${a("duelResultFriend")}</div>
                  <div class="duel-score-val">${x(e.targetScore)}</div>
                </div>
              </div>
              <div class="duel-diff-pill ${p}">${s}${x(Math.abs(e.diff))}</div>
            </div>
          `:`
            <div class="daily-result-card">
              <div class="daily-result-total">${x(e.totalValue)}</div>
              <div class="daily-result-rarities" aria-label="${T(e.rarities.join(", "))}">
                ${I(e.rarities)}
              </div>
            </div>
            <div class="modal-desc daily-result-sub">${a("duelResultNewSub")}</div>
          `}
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${g("share","sm")} ${a("duelShareBtn")}${U()?` (+${S} ${a("xrayScan")})`:""}
        </button>
        ${y?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${a("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,l=>{const $=l.querySelector('[data-act="share-duel"]');$?.addEventListener("click",()=>{m.playClick(),Ia(e,o)&&$&&($.innerHTML=`${g("share","sm")} ${a("duelShareBtn")}`)}),l.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{m.playClick(),t.close(),i()}),l.querySelectorAll('[data-act="close"]').forEach(d=>{d.addEventListener("click",()=>{m.playClick(),t.close()})})})}async function Za(t){let e=null;const i=async()=>{await u.submitWealthScore(b.data.totalEarned,!0);const o=await u.getWealthLeaderboard();if(!e||!e.isConnected)return;const c=u.isSessionExpired()?a("sessionExpiredToast"):a("leaderboardEmpty"),y=o.length===0?`<div class="modal-hint">${c}</div>`:o.map((s,p)=>{const l=s.isPlayer&&s.name==="YOU"?a("playerYou"):s.name||a("playerGuest"),$=T(l),d=p>0?o[p-1].rank:0,n=d>0&&s.rank>d+1?'<div class="lb-divider">• • •</div>':"",v=s.rank===1?" rank-1":s.rank===2?" rank-2":s.rank===3?" rank-3":"";return`${n}
            <div class="lb-row${v}${s.isPlayer?" me":""}">
              <span class="lb-rank">#${s.rank}</span>
              <span class="lb-name">${$}</span>
              <span class="lb-score">${x(s.score)}</span>
            </div>
          `}).join("");e.innerHTML=y};t.open(`
    <div class="modal-card modal-wide lb-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${h("close","sm")}</button>
      <div class="modal-title">${h("trophy","lg")} ${a("leaderboardTitle")}</div>
      <div class="modal-scroll-body">
        <div class="lb-list"><div class="modal-hint">…</div></div>
      </div>
    </div>
  `,o=>{e=o.querySelector(".lb-list"),o.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{m.playClick(),t.close()})})}),await i()}function Va(){return ma()}function va(){return`
    <div class="shop-task-wrap" data-role="adsgram-task-wrap">
      <adsgram-task
        data-block-id="${T(Y)}"
        
        class="adsgram-task-card"
      >
        <span slot="reward" class="adsgram-task-reward">${T(a("shopTaskRewardGolden"))}</span>
        <div slot="button" class="btn btn-ad adsgram-task-btn">${T(a("shopTaskGo"))}</div>
        <div slot="claim" class="btn btn-primary adsgram-task-btn">${T(a("shopTaskClaim"))}</div>
        <div slot="done" class="btn btn-secondary adsgram-task-btn">${T(a("shopTaskDone"))}</div>
      </adsgram-task>
    </div>
  `}function ba(t,e){const i=t.querySelector('[data-role="adsgram-task-wrap"]'),o=i?.querySelector("adsgram-task");if(!i||!o)return;let c=0;const y=()=>{Ra();const l=i.closest('[data-role="adsgram-task-section"]');l?l.remove():i.remove(),e.onUnavailable?.(),e.onUpdated()};o.addEventListener("reward",()=>{const l=Date.now();l-c<1500||(c=l,Da(),b.queueGoldenCrate(1),m.playRarityFanfare("legendary"),u.haptic("success"),u.trackEvent("ad_task_reward",{block_id:Y,source:e.source,reward:"golden_crate"}),e.onToast(`${a("shopTaskToast")}: ${a("goldenShort")}!`),e.onUpdated(),e.onRewarded?.(),e.onGoldenGranted?.())});let s=!1;const p=l=>{s||(s=!0,u.trackEvent("ad_task_error",{block_id:Y,source:e.source,reason:l.slice(0,32)})),y()};o.addEventListener("onBannerNotFound",()=>p("banner_not_found")),o.addEventListener("bannerNotFound",()=>p("banner_not_found")),o.addEventListener("onError",()=>p("sdk_error")),o.addEventListener("error",()=>p("sdk_error")),o.addEventListener("tooLongSession",()=>p("too_long_session"))}function Ka(t,e){const i=(s,p,l,$,d)=>{if(!u.isProductVisibleInShop(s))return"";const n=u.hasPurchase(s),v=V(s),r=!n&&d?.badge?`<span class="shop-bundle-pill">${T(d.badge)}</span>`:"";return`
      <div class="shop-row ${d?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${d?.featured?"is-bundle":""}">${h(p,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${l}</b>
            ${r}
          </div>
          <div class="shop-desc">${$}</div>
        </div>
        <button class="btn ${n?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${s}" ${n?"disabled":""}>
          ${n?`${g("check","sm")} ${a("purchased")}`:v}
        </button>
      </div>
    `};let o=!1,c=!1;const y=()=>{const s=[i("pack_boost","xray",a("iapPackBoostTitle"),a("iapPackBoostDesc"),{badge:a("iapPackBoostBadge")}),i("pack_golden","gift",a("iapPackGoldenTitle"),a("iapPackGoldenDesc"),{badge:a("iapPackGoldenBadge")}),i("pack_mega","crown",a("iapPackMegaTitle"),a("iapPackMegaDesc"),{featured:!0,badge:a("iapPackMegaBadge")})].filter(Boolean).join(""),p=[i("tycoon_bundle","crown",a("iapTycoonBundleTitle"),a("iapTycoonBundleDesc"),{featured:!0,badge:a("iapBundleBadge")}),i("no_ads","noAds",a("iapNoAdsTitle"),a("iapNoAdsDesc")),i("vip_pass","star",a("iapVipPassTitle"),a("iapVipPassDesc")),i("master_pass","polisher",a("iapMasterPassTitle"),a("iapMasterPassDesc")),i("unlimited_xray","xray",a("iapXrayTitle"),a("iapXrayDesc"))].filter(Boolean).join(""),l=U(),$=`
        <div class="shop-row">
          <div class="shop-icon">${h("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgShareInviteTitle")}</b>
              ${l?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#0A92E6">+${S} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc" data-role="tg-invite-desc">${l?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${g("share","sm")} ${a("tgShareBtn")}</button>
        </div>
        `,d=z()?`
        <div class="shop-row">
          <div class="shop-icon">${h("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgStoryTitle")}</b>
              ${l?`<span class="shop-active-pill" data-role="tg-share-pill" style="--pill-accent:#7C4DFF">+${S} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc" data-role="tg-story-desc">${l?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${g("sparkle","sm")} ${a("tgStoryBtn")}</button>
        </div>
        `:"",n=!Pa(),v=!o&&ta()?`
        <div class="shop-row" data-role="tg-home-row">
          <div class="shop-icon">${h("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${n?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${j} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${n?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${g("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",r=ra(c)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${a("shopSecFreeTask")}</div>
        <div class="shop-list">${va()}</div>
      </div>
      `:"",f=`
      <div class="shop-section-label">${a("shopSecBonuses")}</div>
      <div class="shop-list">
        ${v}
        ${$}
        ${d}
      </div>
      `;return`
      ${r}
      ${s?`
            <div class="shop-section-label">${a("shopSecQuickPacks")}</div>
            <div class="shop-list">${s}</div>
          `:""}
      ${p?`
            <div class="shop-section-label">${a("shopSecPremium")}</div>
            <div class="shop-list">${p}</div>
          `:""}
      ${f}
    `};t.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${h("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${h("shop","lg")} ${a("shopTitle")}</div>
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
  `,s=>{let p=!1;const l=s.querySelector('[data-role="shop-body"]'),$=()=>{l&&(l.innerHTML=y(),v())},d=()=>{l?.querySelectorAll('[data-role="tg-share-pill"]').forEach(w=>w.remove());const r=l?.querySelector('[data-role="tg-invite-desc"]');r&&(r.textContent=a("tgShareInviteDesc"));const f=l?.querySelector('[data-role="tg-story-desc"]');f&&(f.textContent=a("tgStoryDesc"))},n=r=>{p=r,t.setDismissible(!r),s.querySelectorAll(".shop-body button").forEach(f=>{f.dataset.buy?f.disabled=r||u.hasPurchase(f.dataset.buy):f.disabled=r})},v=()=>{l&&(l.querySelectorAll("[data-buy]").forEach(r=>{r.addEventListener("click",async()=>{if(p)return;const f=r.dataset.buy;n(!0);const w=await u.buyProduct(f);if(w.ok){const L=Q(f,w.orderId);L.granted?(e.onToast(L.toastText),e.onUpdated(),L.grantedGolden?(s.isConnected&&t.close(),e.onGoldenGranted?.()):s.isConnected&&n(!1)):(b.onIapPurchased(),m.playRarityFanfare("legendary"),e.onToast(`${a("purchased")}!`),e.onUpdated(),s.isConnected&&t.close())}else w.sessionExpired&&e.onToast(a("sessionExpiredToast")),s.isConnected&&n(!1)})}),ba(l,{source:"shop",onUnavailable:()=>{c=!0},onRewarded:()=>{s.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),l.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{p||(m.playClick(),O(qa(F()))&&(u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:b.data.currentLocation}),M()&&(b.refillXray(S),m.playUpgrade(),e.onToast(`+${S} ${a("xrayScan")}!`),e.onUpdated(),d())))}),l.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{p||(m.playClick(),J(ua(F()),a("tgStoryWidgetName"))&&(u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:b.data.currentLocation}),M()&&(b.refillXray(S),m.playUpgrade(),e.onToast(`+${S} ${a("xrayScan")}!`),e.onUpdated(),d())))}),l.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(p)return;m.playClick(),Ha(()=>{o=!0,u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:b.data.currentLocation}),sa()&&(b.refillXray(j),m.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),s.isConnected&&s.querySelector('[data-role="tg-home-row"]')?.remove()})&&u.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:b.data.currentLocation})}))};if(v(),s.querySelectorAll('[data-act="close"]').forEach(r=>{r.addEventListener("click",()=>{p||(m.playClick(),t.close())})}),ta()&&Fa(r=>{(r==="unsupported"||r==="added")&&(o=!0,r==="added"&&sa()&&(b.refillXray(j),m.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),s.isConnected&&s.querySelector('[data-role="tg-home-row"]')?.remove())}),s.querySelectorAll("[data-legal]").forEach(r=>{r.addEventListener("click",f=>{const w=window.Telegram?.WebApp;typeof w?.openLink=="function"&&(f.preventDefault(),w.openLink(r.href))})}),Va()&&e.devActions){const r=s.querySelector('[data-role="shop-dev-slot"]'),f=e.devActions;r&&ha(()=>fa(()=>import("./devShopPanel-BfaCOaCH.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url)).then(w=>{!w||!r.isConnected||w.mountShopDevPanel(r,t,f,{isBusy:()=>p,setBusy:n,rerenderBody:$})})}},{onClose:()=>Ma()})}function Qa(t,e){const i=u.isProductVisibleInShop("pack_boost"),o=ra(!1);if(!i&&!o)return!1;const c=V("pack_boost"),y=i?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${h("xray","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("iapPackBoostTitle")}</b>
            <span class="shop-bundle-pill">${T(a("starterOfferBadge"))}</span>
          </div>
          <div class="shop-desc">${a("iapPackBoostDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${c}
        </button>
      </div>
    `:"",s=o?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${i?`<div class="starter-offer-or">${T(a("starterOfferOrFree"))}</div>`:""}
        ${va()}
      </div>
    `:"";return u.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${i?"iap":"noiap"}_${o?"task":"notask"}`,location_id:b.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${h("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${h("sparkle","lg")} ${a("starterOfferTitle")}</div>
        <div class="starter-offer-sub">${a("starterOfferSub")}</div>
      </div>
      ${y}
      ${s}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${a("starterOfferLater")}</button>
    </div>
  `,p=>{let l=!1;const $=p.querySelector('[data-act="buy-starter"]');$?.addEventListener("click",async()=>{if(l)return;l=!0,t.setDismissible(!1),$.disabled=!0;const d=await u.buyProduct("pack_boost");if(d.ok){const n=Q("pack_boost",d.orderId);u.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:"pack_boost",location_id:b.data.currentLocation}),e.onToast(n.toastText),e.onUpdated(),p.isConnected&&t.close()}else d.sessionExpired&&e.onToast(a("sessionExpiredToast")),p.isConnected&&(l=!1,t.setDismissible(!0),$.disabled=!1)}),ba(p,{source:"starter_offer",onUnavailable:()=>{!i&&p.isConnected&&t.close()},onRewarded:()=>{p.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),p.querySelectorAll('[data-act="close"]').forEach(d=>{d.addEventListener("click",()=>{l||(m.playClick(),t.close())})})}),!0}function za(t,e){const i=u.isProductVisibleInShop("tycoon_bundle")&&!u.hasPurchase("tycoon_bundle"),o=u.isProductVisibleInShop("pack_mega");if(!i&&!o)return!1;const c=i?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${h("crown","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("iapTycoonBundleTitle")}</b>
            <span class="shop-bundle-pill">${T(a("iapBundleBadge"))}</span>
          </div>
          <div class="shop-desc">${a("iapTycoonBundleDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-buy-offer="tycoon_bundle">
          ${V("tycoon_bundle")}
        </button>
      </div>
    `:"",y=o?`
      <div class="shop-row">
        <div class="shop-icon">${h("gift","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("iapPackMegaTitle")}</b>
            <span class="shop-bundle-pill">${T(a("iapPackMegaBadge"))}</span>
          </div>
          <div class="shop-desc">${a("iapPackMegaDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-buy-offer="pack_mega">
          ${V("pack_mega")}
        </button>
      </div>
    `:"";return u.trackEvent("milestone_reached",{milestone_id:"tycoon_offer_shown",target_id:`${i?"tycoon":"notycoon"}_${o?"mega":"nomega"}`,location_id:b.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${h("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${h("crown","lg")} ${a("tycoonOfferTitle")}</div>
        <div class="starter-offer-sub">${a("tycoonOfferSub")}</div>
      </div>
      ${c}
      ${y}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${a("starterOfferLater")}</button>
    </div>
  `,s=>{let p=!1;const l=Array.from(s.querySelectorAll("[data-buy-offer]")),$=d=>{p=d,t.setDismissible(!d),l.forEach(n=>{n.disabled=d})};l.forEach(d=>{d.addEventListener("click",async()=>{if(p)return;const n=d.dataset.buyOffer;$(!0);const v=await u.buyProduct(n);if(v.ok){const r=Q(n,v.orderId);r.granted?(e.onToast(r.toastText),e.onUpdated(),s.isConnected&&t.close(),r.grantedGolden&&e.onGoldenGranted?.()):(b.onIapPurchased(),m.playRarityFanfare("mythic"),u.haptic("success"),e.onToast(`${a("purchased")}!`),e.onUpdated(),s.isConnected&&t.close()),u.trackEvent("milestone_reached",{milestone_id:"tycoon_offer_bought",target_id:n,location_id:b.data.currentLocation})}else v.sessionExpired&&e.onToast(a("sessionExpiredToast")),s.isConnected&&$(!1)})}),s.querySelectorAll('[data-act="close"]').forEach(d=>{d.addEventListener("click",()=>{p||(m.playClick(),t.close())})})}),!0}function Ja(t,e,i,o,c){const y=K[e.rarity],s=!o&&i.cityId==="tokyo"&&!b.data.unlockedLocations.includes("akihabara"),p=!o&&!i.cityId&&e.rarity==="common"&&Ea(b.data.currentLocation).order>=3,l=s?"museumHintTokyo":p?"museumHintCommonLondon":e.rarity==="common"?"museumHintCommon":e.rarity==="rare"||e.rarity==="epic"?"museumHintMid":"museumHintHigh",$=a("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${y.color}; --rar-glow:${y.glow}; --hall-color:${i.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${h("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${h(i.icon,"sm")}
        <span>${D(i.name)}</span>
      </div>

      <div class="exhibit-stage ${o?"is-owned":"is-locked"} ${e.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${Ba(e,{size:118})}</div>
      </div>

      <div class="exhibit-title">${o?D(e.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${y.darkText?"rar-dark":""}" style="background:${y.color}">${D(y.name)}</span>
      </div>

      ${o?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${a("estValue")}: <b>${x(e.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${$}</div>
            </div>
            ${z()?`<div class="exhibit-share-row">
                    <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                      ${g("share","sm")} ${a("tgShareBtn")}${U()?` +${S}`:""}
                    </button>
                    <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                      ${g("sparkle","sm")} ${a("tgStoryBtn")}
                    </button>
                  </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                    ${g("share","sm")} ${a("tgShareBtn")}${U()?` (+${S} ${a("xrayScan")})`:""}
                  </button>`}
          `:`<div class="exhibit-hint-box">${a(l)}</div>`}
    </div>
  `,d=>{if(o){const n=d.querySelector('[data-act="tg-share-exhibit"]'),v=d.querySelector('[data-act="tg-story-exhibit"]'),r=()=>{n&&(n.innerHTML=`${g("share","sm")} ${a("tgShareBtn")}`)};n?.addEventListener("click",()=>{m.playClick(),O(Aa(F(),D(e.name),D(y.name),x(e.baseValue)))&&(u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${e.rarity}`,location_id:b.data.currentLocation}),M()&&(b.refillXray(S),m.playUpgrade(),c?.(`+${S} ${a("xrayScan")}!`,"xray"),r()))}),v?.addEventListener("click",()=>{m.playClick(),J(ua(F(),D(e.name),D(y.name),x(e.baseValue)),a("tgStoryWidgetName"))&&(u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${e.rarity}`,location_id:b.data.currentLocation}),M()&&(b.refillXray(S),m.playUpgrade(),c?.(`+${S} ${a("xrayScan")}!`,"xray"),r()))})}d.querySelectorAll('[data-act="close"]').forEach(n=>{n.addEventListener("click",()=>{m.playClick(),t.close()})})})}function ae(t){m.playRarityFanfare("mythic"),u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tokyo_city_unlocked",target_id:"akihabara",location_id:"akihabara"}),t.open(`
    <div class="modal-card modal-wide tokyo-welcome-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${h("close","sm")}</button>
      <div class="tokyo-welcome-hero">
        <div class="tokyo-welcome-crest">${h("torii",38)}</div>
        <div class="modal-title">${a("tokyoWelcomeTitle")}</div>
        <div class="tokyo-welcome-sub">${a("tokyoWelcomeSub")}</div>
      </div>
      <div class="tokyo-welcome-list">
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${h("map","md")}</span>
          <span>${a("tokyoWelcomeRow1")}</span>
        </div>
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${h("museum","md")}</span>
          <span>${a("tokyoWelcomeRow2")}</span>
        </div>
        <div class="tokyo-welcome-row">
          <span class="tokyo-welcome-ico">${h("sparkle","md")}</span>
          <span>${a("tokyoWelcomeRow3")}</span>
        </div>
      </div>
      <button class="btn btn-primary btn-wide tokyo-welcome-cta" type="button" data-act="close">
        ${g("parcel","sm")} ${a("tokyoWelcomeBtn")}
      </button>
    </div>
  `,e=>{e.querySelectorAll('[data-act="close"]').forEach(i=>{i.addEventListener("click",()=>{m.playClick(),t.close()})})})}export{Va as isDevToolsEnabled,Ua as showDailyModal,Wa as showDailyParcelResultModal,ja as showDuelInviteModal,Ya as showDuelResultModal,Za as showLeaderboardModal,Ja as showMuseumExhibitModal,Xa as showOfflineModal,Ka as showShopModal,Qa as showStarterOfferModal,ae as showTokyoWelcomeModal,za as showTycoonOfferModal};
