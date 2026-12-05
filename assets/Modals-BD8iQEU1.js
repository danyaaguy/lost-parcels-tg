import{u as g,t as e,n as S,b as x,f as u,s as w,D as R,C as U,g as Z,T as B,l as A,r as N,E as P,F as V,G as O,H as _,J as q,K as X,L as W}from"./bootstrapGame-CS-F76XN.js";import{p as h}from"./index-BGq-DO8Y.js";function D(c){return c.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function K(c,a,n,p){const t=h.isRewardedAvailable();c.open(`
    <div class="modal-card" role="dialog" aria-modal="true">
      <div class="modal-emoji">${g("manager","hero")} ${g("ruble","hero")}</div>
      <div class="modal-title">${e("offlineTitle")}</div>
      <div class="modal-desc">${e("offlineDesc")}</div>
      <div class="modal-big-amount">+${S(a)}</div>
      <div class="modal-actions">
        ${t?`<button class="btn btn-ad btn-wide" type="button" data-act="double">
                ${e("collectDoubleAd")} • +${S(a*2)}
              </button>`:""}
        <button class="btn btn-primary btn-wide" type="button" data-act="normal">
          ${x("ruble","md")} ${e("collectNormal")} (+${S(a)})
        </button>
      </div>
    </div>
  `,r=>{let s=!1;const y=Array.from(r.querySelectorAll("button")),l=$=>{y.forEach(i=>{i.disabled=$})};r.querySelector('[data-act="normal"]')?.addEventListener("click",()=>{s||u.pendingOfflineCoins<=0||(s=!0,l(!0),u.claimOfflineCoins(1),w.playCoins(),c.close(),n())}),r.querySelector('[data-act="double"]')?.addEventListener("click",async()=>{if(s||u.pendingOfflineCoins<=0)return;s=!0,l(!0);const $=await h.showRewardedVideo();if(r.isConnected){if(u.pendingOfflineCoins<=0){c.close();return}$?(u.claimOfflineCoins(2),w.playRarityFanfare("epic"),c.close(),n()):(s=!1,l(!1),p?.(e("adUnavailable")))}})},{dismissible:!1})}function H(c){const a="#2B1B12",n="#FFF394",p="#FFE44D",t="#FFAD14",r="#DF8708",s="#FFFDF6",y=(i,o,d,b,E=!1)=>{const f=d*.72,C=b?Math.max(2,d*.14):Math.max(1.8,d*.12),T=E?t:p,F=E?"#EA930C":t,v=d/16,M=b?`<path d="M${(i+3.4*v).toFixed(1)} ${(o-3*v).toFixed(1)} A${(4.4*v).toFixed(1)} ${(4.4*v).toFixed(1)} 0 1 0 ${(i+3.4*v).toFixed(1)} ${(o+3*v).toFixed(1)} M${i.toFixed(1)} ${(o-5.8*v).toFixed(1)} V${(o+5.8*v).toFixed(1)}" fill="none" stroke="${a}" stroke-width="${(2.3*v).toFixed(1)}"/>`:"";return`
      <circle cx="${i}" cy="${(o+C).toFixed(1)}" r="${d}" fill="${r}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${i}" cy="${o}" r="${d}" fill="${T}" stroke="${a}" stroke-width="2.5"/>
      <circle cx="${i}" cy="${o}" r="${f.toFixed(1)}" fill="${F}"/>
      <path d="M${(i-d*.62).toFixed(1)} ${(o-d*.34).toFixed(1)} A${(d*.72).toFixed(1)} ${(d*.72).toFixed(1)} 0 0 1 ${(i+d*.25).toFixed(1)} ${(o-d*.68).toFixed(1)}" fill="none" stroke="${s}" stroke-width="2.2" opacity="0.88"/>
      ${M}
    `},l=(i,o,d,b,E,f=!1)=>{const C=(i-d).toFixed(1),T=(i+d).toFixed(1),F=(o+E).toFixed(1),v=o.toFixed(1),M=`M${C} ${v} V${F} A${d} ${b} 0 0 0 ${T} ${F} V${v} Z`,m=`M${(i+d*.25).toFixed(1)} ${v} V${(o+E+b*.968).toFixed(1)} A${d} ${b} 0 0 0 ${T} ${F} V${v} Z`,k=`M${(i-d*.68).toFixed(1)} ${(o+b*.62).toFixed(1)} V${(o+E+b*.62).toFixed(1)}`,L=f?`
        <ellipse cx="${i}" cy="${v}" rx="${(d*.64).toFixed(1)}" ry="${(b*.56).toFixed(1)}" fill="${t}"/>
        <path d="M${(i-d*.56).toFixed(1)} ${(o-b*.2).toFixed(1)} Q${i} ${(o-b*.78).toFixed(1)} ${(i+d*.44).toFixed(1)} ${(o-b*.26).toFixed(1)}" fill="none" stroke="${s}" stroke-width="1.9" opacity="0.86"/>
      `:"";return`
      <path d="${M}" fill="${t}"/>
      <path d="${m}" fill="${r}" opacity="0.72"/>
      <path d="${k}" stroke="${n}" stroke-width="3" opacity="0.7"/>
      <path d="${M}" fill="none" stroke="${a}" stroke-width="2.4"/>
      <ellipse cx="${i}" cy="${v}" rx="${d}" ry="${b}" fill="${p}" stroke="${a}" stroke-width="2.4"/>
      ${L}
    `};let $="";switch(c){case 1:$=`
        <ellipse cx="32" cy="49" rx="15" ry="3.8" fill="rgba(43,27,18,0.15)"/>
        ${y(32,27,17,!0,!1)}
      `;break;case 2:$=`
        <ellipse cx="32" cy="49" rx="21" ry="4" fill="rgba(43,27,18,0.15)"/>
        ${y(40.5,23,13.5,!1,!0)}
        ${y(23.5,30,15.2,!0,!1)}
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
        <circle cx="32" cy="33.5" r="8.5" fill="${p}" stroke="${a}" stroke-width="2.2"/>
        <circle cx="32" cy="33.5" r="6" fill="${t}"/>
        <path d="M34.2 31.4 A3 3 0 1 0 34.2 35.6 M32 29.4 V37.6" fill="none" stroke="${a}" stroke-width="1.9"/>
        <!-- Grounding 3D coin in front-right -->
        ${l(46.5,43.5,8.2,3.6,3.2,!1)}
      `;break;case 6:$=`
        <ellipse cx="32" cy="50" rx="23" ry="4.4" fill="rgba(43,27,18,0.17)"/>
        <!-- Curved open wooden chest lid -->
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="#A85524"/>
        <path d="M21 13.4 V23 H26 V12.3 C24.2 12.5 22.5 12.9 21 13.4 Z" fill="${t}"/>
        <path d="M38 12.3 V23 H43 V13.4 C41.5 12.9 39.8 12.5 38 12.3 Z" fill="${t}"/>
        <path d="M14 23 C14 10.5 50 10.5 50 23 Z" fill="none" stroke="${a}" stroke-width="2.5"/>
        <!-- Dark chest interior + brimming mound of golden coins -->
        <rect x="14" y="21.5" width="36" height="9" rx="2" fill="#472110" stroke="${a}" stroke-width="2.2"/>
        <circle cx="23" cy="23.5" r="5.5" fill="${t}" stroke="${a}" stroke-width="2"/>
        <circle cx="41" cy="23.5" r="5.5" fill="${t}" stroke="${a}" stroke-width="2"/>
        <circle cx="32" cy="21.8" r="6.5" fill="${p}" stroke="${a}" stroke-width="2.1"/>
        <path d="M29 19.6 Q32 17.8 35 19.4" fill="none" stroke="${s}" stroke-width="1.8" opacity="0.9"/>
        <!-- Sturdy front chest body with golden straps & lock clasp -->
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="#C96D32"/>
        <rect x="13" y="39" width="38" height="8.5" rx="3" fill="#9E4E1F" opacity="0.72"/>
        <rect x="19" y="25.5" width="5.5" height="22" fill="${p}"/>
        <rect x="39.5" y="25.5" width="5.5" height="22" fill="${p}"/>
        <rect x="13" y="25.5" width="38" height="22" rx="4.5" fill="none" stroke="${a}" stroke-width="2.6"/>
        <line x1="19" y1="26" x2="19" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="24.5" y1="26" x2="24.5" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="39.5" y1="26" x2="39.5" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="45" y1="26" x2="45" y2="47" stroke="${a}" stroke-width="1.8"/>
        <line x1="14" y1="31.5" x2="50" y2="31.5" stroke="${a}" stroke-width="2"/>
        <!-- Central brass lock plate -->
        <rect x="27.5" y="27.5" width="9" height="9.5" rx="2.5" fill="${p}" stroke="${a}" stroke-width="2.2"/>
        <circle cx="32" cy="31.6" r="1.6" fill="${a}"/>
        <line x1="32" y1="32.8" x2="32" y2="34.8" stroke="${a}" stroke-width="1.7"/>
      `;break;default:return $=`
        <ellipse cx="32" cy="57.5" rx="23" ry="4.8" fill="rgba(120, 62, 6, 0.24)"/>
        <!-- Isometric Golden Cube faces (T=32,14 L=10,25 R=54,25 C=32,36 BL=10,46 BC=32,57 BR=54,46) -->
        <polygon points="32,14 54,25 32,36 10,25" fill="${n}"/>
        <polygon points="10,25 32,36 32,57 10,46" fill="${p}"/>
        <polygon points="32,36 54,25 54,46 32,57" fill="${t}"/>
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
      `,`<svg class="daily-hero-svg is-vip" viewBox="0 0 64 64" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${$}</g></svg>`}return`<svg class="daily-hero-svg" viewBox="0 0 64 56" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">${$}</g></svg>`}function I(){const c=new Date,a=new Date(c.getFullYear(),c.getMonth(),c.getDate()+1,0,0,0),n=Math.max(0,Math.floor((a.getTime()-c.getTime())/1e3)),p=String(Math.floor(n/3600)).padStart(2,"0"),t=String(Math.floor(n%3600/60)).padStart(2,"0"),r=String(n%60).padStart(2,"0");return`${p}:${t}:${r}`}function j(c,a,n){const p=u.canClaimDaily(),t=u.data.dailyStreak%R.length,r=p?t:-1,s=R.map((f,C)=>U(C,u.data)),y=s[t],l=f=>p?f<t:t===0?!0:f<t,$=(f,C)=>{const T=l(C),F=C===r;return`
      <div
        class="daily-cell ${T?"claimed":""} ${F?"today":""}"
        ${F?'data-act="claim" role="button" tabindex="0"':""}
      >
        <div class="daily-cell-head">
          ${T?x("check","xs"):""}
          <span>${F?e("dailyTodayTag"):`${e("dayLabel")} ${f.day}`}</span>
        </div>
        <div class="daily-cell-art">
          ${H(f.day)}
        </div>
        <div class="daily-cell-foot">
          <div class="daily-coins">${S(f.coins)}</div>
          <div class="daily-xray-chip">${x("xray","xs")} <span>+${f.xrayCharges}</span></div>
        </div>
      </div>
    `},i=s.slice(0,6).map($).join(""),o=s[6],d=l(6),b=r===6,E=`
    <div
      class="daily-cell day7 ${d?"claimed":""} ${b?"today":""}"
      ${b?'data-act="claim" role="button" tabindex="0"':""}
    >
      <div class="daily-day7-art">
        ${H(7)}
      </div>
      <div class="daily-day7-info">
        <div class="daily-day7-head">
          <span class="daily-day7-label">${d?`${x("check","xs")} `:""}${e("dayLabel")} 7</span>
          ${b?`<span class="daily-grand-pill">${e("dailyTodayTag")}</span>`:""}
        </div>
        <div class="daily-day7-chips">
          <span class="daily-d7-coins">${S(o.coins)}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-xray">${x("xray","xs")} +${o.xrayCharges}</span>
          <span class="daily-d7-dot" aria-hidden="true">·</span>
          <span class="daily-d7-item is-vip">${x("parcel","xs")} ${e("dailyVipShort")}</span>
        </div>
      </div>
    </div>
  `;c.open(`
    <div class="modal-card modal-wide daily-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${g("close","sm")}</button>
      <div class="daily-modal-head">
        <div class="modal-title">${g("gift","lg")} ${e("dailyTitle")}</div>
        <div class="daily-subtitle">${e("dailySubtitle")}</div>
      </div>
      <div class="daily-grid">
        ${i}
        ${E}
      </div>
      <div class="modal-actions daily-actions">
        ${p?`
              <button class="btn btn-primary btn-wide" type="button" data-act="claim">
                ${x("check","md")} ${e("claimBtn")} ${S(y.coins)}
              </button>
              ${h.isRewardedAvailable()?`<button class="btn btn-ad btn-wide" type="button" data-act="claim-double">
                      ${e("collectDoubleAd")} • ${S(y.coins*2)}
                    </button>`:""}
            `:`
              <div class="daily-claimed-banner">
                <div class="daily-claimed-title">${x("check","xs")} <span>${e("claimedToday")}</span></div>
                <div class="daily-countdown-row">
                  <span>${e("dailyNextIn")}</span>
                  <b class="daily-timer" data-role="daily-timer">${I()}</b>
                </div>
              </div>
            `}
      </div>
    </div>
  `,f=>{let C=!1;const T=Array.from(f.querySelectorAll('[data-act="claim"], [data-act="claim-double"]')),F=m=>{T.forEach(k=>{k.disabled=m})},v=m=>{const k=u.claimDaily(m);k&&(n(`+${S(k.coins)} • +${k.xrayCharges} ${e("xrayScan")}`),c.close(),k.freeGolden&&a())};f.querySelectorAll('[data-act="claim"]').forEach(m=>{const k=()=>{C||(C=!0,F(!0),v(1))};m.addEventListener("click",k),m.tagName!=="BUTTON"&&m.addEventListener("keydown",L=>{(L.key==="Enter"||L.key===" ")&&(L.preventDefault(),k())})}),f.querySelector('[data-act="claim-double"]')?.addEventListener("click",async()=>{if(C)return;C=!0,F(!0);const m=await h.showRewardedVideo();if(!f.isConnected){if(m){const k=u.claimDaily(2);k&&(n(`+${S(k.coins)} • +${k.xrayCharges} ${e("xrayScan")}`),k.freeGolden&&a())}return}m?v(2):(C=!1,F(!1),n(e("adUnavailable")))}),f.querySelectorAll('[data-act="close"]').forEach(m=>{m.addEventListener("click",()=>{w.playClick(),c.close()})});const M=f.querySelector('[data-role="daily-timer"]');if(M){const m=window.setInterval(()=>{if(!M.isConnected){window.clearInterval(m);return}if(u.canClaimDaily()){window.clearInterval(m),j(c,a,n);return}M.textContent=I()},1e3)}})}async function Q(c){let a=null,n=null;const p=async()=>{await h.submitWealthScore(u.data.totalEarned);const t=await h.getWealthLeaderboard();if(!a||!a.isConnected)return;const r=t.length===0?`<div class="modal-hint">${e("leaderboardEmpty")}</div>`:t.map(s=>{const y=s.isPlayer&&s.name==="YOU"?e("playerYou"):s.name||e("playerGuest"),l=D(y);return`
            <div class="lb-row ${s.isPlayer?"me":""}">
              <span class="lb-rank">#${s.rank}</span>
              <span class="lb-name">${l}</span>
              <span class="lb-score">${S(s.score)}</span>
            </div>
          `}).join("");if(a.innerHTML=r,n&&n.isConnected)if(h.canSignIn()){n.style.display="flex",n.innerHTML=`
          <div class="modal-hint">${e("leaderboardSignInHint")}</div>
          <button class="btn btn-primary btn-wide" type="button" data-act="sign-in">${e("signInBtn")}</button>
        `;const s=n.querySelector('[data-act="sign-in"]');s?.addEventListener("click",async()=>{s.disabled=!0,w.playClick();const y=await h.signIn();!a||!a.isConnected||(y?(a.innerHTML='<div class="modal-hint">…</div>',await p()):s.disabled=!1)})}else n.style.display="none",n.innerHTML=""};c.open(`
    <div class="modal-card modal-wide" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${g("close","sm")}</button>
      <div class="modal-title">${g("trophy","lg")} ${e("leaderboardTitle")}</div>
      <div class="lb-self-worth">${e("netWorth")}: <b>${S(u.data.totalEarned)}</b></div>
      <div class="lb-list"><div class="modal-hint">…</div></div>
      <div class="lb-signin-box" style="display:none"></div>
    </div>
  `,t=>{a=t.querySelector(".lb-list"),n=t.querySelector(".lb-signin-box"),t.querySelectorAll('[data-act="close"]').forEach(r=>{r.addEventListener("click",()=>{w.playClick(),c.close()})})}),await p()}function z(c,a){const n=(t,r,s,y,l)=>{if(!h.isProductVisibleInShop(t))return"";const $=h.hasPurchase(t),i=h.getProductPriceInfo(t),o=i?.currencyIconUrl&&i.value?`<span class="iap-price-val">${D(i.value)}</span><img class="iap-currency-ico" src="${D(i.currencyIconUrl)}" alt="${D(i.currencyCode||"")}" width="19" height="19" decoding="async" />`:D(i?.label||h.getProductPrice(t)),d=!$&&l?.badge?`<span class="shop-bundle-pill">${D(l.badge)}</span>`:"";return`
      <div class="shop-row ${l?.featured?"shop-row-bundle":""}">
        <div class="shop-icon ${l?.featured?"is-bundle":""}">${g(r,"xl")}</div>
        <div class="shop-info">
          <div class="shop-info-head">
            <b>${s}</b>
            ${d}
          </div>
          <div class="shop-desc">${y}</div>
        </div>
        <button class="btn ${$?"btn-secondary":"btn-primary"} iap-price-btn" type="button" data-buy="${t}" ${$?"disabled":""}>
          ${$?`${x("check","sm")} ${e("purchased")}`:o}
        </button>
      </div>
    `},p=()=>{const r=h.hasPurchase("unlimited_xray")?"":`
        <div class="shop-row">
          <div class="shop-icon">${g("battery","xl")}</div>
          <div class="shop-info">
            <b>${e("xrayScan")} +3</b>
            <div class="shop-desc">${e("xrayRefillDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-xray">${e("xrayRefillAd")}</button>
        </div>
      `,s=u.data.boosters.auctionTickets,y=X(u.data),l=y>0?`<span class="shop-active-pill" style="--pill-accent:#F05E1A">${Math.floor(y/60)}:${String(y%60).padStart(2,"0")}</span>`:"",$=[n("tycoon_bundle","crown",e("iapTycoonBundleTitle"),e("iapTycoonBundleDesc"),{featured:!0,badge:e("iapBundleBadge")}),n("no_ads","noAds",e("iapNoAdsTitle"),e("iapNoAdsDesc")),n("vip_pass","star",e("iapVipPassTitle"),e("iapVipPassDesc")),n("master_pass","polisher",e("iapMasterPassTitle"),e("iapMasterPassDesc")),n("unlimited_xray","xray",e("iapXrayTitle"),e("iapXrayDesc"))].filter(Boolean).join(""),i=h.isRewardedAvailable(),o=P(),d=`
        <div class="shop-row shop-row-tg-share">
          <div class="shop-icon">${g("share","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("tgShareInviteTitle")}</b>
              ${o?`<span class="shop-active-pill" style="--pill-accent:#0A92E6">+${B} ${x("xray","xs")}</span>`:""}
            </div>
            <div class="shop-desc">${o?e("tgShareInviteDescBonus"):e("tgShareInviteDesc")}</div>
          </div>
          <button class="btn btn-tg-share" type="button" data-act="tg-invite">${x("share","sm")} ${e("tgShareBtn")}</button>
        </div>
        `,b=i?`
        ${r}
        <div class="shop-row">
          <div class="shop-icon">${g("ticket","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("shopTicketTitle")}</b>
              ${s>0?`<span class="shop-active-pill" style="--pill-accent:#FFAD14">×${s}</span>`:""}
            </div>
            <div class="shop-desc">${e("shopTicketDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-ticket">${e("adBadge")} +1</button>
        </div>
        <div class="shop-row">
          <div class="shop-icon">${g("clock","xl")}</div>
          <div class="shop-info">
            <div class="shop-info-head">
              <b>${e("shopHappyHourTitle")}</b>
              ${l}
            </div>
            <div class="shop-desc">${e("shopHappyHourDesc")}</div>
          </div>
          <button class="btn btn-ad" type="button" data-act="rv-happy">${e("adBadge")} ${e("shopHappyHourDuration")}</button>
        </div>
      `:"",E="",f=i||d||E?`
      <div class="shop-section-label">${g("gift","sm")} ${e("shopSecBonuses")}</div>
      <div class="shop-list">
        ${E}
        ${d}
        ${b}
      </div>
      `:"";return`
      ${$?`
            <div class="shop-section-label">${g("crown","sm")} ${e("shopSecPremium")}</div>
            <div class="shop-list">${$}</div>
          `:""}
      ${f}
    `};c.open(`
    <div class="modal-card modal-wide shop-modal" role="dialog" aria-modal="true">
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${g("close","sm")}</button>
      <div class="shop-modal-head">
        <div class="modal-title">${g("shop","lg")} ${e("shopTitle")}</div>
      </div>
      <div class="shop-body" data-role="shop-body">${p()}</div>
      <div class="shop-legal-links">
              <a href="./privacy.html" target="_blank" rel="noopener noreferrer" data-legal="privacy">Privacy Policy</a>
              <span aria-hidden="true">&bull;</span>
              <a href="./terms.html" target="_blank" rel="noopener noreferrer" data-legal="terms">Terms of Use</a>
            </div>
    </div>
  `,t=>{let r=!1;const s=t.querySelector('[data-role="shop-body"]'),y=()=>{s&&(s.innerHTML=p(),$())},l=i=>{r=i,t.querySelectorAll(".shop-body button").forEach(o=>{o.dataset.buy?o.disabled=i||h.hasPurchase(o.dataset.buy):o.disabled=i})},$=()=>{s&&(s.querySelectorAll("[data-buy]").forEach(i=>{i.addEventListener("click",async()=>{if(r)return;const o=i.dataset.buy;l(!0),await h.buyProduct(o)?(u.onIapPurchased(),w.playRarityFanfare("legendary"),a.onToast(`${e("purchased")}!`),a.onUpdated(),t.isConnected&&c.close()):t.isConnected&&l(!1)})}),s.querySelector('[data-act="tg-invite"]')?.addEventListener("click",()=>{r||(w.playClick(),V(W(_())),h.haptic("success"),h.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:"shop_invite",location_id:u.data.currentLocation}),q()&&(u.refillXray(B),w.playUpgrade(),a.onToast(`+${B} ${e("xrayScan")}!`),a.onUpdated(),y()))}),s.querySelector('[data-act="rv-xray"]')?.addEventListener("click",async()=>{if(r)return;l(!0),await h.showRewardedVideo()?(u.refillXray(3),w.playUpgrade(),a.onToast(`+3 ${e("xrayScan")}`),a.onUpdated(),t.isConnected&&c.close()):t.isConnected&&(a.onToast(e("adUnavailable")),l(!1))}),s.querySelector('[data-act="rv-ticket"]')?.addEventListener("click",async()=>{if(r)return;l(!0),await h.showRewardedVideo()?(u.grantAuctionTicket(1),w.playRarityFanfare("rare"),a.onToast(`+1 ${e("shopTicketTitle")}!`),a.onUpdated(),t.isConnected&&(r=!1,y())):t.isConnected&&(a.onToast(e("adUnavailable")),l(!1))}),s.querySelector('[data-act="rv-happy"]')?.addEventListener("click",async()=>{if(r)return;l(!0),await h.showRewardedVideo()?(u.activateHappyHour(),w.playRarityFanfare("epic"),a.onToast(`${e("shopHappyHourTitle")} +25%!`),a.onUpdated(),t.isConnected&&(r=!1,y())):t.isConnected&&(a.onToast(e("adUnavailable")),l(!1))}))};$(),t.querySelectorAll('[data-act="close"]').forEach(i=>{i.addEventListener("click",()=>{w.playClick(),c.close()})}),t.querySelectorAll("[data-legal]").forEach(i=>{i.addEventListener("click",o=>{const d=window.Telegram?.WebApp;typeof d?.openLink=="function"&&(o.preventDefault(),d.openLink(i.href))})})})}function J(c,a,n,p){const t=Z[a.rarity],r=a.rarity==="common"?"museumHintCommon":a.rarity==="rare"||a.rarity==="epic"?"museumHintMid":"museumHintHigh",s=e("museumItemBonus").replace(/\+?%?\d+[.,]\d+%?/,'<b class="exhibit-bonus-pct">$&</b>');c.open(`
    <div class="modal-card exhibit-modal" style="--rar:${t.color}; --rar-glow:${t.glow}; --hall-color:${n.color}" role="dialog" aria-modal="true">
      <div class="rarity-top-bar"></div>
      <button class="modal-close-x" type="button" data-act="close" aria-label="${e("closeBtn")}">${g("close","sm")}</button>

      <div class="exhibit-hall-pill">
        ${g(n.icon,"sm")}
        <span>${A(n.name)}</span>
      </div>

      <div class="exhibit-stage ${p?"is-owned":"is-locked"} ${a.rarity==="mythic"?"is-mythic":""}">
        <div class="exhibit-art">${N(a,{size:118})}</div>
      </div>

      <div class="exhibit-title">${p?A(a.name):"???"}</div>

      <div class="exhibit-badges">
        <span class="rar-tag ${t.darkText?"rar-dark":""}" style="background:${t.color}">${A(t.name)}</span>
        <span class="exhibit-status-pill ${p?"is-owned":"is-locked"}">
          ${p?`${x("check","xs")} ${e("museumCollectedTag")}`:`${x("lock","xs")} ${e("museumLockedTag")}`}
        </span>
      </div>

      ${p?`
            <div class="exhibit-info-box">
              <div class="exhibit-val-line">${e("estValue")}: <b>${S(a.baseValue)}</b></div>
              <div class="exhibit-bonus-line">${s}</div>
            </div>
            ${`<button class="btn btn-tg-share btn-wide exhibit-share-btn" type="button" data-act="tg-share-exhibit">
                    ${x("share","sm")} ${e("tgShareBtn")}${P()?` (+${B} ${e("xrayScan")})`:""}
                  </button>`}
          `:`<div class="exhibit-hint-box">${e(r)}</div>`}
    </div>
  `,y=>{if(p){const l=y.querySelector('[data-act="tg-share-exhibit"]');l?.addEventListener("click",()=>{w.playClick(),V(O(_(),A(a.name),A(t.name),S(a.baseValue))),h.haptic("success"),h.trackEvent("milestone_reached",{milestone_id:"tg_share",target_id:`museum_${a.rarity}`,location_id:u.data.currentLocation}),q()&&(u.refillXray(B),w.playUpgrade(),l.innerHTML=`${x("share","sm")} ${e("tgShareBtn")}`)})}y.querySelectorAll('[data-act="close"]').forEach(l=>{l.addEventListener("click",()=>{w.playClick(),c.close()})})})}function aa(c){}export{j as showDailyModal,Q as showLeaderboardModal,J as showMuseumExhibitModal,K as showOfflineModal,z as showShopModal,aa as showWebDemoLimitModal};
