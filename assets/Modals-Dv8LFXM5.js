import{u as m,t as a,n as k,b as f,f as u,s as b,D as aa,C as va,E as ha,F as fa,G as ma,H as la,J as oa,g as Z,K as ga,L as ka,M as wa,N as j,l as F,O as xa,Q as da,S as Sa,r as _a,T as M,U as na,V as Ta,X as Ca}from"./bootstrapGame-CqERyNNn.js";import{p as r}from"./index-Q5q_1NPc.js";import{a as ea,b as Ea,d as K,e as _,f as I,o as Q,g as U,h as X,i as Ba,j as ra,k as La,l as Ra,m as G,n as Da,p as ta,q as Fa}from"./telegramShare-_SyMSZZP.js";function w(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Va(s,e,i,d){const n=r.isRewardedAvailable();s.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${m("manager","hero")} ${m("ruble","hero")}</div>
      <div class="modal-title">${a("offlineTitle")}</div>
      <div class="modal-desc">${a("offlineDesc")}</div>
      <div class="modal-big-amount">+${k(e)}</div>
      <div class="modal-actions">
        ${n?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${f("video","sm")} ${a("collectDoubleAd")} (+${k(e*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${f("ruble","md")} ${a("collectNormal")} (+${k(e)})
        </button>
      </div>
    </div>
  `,h=>{let t=!1;const y=Array.from(h.querySelectorAll("button")),o=p=>{y.forEach(c=>{c.disabled=p})};h.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{t||u.pendingOfflineCoins<=0||(t=!0,o(!0),u.claimOfflineCoins(1),b.playCoins(),s.close(),i())}),h.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(t||u.pendingOfflineCoins<=0)return;t=!0,o(!0);const p=await r.showRewardedVideo();if(h.isConnected){if(u.pendingOfflineCoins<=0){s.close();return}p?(u.claimOfflineCoins(2),b.playRarityFanfare("epic"),s.close(),i()):(t=!1,o(!1),d?.(a("adUnavailable")))}})},{dismissible:!1})}function sa(s){const e="#2B1B12",i="#FFF394",d="#FFE44D",n="#FFAD14",h="#DF8708",t="#FFFDF6",y=(c,$,l,v,g=!1)=>{const B=l*.72,L=v?Math.max(2,l*.14):Math.max(1.8,l*.12),R=g?n:d,D=g?"#EA930C":n,S=l/16,A=v?`<path d="M${(c+3.4*S).toFixed(1)} ${($-3*S).toFixed(1)} A${(4.4*S).toFixed(1)} ${(4.4*S).toFixed(1)} 0 1 0 ${(c+3.4*S).toFixed(1)} ${($+3*S).toFixed(1)} M${c.toFixed(1)} ${($-5.8*S).toFixed(1)} V${($+5.8*S).toFixed(1)}" fill="none" stroke="${e}" stroke-width="${(2.3*S).toFixed(1)}"/>`:"";return`
      <circle cx="${c}" cy="${($+L).toFixed(1)}" r="${l}" fill="${h}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${c}" cy="${$}" r="${l}" fill="${R}" stroke="${e}" stroke-width="2.5"/>
      <circle cx="${c}" cy="${$}" r="${B.toFixed(1)}" fill="${D}"/>
      <path d="M${(c-l*.62).toFixed(1)} ${($-l*.34).toFixed(1)} A${(l*.72).toFixed(1)} ${(l*.72).toFixed(1)} 0 0 1 ${(c+l*.25).toFixed(1)} ${($-l*.68).toFixed(1)}" fill="none" stroke="${t}" stroke-width="2.2" opacity="0.88"/>
      ${A}
    `},o=(c,$,l,v,g,B=!1)=>{const L=(c-l).toFixed(1),R=(c+l).toFixed(1),D=($+g).toFixed(1),S=$.toFixed(1),A=`M${L} ${S} V${D} A${l} ${v} 0 0 0 ${R} ${D} V${S} Z`,P=`M${(c+l*.25).toFixed(1)} ${S} V${($+g+v*.968).toFixed(1)} A${l} ${v} 0 0 0 ${R} ${D} V${S} Z`,q=`M${(c-l*.68).toFixed(1)} ${($+v*.62).toFixed(1)} V${($+g+v*.62).toFixed(1)}`,O=B?`
        <ellipse cx="${c}" cy="${S}" rx="${(l*.64).toFixed(1)}" ry="${(v*.56).toFixed(1)}" fill="${n}"/>
        <path d="M${(c-l*.56).toFixed(1)} ${($-v*.2).toFixed(1)} Q${c} ${($-v*.78).toFixed(1)} ${(c+l*.44).toFixed(1)} ${($-v*.26).toFixed(1)}" fill="none" stroke="${t}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${A}" fill="${n}"/>
      <path d="${P}" fill="${h}" opacity="0.72"/>
      <path d="${q}" stroke="${i}" stroke-width="3" opacity="0.7"/>
      <path d="${A}" fill="none" stroke="${e}" stroke-width="2.4"/>
      <ellipse cx="${c}" cy="${S}" rx="${l}" ry="${v}" fill="${d}" stroke="${e}" stroke-width="2.4"/>
      ${O}
    `};let p="";switch(s){case 1:p=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${y(32,27,17,!0,!1)}
      `;break;case 2:p=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${y(40.5,23,13.5,!1,!0)}
        ${y(23.5,30,15.2,!0,!1)}
      `;break;case 3:p=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${o(32,37.5,16,6.2,5.5,!1)}
        ${o(33.2,29.5,16,6.2,5.5,!1)}
        ${o(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:p=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${o(41,38.5,13,5.1,4.8,!1)}
        ${o(41.8,31.5,13,5.1,4.8,!1)}
        ${o(40.5,24.5,13,5.1,4.8,!1)}
        ${o(41.2,17.5,13,5.1,4.8,!0)}
        ${o(22.5,40,12.8,5,4.8,!1)}
        ${o(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:p=`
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
        <circle cx="32" cy="33.5" r="8.5" fill="${d}" stroke="${e}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${n}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${e}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${o(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:p=`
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
        <circle cx="32" cy="21.8" r="6.5" fill="${d}" stroke="${e}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${t}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${d}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${d}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${e}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${e}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${e}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${d}" stroke="${e}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${e}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${e}" stroke-width="1.7"/>
      `;break;default:return p=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${i}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${d}"/>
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
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${t}" stroke="${e}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${p}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${p}</g></svg>`}function ia(){const s=new Date,e=new Date(s.getFullYear(),s.getMonth(),s.getDate()+1,0,0,0),i=Math.max(0,Math.floor((e.getTime()-s.getTime())/1e3)),d=String(Math.floor(i/3600)).padStart(2,"0"),n=String(Math.floor(i%3600/60)).padStart(2,"0"),h=String(i%60).padStart(2,"0");return`${d}:${n}:${h}`}function Aa(s,e,i,d,n){const h=u.canClaimDaily(),t=u.data.dailyStreak%aa.length,y=h?t:-1,o=aa.map((x,E)=>va(E,u.data)),p=o[t],c=ha(),$=fa(),l=ma(),v=la(),g=Z[v.topRarity],B=!!n,L=B?oa():0,R=x=>h?x<t:t===0?!0:x<t,D=(x,E)=>{const V=R(E),H=E===y;return`
      <div
        class="daily-cell ${V?"claimed":""} ${H?"today":""}"
        ${H?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          ${V?f("check","xs"):""}
          <span>${H?a("dailyTodayTag"):`${a("dayLabel")} ${x.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${sa(x.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${k(x.coins)}</div>
          <div class="daily-xray-chip">${f("xray","xs")} <span>+${x.xrayCharges}</span></div>
        </div>
      </div>
    `},S=o.slice(0,6).map(D).join(""),A=o[6],P=R(6),q=y===6,O=`
    <div
      class="daily-cell day7 ${P?"claimed":""} ${q?"today":""}"
      ${q?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${sa(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${P?`${f("check","xs")} `:""}${a("dayLabel")} 7</span>
          ${q?`<span class="daily-grand-pill">${a("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${k(A.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${f("xray","xs")} +${A.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${f("parcel","xs")} ${a("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;s.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${m("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${m("gift","lg")} ${a("dailyTitle")}</div>
        <div class="daily-subtitle">${a("dailySubtitle")}</div>
      </div>
      <div class="modal-scroll-body daily-body">
      <div class="daily-grid">
        ${S}
        ${O}
      </div>
      ${d||$?`
            <div class="daily-challenge-card">
              <div class="shop-icon">${m("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("dailyBoxTitle")} #${$?$.num:c}</span>
                  ${$?`<span class="shop-active-pill" style="--pill-accent:#23A858">${k($.totalValue)}</span>`:""}
                  ${l.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${a("dailyBoxStreakBadge")} ${l.current}${a("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">
                  ${$?j($.rarities):a("dailyBoxDesc")}
                </div>
                <div class="daily-challenge-meta">
                  ${$?`${a("dailyBoxTomorrowHint")} #${v.num}: <b style="color:${g.color}">${F(g.name)}</b>`:`${a("dailyBoxStreakReward")}: <span style="white-space:nowrap">${ga}${a("dayShortSuffix")} = +${ka} ${f("xray","xs")}</span>`}
                </div>
              </div>
              ${$?`<button class="btn btn-tg-share" type="button" data-act="daily-box-share">${f("share","sm")} ${a("duelShareBtn")}</button>`:`<button class="btn btn-tg-home" type="button" data-act="daily-box-open">${a("dailyBoxOpenBtn")}</button>`}
            </div>
          `:""}
      ${B?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${m("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${L}/${wa}</span>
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
        ${h?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${f("check","md")} ${a("claimBtn")} ${k(p.coins)}
              </button>
              ${r.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${f("video","sm")} ${a("collectDoubleAd")} (${k(p.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${f("check","xs")} <span>${a("claimedToday")}</span></div>
                <div class="daily-countdown-row">
                  <span>${a("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${ia()}</b>
                </div>
              </div>
            `}
        ${r.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${f("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
    </div>
  `,x=>{let E=!1;const V=Array.from(x.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),H=T=>{V.forEach(C=>{C.disabled=T})},J=T=>{const C=u.claimDaily(T);C&&(i(`+${k(C.coins)} • +${C.xrayCharges} ${a("xrayScan")}`),s.close(),C.freeGolden&&e())};x.querySelectorAll('[data-act="claim"]').forEach(T=>{const C=()=>{E||(E=!0,H(!0),J(1))};T.addEventListener("click",C),T.tagName!=="BUTTON"&&T.addEventListener("keydown",Y=>{(Y.key==="Enter"||Y.key===" ")&&(Y.preventDefault(),C())})}),x.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(E)return;E=!0,H(!0);const T=await r.showRewardedVideo();if(!x.isConnected){if(T){const C=u.claimDaily(2);C&&(i(`+${k(C.coins)} • +${C.xrayCharges} ${a("xrayScan")}`),C.freeGolden&&e())}return}T?J(2):(E=!1,H(!1),i(a("adUnavailable")))}),x.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{E||(b.playClick(),s.close(),d?.())}),x.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{$&&(b.playClick(),ca($,i))}),x.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{E||L<=0||(b.playClick(),s.close(),n?.())});const N=x.querySelector('[data-act="tg-remind"]');N?.addEventListener("click",async()=>{if(E)return;N.disabled=!0,b.playClick();const T=await r.requestBotReminders();x.isConnected&&(T?(u.refillXray(1),b.playUpgrade(),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_modal",location_id:u.data.currentLocation}),i(a("tgRemindEnabledToast")),N.remove()):N.disabled=!1)}),x.querySelectorAll('[data-act="close"]').forEach(T=>{T.addEventListener("click",()=>{b.playClick(),s.close()})});const W=x.querySelector('[data-role="daily-timer"]');if(W){const T=window.setInterval(()=>{if(!W.isConnected){window.clearInterval(T);return}if(u.canClaimDaily()){window.clearInterval(T),Aa(s,e,i,d,n);return}W.textContent=ia()},1e3)}})}function ca(s,e){const i=k(s.totalValue),d=da(M(),s,i);{const n=s.totalValue>0?na(`d${s.num}`,s.totalValue):La;X(d,n),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${s.num}`,location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),e(`+${_} ${a("xrayScan")}!`));return}}function Ha(s,e){const i=k(s.totalValue),d=Ca(M(),s,i);{const n=na(s.seed,Math.max(1,s.totalValue));X(d,n),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${s.seed}`,location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),e(`+${_} ${a("xrayScan")}!`));return}}function Na(s,e,i){const d=k(e.totalValue),n=j(e.rarities),h=K(),t=la(e.date),y=Z[t.topRarity];s.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${m("close","sm")}</button>
      <div class="web-demo-icon">${m("trophy","xl")}</div>
      <div class="modal-title">${a("dailyBoxDoneTitle")} #${e.num}</div>
      <div class="daily-streak-pill">
        ${a("dailyBoxStreakBadge")}: <b>${e.streak}${a("dayShortSuffix")}</b>${e.streakRewardXray>0?` · +${e.streakRewardXray} ${f("xray","xs")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${w(e.rarities.join(", "))}">${n}</div>
      <div class="daily-result-total">${d}</div>
      <div class="daily-tomorrow-pill">
        ${a("dailyBoxTomorrowHint")} #${t.num}: <b style="color:${y.color}">${F(y.name)}</b>
      </div>
      <div class="daily-result-sub">${a("dailyBoxResultSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${f("share","sm")} ${`${a("duelShareBtn")}${I()?` (+${_} ${a("xrayScan")})`:""}`}
        </button>
        ${h?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${f("sparkle","sm")} ${a("tgStoryTitle")}
              </button>`:""}
        ${r.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${f("clock","sm")} ${a("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,o=>{o.querySelector('[data-act="share-daily"]')?.addEventListener("click",()=>{b.playClick(),ca(e,i)});{o.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{b.playClick();const c=da(M(),e,d).replace(/\n/g," | ");Q(c,a("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${e.num}`,location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),i(`+${_} ${a("xrayScan")}!`)))});const p=o.querySelector('[data-act="tg-remind"]');p?.addEventListener("click",async()=>{p.disabled=!0,b.playClick();const c=await r.requestBotReminders();o.isConnected&&(c?(u.refillXray(1),b.playUpgrade(),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_result",location_id:u.data.currentLocation}),i(a("tgRemindEnabledToast")),p.remove()):p.disabled=!1)})}o.querySelectorAll('[data-act="close"]').forEach(p=>{p.addEventListener("click",()=>{b.playClick(),s.close()})})})}function Xa(s,e,i){const d=e.dailyNum?`${a("dailyBoxTitle")} #${e.dailyNum}`:xa(e.seed);s.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${m("close","sm")}</button>
      <div class="web-demo-icon">${m("trophy","xl")}</div>
      <div class="modal-title">${a("duelInviteTitle")}</div>
      <div class="daily-streak-pill">${w(d)}</div>
      <div class="daily-result-sub" style="margin-bottom:8px">${a("duelInviteTarget")}</div>
      <div class="daily-result-total">${k(e.targetScore)}</div>
      <div class="daily-result-sub">${a("duelInviteSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${f("parcel","md")} ${a("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,n=>{n.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{b.playClick(),s.close(),i()}),n.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{b.playClick(),s.close()})})})}function Oa(s,e,i,d){const n=j(e.rarities),h=e.outcome==="win"?a("duelResultWinTitle"):e.outcome==="tie"?a("duelResultTieTitle"):e.outcome==="loss"?a("duelResultLossTitle"):a("duelResultNewTitle"),t=oa()>0,y=e.diff>0?"+":"",o=e.outcome==="win"?"is-win":e.outcome==="loss"?"is-loss":"";s.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${m("close","sm")}</button>
      <div class="web-demo-icon">${m("trophy","xl")}</div>
      <div class="modal-title">${h}</div>
      <div class="daily-streak-pill">
        ${w(e.label)}${e.outcome==="win"?` · ${a("duelResultWinBonus")} +${Sa} ${a("xrayScan")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${w(e.rarities.join(", "))}">${n}</div>
      ${e.targetScore>0?`
            <div class="duel-score-grid">
              <div class="duel-score-box ${e.outcome==="win"?"is-win":""}">
                <div class="duel-score-label">${a("duelResultYou")}</div>
                <div class="duel-score-val">${k(e.totalValue)}</div>
              </div>
              <div class="duel-score-box ${e.outcome==="loss"?"is-win":""}">
                <div class="duel-score-label">${a("duelResultFriend")}</div>
                <div class="duel-score-val">${k(e.targetScore)}</div>
              </div>
            </div>
            <div class="duel-diff-pill ${o}">${y}${k(e.diff)}</div>
          `:`
            <div class="daily-result-total">${k(e.totalValue)}</div>
            <div class="daily-result-sub">${a("duelResultNewSub")}</div>
          `}
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${f("share","sm")} ${`${a("duelShareBtn")}${I()?` (+${_} ${a("xrayScan")})`:""}`}
        </button>
        ${t?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${a("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,p=>{p.querySelector('[data-act="share-duel"]')?.addEventListener("click",()=>{b.playClick(),Ha(e,d)}),p.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{b.playClick(),s.close(),i()}),p.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{b.playClick(),s.close()})})})}async function Wa(s){let e=null,i=null;const d=async()=>{await r.submitWealthScore(u.data.totalEarned,!0);const n=await r.getWealthLeaderboard();if(!e||!e.isConnected)return;const h=n.length===0?`<div class="modal-hint">${a("leaderboardEmpty")}</div>`:n.map((t,y)=>{const o=t.isPlayer&&t.name==="YOU"?a("playerYou"):t.name||a("playerGuest"),p=w(o),c=y>0?n[y-1].rank:0,$=c>0&&t.rank>c+1?'<div class="lb-divider">• • •</div>':"",l=t.rank===1?" rank-1":t.rank===2?" rank-2":t.rank===3?" rank-3":"";return`${$}
            <div class="lb-row${l}${t.isPlayer?" me":""}">
              <span class="lb-rank">#${t.rank}</span>
              <span class="lb-name">${p}</span>
              <span class="lb-score">${k(t.score)}</span>
            </div>
          `}).join("");if(e.innerHTML=h,i&&i.isConnected)if(r.canSignIn()){i.style.display="flex",i.innerHTML=`
          <div class="modal-hint">${a("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${a("signInBtn")}</button>
        `;const t=i.querySelector('[data-act="sign-in"]');t?.addEventListener("click",async()=>{t.disabled=!0,b.playClick();const y=await r.signIn();!e||!e.isConnected||(y?(e.innerHTML='<div class="modal-hint">…</div>',await d()):t.disabled=!1)})}else i.style.display="none",i.innerHTML=""};s.open(`
    <div class="modal-card modal-wide" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${m("close","sm")}</button>
      <div class="modal-title">${m("trophy","lg")} ${a("leaderboardTitle")}</div>
      <div class="lb-self-worth">${a("netWorth")}: <b>${k(u.data.totalEarned)}</b></div>
      <div class="lb-list"><div class="modal-hint">…</div></div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,n=>{e=n.querySelector(".lb-list"),i=n.querySelector(".lb-signin-box"),n.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{b.playClick(),s.close()})})}),await d()}const Ma="lpe_tg_task_done_day_v1";let ua=!1;function Ua(){return new Date().toISOString().slice(0,10)}function pa(){if(typeof window>"u")return!1;const e=window.Telegram?.WebApp?.initDataUnsafe?.user,i=e?.id!==void 0&&e?.id!==null?String(e.id):"",d=(e?.username||"").trim().replace(/^@/,"").toLowerCase();return i==="629799294"||d==="danyaaguy"}function z(){return{blockId:"task-64118".trim(),debug:!1}}function ya(s=!1){const{blockId:e,debug:i}=z();if(s||ua||!e||typeof window>"u"||pa()||typeof customElements>"u"||!customElements.get("adsgram-task"))return!1;const d=window.Telegram?.WebApp;return!!(d&&(d.initData||d.platform&&d.platform!=="unknown"))||i}function $a(s){const{blockId:e}=z(),i=s?`${a("shopHappyHourTitle")} +25%`:a("shopTaskRewardXray");return`
    <div class="shop-task-wrap" data-role="adsgram-task-wrap">
      <adsgram-task
        data-block-id="${w(e)}"
        
        class="adsgram-task-card"
      >
        <span slot="reward" class="adsgram-task-reward">${w(i)}</span>
        <div slot="button" class="btn btn-ad adsgram-task-btn">${w(a("shopTaskGo"))}</div>
        <div slot="claim" class="btn btn-primary adsgram-task-btn">${w(a("shopTaskClaim"))}</div>
        <div slot="done" class="btn btn-secondary adsgram-task-btn">${w(a("shopTaskDone"))}</div>
      </adsgram-task>
    </div>
  `}function ba(s,e){const i=s.querySelector('[data-role="adsgram-task-wrap"]'),d=i?.querySelector("adsgram-task");if(!i||!d)return;const{blockId:n}=z();let h=0;const t=()=>{ua=!0;const y=i.closest('[data-role="adsgram-task-section"]');y?y.remove():i.remove(),e.onUnavailable?.(),e.onUpdated()};d.addEventListener("reward",()=>{const y=Date.now();if(y-h<1500)return;h=y;try{localStorage.setItem(Ma,Ua())}catch{}const o=r.hasPurchase("unlimited_xray")?`${a("shopHappyHourTitle")} +25%`:`+5 ${a("xrayScan")}`;r.hasPurchase("unlimited_xray")?u.activateHappyHour(5*6e4):u.refillXray(5),b.playRarityFanfare("epic"),r.haptic("success"),r.trackEvent("ad_task_reward",{block_id:n,source:e.source}),e.onToast(`${a("shopTaskToast")}: ${o}!`),e.onUpdated(),e.onRewarded?.()}),d.addEventListener("onBannerNotFound",t),d.addEventListener("bannerNotFound",t),d.addEventListener("onError",t),d.addEventListener("error",t),d.addEventListener("tooLongSession",t)}function Ya(s,e){const i=(t,y,o,p,c)=>{if(!r.isProductVisibleInShop(t))return"";const $=r.hasPurchase(t),l=r.getProductPriceInfo(t),v=l?.currencyIconUrl&&l.value?`<span class="iap-price-val">${w(l.value)}</span><img class="iap-currency-ico" src="${w(l.currencyIconUrl)}" alt="${w(l.currencyCode||"")}" width="19" height="19" decoding="async" />`:w(l?.label||r.getProductPrice(t)),g=!$&&c?.badge?`<span class="shop-bundle-pill">${w(c.badge)}</span>`:"";return`
      <div class="shop-row ${c?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${c?.featured?"is-bundle":""}">${m(y,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${o}</b>
            ${g}
          </div>
          <div class="shop-desc">${p}</div>
        </div>
        <button class="btn ${$?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${t}" ${$?"disabled":""}>
          ${$?`${f("check","sm")} ${a("purchased")}`:v}
        </button>
      </div>
    `};let d=!1,n=!1;const h=()=>{const t=r.hasPurchase("unlimited_xray");t||`${m("battery","xl")}${a("xrayScan")}${a("xrayRefillDesc")}${f("video","sm")}`;const y=Ta(u.data);y>0&&`${Math.floor(y/60)}${String(y%60).padStart(2,"0")}`;const o=[i("pack_boost","xray",a("iapPackBoostTitle"),a("iapPackBoostDesc"),{badge:a("iapPackBoostBadge")}),i("pack_golden","gift",a("iapPackGoldenTitle"),a("iapPackGoldenDesc"),{featured:!0,badge:a("iapPackGoldenBadge")})].filter(Boolean).join(""),p=[i("tycoon_bundle","crown",a("iapTycoonBundleTitle"),a("iapTycoonBundleDesc"),{featured:!0,badge:a("iapBundleBadge")}),i("no_ads","noAds",a("iapNoAdsTitle"),a("iapNoAdsDesc")),i("vip_pass","star",a("iapVipPassTitle"),a("iapVipPassDesc")),i("master_pass","polisher",a("iapMasterPassTitle"),a("iapMasterPassDesc")),i("unlimited_xray","xray",a("iapXrayTitle"),a("iapXrayDesc"))].filter(Boolean).join("");r.isRewardedAvailable();const c=I(),$=`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${m("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgShareInviteTitle")}</b>
              ${c?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${_} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${c?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${f("share","sm")} ${a("tgShareBtn")}</button>
        </div>
        `,l=K()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${m("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgStoryTitle")}</b>
              ${c?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${_} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${c?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${f("sparkle","sm")} ${a("tgStoryBtn")}</button>
        </div>
        `:"",v=!Ra(),g=!d&&ea()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${m("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${v?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${G} ${f("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${v?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${f("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",B="",L="",R=ya(n)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${m("gift","sm")} ${a("shopSecFreeTask")}</div>
        <div class="shop-list">${$a(t)}</div>
      </div>
      `:"",D=$||l||g||L?`
      <div class="shop-section-label">${m("gift","sm")} ${a("shopSecBonuses")}</div>
      <div class="shop-list">
        ${L}
        ${g}
        ${$}
        ${l}
        ${B}
      </div>
      `:"";return`
      ${R}
      ${o?`
            <div class="shop-section-label">${m("sparkle","sm")} ${a("shopSecQuickPacks")}</div>
            <div class="shop-list">${o}</div>
          `:""}
      ${p?`
            <div class="shop-section-label">${m("crown","sm")} ${a("shopSecPremium")}</div>
            <div class="shop-list">${p}</div>
          `:""}
      ${D}
    `};s.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${m("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${m("shop","lg")} ${a("shopTitle")}</div>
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
  `,t=>{let y=!1;const o=t.querySelector('[data-role="shop-body"]'),p=()=>{o&&(o.innerHTML=h(),$())},c=l=>{y=l,t.querySelectorAll(".shop-body button").forEach(v=>{v.dataset.buy?v.disabled=l||r.hasPurchase(v.dataset.buy):v.disabled=l})},$=()=>{o&&(o.querySelectorAll("[data-buy]").forEach(l=>{l.addEventListener("click",async()=>{if(y)return;const v=l.dataset.buy;c(!0),await r.buyProduct(v)?v==="pack_boost"?(u.refillXray(8),u.activateHappyHour(10*6e4),b.playRarityFanfare("epic"),r.haptic("success"),e.onToast(`+8 ${a("xrayScan")} • ${a("shopHappyHourTitle")} +25%!`),e.onUpdated(),t.isConnected&&(y=!1,p())):v==="pack_golden"?(u.refillXray(10),u.activateHappyHour(15*6e4),u.queueGoldenCrate(1),b.playRarityFanfare("legendary"),r.haptic("success"),e.onToast(`${a("goldenShort")} + 10 ${a("xrayScan")} • ${a("shopHappyHourTitle")}!`),e.onUpdated(),t.isConnected&&s.close(),e.onGoldenGranted?.()):(u.onIapPurchased(),b.playRarityFanfare("legendary"),e.onToast(`${a("purchased")}!`),e.onUpdated(),t.isConnected&&s.close()):t.isConnected&&c(!1)})}),ba(o,{source:"shop",onUnavailable:()=>{n=!0},onToast:e.onToast,onUpdated:e.onUpdated}),o.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{y||(b.playClick(),X(Fa(M())),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),e.onToast(`+${_} ${a("xrayScan")}!`),e.onUpdated(),p()))}),o.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{y||(b.playClick(),Q(ra(M()),a("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),e.onToast(`+${_} ${a("xrayScan")}!`),e.onUpdated(),p())))}),o.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(y)return;b.playClick(),Da(()=>{d=!0,r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:u.data.currentLocation}),ta()&&(u.refillXray(G),b.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),t.isConnected&&p()})&&r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:u.data.currentLocation})}),o.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(y)return;c(!0),await r.showRewardedVideo()?(u.refillXray(3),b.playUpgrade(),e.onToast(`+3 ${a("xrayScan")}`),e.onUpdated(),t.isConnected&&s.close()):t.isConnected&&(e.onToast(a("adUnavailable")),c(!1))}),o.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(y)return;c(!0),await r.showRewardedVideo()?(u.activateHappyHour(),b.playRarityFanfare("epic"),e.onToast(`${a("shopHappyHourTitle")} +25%!`),e.onUpdated(),t.isConnected&&(y=!1,p())):t.isConnected&&(e.onToast(a("adUnavailable")),c(!1))}))};$(),t.querySelectorAll('[data-act="close"]').forEach(l=>{l.addEventListener("click",()=>{b.playClick(),s.close()})});{ea()&&Ea(v=>{(v==="unsupported"||v==="added")&&(d=!0,v==="added"&&ta()&&(u.refillXray(G),b.playUpgrade(),e.onToast(a("tgHomeAddedToast")),e.onUpdated()),t.isConnected&&p())}),t.querySelectorAll("[data-legal]").forEach(v=>{v.addEventListener("click",g=>{const B=window.Telegram?.WebApp;typeof B?.openLink=="function"&&(g.preventDefault(),B.openLink(v.href))})});const l=t.querySelector('[data-act="dev-reset"]');if(l){let v=!1,g=null;l.addEventListener("click",async()=>{if(!y){if(b.playClick(),!v){v=!0,l.classList.add("is-armed"),l.textContent="Точно сбросить? Нажми ещё раз",g!==null&&window.clearTimeout(g),g=window.setTimeout(()=>{v=!1,l.isConnected&&(l.classList.remove("is-armed"),l.textContent="Сбросить прогресс (Dev)")},5e3);return}g!==null&&window.clearTimeout(g),c(!0),l.disabled=!0,l.textContent="Сбрасываю...",await u.resetProgressForDev(),window.location.reload()}})}}})}function Ga(s,e){const i=r.isProductVisibleInShop("pack_boost")&&!r.hasPurchase("pack_boost"),d=ya(!1);if(!i&&!d)return!1;const n=r.getProductPriceInfo("pack_boost"),h=n?.currencyIconUrl&&n.value?`<span class="iap-price-val">${w(n.value)}</span><img class="iap-currency-ico" src="${w(n.currencyIconUrl)}" alt="${w(n.currencyCode||"")}" width="19" height="19" decoding="async" />`:w(n?.label||r.getProductPrice("pack_boost")),t=i?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${m("xray","xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${a("iapPackBoostTitle")}</b>
            <span class="shop-bundle-pill">${w(a("starterOfferBadge"))}</span>
          </div>
          <div class="shop-desc">${a("iapPackBoostDesc")}</div>
        </div>
        <button class="btn btn-primary iap-price-btn" type="button" data-act="buy-starter">
          ${h}
        </button>
      </div>
    `:"",y=d?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${i?`<div class="starter-offer-or">${w(a("starterOfferOrFree"))}</div>`:""}
        ${$a(r.hasPurchase("unlimited_xray"))}
      </div>
    `:"";return r.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${i?"iap":"noiap"}_${d?"task":"notask"}`,location_id:u.data.currentLocation}),s.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${m("close","sm")}</button>
      <div class="modal-title">${m("sparkle","lg")} ${a("starterOfferTitle")}</div>
      <div class="starter-offer-sub">${a("starterOfferSub")}</div>
      ${t}
      ${y}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${a("starterOfferLater")}</button>
    </div>
  `,o=>{let p=!1;const c=o.querySelector('[data-act="buy-starter"]');c?.addEventListener("click",async()=>{if(p)return;p=!0,c.disabled=!0,await r.buyProduct("pack_boost")?(u.refillXray(8),u.activateHappyHour(10*6e4),b.playRarityFanfare("epic"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:"pack_boost",location_id:u.data.currentLocation}),e.onToast(`+8 ${a("xrayScan")} • ${a("shopHappyHourTitle")} +25%!`),e.onUpdated(),o.isConnected&&s.close()):o.isConnected&&(p=!1,c.disabled=!1)}),ba(o,{source:"starter_offer",onUnavailable:()=>{!i&&o.isConnected&&s.close()},onToast:e.onToast,onUpdated:e.onUpdated}),o.querySelectorAll('[data-act="close"]').forEach($=>{$.addEventListener("click",()=>{p||(b.playClick(),s.close())})})}),!0}function Za(s,e,i,d){const n=Z[e.rarity],h=e.rarity==="common"?"museumHintCommon":e.rarity==="rare"||e.rarity==="epic"?"museumHintMid":"museumHintHigh",t=a("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');s.open(`
    <div class="modal-card exhibit-modal" style="--rar:${n.color}; --rar-glow:${n.glow}; --hall-color:${i.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${m("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${m(i.icon,"sm")}
        <span>${F(i.name)}</span>
      </div>

      <div class="exhibit-stage ${d?"is-owned":"is-locked"} ${e.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${_a(e,{size:118})}</div>
      </div>

      <div class="exhibit-title">${d?F(e.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${n.darkText?"rar-dark":""}" style="background:${n.color}">${F(n.name)}</span>
      </div>

      ${d?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${a("estValue")}: <b>${k(e.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${t}</div>
            </div>
            ${K()?`<div class="exhibit-share-row">
                      <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                        ${f("share","sm")} ${a("tgShareBtn")}${I()?` +${_}`:""}
                      </button>
                      <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                        ${f("sparkle","sm")} ${a("tgStoryBtn")}
                      </button>
                    </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                      ${f("share","sm")} ${a("tgShareBtn")}${I()?` (+${_} ${a("xrayScan")})`:""}
                    </button>`}
          `:`<div class="exhibit-hint-box">${a(h)}</div>`}
    </div>
  `,y=>{if(d){const o=y.querySelector('[data-act="tg-share-exhibit"]'),p=y.querySelector('[data-act="tg-story-exhibit"]'),c=()=>{o&&(o.innerHTML=`${f("share","sm")} ${a("tgShareBtn")}`)};o?.addEventListener("click",()=>{b.playClick(),X(Ba(M(),F(e.name),F(n.name),k(e.baseValue))),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${e.rarity}`,location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),c())}),p?.addEventListener("click",()=>{b.playClick(),Q(ra(M(),F(e.name),F(n.name),k(e.baseValue)),a("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${e.rarity}`,location_id:u.data.currentLocation}),U()&&(u.refillXray(_),b.playUpgrade(),c()))})}y.querySelectorAll('[data-act="close"]').forEach(o=>{o.addEventListener("click",()=>{b.playClick(),s.close()})})})}function ja(s){}export{Aa as showDailyModal,Na as showDailyParcelResultModal,Xa as showDuelInviteModal,Oa as showDuelResultModal,Wa as showLeaderboardModal,Za as showMuseumExhibitModal,Va as showOfflineModal,Ya as showShopModal,Ga as showStarterOfferModal,ja as showWebDemoLimitModal};
