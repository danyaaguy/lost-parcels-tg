import{w as l,l as i,s as r}from"./bootstrapGame-nLHpxo-K.js";import"./index-BB8glJEc.js";import"./telegramShare-CJWtIMYQ.js";const u=["ru","en","tr","es","de","fr","pt","ko"];function v(n,o,e,d){if(!n.isConnected)return;n.innerHTML=`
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
          <button class="shop-dev-btn" type="button" data-dev="tier-gacha_box">Капсульный бокс</button>
          <button class="shop-dev-btn" type="button" data-dev="tier-furoshiki">Свёрток Фуросики</button>
          <button class="shop-dev-btn" type="button" data-dev="tier-lacquer">Лаковая шкатулка</button>
          <button class="shop-dev-btn" type="button" data-dev="tier-shogun_vault">Сундук Сёгуна</button>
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
          ${u.map(s=>`<button class="shop-dev-lang-btn ${l()===s?"is-active":""}" type="button" data-dev-lang="${s}">${s.toUpperCase()}</button>`).join("")}
        </div>

        <div class="shop-dev-bar">
          <button class="shop-dev-reset-btn" type="button" data-act="dev-reset">Сбросить прогресс (Dev)</button>
        </div>
      </div>
    </details>
  `,n.querySelectorAll("[data-dev]").forEach(s=>{s.addEventListener("click",()=>{if(d.isBusy())return;i.playClick();const t=s.dataset.dev;t==="coins-10k"?e.addCoins(1e4):t==="coins-10m"?e.addCoins(1e7):t==="xray-10"?e.addXray(10):t==="happy-hour"?e.activateHappyHour():t==="tier-golden"||t==="tier-lacquer"||t==="tier-gacha_box"||t==="tier-furoshiki"||t==="tier-shogun_vault"||t==="tier-safe"?(o.close(),e.spawnTier(t.replace("tier-",""))):t==="phase-restore"?(o.close(),e.launchRestoreUpgrade()):t==="phase-trade"?(o.close(),e.launchVipTrade()):t==="offline-modal"?(e.triggerOffline(),o.close()):t==="preset-tokyo-ready"?(o.close(),e.presetReadyForTokyo()):t==="preset-all-locs"?(o.close(),e.presetAllLocations()):t==="max-upgrades"?(e.maxUpgrades(),o.close()):t==="reset-daily"&&(e.resetDailyCooldowns(),d.rerenderBody())})}),n.querySelectorAll("[data-dev-lang]").forEach(s=>{s.addEventListener("click",()=>{if(d.isBusy())return;const t=s.dataset.devLang;t&&(i.playClick(),o.close(),e.setLanguage(t))})});const a=n.querySelector('[data-act="dev-reset"]');if(a){let s=!1,t=null;a.addEventListener("click",async()=>{if(!d.isBusy()){if(i.playClick(),!s){s=!0,a.classList.add("is-armed"),a.textContent="Точно сбросить? Нажми ещё раз",t!==null&&window.clearTimeout(t),t=window.setTimeout(()=>{s=!1,a.isConnected&&(a.classList.remove("is-armed"),a.textContent="Сбросить прогресс (Dev)")},5e3);return}t!==null&&window.clearTimeout(t),d.setBusy(!0),a.disabled=!0,a.textContent="Сбрасываю...",await r.resetProgressForDev(),window.location.reload()}})}}export{v as mountShopDevPanel};
