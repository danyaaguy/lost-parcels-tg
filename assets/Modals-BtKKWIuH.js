import{u as v,t as a,n as g,b as m,f as $,s as b,D as z,C as ca,E as ra,F as ua,G as ya,H as ia,J as sa,g as Z,K as pa,L as $a,M as ha,N as j,l as R,O as ba,Q as la,S as va,r as ma,T as H,U as oa,V as fa,X as ga}from"./bootstrapGame-BV1_FaKS.js";import{p as h}from"./index-BbbZx3jQ.js";import{a as J,b as ka,d as G,e as w,f as V,o as K,g as q,h as N,i as xa,j as da,k as wa,l as Sa,m as W,n as Ca,p as aa,q as Ea}from"./telegramShare-t0oyvyh3.js";function L(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Fa(i,t,d,u){const l=h.isRewardedAvailable();i.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${v("manager","hero")} ${v("ruble","hero")}</div>
      <div class="modal-title">${a("offlineTitle")}</div>
      <div class="modal-desc">${a("offlineDesc")}</div>
      <div class="modal-big-amount">+${g(t)}</div>
      <div class="modal-actions">
        ${l?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${a("collectDoubleAd")} • +${g(t*2)}
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${m("ruble","md")} ${a("collectNormal")} (+${g(t)})
        </button>
      </div>
    </div>
  `,o=>{let s=!1;const p=Array.from(o.querySelectorAll("button")),n=c=>{p.forEach(y=>{y.disabled=c})};o.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{s||$.pendingOfflineCoins<=0||(s=!0,n(!0),$.claimOfflineCoins(1),b.playCoins(),i.close(),d())}),o.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(s||$.pendingOfflineCoins<=0)return;s=!0,n(!0);const c=await h.showRewardedVideo();if(o.isConnected){if($.pendingOfflineCoins<=0){i.close();return}c?($.claimOfflineCoins(2),b.playRarityFanfare("epic"),i.close(),d()):(s=!1,n(!1),u?.(a("adUnavailable")))}})},{dismissible:!1})}function ta(i){const t="#2B1B12",d="#FFF394",u="#FFE44D",l="#FFAD14",o="#DF8708",s="#FFFDF6",p=(y,e,r,f,E=!1)=>{const D=r*.72,B=f?Math.max(2,r*.14):Math.max(1.8,r*.12),F=E?l:u,_=E?"#EA930C":l,k=r/16,A=f?`<path d="M${(y+3.4*k).toFixed(1)} ${(e-3*k).toFixed(1)} A${(4.4*k).toFixed(1)} ${(4.4*k).toFixed(1)} 0 1 0 ${(y+3.4*k).toFixed(1)} ${(e+3*k).toFixed(1)} M${y.toFixed(1)} ${(e-5.8*k).toFixed(1)} V${(e+5.8*k).toFixed(1)}" fill="none" stroke="${t}" stroke-width="${(2.3*k).toFixed(1)}"/>`:"";return`
      <circle cx="${y}" cy="${(e+B).toFixed(1)}" r="${r}" fill="${o}" stroke="${t}" stroke-width="2.5"/>
      <circle cx="${y}" cy="${e}" r="${r}" fill="${F}" stroke="${t}" stroke-width="2.5"/>
      <circle cx="${y}" cy="${e}" r="${D.toFixed(1)}" fill="${_}"/>
      <path d="M${(y-r*.62).toFixed(1)} ${(e-r*.34).toFixed(1)} A${(r*.72).toFixed(1)} ${(r*.72).toFixed(1)} 0 0 1 ${(y+r*.25).toFixed(1)} ${(e-r*.68).toFixed(1)}" fill="none" stroke="${s}" stroke-width="2.2" opacity="0.88"/>
      ${A}
    `},n=(y,e,r,f,E,D=!1)=>{const B=(y-r).toFixed(1),F=(y+r).toFixed(1),_=(e+E).toFixed(1),k=e.toFixed(1),A=`M${B} ${k} V${_} A${r} ${f} 0 0 0 ${F} ${_} V${k} Z`,I=`M${(y+r*.25).toFixed(1)} ${k} V${(e+E+f*.968).toFixed(1)} A${r} ${f} 0 0 0 ${F} ${_} V${k} Z`,U=`M${(y-r*.68).toFixed(1)} ${(e+f*.62).toFixed(1)} V${(e+E+f*.62).toFixed(1)}`,X=D?`
        <ellipse cx="${y}" cy="${k}" rx="${(r*.64).toFixed(1)}" ry="${(f*.56).toFixed(1)}" fill="${l}"/>
        <path d="M${(y-r*.56).toFixed(1)} ${(e-f*.2).toFixed(1)} Q${y} ${(e-f*.78).toFixed(1)} ${(y+r*.44).toFixed(1)} ${(e-f*.26).toFixed(1)}" fill="none" stroke="${s}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${A}" fill="${l}"/>
      <path d="${I}" fill="${o}" opacity="0.72"/>
      <path d="${U}" stroke="${d}" stroke-width="3" opacity="0.7"/>
      <path d="${A}" fill="none" stroke="${t}" stroke-width="2.4"/>
      <ellipse cx="${y}" cy="${k}" rx="${r}" ry="${f}" fill="${u}" stroke="${t}" stroke-width="2.4"/>
      ${X}
    `};let c="";switch(i){case 1:c=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${p(32,27,17,!0,!1)}
      `;break;case 2:c=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${p(40.5,23,13.5,!1,!0)}
        ${p(23.5,30,15.2,!0,!1)}
      `;break;case 3:c=`
        <ellipse cx="32" cy="49" rx="19" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        ${n(32,37.5,16,6.2,5.5,!1)}
        ${n(33.2,29.5,16,6.2,5.5,!1)}
        ${n(31,21.5,16,6.2,5.5,!0)}
      `;break;case 4:c=`
        <ellipse cx="32" cy="49.5" rx="24" ry="4.4" fill="rgba(43,27,18,0.16)"/>
        ${n(41,38.5,13,5.1,4.8,!1)}
        ${n(41.8,31.5,13,5.1,4.8,!1)}
        ${n(40.5,24.5,13,5.1,4.8,!1)}
        ${n(41.2,17.5,13,5.1,4.8,!0)}
        ${n(22.5,40,12.8,5,4.8,!1)}
        ${n(21.5,33,12.8,5,4.8,!0)}
      `;break;case 5:c=`
        <ellipse cx="32" cy="50" rx="21" ry="4.2" fill="rgba(43,27,18,0.16)"/>
        <!-- Soft scalloped gathered sack top -->
        <path d="M23.5 16.5 C20.5 10.5 25 8 28.8 11.5 C30.6 8.2 33.4 8.2 35.2 11.5 C39 8 43.5 10.5 40.5 16.5 Z" fill="#E6A154" stroke="${t}" stroke-width="2.4"/>
        <!-- Plump sack body -->
        <path d="M32 16.5 C42.5 16.5 48.5 24 47.5 36.2 C46.8 45.2 40.5 48.5 32 48.5 C23.5 48.5 17.2 45.2 16.5 36.2 C15.5 24 21.5 16.5 32 16.5 Z" fill="#F4B86A"/>
        <path d="M38.5 19 C45 23.5 47 36 41.5 46.5 C45.8 44.5 47.8 39 47.5 34 C47 25.5 43.5 20.5 38.5 19 Z" fill="#D98D3E" opacity="0.62"/>
        <path d="M22.5 24.5 C20.2 28.5 19.8 34.5 21 39.5" fill="none" stroke="#FDE2B5" stroke-width="2.8" opacity="0.85"/>
        <path d="M32 16.5 C42.5 16.5 48.5 24 47.5 36.2 C46.8 45.2 40.5 48.5 32 48.5 C23.5 48.5 17.2 45.2 16.5 36.2 C15.5 24 21.5 16.5 32 16.5 Z" fill="none" stroke="${t}" stroke-width="2.6"/>
        <!-- Crimson drawstring collar & tie -->
        <rect x="22" y="14.5" width="20" height="5" rx="2.5" fill="#E6224C" stroke="${t}" stroke-width="2.2"/>
        <circle cx="42" cy="17" r="2.6" fill="#FF5E7E" stroke="${t}" stroke-width="1.8"/>
        <!-- Crisp centered gold medallion with ₵ emblem -->
        <circle cx="32" cy="33.5" r="8.5" fill="${u}" stroke="${t}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${l}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${t}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${n(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:c=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${l}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${l}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${t}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${t}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${l}" stroke="${t}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${l}" stroke="${t}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${u}" stroke="${t}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${s}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${u}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${u}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${t}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${t}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${u}" stroke="${t}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${t}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${t}" stroke-width="1.7"/>
      `;break;default:return c=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${d}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${u}"/>
        <polygon points="32,36 54,25 54,46 32,57" fill="${l}"/>
        <!-- Exact parametric crimson-coral silk ribbon aligned flush to both cube axes -->
        <!-- Left-front vertical ribbon + top cross -->
        <polygon points="18.6,29.3 23.4,31.7 23.4,52.7 18.6,50.3" fill="#FF4D6D"/>
        <polygon points="40.6,18.3 45.4,20.7 23.4,31.7 18.6,29.3" fill="#FF5E7E"/>
        <!-- Right-front vertical ribbon + top cross -->
        <polygon points="40.6,31.7 45.4,29.3 45.4,50.3 40.6,52.7" fill="#D91C45"/>
        <polygon points="18.6,20.7 23.4,18.3 45.4,29.3 40.6,31.7" fill="#E6224C"/>
        <!-- Subtle ribbon seam lines under main box ink -->
        <path d="M18.6,50.3 V29.3 L40.6,18.3 M23.4,52.7 V31.7 L45.4,20.7" fill="none" stroke="${t}" stroke-width="1.4" opacity="0.55"/>
        <path d="M40.6,52.7 V31.7 L18.6,20.7 M45.4,50.3 V29.3 L23.4,18.3" fill="none" stroke="${t}" stroke-width="1.4" opacity="0.55"/>
        <!-- Crisp Pop-Craft outer & inner cube edges -->
        <polygon points="32,14 54,25 54,46 32,57 10,46 10,25" fill="none" stroke="${t}" stroke-width="2.7"/>
        <path d="M10 25 L32 36 L54 25 M32 36 V57" fill="none" stroke="${t}" stroke-width="2.2"/>
        <!-- Plush Pop-Craft silk bow centered at top face (32, 24.5) -->
        <path d="M32 24.5 C24 13.5 15.5 16.5 19.5 23 C22 26.5 28 26.2 32 24.5 Z" fill="#FF5E7E" stroke="${t}" stroke-width="2.3"/>
        <path d="M32 24.5 C40 13.5 48.5 16.5 44.5 23 C42 26.5 36 26.2 32 24.5 Z" fill="#E6224C" stroke="${t}" stroke-width="2.3"/>
        <path d="M23.5 21 C25 19.5 27.5 20.5 29.2 22.8" fill="none" stroke="#FFA3B5" stroke-width="1.8" opacity="0.8"/>
        <ellipse cx="32" cy="24.5" rx="4.2" ry="3.4" fill="#FF4D6D" stroke="${t}" stroke-width="2.2"/>
        <circle cx="31" cy="23.7" r="1.2" fill="#FFA3B5"/>
        <!-- Crisp well-spaced floating sparkle cleanly outside box -->
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${s}" stroke="${t}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${c}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${c}</g></svg>`}function ea(){const i=new Date,t=new Date(i.getFullYear(),i.getMonth(),i.getDate()+1,0,0,0),d=Math.max(0,Math.floor((t.getTime()-i.getTime())/1e3)),u=String(Math.floor(d/3600)).padStart(2,"0"),l=String(Math.floor(d%3600/60)).padStart(2,"0"),o=String(d%60).padStart(2,"0");return`${u}:${l}:${o}`}function Ta(i,t,d,u,l){const o=$.canClaimDaily(),s=$.data.dailyStreak%z.length,p=o?s:-1,n=z.map((x,T)=>ca(T,$.data)),c=n[s],y=ra(),e=ua(),r=ya(),f=ia(),E=Z[f.topRarity],D=!!l,B=D?sa():0,F=x=>o?x<s:s===0?!0:x<s,_=(x,T)=>{const P=F(T),M=T===p;return`
      <div
        class="daily-cell ${P?"claimed":""} ${M?"today":""}"
        ${M?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          ${P?m("check","xs"):""}
          <span>${M?a("dailyTodayTag"):`${a("dayLabel")} ${x.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${ta(x.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${g(x.coins)}</div>
          <div class="daily-xray-chip">${m("xray","xs")} <span>+${x.xrayCharges}</span></div>
        </div>
      </div>
    `},k=n.slice(0,6).map(_).join(""),A=n[6],I=F(6),U=p===6,X=`
    <div
      class="daily-cell day7 ${I?"claimed":""} ${U?"today":""}"
      ${U?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${ta(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${I?`${m("check","xs")} `:""}${a("dayLabel")} 7</span>
          ${U?`<span class="daily-grand-pill">${a("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${g(A.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${m("xray","xs")} +${A.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${m("parcel","xs")} ${a("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;i.open(`
    <div class="modal-card modal-wide daily-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${v("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${v("gift","lg")} ${a("dailyTitle")}</div>
        <div class="daily-subtitle">${a("dailySubtitle")}</div>
      </div>
      <div class="daily-grid">
        ${k}
        ${X}
      </div>
      ${u||e?`
            <div class="daily-challenge-card">
              <div class="shop-icon">${v("parcel","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("dailyBoxTitle")} #${e?e.num:y}</span>
                  ${e?`<span class="shop-active-pill" style="--pill-accent:#23A858">${g(e.totalValue)}</span>`:""}
                  ${r.current>0?`<span class="shop-active-pill" style="--pill-accent:#D97706">${a("dailyBoxStreakBadge")} ${r.current}d</span>`:""}
                </div>
                <div class="daily-challenge-desc">
                  ${e?j(e.rarities):a("dailyBoxDesc")}
                </div>
                <div class="daily-challenge-meta">
                  ${e?`${a("dailyBoxTomorrowHint")} #${f.num}: <b style="color:${E.color}">${R(E.name)}</b>`:`${a("dailyBoxStreakReward")}: ${pa}d = +${$a} ${a("xrayScan")}`}
                </div>
              </div>
              ${e?`<button class="btn btn-tg-share" type="button" data-act="daily-box-share">${m("share","sm")} ${a("duelShareBtn")}</button>`:`<button class="btn btn-tg-home" type="button" data-act="daily-box-open">${a("dailyBoxOpenBtn")}</button>`}
            </div>
          `:""}
      ${D?`
            <div class="daily-challenge-card duel-challenge-card">
              <div class="shop-icon">${v("trophy","lg")}</div>
              <div class="daily-challenge-info">
                <div class="daily-challenge-title">
                  <span>${a("duelCardTitle")}</span>
                  <span class="shop-active-pill" style="--pill-accent:#2563EB">${B}/${ha}</span>
                </div>
                <div class="daily-challenge-desc">
                  ${B>0?a("duelCardDesc"):a("duelCardEmpty")}
                </div>
              </div>
              <button class="btn btn-tg-share" type="button" data-act="friend-duel-open" ${B<=0?"disabled":""}>
                ${a("duelCardBtn")}
              </button>
            </div>
          `:""}
      <div class="modal-actions daily-actions">
        ${o?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${m("check","md")} ${a("claimBtn")} ${g(c.coins)}
              </button>
              ${h.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${a("collectDoubleAd")} • ${g(c.coins*2)}
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${m("check","xs")} <span>${a("claimedToday")}</span></div>
                <div class="daily-countdown-row">
                  <span>${a("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${ea()}</b>
                </div>
              </div>
            `}
      </div>
    </div>
  `,x=>{let T=!1;const P=Array.from(x.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),M=S=>{P.forEach(C=>{C.disabled=S})},Q=S=>{const C=$.claimDaily(S);C&&(d(`+${g(C.coins)} • +${C.xrayCharges} ${a("xrayScan")}`),i.close(),C.freeGolden&&t())};x.querySelectorAll('[data-act="claim"]').forEach(S=>{const C=()=>{T||(T=!0,M(!0),Q(1))};S.addEventListener("click",C),S.tagName!=="BUTTON"&&S.addEventListener("keydown",Y=>{(Y.key==="Enter"||Y.key===" ")&&(Y.preventDefault(),C())})}),x.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(T)return;T=!0,M(!0);const S=await h.showRewardedVideo();if(!x.isConnected){if(S){const C=$.claimDaily(2);C&&(d(`+${g(C.coins)} • +${C.xrayCharges} ${a("xrayScan")}`),C.freeGolden&&t())}return}S?Q(2):(T=!1,M(!1),d(a("adUnavailable")))}),x.querySelector('[data-act="daily-box-open"]')?.addEventListener("click",()=>{T||(b.playClick(),i.close(),u?.())}),x.querySelector('[data-act="daily-box-share"]')?.addEventListener("click",()=>{e&&(b.playClick(),na(e,d))}),x.querySelector('[data-act="friend-duel-open"]')?.addEventListener("click",()=>{T||B<=0||(b.playClick(),i.close(),l?.())}),x.querySelectorAll('[data-act="close"]').forEach(S=>{S.addEventListener("click",()=>{b.playClick(),i.close()})});const O=x.querySelector('[data-role="daily-timer"]');if(O){const S=window.setInterval(()=>{if(!O.isConnected){window.clearInterval(S);return}if($.canClaimDaily()){window.clearInterval(S),Ta(i,t,d,u,l);return}O.textContent=ea()},1e3)}})}function na(i,t){const d=g(i.totalValue),u=la(H(),i,d);{const l=i.totalValue>0?oa(`d${i.num}`,i.totalValue):wa;N(u,l),h.haptic("success"),h.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`daily_duel_${i.num}`,location_id:$.data.currentLocation}),q()&&($.refillXray(w),b.playUpgrade(),t(`+${w} ${a("xrayScan")}!`));return}}function Ba(i,t){const d=g(i.totalValue),u=ga(H(),i,d);{const l=oa(i.seed,Math.max(1,i.totalValue));N(u,l),h.haptic("success"),h.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`duel_${i.seed}`,location_id:$.data.currentLocation}),q()&&($.refillXray(w),b.playUpgrade(),t(`+${w} ${a("xrayScan")}!`));return}}function Ra(i,t,d){const u=g(t.totalValue),l=j(t.rarities),o=G(),s=ia(t.date),p=Z[s.topRarity];i.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${v("close","sm")}</button>
      <div class="web-demo-icon">${v("trophy","xl")}</div>
      <div class="modal-title">${a("dailyBoxDoneTitle")} #${t.num}</div>
      <div class="daily-streak-pill">
        ${a("dailyBoxStreakBadge")}: <b>${t.streak}d</b>${t.streakRewardXray>0?` · +${t.streakRewardXray} ${a("xrayScan")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${L(t.rarities.join(", "))}">${l}</div>
      <div class="daily-result-total">${u}</div>
      <div class="daily-tomorrow-pill">
        ${a("dailyBoxTomorrowHint")} #${s.num}: <b style="color:${p.color}">${R(p.name)}</b>
      </div>
      <div class="daily-result-sub">${a("dailyBoxResultSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-daily">
          ${m("share","sm")} ${`${a("duelShareBtn")}${V()?` (+${w} ${a("xrayScan")})`:""}`}
        </button>
        ${o?`<button class="btn btn-tg-story btn-wide" type="button" data-act="story-daily">
                ${m("sparkle","sm")} ${a("tgStoryTitle")}
              </button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,n=>{n.querySelector('[data-act="share-daily"]')?.addEventListener("click",()=>{b.playClick(),na(t,d)}),n.querySelector('[data-act="story-daily"]')?.addEventListener("click",()=>{b.playClick();const c=la(H(),t,u).replace(/\n/g," | ");K(c,a("tgStoryWidgetName"))&&(h.haptic("success"),h.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`daily_box_${t.num}`,location_id:$.data.currentLocation}),q()&&($.refillXray(w),b.playUpgrade(),d(`+${w} ${a("xrayScan")}!`)))}),n.querySelectorAll('[data-act="close"]').forEach(c=>{c.addEventListener("click",()=>{b.playClick(),i.close()})})})}function Aa(i,t,d){const u=t.dailyNum?`${a("dailyBoxTitle")} #${t.dailyNum}`:ba(t.seed);i.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${v("close","sm")}</button>
      <div class="web-demo-icon">${v("trophy","xl")}</div>
      <div class="modal-title">${a("duelInviteTitle")}</div>
      <div class="daily-streak-pill">${L(u)}</div>
      <div class="daily-result-sub" style="margin-bottom:8px">${a("duelInviteTarget")}</div>
      <div class="daily-result-total">${g(t.targetScore)}</div>
      <div class="daily-result-sub">${a("duelInviteSub")}</div>
      <div class="daily-result-actions">
        <button class="btn btn-primary btn-wide" type="button" data-act="accept-duel">
          ${m("parcel","md")} ${a("duelInviteAccept")}
        </button>
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,l=>{l.querySelector('[data-act="accept-duel"]')?.addEventListener("click",()=>{b.playClick(),i.close(),d()}),l.querySelectorAll('[data-act="close"]').forEach(o=>{o.addEventListener("click",()=>{b.playClick(),i.close()})})})}function Ma(i,t,d,u){const l=j(t.rarities),o=t.outcome==="win"?a("duelResultWinTitle"):t.outcome==="tie"?a("duelResultTieTitle"):t.outcome==="loss"?a("duelResultLossTitle"):a("duelResultNewTitle"),s=sa()>0,p=t.diff>0?"+":"",n=t.outcome==="win"?"is-win":t.outcome==="loss"?"is-loss":"";i.open(`
    <div class="modal-card daily-result-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${v("close","sm")}</button>
      <div class="web-demo-icon">${v("trophy","xl")}</div>
      <div class="modal-title">${o}</div>
      <div class="daily-streak-pill">
        ${L(t.label)}${t.outcome==="win"?` · ${a("duelResultWinBonus")} +${va} ${a("xrayScan")}`:""}
      </div>
      <div class="daily-result-squares" aria-label="${L(t.rarities.join(", "))}">${l}</div>
      ${t.targetScore>0?`
            <div class="duel-score-grid">
              <div class="duel-score-box ${t.outcome==="win"?"is-win":""}">
                <div class="duel-score-label">${a("duelResultYou")}</div>
                <div class="duel-score-val">${g(t.totalValue)}</div>
              </div>
              <div class="duel-score-box ${t.outcome==="loss"?"is-win":""}">
                <div class="duel-score-label">${a("duelResultFriend")}</div>
                <div class="duel-score-val">${g(t.targetScore)}</div>
              </div>
            </div>
            <div class="duel-diff-pill ${n}">${p}${g(t.diff)}</div>
          `:`
            <div class="daily-result-total">${g(t.totalValue)}</div>
            <div class="daily-result-sub">${a("duelResultNewSub")}</div>
          `}
      <div class="daily-result-actions">
        <button class="btn btn-tg-share btn-wide" type="button" data-act="share-duel">
          ${m("share","sm")} ${`${a("duelShareBtn")}${V()?` (+${w} ${a("xrayScan")})`:""}`}
        </button>
        ${s?`<button class="btn btn-primary btn-wide" type="button" data-act="rematch-duel">${a("duelRematchBtn")}</button>`:""}
        <button class="btn btn-secondary btn-wide" type="button" data-act="close">${a("closeBtn")}</button>
      </div>
    </div>
    `,c=>{c.querySelector('[data-act="share-duel"]')?.addEventListener("click",()=>{b.playClick(),Ba(t,u)}),c.querySelector('[data-act="rematch-duel"]')?.addEventListener("click",()=>{b.playClick(),i.close(),d()}),c.querySelectorAll('[data-act="close"]').forEach(y=>{y.addEventListener("click",()=>{b.playClick(),i.close()})})})}async function Ha(i){let t=null,d=null;const u=async()=>{await h.submitWealthScore($.data.totalEarned);const l=await h.getWealthLeaderboard();if(!t||!t.isConnected)return;const o=l.length===0?`<div class="modal-hint">${a("leaderboardEmpty")}</div>`:l.map(s=>{const p=s.isPlayer&&s.name==="YOU"?a("playerYou"):s.name||a("playerGuest"),n=L(p);return`
            <div class="lb-row ${s.isPlayer?"me":""}">
              <span class="lb-rank">#${s.rank}</span>
              <span class="lb-name">${n}</span>
              <span class="lb-score">${g(s.score)}</span>
            </div>
          `}).join("");if(t.innerHTML=o,d&&d.isConnected)if(h.canSignIn()){d.style.display="flex",d.innerHTML=`
          <div class="modal-hint">${a("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${a("signInBtn")}</button>
        `;const s=d.querySelector('[data-act="sign-in"]');s?.addEventListener("click",async()=>{s.disabled=!0,b.playClick();const p=await h.signIn();!t||!t.isConnected||(p?(t.innerHTML='<div class="modal-hint">…</div>',await u()):s.disabled=!1)})}else d.style.display="none",d.innerHTML=""};i.open(`
    <div class="modal-card modal-wide" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${v("close","sm")}</button>
      <div class="modal-title">${v("trophy","lg")} ${a("leaderboardTitle")}</div>
      <div class="lb-self-worth">${a("netWorth")}: <b>${g($.data.totalEarned)}</b></div>
      <div class="lb-list"><div class="modal-hint">…</div></div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,l=>{t=l.querySelector(".lb-list"),d=l.querySelector(".lb-signin-box"),l.querySelectorAll('[data-act="close"]').forEach(o=>{o.addEventListener("click",()=>{b.playClick(),i.close()})})}),await u()}function qa(i,t){const d=(o,s,p,n,c)=>{if(!h.isProductVisibleInShop(o))return"";const y=h.hasPurchase(o),e=h.getProductPriceInfo(o),r=e?.currencyIconUrl&&e.value?`<span class="iap-price-val">${L(e.value)}</span><img class="iap-currency-ico" src="${L(e.currencyIconUrl)}" alt="${L(e.currencyCode||"")}" width="19" height="19" decoding="async" />`:L(e?.label||h.getProductPrice(o)),f=!y&&c?.badge?`<span class="shop-bundle-pill">${L(c.badge)}</span>`:"";return`
      <div class="shop-row ${c?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${c?.featured?"is-bundle":""}">${v(s,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${p}</b>
            ${f}
          </div>
          <div class="shop-desc">${n}</div>
        </div>
        <button class="btn ${y?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${o}" ${y?"disabled":""}>
          ${y?`${m("check","sm")} ${a("purchased")}`:r}
        </button>
      </div>
    `};let u=!1;const l=()=>{const s=h.hasPurchase("unlimited_xray")?"":`
        <div class="shop-row">
          <div class="shop-icon">${v("battery","xl")}</div>
          <div class="shop-info">
            <b>${a("xrayScan")} +3</b>
            <div class="shop-desc">${a("xrayRefillDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-xray">${a("xrayRefillAd")}</button>
        </div>
      `,p=$.data.boosters.auctionTickets,n=fa($.data),c=n>0?`<span class="shop-active-pill" style="--pill-accent:#F05E1A">${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}</span>`:"",y=[d("tycoon_bundle","crown",a("iapTycoonBundleTitle"),a("iapTycoonBundleDesc"),{featured:!0,badge:a("iapBundleBadge")}),d("no_ads","noAds",a("iapNoAdsTitle"),a("iapNoAdsDesc")),d("vip_pass","star",a("iapVipPassTitle"),a("iapVipPassDesc")),d("master_pass","polisher",a("iapMasterPassTitle"),a("iapMasterPassDesc")),d("unlimited_xray","xray",a("iapXrayTitle"),a("iapXrayDesc"))].filter(Boolean).join(""),e=h.isRewardedAvailable(),r=V(),f=`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${v("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgShareInviteTitle")}</b>
              ${r?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${w} ${m("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${r?a("tgShareInviteDescBonus"):a("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${m("share","sm")} ${a("tgShareBtn")}</button>
        </div>
        `,E=G()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${v("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgStoryTitle")}</b>
              ${r?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${w} ${m("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${r?a("tgStoryDescBonus"):a("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${m("sparkle","sm")} ${a("tgStoryBtn")}</button>
        </div>
        `:"",D=!Sa(),B=!u&&J()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${v("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("tgHomeTitle")}</b>
              ${D?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${W} ${m("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${D?a("tgHomeDescBonus"):a("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${m("star","sm")} ${a("tgHomeBtn")}</button>
        </div>
        `:"",F=e?`
        ${s}
        <div class="shop-row">
          <div class="shop-icon">${v("ticket","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("shopTicketTitle")}</b>
              ${p>0?`<span class="shop-active-pill" style="--pill-accent:#FFAD14">×${p}</span>`:""}
            </div>
            <div class="shop-desc">${a("shopTicketDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-ticket">${a("adBadge")} +1</button>
        </div>
        <div class="shop-row">
          <div class="shop-icon">${v("clock","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${a("shopHappyHourTitle")}</b>
              ${c}
            </div>
            <div class="shop-desc">${a("shopHappyHourDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-happy">${a("adBadge")} ${a("shopHappyHourDuration")}</button>
        </div>
      `:"",_="",k=e||f||E||B||_?`
      <div class="shop-section-label">${v("gift","sm")} ${a("shopSecBonuses")}</div>
      <div class="shop-list">
        ${_}
        ${B}
        ${f}
        ${E}
        ${F}
      </div>
      `:"";return`
      ${y?`
            <div class="shop-section-label">${v("crown","sm")} ${a("shopSecPremium")}</div>
            <div class="shop-list">${y}</div>
          `:""}
      ${k}
    `};i.open(`
    <div class="modal-card modal-wide shop-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${v("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${v("shop","lg")} ${a("shopTitle")}</div>
      </div>
      <div class="shop-body" data-role="shop-body">${l()}</div>
      <div class="shop-legal-links">
              <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
              <span aria-hidden="true">&bull;</span>
              <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
            </div>
    </div>
  `,o=>{let s=!1;const p=o.querySelector('[data-role="shop-body"]'),n=()=>{p&&(p.innerHTML=l(),y())},c=e=>{s=e,o.querySelectorAll(".shop-body button").forEach(r=>{r.dataset.buy?r.disabled=e||h.hasPurchase(r.dataset.buy):r.disabled=e})},y=()=>{p&&(p.querySelectorAll("[data-buy]").forEach(e=>{e.addEventListener("click",async()=>{if(s)return;const r=e.dataset.buy;c(!0),await h.buyProduct(r)?($.onIapPurchased(),b.playRarityFanfare("legendary"),t.onToast(`${a("purchased")}!`),t.onUpdated(),o.isConnected&&i.close()):o.isConnected&&c(!1)})}),p.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{s||(b.playClick(),N(Ea(H())),h.haptic("success"),h.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:$.data.currentLocation}),q()&&($.refillXray(w),b.playUpgrade(),t.onToast(`+${w} ${a("xrayScan")}!`),t.onUpdated(),n()))}),p.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{s||(b.playClick(),K(da(H()),a("tgStoryWidgetName"))&&(h.haptic("success"),h.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:$.data.currentLocation}),q()&&($.refillXray(w),b.playUpgrade(),t.onToast(`+${w} ${a("xrayScan")}!`),t.onUpdated(),n())))}),p.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(s)return;b.playClick(),Ca(()=>{u=!0,h.haptic("success"),h.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:$.data.currentLocation}),aa()&&($.refillXray(W),b.playUpgrade(),t.onToast(a("tgHomeAddedToast")),t.onUpdated()),o.isConnected&&n()})&&h.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:$.data.currentLocation})}),p.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(s)return;c(!0),await h.showRewardedVideo()?($.refillXray(3),b.playUpgrade(),t.onToast(`+3 ${a("xrayScan")}`),t.onUpdated(),o.isConnected&&i.close()):o.isConnected&&(t.onToast(a("adUnavailable")),c(!1))}),p.querySelector('[data-act="rv-ticket"]')?.addEventListener("click",async()=>{if(s)return;c(!0),await h.showRewardedVideo()?($.grantAuctionTicket(1),b.playRarityFanfare("rare"),t.onToast(`+1 ${a("shopTicketTitle")}!`),t.onUpdated(),o.isConnected&&(s=!1,n())):o.isConnected&&(t.onToast(a("adUnavailable")),c(!1))}),p.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(s)return;c(!0),await h.showRewardedVideo()?($.activateHappyHour(),b.playRarityFanfare("epic"),t.onToast(`${a("shopHappyHourTitle")} +25%!`),t.onUpdated(),o.isConnected&&(s=!1,n())):o.isConnected&&(t.onToast(a("adUnavailable")),c(!1))}))};y(),o.querySelectorAll('[data-act="close"]').forEach(e=>{e.addEventListener("click",()=>{b.playClick(),i.close()})}),J()&&ka(e=>{(e==="unsupported"||e==="added")&&(u=!0,e==="added"&&aa()&&($.refillXray(W),b.playUpgrade(),t.onToast(a("tgHomeAddedToast")),t.onUpdated()),o.isConnected&&n())}),o.querySelectorAll("[data-legal]").forEach(e=>{e.addEventListener("click",r=>{const f=window.Telegram?.WebApp;typeof f?.openLink=="function"&&(r.preventDefault(),f.openLink(e.href))})})})}function Ua(i,t,d,u){const l=Z[t.rarity],o=t.rarity==="common"?"museumHintCommon":t.rarity==="rare"||t.rarity==="epic"?"museumHintMid":"museumHintHigh",s=a("museumItemBonus").replace(/\+?%?\d+[.,]\d+%?/,'<b class="exhibit-bonus-pct">$&</b>');i.open(`
    <div class="modal-card exhibit-modal" style="--rar:${l.color}; --rar-glow:${l.glow}; --hall-color:${d.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${a("closeBtn")}">${v("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${v(d.icon,"sm")}
        <span>${R(d.name)}</span>
      </div>

      <div class="exhibit-stage ${u?"is-owned":"is-locked"} ${t.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${ma(t,{size:118})}</div>
      </div>

      <div class="exhibit-title">${u?R(t.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${l.darkText?"rar-dark":""}" style="background:${l.color}">${R(l.name)}</span>
        <span class="exhibit-status-pill ${u?"is-owned":"is-locked"}">
          ${u?`${m("check","xs")} ${a("museumCollectedTag")}`:`${m("lock","xs")} ${a("museumLockedTag")}`}
        </span>
      </div>

      ${u?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${a("estValue")}: <b>${g(t.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${s}</div>
            </div>
            ${G()?`<div class="exhibit-share-row">
                      <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                        ${m("share","sm")} ${a("tgShareBtn")}${V()?` +${w}`:""}
                      </button>
                      <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                        ${m("sparkle","sm")} ${a("tgStoryBtn")}
                      </button>
                    </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                      ${m("share","sm")} ${a("tgShareBtn")}${V()?` (+${w} ${a("xrayScan")})`:""}
                    </button>`}
          `:`<div class="exhibit-hint-box">${a(o)}</div>`}
    </div>
  `,p=>{if(u){const n=p.querySelector('[data-act="tg-share-exhibit"]'),c=p.querySelector('[data-act="tg-story-exhibit"]'),y=()=>{n&&(n.innerHTML=`${m("share","sm")} ${a("tgShareBtn")}`)};n?.addEventListener("click",()=>{b.playClick(),N(xa(H(),R(t.name),R(l.name),g(t.baseValue))),h.haptic("success"),h.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${t.rarity}`,location_id:$.data.currentLocation}),q()&&($.refillXray(w),b.playUpgrade(),y())}),c?.addEventListener("click",()=>{b.playClick(),K(da(H(),R(t.name),R(l.name),g(t.baseValue)),a("tgStoryWidgetName"))&&(h.haptic("success"),h.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${t.rarity}`,location_id:$.data.currentLocation}),q()&&($.refillXray(w),b.playUpgrade(),y()))})}p.querySelectorAll('[data-act="close"]').forEach(n=>{n.addEventListener("click",()=>{b.playClick(),i.close()})})})}function Va(i){}export{Ta as showDailyModal,Ra as showDailyParcelResultModal,Aa as showDuelInviteModal,Ma as showDuelResultModal,Ha as showLeaderboardModal,Ua as showMuseumExhibitModal,Fa as showOfflineModal,qa as showShopModal,Va as showWebDemoLimitModal};
