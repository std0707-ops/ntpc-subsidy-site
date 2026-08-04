const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#main-nav');

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  navigation.classList.toggle('open', !open);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  });
});

const subsidyData = {
  new: {
    label: '新購',
    heavy: { general: 4000, low: 14000 },
    light: { general: 2000, low: 12000 },
    quota: '年度名額上限 7,000 名；中低收入戶不受名額限制。',
    bonus: '新購方案不提供早鳥或雙汰舊加碼。'
  },
  p13: {
    label: '淘汰一至三期換購',
    heavy: { general: 10000, low: 20000 },
    light: { general: 6000, low: 16000 },
    quota: '基本補助年度名額上限 8,000 名；中低收入戶不受名額限制。',
    bonus: '另可能符合早鳥 10,000 元及雙汰舊 9,000 元加碼，均受名額與計畫條件限制。'
  },
  p4: {
    label: '淘汰四期換購',
    heavy: { general: 9000, low: 19000 },
    light: { general: 5000, low: 15000 },
    quota: '基本補助年度名額上限 8,000 名；中低收入戶不受名額限制。',
    bonus: '另可能符合早鳥 10,000 元及雙汰舊 9,000 元加碼，均受名額與計畫條件限制。'
  },
  p5: {
    label: '淘汰五期換購',
    heavy: { general: 8000, low: 18000 },
    light: { general: 4000, low: 14000 },
    quota: '基本補助年度名額上限 8,000 名；中低收入戶不受名額限制。',
    bonus: '另可能符合早鳥 10,000 元及雙汰舊 9,000 元加碼，均受名額與計畫條件限制。'
  },
  micro: {
    label: '一至三期換購微電車／電輔車',
    heavy: { general: 4000, low: 14000 },
    light: { general: 4000, low: 14000 },
    quota: '不設名額上限，但預算用罄即停止。',
    bonus: '此方案不提供新北市早鳥或雙汰舊加碼，官方表列亦無其他單位補助。'
  }
};

const calcForm = document.querySelector('.calc-form');
const vehicleFieldset = document.querySelector('#vehicle-fieldset');
const amountOutput = document.querySelector('#result-amount');
const titleOutput = document.querySelector('#result-title');
const quotaOutput = document.querySelector('#quota-note');
const bonusOutput = document.querySelector('#bonus-note');

function updateCalculator() {
  const program = calcForm.querySelector('[name="program"]:checked').value;
  const identity = calcForm.querySelector('[name="identity"]:checked').value;
  let vehicle = calcForm.querySelector('[name="vehicle"]:checked').value;
  const config = subsidyData[program];

  const micro = program === 'micro';
  vehicleFieldset.disabled = micro;
  vehicleFieldset.classList.toggle('disabled', micro);
  if (micro) vehicle = 'heavy';

  const amount = config[vehicle][identity];
  const vehicleLabel = micro ? '微電車／電輔車' : vehicle === 'heavy' ? '重型電動機車' : '輕型／小型輕型電動機車';
  const identityLabel = identity === 'low' ? '中低收入戶' : '一般民眾';

  amountOutput.innerHTML = `${amount.toLocaleString('zh-TW')}<small>元</small>`;
  titleOutput.textContent = micro ? `${config.label}・${identityLabel}` : `${config.label}${vehicleLabel}・${identityLabel}`;
  quotaOutput.textContent = config.quota;
  bonusOutput.textContent = config.bonus;
}

calcForm?.addEventListener('change', updateCalculator);

const pages = {
  1: { caption: '第 1 頁・資格與車型', alt: '補助作業要點第 1 頁：目的、申請對象、車型定義與申請數量' },
  2: { caption: '第 2 頁・線上申請文件', alt: '補助作業要點第 2 頁：線上申請文件、發票與特殊車型文件' },
  3: { caption: '第 3 頁・特殊文件與撥款', alt: '補助作業要點第 3 頁：繼承、代領、中低收入證明、撥款與撤銷規定' }
};

const guidelineImage = document.querySelector('#guideline-image');
const guidelineCaption = document.querySelector('#guideline-caption');

document.querySelectorAll('.page-button').forEach((button) => {
  button.addEventListener('click', () => {
    const page = button.dataset.page;
    const details = pages[page];
    if (!details || !guidelineImage || !guidelineCaption) return;

    guidelineImage.src = `assets/guidelines/page-${page}.jpg`;
    guidelineImage.alt = details.alt;
    guidelineCaption.textContent = details.caption;

    document.querySelectorAll('.page-button').forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
  });
});
