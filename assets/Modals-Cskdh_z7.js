import{u as m,t as e,n as k,b as f,f as u,s as b,D as ee,C as ve,E as he,F as fe,G as me,H as le,J as oe,g as Z,K as ge,L as ke,M as we,N as j,l as F,O as xe,Q as ne,S as Se,r as _e,T as M,U as de,V as Ce,X as Te}from"./bootstrapGame-CucHCcTd.js";import{p as c}from"./index-wsPzZpwu.js";import{a as ae,b as Ee,d as K,e as _,f as I,o as Q,g as U,h as X,i as Be,j as re,k as Le,l as Re,m as Y,n as De,p as te,q as Fe}from"./telegramShare-_SyMSZZP.js";function w(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ve(t,a,i,o){const n=c.isRewardedAvailable();t.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${m("manager","hero")} ${m("ruble","hero")}</div>
      <div class="modal-title">${e("offlineTitle")}</div>
      <div class="modal-desc">${e("offlineDesc")}</div>
      <div class="modal-big-amount">+${k(a)}</div>
      <div class="modal-actions">
        ${n?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${f("video","sm")} ${e("collectDoubleAd")} (+${k(a*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${f("ruble","md")} ${e("collectNormal")} (+${k(a)})
        </button>
      </div>
    </div>
  `,h=>{let s=!1;const y=Array.from(h.querySelectorAll("button")),d=p=>{y.forEach(r=>{r.disabled=p})};h.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{s||u.pendingOfflineCoins<=0||(s=!0,d(!0),u.claimOfflineCoins(1),b.playCoins(),t.close(),i())}),h.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(s||u.pendingOfflineCoins<=0)return;s=!0,d(!0);const p=await c.showRewardedVideo();if(h.isConnected){if(u.pendingOfflineCoins<=0){t.close();return}p?(u.claimOfflineCoins(2),b.playRarityFanfare("epic"),t.close(),i()):(s=!1,d(!1),o?.(e("adUnavailable")))}})},{dismissible:!1})}function se(t){const a="#2B1B12",i="#FFF394",o="#FFE44D",n="#FFAD14",h="#DF8708",s="#FFFDF6",y=(r,$,l,v,g=!1)=>{const B=l*.72,L=v?Math.max(2,l*.14):Math.max(1.8,l*.12),R=g?n:o,D=g?"#EA930C":n,S=l/16,A=v?`<path d="M${(r+3.4*S).toFixed(1)} ${($-3*S).toFixed(1)} A${(4.4*S).toFixed(1)} ${(4.4*S).toFixed(1)} 0 1 0 ${(r+3.4*S).toFixed(1)} ${($+3*S).toFixed(1)} M${r.toFixed(1)} ${($-5.8*S).toFixed(1)} V${($+5.8*S).toFixed(1)}" fill="none" stroke="${a}" stroke-width="${(2.3*S).toFixed(1)}"/>`:"";return`
      <circle cx="${r}" cy="${($+L).toFixed(1)}" r="${l}" fill="${h}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${r}" cy="${$}" r="${l}" fill="${R}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${r}" cy="${$}" r="${B.toFixed(1)}" fill="${D}"/>
      <path d="M${(r-l*.62).toFixed(1)} ${($-l*.34).toFixed(1)} A${(l*.72).toFixed(1)} ${(l*.72).toFixed(1)} 0 0 1 ${(r+l*.25).toFixed(1)} ${($-l*.68).toFixed(1)}" fill="none" stroke="${s}" stroke-width="2.2" opacity="0.88"/>
      ${A}
    `},d=(r,$,l,v,g,B=!1)=>{const L=(r-l).toFixed(1),R=(r+l).toFixed(1),D=($+g).toFixed(1),S=$.toFixed(1),A=`M${L} ${S} V${D} A${l} ${v} 0 0 0 ${R} ${D} V${S} Z`,P=`M${(r+l*.25).toFixed(1)} ${S} V${($+g+v*.968).toFixed(1)} A${l} ${v} 0 0 0 ${R} ${D} V${S} Z`,q=`M${(r-l*.68).toFixed(1)} ${($+v*.62).toFixed(1)} V${($+g+v*.62).toFixed(1)}`,O=B?`
        <ellipse cx="${r}" cy="${S}" rx="${(l*.64).toFixed(1)}" ry="${(v*.56).toFixed(1)}" fill="${n}"/>
        <path d="M${(r-l*.56).toFixed(1)} ${($-v*.2).toFixed(1)} Q${r} ${($-v*.78).toFixed(1)} ${(r+l*.44).toFixed(1)} ${($-v*.26).toFixed(1)}" fill="none" stroke="${s}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${A}" fill="${n}"/>
      <path d="${P}" fill="${h}" opacity="0.72"/>
      <path d="${q}" stroke="${i}" stroke-width="3" opacity="0.7"/>
      <path d="${A}" fill="none" stroke="${a}" stroke-width="2.4"/>
      <ellipse cx="${r}" cy="${S}" rx="${l}" ry="${v}" fill="${o}" stroke="${a}" stroke-width="2.4"/>
      ${O}
    `};let p="";switch(t){case 1:p=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${y(32,27,17,!0,!1)}
      `;break;case 2:p=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${y(40.5,23,13.5,!1,!0)}
        ${y(23.5,30,15.2,!0,!1)}
      `;break;case 3:p=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${d(32,37.5,16,6.2,5.5,!1)}
        ${d(33.2,29.5,16,6.2,5.5,!1)}
        ${d(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:p=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${d(41,38.5,13,5.1,4.8,!1)}
        ${d(41.8,31.5,13,5.1,4.8,!1)}
        ${d(40.5,24.5,13,5.1,4.8,!1)}
        ${d(41.2,17.5,13,5.1,4.8,!0)}
        ${d(22.5,40,12.8,5,4.8,!1)}
        ${d(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:p=`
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
        <circle cx="32" cy="33.5" r="8.5" fill="${o}" stroke="${a}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${n}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${a}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${d(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:p=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${n}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${n}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${a}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${a}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${n}" stroke="${a}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${n}" stroke="${a}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${o}" stroke="${a}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${s}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${o}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${o}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${a}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${a}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${o}" stroke="${a}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${a}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${a}" stroke-width="1.7"/>
      `;break;default:return p=`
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
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${p}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${p}</g></svg>`}function ie(){const t=new Date,a=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1,0,0,0),i=Math.max(0,Math.floor((a.getTime()-t.getTime())/1e3)),o=String(Math.floor(i/3600)).padStart(2,"0"),n=String(Math.floor(i%3600/60)).padStart(2,"0"),h=String(i%60).padStart(2,"0");return`${o}:${n}:${h}`}function Ae(t,a,i,o,n){const h=u.canClaimDaily(),s=u.data.dailyStreak%ee.length,y=h?s:-1,d=ee.map((x,E)=>ve(E,u.data)),p=d[s],r=he(),$=fe(),l=me(),v=le(),g=Z[v.topRarity],B=!!n,L=B?oe():0,R=x=>h?x<s:s===0?!0:x<s,D=(x,E)=>{const V=R(E),H=E===y;return`
      <div
        class="daily-cell ${V?"claimed":""} ${H?"today":""}"
        ${H?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          ${V?f("check","xs"):""}
          <span>${H?e("dailyTodayTag"):`${e("dayLabel")} ${x.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${se(x.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${k(x.coins)}</div>
          <div class="daily-xray-chip">${f("xray","xs")} <span>+${x.xrayCharges}</span></div>
        </div>
      </div>
    `},S=d.slice(0,6).map(D).join(""),A=d[6],P=R(6),q=y===6,O=`
    <div
      class="daily-cell day7 ${P?"claimed":""} ${q?"today":""}"
      ${q?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${se(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${P?`${f("check","xs")} `:""}${e("dayLabel")} 7</span>
          ${q?`<span class="daily-grand-pill">${e("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${k(A.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${f("xray","xs")} +${A.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${f("parcel","xs")} ${e("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${m("gift","lg")} ${e("dailyTitle")}</div>
        <div class="daily-subtitle">${e("dailySubtitle")}</div>
      </div>
      <div class="modal-scroll-body daily-body">
      <div class="daily-grid">
        ${S}
        ${O}
      </div>
      ${o||$?`
            <div class="daily-challenge-card">
              <div class="shop-icon">${m("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${e("dailyBoxTitle")} #${$?$.num:r}</span>
                  ${$?`<span class="shop-active-pill" style="--pill-accent:#23A858">${k($.totalValue)}</span>`:""}
                  ${l.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${e("dailyBoxStreakBadge")} ${l.current}${e("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">
                  ${$?j($.rarities):e("dailyBoxDesc")}
                </div>
                <div class="daily-challenge-meta">
                  ${$?`${e("dailyBoxTomorrowHint")} #${v.num}: <b style="color:${g.color}">${F(g.name)}</b>`:`${e("dailyBoxStreakReward")}: <span style="white-space:nowrap">${ge}${e("dayShortSuffix")} = +${ke} ${f("xray","xs")}</span>`}
                </div>
              </div>
              ${$?`<button class="btn btn-tg-share" type="button" data-act="daily-box-share">${f("share","sm")} ${e("duelShareBtn")}</button>`:`<button class="btn btn-tg-home" type="button" data-act="daily-box-open">${e("dailyBoxOpenBtn")}</button>`}
            </div>
          `:""}
      ${B?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${m("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${e("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${L}/${we}</span>
                </div>
                <div class="daily-challenge-desc">
                  ${L>0?e("duelCardDesc"):e("duelCardEmpty")}
                </div>
              </div>
              <button class="btn btn-tg-share" type="button" data-act="friend-duel-open" ${L<=0?"disabled":""}>
                ${e("duelCardBtn")}
              </button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${h?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${f("check","md")} ${e("claimBtn")} ${k(p.coins)}
              </button>
              ${c.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${f("video","sm")} ${e("collectDoubleAd")} (${k(p.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${f("check","xs")} <span>${e("claimedToday")}</span></div>
                <div class="daily-countdown-row">
                  <span>${e("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${ie()}</b>
                </div>
              </div>
            `}
        ${c.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${f("clock","sm")} ${e("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
    </div>
  `,x=>{let E=!1;const V=Array.from(x.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),H=C=>{V.forEach(T=>{T.disabled=C})},J=C=>{const T=u.claimDaily(C);T&&(i(`+${k(T.coins)} • +${T.xrayCharges} ${e("xrayScan")}`),t.close(),T.freeGolden&&a())};x.querySelectorAll('[data-act="claim"]').forEach(C=>{const T=()=>{E||(E=!0,H(!0),J(1))};C.addEventListener("click",T),C.tagName!=="BUTTON"&&C.addEventListener("keydown",W=>{(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),T())})}),x.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(E)return;E=!0,H(!0);const C=await c.showRewardedVideo();if(!x.isConnected){if(C){const T=u.claimDaily(2);T&&(i(`+${k(T.coins)} • +${T.xrayCharges} ${e("xrayScan")}`),T.freeGolden&&a())}return}C?J(2):(E=!1,H(!1),i(e("adUnavailable")))}),x.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{E||(b.playClick(),t.close(),o?.())}),x.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{$&&(b.playClick(),ce($,i))}),x.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{E||L<=0||(b.playClick(),t.close(),n?.())});const N=x.querySelector('[data-act="tg-remind"]');N?.addEventListener("click",async()=>{if(E)return;N.disabled=!0,b.playClick();const C=await c.requestBotReminders();x.isConnected&&(C?(u.refillXray(1),b.playUpgrade(),c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_modal",location_id:u.data.currentLocation}),i(e("tgRemindEnabledToast")),N.remove()):N.disabled=!1)}),x.querySelectorAll('[data-act="close"]').forEach(C=>{C.addEventListener("click",()=>{b.playClick(),t.close()})});const G=x.querySelector('[data-role="daily-timer"]');if(G){const C=window.setInterval(()=>{if(!G.isConnected){window.clearInterval(C);return}if(u.canClaimDaily()){window.clearInterval(C),Ae(t,a,i,o,n);return}G.textContent=ie()},1e3)}})}function ce(t,a){const i=k(t.totalValue),o=ne(M(),t,i);{const n=t.totalValue>0?de(`d${t.num}`,t.totalValue):Le;X(o,n),c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),a(`+${_} ${e("xrayScan")}!`));return}}function He(t,a){const i=k(t.totalValue),o=Te(M(),t,i);{const n=de(t.seed,Math.max(1,t.totalValue));X(o,n),c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),a(`+${_} ${e("xrayScan")}!`));return}}function Ne(t,a,i){const o=k(a.totalValue),n=j(a.rarities),h=K(),s=le(a.date),y=Z[s.topRarity];t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="web-demo-icon">${m("trophy","xl")}</div>
      <div class="modal-title">${e("dailyBoxDoneTitle")} #${a.num}</div>
      <div class="daily-streak-pill">
        ${e("dailyBoxStreakBadge")}: <b>${a.streak}${e("dayShortSuffix")}</b>${a.streakRewardXray>0?` · +${a.streakRewardXray} ${f("xray","xs")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${w(a.rarities.join(", "))}">${n}</div>
      <div class="daily-result-total">${o}</div>
      <div class="daily-tomorrow-pill">
        ${e("dailyBoxTomorrowHint")} #${s.num}: <b style="color:${y.color}">${F(y.name)}</b>
      </div>
      <div class="daily-result-sub">${e("dailyBoxResultSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${f("share","sm")} ${`${e("duelShareBtn")}${I()?` (+${_} ${e("xrayScan")})`:""}`}
        </button>
        ${h?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${f("sparkle","sm")} ${e("tgStoryTitle")}
              </button>`:""}
        ${c.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${f("clock","sm")} ${e("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,d=>{d.querySelector('[data-act="share-daily"]')?.addEventListener("click",()=>{b.playClick(),ce(a,i)});{d.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{b.playClick();const r=ne(M(),a,o).replace(/\n/g," | ");Q(r,e("tgStoryWidgetName"))&&(c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${a.num}`,location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),i(`+${_} ${e("xrayScan")}!`)))});const p=d.querySelector('[data-act="tg-remind"]');p?.addEventListener("click",async()=>{p.disabled=!0,b.playClick();const r=await c.requestBotReminders();d.isConnected&&(r?(u.refillXray(1),b.playUpgrade(),c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_result",location_id:u.data.currentLocation}),i(e("tgRemindEnabledToast")),p.remove()):p.disabled=!1)})}d.querySelectorAll('[data-act="close"]').forEach(p=>{p.addEventListener("click",()=>{b.playClick(),t.close()})})})}function Xe(t,a,i){const o=a.dailyNum?`${e("dailyBoxTitle")} #${a.dailyNum}`:xe(a.seed);t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="web-demo-icon">${m("trophy","xl")}</div>
      <div class="modal-title">${e("duelInviteTitle")}</div>
      <div class="daily-streak-pill">${w(o)}</div>
      <div class="daily-result-sub" style="margin-bottom:8px">${e("duelInviteTarget")}</div>
      <div class="daily-result-total">${k(a.targetScore)}</div>
      <div class="daily-result-sub">${e("duelInviteSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${f("parcel","md")} ${e("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,n=>{n.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{b.playClick(),t.close(),i()}),n.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{b.playClick(),t.close()})})})}function Oe(t,a,i,o){const n=j(a.rarities),h=a.outcome==="win"?e("duelResultWinTitle"):a.outcome==="tie"?e("duelResultTieTitle"):a.outcome==="loss"?e("duelResultLossTitle"):e("duelResultNewTitle"),s=oe()>0,y=a.diff>0?"+":"",d=a.outcome==="win"?"is-win":a.outcome==="loss"?"is-loss":"";t.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="web-demo-icon">${m("trophy","xl")}</div>
      <div class="modal-title">${h}</div>
      <div class="daily-streak-pill">
        ${w(a.label)}${a.outcome==="win"?` · ${e("duelResultWinBonus")} +${Se} ${e("xrayScan")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${w(a.rarities.join(", "))}">${n}</div>
      ${a.targetScore>0?`
            <div class="duel-score-grid">
              <div class="duel-score-box ${a.outcome==="win"?"is-win":""}">
                <div class="duel-score-label">${e("duelResultYou")}</div>
                <div class="duel-score-val">${k(a.totalValue)}</div>
              </div>
              <div class="duel-score-box ${a.outcome==="loss"?"is-win":""}">
                <div class="duel-score-label">${e("duelResultFriend")}</div>
                <div class="duel-score-val">${k(a.targetScore)}</div>
              </div>
            </div>
            <div class="duel-diff-pill ${d}">${y}${k(a.diff)}</div>
          `:`
            <div class="daily-result-total">${k(a.totalValue)}</div>
            <div class="daily-result-sub">${e("duelResultNewSub")}</div>
          `}
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${f("share","sm")} ${`${e("duelShareBtn")}${I()?` (+${_} ${e("xrayScan")})`:""}`}
        </button>
        ${s?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${e("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,p=>{p.querySelector('[data-act="share-duel"]')?.addEventListener("click",()=>{b.playClick(),He(a,o)}),p.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{b.playClick(),t.close(),i()}),p.querySelectorAll('[data-act="close"]').forEach(r=>{r.addEventListener("click",()=>{b.playClick(),t.close()})})})}async function Ge(t){let a=null,i=null;const o=async()=>{await c.submitWealthScore(u.data.totalEarned,!0);const n=await c.getWealthLeaderboard();if(!a||!a.isConnected)return;const h=n.length===0?`<div class="modal-hint">${e("leaderboardEmpty")}</div>`:n.map((s,y)=>{const d=s.isPlayer&&s.name==="YOU"?e("playerYou"):s.name||e("playerGuest"),p=w(d),r=y>0?n[y-1].rank:0,$=r>0&&s.rank>r+1?'<div class="lb-divider">• • •</div>':"",l=s.rank===1?" rank-1":s.rank===2?" rank-2":s.rank===3?" rank-3":"";return`${$}
            <div class="lb-row${l}${s.isPlayer?" me":""}">
              <span class="lb-rank">#${s.rank}</span>
              <span class="lb-name">${p}</span>
              <span class="lb-score">${k(s.score)}</span>
            </div>
          `}).join("");if(a.innerHTML=h,i&&i.isConnected)if(c.canSignIn()){i.style.display="flex",i.innerHTML=`
          <div class="modal-hint">${e("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${e("signInBtn")}</button>
        `;const s=i.querySelector('[data-act="sign-in"]');s?.addEventListener("click",async()=>{s.disabled=!0,b.playClick();const y=await c.signIn();!a||!a.isConnected||(y?(a.innerHTML='<div class="modal-hint">…</div>',await o()):s.disabled=!1)})}else i.style.display="none",i.innerHTML=""};t.open(`
    <div class="modal-card modal-wide" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="modal-title">${m("trophy","lg")} ${e("leaderboardTitle")}</div>
      <div class="lb-self-worth">${e("netWorth")}: <b>${k(u.data.totalEarned)}</b></div>
      <div class="lb-list"><div class="modal-hint">…</div></div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,n=>{a=n.querySelector(".lb-list"),i=n.querySelector(".lb-signin-box"),n.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{b.playClick(),t.close()})})}),await o()}const Me="lpe_tg_task_done_day_v1";let ue=!1;function Ue(){return new Date().toISOString().slice(0,10)}function pe(){if(typeof window>"u")return!1;const a=window.Telegram?.WebApp?.initDataUnsafe?.user,i=a?.id!==void 0&&a?.id!==null?String(a.id):"",o=(a?.username||"").trim().replace(/^@/,"").toLowerCase();return i==="629799294"||o==="danyaaguy"}function z(){return{blockId:"task-64118".trim(),debug:!1}}function ye(t=!1){const{blockId:a,debug:i}=z();if(t||ue||!a||typeof window>"u"||pe()||typeof customElements>"u"||!customElements.get("adsgram-task"))return!1;const o=window.Telegram?.WebApp;return!!(o&&(o.initData||o.platform&&o.platform!=="unknown"))||i}function $e(){const{blockId:t}=z();return`
    <div class="shop-task-wrap" data-role="adsgram-task-wrap">
      <adsgram-task
        data-block-id="${w(t)}"
        
        class="adsgram-task-card"
      >
        <span slot="reward" class="adsgram-task-reward">${w(e("shopTaskRewardGolden"))}</span>
        <div slot="button" class="btn btn-ad adsgram-task-btn">${w(e("shopTaskGo"))}</div>
        <div slot="claim" class="btn btn-primary adsgram-task-btn">${w(e("shopTaskClaim"))}</div>
        <div slot="done" class="btn btn-secondary adsgram-task-btn">${w(e("shopTaskDone"))}</div>
      </adsgram-task>
    </div>
  `}function be(t,a){const i=t.querySelector('[data-role="adsgram-task-wrap"]'),o=i?.querySelector("adsgram-task");if(!i||!o)return;const{blockId:n}=z();let h=0;const s=()=>{ue=!0;const y=i.closest('[data-role="adsgram-task-section"]');y?y.remove():i.remove(),a.onUnavailable?.(),a.onUpdated()};o.addEventListener("reward",()=>{const y=Date.now();if(!(y-h<1500)){h=y;try{localStorage.setItem(Me,Ue())}catch{}u.queueGoldenCrate(1),b.playRarityFanfare("legendary"),c.haptic("success"),c.trackEvent("ad_task_reward",{block_id:n,source:a.source,reward:"golden_crate"}),a.onToast(`${e("shopTaskToast")}: ${e("goldenShort")}!`),a.onUpdated(),a.onRewarded?.(),a.onGoldenGranted?.()}}),o.addEventListener("onBannerNotFound",s),o.addEventListener("bannerNotFound",s),o.addEventListener("onError",s),o.addEventListener("error",s),o.addEventListener("tooLongSession",s)}function We(t,a){const i=(s,y,d,p,r)=>{if(!c.isProductVisibleInShop(s))return"";const $=c.hasPurchase(s),l=c.getProductPriceInfo(s),v=l?.currencyIconUrl&&l.value?`<span class="iap-price-val">${w(l.value)}</span><img class="iap-currency-ico" src="${w(l.currencyIconUrl)}" alt="${w(l.currencyCode||"")}" width="19" height="19" decoding="async" />`:w(l?.label||c.getProductPrice(s)),g=!$&&r?.badge?`<span class="shop-bundle-pill">${w(r.badge)}</span>`:"";return`
      <div class="shop-row ${r?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${r?.featured?"is-bundle":""}">${m(y,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${d}</b>
            ${g}
          </div>
          <div class="shop-desc">${p}</div>
        </div>
        <button class="btn ${$?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${s}" ${$?"disabled":""}>
          ${$?`${f("check","sm")} ${e("purchased")}`:v}
        </button>
      </div>
    `};let o=!1,n=!1;const h=()=>{c.hasPurchase("unlimited_xray")||`${m("battery","xl")}${e("xrayScan")}${e("xrayRefillDesc")}${f("video","sm")}`;const y=Ce(u.data);y>0&&`${Math.floor(y/60)}${String(y%60).padStart(2,"0")}`;const d=[i("pack_boost","xray",e("iapPackBoostTitle"),e("iapPackBoostDesc"),{badge:e("iapPackBoostBadge")}),i("pack_golden","gift",e("iapPackGoldenTitle"),e("iapPackGoldenDesc"),{featured:!0,badge:e("iapPackGoldenBadge")})].filter(Boolean).join(""),p=[i("tycoon_bundle","crown",e("iapTycoonBundleTitle"),e("iapTycoonBundleDesc"),{featured:!0,badge:e("iapBundleBadge")}),i("no_ads","noAds",e("iapNoAdsTitle"),e("iapNoAdsDesc")),i("vip_pass","star",e("iapVipPassTitle"),e("iapVipPassDesc")),i("master_pass","polisher",e("iapMasterPassTitle"),e("iapMasterPassDesc")),i("unlimited_xray","xray",e("iapXrayTitle"),e("iapXrayDesc"))].filter(Boolean).join("");c.isRewardedAvailable();const r=I(),$=`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${m("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgShareInviteTitle")}</b>
              ${r?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${_} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${r?e("tgShareInviteDescBonus"):e("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${f("share","sm")} ${e("tgShareBtn")}</button>
        </div>
        `,l=K()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${m("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgStoryTitle")}</b>
              ${r?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${_} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${r?e("tgStoryDescBonus"):e("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${f("sparkle","sm")} ${e("tgStoryBtn")}</button>
        </div>
        `:"",v=!Re(),g=!o&&ae()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${m("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgHomeTitle")}</b>
              ${v?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${Y} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${v?e("tgHomeDescBonus"):e("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${f("star","sm")} ${e("tgHomeBtn")}</button>
        </div>
        `:"",B="",L="",R=ye(n)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${m("gift","sm")} ${e("shopSecFreeTask")}</div>
        <div class="shop-list">${$e()}</div>
      </div>
      `:"",D=$||l||g||L?`
      <div class="shop-section-label">${m("gift","sm")} ${e("shopSecBonuses")}</div>
      <div class="shop-list">
        ${L}
        ${g}
        ${$}
        ${l}
        ${B}
      </div>
      `:"";return`
      ${R}
      ${d?`
            <div class="shop-section-label">${m("sparkle","sm")} ${e("shopSecQuickPacks")}</div>
            <div class="shop-list">${d}</div>
          `:""}
      ${p?`
            <div class="shop-section-label">${m("crown","sm")} ${e("shopSecPremium")}</div>
            <div class="shop-list">${p}</div>
          `:""}
      ${D}
    `};t.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${m("shop","lg")} ${e("shopTitle")}</div>
      </div>
      <div class="modal-scroll-body shop-scroll">
      <div class="shop-body" data-role="shop-body">${h()}</div>
      ${`<div class="shop-legal-links">
              <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
              <span aria-hidden="true">&bull;</span>
              <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
            </div>
            ${pe()?`<div class="shop-dev-bar">
                    <button class="shop-dev-reset-btn" type="button" data-act="dev-reset">Сбросить прогресс (Dev)</button>
                  </div>`:""}`}
      </div>
    </div>
  `,s=>{let y=!1;const d=s.querySelector('[data-role="shop-body"]'),p=()=>{d&&(d.innerHTML=h(),$())},r=l=>{y=l,s.querySelectorAll(".shop-body button").forEach(v=>{v.dataset.buy?v.disabled=l||c.hasPurchase(v.dataset.buy):v.disabled=l})},$=()=>{d&&(d.querySelectorAll("[data-buy]").forEach(l=>{l.addEventListener("click",async()=>{if(y)return;const v=l.dataset.buy;r(!0),await c.buyProduct(v)?v==="pack_boost"?(u.refillXray(8),u.activateHappyHour(10*6e4),b.playRarityFanfare("epic"),c.haptic("success"),a.onToast(`+8 ${e("xrayScan")} • ${e("shopHappyHourTitle")} +25%!`),a.onUpdated(),s.isConnected&&(y=!1,p())):v==="pack_golden"?(u.refillXray(10),u.activateHappyHour(15*6e4),u.queueGoldenCrate(1),b.playRarityFanfare("legendary"),c.haptic("success"),a.onToast(`${e("goldenShort")} + 10 ${e("xrayScan")} • ${e("shopHappyHourTitle")}!`),a.onUpdated(),s.isConnected&&t.close(),a.onGoldenGranted?.()):(u.onIapPurchased(),b.playRarityFanfare("legendary"),a.onToast(`${e("purchased")}!`),a.onUpdated(),s.isConnected&&t.close()):s.isConnected&&r(!1)})}),be(d,{source:"shop",onUnavailable:()=>{n=!0},onRewarded:()=>{s.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}),d.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{y||(b.playClick(),X(Fe(M())),c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),a.onToast(`+${_} ${e("xrayScan")}!`),a.onUpdated(),p()))}),d.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{y||(b.playClick(),Q(re(M()),e("tgStoryWidgetName"))&&(c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),a.onToast(`+${_} ${e("xrayScan")}!`),a.onUpdated(),p())))}),d.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(y)return;b.playClick(),De(()=>{o=!0,c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:u.data.currentLocation}),te()&&(u.refillXray(Y),b.playUpgrade(),a.onToast(e("tgHomeAddedToast")),a.onUpdated()),s.isConnected&&p()})&&c.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:u.data.currentLocation})}),d.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(y)return;r(!0),await c.showRewardedVideo()?(u.refillXray(3),b.playUpgrade(),a.onToast(`+3 ${e("xrayScan")}`),a.onUpdated(),s.isConnected&&t.close()):s.isConnected&&(a.onToast(e("adUnavailable")),r(!1))}),d.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(y)return;r(!0),await c.showRewardedVideo()?(u.activateHappyHour(),b.playRarityFanfare("epic"),a.onToast(`${e("shopHappyHourTitle")} +25%!`),a.onUpdated(),s.isConnected&&(y=!1,p())):s.isConnected&&(a.onToast(e("adUnavailable")),r(!1))}))};$(),s.querySelectorAll('[data-act="close"]').forEach(l=>{l.addEventListener("click",()=>{b.playClick(),t.close()})});{ae()&&Ee(v=>{(v==="unsupported"||v==="added")&&(o=!0,v==="added"&&te()&&(u.refillXray(Y),b.playUpgrade(),a.onToast(e("tgHomeAddedToast")),a.onUpdated()),s.isConnected&&p())}),s.querySelectorAll("[data-legal]").forEach(v=>{v.addEventListener("click",g=>{const B=window.Telegram?.WebApp;typeof B?.openLink=="function"&&(g.preventDefault(),B.openLink(v.href))})});const l=s.querySelector('[data-act="dev-reset"]');if(l){let v=!1,g=null;l.addEventListener("click",async()=>{if(!y){if(b.playClick(),!v){v=!0,l.classList.add("is-armed"),l.textContent="Точно сбросить? Нажми ещё раз",g!==null&&window.clearTimeout(g),g=window.setTimeout(()=>{v=!1,l.isConnected&&(l.classList.remove("is-armed"),l.textContent="Сбросить прогресс (Dev)")},5e3);return}g!==null&&window.clearTimeout(g),r(!0),l.disabled=!0,l.textContent="Сбрасываю...",await u.resetProgressForDev(),window.location.reload()}})}}})}function Ye(t,a){const i=c.isProductVisibleInShop("pack_boost")&&!c.hasPurchase("pack_boost"),o=ye(!1);if(!i&&!o)return!1;const n=c.getProductPriceInfo("pack_boost"),h=n?.currencyIconUrl&&n.value?`<span class="iap-price-val">${w(n.value)}</span><img class="iap-currency-ico" src="${w(n.currencyIconUrl)}" alt="${w(n.currencyCode||"")}" width="19" height="19" decoding="async" />`:w(n?.label||c.getProductPrice("pack_boost")),s=i?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${m("xray","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${e("iapPackBoostTitle")}</b>
            <span class="shop-bundle-pill">${w(e("starterOfferBadge"))}</span>
          </div>
          <div class="shop-desc">${e("iapPackBoostDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${h}
        </button>
      </div>
    `:"",y=o?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${i?`<div class="starter-offer-or">${w(e("starterOfferOrFree"))}</div>`:""}
        ${$e()}
      </div>
    `:"";return c.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${i?"iap":"noiap"}_${o?"task":"notask"}`,location_id:u.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>
      <div class="modal-title">${m("sparkle","lg")} ${e("starterOfferTitle")}</div>
      <div class="starter-offer-sub">${e("starterOfferSub")}</div>
      ${s}
      ${y}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
    </div>
  `,d=>{let p=!1;const r=d.querySelector('[data-act="buy-starter"]');r?.addEventListener("click",async()=>{if(p)return;p=!0,r.disabled=!0,await c.buyProduct("pack_boost")?(u.refillXray(8),u.activateHappyHour(10*6e4),b.playRarityFanfare("epic"),c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:"pack_boost",location_id:u.data.currentLocation}),a.onToast(`+8 ${e("xrayScan")} • ${e("shopHappyHourTitle")} +25%!`),a.onUpdated(),d.isConnected&&t.close()):d.isConnected&&(p=!1,r.disabled=!1)}),be(d,{source:"starter_offer",onUnavailable:()=>{!i&&d.isConnected&&t.close()},onRewarded:()=>{d.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}),d.querySelectorAll('[data-act="close"]').forEach($=>{$.addEventListener("click",()=>{p||(b.playClick(),t.close())})})}),!0}function Ze(t,a,i,o){const n=Z[a.rarity],h=a.rarity==="common"?"museumHintCommon":a.rarity==="rare"||a.rarity==="epic"?"museumHintMid":"museumHintHigh",s=e("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${n.color}; --rar-glow:${n.glow}; --hall-color:${i.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${m("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${m(i.icon,"sm")}
        <span>${F(i.name)}</span>
      </div>

      <div class="exhibit-stage ${o?"is-owned":"is-locked"} ${a.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${_e(a,{size:118})}</div>
      </div>

      <div class="exhibit-title">${o?F(a.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${n.darkText?"rar-dark":""}" style="background:${n.color}">${F(n.name)}</span>
      </div>

      ${o?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${e("estValue")}: <b>${k(a.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${s}</div>
            </div>
            ${K()?`<div class="exhibit-share-row">
                      <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                        ${f("share","sm")} ${e("tgShareBtn")}${I()?` +${_}`:""}
                      </button>
                      <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                        ${f("sparkle","sm")} ${e("tgStoryBtn")}
                      </button>
                    </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                      ${f("share","sm")} ${e("tgShareBtn")}${I()?` (+${_} ${e("xrayScan")})`:""}
                    </button>`}
          `:`<div class="exhibit-hint-box">${e(h)}</div>`}
    </div>
  `,y=>{if(o){const d=y.querySelector('[data-act="tg-share-exhibit"]'),p=y.querySelector('[data-act="tg-story-exhibit"]'),r=()=>{d&&(d.innerHTML=`${f("share","sm")} ${e("tgShareBtn")}`)};d?.addEventListener("click",()=>{b.playClick(),X(Be(M(),F(a.name),F(n.name),k(a.baseValue))),c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${a.rarity}`,location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),r())}),p?.addEventListener("click",()=>{b.playClick(),Q(re(M(),F(a.name),F(n.name),k(a.baseValue)),e("tgStoryWidgetName"))&&(c.haptic("success"),c.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${a.rarity}`,location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),r()))})}y.querySelectorAll('[data-act="close"]').forEach(d=>{d.addEventListener("click",()=>{b.playClick(),t.close()})})})}function je(t){}export{Ae as showDailyModal,Ne as showDailyParcelResultModal,Xe as showDuelInviteModal,Oe as showDuelResultModal,Ge as showLeaderboardModal,Ze as showMuseumExhibitModal,Ve as showOfflineModal,We as showShopModal,Ye as showStarterOfferModal,je as showWebDemoLimitModal};
