/* ═══════════════════════════════════════════
   RentPro KZ — app.js
   Лабораторная работа №9 | Вариант №15
   Тема: Сервис аренды вещей посуточно
   ═══════════════════════════════════════════ */

'use strict';

// ════════════════════════════════════════════
// 1. ДАННЫЕ
// ════════════════════════════════════════════

const ITEMS = [
  {
    id: 1, name: 'Перфоратор SDS-Plus', brand: 'Bosch', category: 'Инструменты',
    emoji: '🔨', price: 2000, deposit: 5000, rating: 4.8, reviewCount: 34,
    available: true, delivery: true, condition: 'Отличное',
    desc: 'Профессиональный перфоратор для сверления бетона, кирпича, камня. Мощность 800 Вт, 3 режима работы: сверление, удар+сверление, долбление. SDS-Plus патрон.',
    tags: ['Бетон', 'Кирпич', '800 Вт']
  },
  {
    id: 2, name: 'Шуруповерт 18V', brand: 'DeWalt', category: 'Инструменты',
    emoji: '🔩', price: 1500, deposit: 3000, rating: 4.5, reviewCount: 21,
    available: true, delivery: false, condition: 'Хорошее',
    desc: 'Аккумуляторный шуруповерт с двумя батареями 18В. Крутящий момент 65 Нм, 2 скорости. Идеален для монтажа мебели и лёгких строительных работ.',
    tags: ['18В', '2 батареи', '65 Нм']
  },
  {
    id: 3, name: 'Дрель ударная', brand: 'Makita', category: 'Инструменты',
    emoji: '🪛', price: 1000, deposit: 2000, rating: 4.2, reviewCount: 15,
    available: true, delivery: true, condition: 'Хорошее',
    desc: 'Электрическая ударная дрель 750 Вт. Подходит для сверления дерева, металла, кирпича. Регулировка оборотов, реверс.',
    tags: ['750 Вт', 'Реверс', 'Ударный режим']
  },
  {
    id: 4, name: 'Угловая шлифмашина 125мм', brand: 'METABO', category: 'Инструменты',
    emoji: '⚙️', price: 1800, deposit: 4000, rating: 4.7, reviewCount: 28,
    available: false, delivery: true, condition: 'Отличное',
    desc: 'Болгарка 125мм 1400 Вт. Резка металла, бетона, керамики. Шлифовка поверхностей. Защита от случайного пуска.',
    tags: ['125мм', '1400 Вт', 'Металл/Бетон']
  },
  {
    id: 5, name: 'Сварочный аппарат 200А', brand: 'ESAB', category: 'Техника',
    emoji: '🔥', price: 3500, deposit: 10000, rating: 4.9, reviewCount: 12,
    available: true, delivery: true, condition: 'Отличное',
    desc: 'Профессиональный инверторный сварочный аппарат 200А. MMA электродная сварка. КПД 80%, защита от перегрева. Работает от генератора.',
    tags: ['200А', 'Инвертор', 'MMA']
  },
  {
    id: 6, name: 'Бетономешалка 130л', brand: 'Energomash', category: 'Техника',
    emoji: '🪣', price: 2500, deposit: 7000, rating: 4.3, reviewCount: 8,
    available: true, delivery: false, condition: 'Хорошее',
    desc: 'Электрическая бетономешалка 130л, 1100 Вт. Рабочий объём 100л. Подходит для замеса бетона, цементного раствора, штукатурки.',
    tags: ['130л', '1100 Вт', 'Бетон/Раствор']
  },
  {
    id: 7, name: 'Компрессор поршневой 100л', brand: 'Fubag', category: 'Техника',
    emoji: '💨', price: 1200, deposit: 4500, rating: 4.6, reviewCount: 19,
    available: true, delivery: true, condition: 'Хорошее',
    desc: 'Масляный поршневой компрессор 100л, 10 бар. Производительность 320 л/мин. Для краскопульта, пневмогайковёрта, пневмопистолета.',
    tags: ['100л', '10 бар', 'Пневмо']
  },
  {
    id: 8, name: 'Штроборез 125мм', brand: 'Makita', category: 'Инструменты',
    emoji: '🗡️', price: 2200, deposit: 6000, rating: 4.8, reviewCount: 9,
    available: false, delivery: true, condition: 'Отличное',
    desc: 'Штроборез для прокладки кабельных каналов. Глубина штробы до 40 мм, ширина до 32 мм. Встроенный пылесборник. Плавный пуск.',
    tags: ['40мм глубина', 'Пылесборник', '1400 Вт']
  }
];

