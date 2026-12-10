import{o as i,j as l,s as r}from"./bootstrapGame-w6hz1K3m.js";import"./index-BRyKjePR.js";import"./telegramShare-BYPRu4Vj.js";const u=["ru","en","tr","es","de","fr","pt","ko"];function b(n,o,t,d){if(!n.isConnected)return;n.innerHTML=`
    <details class="shop-dev-panel">
      <summary class="shop-dev-summary">Dev QA Tools</summary>
      <div class="shop-dev-content">
        <div class="shop-dev-group-title">Ресурсы</div>
        <div class="shop-dev-grid">
          <button class="shop-dev-btn" type="button" data-dev="coins-10k">+10 тыс. ₵</button>
          <button class="shop-dev-btn" type="button" data-dev="coins-10m">+10 млн ₵</button>
          <button class="shop-dev-btn" type="button" data-dev="xray-10">+10 Рентген</button>
          <button class="shop-dev-btn" type="button" data-dev="happy-hour">Счастливый час</button>
        </div>

        <div class="shop-dev-group-title">Тест механик</div>
        <div class="shop-dev-grid">
          <button class="shop-dev-btn" type="button" data-dev="tier-golden">Золотой ящик</button>
          <button class="shop-dev-btn" type="button" data-dev="tier-lacquer">Лаковая шкатулка</button>
          <button class="shop-dev-btn" type="button" data-dev="tier-safe">Сейф</button>
          <button class="shop-dev-btn" type="button" data-dev="phase-restore">Чистка + Апгрейд</button>
          <button class="shop-dev-btn" type="button" data-dev="phase-trade">Прилавок / Аукцион</button>
          <button class="shop-dev-btn" type="button" data-dev="offline-modal">Оффлайн-доход</button>
        </div>

        <div class="shop-dev-group-title">Пресеты прогресса</div>
        <div class="shop-dev-grid">
          <button class="shop-dev-btn" type="button" data-dev="preset-tokyo-ready">Готов к Токио</button>
          <button class="shop-dev-btn" type="button" data-dev="preset-all-locs">Всё (10/10)</button>
          <button class="shop-dev-btn" type="button" data-dev="max-upgrades">Апгрейды МАКС</button>
          <button class="shop-dev-btn" type="button" data-dev="reset-daily">Сброс дня / дуэли</button>
        </div>

        <div class="shop-dev-group-title">Язык (QA)</div>
        <div class="shop-dev-langs">
          ${u.map(s=>`<button class="shop-dev-lang-btn ${i()===s?"is-active":""}" type="button" data-dev-lang="${s}">${s.toUpperCase()}</button>`).join("")}
        </div>

        <div class="shop-dev-bar">
          <button class="shop-dev-reset-btn" type="button" data-act="dev-reset">Сбросить прогресс (Dev)</button>
        </div>
      </div>
    </details>
  `,n.querySelectorAll("[data-dev]").forEach(s=>{s.addEventListener("click",()=>{if(d.isBusy())return;l.playClick();const e=s.dataset.dev;e==="coins-10k"?t.addCoins(1e4):e==="coins-10m"?t.addCoins(1e7):e==="xray-10"?t.addXray(10):e==="happy-hour"?t.activateHappyHour():e==="tier-golden"||e==="tier-lacquer"||e==="tier-safe"?(o.close(),t.spawnTier(e.replace("tier-",""))):e==="phase-restore"?(o.close(),t.launchRestoreUpgrade()):e==="phase-trade"?(o.close(),t.launchVipTrade()):e==="offline-modal"?(t.triggerOffline(),o.close()):e==="preset-tokyo-ready"?(o.close(),t.presetReadyForTokyo()):e==="preset-all-locs"?(o.close(),t.presetAllLocations()):e==="max-upgrades"?(t.maxUpgrades(),o.close()):e==="reset-daily"&&(t.resetDailyCooldowns(),d.rerenderBody())})}),n.querySelectorAll("[data-dev-lang]").forEach(s=>{s.addEventListener("click",()=>{if(d.isBusy())return;const e=s.dataset.devLang;e&&(l.playClick(),o.close(),t.setLanguage(e))})});const a=n.querySelector('[data-act="dev-reset"]');if(a){let s=!1,e=null;a.addEventListener("click",async()=>{if(!d.isBusy()){if(l.playClick(),!s){s=!0,a.classList.add("is-armed"),a.textContent="Точно сбросить? Нажми ещё раз",e!==null&&window.clearTimeout(e),e=window.setTimeout(()=>{s=!1,a.isConnected&&(a.classList.remove("is-armed"),a.textContent="Сбросить прогресс (Dev)")},5e3);return}e!==null&&window.clearTimeout(e),d.setBusy(!0),a.disabled=!0,a.textContent="Сбрасываю...",await r.resetProgressForDev(),window.location.reload()}})}}export{b as mountShopDevPanel};
