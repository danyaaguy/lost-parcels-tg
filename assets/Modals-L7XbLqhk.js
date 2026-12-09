import{f as p,D as J,C as ba,E as ha,F as fa,G as ma,H as ia,J as la,b as m,t as a,n as w,K as ga,L as ka,M as wa,u as f,s as y,N as oa,O as xa,g as j,l as D,r as Sa,Q as M,S as da,T as _a,U as Ta}from"./bootstrapGame-CHna-LFv.js";import{p as r}from"./index-CPSIQYip.js";import{a as Z,b as _,d as I,o as K,e as U,f as O,g as Ca,h as na,i as aa,j as Ea,k as Ba,l as La,m as Y,n as Ra,p as ea,q as Da}from"./telegramShare-SvTcxTF-.js";function x(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function N(t,e=!1){return t.map(i=>{const l=j[i];return`<span class="rar-tag ${e?"is-compact":""} ${l.darkText?"rar-dark":""}" style="background:${l.color}">${D(l.name)}</span>`}).join("")}function ra(t){const e=j[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${e.color}" aria-hidden="true"></i><b>${D(e.name)}</b></span>`}function Pa(t,e,i,l){const d=r.isRewardedAvailable();t.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${f("manager","hero")} ${f("ruble","hero")}</div>
      <div class="modal-title">${a("offlineTitle")}</div>
      <div class="modal-desc">${a("offlineDesc")}</div>
      <div class="modal-big-amount">+${w(e)}</div>
      <div class="modal-actions">
        ${d?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${m("video","sm")} ${a("collectDoubleAd")} (+${w(e*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${m("ruble","md")} ${a("collectNormal")} (+${w(e)})
        </button>
      </div>
    </div>
  `,h=>{let s=!1;const c=Array.from(h.querySelectorAll("button")),n=b=>{c.forEach(u=>{u.disabled=b})};h.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{s||p.pendingOfflineCoins<=0||(s=!0,n(!0),p.claimOfflineCoins(1),y.playCoins(),t.close(),i())}),h.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(s||p.pendingOfflineCoins<=0)return;s=!0,n(!0);const b=await r.showRewardedVideo();if(h.isConnected){if(p.pendingOfflineCoins<=0){t.close();return}b?(p.claimOfflineCoins(2),y.playRarityFanfare("epic"),t.close(),i()):(s=!1,n(!1),l?.(a("adUnavailable")))}})},{dismissible:!1})}function ta(t){const e="#2B1B12",i="#FFF394",l="#FFE44D",d="#FFAD14",h="#DF8708",s="#FFFDF6",c=(u,$,o,v,g=!1)=>{const E=o*.72,L=v?Math.max(2,o*.14):Math.max(1.8,o*.12),F=g?d:l,R=g?"#EA930C":d,S=o/16,A=v?`<path d="M${(u+3.4*S).toFixed(1)} ${($-3*S).toFixed(1)} A${(4.4*S).toFixed(1)} ${(4.4*S).toFixed(1)} 0 1 0 ${(u+3.4*S).toFixed(1)} ${($+3*S).toFixed(1)} M${u.toFixed(1)} ${($-5.8*S).toFixed(1)} V${($+5.8*S).toFixed(1)}" fill="none" stroke="${e}" stroke-width="${(2.3*S).toFixed(1)}"/>`:"";return`
      <circle cx="${u}" cy="${($+L).toFixed(1)}" r="${o}" fill="${h}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${u}" cy="${$}" r="${o}" fill="${F}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${u}" cy="${$}" r="${E.toFixed(1)}" fill="${R}"/>
      <path d="M${(u-o*.62).toFixed(1)} ${($-o*.34).toFixed(1)} A${(o*.72).toFixed(1)} ${(o*.72).toFixed(1)} 0 0 1 ${(u+o*.25).toFixed(1)} ${($-o*.68).toFixed(1)}" fill="none" stroke="${s}" stroke-width="2.2" opacity="0.88"/>
      ${A}
    `},n=(u,$,o,v,g,E=!1)=>{const L=(u-o).toFixed(1),F=(u+o).toFixed(1),R=($+g).toFixed(1),S=$.toFixed(1),A=`M${L} ${S} V${R} A${o} ${v} 0 0 0 ${F} ${R} V${S} Z`,q=`M${(u+o*.25).toFixed(1)} ${S} V${($+g+v*.968).toFixed(1)} A${o} ${v} 0 0 0 ${F} ${R} V${S} Z`,X=`M${(u-o*.68).toFixed(1)} ${($+v*.62).toFixed(1)} V${($+g+v*.62).toFixed(1)}`,k=E?`
        <ellipse cx="${u}" cy="${S}" rx="${(o*.64).toFixed(1)}" ry="${(v*.56).toFixed(1)}" fill="${d}"/>
        <path d="M${(u-o*.56).toFixed(1)} ${($-v*.2).toFixed(1)} Q${u} ${($-v*.78).toFixed(1)} ${(u+o*.44).toFixed(1)} ${($-v*.26).toFixed(1)}" fill="none" stroke="${s}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${A}" fill="${d}"/>
      <path d="${q}" fill="${h}" opacity="0.72"/>
      <path d="${X}" stroke="${i}" stroke-width="3" opacity="0.7"/>
      <path d="${A}" fill="none" stroke="${e}" stroke-width="2.4"/>
      <ellipse cx="${u}" cy="${S}" rx="${o}" ry="${v}" fill="${l}" stroke="${e}" stroke-width="2.4"/>
      ${k}
    `};let b="";switch(t){case 1:b=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${c(32,27,17,!0,!1)}
      `;break;case 2:b=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${c(40.5,23,13.5,!1,!0)}
        ${c(23.5,30,15.2,!0,!1)}
      `;break;case 3:b=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${n(32,37.5,16,6.2,5.5,!1)}
        ${n(33.2,29.5,16,6.2,5.5,!1)}
        ${n(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:b=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${n(41,38.5,13,5.1,4.8,!1)}
        ${n(41.8,31.5,13,5.1,4.8,!1)}
        ${n(40.5,24.5,13,5.1,4.8,!1)}
        ${n(41.2,17.5,13,5.1,4.8,!0)}
        ${n(22.5,40,12.8,5,4.8,!1)}
        ${n(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:b=`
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
        <circle cx="32" cy="33.5" r="8.5" fill="${l}" stroke="${e}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${d}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${e}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${n(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:b=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${d}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${d}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${e}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${e}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${d}" stroke="${e}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${d}" stroke="${e}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${l}" stroke="${e}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${s}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${l}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${l}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${e}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${e}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${l}" stroke="${e}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${e}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${e}" stroke-width="1.7"/>
      `;break;default:return b=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${i}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${l}"/>
        <polygon points="32,36 54,25 54,46 32,57" fill="${d}"/>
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
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`}function sa(){const t=new Date,e=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1,0,0,0),i=Math.max(0,Math.floor((e.getTime()-t.getTime())/1e3)),l=String(Math.floor(i/3600)).padStart(2,"0"),d=String(Math.floor(i%3600/60)).padStart(2,"0"),h=String(i%60).padStart(2,"0");return`${l}:${d}:${h}`}function Fa(t,e,i,l,d){const h=p.canClaimDaily(),s=p.data.dailyStreak%J.length,c=h?s:-1,n=J.map((k,B)=>ba(B,p.data)),b=n[s],u=ha(),$=fa(),o=ma(),v=ia(),g=!!d,E=g?la():0,L=k=>h?k<s:s===0?!0:k<s,F=(k,B)=>{const P=L(B),H=B===c;return`
      <div
        class="daily-cell ${P?"claimed":""} ${H?"today":""}"
        ${H?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          ${P?m("check","xs"):""}
          <span>${H?a("dailyTodayTag"):`${a("dayLabel")} ${k.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${ta(k.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${w(k.coins)}</div>
          <div class="daily-xray-chip">${m("xray","xs")} <span>+${k.xrayCharges}</span></div>
        </div>
      </div>
    `},R=n.slice(0,6).map(F).join(""),S=n[6],A=L(6),q=c===6,X=`
    <div
      class="daily-cell day7 ${A?"claimed":""} ${q?"today":""}"
      ${q?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${ta(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${A?`${m("check","xs")} `:""}${a("dayLabel")} 7</span>
          ${q?`<span class="daily-grand-pill">${a("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${w(S.coins)}</span>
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
      ${l||$?$?`
            <div class="daily-challenge-card is-done">
              <div class="daily-challenge-main">
                <div class="shop-icon">${f("parcel","lg")}</div>
                <div class="daily-challenge-info">
                  <div class="daily-challenge-title">
                    <span>${a("dailyBoxTitle")} #${$.num}</span>
                  </div>
                  <div class="daily-challenge-rarities" aria-label="${x($.rarities.join(", "))}">
                    ${N($.rarities,!0)}
                  </div>
                  <div class="daily-challenge-meta">
                    <span>${a("dailyBoxTomorrowHint")} #${v.num}:</span> ${ra(v.topRarity)}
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
                  <span>${a("dailyBoxTitle")} #${u}</span>
                  ${o.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${a("dailyBoxStreakBadge")} ${o.current}${a("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">${a("dailyBoxDesc")}</div>
                <div class="daily-challenge-meta">
                  ${a("dailyBoxStreakReward")}: <span style="white-space:nowrap">${ga}${a("dayShortSuffix")} = +${ka} ${m("xray","xs")}</span>
                </div>
              </div>
              <button class="btn btn-tg-home" type="button" data-act="daily-box-open">${a("dailyBoxOpenBtn")}</button>
            </div>
          `:""}
      ${g?`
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
                ${m("check","md")} ${a("claimBtn")} ${w(b.coins)}
              </button>
              ${r.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${m("video","sm")} ${a("collectDoubleAd")} (${w(b.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${m("check","xs")} <span>${a("claimedToday")}</span></div>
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
  `,k=>{let B=!1;const P=Array.from(k.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),H=T=>{P.forEach(C=>{C.disabled=T})},z=T=>{const C=p.claimDaily(T);C&&(i(`+${w(C.coins)} • +${C.xrayCharges} ${a("xrayScan")}`),t.close(),C.freeGolden&&e())};k.querySelectorAll('[data-act="claim"]').forEach(T=>{const C=()=>{B||(B=!0,H(!0),z(1))};T.addEventListener("click",C),T.tagName!=="BUTTON"&&T.addEventListener("keydown",W=>{(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),C())})}),k.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(B)return;B=!0,H(!0);const T=await r.showRewardedVideo();if(!k.isConnected){if(T){const C=p.claimDaily(2);C&&(i(`+${w(C.coins)} • +${C.xrayCharges} ${a("xrayScan")}`),C.freeGolden&&e())}return}T?z(2):(B=!1,H(!1),i(a("adUnavailable")))}),k.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{B||(y.playClick(),t.close(),l?.())}),k.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{$&&(y.playClick(),ca($,i))}),k.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{B||E<=0||(y.playClick(),t.close(),d?.())});const V=k.querySelector('[data-act="tg-remind"]');V?.addEventListener("click",async()=>{if(B)return;V.disabled=!0,y.playClick();const T=await r.requestBotReminders();k.isConnected&&(T?(p.refillXray(1),y.playUpgrade(),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_modal",location_id:p.data.currentLocation}),i(a("tgRemindEnabledToast")),V.remove()):V.disabled=!1)}),k.querySelectorAll('[data-act="close"]').forEach(T=>{T.addEventListener("click",()=>{y.playClick(),t.close()})});const G=k.querySelector('[data-role="daily-timer"]');if(G){const T=window.setInterval(()=>{if(!G.isConnected){window.clearInterval(T);return}if(p.canClaimDaily()){window.clearInterval(T),Fa(t,e,i,l,d);return}G.textContent=sa()},1e3)}})}function ca(t,e){const i=w(t.totalValue),l=oa(M(),t,i);{const d=t.totalValue>0?da(`d${t.num}`,t.totalValue):Ba;O(l,d),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:p.data.currentLocation}),U()&&(p.refillXray(_),y.playUpgrade(),e(`+${_} ${a("xrayScan")}!`));return}}function Aa(t,e){const i=w(t.totalValue),l=_a(M(),t,i);{const d=da(t.seed,Math.max(1,t.totalValue));O(l,d),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:p.data.currentLocation}),U()&&(p.refillXray(_),y.playUpgrade(),e(`+${_} ${a("xrayScan")}!`));return}}function Va(t,e,i){const l=w(e.totalValue),d=Z(),h=ia(e.date);t.open(`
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
        <div class="daily-result-total">${l}</div>
        <div class="daily-result-rarities" aria-label="${x(e.rarities.join(", "))}">
          ${N(e.rarities)}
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
        ${d?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${m("sparkle","sm")} ${a("tgStoryTitle")}
              </button>`:""}
        ${r.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${m("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,s=>{s.querySelector('[data-act="share-daily"]')?.addEventListener("click",()=>{y.playClick(),ca(e,i)});{s.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{y.playClick();const n=oa(M(),e,l).replace(/\n/g," | ");K(n,a("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${e.num}`,location_id:p.data.currentLocation}),U()&&(p.refillXray(_),y.playUpgrade(),i(`+${_} ${a("xrayScan")}!`)))});const c=s.querySelector('[data-act="tg-remind"]');c?.addEventListener("click",async()=>{c.disabled=!0,y.playClick();const n=await r.requestBotReminders();s.isConnected&&(n?(p.refillXray(1),y.playUpgrade(),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_result",location_id:p.data.currentLocation}),i(a("tgRemindEnabledToast")),c.remove()):c.disabled=!1)})}s.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{y.playClick(),t.close()})})})}function Na(t,e,i){const l=e.dailyNum?`${a("dailyBoxTitle")} #${e.dailyNum}`:"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${a("duelInviteTitle")}</div>
      ${l?`<div class="daily-streak-pill">${x(l)}</div>`:""}
      <div class="daily-result-card">
        <div class="duel-score-label">${a("duelInviteTarget")}</div>
        <div class="daily-result-total">${w(e.targetScore)}</div>
      </div>
      <div class="modal-desc daily-result-sub">${a("duelInviteSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${m("parcel","md")} ${a("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,d=>{d.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{y.playClick(),t.close(),i()}),d.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{y.playClick(),t.close()})})})}function Oa(t,e,i,l){const d=e.outcome==="win"?a("duelResultWinTitle"):e.outcome==="tie"?a("duelResultTieTitle"):e.outcome==="loss"?a("duelResultLossTitle"):a("duelResultNewTitle"),h=la()>0,s=e.diff>0?"+":"",c=e.outcome==="win"?"is-win":e.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${d}</div>
      ${e.outcome==="win"?`<div class="daily-streak-pill">${a("duelResultWinBonus")} +${xa} ${a("xrayScan")}</div>`:""}
      ${e.targetScore>0?`
            <div class="daily-result-card">
              <div class="daily-result-rarities" aria-label="${x(e.rarities.join(", "))}">
                ${N(e.rarities)}
              </div>
              <div class="duel-score-grid">
                <div class="duel-score-box ${e.outcome==="win"?"is-win":""}">
                  <div class="duel-score-label">${a("duelResultYou")}</div>
                  <div class="duel-score-val">${w(e.totalValue)}</div>
                </div>
                <div class="duel-score-box ${e.outcome==="loss"?"is-win":""}">
                  <div class="duel-score-label">${a("duelResultFriend")}</div>
                  <div class="duel-score-val">${w(e.targetScore)}</div>
                </div>
              </div>
              <div class="duel-diff-pill ${c}">${s}${w(e.diff)}</div>
            </div>
          `:`
            <div class="daily-result-card">
              <div class="daily-result-total">${w(e.totalValue)}</div>
              <div class="daily-result-rarities" aria-label="${x(e.rarities.join(", "))}">
                ${N(e.rarities)}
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
    `,n=>{n.querySelector('[data-act="share-duel"]')?.addEventListener("click",()=>{y.playClick(),Aa(e,l)}),n.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{y.playClick(),t.close(),i()}),n.querySelectorAll('[data-act="close"]').forEach(b=>{b.addEventListener("click",()=>{y.playClick(),t.close()})})})}async function Xa(t){let e=null,i=null;const l=async()=>{await r.submitWealthScore(p.data.totalEarned,!0);const d=await r.getWealthLeaderboard();if(!e||!e.isConnected)return;const h=d.length===0?`<div class="modal-hint">${a("leaderboardEmpty")}</div>`:d.map((s,c)=>{const n=s.isPlayer&&s.name==="YOU"?a("playerYou"):s.name||a("playerGuest"),b=x(n),u=c>0?d[c-1].rank:0,$=u>0&&s.rank>u+1?'<div class="lb-divider">• • •</div>':"",o=s.rank===1?" rank-1":s.rank===2?" rank-2":s.rank===3?" rank-3":"";return`${$}
            <div class="lb-row${o}${s.isPlayer?" me":""}">
              <span class="lb-rank">#${s.rank}</span>
              <span class="lb-name">${b}</span>
              <span class="lb-score">${w(s.score)}</span>
            </div>
          `}).join("");if(e.innerHTML=h,i&&i.isConnected)if(r.canSignIn()){i.style.display="flex",i.innerHTML=`
          <div class="modal-hint">${a("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${a("signInBtn")}</button>
        `;const s=i.querySelector('[data-act="sign-in"]');s?.addEventListener("click",async()=>{s.disabled=!0,y.playClick();const c=await r.signIn();!e||!e.isConnected||(c?(e.innerHTML='<div class="modal-hint">…</div>',await l()):s.disabled=!1)})}else i.style.display="none",i.innerHTML=""};t.open(`
    <div class="modal-card modal-wide" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${a("leaderboardTitle")}</div>
      <div class="lb-self-worth">${a("netWorth")}: <b>${w(p.data.totalEarned)}</b></div>
      <div class="lb-list"><div class="modal-hint">…</div></div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,d=>{e=d.querySelector(".lb-list"),i=d.querySelector(".lb-signin-box"),d.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{y.playClick(),t.close()})})}),await l()}const Ha="lpe_tg_task_done_day_v1";let ua=!1;function Ma(){return new Date().toISOString().slice(0,10)}function pa(){if(typeof window>"u")return!1;const e=window.Telegram?.WebApp?.initDataUnsafe?.user,i=e?.id!==void 0&&e?.id!==null?String(e.id):"",l=(e?.username||"").trim().replace(/^@/,"").toLowerCase();return i==="629799294"||l==="danyaaguy"}function Q(){return{blockId:"task-64118".trim(),debug:!1}}function ya(t=!1){const{blockId:e,debug:i}=Q();if(t||ua||!e||typeof window>"u"||pa()||typeof customElements>"u"||!customElements.get("adsgram-task"))return!1;const l=window.Telegram?.WebApp;return!!(l&&(l.initData||l.platform&&l.platform!=="unknown"))||i}function $a(){const{blockId:t}=Q();return`
    <div class="shop-task-wrap" data-role="adsgram-task-wrap">
      <adsgram-task
        data-block-id="${x(t)}"
        
        class="adsgram-task-card"
      >
        <span slot="reward" class="adsgram-task-reward">${x(a("shopTaskRewardGolden"))}</span>
        <div slot="button" class="btn btn-ad adsgram-task-btn">${x(a("shopTaskGo"))}</div>
        <div slot="claim" class="btn btn-primary adsgram-task-btn">${x(a("shopTaskClaim"))}</div>
        <div slot="done" class="btn btn-secondary adsgram-task-btn">${x(a("shopTaskDone"))}</div>
      </adsgram-task>
    </div>
  `}function va(t,e){const i=t.querySelector('[data-role="adsgram-task-wrap"]'),l=i?.querySelector("adsgram-task");if(!i||!l)return;const{blockId:d}=Q();let h=0;const s=()=>{ua=!0;const c=i.closest('[data-role="adsgram-task-section"]');c?c.remove():i.remove(),e.onUnavailable?.(),e.onUpdated()};l.addEventListener("reward",()=>{const c=Date.now();if(!(c-h<1500)){h=c;try{localStorage.setItem(Ha,Ma())}catch{}p.queueGoldenCrate(1),y.playRarityFanfare("legendary"),r.haptic("success"),r.trackEvent("ad_task_reward",{block_id:d,source:e.source,reward:"golden_crate"}),e.onToast(`${a("shopTaskToast")}: ${a("goldenShort")}!`),e.onUpdated(),e.onRewarded?.(),e.onGoldenGranted?.()}}),l.addEventListener("onBannerNotFound",s),l.addEventListener("bannerNotFound",s),l.addEventListener("onError",s),l.addEventListener("error",s),l.addEventListener("tooLongSession",s)}function Ga(t,e){const i=(s,c,n,b,u)=>{if(!r.isProductVisibleInShop(s))return"";const $=r.hasPurchase(s),o=r.getProductPriceInfo(s),v=o?.currencyIconUrl&&o.value?`<span class="iap-price-val">${x(o.value)}</span><img class="iap-currency-ico" src="${x(o.currencyIconUrl)}" alt="${x(o.currencyCode||"")}" width="19" height="19" decoding="async" />`:x(o?.label||r.getProductPrice(s)),g=!$&&u?.badge?`<span class="shop-bundle-pill">${x(u.badge)}</span>`:"";return`
      <div class="shop-row ${u?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${u?.featured?"is-bundle":""}">${f(c,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${n}</b>
            ${g}
          </div>
          <div class="shop-desc">${b}</div>
        </div>
        <button class="btn ${$?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${s}" ${$?"disabled":""}>
          ${$?`${m("check","sm")} ${a("purchased")}`:v}
        </button>
      </div>
    `};let l=!1,d=!1;const h=()=>{r.hasPurchase("unlimited_xray")||`${f("battery","xl")}${a("xrayScan")}${a("xrayRefillDesc")}${m("video","sm")}`;const c=Ta(p.data);c>0&&`${Math.floor(c/60)}${String(c%60).padStart(2,"0")}`;const n=[i("pack_boost","xray",a("iapPackBoostTitle"),a("iapPackBoostDesc"),{badge:a("iapPackBoostBadge")}),i("pack_golden","gift",a("iapPackGoldenTitle"),a("iapPackGoldenDesc"),{featured:!0,badge:a("iapPackGoldenBadge")})].filter(Boolean).join(""),b=[i("tycoon_bundle","crown",a("iapTycoonBundleTitle"),a("iapTycoonBundleDesc"),{featured:!0,badge:a("iapBundleBadge")}),i("no_ads","noAds",a("iapNoAdsTitle"),a("iapNoAdsDesc")),i("vip_pass","star",a("iapVipPassTitle"),a("iapVipPassDesc")),i("master_pass","polisher",a("iapMasterPassTitle"),a("iapMasterPassDesc")),i("unlimited_xray","xray",a("iapXrayTitle"),a("iapXrayDesc"))].filter(Boolean).join("");r.isRewardedAvailable();const u=I(),$=`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${f("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgShareInviteTitle")}</b>
              ${u?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${_} ${m("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${u?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${m("share","sm")} ${a("tgShareBtn")}</button>
        </div>
        `,o=Z()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${f("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgStoryTitle")}</b>
              ${u?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${_} ${m("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${u?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${m("sparkle","sm")} ${a("tgStoryBtn")}</button>
        </div>
        `:"",v=!La(),g=!l&&aa()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${f("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${v?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${Y} ${m("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${v?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${m("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",E="",L="",F=ya(d)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${f("gift","sm")} ${a("shopSecFreeTask")}</div>
        <div class="shop-list">${$a()}</div>
      </div>
      `:"",R=$||o||g||L?`
      <div class="shop-section-label">${f("gift","sm")} ${a("shopSecBonuses")}</div>
      <div class="shop-list">
        ${L}
        ${g}
        ${$}
        ${o}
        ${E}
      </div>
      `:"";return`
      ${F}
      ${n?`
            <div class="shop-section-label">${f("sparkle","sm")} ${a("shopSecQuickPacks")}</div>
            <div class="shop-list">${n}</div>
          `:""}
      ${b?`
            <div class="shop-section-label">${f("crown","sm")} ${a("shopSecPremium")}</div>
            <div class="shop-list">${b}</div>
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
  `,s=>{let c=!1;const n=s.querySelector('[data-role="shop-body"]'),b=()=>{n&&(n.innerHTML=h(),$())},u=o=>{c=o,s.querySelectorAll(".shop-body button").forEach(v=>{v.dataset.buy?v.disabled=o||r.hasPurchase(v.dataset.buy):v.disabled=o})},$=()=>{n&&(n.querySelectorAll("[data-buy]").forEach(o=>{o.addEventListener("click",async()=>{if(c)return;const v=o.dataset.buy;u(!0),await r.buyProduct(v)?v==="pack_boost"?(p.refillXray(8),p.activateHappyHour(10*6e4),y.playRarityFanfare("epic"),r.haptic("success"),e.onToast(`+8 ${a("xrayScan")} • ${a("shopHappyHourTitle")} +25%!`),e.onUpdated(),s.isConnected&&(c=!1,b())):v==="pack_golden"?(p.refillXray(10),p.activateHappyHour(15*6e4),p.queueGoldenCrate(1),y.playRarityFanfare("legendary"),r.haptic("success"),e.onToast(`${a("goldenShort")} + 10 ${a("xrayScan")} • ${a("shopHappyHourTitle")}!`),e.onUpdated(),s.isConnected&&t.close(),e.onGoldenGranted?.()):(p.onIapPurchased(),y.playRarityFanfare("legendary"),e.onToast(`${a("purchased")}!`),e.onUpdated(),s.isConnected&&t.close()):s.isConnected&&u(!1)})}),va(n,{source:"shop",onUnavailable:()=>{d=!0},onRewarded:()=>{s.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),n.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{c||(y.playClick(),O(Da(M())),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:p.data.currentLocation}),U()&&(p.refillXray(_),y.playUpgrade(),e.onToast(`+${_} ${a("xrayScan")}!`),e.onUpdated(),b()))}),n.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{c||(y.playClick(),K(na(M()),a("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:p.data.currentLocation}),U()&&(p.refillXray(_),y.playUpgrade(),e.onToast(`+${_} ${a("xrayScan")}!`),e.onUpdated(),b())))}),n.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(c)return;y.playClick(),Ra(()=>{l=!0,r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:p.data.currentLocation}),ea()&&(p.refillXray(Y),y.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),s.isConnected&&b()})&&r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:p.data.currentLocation})}),n.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(c)return;u(!0),await r.showRewardedVideo()?(p.refillXray(3),y.playUpgrade(),e.onToast(`+3 ${a("xrayScan")}`),e.onUpdated(),s.isConnected&&t.close()):s.isConnected&&(e.onToast(a("adUnavailable")),u(!1))}),n.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(c)return;u(!0),await r.showRewardedVideo()?(p.activateHappyHour(),y.playRarityFanfare("epic"),e.onToast(`${a("shopHappyHourTitle")} +25%!`),e.onUpdated(),s.isConnected&&(c=!1,b())):s.isConnected&&(e.onToast(a("adUnavailable")),u(!1))}))};$(),s.querySelectorAll('[data-act="close"]').forEach(o=>{o.addEventListener("click",()=>{y.playClick(),t.close()})});{aa()&&Ea(v=>{(v==="unsupported"||v==="added")&&(l=!0,v==="added"&&ea()&&(p.refillXray(Y),y.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),s.isConnected&&b())}),s.querySelectorAll("[data-legal]").forEach(v=>{v.addEventListener("click",g=>{const E=window.Telegram?.WebApp;typeof E?.openLink=="function"&&(g.preventDefault(),E.openLink(v.href))})});const o=s.querySelector('[data-act="dev-reset"]');if(o){let v=!1,g=null;o.addEventListener("click",async()=>{if(!c){if(y.playClick(),!v){v=!0,o.classList.add("is-armed"),o.textContent="Точно сбросить? Нажми ещё раз",g!==null&&window.clearTimeout(g),g=window.setTimeout(()=>{v=!1,o.isConnected&&(o.classList.remove("is-armed"),o.textContent="Сбросить прогресс (Dev)")},5e3);return}g!==null&&window.clearTimeout(g),u(!0),o.disabled=!0,o.textContent="Сбрасываю...",await p.resetProgressForDev(),window.location.reload()}})}}})}function Wa(t,e){const i=r.isProductVisibleInShop("pack_boost")&&!r.hasPurchase("pack_boost"),l=ya(!1);if(!i&&!l)return!1;const d=r.getProductPriceInfo("pack_boost"),h=d?.currencyIconUrl&&d.value?`<span class="iap-price-val">${x(d.value)}</span><img class="iap-currency-ico" src="${x(d.currencyIconUrl)}" alt="${x(d.currencyCode||"")}" width="19" height="19" decoding="async" />`:x(d?.label||r.getProductPrice("pack_boost")),s=i?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${f("xray","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("iapPackBoostTitle")}</b>
            <span class="shop-bundle-pill">${x(a("starterOfferBadge"))}</span>
          </div>
          <div class="shop-desc">${a("iapPackBoostDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${h}
        </button>
      </div>
    `:"",c=l?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${i?`<div class="starter-offer-or">${x(a("starterOfferOrFree"))}</div>`:""}
        ${$a()}
      </div>
    `:"";return r.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${i?"iap":"noiap"}_${l?"task":"notask"}`,location_id:p.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("sparkle","lg")} ${a("starterOfferTitle")}</div>
      <div class="starter-offer-sub">${a("starterOfferSub")}</div>
      ${s}
      ${c}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${a("starterOfferLater")}</button>
    </div>
  `,n=>{let b=!1;const u=n.querySelector('[data-act="buy-starter"]');u?.addEventListener("click",async()=>{if(b)return;b=!0,u.disabled=!0,await r.buyProduct("pack_boost")?(p.refillXray(8),p.activateHappyHour(10*6e4),y.playRarityFanfare("epic"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:"pack_boost",location_id:p.data.currentLocation}),e.onToast(`+8 ${a("xrayScan")} • ${a("shopHappyHourTitle")} +25%!`),e.onUpdated(),n.isConnected&&t.close()):n.isConnected&&(b=!1,u.disabled=!1)}),va(n,{source:"starter_offer",onUnavailable:()=>{!i&&n.isConnected&&t.close()},onRewarded:()=>{n.isConnected&&t.close()},onGoldenGranted:e.onGoldenGranted,onToast:e.onToast,onUpdated:e.onUpdated}),n.querySelectorAll('[data-act="close"]').forEach($=>{$.addEventListener("click",()=>{b||(y.playClick(),t.close())})})}),!0}function Ya(t,e,i,l){const d=j[e.rarity],h=e.rarity==="common"?"museumHintCommon":e.rarity==="rare"||e.rarity==="epic"?"museumHintMid":"museumHintHigh",s=a("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${d.color}; --rar-glow:${d.glow}; --hall-color:${i.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${f("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${f(i.icon,"sm")}
        <span>${D(i.name)}</span>
      </div>

      <div class="exhibit-stage ${l?"is-owned":"is-locked"} ${e.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${Sa(e,{size:118})}</div>
      </div>

      <div class="exhibit-title">${l?D(e.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${d.darkText?"rar-dark":""}" style="background:${d.color}">${D(d.name)}</span>
      </div>

      ${l?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${a("estValue")}: <b>${w(e.baseValue)}</b></div>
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
  `,c=>{if(l){const n=c.querySelector('[data-act="tg-share-exhibit"]'),b=c.querySelector('[data-act="tg-story-exhibit"]'),u=()=>{n&&(n.innerHTML=`${m("share","sm")} ${a("tgShareBtn")}`)};n?.addEventListener("click",()=>{y.playClick(),O(Ca(M(),D(e.name),D(d.name),w(e.baseValue))),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${e.rarity}`,location_id:p.data.currentLocation}),U()&&(p.refillXray(_),y.playUpgrade(),u())}),b?.addEventListener("click",()=>{y.playClick(),K(na(M(),D(e.name),D(d.name),w(e.baseValue)),a("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${e.rarity}`,location_id:p.data.currentLocation}),U()&&(p.refillXray(_),y.playUpgrade(),u()))})}c.querySelectorAll('[data-act="close"]').forEach(n=>{n.addEventListener("click",()=>{y.playClick(),t.close()})})})}function ja(t){}export{Fa as showDailyModal,Va as showDailyParcelResultModal,Na as showDuelInviteModal,Oa as showDuelResultModal,Xa as showLeaderboardModal,Ya as showMuseumExhibitModal,Pa as showOfflineModal,Ga as showShopModal,Wa as showStarterOfferModal,ja as showWebDemoLimitModal};
