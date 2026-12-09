import{u as f,t as e,n as k,b as m,f as p,s as $,D as J,C as ha,E as fa,F as ma,G as ga,H as ia,J as la,K as ka,L as wa,M as xa,N as Sa,g as P,O as oa,Q as Ta,l as D,r as _a,S as M,T as da,U as Ca,V as Ea,R as Ba}from"./bootstrapGame-B6HDhfpD.js";import{p as r}from"./index-EDPGuibj.js";import{a as aa,b as La,d as Z,e as T,f as I,o as K,g as U,h as X,i as Ra,j as na,k as Da,l as Fa,m as j,n as Aa,p as ea,q as Ha}from"./telegramShare-_SyMSZZP.js";function w(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function O(t,a=!1){return t.map(s=>{const l=P[s];return`<span class="rar-tag ${a?"is-compact":""} ${l.darkText?"rar-dark":""}" style="background:${l.color}">${D(l.name)}</span>`}).join("")}function ra(t){const a=P[t];return`<span class="daily-tomorrow-rar"><i class="daily-rar-dot" style="background:${a.color}" aria-hidden="true"></i><b>${D(a.name)}</b></span>`}function ca(t){let a="common",s=0;for(const l of t){const d=Ba.indexOf(l);d>s&&(s=d,a=l)}return a}function Oa(t,a,s,l){const d=r.isRewardedAvailable();t.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${f("manager","hero")} ${f("ruble","hero")}</div>
      <div class="modal-title">${e("offlineTitle")}</div>
      <div class="modal-desc">${e("offlineDesc")}</div>
      <div class="modal-big-amount">+${k(a)}</div>
      <div class="modal-actions">
        ${d?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${m("video","sm")} ${e("collectDoubleAd")} (+${k(a*2)})
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${m("ruble","md")} ${e("collectNormal")} (+${k(a)})
        </button>
      </div>
    </div>
  `,h=>{let i=!1;const u=Array.from(h.querySelectorAll("button")),n=y=>{u.forEach(c=>{c.disabled=y})};h.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{i||p.pendingOfflineCoins<=0||(i=!0,n(!0),p.claimOfflineCoins(1),$.playCoins(),t.close(),s())}),h.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(i||p.pendingOfflineCoins<=0)return;i=!0,n(!0);const y=await r.showRewardedVideo();if(h.isConnected){if(p.pendingOfflineCoins<=0){t.close();return}y?(p.claimOfflineCoins(2),$.playRarityFanfare("epic"),t.close(),s()):(i=!1,n(!1),l?.(e("adUnavailable")))}})},{dismissible:!1})}function ta(t){const a="#2B1B12",s="#FFF394",l="#FFE44D",d="#FFAD14",h="#DF8708",i="#FFFDF6",u=(c,v,o,b,g=!1)=>{const E=o*.72,L=b?Math.max(2,o*.14):Math.max(1.8,o*.12),F=g?d:l,R=g?"#EA930C":d,S=o/16,A=b?`<path d="M${(c+3.4*S).toFixed(1)} ${(v-3*S).toFixed(1)} A${(4.4*S).toFixed(1)} ${(4.4*S).toFixed(1)} 0 1 0 ${(c+3.4*S).toFixed(1)} ${(v+3*S).toFixed(1)} M${c.toFixed(1)} ${(v-5.8*S).toFixed(1)} V${(v+5.8*S).toFixed(1)}" fill="none" stroke="${a}" stroke-width="${(2.3*S).toFixed(1)}"/>`:"";return`
      <circle cx="${c}" cy="${(v+L).toFixed(1)}" r="${o}" fill="${h}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${c}" cy="${v}" r="${o}" fill="${F}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${c}" cy="${v}" r="${E.toFixed(1)}" fill="${R}"/>
      <path d="M${(c-o*.62).toFixed(1)} ${(v-o*.34).toFixed(1)} A${(o*.72).toFixed(1)} ${(o*.72).toFixed(1)} 0 0 1 ${(c+o*.25).toFixed(1)} ${(v-o*.68).toFixed(1)}" fill="none" stroke="${i}" stroke-width="2.2" opacity="0.88"/>
      ${A}
    `},n=(c,v,o,b,g,E=!1)=>{const L=(c-o).toFixed(1),F=(c+o).toFixed(1),R=(v+g).toFixed(1),S=v.toFixed(1),A=`M${L} ${S} V${R} A${o} ${b} 0 0 0 ${F} ${R} V${S} Z`,q=`M${(c+o*.25).toFixed(1)} ${S} V${(v+g+b*.968).toFixed(1)} A${o} ${b} 0 0 0 ${F} ${R} V${S} Z`,G=`M${(c-o*.68).toFixed(1)} ${(v+b*.62).toFixed(1)} V${(v+g+b*.62).toFixed(1)}`,x=E?`
        <ellipse cx="${c}" cy="${S}" rx="${(o*.64).toFixed(1)}" ry="${(b*.56).toFixed(1)}" fill="${d}"/>
        <path d="M${(c-o*.56).toFixed(1)} ${(v-b*.2).toFixed(1)} Q${c} ${(v-b*.78).toFixed(1)} ${(c+o*.44).toFixed(1)} ${(v-b*.26).toFixed(1)}" fill="none" stroke="${i}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${A}" fill="${d}"/>
      <path d="${q}" fill="${h}" opacity="0.72"/>
      <path d="${G}" stroke="${s}" stroke-width="3" opacity="0.7"/>
      <path d="${A}" fill="none" stroke="${a}" stroke-width="2.4"/>
      <ellipse cx="${c}" cy="${S}" rx="${o}" ry="${b}" fill="${l}" stroke="${a}" stroke-width="2.4"/>
      ${x}
    `};let y="";switch(t){case 1:y=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${u(32,27,17,!0,!1)}
      `;break;case 2:y=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${u(40.5,23,13.5,!1,!0)}
        ${u(23.5,30,15.2,!0,!1)}
      `;break;case 3:y=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${n(32,37.5,16,6.2,5.5,!1)}
        ${n(33.2,29.5,16,6.2,5.5,!1)}
        ${n(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:y=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${n(41,38.5,13,5.1,4.8,!1)}
        ${n(41.8,31.5,13,5.1,4.8,!1)}
        ${n(40.5,24.5,13,5.1,4.8,!1)}
        ${n(41.2,17.5,13,5.1,4.8,!0)}
        ${n(22.5,40,12.8,5,4.8,!1)}
        ${n(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:y=`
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
        <circle cx="32" cy="33.5" r="8.5" fill="${l}" stroke="${a}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${d}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${a}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${n(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:y=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${d}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${d}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${a}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${a}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${d}" stroke="${a}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${d}" stroke="${a}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${l}" stroke="${a}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${i}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${l}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${l}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${a}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${a}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${l}" stroke="${a}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${a}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${a}" stroke-width="1.7"/>
      `;break;default:return y=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${s}"/>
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
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${i}" stroke="${a}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${y}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${y}</g></svg>`}function sa(){const t=new Date,a=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1,0,0,0),s=Math.max(0,Math.floor((a.getTime()-t.getTime())/1e3)),l=String(Math.floor(s/3600)).padStart(2,"0"),d=String(Math.floor(s%3600/60)).padStart(2,"0"),h=String(s%60).padStart(2,"0");return`${l}:${d}:${h}`}function Ma(t,a,s,l,d){const h=p.canClaimDaily(),i=p.data.dailyStreak%J.length,u=h?i:-1,n=J.map((x,B)=>ha(B,p.data)),y=n[i],c=fa(),v=ma(),o=ga(),b=ia(),g=!!d,E=g?la():0,L=x=>h?x<i:i===0?!0:x<i,F=(x,B)=>{const V=L(B),H=B===u;return`
      <div
        class="daily-cell ${V?"claimed":""} ${H?"today":""}"
        ${H?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          ${V?m("check","xs"):""}
          <span>${H?e("dailyTodayTag"):`${e("dayLabel")} ${x.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${ta(x.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${k(x.coins)}</div>
          <div class="daily-xray-chip">${m("xray","xs")} <span>+${x.xrayCharges}</span></div>
        </div>
      </div>
    `},R=n.slice(0,6).map(F).join(""),S=n[6],A=L(6),q=u===6,G=`
    <div
      class="daily-cell day7 ${A?"claimed":""} ${q?"today":""}"
      ${q?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${ta(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${A?`${m("check","xs")} `:""}${e("dayLabel")} 7</span>
          ${q?`<span class="daily-grand-pill">${e("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${k(S.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${m("xray","xs")} +${S.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${m("parcel","xs")} ${e("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;t.open(`
    <div class="modal-card modal-wide daily-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${f("gift","lg")} ${e("dailyTitle")}</div>
        <div class="daily-subtitle">${e("dailySubtitle")}</div>
      </div>
      <div class="modal-scroll-body daily-body">
      <div class="daily-grid">
        ${R}
        ${G}
      </div>
      ${l||v?v?`
            <div class="daily-challenge-card is-done">
              <div class="daily-challenge-main">
                <div class="shop-icon">${f("parcel","lg")}</div>
                <div class="daily-challenge-info">
                  <div class="daily-challenge-title">
                    <span>${e("dailyBoxTitle")} #${v.num}</span>
                    <span class="shop-active-pill" style="--pill-accent:#23A858">${k(v.totalValue)}</span>
                  </div>
                  <div class="daily-challenge-rarities" aria-label="${w(v.rarities.join(", "))}">
                    ${O(v.rarities,!0)}
                  </div>
                  <div class="daily-challenge-meta">
                    ${o.current>0?`<b class="daily-meta-streak">${e("dailyBoxStreakBadge")} ${o.current}${e("dayShortSuffix")}</b><span class="daily-meta-sep" aria-hidden="true">·</span>`:""}<span>${e("dailyBoxTomorrowHint")} #${b.num}:</span> ${ra(b.topRarity)}
                  </div>
                </div>
              </div>
              <button class="btn btn-tg-share btn-wide daily-challenge-cta" type="button" data-act="daily-box-share">
                ${m("share","sm")} ${e("duelShareBtn")}
              </button>
            </div>
          `:`
            <div class="daily-challenge-card">
              <div class="shop-icon">${f("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${e("dailyBoxTitle")} #${c}</span>
                  ${o.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${e("dailyBoxStreakBadge")} ${o.current}${e("dayShortSuffix")}</span>`:""}
                </div>
                <div class="daily-challenge-desc">${e("dailyBoxDesc")}</div>
                <div class="daily-challenge-meta">
                  ${e("dailyBoxStreakReward")}: <span style="white-space:nowrap">${ka}${e("dayShortSuffix")} = +${wa} ${m("xray","xs")}</span>
                </div>
              </div>
              <button class="btn btn-tg-home" type="button" data-act="daily-box-open">${e("dailyBoxOpenBtn")}</button>
            </div>
          `:""}
      ${g?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${f("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${e("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${E}/${xa}</span>
                </div>
                <div class="daily-challenge-desc">
                  ${E>0?e("duelCardDesc"):e("duelCardEmpty")}
                </div>
              </div>
              <button class="btn btn-tg-share" type="button" data-act="friend-duel-open" ${E<=0?"disabled":""}>
                ${e("duelCardBtn")}
              </button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${h?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${m("check","md")} ${e("claimBtn")} ${k(y.coins)}
              </button>
              ${r.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${m("video","sm")} ${e("collectDoubleAd")} (${k(y.coins*2)})
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${m("check","xs")} <span>${e("claimedToday")}</span></div>
                <div class="daily-countdown-row">
                  <span>${e("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${sa()}</b>
                </div>
              </div>
            `}
        ${r.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${m("clock","sm")} ${e("tgRemindBtn")}
              </button>`:""}
      </div>
      </div>
    </div>
  `,x=>{let B=!1;const V=Array.from(x.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),H=_=>{V.forEach(C=>{C.disabled=_})},z=_=>{const C=p.claimDaily(_);C&&(s(`+${k(C.coins)} • +${C.xrayCharges} ${e("xrayScan")}`),t.close(),C.freeGolden&&a())};x.querySelectorAll('[data-act="claim"]').forEach(_=>{const C=()=>{B||(B=!0,H(!0),z(1))};_.addEventListener("click",C),_.tagName!=="BUTTON"&&_.addEventListener("keydown",W=>{(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),C())})}),x.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(B)return;B=!0,H(!0);const _=await r.showRewardedVideo();if(!x.isConnected){if(_){const C=p.claimDaily(2);C&&(s(`+${k(C.coins)} • +${C.xrayCharges} ${e("xrayScan")}`),C.freeGolden&&a())}return}_?z(2):(B=!1,H(!1),s(e("adUnavailable")))}),x.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{B||($.playClick(),t.close(),l?.())}),x.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{v&&($.playClick(),ua(v,s))}),x.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{B||E<=0||($.playClick(),t.close(),d?.())});const N=x.querySelector('[data-act="tg-remind"]');N?.addEventListener("click",async()=>{if(B)return;N.disabled=!0,$.playClick();const _=await r.requestBotReminders();x.isConnected&&(_?(p.refillXray(1),$.playUpgrade(),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_modal",location_id:p.data.currentLocation}),s(e("tgRemindEnabledToast")),N.remove()):N.disabled=!1)}),x.querySelectorAll('[data-act="close"]').forEach(_=>{_.addEventListener("click",()=>{$.playClick(),t.close()})});const Y=x.querySelector('[data-role="daily-timer"]');if(Y){const _=window.setInterval(()=>{if(!Y.isConnected){window.clearInterval(_);return}if(p.canClaimDaily()){window.clearInterval(_),Ma(t,a,s,l,d);return}Y.textContent=sa()},1e3)}})}function ua(t,a){const s=k(t.totalValue),l=oa(M(),t,s);{const d=t.totalValue>0?da(`d${t.num}`,t.totalValue):Da;X(l,d),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${t.num}`,location_id:p.data.currentLocation}),U()&&(p.refillXray(T),$.playUpgrade(),a(`+${T} ${e("xrayScan")}!`));return}}function Ua(t,a){const s=k(t.totalValue),l=Ea(M(),t,s);{const d=da(t.seed,Math.max(1,t.totalValue));X(l,d),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${t.seed}`,location_id:p.data.currentLocation}),U()&&(p.refillXray(T),$.playUpgrade(),a(`+${T} ${e("xrayScan")}!`));return}}function Xa(t,a,s){const l=k(a.totalValue),d=Z(),h=ia(a.date),i=P[ca(a.rarities)];t.open(`
    <div class="modal-card daily-result-modal" style="--rar:${i.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${e("dailyBoxDoneTitle")} #${a.num}</div>
      <div class="daily-streak-pill">
        ${e("dailyBoxStreakBadge")}: <b>${a.streak}${e("dayShortSuffix")}</b>${a.streakRewardXray>0?` · +${a.streakRewardXray} ${m("xray","xs")}`:""}
      </div>
      <div class="daily-result-card">
        <div class="daily-result-total">${l}</div>
        <div class="daily-result-rarities" aria-label="${w(a.rarities.join(", "))}">
          ${O(a.rarities)}
        </div>
        <div class="daily-result-tomorrow">
          <span>${e("dailyBoxTomorrowHint")} #${h.num}:</span> ${ra(h.topRarity)}
        </div>
      </div>
      <div class="modal-desc daily-result-sub">${e("dailyBoxResultSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${m("share","sm")} ${`${e("duelShareBtn")}${I()?` (+${T} ${e("xrayScan")})`:""}`}
        </button>
        ${d?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${m("sparkle","sm")} ${e("tgStoryTitle")}
              </button>`:""}
        ${r.canRequestBotReminders()?`<button class="btn btn-tg-remind btn-wide" type="button" data-act="tg-remind">
                ${m("clock","sm")} ${e("tgRemindBtn")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,u=>{u.querySelector('[data-act="share-daily"]')?.addEventListener("click",()=>{$.playClick(),ua(a,s)});{u.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{$.playClick();const y=oa(M(),a,l).replace(/\n/g," | ");K(y,e("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${a.num}`,location_id:p.data.currentLocation}),U()&&(p.refillXray(T),$.playUpgrade(),s(`+${T} ${e("xrayScan")}!`)))});const n=u.querySelector('[data-act="tg-remind"]');n?.addEventListener("click",async()=>{n.disabled=!0,$.playClick();const y=await r.requestBotReminders();u.isConnected&&(y?(p.refillXray(1),$.playUpgrade(),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_reminders_enabled",target_id:"daily_result",location_id:p.data.currentLocation}),s(e("tgRemindEnabledToast")),n.remove()):n.disabled=!1)})}u.querySelectorAll('[data-act="close"]').forEach(n=>{n.addEventListener("click",()=>{$.playClick(),t.close()})})})}function Ga(t,a,s){const l=a.dailyNum?`${e("dailyBoxTitle")} #${a.dailyNum}`:Sa(a.seed);t.open(`
    <div class="modal-card daily-result-modal" style="--rar:#2563EB" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${e("duelInviteTitle")}</div>
      <div class="daily-streak-pill">${w(l)}</div>
      <div class="daily-result-card">
        <div class="duel-score-label">${e("duelInviteTarget")}</div>
        <div class="daily-result-total">${k(a.targetScore)}</div>
      </div>
      <div class="modal-desc daily-result-sub">${e("duelInviteSub")}</div>
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${m("parcel","md")} ${e("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,d=>{d.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{$.playClick(),t.close(),s()}),d.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{$.playClick(),t.close()})})})}function Ya(t,a,s,l){const d=a.outcome==="win"?e("duelResultWinTitle"):a.outcome==="tie"?e("duelResultTieTitle"):a.outcome==="loss"?e("duelResultLossTitle"):e("duelResultNewTitle"),h=la()>0,i=a.diff>0?"+":"",u=a.outcome==="win"?"is-win":a.outcome==="loss"?"is-loss":"",n=a.outcome==="win"?"#23A858":a.outcome==="loss"?"#E05252":P[ca(a.rarities)].color;t.open(`
    <div class="modal-card daily-result-modal" style="--rar:${n}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${d}</div>
      <div class="daily-streak-pill">
        ${w(a.label)}${a.outcome==="win"?` · ${e("duelResultWinBonus")} +${Ta} ${e("xrayScan")}`:""}
      </div>
      ${a.targetScore>0?`
            <div class="daily-result-card">
              <div class="daily-result-rarities" aria-label="${w(a.rarities.join(", "))}">
                ${O(a.rarities)}
              </div>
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
              <div class="duel-diff-pill ${u}">${i}${k(a.diff)}</div>
            </div>
          `:`
            <div class="daily-result-card">
              <div class="daily-result-total">${k(a.totalValue)}</div>
              <div class="daily-result-rarities" aria-label="${w(a.rarities.join(", "))}">
                ${O(a.rarities)}
              </div>
            </div>
            <div class="modal-desc daily-result-sub">${e("duelResultNewSub")}</div>
          `}
      <div class="modal-actions daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${m("share","sm")} ${`${e("duelShareBtn")}${I()?` (+${T} ${e("xrayScan")})`:""}`}
        </button>
        ${h?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${e("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${e("closeBtn")}</button>
      </div>
    </div>
    `,y=>{y.querySelector('[data-act="share-duel"]')?.addEventListener("click",()=>{$.playClick(),Ua(a,l)}),y.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{$.playClick(),t.close(),s()}),y.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{$.playClick(),t.close()})})})}async function Wa(t){let a=null,s=null;const l=async()=>{await r.submitWealthScore(p.data.totalEarned,!0);const d=await r.getWealthLeaderboard();if(!a||!a.isConnected)return;const h=d.length===0?`<div class="modal-hint">${e("leaderboardEmpty")}</div>`:d.map((i,u)=>{const n=i.isPlayer&&i.name==="YOU"?e("playerYou"):i.name||e("playerGuest"),y=w(n),c=u>0?d[u-1].rank:0,v=c>0&&i.rank>c+1?'<div class="lb-divider">• • •</div>':"",o=i.rank===1?" rank-1":i.rank===2?" rank-2":i.rank===3?" rank-3":"";return`${v}
            <div class="lb-row${o}${i.isPlayer?" me":""}">
              <span class="lb-rank">#${i.rank}</span>
              <span class="lb-name">${y}</span>
              <span class="lb-score">${k(i.score)}</span>
            </div>
          `}).join("");if(a.innerHTML=h,s&&s.isConnected)if(r.canSignIn()){s.style.display="flex",s.innerHTML=`
          <div class="modal-hint">${e("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${e("signInBtn")}</button>
        `;const i=s.querySelector('[data-act="sign-in"]');i?.addEventListener("click",async()=>{i.disabled=!0,$.playClick();const u=await r.signIn();!a||!a.isConnected||(u?(a.innerHTML='<div class="modal-hint">…</div>',await l()):i.disabled=!1)})}else s.style.display="none",s.innerHTML=""};t.open(`
    <div class="modal-card modal-wide" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("trophy","lg")} ${e("leaderboardTitle")}</div>
      <div class="lb-self-worth">${e("netWorth")}: <b>${k(p.data.totalEarned)}</b></div>
      <div class="lb-list"><div class="modal-hint">…</div></div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,d=>{a=d.querySelector(".lb-list"),s=d.querySelector(".lb-signin-box"),d.querySelectorAll('[data-act="close"]').forEach(h=>{h.addEventListener("click",()=>{$.playClick(),t.close()})})}),await l()}const qa="lpe_tg_task_done_day_v1";let pa=!1;function Ia(){return new Date().toISOString().slice(0,10)}function ya(){if(typeof window>"u")return!1;const a=window.Telegram?.WebApp?.initDataUnsafe?.user,s=a?.id!==void 0&&a?.id!==null?String(a.id):"",l=(a?.username||"").trim().replace(/^@/,"").toLowerCase();return s==="629799294"||l==="danyaaguy"}function Q(){return{blockId:"task-64118".trim(),debug:!1}}function $a(t=!1){const{blockId:a,debug:s}=Q();if(t||pa||!a||typeof window>"u"||ya()||typeof customElements>"u"||!customElements.get("adsgram-task"))return!1;const l=window.Telegram?.WebApp;return!!(l&&(l.initData||l.platform&&l.platform!=="unknown"))||s}function va(){const{blockId:t}=Q();return`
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
  `}function ba(t,a){const s=t.querySelector('[data-role="adsgram-task-wrap"]'),l=s?.querySelector("adsgram-task");if(!s||!l)return;const{blockId:d}=Q();let h=0;const i=()=>{pa=!0;const u=s.closest('[data-role="adsgram-task-section"]');u?u.remove():s.remove(),a.onUnavailable?.(),a.onUpdated()};l.addEventListener("reward",()=>{const u=Date.now();if(!(u-h<1500)){h=u;try{localStorage.setItem(qa,Ia())}catch{}p.queueGoldenCrate(1),$.playRarityFanfare("legendary"),r.haptic("success"),r.trackEvent("ad_task_reward",{block_id:d,source:a.source,reward:"golden_crate"}),a.onToast(`${e("shopTaskToast")}: ${e("goldenShort")}!`),a.onUpdated(),a.onRewarded?.(),a.onGoldenGranted?.()}}),l.addEventListener("onBannerNotFound",i),l.addEventListener("bannerNotFound",i),l.addEventListener("onError",i),l.addEventListener("error",i),l.addEventListener("tooLongSession",i)}function ja(t,a){const s=(i,u,n,y,c)=>{if(!r.isProductVisibleInShop(i))return"";const v=r.hasPurchase(i),o=r.getProductPriceInfo(i),b=o?.currencyIconUrl&&o.value?`<span class="iap-price-val">${w(o.value)}</span><img class="iap-currency-ico" src="${w(o.currencyIconUrl)}" alt="${w(o.currencyCode||"")}" width="19" height="19" decoding="async" />`:w(o?.label||r.getProductPrice(i)),g=!v&&c?.badge?`<span class="shop-bundle-pill">${w(c.badge)}</span>`:"";return`
      <div class="shop-row ${c?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${c?.featured?"is-bundle":""}">${f(u,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${n}</b>
            ${g}
          </div>
          <div class="shop-desc">${y}</div>
        </div>
        <button class="btn ${v?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${i}" ${v?"disabled":""}>
          ${v?`${m("check","sm")} ${e("purchased")}`:b}
        </button>
      </div>
    `};let l=!1,d=!1;const h=()=>{r.hasPurchase("unlimited_xray")||`${f("battery","xl")}${e("xrayScan")}${e("xrayRefillDesc")}${m("video","sm")}`;const u=Ca(p.data);u>0&&`${Math.floor(u/60)}${String(u%60).padStart(2,"0")}`;const n=[s("pack_boost","xray",e("iapPackBoostTitle"),e("iapPackBoostDesc"),{badge:e("iapPackBoostBadge")}),s("pack_golden","gift",e("iapPackGoldenTitle"),e("iapPackGoldenDesc"),{featured:!0,badge:e("iapPackGoldenBadge")})].filter(Boolean).join(""),y=[s("tycoon_bundle","crown",e("iapTycoonBundleTitle"),e("iapTycoonBundleDesc"),{featured:!0,badge:e("iapBundleBadge")}),s("no_ads","noAds",e("iapNoAdsTitle"),e("iapNoAdsDesc")),s("vip_pass","star",e("iapVipPassTitle"),e("iapVipPassDesc")),s("master_pass","polisher",e("iapMasterPassTitle"),e("iapMasterPassDesc")),s("unlimited_xray","xray",e("iapXrayTitle"),e("iapXrayDesc"))].filter(Boolean).join("");r.isRewardedAvailable();const c=I(),v=`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${f("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgShareInviteTitle")}</b>
              ${c?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${T} ${m("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${c?e("tgShareInviteDescBonus"):e("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${m("share","sm")} ${e("tgShareBtn")}</button>
        </div>
        `,o=Z()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${f("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgStoryTitle")}</b>
              ${c?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${T} ${m("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${c?e("tgStoryDescBonus"):e("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${m("sparkle","sm")} ${e("tgStoryBtn")}</button>
        </div>
        `:"",b=!Fa(),g=!l&&aa()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${f("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgHomeTitle")}</b>
              ${b?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${j} ${m("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${b?e("tgHomeDescBonus"):e("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${m("star","sm")} ${e("tgHomeBtn")}</button>
        </div>
        `:"",E="",L="",F=$a(d)?`
      <div class="shop-task-section" data-role="adsgram-task-section">
        <div class="shop-section-label">${f("gift","sm")} ${e("shopSecFreeTask")}</div>
        <div class="shop-list">${va()}</div>
      </div>
      `:"",R=v||o||g||L?`
      <div class="shop-section-label">${f("gift","sm")} ${e("shopSecBonuses")}</div>
      <div class="shop-list">
        ${L}
        ${g}
        ${v}
        ${o}
        ${E}
      </div>
      `:"";return`
      ${F}
      ${n?`
            <div class="shop-section-label">${f("sparkle","sm")} ${e("shopSecQuickPacks")}</div>
            <div class="shop-list">${n}</div>
          `:""}
      ${y?`
            <div class="shop-section-label">${f("crown","sm")} ${e("shopSecPremium")}</div>
            <div class="shop-list">${y}</div>
          `:""}
      ${R}
    `};t.open(`
    <div class="modal-card modal-wide shop-modal has-scroll-body" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${f("shop","lg")} ${e("shopTitle")}</div>
      </div>
      <div class="modal-scroll-body shop-scroll">
      <div class="shop-body" data-role="shop-body">${h()}</div>
      ${`<div class="shop-legal-links">
              <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
              <span aria-hidden="true">&bull;</span>
              <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
            </div>
            ${ya()?`<div class="shop-dev-bar">
                    <button class="shop-dev-reset-btn" type="button" data-act="dev-reset">Сбросить прогресс (Dev)</button>
                  </div>`:""}`}
      </div>
    </div>
  `,i=>{let u=!1;const n=i.querySelector('[data-role="shop-body"]'),y=()=>{n&&(n.innerHTML=h(),v())},c=o=>{u=o,i.querySelectorAll(".shop-body button").forEach(b=>{b.dataset.buy?b.disabled=o||r.hasPurchase(b.dataset.buy):b.disabled=o})},v=()=>{n&&(n.querySelectorAll("[data-buy]").forEach(o=>{o.addEventListener("click",async()=>{if(u)return;const b=o.dataset.buy;c(!0),await r.buyProduct(b)?b==="pack_boost"?(p.refillXray(8),p.activateHappyHour(10*6e4),$.playRarityFanfare("epic"),r.haptic("success"),a.onToast(`+8 ${e("xrayScan")} • ${e("shopHappyHourTitle")} +25%!`),a.onUpdated(),i.isConnected&&(u=!1,y())):b==="pack_golden"?(p.refillXray(10),p.activateHappyHour(15*6e4),p.queueGoldenCrate(1),$.playRarityFanfare("legendary"),r.haptic("success"),a.onToast(`${e("goldenShort")} + 10 ${e("xrayScan")} • ${e("shopHappyHourTitle")}!`),a.onUpdated(),i.isConnected&&t.close(),a.onGoldenGranted?.()):(p.onIapPurchased(),$.playRarityFanfare("legendary"),a.onToast(`${e("purchased")}!`),a.onUpdated(),i.isConnected&&t.close()):i.isConnected&&c(!1)})}),ba(n,{source:"shop",onUnavailable:()=>{d=!0},onRewarded:()=>{i.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}),n.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{u||($.playClick(),X(Ha(M())),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:p.data.currentLocation}),U()&&(p.refillXray(T),$.playUpgrade(),a.onToast(`+${T} ${e("xrayScan")}!`),a.onUpdated(),y()))}),n.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{u||($.playClick(),K(na(M()),e("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:p.data.currentLocation}),U()&&(p.refillXray(T),$.playUpgrade(),a.onToast(`+${T} ${e("xrayScan")}!`),a.onUpdated(),y())))}),n.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(u)return;$.playClick(),Aa(()=>{l=!0,r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:p.data.currentLocation}),ea()&&(p.refillXray(j),$.playUpgrade(),a.onToast(e("tgHomeAddedToast")),a.onUpdated()),i.isConnected&&y()})&&r.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:p.data.currentLocation})}),n.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(u)return;c(!0),await r.showRewardedVideo()?(p.refillXray(3),$.playUpgrade(),a.onToast(`+3 ${e("xrayScan")}`),a.onUpdated(),i.isConnected&&t.close()):i.isConnected&&(a.onToast(e("adUnavailable")),c(!1))}),n.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(u)return;c(!0),await r.showRewardedVideo()?(p.activateHappyHour(),$.playRarityFanfare("epic"),a.onToast(`${e("shopHappyHourTitle")} +25%!`),a.onUpdated(),i.isConnected&&(u=!1,y())):i.isConnected&&(a.onToast(e("adUnavailable")),c(!1))}))};v(),i.querySelectorAll('[data-act="close"]').forEach(o=>{o.addEventListener("click",()=>{$.playClick(),t.close()})});{aa()&&La(b=>{(b==="unsupported"||b==="added")&&(l=!0,b==="added"&&ea()&&(p.refillXray(j),$.playUpgrade(),a.onToast(e("tgHomeAddedToast")),a.onUpdated()),i.isConnected&&y())}),i.querySelectorAll("[data-legal]").forEach(b=>{b.addEventListener("click",g=>{const E=window.Telegram?.WebApp;typeof E?.openLink=="function"&&(g.preventDefault(),E.openLink(b.href))})});const o=i.querySelector('[data-act="dev-reset"]');if(o){let b=!1,g=null;o.addEventListener("click",async()=>{if(!u){if($.playClick(),!b){b=!0,o.classList.add("is-armed"),o.textContent="Точно сбросить? Нажми ещё раз",g!==null&&window.clearTimeout(g),g=window.setTimeout(()=>{b=!1,o.isConnected&&(o.classList.remove("is-armed"),o.textContent="Сбросить прогресс (Dev)")},5e3);return}g!==null&&window.clearTimeout(g),c(!0),o.disabled=!0,o.textContent="Сбрасываю...",await p.resetProgressForDev(),window.location.reload()}})}}})}function Za(t,a){const s=r.isProductVisibleInShop("pack_boost")&&!r.hasPurchase("pack_boost"),l=$a(!1);if(!s&&!l)return!1;const d=r.getProductPriceInfo("pack_boost"),h=d?.currencyIconUrl&&d.value?`<span class="iap-price-val">${w(d.value)}</span><img class="iap-currency-ico" src="${w(d.currencyIconUrl)}" alt="${w(d.currencyCode||"")}" width="19" height="19" decoding="async" />`:w(d?.label||r.getProductPrice("pack_boost")),i=s?`
      <div class="shop-row shop-row-bundle">
        <div class="shop-icon is-bundle">${f("xray","xl")}</div>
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
    `:"",u=l?`
      <div class="starter-offer-task-block" data-role="adsgram-task-section">
        ${s?`<div class="starter-offer-or">${w(e("starterOfferOrFree"))}</div>`:""}
        ${va()}
      </div>
    `:"";return r.trackEvent("milestone_reached",{milestone_id:"starter_offer_shown",target_id:`${s?"iap":"noiap"}_${l?"task":"notask"}`,location_id:p.data.currentLocation}),t.open(`
    <div class="modal-card modal-wide starter-offer-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>
      <div class="modal-title">${f("sparkle","lg")} ${e("starterOfferTitle")}</div>
      <div class="starter-offer-sub">${e("starterOfferSub")}</div>
      ${i}
      ${u}
      <button class="btn btn-secondary starter-offer-later" type="button" data-act="close">${e("starterOfferLater")}</button>
    </div>
  `,n=>{let y=!1;const c=n.querySelector('[data-act="buy-starter"]');c?.addEventListener("click",async()=>{if(y)return;y=!0,c.disabled=!0,await r.buyProduct("pack_boost")?(p.refillXray(8),p.activateHappyHour(10*6e4),$.playRarityFanfare("epic"),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"starter_offer_bought",target_id:"pack_boost",location_id:p.data.currentLocation}),a.onToast(`+8 ${e("xrayScan")} • ${e("shopHappyHourTitle")} +25%!`),a.onUpdated(),n.isConnected&&t.close()):n.isConnected&&(y=!1,c.disabled=!1)}),ba(n,{source:"starter_offer",onUnavailable:()=>{!s&&n.isConnected&&t.close()},onRewarded:()=>{n.isConnected&&t.close()},onGoldenGranted:a.onGoldenGranted,onToast:a.onToast,onUpdated:a.onUpdated}),n.querySelectorAll('[data-act="close"]').forEach(v=>{v.addEventListener("click",()=>{y||($.playClick(),t.close())})})}),!0}function Ka(t,a,s,l){const d=P[a.rarity],h=a.rarity==="common"?"museumHintCommon":a.rarity==="rare"||a.rarity==="epic"?"museumHintMid":"museumHintHigh",i=e("museumItemBonus").replace(/\+?%?\d+(?:[.,]\d+)?%?/,'<b class="exhibit-bonus-pct">$&</b>');t.open(`
    <div class="modal-card exhibit-modal" style="--rar:${d.color}; --rar-glow:${d.glow}; --hall-color:${s.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${f("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${f(s.icon,"sm")}
        <span>${D(s.name)}</span>
      </div>

      <div class="exhibit-stage ${l?"is-owned":"is-locked"} ${a.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${_a(a,{size:118})}</div>
      </div>

      <div class="exhibit-title">${l?D(a.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${d.darkText?"rar-dark":""}" style="background:${d.color}">${D(d.name)}</span>
      </div>

      ${l?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${e("estValue")}: <b>${k(a.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${i}</div>
            </div>
            ${Z()?`<div class="exhibit-share-row">
                      <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                        ${m("share","sm")} ${e("tgShareBtn")}${I()?` +${T}`:""}
                      </button>
                      <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                        ${m("sparkle","sm")} ${e("tgStoryBtn")}
                      </button>
                    </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                      ${m("share","sm")} ${e("tgShareBtn")}${I()?` (+${T} ${e("xrayScan")})`:""}
                    </button>`}
          `:`<div class="exhibit-hint-box">${e(h)}</div>`}
    </div>
  `,u=>{if(l){const n=u.querySelector('[data-act="tg-share-exhibit"]'),y=u.querySelector('[data-act="tg-story-exhibit"]'),c=()=>{n&&(n.innerHTML=`${m("share","sm")} ${e("tgShareBtn")}`)};n?.addEventListener("click",()=>{$.playClick(),X(Ra(M(),D(a.name),D(d.name),k(a.baseValue))),r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${a.rarity}`,location_id:p.data.currentLocation}),U()&&(p.refillXray(T),$.playUpgrade(),c())}),y?.addEventListener("click",()=>{$.playClick(),K(na(M(),D(a.name),D(d.name),k(a.baseValue)),e("tgStoryWidgetName"))&&(r.haptic("success"),r.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${a.rarity}`,location_id:p.data.currentLocation}),U()&&(p.refillXray(T),$.playUpgrade(),c()))})}u.querySelectorAll('[data-act="close"]').forEach(n=>{n.addEventListener("click",()=>{$.playClick(),t.close()})})})}function Qa(t){}export{Ma as showDailyModal,Xa as showDailyParcelResultModal,Ga as showDuelInviteModal,Ya as showDuelResultModal,Wa as showLeaderboardModal,Ka as showMuseumExhibitModal,Oa as showOfflineModal,ja as showShopModal,Za as showStarterOfferModal,Qa as showWebDemoLimitModal};
