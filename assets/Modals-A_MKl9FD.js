import{u as k,t as e,n as F,b as g,f as y,s as v,D as V,C as Y,E as I,F as j,g as G,T as L,l as M,r as Q,G as X,H as U,J as Z,K,L as H,M as _,N as O,O as W,Q as z,S as J,U as R,V as ee,X as q,Y as te}from"./bootstrapGame-DPeyuhQP.js";import{p as u}from"./index-Cy-vJ7Q8.js";function B(h){return h.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function oe(h,t,r,$){const l=u.isRewardedAvailable();h.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${k("manager","hero")} ${k("ruble","hero")}</div>
      <div class="modal-title">${e("offlineTitle")}</div>
      <div class="modal-desc">${e("offlineDesc")}</div>
      <div class="modal-big-amount">+${F(t)}</div>
      <div class="modal-actions">
        ${l?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${e("collectDoubleAd")} • +${F(t*2)}
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${g("ruble","md")} ${e("collectNormal")} (+${F(t)})
        </button>
      </div>
    </div>
  `,o=>{let i=!1;const p=Array.from(o.querySelectorAll("button")),n=c=>{p.forEach(d=>{d.disabled=c})};o.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{i||y.pendingOfflineCoins<=0||(i=!0,n(!0),y.claimOfflineCoins(1),v.playCoins(),h.close(),r())}),o.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(i||y.pendingOfflineCoins<=0)return;i=!0,n(!0);const c=await u.showRewardedVideo();if(o.isConnected){if(y.pendingOfflineCoins<=0){h.close();return}c?(y.claimOfflineCoins(2),v.playRarityFanfare("epic"),h.close(),r()):(i=!1,n(!1),$?.(e("adUnavailable")))}})},{dismissible:!1})}function P(h){const t="#2B1B12",r="#FFF394",$="#FFE44D",l="#FFAD14",o="#DF8708",i="#FFFDF6",p=(d,a,s,f,T=!1)=>{const b=s*.72,x=f?Math.max(2,s*.14):Math.max(1.8,s*.12),E=T?l:$,S=T?"#EA930C":l,m=s/16,D=f?`<path d="M${(d+3.4*m).toFixed(1)} ${(a-3*m).toFixed(1)} A${(4.4*m).toFixed(1)} ${(4.4*m).toFixed(1)} 0 1 0 ${(d+3.4*m).toFixed(1)} ${(a+3*m).toFixed(1)} M${d.toFixed(1)} ${(a-5.8*m).toFixed(1)} V${(a+5.8*m).toFixed(1)}" fill="none" stroke="${t}" stroke-width="${(2.3*m).toFixed(1)}"/>`:"";return`
      <circle cx="${d}" cy="${(a+x).toFixed(1)}" r="${s}" fill="${o}" stroke="${t}" stroke-width="2.5"/>
      <circle cx="${d}" cy="${a}" r="${s}" fill="${E}" stroke="${t}" stroke-width="2.5"/>
      <circle cx="${d}" cy="${a}" r="${b.toFixed(1)}" fill="${S}"/>
      <path d="M${(d-s*.62).toFixed(1)} ${(a-s*.34).toFixed(1)} A${(s*.72).toFixed(1)} ${(s*.72).toFixed(1)} 0 0 1 ${(d+s*.25).toFixed(1)} ${(a-s*.68).toFixed(1)}" fill="none" stroke="${i}" stroke-width="2.2" opacity="0.88"/>
      ${D}
    `},n=(d,a,s,f,T,b=!1)=>{const x=(d-s).toFixed(1),E=(d+s).toFixed(1),S=(a+T).toFixed(1),m=a.toFixed(1),D=`M${x} ${m} V${S} A${s} ${f} 0 0 0 ${E} ${S} V${m} Z`,w=`M${(d+s*.25).toFixed(1)} ${m} V${(a+T+f*.968).toFixed(1)} A${s} ${f} 0 0 0 ${E} ${S} V${m} Z`,C=`M${(d-s*.68).toFixed(1)} ${(a+f*.62).toFixed(1)} V${(a+T+f*.62).toFixed(1)}`,A=b?`
        <ellipse cx="${d}" cy="${m}" rx="${(s*.64).toFixed(1)}" ry="${(f*.56).toFixed(1)}" fill="${l}"/>
        <path d="M${(d-s*.56).toFixed(1)} ${(a-f*.2).toFixed(1)} Q${d} ${(a-f*.78).toFixed(1)} ${(d+s*.44).toFixed(1)} ${(a-f*.26).toFixed(1)}" fill="none" stroke="${i}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${D}" fill="${l}"/>
      <path d="${w}" fill="${o}" opacity="0.72"/>
      <path d="${C}" stroke="${r}" stroke-width="3" opacity="0.7"/>
      <path d="${D}" fill="none" stroke="${t}" stroke-width="2.4"/>
      <ellipse cx="${d}" cy="${m}" rx="${s}" ry="${f}" fill="${$}" stroke="${t}" stroke-width="2.4"/>
      ${A}
    `};let c="";switch(h){case 1:c=`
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
        <circle cx="32" cy="33.5" r="8.5" fill="${$}" stroke="${t}" stroke-width="2.2"/>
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
        <circle cx="32" cy="21.8" r="6.5" fill="${$}" stroke="${t}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${i}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${$}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${$}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${t}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${t}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${t}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${$}" stroke="${t}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${t}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${t}" stroke-width="1.7"/>
      `;break;default:return c=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${r}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${$}"/>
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
        <path d="M56 7 L57.4 10.6 L61 12 L57.4 13.4 L56 17 L54.6 13.4 L51 12 L54.6 10.6 Z" fill="${i}" stroke="${t}" stroke-width="1.3"/>
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${c}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${c}</g></svg>`}function N(){const h=new Date,t=new Date(h.getFullYear(),h.getMonth(),h.getDate()+1,0,0,0),r=Math.max(0,Math.floor((t.getTime()-h.getTime())/1e3)),$=String(Math.floor(r/3600)).padStart(2,"0"),l=String(Math.floor(r%3600/60)).padStart(2,"0"),o=String(r%60).padStart(2,"0");return`${$}:${l}:${o}`}function ae(h,t,r){const $=y.canClaimDaily(),l=y.data.dailyStreak%V.length,o=$?l:-1,i=V.map((b,x)=>Y(x,y.data)),p=i[l],n=b=>$?b<l:l===0?!0:b<l,c=(b,x)=>{const E=n(x),S=x===o;return`
      <div
        class="daily-cell ${E?"claimed":""} ${S?"today":""}"
        ${S?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          ${E?g("check","xs"):""}
          <span>${S?e("dailyTodayTag"):`${e("dayLabel")} ${b.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${P(b.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${F(b.coins)}</div>
          <div class="daily-xray-chip">${g("xray","xs")} <span>+${b.xrayCharges}</span></div>
        </div>
      </div>
    `},d=i.slice(0,6).map(c).join(""),a=i[6],s=n(6),f=o===6,T=`
    <div
      class="daily-cell day7 ${s?"claimed":""} ${f?"today":""}"
      ${f?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${P(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${s?`${g("check","xs")} `:""}${e("dayLabel")} 7</span>
          ${f?`<span class="daily-grand-pill">${e("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${F(a.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${g("xray","xs")} +${a.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${g("parcel","xs")} ${e("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;h.open(`
    <div class="modal-card modal-wide daily-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${k("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${k("gift","lg")} ${e("dailyTitle")}</div>
        <div class="daily-subtitle">${e("dailySubtitle")}</div>
      </div>
      <div class="daily-grid">
        ${d}
        ${T}
      </div>
      <div class="modal-actions daily-actions">
        ${$?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${g("check","md")} ${e("claimBtn")} ${F(p.coins)}
              </button>
              ${u.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${e("collectDoubleAd")} • ${F(p.coins*2)}
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${g("check","xs")} <span>${e("claimedToday")}</span></div>
                <div class="daily-countdown-row">
                  <span>${e("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${N()}</b>
                </div>
              </div>
            `}
      </div>
    </div>
  `,b=>{let x=!1;const E=Array.from(b.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),S=w=>{E.forEach(C=>{C.disabled=w})},m=w=>{const C=y.claimDaily(w);C&&(r(`+${F(C.coins)} • +${C.xrayCharges} ${e("xrayScan")}`),h.close(),C.freeGolden&&t())};b.querySelectorAll('[data-act="claim"]').forEach(w=>{const C=()=>{x||(x=!0,S(!0),m(1))};w.addEventListener("click",C),w.tagName!=="BUTTON"&&w.addEventListener("keydown",A=>{(A.key==="Enter"||A.key===" ")&&(A.preventDefault(),C())})}),b.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(x)return;x=!0,S(!0);const w=await u.showRewardedVideo();if(!b.isConnected){if(w){const C=y.claimDaily(2);C&&(r(`+${F(C.coins)} • +${C.xrayCharges} ${e("xrayScan")}`),C.freeGolden&&t())}return}w?m(2):(x=!1,S(!1),r(e("adUnavailable")))}),b.querySelectorAll('[data-act="close"]').forEach(w=>{w.addEventListener("click",()=>{v.playClick(),h.close()})});const D=b.querySelector('[data-role="daily-timer"]');if(D){const w=window.setInterval(()=>{if(!D.isConnected){window.clearInterval(w);return}if(y.canClaimDaily()){window.clearInterval(w),ae(h,t,r);return}D.textContent=N()},1e3)}})}async function le(h){let t=null,r=null;const $=async()=>{await u.submitWealthScore(y.data.totalEarned);const l=await u.getWealthLeaderboard();if(!t||!t.isConnected)return;const o=l.length===0?`<div class="modal-hint">${e("leaderboardEmpty")}</div>`:l.map(i=>{const p=i.isPlayer&&i.name==="YOU"?e("playerYou"):i.name||e("playerGuest"),n=B(p);return`
            <div class="lb-row ${i.isPlayer?"me":""}">
              <span class="lb-rank">#${i.rank}</span>
              <span class="lb-name">${n}</span>
              <span class="lb-score">${F(i.score)}</span>
            </div>
          `}).join("");if(t.innerHTML=o,r&&r.isConnected)if(u.canSignIn()){r.style.display="flex",r.innerHTML=`
          <div class="modal-hint">${e("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${e("signInBtn")}</button>
        `;const i=r.querySelector('[data-act="sign-in"]');i?.addEventListener("click",async()=>{i.disabled=!0,v.playClick();const p=await u.signIn();!t||!t.isConnected||(p?(t.innerHTML='<div class="modal-hint">…</div>',await $()):i.disabled=!1)})}else r.style.display="none",r.innerHTML=""};h.open(`
    <div class="modal-card modal-wide" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${k("close","sm")}</button>
      <div class="modal-title">${k("trophy","lg")} ${e("leaderboardTitle")}</div>
      <div class="lb-self-worth">${e("netWorth")}: <b>${F(y.data.totalEarned)}</b></div>
      <div class="lb-list"><div class="modal-hint">…</div></div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,l=>{t=l.querySelector(".lb-list"),r=l.querySelector(".lb-signin-box"),l.querySelectorAll('[data-act="close"]').forEach(o=>{o.addEventListener("click",()=>{v.playClick(),h.close()})})}),await $()}function ne(h,t){const r=(o,i,p,n,c)=>{if(!u.isProductVisibleInShop(o))return"";const d=u.hasPurchase(o),a=u.getProductPriceInfo(o),s=a?.currencyIconUrl&&a.value?`<span class="iap-price-val">${B(a.value)}</span><img class="iap-currency-ico" src="${B(a.currencyIconUrl)}" alt="${B(a.currencyCode||"")}" width="19" height="19" decoding="async" />`:B(a?.label||u.getProductPrice(o)),f=!d&&c?.badge?`<span class="shop-bundle-pill">${B(c.badge)}</span>`:"";return`
      <div class="shop-row ${c?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${c?.featured?"is-bundle":""}">${k(i,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${p}</b>
            ${f}
          </div>
          <div class="shop-desc">${n}</div>
        </div>
        <button class="btn ${d?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${o}" ${d?"disabled":""}>
          ${d?`${g("check","sm")} ${e("purchased")}`:s}
        </button>
      </div>
    `};let $=!1;const l=()=>{const i=u.hasPurchase("unlimited_xray")?"":`
        <div class="shop-row">
          <div class="shop-icon">${k("battery","xl")}</div>
          <div class="shop-info">
            <b>${e("xrayScan")} +3</b>
            <div class="shop-desc">${e("xrayRefillDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-xray">${e("xrayRefillAd")}</button>
        </div>
      `,p=y.data.boosters.auctionTickets,n=z(y.data),c=n>0?`<span class="shop-active-pill" style="--pill-accent:#F05E1A">${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}</span>`:"",d=[r("tycoon_bundle","crown",e("iapTycoonBundleTitle"),e("iapTycoonBundleDesc"),{featured:!0,badge:e("iapBundleBadge")}),r("no_ads","noAds",e("iapNoAdsTitle"),e("iapNoAdsDesc")),r("vip_pass","star",e("iapVipPassTitle"),e("iapVipPassDesc")),r("master_pass","polisher",e("iapMasterPassTitle"),e("iapMasterPassDesc")),r("unlimited_xray","xray",e("iapXrayTitle"),e("iapXrayDesc"))].filter(Boolean).join(""),a=u.isRewardedAvailable(),s=U(),f=`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${k("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgShareInviteTitle")}</b>
              ${s?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${L} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${s?e("tgShareInviteDescBonus"):e("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${g("share","sm")} ${e("tgShareBtn")}</button>
        </div>
        `,T=X()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${k("sparkle","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgStoryTitle")}</b>
              ${s?`<span class="shop-active-pill" style="--pill-accent:#7C4DFF">+${L} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${s?e("tgStoryDescBonus"):e("tgStoryDesc")}</div>
          </div>
          <button class="btn btn-tg-story" type="button" data-act="tg-story">${g("sparkle","sm")} ${e("tgStoryBtn")}</button>
        </div>
        `:"",b=!J(),x=!$&&I()?`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${k("parcel","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgHomeTitle")}</b>
              ${b?`<span class="shop-active-pill" style="--pill-accent:#23A858">+${R} ${g("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${b?e("tgHomeDescBonus"):e("tgHomeDesc")}</div>
          </div>
          <button class="btn btn-tg-home" type="button" data-act="tg-homescreen">${g("star","sm")} ${e("tgHomeBtn")}</button>
        </div>
        `:"",E=a?`
        ${i}
        <div class="shop-row">
          <div class="shop-icon">${k("ticket","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("shopTicketTitle")}</b>
              ${p>0?`<span class="shop-active-pill" style="--pill-accent:#FFAD14">×${p}</span>`:""}
            </div>
            <div class="shop-desc">${e("shopTicketDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-ticket">${e("adBadge")} +1</button>
        </div>
        <div class="shop-row">
          <div class="shop-icon">${k("clock","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("shopHappyHourTitle")}</b>
              ${c}
            </div>
            <div class="shop-desc">${e("shopHappyHourDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-happy">${e("adBadge")} ${e("shopHappyHourDuration")}</button>
        </div>
      `:"",S="",m=a||f||T||x||S?`
      <div class="shop-section-label">${k("gift","sm")} ${e("shopSecBonuses")}</div>
      <div class="shop-list">
        ${S}
        ${x}
        ${f}
        ${T}
        ${E}
      </div>
      `:"";return`
      ${d?`
            <div class="shop-section-label">${k("crown","sm")} ${e("shopSecPremium")}</div>
            <div class="shop-list">${d}</div>
          `:""}
      ${m}
    `};h.open(`
    <div class="modal-card modal-wide shop-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${k("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${k("shop","lg")} ${e("shopTitle")}</div>
      </div>
      <div class="shop-body" data-role="shop-body">${l()}</div>
      <div class="shop-legal-links">
              <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
              <span aria-hidden="true">&bull;</span>
              <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
            </div>
    </div>
  `,o=>{let i=!1;const p=o.querySelector('[data-role="shop-body"]'),n=()=>{p&&(p.innerHTML=l(),d())},c=a=>{i=a,o.querySelectorAll(".shop-body button").forEach(s=>{s.dataset.buy?s.disabled=a||u.hasPurchase(s.dataset.buy):s.disabled=a})},d=()=>{p&&(p.querySelectorAll("[data-buy]").forEach(a=>{a.addEventListener("click",async()=>{if(i)return;const s=a.dataset.buy;c(!0),await u.buyProduct(s)?(y.onIapPurchased(),v.playRarityFanfare("legendary"),t.onToast(`${e("purchased")}!`),t.onUpdated(),o.isConnected&&h.close()):o.isConnected&&c(!1)})}),p.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{i||(v.playClick(),Z(te(H())),u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:y.data.currentLocation}),_()&&(y.refillXray(L),v.playUpgrade(),t.onToast(`+${L} ${e("xrayScan")}!`),t.onUpdated(),n()))}),p.querySelector('[data-act="tg-story"]')?.addEventListener("click",()=>{i||(v.playClick(),O(W(H()),e("tgStoryWidgetName"))&&(u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:"shop_story",location_id:y.data.currentLocation}),_()&&(y.refillXray(L),v.playUpgrade(),t.onToast(`+${L} ${e("xrayScan")}!`),t.onUpdated(),n())))}),p.querySelector('[data-act="tg-homescreen"]')?.addEventListener("click",()=>{if(i)return;v.playClick(),ee(()=>{$=!0,u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_added",location_id:y.data.currentLocation}),q()&&(y.refillXray(R),v.playUpgrade(),t.onToast(e("tgHomeAddedToast")),t.onUpdated()),o.isConnected&&n()})&&u.trackEvent("milestone_reached",{milestone_id:"tg_homescreen_prompt",location_id:y.data.currentLocation})}),p.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(i)return;c(!0),await u.showRewardedVideo()?(y.refillXray(3),v.playUpgrade(),t.onToast(`+3 ${e("xrayScan")}`),t.onUpdated(),o.isConnected&&h.close()):o.isConnected&&(t.onToast(e("adUnavailable")),c(!1))}),p.querySelector('[data-act="rv-ticket"]')?.addEventListener("click",async()=>{if(i)return;c(!0),await u.showRewardedVideo()?(y.grantAuctionTicket(1),v.playRarityFanfare("rare"),t.onToast(`+1 ${e("shopTicketTitle")}!`),t.onUpdated(),o.isConnected&&(i=!1,n())):o.isConnected&&(t.onToast(e("adUnavailable")),c(!1))}),p.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(i)return;c(!0),await u.showRewardedVideo()?(y.activateHappyHour(),v.playRarityFanfare("epic"),t.onToast(`${e("shopHappyHourTitle")} +25%!`),t.onUpdated(),o.isConnected&&(i=!1,n())):o.isConnected&&(t.onToast(e("adUnavailable")),c(!1))}))};d(),o.querySelectorAll('[data-act="close"]').forEach(a=>{a.addEventListener("click",()=>{v.playClick(),h.close()})}),I()&&j(a=>{(a==="unsupported"||a==="added")&&($=!0,a==="added"&&q()&&(y.refillXray(R),v.playUpgrade(),t.onToast(e("tgHomeAddedToast")),t.onUpdated()),o.isConnected&&n())}),o.querySelectorAll("[data-legal]").forEach(a=>{a.addEventListener("click",s=>{const f=window.Telegram?.WebApp;typeof f?.openLink=="function"&&(s.preventDefault(),f.openLink(a.href))})})})}function de(h,t,r,$){const l=G[t.rarity],o=t.rarity==="common"?"museumHintCommon":t.rarity==="rare"||t.rarity==="epic"?"museumHintMid":"museumHintHigh",i=e("museumItemBonus").replace(/\+?%?\d+[.,]\d+%?/,'<b class="exhibit-bonus-pct">$&</b>');h.open(`
    <div class="modal-card exhibit-modal" style="--rar:${l.color}; --rar-glow:${l.glow}; --hall-color:${r.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${k("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${k(r.icon,"sm")}
        <span>${M(r.name)}</span>
      </div>

      <div class="exhibit-stage ${$?"is-owned":"is-locked"} ${t.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${Q(t,{size:118})}</div>
      </div>

      <div class="exhibit-title">${$?M(t.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${l.darkText?"rar-dark":""}" style="background:${l.color}">${M(l.name)}</span>
        <span class="exhibit-status-pill ${$?"is-owned":"is-locked"}">
          ${$?`${g("check","xs")} ${e("museumCollectedTag")}`:`${g("lock","xs")} ${e("museumLockedTag")}`}
        </span>
      </div>

      ${$?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${e("estValue")}: <b>${F(t.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${i}</div>
            </div>
            ${X()?`<div class="exhibit-share-row">
                      <button class="btn btn-tg-share" type="button" data-act="tg-share-exhibit">
                        ${g("share","sm")} ${e("tgShareBtn")}${U()?` +${L}`:""}
                      </button>
                      <button class="btn btn-tg-story" type="button" data-act="tg-story-exhibit">
                        ${g("sparkle","sm")} ${e("tgStoryBtn")}
                      </button>
                    </div>`:`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                      ${g("share","sm")} ${e("tgShareBtn")}${U()?` (+${L} ${e("xrayScan")})`:""}
                    </button>`}
          `:`<div class="exhibit-hint-box">${e(o)}</div>`}
    </div>
  `,p=>{if($){const n=p.querySelector('[data-act="tg-share-exhibit"]'),c=p.querySelector('[data-act="tg-story-exhibit"]'),d=()=>{n&&(n.innerHTML=`${g("share","sm")} ${e("tgShareBtn")}`)};n?.addEventListener("click",()=>{v.playClick(),Z(K(H(),M(t.name),M(l.name),F(t.baseValue))),u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${t.rarity}`,location_id:y.data.currentLocation}),_()&&(y.refillXray(L),v.playUpgrade(),d())}),c?.addEventListener("click",()=>{v.playClick(),O(W(H(),M(t.name),M(l.name),F(t.baseValue)),e("tgStoryWidgetName"))&&(u.haptic("success"),u.trackEvent("milestone_reached",{milestone_id:"tg_story",target_id:`museum_${t.rarity}`,location_id:y.data.currentLocation}),_()&&(y.refillXray(L),v.playUpgrade(),d()))})}p.querySelectorAll('[data-act="close"]').forEach(n=>{n.addEventListener("click",()=>{v.playClick(),h.close()})})})}function re(h){}export{ae as showDailyModal,le as showLeaderboardModal,de as showMuseumExhibitModal,oe as showOfflineModal,ne as showShopModal,re as showWebDemoLimitModal};