const REVIEWS = {
  1: [
    { user: 'Алексей К.', stars: 5, text: 'Отличный перфоратор! Справился с монолитным бетоном. Вернул без проблем, залог вернули в тот же день.', date: '12.05.2025' },
    { user: 'Марат С.', stars: 5, text: 'Брал на выходные для ремонта ванной. Работает как часы, всё чисто. Однозначно рекомендую сервис.', date: '03.04.2025' },
    { user: 'Ирина Л.', stars: 4, text: 'Хорошее состояние, но вес приличный. Для новичка лучше взять лёгкую модель.', date: '15.03.2025' },
  ],
  2: [
    { user: 'Дмитрий П.', stars: 4, text: 'Шуруповёрт нормальный, но одна батарея держала хуже чем ожидал. В целом доволен.', date: '20.05.2025' },
    { user: 'Светлана О.', stars: 5, text: 'Собирала кухню — справился идеально. Доставка была чёткая, в срок.', date: '01.05.2025' },
  ],
  5: [
    { user: 'Олег Н.', stars: 5, text: 'Профессиональный аппарат. Шов ровный, брызг минимум. Буду брать снова.', date: '01.06.2025' },
  ],
  7: [
    { user: 'Владимир Р.', stars: 5, text: 'Компрессор мощный, не шумит больше обычного. Покрасил гараж за 2 часа.', date: '18.04.2025' },
    { user: 'Канат М.', stars: 4, text: 'Хорошее оборудование. Привезли вовремя, упаковано аккуратно.', date: '25.03.2025' },
  ],
};

// Занятые даты (демо-данные)
const BOOKED_DATES = {
  4: ['2025-06-10', '2025-06-11', '2025-06-12', '2025-06-13', '2025-06-14'],
  8: ['2025-06-15', '2025-06-16', '2025-06-17'],
};

// ════════════════════════════════════════════
// 2. СОСТОЯНИЕ ПРИЛОЖЕНИЯ
// ════════════════════════════════════════════

const State = {
  currentPage: 'catalog',
  currentItem: null,
  currentTab: 'active',
  filterCat: 'Все',
  filterPrice: 99999,
  filterDelivery: false,
  filterAvail: false,
  filterSort: 'default',
  rentals: [],
  favorites: new Set(),
  notifications: [],
  calMonth: new Date(),
  bookedDates: JSON.parse(JSON.stringify(BOOKED_DATES)), // deep copy
  items: JSON.parse(JSON.stringify(ITEMS)),
};

// ════════════════════════════════════════════
// 3. НАВИГАЦИЯ
// ════════════════════════════════════════════

function navigate(page) {
  State.currentPage = page;

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page)?.classList.add('active');

  document.querySelectorAll('.nav-btn, .bnav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === page);
  });

  if (page === 'catalog')       renderCatalog();
  if (page === 'profile')       renderProfile();
  if (page === 'notifications') renderNotifications();
}

// ════════════════════════════════════════════
// 4. КАТАЛОГ
// ════════════════════════════════════════════

function initCatalog() {
  // Category chips
  const cats = ['Все', ...new Set(ITEMS.map(i => i.category))];
  const chipContainer = document.getElementById('cat-chips');
  chipContainer.innerHTML = cats.map(c => `
    <button class="chip ${c === State.filterCat ? 'active' : ''}"
      onclick="setCategory('${c}')">${c}
    </button>
  `).join('');
}

function setCategory(cat) {
  State.filterCat = cat;
  document.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('active', c.textContent.trim() === cat);
  });
  renderCatalog();
}

function applyFilters() {
  State.filterPrice    = Number(document.getElementById('filter-price').value);
  State.filterSort     = document.getElementById('filter-sort').value;
  State.filterDelivery = document.getElementById('filter-delivery').checked;
  State.filterAvail    = document.getElementById('filter-avail').checked;
  renderCatalog();
}

