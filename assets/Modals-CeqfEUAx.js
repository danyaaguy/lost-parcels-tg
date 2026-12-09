import{f as u,D as J,C as ba,E as ha,F as fa,G as ma,H as ia,J as la,t as a,n as x,b as m,K as ga,L as ka,M as wa,u as f,s as $,N as oa,O as xa,g as j,l as D,r as Sa,Q as H,S as da,T as _a,U as Ta}from"./bootstrapGame-D4gKDH52.js";import{p as r}from"./index-DNeA4X2v.js";import{a as Z,b as _,d as I,o as K,e as M,f as N,g as Ca,h as na,i as aa,j as Ea,k as Ba,l as La,m as W,n as Ra,p as ea,q as Da}from"./telegramShare-YH9fZykd.js";function g(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function V(t,e=!1){return t.map(i=>{const o=j[i];return`<span class="rar-tag ${e?"is-compact":""} ${o.darkText?"rar-dark":""}" style="background:${o.color}">${D(o.name)}</span>`}).join("")}function ra(t){const e=j[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${e.color}" aria-hidden="true"></i><b>${D(e.name)}</b></span>`}function Pa(t,e,i,o){const n=r.isRewardedAvailable();t.open(`
    <div class="modal-card offline-modal" role="dialog" aria-modal="true">
      <div class="modal-emoji">${f("ruble","hero")}</div>
      <div class="modal-head-group">
        <div class="modal-title">${a("offlineTitle")}</div>
        <div class="modal-desc">${a("offlineDesc")}</div>
      </div>
      <div class="modal-big-amount">+${x(e)}</div>
      <div class="modal-actions">
        ${n?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${m("video","sm")} ${a("collectDoubleAd")} (+${x(e*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${a("collectNormal")}
        </button>
      </div>
    </div>
  `,h=>{let s=!1;const p=Array.from(h.querySelectorAll("button")),l=y=>{p.forEach(c=>{c.disabled=y})};h.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{s||u.pendingOfflineCoins<=0||(s=!0,l(!0),u.claimOfflineCoins(1),$.playCoins(),t.close(),i())}),h.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(s||u.pendingOfflineCoins<=0)return;s=!0,l(!0);const y=await r.showRewardedVideo("offline_double");if(h.isConnected){if(u.pendingOfflineCoins<=0){t.close();return}y?(u.claimOfflineCoins(2),$.playRarityFanfare("epic"),t.close(),i()):(s=!1,l(!1),o?.(a("adUnavailable")))}})},{dismissible:!1})}function ta(t){const e="#2B1B12",i="#FFF394",o="#FFE44D",n="#FFAD14",h="#DF8708",s="#FFFDF6",p=(c,v,d,b,k=!1)=>{const E=d*.72,L=b?Math.max(2,d*.14):Math.max(1.8,d*.12),F=k?n:o,R=k?"#EA930C":n,S=d/16,U=b?`<path d="M${(c+3.4*S).toFixed(1)} ${(v-3*S).toFixed(1)} A${(4.4*S).toFixed(1)} ${(4.4*S).toFixed(1)} 0 1 0 ${(c+3.4*S).toFixed(1)} ${(v+3*S).toFixed(1)} M${c.toFixed(1)} ${(v-5.8*S).toFixed(1)} V${(v+5.8*S).toFixed(1)}" fill="none" stroke="${e}" stroke-width="${(2.3*S).toFixed(1)}"/>`:"";return`
      <circle cx="${c}" cy="${(v+L).toFixed(1)}" r="${d}" fill="${h}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${c}" cy="${v}" r="${d}" fill="${F}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${c}" cy="${v}" r="${E.toFixed(1)}" fill="${R}"/>
      <path d="M${(c-d*.62).toFixed(1)} ${(v-d*.34).toFixed(1)} A${(d*.72).toFixed(1)} ${(d*.72).toFixed(1)} 0 0 1 ${(c+d*.25).toFixed(1)} ${(v-d*.68).toFixed(1)}" fill="none" stroke="${s}" stroke-width="2.2" opacity="0.88"/>
      ${U}
    `},l=(c,v,d,b,k,E=!1)=>{const L=(c-d).toFixed(1),F=(c+d).toFixed(1),R=(v+k).toFixed(1),S=v.toFixed(1),U=`M${L} ${S} V${R} A${d} ${b} 0 0 0 ${F} ${R} V${S} Z`,q=`M${(c+d*.25).toFixed(1)} ${S} V${(v+k+b*.968).toFixed(1)} A${d} ${b} 0 0 0 ${F} ${R} V${S} Z`,X=`M${(c-d*.68).toFixed(1)} ${(v+b*.62).toFixed(1)} V${(v+k+b*.62).toFixed(1)}`,w=E?`
        <ellipse cx="${c}" cy="${S}" rx="${(d*.64).toFixed(1)}" ry="${(b*.56).toFixed(1)}" fill="${n}"/>
        <path d="M${(c-d*.56).toFixed(1)} ${(v-b*.2).toFixed(1)} Q${c} ${(v-b*.78).toFixed(1)} ${(c+d*.44).toFixed(1)} ${(v-b*.26).toFixed(1)}" fill="none" stroke="${s}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${U}" fill="${n}"/>
      <path d="${q}" fill="${h}" opacity="0.72"/>
      <path d="${X}" stroke="${i}" stroke-width="3" opacity="0.7"/>
      <path d="${U}" fill="none" stroke="${e}" stroke-width="2.4"/>
      <ellipse cx="${c}" cy="${S}" rx="${d}" ry="${b}" fill="${o}" stroke="${e}" stroke-width="2.4"/>
      ${w}
    `};let y="";switch(t){case 1:y=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${p(32,27,17,!0,!1)}
      `;break;case 2:y=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${p(40.5,23,13.5,!1,!0)}
        ${p(23.5,30,15.2,!0,!1)}
      `;break;case 3:y=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${l(32,37.5,16,6.2,5.5,!1)}
        ${l(33.2,29.5,16,6.2,5.5,!1)}
        ${l(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:y=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${l(41,38.5,13,5.1,4.8,!1)}
        ${l(41.8,31.5,13,5.1,4.8,!1)}
        ${l(40.5,24.5,13,5.1,4.8,!1)}
        ${l(41.2,17.5,13,5.1,4.8,!0)}
        ${l(22.5,40,12.8,5,4.8,!1)}
        ${l(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:y=`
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
        <circle cx="32" cy="33.5" r="6" fill="${n}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${e}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${l(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:y=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${n}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${n}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${e}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${e}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${n}" stroke="${e}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${n}" stroke="${e}" stroke-width="2"/>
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
      `;break;default:return y=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${i}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${o}"/>
        <polygon points="32,36 54,25 54,46 32,57" fill="${n}"/>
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
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${y}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${y}</g></svg>`}function sa(){const t=new Date,e=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1,0,0,0),i=Math.max(0,Math.floor((e.getTime()-t.getTime())/1e3)),o=String(Math.floor(i/3600)).padStart(2,"0"),n=String(Math.floor(i%3600/60)).padStart(2,"0"),h=String(i%60).padStart(2,"0");return`${o}:${n}:${h}`}function Fa(t,e,i,o,n){const h=u.canClaimDaily(),s=u.data.dailyStreak%J.length,p=h?s:-1,l=J.map((w,B)=>ba(B,u.data)),y=l[s],c=ha(),v=fa(),d=ma(),b=ia(),k=!!n,E=k?la():0,L=w=>h?w<s:s===0?!0:w<s,F=(w,B)=>{const O=L(B),A=B===p;return`
      <div
        class="daily-cell ${O?"claimed":""} ${A?"today":""}"
        ${A?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          <span>${A?a("dailyTodayTag"):`${a("dayLabel")} ${w.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${ta(w.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${x(w.coins)}</div>
          <div class="daily-xray-chip">${m("xray","xs")} <span>+${w.xrayCharges}</span></div>
        </div>
      </div>
    `},R=l.slice(0,6).map(F).join(""),S=l[6],U=L(6),q=p===6,X=`
    <div
      class="daily-cell day7 ${U?"claimed":""} ${q?"today":""}"
      ${q?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${ta(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${a("dayLabel")} 7</span>
          ${q?`<span class="daily-grand-pill">${a("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${x(S.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${m("xray","xs")} +${S.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${m("parcel","xs")} ${a("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${f("gift","lg")} ${a("dailyTitle")}</div>
        <div class="daily-subtitle">${a("dailySubtitle")}</div>
      </div>
      <div class="modal-scroll-body daily-body">
      <div class="daily-grid">
        ${R}
        ${X}
      </div>
      ${o||v?v?`
            <div class="daily-challenge-card is-done">
              <div class="daily-challenge-main">
                <div class="shop-icon">${f("parcel","lg")}</div>
                <div class="daily-challenge-info">
                  <div class="daily-challenge-title">
                    <span>${a("dailyBoxTitle")} #${v.num}</span>
                  </div>
                  <div class="daily-challenge-rarities" aria-label="${g(v.rarities.join(", "))}">
                    ${V(v.rarities,!0)}
                  </div>
                  <div class="daily-challenge-meta">
                    <span>${a("dailyBoxTomorrowHint")} #${b.num}:</span> ${ra(b.topRarity)}
                  </div>
                </div>
              </div>
              <button class="btn btn-tg-share btn-wide daily-challenge-cta" type="button" data-act="daily-box-share">
                ${m("share","sm")} ${a("duelShareBtn")}
              </button>
            </div>
          `:`
            <div class="daily-challenge-card">
              <div class="shop-icon">${f("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("dailyBoxTitle")} #${c}</span>
                  ${d.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${a("dailyBoxStreakBadge")} ${d.current}${a("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">${a("dailyBoxDesc")}</div>
                <div class="daily-challenge-meta">
                  ${a("dailyBoxStreakReward")}: <span style="white-space:nowrap">${ga}${a("dayShortSuffix")} = +${ka} ${m("xray","xs")}</span>
                </div>
              </div>
              <button class="btn btn-tg-home" type="button" data-act="daily-box-open">${a("dailyBoxOpenBtn")}</button>
            </div>
          `:""}
      ${k?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${f("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${E}/${wa}</span>
                </div>
                <div class="daily-challenge-desc">
                  ${E>0?a("duelCardDesc"):a("duelCardEmpty")}
                </div>
              </div>
              <button class="btn btn-tg-share" type="button" data-act="friend-duel-open" ${E<=0?"disabled":""}>
                ${a("duelCardBtn")}
              </button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${h?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${m("check","md")} ${a("claimBtn")} ${x(y.coins)}
              </button>
              ${r.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${m("video","sm")} ${a("collectDoubleAd")} (${x(y.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${a("claimedToday")}</div>
                <div class="daily-countdown-row">
                  <span>${a("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${sa()}</b>
                </div>
              </div>
            `}
        ${r.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${m("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
    </div>
  `,w=>{let B=!1;const O=Array.from(w.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),A=T=>{O.forEach(C=>{C.disabled=T})},z=T=>{const C=u.claimDaily(T);C&&(i(`+${x(C.coins)} • +${C.xrayCharges} ${a("xrayScan")}`),t.close(),C.freeGolden&&e())};w.querySelectorAll('[data-act="claim"]').forEach(T=>{const C=()=>{B||(B=!0,A(!0),z(1))};T.addEventListener("click",C),T.tagName!=="BUTTON"&&T.addEventListener("keydown",Y=>{(Y.key==="Enter"||Y.key===" ")&&(Y.preventDefault(),C())})}),w.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(B)return;B=!0,A(!0);const T=await r.showRewardedVideo("daily_double");if(!w.isConnected){if(T){const C=u.claimDaily(2);C&&(i(`+${x(C.coins)} • +${C.xrayCharges} ${a("xrayScan")}`),C.freeGolden&&e())}return}T?z(2):(B=!1,A(!1),i(a("adUnavailable")))}),w.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{B||($.playClick(),t.close(),o?.())}),w.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{v&&($.playClick(),ca(v,i))}),w.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{B||E<=0||($.playClick(),t.close(),n?.())});const P=w.querySelector('[data-act="tg-remind"]');P?.addEventListener("click",async()=>{if(B)return;P.disabled=!0,$.playClick();const T=await r.requestBotReminders();w.isConnected&&(T?(u.refillXray(1),$.playUpgrade(),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_modal",location_id:u.data.currentLocation}),i(a("tgRemindEnabledToast")),P.remove()):P.disabled=!1)}),w.querySelectorAll('[data-act="close"]').forEach(T=>{T.addEventListener("click",()=>{$.playClick(),t.close()})});const G=w.querySelector('[data-role="daily-timer"]');if(G){const T=window.setInterval(()=>{if(!G.isConnected){window.clearInterval(T);return}if(u.canClaimDaily()){window.clearInterval(T),Fa(t,e,i,o,n);return}G.textContent=sa()},1e3)}})}function ca(t,e){const i=x(t.totalValue),o=oa(H(),t,i);{const n=t.totalValue>0?da(`d${t.num}`,t.totalValue):Ba;N(o,n),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:u.data.currentLocation}),M()&&(u.refillXray(_),$.playUpgrade(),e(`+${_} ${a("xrayScan")}!`));return}}function Aa(t,e){const i=x(t.totalValue),o=_a(H(),t,i);{const n=da(t.seed,Math.max(1,t.totalValue));N(o,n),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:u.data.currentLocation}),M()&&(u.refillXray(_),$.playUpgrade(),e(`+${_} ${a("xrayScan")}!`));return}}function Va(t,e,i){const o=x(e.totalValue),n=Z(),h=ia(e.date);t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${a("dailyBoxDoneTitle")} #${e.num}</div>
      <div class="daily-streak-row">
        <div class="daily-streak-pill">
          ${a("dailyBoxStreakBadge")}: <b>${e.streak}${a("dayShortSuffix")}</b>
        </div>
        ${e.streakRewardXray>0?`<div class="daily-streak-pill is-bonus">+${e.streakRewardXray} ${a("xrayScan")}</div>`:""}
      </div>
      <div class="daily-result-card">
        <div class="daily-result-total">${o}</div>
        <div class="daily-result-rarities" aria-label="${g(e.rarities.join(", "))}">
          ${V(e.rarities)}
        </div>
        <div class="daily-result-tomorrow">
          <span>${a("dailyBoxTomorrowHint")} #${h.num}:</span> ${ra(h.topRarity)}
        </div>
      </div>
      <div class="modal-desc daily-result-sub">${a("dailyBoxResultSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${m("share","sm")} ${`${a("duelShareBtn")}${I()?` (+${_} ${a("xrayScan")})`:""}`}
        </button>
        ${n?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${m("sparkle","sm")} ${a("tgStoryTitle")}
              </button>`:""}
        ${r.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${m("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,s=>{s.querySelector('[data-act="share-daily"]')?.addEventListener("click",()=>{$.playClick(),ca(e,i)});{s.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{$.playClick();const l=oa(H(),e,o).replace(/\n/g," | ");K(l,a("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${e.num}`,location_id:u.data.currentLocation}),M()&&(u.refillXray(_),$.playUpgrade(),i(`+${_} ${a("xrayScan")}!`)))});const p=s.querySelector('[data-act="tg-remind"]');p?.addEventListener("click",async()=>{p.disabled=!0,$.playClick();const l=await r.requestBotReminders();s.isConnected&&(l?(u.refillXray(1),$.playUpgrade(),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_result",location_id:u.data.currentLocation}),i(a("tgRemindEnabledToast")),p.remove()):p.disabled=!1)})}s.querySelectorAll('[data-act="close"]').forEach(p=>{p.addEventListener("click",()=>{$.playClick(),t.close()})})})}function Na(t,e,i){const o=e.dailyNum?`${a("dailyBoxTitle")} #${e.dailyNum}`:"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${a("duelInviteTitle")}</div>
      ${o?`<div class="daily-streak-pill">${g(o)}</div>`:""}
      <div class="daily-result-card">
        <div class="duel-score-label">${a("duelInviteTarget")}</div>
        <div class="daily-result-total">${x(e.targetScore)}</div>
      </div>
      <div class="modal-desc daily-result-sub">${a("duelInviteSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${m("parcel","md")} ${a("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,n=>{n.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{$.playClick(),t.close(),i()}),n.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{$.playClick(),t.close()})})})}function Xa(t,e,i,o){const n=e.outcome==="win"?a("duelResultWinTitle"):e.outcome==="tie"?a("duelResultTieTitle"):e.outcome==="loss"?a("duelResultLossTitle"):a("duelResultNewTitle"),h=la()>0,s=e.diff>0?"+":"",p=e.outcome==="win"?"is-win":e.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${n}</div>
      ${e.outcome==="win"?`<div class="daily-streak-pill">${a("duelResultWinBonus")} +${xa} ${a("xrayScan")}</div>`:""}
      ${e.targetScore>0?`
            <div class="daily-result-card">
              <div class="daily-result-rarities" aria-label="${g(e.rarities.join(", "))}">
                ${V(e.rarities)}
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
              <div class="duel-diff-pill ${p}">${s}${x(e.diff)}</div>
            </div>
          `:`
            <div class="daily-result-card">
              <div class="daily-result-total">${x(e.totalValue)}</div>
              <div class="daily-result-rarities" aria-label="${g(e.rarities.join(", "))}">
                ${V(e.rarities)}
              </div>
            </div>
            <div class="modal-desc daily-result-sub">${a("duelResultNewSub")}</div>
          `}
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${m("share","sm")} ${`${a("duelShareBtn")}${I()?` (+${_} ${a("xrayScan")})`:""}`}
        </button>
        ${h?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${a("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,l=>{l.querySelector('[data-act="share-duel"]')?.addEventListener("click",()=>{$.playClick(),Aa(e,o)}),l.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{$.playClick(),t.close(),i()}),l.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{$.playClick(),t.close()})})})}async function Oa(t){let e=null,i=null;const o=async()=>{await r.submitWealthScore(u.data.totalEarned,!0);const n=await r.getWealthLeaderboard();if(!e||!e.isConnected)return;const h=n.length===0?`<div class="modal-hint">${a("leaderboardEmpty")}</div>`:n.map((s,p)=>{const l=s.isPlayer&&s.name==="YOU"?a("playerYou"):s.name||a("playerGuest"),y=g(l),c=p>0?n[p-1].rank:0,v=c>0&&s.rank>c+1?'<div class="lb-divider">• • •</div>':"",d=s.rank===1?" rank-1":s.rank===2?" rank-2":s.rank===3?" rank-3":"";return`${v}
            <div class="lb-row${d}${s.isPlayer?" me":""}">
              <span class="lb-rank">#${s.rank}</span>
              <span class="lb-name">${y}</span>
              <span class="lb-score">${x(s.score)}</span>
            </div>
          `}).join("");if(e.innerHTML=h,i&&i.isConnected)if(r.canSignIn()){i.style.display="flex",i.innerHTML=`
          <div class="modal-hint">${a("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${a("signInBtn")}</button>
        `;const s=i.querySelector('[data-act="sign-in"]');s?.addEventListener("click",async()=>{s.disabled=!0,$.playClick();const p=await r.signIn();!e||!e.isConnected||(p?(e.innerHTML='<div class="modal-hint">…</div>',await o()):s.disabled=!1)})}else i.style.display="none",i.innerHTML=""};t.open(`
    <div class="modal-card modal-wide lb-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${a("leaderboardTitle")}</div>
      <div class="modal-scroll-body lb-scroll">
        <div class="lb-list"><div class="modal-hint">…</div></div>
      </div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,n=>{e=n.querySelector(".lb-list"),i=n.querySelector(".lb-signin-box"),n.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{$.playClick(),t.close()})})}),await o()}const Ha="lpe_tg_task_done_day_v1";let ua=!1;function Ma(){return new Date().toISOString().slice(0,10)}function pa(){if(typeof window>"u")return!1;const e=window.Telegram?.WebApp?.initDataUnsafe?.user,i=e?.id!==void 0&&e?.id!==null?String(e.id):"",o=(e?.username||"").trim().replace(/^@/,"").toLowerCase();return i==="629799294"||o==="danyaaguy"}function Q(){return{blockId:"task-64118".trim(),debug:!1}}function ya(t=!1){const{blockId:e,debug:i}=Q();if(t||ua||!e||typeof window>"u"||pa()||typeof customElements>"u"||!customElements.get("adsgram-task"))return!1;const o=window.Telegram?.WebApp;return!!(o&&(o.initData||o.platform&&o.platform!=="unknown"))||i}function $a(){const{blockId:t}=Q();return`
    <div class="shop-task-wrap" data-role="adsgram-task-wrap">
      <adsgram-task
        data-block-id="${g(t)}"
        
        class="adsgram-task-card"
      >
        <span slot="reward" class="adsgram-task-reward">${g(a("shopTaskRewardGolden"))}</span>
        <div slot="button" class="btn btn-ad adsgram-task-btn">${g(a("shopTaskGo"))}</div>
        <div slot="claim" class="btn btn-primary adsgram-task-btn">${g(a("shopTaskClaim"))}</div>
        <div slot="done" class="btn btn-secondary adsgram-task-btn">${g(a("shopTaskDone"))}</div>
      </adsgram-task>
    </div>
  `}function va(t,e){const i=t.querySelector('[data-role="adsgram-task-wrap"]'),o=i?.querySelector("adsgram-task");if(!i||!o)return;const{blockId:n}=Q();let h=0;const s=()=>{ua=!0;const y=i.closest('[data-role="adsgram-task-section"]');y?y.remove():i.remove(),e.onUnavailable?.(),e.onUpdated()};o.addEventListener("reward",()=>{const y=Date.now();if(!(y-h<1500)){h=y;try{localStorage.setItem(Ha,Ma())}catch{}u.queueGoldenCrate(1),$.playRarityFanfare("legendary"),r.haptic("success"),r.trackEvent("ad_task_reward",{block_id:n,source:e.source,reward:"golden_crate"}),e.onToast(`${a("shopTaskToast")}: ${a("goldenShort")}!`),e.onUpdated(),e.onRewarded?.(),e.onGoldenGranted?.()}});let p=!1;const l=y=>{p||(p=!0,r.trackEvent("ad_task_error",{block_id:n,source:e.source,reason:y.slice(0,32)})),s()};o.addEventListener("onBannerNotFound",()=>l("banner_not_found")),o.addEventListener("bannerNotFound",()=>l("banner_not_found")),o.addEventListener("onError",()=>l("sdk_error")),o.addEventListener("error",()=>l("sdk_error")),o.addEventListener("tooLongSession",()=>l("too_long_session"))}function Ga(t,e){const i=(s,p,l,y,c)=>{if(!r.isProductVisibleInShop(s))return"";const v=r.hasPurchase(s),d=r.getProductPriceInfo(s),b=d?.currencyIconUrl&&d.value?`<span class="iap-price-val">${g(d.value)}</span><img class="iap-currency-ico" src="${g(d.currencyIconUrl)}" alt="${g(d.currencyCode||"")}" width="19" height="19" decoding="async" />`:d?.currencyCode==="XTR"&&d.value?`<span class="iap-price-val">${g(d.value)}</span>${f("tgStar",19,"iap-star-ico")}`:g(d?.label||r.getProductPrice(s)),k=!v&&c?.badge?`<span class="shop-bundle-pill">${g(c.badge)}</span>`:"";return`
      <div class="shop-row ${c?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${c?.featured?"is-bundle":""}">${f(p,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${l}</b>
            ${k}
          </div>
          <div class="shop-desc">${y}</div>
        </div>
        <button class="btn ${v?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${s}" ${v?"disabled":""}>
          ${v?`${m("check","sm")} ${a("purchased")}`:b}
        </button>
      </div>
    `};let o=!1,n=!1;const h=()=>{r.hasPurchase("unlimited_xray")||`${f("battery","xl")}${a("xrayScan")}${a("xrayRefillDesc")}${m("video","sm")}`;const p=Ta(u.data);p>0&&`${Math.floor(p/60)}${String(p%60).padStart(2,"0")}`;const l=[i("pack_boost","xray",a("iapPackBoostTitle"),a("iapPackBoostDesc"),{badge:a("iapPackBoostBadge")}),i("pack_golden","gift",a("iapPackGoldenTitle"),a("iapPackGoldenDesc"),{featured:!0,badge:a("iapPackGoldenBadge")})].filter(Boolean).join(""),y=[i("tycoon_bundle","crown",a("iapTycoonBundleTitle"),a("iapTycoonBundleDesc"),{featured:!0,badge:a("iapBundleBadge")}),i("no_ads","noAds",a("iapNoAdsTitle"),a("iapNoAdsDesc")),i("vip_pass","star",a("iapVipPassTitle"),a("iapVipPassDesc")),i("master_pass","polisher",a("iapMasterPassTitle"),a("iapMasterPassDesc")),i("unlimited_xray","xray",a("iapXrayTitle"),a("iapXrayDesc"))].filter(Boolean).join("");r.isRewardedAvailable();const c=I(),v=`
        <div class="shop-row">
          <div class="shop-icon">${f("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgShareInviteTitle")}</b>
              ${c?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${_} ${m("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${c?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${m("share","sm")} ${a("tgShareBtn")}</button>
        </div>
        `,d=Z()?`
        <div class="shop-row">
          <div class="shop-icon">${f("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgStoryTitle")}</b>
              ${c?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${_} ${m("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${c?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${m("sparkle","sm")} ${a("tgStoryBtn")}</button>
        </div>
        `:"",b=!La(),k=!o&&aa()?`
        <div class="shop-row">
          <div class="shop-icon">${f("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${b?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${W} ${m("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${b?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${m("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",E="",L="",F=ya(n)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${a("shopSecFreeTask")}</div>
        <div class="shop-list">${$a()}</div>
      </div>
      `:"",R=v||d||k||L?`
      <div class="shop-section-label">${a("shopSecBonuses")}</div>
      <div class="shop-list">
        ${L}
        ${k}
        ${v}
        ${d}
        ${E}
      </div>
      `:"";return`
      ${F}
      ${l?`
            <div class="shop-section-label">${a("shopSecQuickPacks")}</div>
            <div class="shop-list">${l}</div>
          `:""}
      ${y?`
            <div class="shop-section-label">${a("shopSecPremium")}</div>
            <div class="shop-list">${y}</div>
          `:""}
      ${R}
    `};t.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${f("shop","lg")} ${a("shopTitle")}</div>
      </div>
      <div class="modal-scroll-body shop-scroll">
      <div class="shop-body" data-role="shop-body">${h()}</div>
      ${`<div class="shop-legal-links">
              <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
              <span aria-hidden="true">&bull;</span>
              <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
            </div>
            ${pa()?`<div class="shop-dev-bar">
                    <button class="shop-dev-reset-btn" type="button" data-act="dev-reset">Сбросить прогресс (Dev)</button>
                  </div>`:""}`}
      </div>
    </div>
  `,s=>{let p=!1;const l=s.querySelector('[data-role="shop-body"]'),y=()=>{l&&(l.innerHTML=h(),v())},c=d=>{p=d,s.querySelectorAll(".shop-body button").forEach(b=>{b.dataset.buy?b.disabled=d||r.hasPurchase(b.dataset.buy):b.disabled=d})},v=()=>{l&&(l.querySelectorAll("[data-buy]").forEach(d=>{d.addEventListener("click",async()=>{if(p)return;const b=d.dataset.buy;c(!0),await r.buyProduct(b)?b==="pack_boost"?(u.refillXray(8),u.activateHappyHour(10*6e4),$.playRarityFanfare("epic"),r.haptic("success"),e.onToast(`+8 ${a("xrayScan")} • ${a("shopHappyHourTitle")} +25%!`),e.onUpdated(),s.isConnected&&(p=!1,y())):b==="pack_golden"?(u.refillXray(10),u.activateHappyHour(15*6e4),u.queueGoldenCrate(1),$.playRarityFanfare("legendary"),r.haptic("success"),e.onToast(`${a("goldenShort")} + 10 ${a("xrayScan")} • ${a("shopHappyHourTitle")}!`),e.onUpdated(),s.isConnected&&t.close(),e.onGoldenGranted?.()):(u.onIapPurchased(),$.playRarityFanfare("legendary"),e.onToast(`${a("purchased")}!`),e.onUpdated(),s.isConnected&&t.close()):s.isConnected&&c(!1)})}),va(l,{source:"shop",onUnavailable:()=>{n=!0},onRewarded:()=>{s.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),l.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{p||($.playClick(),N(Da(H())),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:u.data.currentLocation}),M()&&(u.refillXray(_),$.playUpgrade(),e.onToast(`+${_} ${a("xrayScan")}!`),e.onUpdated(),y()))}),l.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{p||($.playClick(),K(na(H()),a("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:u.data.currentLocation}),M()&&(u.refillXray(_),$.playUpgrade(),e.onToast(`+${_} ${a("xrayScan")}!`),e.onUpdated(),y())))}),l.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(p)return;$.playClick(),Ra(()=>{o=!0,r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:u.data.currentLocation}),ea()&&(u.refillXray(W),$.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),s.isConnected&&y()})&&r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:u.data.currentLocation})}),l.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(p)return;c(!0),await r.showRewardedVideo("shop_xray")?(u.refillXray(3),$.playUpgrade(),e.onToast(`+3 ${a("xrayScan")}`),e.onUpdated(),s.isConnected&&t.close()):s.isConnected&&(e.onToast(a("adUnavailable")),c(!1))}),l.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(p)return;c(!0),await r.showRewardedVideo("shop_happy_hour")?(u.activateHappyHour(),$.playRarityFanfare("epic"),e.onToast(`${a("shopHappyHourTitle")} +25%!`),e.onUpdated(),s.isConnected&&(p=!1,y())):s.isConnected&&(e.onToast(a("adUnavailable")),c(!1))}))};v(),s.querySelectorAll('[data-act="close"]').forEach(d=>{d.addEventListener("click",()=>{$.playClick(),t.close()})});{aa()&&Ea(b=>{(b==="unsupported"||b==="added")&&(o=!0,b==="added"&&ea()&&(u.refillXray(W),$.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),s.isConnected&&y())}),s.querySelectorAll("[data-legal]").forEach(b=>{b.addEventListener("click",k=>{const E=window.Telegram?.WebApp;typeof E?.openLink=="function"&&(k.preventDefault(),E.openLink(b.href))})});const d=s.querySelector('[data-act="dev-reset"]');if(d){let b=!1,k=null;d.addEventListener("click",async()=>{if(!p){if($.playClick(),!b){b=!0,d.classList.add("is-armed"),d.textContent="Точно сбросить? Нажми ещё раз",k!==null&&window.clearTimeout(k),k=window.setTimeout(()=>{b=!1,d.isConnected&&(d.classList.remove("is-armed"),d.textContent="Сбросить прогресс (Dev)")},5e3);return}k!==null&&window.clearTimeout(k),c(!0),d.disabled=!0,d.textContent="Сбрасываю...",await u.resetProgressForDev(),window.location.reload()}})}}})}function Ya(t,e){const i=r.isProductVisibleInShop("pack_boost")&&!r.hasPurchase("pack_boost"),o=ya(!1);if(!i&&!o)return!1;const n=r.getProductPriceInfo("pack_boost"),h=n?.currencyIconUrl&&n.value?`<span class="iap-price-val">${g(n.value)}</span><img class="iap-currency-ico" src="${g(n.currencyIconUrl)}" alt="${g(n.currencyCode||"")}" width="19" height="19" decoding="async" />`:n?.currencyCode==="XTR"&&n.value?`<span class="iap-price-val">${g(n.value)}</span>${f("tgStar",19,"iap-star-ico")}`:g(n?.label||r.getProductPrice("pack_boost")),s=i?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${f("xray","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("iapPackBoostTitle")}</b>
            <span class="shop-bundle-pill">${g(a("starterOfferBadge"))}</span>
          </div>
          <div class="shop-desc">${a("iapPackBoostDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${h}
        </button>
      </div>
    `:"",p=o?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${i?`<div class="starter-offer-or">${g(a("starterOfferOrFree"))}</div>`:""}
        ${$a()}
      </div>
    `:"";return r.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${i?"iap":"noiap"}_${o?"task":"notask"}`,location_id:u.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-head-group">
        <div class="modal-title">${f("sparkle","lg")} ${a("starterOfferTitle")}</div>
        <div class="starter-offer-sub">${a("starterOfferSub")}</div>
      </div>
      ${s}
      ${p}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${a("starterOfferLater")}</button>
    </div>
  `,l=>{let y=!1;const c=l.querySelector('[data-act="buy-starter"]');c?.addEventListener("click",async()=>{if(y)return;y=!0,c.disabled=!0,await r.buyProduct("pack_boost")?(u.refillXray(8),u.activateHappyHour(10*6e4),$.playRarityFanfare("epic"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:"pack_boost",location_id:u.data.currentLocation}),e.onToast(`+8 ${a("xrayScan")} • ${a("shopHappyHourTitle")} +25%!`),e.onUpdated(),l.isConnected&&t.close()):l.isConnected&&(y=!1,c.disabled=!1)}),va(l,{source:"starter_offer",onUnavailable:()=>{!i&&l.isConnected&&t.close()},onRewarded:()=>{l.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),l.querySelectorAll('[data-act="close"]').forEach(v=>{v.addEventListener("click",()=>{y||($.playClick(),t.close())})})}),!0}function Wa(t,e,i,o){const n=j[e.rarity],h=e.rarity==="common"?"museumHintCommon":e.rarity==="rare"||e.rarity==="epic"?"museumHintMid":"museumHintHigh",s=a("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${n.color}; --rar-glow:${n.glow}; --hall-color:${i.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${f(i.icon,"sm")}
        <span>${D(i.name)}</span>
      </div>

      <div class="exhibit-stage ${o?"is-owned":"is-locked"} ${e.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${Sa(e,{size:118})}</div>
      </div>

      <div class="exhibit-title">${o?D(e.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${n.darkText?"rar-dark":""}" style="background:${n.color}">${D(n.name)}</span>
      </div>

      ${o?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${a("estValue")}: <b>${x(e.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${s}</div>
            </div>
            ${Z()?`<div class="exhibit-share-row">
                      <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                        ${m("share","sm")} ${a("tgShareBtn")}${I()?` +${_}`:""}
                      </button>
                      <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                        ${m("sparkle","sm")} ${a("tgStoryBtn")}
                      </button>
                    </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                      ${m("share","sm")} ${a("tgShareBtn")}${I()?` (+${_} ${a("xrayScan")})`:""}
                    </button>`}
          `:`<div class="exhibit-hint-box">${a(h)}</div>`}
    </div>
  `,p=>{if(o){const l=p.querySelector('[data-act="tg-share-exhibit"]'),y=p.querySelector('[data-act="tg-story-exhibit"]'),c=()=>{l&&(l.innerHTML=`${m("share","sm")} ${a("tgShareBtn")}`)};l?.addEventListener("click",()=>{$.playClick(),N(Ca(H(),D(e.name),D(n.name),x(e.baseValue))),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${e.rarity}`,location_id:u.data.currentLocation}),M()&&(u.refillXray(_),$.playUpgrade(),c())}),y?.addEventListener("click",()=>{$.playClick(),K(na(H(),D(e.name),D(n.name),x(e.baseValue)),a("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${e.rarity}`,location_id:u.data.currentLocation}),M()&&(u.refillXray(_),$.playUpgrade(),c()))})}p.querySelectorAll('[data-act="close"]').forEach(l=>{l.addEventListener("click",()=>{$.playClick(),t.close()})})})}function ja(t){}export{Fa as showDailyModal,Va as showDailyParcelResultModal,Na as showDuelInviteModal,Xa as showDuelResultModal,Oa as showLeaderboardModal,Wa as showMuseumExhibitModal,Pa as showOfflineModal,Ga as showShopModal,Ya as showStarterOfferModal,ja as showWebDemoLimitModal};
