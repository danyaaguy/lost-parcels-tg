import{u as k,t,n as x,b as g,f as u,s as v,D as Z,C as J,E as tt,F as at,G,H as K,g as et,l as D,r as it,J as A,K as st}from"./bootstrapGame-LTkoPupa.js";import{p as $}from"./index-12C7gBD7.js";import{a as O,b as lt,d as P,e as S,f as U,o as N,g as H,h as X,i as ot,j as Q,k as nt,l as I,m as dt,n as W,p as rt,q as ct}from"./telegramShare-CmYquGc8.js";function M(d){return d.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ht(d,a,n,y){const r=$.isRewardedAvailable();d.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${k("manager","hero")} ${k("ruble","hero")}</div>
      <div class="modal-title">${t("offlineTitle")}</div>
      <div class="modal-desc">${t("offlineDesc")}</div>
      <div class="modal-big-amount">+${x(a)}</div>
      <div class="modal-actions">
        ${r?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${t("collectDoubleAd")} • +${x(a*2)}
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${g("ruble","md")} ${t("collectNormal")} (+${x(a)})
        </button>
      </div>
    </div>
  `,i=>{let s=!1;const p=Array.from(i.querySelectorAll("button")),c=h=>{p.forEach(l=>{l.disabled=h})};i.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{s||u.pendingOfflineCoins<=0||(s=!0,c(!0),u.claimOfflineCoins(1),v.playCoins(),d.close(),n())}),i.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(s||u.pendingOfflineCoins<=0)return;s=!0,c(!0);const h=await $.showRewardedVideo();if(i.isConnected){if(u.pendingOfflineCoins<=0){d.close();return}h?(u.claimOfflineCoins(2),v.playRarityFanfare("epic"),d.close(),n()):(s=!1,c(!1),y?.(t("adUnavailable")))}})},{dismissible:!1})}function j(d){const a="#2B1B12",n="#FFF394",y="#FFE44D",r="#FFAD14",i="#DF8708",s="#FFFDF6",p=(l,e,o,m,E=!1)=>{const F=o*.72,T=m?Math.max(2,o*.14):Math.max(1.8,o*.12),B=E?r:y,f=E?"#EA930C":r,b=o/16,L=m?`<path d="M${(l+3.4*b).toFixed(1)} ${(e-3*b).toFixed(1)} A${(4.4*b).toFixed(1)} ${(4.4*b).toFixed(1)} 0 1 0 ${(l+3.4*b).toFixed(1)} ${(e+3*b).toFixed(1)} M${l.toFixed(1)} ${(e-5.8*b).toFixed(1)} V${(e+5.8*b).toFixed(1)}" fill="none" stroke="${a}" stroke-width="${(2.3*b).toFixed(1)}"/>`:"";return`
      <circle cx="${l}" cy="${(e+T).toFixed(1)}" r="${o}" fill="${i}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${l}" cy="${e}" r="${o}" fill="${B}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${l}" cy="${e}" r="${F.toFixed(1)}" fill="${f}"/>
      <path d="M${(l-o*.62).toFixed(1)} ${(e-o*.34).toFixed(1)} A${(o*.72).toFixed(1)} ${(o*.72).toFixed(1)} 0 0 1 ${(l+o*.25).toFixed(1)} ${(e-o*.68).toFixed(1)}" fill="none" stroke="${s}" stroke-width="2.2" opacity="0.88"/>
      ${L}
    `},c=(l,e,o,m,E,F=!1)=>{const T=(l-o).toFixed(1),B=(l+o).toFixed(1),f=(e+E).toFixed(1),b=e.toFixed(1),L=`M${T} ${b} V${f} A${o} ${m} 0 0 0 ${B} ${f} V${b} Z`,_=`M${(l+o*.25).toFixed(1)} ${b} V${(e+E+m*.968).toFixed(1)} A${o} ${m} 0 0 0 ${B} ${f} V${b} Z`,q=`M${(l-o*.68).toFixed(1)} ${(e+m*.62).toFixed(1)} V${(e+E+m*.62).toFixed(1)}`,R=F?`
        <ellipse cx="${l}" cy="${b}" rx="${(o*.64).toFixed(1)}" ry="${(m*.56).toFixed(1)}" fill="${r}"/>
        <path d="M${(l-o*.56).toFixed(1)} ${(e-m*.2).toFixed(1)} Q${l} ${(e-m*.78).toFixed(1)} ${(l+o*.44).toFixed(1)} ${(e-m*.26).toFixed(1)}" fill="none" stroke="${s}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${L}" fill="${r}"/>
      <path d="${_}" fill="${i}" opacity="0.72"/>
      <path d="${q}" stroke="${n}" stroke-width="3" opacity="0.7"/>
      <path d="${L}" fill="none" stroke="${a}" stroke-width="2.4"/>
      <ellipse cx="${l}" cy="${b}" rx="${o}" ry="${m}" fill="${y}" stroke="${a}" stroke-width="2.4"/>
      ${R}
    `};let h="";switch(d){case 1:h=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${p(32,27,17,!0,!1)}
      `;break;case 2:h=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${p(40.5,23,13.5,!1,!0)}
        ${p(23.5,30,15.2,!0,!1)}
      `;break;case 3:h=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${c(32,37.5,16,6.2,5.5,!1)}
        ${c(33.2,29.5,16,6.2,5.5,!1)}
        ${c(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:h=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${c(41,38.5,13,5.1,4.8,!1)}
        ${c(41.8,31.5,13,5.1,4.8,!1)}
        ${c(40.5,24.5,13,5.1,4.8,!1)}
        ${c(41.2,17.5,13,5.1,4.8,!0)}
        ${c(22.5,40,12.8,5,4.8,!1)}
        ${c(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:h=`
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
        <circle cx="32" cy="33.5" r="8.5" fill="${y}" stroke="${a}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${r}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${a}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${c(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:h=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${r}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${r}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${a}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${a}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${r}" stroke="${a}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${r}" stroke="${a}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${y}" stroke="${a}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${s}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${y}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${y}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${a}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${a}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${y}" stroke="${a}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${a}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${a}" stroke-width="1.7"/>
      `;break;default:return h=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${n}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${y}"/>
        <polygon points="32,36 54,25 54,46 32,57" fill="${r}"/>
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
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${s}" stroke="${a}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${h}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${h}</g></svg>`}function Y(){const d=new Date,a=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,0,0,0),n=Math.max(0,Math.floor((a.getTime()-d.getTime())/1e3)),y=String(Math.floor(n/3600)).padStart(2,"0"),r=String(Math.floor(n%3600/60)).padStart(2,"0"),i=String(n%60).padStart(2,"0");return`${y}:${r}:${i}`}function pt(d,a,n,y){const r=u.canClaimDaily(),i=u.data.dailyStreak%Z.length,s=r?i:-1,p=Z.map((f,b)=>J(b,u.data)),c=p[i],h=tt(),l=at(),e=f=>r?f<i:i===0?!0:f<i,o=(f,b)=>{const L=e(b),_=b===s;return`
      <div
        class="daily-cell ${L?"claimed":""} ${_?"today":""}"
        ${_?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          ${L?g("check","xs"):""}
          <span>${_?t("dailyTodayTag"):`${t("dayLabel")} ${f.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${j(f.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${x(f.coins)}</div>
          <div class="daily-xray-chip">${g("xray","xs")} <span>+${f.xrayCharges}</span></div>
        </div>
      </div>
    `},m=p.slice(0,6).map(o).join(""),E=p[6],F=e(6),T=s===6,B=`
    <div
      class="daily-cell day7 ${F?"claimed":""} ${T?"today":""}"
      ${T?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${j(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${F?`${g("check","xs")} `:""}${t("dayLabel")} 7</span>
          ${T?`<span class="daily-grand-pill">${t("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${x(E.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${g("xray","xs")} +${E.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${g("parcel","xs")} ${t("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;d.open(`
    <div class="modal-card modal-wide daily-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${t("closeBtn")}">${k("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${k("gift","lg")} ${t("dailyTitle")}</div>
        <div class="daily-subtitle">${t("dailySubtitle")}</div>
      </div>
      <div class="daily-grid">
        ${m}
        ${B}
      </div>
      ${y||l?`
            <div class="daily-challenge-card">
              <div class="shop-icon">${k("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${t("dailyBoxTitle")} #${l?l.num:h}</span>
                  ${l?`<span class="shop-active-pill" style="--pill-accent:#23A858">${x(l.totalValue)}</span>`:""}
                </div>
                <div class="daily-challenge-desc">
                  ${l?G(l.rarities):t("dailyBoxDesc")}
                </div>
              </div>
              ${l?`<button class="btn btn-tg-share" type="button" data-act="daily-box-share">${g("share","sm")} ${t("tgShareBtn")}</button>`:`<button class="btn btn-tg-home" type="button" data-act="daily-box-open">${t("dailyBoxOpenBtn")}</button>`}
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${r?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${g("check","md")} ${t("claimBtn")} ${x(c.coins)}
              </button>
              ${$.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${t("collectDoubleAd")} • ${x(c.coins*2)}
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${g("check","xs")} <span>${t("claimedToday")}</span></div>
                <div class="daily-countdown-row">
                  <span>${t("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${Y()}</b>
                </div>
              </div>
            `}
      </div>
    </div>
  `,f=>{let b=!1;const L=Array.from(f.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),_=w=>{L.forEach(C=>{C.disabled=w})},q=w=>{const C=u.claimDaily(w);C&&(n(`+${x(C.coins)} • +${C.xrayCharges} ${t("xrayScan")}`),d.close(),C.freeGolden&&a())};f.querySelectorAll('[data-act="claim"]').forEach(w=>{const C=()=>{b||(b=!0,_(!0),q(1))};w.addEventListener("click",C),w.tagName!=="BUTTON"&&w.addEventListener("keydown",V=>{(V.key==="Enter"||V.key===" ")&&(V.preventDefault(),C())})}),f.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(b)return;b=!0,_(!0);const w=await $.showRewardedVideo();if(!f.isConnected){if(w){const C=u.claimDaily(2);C&&(n(`+${x(C.coins)} • +${C.xrayCharges} ${t("xrayScan")}`),C.freeGolden&&a())}return}w?q(2):(b=!1,_(!1),n(t("adUnavailable")))}),f.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{b||(v.playClick(),d.close(),y?.())}),f.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{l&&(v.playClick(),z(l,n))}),f.querySelectorAll('[data-act="close"]').forEach(w=>{w.addEventListener("click",()=>{v.playClick(),d.close()})});const R=f.querySelector('[data-role="daily-timer"]');if(R){const w=window.setInterval(()=>{if(!R.isConnected){window.clearInterval(w);return}if(u.canClaimDaily()){window.clearInterval(w),pt(d,a,n,y);return}R.textContent=Y()},1e3)}})}function z(d,a){const n=x(d.totalValue),y=K(A(),d,n);{X(y,rt),$.haptic("success"),$.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_box_${d.num}`,location_id:u.data.currentLocation}),H()&&(u.refillXray(S),v.playUpgrade(),a(`+${S} ${t("xrayScan")}!`));return}}function bt(d,a,n){const y=x(a.totalValue),r=G(a.rarities),i=P();d.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${t("closeBtn")}">${k("close","sm")}</button>
      <div class="web-demo-icon">${k("trophy","xl")}</div>
      <div class="modal-title">${t("dailyBoxDoneTitle")} #${a.num}</div>
      <div class="daily-result-squares" aria-label="${M(a.rarities.join(", "))}">${r}</div>
      <div class="daily-result-total">${y}</div>
      <div class="daily-result-sub">${t("dailyBoxResultSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${g("share","sm")} ${`${t("tgShareBtn")}${U()?` (+${S} ${t("xrayScan")})`:""}`}
        </button>
        ${i?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${g("sparkle","sm")} ${t("tgStoryTitle")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${t("closeBtn")}</button>
      </div>
    </div>
    `,s=>{s.querySelector('[data-act="share-daily"]')?.addEventListener("click",()=>{v.playClick(),z(a,n)}),s.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{v.playClick();const p=K(A(),a,y).replace(/\n/g," | ");N(p,t("tgStoryWidgetName"))&&($.haptic("success"),$.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${a.num}`,location_id:u.data.currentLocation}),H()&&(u.refillXray(S),v.playUpgrade(),n(`+${S} ${t("xrayScan")}!`)))}),s.querySelectorAll('[data-act="close"]').forEach(p=>{p.addEventListener("click",()=>{v.playClick(),d.close()})})})}async function vt(d){let a=null,n=null;const y=async()=>{await $.submitWealthScore(u.data.totalEarned);const r=await $.getWealthLeaderboard();if(!a||!a.isConnected)return;const i=r.length===0?`<div class="modal-hint">${t("leaderboardEmpty")}</div>`:r.map(s=>{const p=s.isPlayer&&s.name==="YOU"?t("playerYou"):s.name||t("playerGuest"),c=M(p);return`
            <div class="lb-row ${s.isPlayer?"me":""}">
              <span class="lb-rank">#${s.rank}</span>
              <span class="lb-name">${c}</span>
              <span class="lb-score">${x(s.score)}</span>
            </div>
          `}).join("");if(a.innerHTML=i,n&&n.isConnected)if($.canSignIn()){n.style.display="flex",n.innerHTML=`
          <div class="modal-hint">${t("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${t("signInBtn")}</button>
        `;const s=n.querySelector('[data-act="sign-in"]');s?.addEventListener("click",async()=>{s.disabled=!0,v.playClick();const p=await $.signIn();!a||!a.isConnected||(p?(a.innerHTML='<div class="modal-hint">…</div>',await y()):s.disabled=!1)})}else n.style.display="none",n.innerHTML=""};d.open(`
    <div class="modal-card modal-wide" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${t("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-title">${k("trophy","lg")} ${t("leaderboardTitle")}</div>
      <div class="lb-self-worth">${t("netWorth")}: <b>${x(u.data.totalEarned)}</b></div>
      <div class="lb-list"><div class="modal-hint">…</div></div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,r=>{a=r.querySelector(".lb-list"),n=r.querySelector(".lb-signin-box"),r.querySelectorAll('[data-act="close"]').forEach(i=>{i.addEventListener("click",()=>{v.playClick(),d.close()})})}),await y()}function ft(d,a){const n=(i,s,p,c,h)=>{if(!$.isProductVisibleInShop(i))return"";const l=$.hasPurchase(i),e=$.getProductPriceInfo(i),o=e?.currencyIconUrl&&e.value?`<span class="iap-price-val">${M(e.value)}</span><img class="iap-currency-ico" src="${M(e.currencyIconUrl)}" alt="${M(e.currencyCode||"")}" width="19" height="19" decoding="async" />`:M(e?.label||$.getProductPrice(i)),m=!l&&h?.badge?`<span class="shop-bundle-pill">${M(h.badge)}</span>`:"";return`
      <div class="shop-row ${h?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${h?.featured?"is-bundle":""}">${k(s,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${p}</b>
            ${m}
          </div>
          <div class="shop-desc">${c}</div>
        </div>
        <button class="btn ${l?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${i}" ${l?"disabled":""}>
          ${l?`${g("check","sm")} ${t("purchased")}`:o}
        </button>
      </div>
    `};let y=!1;const r=()=>{const s=$.hasPurchase("unlimited_xray")?"":`
        <div class="shop-row">
          <div class="shop-icon">${k("battery","xl")}</div>
          <div class="shop-info">
            <b>${t("xrayScan")} +3</b>
            <div class="shop-desc">${t("xrayRefillDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-xray">${t("xrayRefillAd")}</button>
        </div>
      `,p=u.data.boosters.auctionTickets,c=st(u.data),h=c>0?`<span class="shop-active-pill" style="--pill-accent:#F05E1A">${Math.floor(c/60)}:${String(c%60).padStart(2,"0")}</span>`:"",l=[n("tycoon_bundle","crown",t("iapTycoonBundleTitle"),t("iapTycoonBundleDesc"),{featured:!0,badge:t("iapBundleBadge")}),n("no_ads","noAds",t("iapNoAdsTitle"),t("iapNoAdsDesc")),n("vip_pass","star",t("iapVipPassTitle"),t("iapVipPassDesc")),n("master_pass","polisher",t("iapMasterPassTitle"),t("iapMasterPassDesc")),n("unlimited_xray","xray",t("iapXrayTitle"),t("iapXrayDesc"))].filter(Boolean).join(""),e=$.isRewardedAvailable(),o=U(),m=`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${k("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${t("tgShareInviteTitle")}</b>
              ${o?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${S} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${o?t("tgShareInviteDescBonus"):t("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${g("share","sm")} ${t("tgShareBtn")}</button>
        </div>
        `,E=P()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${k("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${t("tgStoryTitle")}</b>
              ${o?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${S} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${o?t("tgStoryDescBonus"):t("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${g("sparkle","sm")} ${t("tgStoryBtn")}</button>
        </div>
        `:"",F=!nt(),T=!y&&O()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${k("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${t("tgHomeTitle")}</b>
              ${F?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${I} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${F?t("tgHomeDescBonus"):t("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${g("star","sm")} ${t("tgHomeBtn")}</button>
        </div>
        `:"",B=e?`
        ${s}
        <div class="shop-row">
          <div class="shop-icon">${k("ticket","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${t("shopTicketTitle")}</b>
              ${p>0?`<span class="shop-active-pill" style="--pill-accent:#FFAD14">×${p}</span>`:""}
            </div>
            <div class="shop-desc">${t("shopTicketDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-ticket">${t("adBadge")} +1</button>
        </div>
        <div class="shop-row">
          <div class="shop-icon">${k("clock","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${t("shopHappyHourTitle")}</b>
              ${h}
            </div>
            <div class="shop-desc">${t("shopHappyHourDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-happy">${t("adBadge")} ${t("shopHappyHourDuration")}</button>
        </div>
      `:"",f="",b=e||m||E||T||f?`
      <div class="shop-section-label">${k("gift","sm")} ${t("shopSecBonuses")}</div>
      <div class="shop-list">
        ${f}
        ${T}
        ${m}
        ${E}
        ${B}
      </div>
      `:"";return`
      ${l?`
            <div class="shop-section-label">${k("crown","sm")} ${t("shopSecPremium")}</div>
            <div class="shop-list">${l}</div>
          `:""}
      ${b}
    `};d.open(`
    <div class="modal-card modal-wide shop-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${t("closeBtn")}">${k("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${k("shop","lg")} ${t("shopTitle")}</div>
      </div>
      <div class="shop-body" data-role="shop-body">${r()}</div>
      <div class="shop-legal-links">
              <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
              <span aria-hidden="true">&bull;</span>
              <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
            </div>
    </div>
  `,i=>{let s=!1;const p=i.querySelector('[data-role="shop-body"]'),c=()=>{p&&(p.innerHTML=r(),l())},h=e=>{s=e,i.querySelectorAll(".shop-body button").forEach(o=>{o.dataset.buy?o.disabled=e||$.hasPurchase(o.dataset.buy):o.disabled=e})},l=()=>{p&&(p.querySelectorAll("[data-buy]").forEach(e=>{e.addEventListener("click",async()=>{if(s)return;const o=e.dataset.buy;h(!0),await $.buyProduct(o)?(u.onIapPurchased(),v.playRarityFanfare("legendary"),a.onToast(`${t("purchased")}!`),a.onUpdated(),i.isConnected&&d.close()):i.isConnected&&h(!1)})}),p.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{s||(v.playClick(),X(ct(A())),$.haptic("success"),$.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:u.data.currentLocation}),H()&&(u.refillXray(S),v.playUpgrade(),a.onToast(`+${S} ${t("xrayScan")}!`),a.onUpdated(),c()))}),p.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{s||(v.playClick(),N(Q(A()),t("tgStoryWidgetName"))&&($.haptic("success"),$.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:u.data.currentLocation}),H()&&(u.refillXray(S),v.playUpgrade(),a.onToast(`+${S} ${t("xrayScan")}!`),a.onUpdated(),c())))}),p.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(s)return;v.playClick(),dt(()=>{y=!0,$.haptic("success"),$.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:u.data.currentLocation}),W()&&(u.refillXray(I),v.playUpgrade(),a.onToast(t("tgHomeAddedToast")),a.onUpdated()),i.isConnected&&c()})&&$.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:u.data.currentLocation})}),p.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(s)return;h(!0),await $.showRewardedVideo()?(u.refillXray(3),v.playUpgrade(),a.onToast(`+3 ${t("xrayScan")}`),a.onUpdated(),i.isConnected&&d.close()):i.isConnected&&(a.onToast(t("adUnavailable")),h(!1))}),p.querySelector('[data-act="rv-ticket"]')?.addEventListener("click",async()=>{if(s)return;h(!0),await $.showRewardedVideo()?(u.grantAuctionTicket(1),v.playRarityFanfare("rare"),a.onToast(`+1 ${t("shopTicketTitle")}!`),a.onUpdated(),i.isConnected&&(s=!1,c())):i.isConnected&&(a.onToast(t("adUnavailable")),h(!1))}),p.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(s)return;h(!0),await $.showRewardedVideo()?(u.activateHappyHour(),v.playRarityFanfare("epic"),a.onToast(`${t("shopHappyHourTitle")} +25%!`),a.onUpdated(),i.isConnected&&(s=!1,c())):i.isConnected&&(a.onToast(t("adUnavailable")),h(!1))}))};l(),i.querySelectorAll('[data-act="close"]').forEach(e=>{e.addEventListener("click",()=>{v.playClick(),d.close()})}),O()&&lt(e=>{(e==="unsupported"||e==="added")&&(y=!0,e==="added"&&W()&&(u.refillXray(I),v.playUpgrade(),a.onToast(t("tgHomeAddedToast")),a.onUpdated()),i.isConnected&&c())}),i.querySelectorAll("[data-legal]").forEach(e=>{e.addEventListener("click",o=>{const m=window.Telegram?.WebApp;typeof m?.openLink=="function"&&(o.preventDefault(),m.openLink(e.href))})})})}function mt(d,a,n,y){const r=et[a.rarity],i=a.rarity==="common"?"museumHintCommon":a.rarity==="rare"||a.rarity==="epic"?"museumHintMid":"museumHintHigh",s=t("museumItemBonus").replace(/\+?%?\d+[.,]\d+%?/,'<b class="exhibit-bonus-pct">$&</b>');d.open(`
    <div class="modal-card exhibit-modal" style="--rar:${r.color}; --rar-glow:${r.glow}; --hall-color:${n.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${t("closeBtn")}">${k("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${k(n.icon,"sm")}
        <span>${D(n.name)}</span>
      </div>

      <div class="exhibit-stage ${y?"is-owned":"is-locked"} ${a.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${it(a,{size:118})}</div>
      </div>

      <div class="exhibit-title">${y?D(a.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${r.darkText?"rar-dark":""}" style="background:${r.color}">${D(r.name)}</span>
        <span class="exhibit-status-pill ${y?"is-owned":"is-locked"}">
          ${y?`${g("check","xs")} ${t("museumCollectedTag")}`:`${g("lock","xs")} ${t("museumLockedTag")}`}
        </span>
      </div>

      ${y?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${t("estValue")}: <b>${x(a.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${s}</div>
            </div>
            ${P()?`<div class="exhibit-share-row">
                      <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                        ${g("share","sm")} ${t("tgShareBtn")}${U()?` +${S}`:""}
                      </button>
                      <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                        ${g("sparkle","sm")} ${t("tgStoryBtn")}
                      </button>
                    </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                      ${g("share","sm")} ${t("tgShareBtn")}${U()?` (+${S} ${t("xrayScan")})`:""}
                    </button>`}
          `:`<div class="exhibit-hint-box">${t(i)}</div>`}
    </div>
  `,p=>{if(y){const c=p.querySelector('[data-act="tg-share-exhibit"]'),h=p.querySelector('[data-act="tg-story-exhibit"]'),l=()=>{c&&(c.innerHTML=`${g("share","sm")} ${t("tgShareBtn")}`)};c?.addEventListener("click",()=>{v.playClick(),X(ot(A(),D(a.name),D(r.name),x(a.baseValue))),$.haptic("success"),$.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${a.rarity}`,location_id:u.data.currentLocation}),H()&&(u.refillXray(S),v.playUpgrade(),l())}),h?.addEventListener("click",()=>{v.playClick(),N(Q(A(),D(a.name),D(r.name),x(a.baseValue)),t("tgStoryWidgetName"))&&($.haptic("success"),$.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${a.rarity}`,location_id:u.data.currentLocation}),H()&&(u.refillXray(S),v.playUpgrade(),l()))})}p.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{v.playClick(),d.close()})})})}function gt(d){}export{pt as showDailyModal,bt as showDailyParcelResultModal,vt as showLeaderboardModal,mt as showMuseumExhibitModal,ht as showOfflineModal,ft as showShopModal,gt as showWebDemoLimitModal};