function getFilteredItems() {
  let list = State.items.filter(item => {
    if (State.filterCat !== 'Все' && item.category !== State.filterCat) return false;
    if (item.price > State.filterPrice) return false;
    if (State.filterDelivery && !item.delivery) return false;
    if (State.filterAvail && !item.available) return false;
    return true;
  });

  const s = State.filterSort;
  if (s === 'price_asc')  list.sort((a,b) => a.price - b.price);
  if (s === 'price_desc') list.sort((a,b) => b.price - a.price);
  if (s === 'rating')     list.sort((a,b) => b.rating - a.rating);

  return list;
}

function renderCatalog() {
  const list = getFilteredItems();
  document.getElementById('results-count').textContent = `Найдено: ${list.length} товаров`;

  const grid = document.getElementById('catalog-grid');
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <span class="es-icon">🔍</span>
      <h3>Ничего не найдено</h3>
      <p>Попробуйте изменить фильтры</p>
    </div>`;
    return;
  }

  grid.innerHTML = list.map(item => `
    <div class="item-card ${item.available ? '' : 'unavailable'}" onclick="openItem(${item.id})">
      <div class="item-card-img">
        ${item.emoji}
        <span class="status-pill ${item.available ? 'avail' : 'unavail'}">
          ${item.available ? '● Доступно' : '● Занято'}
        </span>
        <button class="fav-btn" onclick="toggleFav(event, ${item.id})" title="В избранное">
          ${State.favorites.has(item.id) ? '❤️' : '🤍'}
        </button>
      </div>
      <div class="item-card-body">
        <div class="item-brand">${item.brand} · ${item.condition}</div>
        <div class="item-name">${item.name}</div>
        <div class="item-meta">
          <div class="item-price">${item.price.toLocaleString('ru-RU')} ₸<span>/день</span></div>
          <div class="item-rating">★ ${item.rating} <small>(${item.reviewCount})</small></div>
        </div>
        <div class="item-tags">
          ${item.delivery ? '<span class="tag delivery">🚚 Доставка</span>' : ''}
          <span class="tag deposit">💰 Залог ${item.deposit.toLocaleString('ru-RU')}₸</span>
          ${item.tags.slice(0,1).map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

// ════════════════════════════════════════════
// 5. ДЕТАЛЬНАЯ СТРАНИЦА ТОВАРА
// ════════════════════════════════════════════

function openItem(id) {
  const item = State.items.find(i => i.id === id);
  if (!item) return;
  State.currentItem = item;
  navigate('item');

  const reviews = REVIEWS[id] || [];
  const reviewsHTML = reviews.length
    ? reviews.map(r => `
        <div class="review-card">
          <div class="review-top">
            <span class="review-user">${r.user}</span>
            <span class="review-date">${r.date}</span>
          </div>
          <div class="review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
          <div class="review-text">${r.text}</div>
        </div>
      `).join('')
    : '<p class="no-reviews">Отзывов пока нет. Будьте первым!</p>';

  document.getElementById('item-detail-content').innerHTML = `
    <div class="detail-wrap">
      <div class="detail-top">
        <div class="detail-icon-box">${item.emoji}</div>
        <div class="detail-info">
          <div class="detail-brand">${item.brand} · Категория: ${item.category} · Состояние: ${item.condition}</div>
          <div class="detail-name">${item.name}</div>
          <div class="detail-rating">★ ${item.rating} &nbsp;<small style="color:var(--text3)">(${item.reviewCount} отзывов)</small></div>
          <div class="detail-price-wrap">
            <div class="detail-price">${item.price.toLocaleString('ru-RU')} ₸ <small>/день</small></div>
            <div class="detail-deposit">🔒 Залог: ${item.deposit.toLocaleString('ru-RU')} ₸</div>
          </div>
        </div>
      </div>

      <div class="detail-desc">${item.desc}</div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;">
        ${item.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        ${item.delivery ? '<span class="tag delivery">🚚 Доставка доступна</span>' : '<span class="tag">🏃 Только самовывоз</span>'}
      </div>

      <div class="detail-action-row">
        ${item.available
          ? `<button class="btn btn-primary" onclick="openRentModal()">🛒 Арендовать</button>`
          : `<button class="btn btn-disabled" disabled>✗ Сейчас занято</button>`
        }
        <button class="btn btn-secondary" onclick="openCalModal(${item.id})">📅 Календарь</button>
        <button class="btn btn-secondary" onclick="toggleFav(null, ${item.id})" id="fav-detail-btn">
          ${State.favorites.has(item.id) ? '❤️ В избранном' : '🤍 В избранное'}
        </button>
      </div>

      <div class="reviews-section">
        <div class="section-title">Отзывы покупателей</div>
        ${reviewsHTML}
      </div>
    </div>
  `;
}

// ════════════════════════════════════════════
// 6. ИЗБРАННОЕ
// ════════════════════════════════════════════

function toggleFav(e, id) {
  if (e) e.stopPropagation();
  if (State.favorites.has(id)) State.favorites.delete(id);
  else State.favorites.add(id);

  // Update card button
  if (State.currentPage === 'catalog') renderCatalog();
  if (State.currentPage === 'item')    openItem(id);
  updateBadges();
}

// ════════════════════════════════════════════
// 7. МОДАЛ АРЕНДЫ
// ════════════════════════════════════════════

function openRentModal() {
  const item = State.currentItem;
  if (!item) return;

  const today = new Date().toISOString().split('T')[0];

  document.getElementById('modal-body').innerHTML = `
    <div class="form-row">
      <label class="form-label">Товар</label>
      <div style="display:flex;align-items:center;gap:10px;background:var(--bg3);padding:10px 12px;border-radius:var(--radius-sm);border:1px solid var(--line)">
        <span style="font-size:24px">${item.emoji}</span>
        <div>
          <div style="font-weight:700">${item.name}</div>
          <div style="font-size:12px;color:var(--text3)">${item.brand} · ${item.price.toLocaleString('ru-RU')} ₸/день</div>
        </div>
      </div>
    </div>

    <div class="form-row">
      <label class="form-label">Дата начала аренды</label>
      <input type="date" class="form-input" id="rent-date" min="${today}" value="${today}" onchange="updateCalc()" />
    </div>

    <div class="form-row">
      <label class="form-label">Количество дней: <strong id="days-val" style="color:var(--orange)">1</strong></label>
      <div class="slider-wrap">
        <input type="range" id="rent-days" min="1" max="30" value="1" oninput="updateDays(this.value)" />
        <div class="slider-row"><span>1 день</span><span>30 дней</span></div>
      </div>
    </div>

    ${item.delivery ? `
    <div class="form-row">
      <label class="delivery-check">
        <input type="checkbox" id="rent-delivery" onchange="updateCalc()" />
        🚚 Доставка до адреса <span style="color:var(--text3);font-size:12px">(+500 ₸)</span>
      </label>
    </div>` : ''}

    <div class="calc-box">
      <div class="calc-title">💰 Расчёт стоимости</div>
      <div class="calc-row" id="calc-rent-row">
        <span>Аренда (1 д × ${item.price.toLocaleString('ru-RU')} ₸)</span>
        <span>${item.price.toLocaleString('ru-RU')} ₸</span>
      </div>
      <div class="calc-row" id="calc-delivery-row" style="display:none">
        <span>Доставка</span><span>500 ₸</span>
      </div>
      <div class="calc-row deposit" id="calc-deposit-row">
        <span>🔒 Залог (возвратный)</span>
        <span>${item.deposit.toLocaleString('ru-RU')} ₸</span>
      </div>
      <div class="calc-row total" id="calc-total-row">
        <span>ИТОГО к оплате</span>
        <span>${(item.price + item.deposit).toLocaleString('ru-RU')} ₸</span>
      </div>
      <div class="calc-note">✅ Залог возвращается при сдаче вещи в целости в срок</div>
      <div class="calc-note" id="calc-date-hint"></div>
    </div>

    <div class="modal-actions">
      <button class="btn btn-primary" onclick="confirmRent()">✅ Подтвердить аренду</button>
      <button class="btn btn-secondary" onclick="closeRentModal()">Отмена</button>
    </div>
  `;

  document.getElementById('rent-modal').classList.remove('hidden');
}

function updateDays(val) {
  document.getElementById('days-val').textContent = val;
  updateCalc();
}

function updateCalc() {
  const item = State.currentItem;
  const days     = parseInt(document.getElementById('rent-days')?.value || 1);
  const delivery = document.getElementById('rent-delivery')?.checked || false;
  const dateVal  = document.getElementById('rent-date')?.value;

  const rentCost  = item.price * days;
  const delivCost = delivery ? 500 : 0;
  const total     = rentCost + delivCost + item.deposit;

  document.getElementById('calc-rent-row').innerHTML = `
    <span>Аренда (${days} д × ${item.price.toLocaleString('ru-RU')} ₸)</span>
    <span>${rentCost.toLocaleString('ru-RU')} ₸</span>`;

  const delivRow = document.getElementById('calc-delivery-row');
  if (delivRow) delivRow.style.display = delivery ? 'flex' : 'none';

  document.getElementById('calc-total-row').innerHTML = `
    <span>ИТОГО к оплате</span>
    <span>${total.toLocaleString('ru-RU')} ₸</span>`;

  if (dateVal) {
    const start  = new Date(dateVal);
    const end    = new Date(start);
    end.setDate(end.getDate() + days);
    const hint = document.getElementById('calc-date-hint');
    if (hint) hint.textContent = `📅 Аренда: ${formatDate(start)} → Сдать до: ${formatDate(end)}`;
  }
}

function confirmRent() {
  const item     = State.currentItem;
  const days     = parseInt(document.getElementById('rent-days').value);
  const delivery = document.getElementById('rent-delivery')?.checked || false;
  const dateVal  = document.getElementById('rent-date').value;

  const start = new Date(dateVal);
  const end   = new Date(start);
  end.setDate(end.getDate() + days);

  const rentCost = item.price * days;
  const total    = rentCost + (delivery ? 500 : 0);

  const rental = {
    id:        Date.now(),
    itemId:    item.id,
    itemName:  item.name,
    emoji:     item.emoji,
    start, end, days,
    total, deposit: item.deposit,
    delivery,
    status: 'active',
  };
  State.rentals.push(rental);

  // Mark dates booked
  if (!State.bookedDates[item.id]) State.bookedDates[item.id] = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    State.bookedDates[item.id].push(isoDate(d));
  }

  // Mark unavailable if long rental
  if (days >= 2) {
    State.items = State.items.map(it => it.id === item.id ? { ...it, available: false } : it);
    State.currentItem = { ...item, available: false };
  }

  closeRentModal();

  pushNotif(`✅ Аренда «${item.name}» оформлена! Вернуть до ${formatDate(end)}.`, 'success');
  setTimeout(() => {
    pushNotif(`⏰ Напоминание: «${item.name}» нужно вернуть ${formatDate(end)}.`, 'warning');
  }, 10000);

  updateBadges();
}

function closeRentModal() {
  document.getElementById('rent-modal').classList.add('hidden');
}

// ════════════════════════════════════════════
// 8. МОДАЛ КАЛЕНДАРЯ
// ════════════════════════════════════════════

function openCalModal(itemId) {
  State.calMonth = new Date();
  renderCalModal(itemId);
  document.getElementById('cal-modal').classList.remove('hidden');
}

function renderCalModal(itemId) {
  document.getElementById('cal-body').innerHTML = buildCalendar(itemId);
}

function buildCalendar(itemId) {
  const year   = State.calMonth.getFullYear();
  const month  = State.calMonth.getMonth();
  const first  = new Date(year, month, 1).getDay(); // 0=Sun
  const days   = new Date(year, month + 1, 0).getDate();
  const booked = State.bookedDates[itemId] || [];
  const today  = isoDate(new Date());

  const monthName = State.calMonth.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' });

  // Pad: Mon-based grid
  const pad = first === 0 ? 6 : first - 1;

  let cells = '';
  for (let i = 0; i < pad; i++) cells += '<div class="cal-cell empty"></div>';
  for (let d = 1; d <= days; d++) {
    const ds     = `${year}-${String(month+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const cls    = booked.includes(ds) ? 'booked' : ds < today ? 'past' : ds === today ? 'today' : 'free';
    const label  = cls === 'booked' ? `${d}<br><small style="font-size:8px">занято</small>` : d;
    cells += `<div class="cal-cell ${cls}">${label}</div>`;
  }

  return `
    <div class="cal-wrap">
      <div class="cal-nav">
        <button onclick="calPrev(${itemId})">◀</button>
        <span class="cal-month-title">${monthName}</span>
        <button onclick="calNext(${itemId})">▶</button>
      </div>
      <div class="cal-grid">
        ${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d => `<div class="cal-day-name">${d}</div>`).join('')}
        ${cells}
      </div>
      <div class="cal-legend">
        <span><span class="cal-dot" style="background:var(--bg3);border:1px solid var(--line)"></span> Свободно</span>
        <span><span class="cal-dot" style="background:rgba(239,68,68,.2);border:1px solid rgba(239,68,68,.3)"></span> Занято</span>
        <span><span class="cal-dot" style="background:var(--orange)"></span> Сегодня</span>
      </div>
    </div>
  `;
}

function calPrev(id) {
  State.calMonth = new Date(State.calMonth.getFullYear(), State.calMonth.getMonth() - 1, 1);
  document.getElementById('cal-body').innerHTML = buildCalendar(id);
}
function calNext(id) {
  State.calMonth = new Date(State.calMonth.getFullYear(), State.calMonth.getMonth() + 1, 1);
  document.getElementById('cal-body').innerHTML = buildCalendar(id);
}

function closeCalModal() {
  document.getElementById('cal-modal').classList.add('hidden');
}

// Click outside to close modals
function closeModal(e) {
  if (e.target.classList.contains('modal-overlay')) {
    document.getElementById('rent-modal').classList.add('hidden');
    document.getElementById('cal-modal').classList.add('hidden');
  }
}

// ════════════════════════════════════════════
// 9. ПРОФИЛЬ
// ════════════════════════════════════════════

function renderProfile() {
  const active  = State.rentals.filter(r => r.status === 'active');
  const history = State.rentals.filter(r => r.status === 'returned');

  document.getElementById('profile-stats').innerHTML = `
    <div class="pstat"><strong>${active.length}</strong><span>Активных</span></div>
    <div class="pstat"><strong style="color:var(--green)">${history.length}</strong><span>Возвращено</span></div>
    <div class="pstat"><strong style="color:#9b59b6">${State.favorites.size}</strong><span>Избранных</span></div>
  `;

  switchTab(State.currentTab);
}

function switchTab(tab) {
  State.currentTab = tab;
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  renderTabContent();
}

function renderTabContent() {
  const tab     = State.currentTab;
  const active  = State.rentals.filter(r => r.status === 'active');
  const history = State.rentals.filter(r => r.status === 'returned');
  const favItems = ITEMS.filter(i => State.favorites.has(i.id));

  const el = document.getElementById('tab-content');

  if (tab === 'active') {
    if (!active.length) {
      el.innerHTML = `<div class="empty-state">
        <span class="es-icon">📦</span>
        <h3>Нет активных аренд</h3>
        <p>Перейдите в каталог, чтобы арендовать инструмент</p>
        <button class="btn btn-primary" onclick="navigate('catalog')">Перейти в каталог</button>
      </div>`;
    } else {
      el.innerHTML = active.map(r => rentalCardHTML(r)).join('');
    }
  }

  if (tab === 'history') {
    if (!history.length) {
      el.innerHTML = `<div class="empty-state">
        <span class="es-icon">📋</span>
        <h3>История пуста</h3>
        <p>Здесь появятся завершённые аренды</p>
      </div>`;
    } else {
      el.innerHTML = history.map(r => rentalCardHTML(r)).join('');
    }
  }

  if (tab === 'favorites') {
    if (!favItems.length) {
      el.innerHTML = `<div class="empty-state">
        <span class="es-icon">🤍</span>
        <h3>Нет избранных товаров</h3>
        <p>Нажмите ♡ на карточке товара, чтобы добавить</p>
      </div>`;
    } else {
      el.innerHTML = `<div class="fav-grid">${favItems.map(item => `
        <div class="fav-card" onclick="openItem(${item.id})">
          <span class="fc-emoji">${item.emoji}</span>
          <div class="fc-name">${item.name}</div>
          <div class="fc-price">${item.price.toLocaleString('ru-RU')} ₸/день</div>
        </div>
      `).join('')}</div>`;
    }
  }
}

function rentalCardHTML(r) {
  const daysLeft = Math.ceil((r.end - new Date()) / 86400000);
  const isRet    = r.status === 'returned';
  const urgent   = !isRet && daysLeft <= 1;

  let badgeHTML = '';
  if (isRet)        badgeHTML = `<span class="rental-badge returned">✓ Возвращено</span>`;
  else if (urgent)  badgeHTML = `<span class="rental-badge urgent">⚠️ Сдать сегодня!</span>`;
  else              badgeHTML = `<span class="rental-badge active">🟢 Осталось ${daysLeft} д.</span>`;

  const returnBtn = (!isRet)
    ? `<button class="btn btn-danger" onclick="returnItem(${r.id})">📦 Вернуть вещь</button>`
    : '';

  return `
    <div class="rental-card ${urgent ? 'urgent' : ''} ${isRet ? 'returned' : ''}">
      <div class="rental-top">
        <span class="rental-emoji">${r.emoji}</span>
        <div>
          <div class="rental-name">${r.itemName}</div>
          <div class="rental-dates">${formatDate(r.start)} → ${formatDate(r.end)} · ${r.days} дн.</div>
        </div>
        ${badgeHTML}
      </div>
      <div class="rental-financials">
        <span class="rental-fin-item">💳 ${r.total.toLocaleString('ru-RU')} ₸</span>
        <span class="rental-fin-item">🔒 Залог ${r.deposit.toLocaleString('ru-RU')} ₸</span>
        <span class="rental-fin-item">${r.delivery ? '🚚 Доставка' : '🏃 Самовывоз'}</span>
      </div>
      ${returnBtn}
    </div>
  `;
}

function returnItem(id) {
  const rental = State.rentals.find(r => r.id === id);
  if (!rental) return;
  State.rentals = State.rentals.map(r => r.id === id ? { ...r, status: 'returned' } : r);
  State.items = State.items.map(it => it.id === rental.itemId ? { ...it, available: true } : it);
  pushNotif(`📦 «${rental.itemName}» возвращён! Залог ${rental.deposit.toLocaleString('ru-RU')} ₸ будет зачислен в течение 24ч.`, 'info');
  updateBadges();
  renderProfile();
}

// ════════════════════════════════════════════
// 10. УВЕДОМЛЕНИЯ
// ════════════════════════════════════════════

function pushNotif(msg, type = 'info') {
  const icons = { success: '✅', warning: '⏰', info: '📋' };
  const n = {
    id: Date.now(),
    msg,
    type,
    icon: icons[type] || '🔔',
    time: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
  };
  State.notifications.unshift(n);

  showToast(msg);
  updateBadges();

  if (State.currentPage === 'notifications') renderNotifications();
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add('hidden'), 4000);
}

function renderNotifications() {
  const el = document.getElementById('notif-list');
  if (!State.notifications.length) {
    el.innerHTML = `<div class="empty-state">
      <span class="es-icon">🔔</span>
      <h3>Нет уведомлений</h3>
      <p>Здесь будут появляться важные оповещения</p>
    </div>`;
    return;
  }
  el.innerHTML = State.notifications.map(n => `
    <div class="notif-item ${n.type}">
      <span class="notif-icon">${n.icon}</span>
      <div>
        <div class="notif-msg">${n.msg}</div>
        <div class="notif-time">${n.time}</div>
      </div>
    </div>
  `).join('');
}

function clearNotifications() {
  State.notifications = [];
  updateBadges();
  renderNotifications();
}

// ════════════════════════════════════════════
// 11. БАДЖИ И ХЕЛПЕРЫ
// ════════════════════════════════════════════

function updateBadges() {
  const activeCount = State.rentals.filter(r => r.status === 'active').length;
  const el = document.getElementById('active-count');
  if (el) { el.textContent = activeCount; el.style.display = activeCount ? 'inline' : 'none'; }

  const dotEl = document.getElementById('notif-dot');
  if (dotEl) dotEl.style.display = State.notifications.length ? 'block' : 'none';
}

function formatDate(d) {
  if (!(d instanceof Date)) d = new Date(d);
  return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function isoDate(d) {
  return d.toISOString().split('T')[0];
}

// ════════════════════════════════════════════
// 12. ИНИЦИАЛИЗАЦИЯ
// ════════════════════════════════════════════

function init() {
  initCatalog();
  renderCatalog();
}

document.addEventListener('DOMContentLoaded', init);
