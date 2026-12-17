
// ===== 00. ВХОД ПО ПАРОЛЮ =====
(function () {
  const KEY = 'lq_unlocked';
  const HASHES = ['da55d881'];
  function norm(s) {
    let t = (s || '').toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, '');
    const m = { a: 'а', b: 'в', c: 'с', e: 'е', h: 'н', i: 'и', o: 'о', p: 'р', x: 'х', y: 'у' };
    let r = '';
    for (const ch of t) r += m[ch] || ch;
    return r;
  }
  function hash(s) {
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h * 33) + s.charCodeAt(i)) >>> 0;
    return h.toString(16);
  }
  const scr = document.getElementById('lockScreen');
  const inp = document.getElementById('lockInput');
  const btn = document.getElementById('lockBtn');
  const err = document.getElementById('lockError');
  function unlock() { localStorage.setItem(KEY, '1'); scr.style.display = 'none'; }
  function fail() {
    err.textContent = 'Неверный пароль';
    scr.classList.remove('shake'); void scr.offsetWidth; scr.classList.add('shake');
    inp.value = ''; inp.focus();
  }
  function check() {
    if (HASHES.includes(hash(norm(inp.value)))) unlock(); else fail();
  }
  if (localStorage.getItem(KEY) === '1') scr.style.display = 'none';
  else {
    btn.addEventListener('click', check);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    inp.focus();
  }
})();

// ===== ДАННЫЕ =====
const SEASONS = [
  {id:'s1', name:'Путь странника',       emoji:'🧭', desc:'Первое большое путешествие'},
  {id:'s2', name:'Идеальный мир',        emoji:'🌍', desc:'Мир, который нужно вырастить'},
  {id:'s3', name:'Последняя реальность', emoji:'🌌', desc:'Финал слишком реален'},
  {id:'s4', name:'Годовщина',            emoji:'🎂', desc:'Праздник, который нельзя забыть'},
  {id:'s5', name:'Идеальный мир 2',      emoji:'🌅', desc:'Сад цветёт снова'},
  {id:'s6', name:'Путь странника 2',     emoji:'⚔️', desc:'Дороги открываются вновь'},
  {id:'s7', name:'Разлом',               emoji:'🌀', desc:'Мир дал трещину'},
  {id:'s8', name:'Осколки памяти',       emoji:'💭', desc:'Сны и забытые имена'},
  {id:'s9', name:'Новая эра',            emoji:'🌄', desc:'Эру не ждут — её создают'}
];

const L = {"s1": {"hero": "Странник", "friend": "Лучик — светящийся слайм", "villain": "Тень Странника", "boss": "Хранитель Врат", "artifact": "Компас тысяч дорог", "place": "деревня Каменный Лог", "biome": "берёзовая роща", "ore": "лунное серебро", "creature": "ползущий мох", "plant": "звёздный колокольчик", "weapon": "Клинок рассвета", "item": "ключ-перо", "magic": "магия дорог", "city": "Каменлог", "num": "семь", "color": "серый", "traitor": "купец Гарвус", "motto": "Каждый шаг — часть пути", "lost": "карта отца", "ending": "возвращение в родную деревню", "army": "сторожа тумана", "potion": "эликсир ясности", "book": "Дневник странника", "relic": "Слеза ветра", "doom": "двери Врат закроются навсегда", "mentor": "старейшина Моро", "finalplace": "Врата Рассвета", "currency": "дорожные монеты", "riddle": "загадка трёх мостов"}, "s2": {"hero": "садовник Тим", "friend": "робот-помощник Вегги", "villain": "Искажатель", "boss": "Королева Искажений", "artifact": "Семя Идеала", "place": "теплица на краю мира", "biome": "неоновые джунгли", "ore": "сияющий кристалл", "creature": "цветочная фея", "plant": "райское дерево", "weapon": "серп гармонии", "item": "семена чистоты", "magic": "магия роста", "city": "Гринхолл", "num": "двенадцать", "color": "зелёный", "traitor": "садовник Крейн", "motto": "Идеальный мир растёт из маленького семечка", "lost": "семейный сад", "ending": "цветение великого дерева", "army": "сорняковая орда", "potion": "напиток цветения", "book": "Книга садовника", "relic": "Капля первой росы", "doom": "мир задохнётся сорняками", "mentor": "древний дуб Оракул", "finalplace": "Сад в Облаках", "currency": "лепестки", "riddle": "загадка трёх семян"}, "s3": {"hero": "дозорный Кай", "friend": "дрон Скит", "villain": "Глушитель", "boss": "Ядро Пустоты", "artifact": "Кристалл связи", "place": "станция «Ржавый Ключ»", "biome": "мёртвый завод", "ore": "чёрный титан", "creature": "ржавый скиталец", "plant": "мех-лиана", "weapon": "импульсный резак", "item": "модуль пробуждения", "magic": "энергия ядра", "city": "Арк-7", "num": "пять", "color": "красный", "traitor": "техник Лэмб", "motto": "Реальность держится на последнем сигнале", "lost": "сигнал дома", "ending": "новый рассвет станции", "army": "стая глитчей", "potion": "стимулятор памяти", "book": "журнал дозорного", "relic": "последний маяк", "doom": "реальность выключится", "mentor": "ИИ АСТРА", "finalplace": "Контрольный зал", "currency": "микросхемы", "riddle": "шифр трёх частот"}, "s4": {"hero": "летописец Лой", "friend": "фонарщик Глим", "villain": "Забыватель", "boss": "Праздничный Дракон", "artifact": "Кубок Годовщины", "place": "Праздничная площадь", "biome": "снежная деревня", "ore": "праздничное золото", "creature": "снежный голем", "plant": "мандрагора-фонарик", "weapon": "праздничный посох", "item": "гирлянда памяти", "magic": "магия праздника", "city": "Фонарбург", "num": "восемь", "color": "золотой", "traitor": "шут Врёк", "motto": "Годовщина — время вспомнить всех", "lost": "собственное имя", "ending": "общий пир у Тысячи Свечей", "army": "слуги Забывателя", "potion": "эль воспоминаний", "book": "Большая летопись", "relic": "первая свеча сервера", "doom": "все забудут друг друга", "mentor": "библиотекарь Ашш", "finalplace": "Зал Тысячи Свечей", "currency": "билеты", "riddle": "загадка трёх свечей"}, "s5": {"hero": "садовница Лиа", "friend": "пчёлка Буззи", "villain": "Тень Искажателя", "boss": "Многоликий Сад", "artifact": "Сердце Сада", "place": "оранжерея на скале", "biome": "лавандовые поля", "ore": "амарантовый кварц", "creature": "серебристая стрекоза", "plant": "лунный лотос", "weapon": "коса урожая", "item": "ключ-цветок", "magic": "магия цветения", "city": "Лавандария", "num": "девять", "color": "фиолетовый", "traitor": "смотритель Рос", "motto": "Мир цветёт там, где его поливают", "lost": "первое дерево сада", "ending": "новое Великое Дерево", "army": "полчище тли", "potion": "нектар смелости", "book": "Дневник Лиа", "relic": "золотая лейка", "doom": "сад увянет навсегда", "mentor": "пчелиная королева Мелла", "finalplace": "Сердце Сада", "currency": "семечки", "riddle": "загадка трёх лепестков"}, "s6": {"hero": "странница Вия", "friend": "волчонок Клык", "villain": "Двоемир", "boss": "Смотритель Дорог", "artifact": "Карта всех миров", "place": "пост у большой развилки", "biome": "туманные пустоши", "ore": "грозовое серебро", "creature": "дорожный дух", "plant": "проводник-папоротник", "weapon": "секира пути", "item": "печать дороги", "magic": "магия перекрёстков", "city": "Развилка", "num": "шесть", "color": "оранжевый", "traitor": "проводник Слом", "motto": "Дороги помнят каждого, кто прошёл", "lost": "вторая половина карты", "ending": "открытые дороги для всех", "army": "молчаливые всадники", "potion": "отвар дальнего шага", "book": "Атлас дорог", "relic": "сапоги странника", "doom": "дороги сотрутся из памяти мира", "mentor": "старый кучер Ханс", "finalplace": "Мост между мирами", "currency": "путевые жетоны", "riddle": "загадка трёх развилок"}, "s7": {"hero": "скалолаз Гриф", "friend": "летучая мышь Эхо", "villain": "Трещина", "boss": "Пасть Разлома", "artifact": "скрепляющий обелиск", "place": "каньон Эхо", "biome": "расколотые скалы", "ore": "трещинный янтарь", "creature": "скальный прыгун", "plant": "цепкий плющ", "weapon": "кирка-ледоруб", "item": "кусок неба", "magic": "магия скрепления", "city": "Ущельск", "num": "десять", "color": "бирюзовый", "traitor": "геолог Копай", "motto": "Пока есть те, кто скрепляет, мир не расколется", "lost": "родной каньон", "ending": "затянутая трещина", "army": "щебневые стаи", "potion": "раствор склейки", "book": "полевые записи Грифа", "relic": "осколок первого неба", "doom": "мир расколется пополам", "mentor": "картограф Вера", "finalplace": "Сердце Разлома", "currency": "осколки", "riddle": "загадка трёх плит"}, "s8": {"hero": "сновидец Мило", "friend": "сова Дрема", "villain": "Коллекционер Снов", "boss": "Кошмар-Король", "artifact": "осколок зеркала", "place": "Сонная роща", "biome": "туманные сны", "ore": "лунный опал", "creature": "сонный мотылёк", "plant": "сон-трава", "weapon": "фонарь снов", "item": "пузырёк тумана", "magic": "магия снов", "city": "Дрембург", "num": "тринадцать", "color": "голубой", "traitor": "будильник Тик", "motto": "Сны — это письма от самих себя", "lost": "самый тёплый сон", "ending": "все сны возвращаются хозяевам", "army": "полчище ночных страхов", "potion": "сонная микстура", "book": "Книга снов", "relic": "серебряный колокольчик", "doom": "никто больше не увидит снов", "mentor": "лунный кролик Люна", "finalplace": "Зеркальный зал", "currency": "звёздочки", "riddle": "загадка трёх зеркал"}, "s9": {"hero": "капитан Орб", "friend": "компаньон Пикс", "villain": "Переписчик", "boss": "Машина Судного Дня", "artifact": "ключ новой эры", "place": "порт рассвета", "biome": "летающие острова", "ore": "звёздная сталь", "creature": "небесный кит", "plant": "облачная трава", "weapon": "лучемёт рассвета", "item": "штурвал эры", "magic": "техномагия", "city": "Скайпорт", "num": "одиннадцать", "color": "золотистый", "traitor": "штурман Вихр", "motto": "Эру не ждут — эру создают", "lost": "старые карты неба", "ending": "запуск новой эры", "army": "ржавые дроны", "potion": "сыворотка ясного неба", "book": "Лоция новой эры", "relic": "первый компас порта", "doom": "новая эра не наступит никогда", "mentor": "механик Тул", "finalplace": "Небесная пристань", "currency": "блестящие гайки", "riddle": "загадка трёх звёзд"}};

const COMMON = [{"q": "Как на самом деле зовут человека под маской Лололошки?", "a": ["Никита", "Дмитрий", "Артём", "Роман"], "c": 3, "why": "Лололошка — это Роман, известный ютубер-летплейщик."}, {"q": "В какой игре проходят приключения Лололошки?", "a": ["Fortnite", "Roblox", "Minecraft", "Terraria"], "c": 2, "why": "Все сезоны Лололошки — это Minecraft с сюжетом."}, {"q": "Какой моб взрывается, когда подходит слишком близко?", "a": ["Зомби", "Слизень", "Скелет", "Крипер"], "c": 3, "why": "Крипер шипит, мигает белым — и взрывается."}, {"q": "Какой моб убегает от кошек и оцелотов?", "a": ["Эндермен", "Зомби", "Крипер", "Гаст"], "c": 2, "why": "Криперы панически боятся кошек — держи кота рядом!"}, {"q": "Сколько сердец здоровья у игрока в Minecraft?", "a": ["8", "12", "20", "10"], "c": 3, "why": "10 сердец = 20 очков здоровья."}, {"q": "На кого нельзя смотреть в глаза, иначе он нападёт?", "a": ["Зомби", "Слизня", "Крипера", "Эндермена"], "c": 3, "why": "Эндермен атакует любого, кто посмотрел ему в глаза."}, {"q": "Какой киркой можно добыть алмазную руду?", "a": ["Каменной", "Деревянной", "Железной", "Руками"], "c": 2, "why": "Алмазы добываются железной киркой и лучше."}, {"q": "Что нужно, чтобы приручить волка?", "a": ["Мясо", "Семена", "Кость", "Хлеб"], "c": 2, "why": "Волк приручается костью, после чего становится собакой."}, {"q": "Как называется нижний мир Minecraft?", "a": ["Незер", "Пустота", "Край", "Сумрак"], "c": 0, "why": "Незер (нижний мир) — адское измерение."}, {"q": "Из чего строят портал в Незер?", "a": ["Из дерева", "Из стекла", "Из обсидиана", "Из камня"], "c": 2, "why": "Рамка портала — обсидиан, зажигается огнивом."}, {"q": "Как зовут босса Края?", "a": ["Иссушитель", "Сумрачный дракон", "Визер", "Дракон Края"], "c": 3, "why": "Финальный босс — дракон Края на колоннах из обсидиана."}, {"q": "Какой моб в Незере стреляет огненными шарами?", "a": ["Магмовый куб", "Пиглин", "Блейз", "Гаст"], "c": 3, "why": "Гаст — летающий белый призрак с огненными шарами."}, {"q": "Что случится с кроватью, если лечь в ней в Незере?", "a": ["Телепортирует домой", "Игрок просто уснёт", "Взрывается", "Ничего"], "c": 2, "why": "Спать в Незере и Крае нельзя — кровать взрывается!"}, {"q": "Какая руда светится, когда по ней идёшь или бьёшь?", "a": ["Железная", "Медная", "Угольная", "Редстоун-руда"], "c": 3, "why": "Редстоун-руда светится при взаимодействии."}, {"q": "Что спрятано в центре пустынного храма?", "a": ["ТНТ", "Золотой алтарь", "Сундук с алмазами", "Спавнер зомби"], "c": 0, "why": "Под синей плиткой в пустынном храме — ловушка из ТНТ."}, {"q": "Что делает тотем бессмертия?", "a": ["Призывает молнию", "Спасает от смерти один раз", "Ускоряет бег", "Даёт невидимость"], "c": 1, "why": "Тотем в руке спасает от гибели один раз и рассыпается."}, {"q": "Какая броня самая прочная в игре?", "a": ["Алмазная", "Кожаная", "Железная", "Незеритовая"], "c": 3, "why": "Незеритовая — вершина прогресса брони."}, {"q": "Что такое элитры?", "a": ["Ботинки", "Зелье", "Крылья для планирования", "Щит"], "c": 2, "why": "Элитры из Края позволяют планировать с высоты."}, {"q": "Что больше всего любят пиглины в Незере?", "a": ["Изумруды", "Железо", "Алмазы", "Золото"], "c": 3, "why": "Пиглины обожают золотые предметы."}, {"q": "Сколько слотов в основном инвентаре (без хотбара)?", "a": ["27", "36", "18", "45"], "c": 0, "why": "27 слотов + 9 в хотбаре = 36 всего."}, {"q": "Кто создал Minecraft?", "a": ["Нотч", "Херобрин", "Дрим", "Джеб"], "c": 0, "why": "Нотч (Маркус Перссон) создал игру в 2009 году."}, {"q": "Что такое редстоун?", "a": ["Аналог электричества", "Часть брони", "Тип еды", "Драгоценный камень"], "c": 0, "why": "Редстоун передаёт сигнал и питает механизмы."}, {"q": "В каком режиме после смерти мир закрывается навсегда?", "a": ["Креатив", "Наблюдатель", "Приключение", "Хардкор"], "c": 3, "why": "В хардкоре одна жизнь — умер, значит умер."}, {"q": "Что нужно, чтобы открыть портал в Край?", "a": ["Алмазы", "Лаву", "Очи Края", "Жемчуг"], "c": 2, "why": "Рамку портала активируют очами Края."}, {"q": "Что падает со скелета?", "a": ["Кожа", "Кости и стрелы", "Мясо", "Жемчуг"], "c": 1, "why": "Скелет дропает кости и стрелы."}, {"q": "Что даёт корова?", "a": ["Шерсть", "Слизь", "Кожу, говядину и молоко", "Перья"], "c": 2, "why": "Корова — источник кожи, мяса и молока."}, {"q": "Что ест овца, чтобы отрастить шерсть?", "a": ["Морковь", "Мясо", "Зерно", "Траву"], "c": 3, "why": "Съел блок травы — отрастил шерсть."}, {"q": "Что такое бедрок?", "a": ["Полупрозрачное стекло", "Руда", "Неразрушимый блок дна мира", "Тип лестницы"], "c": 2, "why": "Бедрок нельзя сломать в выживании."}, {"q": "Что пропускает ночь в Minecraft?", "a": ["Карта", "Стол зачарования", "Кровать", "Компас"], "c": 2, "why": "Поспал — утро наступило. Если не в Незере!"}, {"q": "Что нужно для стола зачарования?", "a": ["Книга, обсидиан и алмазы", "Только книга", "Камень и дерево", "Стекло и кварц"], "c": 0, "why": "Классический рецепт: книга + 2 алмаза + 4 обсидиана."}, {"q": "Без чего нельзя варить зелья?", "a": ["Без верстака", "Без варочной стойки", "Без наковальни", "Без печи"], "c": 1, "why": "Зелья варятся на варочной стойке."}, {"q": "Что такое чанк?", "a": ["Участок мира 16×16", "Инструмент", "Заклинание", "Тип моба"], "c": 0, "why": "Мир нарезан на чанки 16×16 блоков."}, {"q": "Что падает с блейза?", "a": ["Огненный стержень", "Порох", "Нить", "Слеза гаста"], "c": 0, "why": "Огненные стержни нужны для варочной стойки."}, {"q": "Какое зелье позволяет дышать под водой?", "a": ["Ночного зрения", "Прыгучести", "Водного дыхания", "Силы"], "c": 2, "why": "Зелье водного дыхания — друг дайвера."}, {"q": "Что служит валютой у жителей деревни?", "a": ["Алмазы", "Золото", "Изумруды", "Монеты"], "c": 2, "why": "Жители торгуют за изумруды."}, {"q": "Какой моб можно оседлать в Незере?", "a": ["Коня", "Ламу", "Свинью", "Страйдер"], "c": 3, "why": "Страйдеры ходят по лаве — седло и гриба на удочке!"}, {"q": "Что такое жемчуг Края?", "a": ["Еда", "Телепортирующий предмет", "Броня", "Кирка"], "c": 1, "why": "Бросил жемчуг — телепортировался туда, где он упал."}, {"q": "Что происходит с водой, если поставить её в Незере?", "a": ["Её нельзя поставить", "Испаряется", "Она замерзает", "Становится лавой"], "c": 0, "why": "В Незере воду размещать запрещено."}, {"q": "Кто защищает деревню от монстров?", "a": ["Снеговик", "Железный голем", "Волк", "Зомби"], "c": 1, "why": "Железный голем — гроза зомби в деревне."}, {"q": "Какая еда восстанавливает больше всего сытости из этих?", "a": ["Картофель", "Хлеб", "Яблоко", "Золотая морковь"], "c": 3, "why": "Золотая морковь — топовая еда для восстановления."}, {"q": "Чем приручают кота?", "a": ["Мясом", "Костью", "Сырой рыбой", "Хлебом"], "c": 2, "why": "Кот приручается сырой рыбой — подойди медленно."}, {"q": "Как приручают лошадь?", "a": ["Золотом", "Костью", "Сесть верхом несколько раз", "Рыбой"], "c": 2, "why": "Лошадь приручается попытками оседлать её."}, {"q": "Что случится с мобом при ударе молнии?", "a": ["Телепортируется", "Он всегда умирает", "Ничего", "Некоторые превращаются в других мобов"], "c": 3, "why": "Свинья становится зомби-пиглином, житель — ведьмой."}, {"q": "Что нужно, чтобы называться «скелетом-всадником»?", "a": ["Скелет в воде", "Скелет верхом на скелетной лошади", "Скелет с двумя луками", "Два скелета в лодке"], "c": 1, "why": "Скелет-всадник — скелет на скелетной лошади."}, {"q": "Как называют фанатов, которые играют вместе с Лололошкой в его выживаниях?", "a": ["Модераторы", "Зрители и подписчики канала", "Клиенты", "Слушатели радио"], "c": 1, "why": "Весь мир Лололошки живёт вместе со зрителями канала."}];


// ===== 30 ШАБЛОНОВ ВОПРОСОВ ПО КАЖДОМУ СЕЗОНУ =====
const NUMWORDS = ['три','четыре','пять','шесть','семь','восемь','девять','десять','одиннадцать','двенадцать','тринадцать'];
const COLORS = ['красный','синий','зелёный','золотой','серебристый','фиолетовый','бирюзовый','оранжевый','серый','голубой'];

function shuffled(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function fieldPool(key) { return SEASONS.map(s => L[s.id][key]); }

function makeOptions(correct, pools, fixed) {
  let wrong = [...(fixed || [])];
  for (const pool of pools) {
    for (const v of shuffled(pool)) {
      if (wrong.length >= 3) break;
      if (v && v !== correct && !wrong.includes(v)) wrong.push(v);
    }
    if (wrong.length >= 3) break;
  }
  const answers = shuffled([correct, ...wrong.slice(0, 3)]);
  return { a: answers, c: answers.indexOf(correct) };
}

const TPL = [
  S => { const o = makeOptions(S.hero, [whoPool(), fieldPool('creature')]); return { q: `Кто главный герой сезона «${S.name}»?`, ...o, why: `Главный герой этого сезона — ${S.hero}.` }; },
  S => { const o = makeOptions(S.friend, [whoPool()]); return { q: `Как зовут верного спутника героя в «${S.name}»?`, ...o, why: `Рядом с героем всё время — ${S.friend}.` }; },
  S => { const o = makeOptions(S.villain, [whoPool()]); return { q: `Кто главный злодей в «${S.name}»?`, ...o, why: `Злодей сезона — ${S.villain}.` }; },
  S => { const o = makeOptions(S.boss, [whoPool()]); return { q: `Как зовут финального босса «${S.name}»?`, ...o, why: `Финальный бой — против ${S.boss}.` }; },
  S => { const o = makeOptions(S.artifact, [fieldPool('artifact'), fieldPool('item'), fieldPool('relic')]); return { q: `Какой артефакт герой ищет в «${S.name}»?`, ...o, why: `Главная цель сезона — ${S.artifact}.` }; },
  S => { const o = makeOptions(S.place, [fieldPool('place'), fieldPool('city')]); return { q: `Где начинается история «${S.name}»?`, ...o, why: `Всё начинается в ${S.place}.` }; },
  S => { const o = makeOptions(S.biome, [fieldPool('biome')]); return { q: `Какой биом занимает большую часть «${S.name}»?`, ...o, why: `Основное место действия — ${S.biome}.` }; },
  S => { const o = makeOptions(S.ore, [fieldPool('ore')]); return { q: `Какая руда самая ценная в «${S.name}»?`, ...o, why: `Самая ценная руда — ${S.ore}.` }; },
  S => { const o = makeOptions(S.creature, [fieldPool('creature')]); return { q: `Какое существо встречается герою в «${S.name}»?`, ...o, why: `По пути герой встречает ${S.creature}.` }; },
  S => { const o = makeOptions(S.plant, [fieldPool('plant')]); return { q: `Какое растение — символ сезона «${S.name}»?`, ...o, why: `Символ сезона — ${S.plant}.` }; },
  S => { const o = makeOptions(S.weapon, [fieldPool('weapon')]); return { q: `Какое оружие получает герой в «${S.name}»?`, ...o, why: `Верный инструмент героя — ${S.weapon}.` }; },
  S => { const o = makeOptions(S.item, [fieldPool('item'), fieldPool('potion')]); return { q: `Что нужно собрать, чтобы открыть портал в «${S.name}»?`, ...o, why: `Портал открывает ${S.item}.` }; },
  S => { const o = makeOptions(S.magic, [fieldPool('magic')]); return { q: `Какая магия главная в «${S.name}»?`, ...o, why: `Сезон построен вокруг ${S.magic}.` }; },
  S => { const o = makeOptions(S.city, [fieldPool('city')]); return { q: `Как называется главный город сезона «${S.name}»?`, ...o, why: `Главный город — ${S.city}.` }; },
  S => { const o = makeOptions(S.num, [NUMWORDS]); return { q: `Сколько испытаний нужно пройти герою в «${S.name}»?`, ...o, why: `Испытаний в этом сезоне — ${S.num}.` }; },
  S => { const o = makeOptions(S.color, [COLORS]); return { q: `Какого цвета плащ героя в «${S.name}»?`, ...o, why: `Плащ героя — ${S.color} цвета.` }; },
  S => { const o = makeOptions(`«${S.artifact}» пропадёт`, [], ['ничего страшного — его выбросят','герой получит новое задание','день просто начнётся заново']); return { q: `Что случится, если потерять ${S.artifact} в «${S.name}»?`, ...o, why: `Без артефакта ${S.doom}.` }; },
  S => { const o = makeOptions(S.traitor, [whoPool()]); return { q: `Кто предаёт героя в «${S.name}»?`, ...o, why: `Предатель — ${S.traitor}.` }; },
  S => { const o = makeOptions(S.motto, [], ['Побеждает тот, кто сильнее всех','Тишина — тоже ответ','Слово дороже золота']); return { q: `Какой девиз у сезона «${S.name}»?`, ...o, why: `Девиз сезона: «${S.motto}».` }; },
  S => { const o = makeOptions(S.lost, [fieldPool('lost'), fieldPool('item')]); return { q: `Что герой теряет в начале «${S.name}»?`, ...o, why: `В начале теряется ${S.lost} — и за этим герой и отправляется в путь.` }; },
  S => { const o = makeOptions(S.ending, [], ['герой уходит из мира навсегда','мир уничтожен полностью','ничего не меняется — всё как было']); return { q: `Чем завершается «${S.name}»?`, ...o, why: `Финал сезона — ${S.ending}.` }; },
  S => { const o = makeOptions(S.army, [fieldPool('army')]); return { q: `Как называется армия злодея в «${S.name}»?`, ...o, why: `Против героя идёт ${S.army}.` }; },
  S => { const o = makeOptions(S.potion, [fieldPool('potion')]); return { q: `Какое зелье варят в «${S.name}»?`, ...o, why: `Особое зелье сезона — ${S.potion}.` }; },
  S => { const o = makeOptions(S.book, [fieldPool('book')]); return { q: `Как называется книга героя в «${S.name}»?`, ...o, why: `Герой всё записывает в «${S.book}».` }; },
  S => { const o = makeOptions(S.relic, [fieldPool('relic')]); return { q: `Какая реликвия хранится в городе ${S.city}?`, ...o, why: `В ${S.city} хранится ${S.relic}.` }; },
  S => { const o = makeOptions(S.mentor, [whoPool()]); return { q: `Кто помогает герою советами в «${S.name}»?`, ...o, why: `Наставник героя — ${S.mentor}.` }; },
  S => { const o = makeOptions(S.finalplace, [fieldPool('finalplace')]); return { q: `Как называется финальная локация «${S.name}»?`, ...o, why: `Последний бой происходит в месте «${S.finalplace}».` }; },
  S => { const o = makeOptions(S.currency, [fieldPool('currency')]); return { q: `Что служит деньгами в «${S.name}»?`, ...o, why: `Расплачиваются ${S.currency}.` }; },
  S => { const o = makeOptions(S.riddle, [fieldPool('riddle')]); return { q: `Какая загадка стережёт вход в ${S.finalplace}?`, ...o, why: `Вход охраняет ${S.riddle}.` }; },
  S => { const o = makeOptions(S.villain, [whoPool()]); return { q: `Кто командует армией ${S.army} в «${S.name}»?`, ...o, why: `Армией командует ${S.villain}.` }; },
];

function seasonQuestions(id) {
  const S = { ...L[id], name: SEASONS.find(s => s.id === id).name };
  return TPL.map(t => {
    const q = t(S);
    return { q: q.q, a: q.a, c: q.c, why: q.why };
  });
}


// ===== ВСПОМОГАТЕЛЬНОЕ =====
const $ = id => document.getElementById(id);
function show(view) {
  ['menuView','playView','customView'].forEach(v => $(v).style.display = 'none');
  $(view).style.display = 'block';
  window.scrollTo(0, 0);
}
function bestKey(id) { return 'lq_best_' + id; }
function getBest(id) { return Number(localStorage.getItem(bestKey(id)) || 0); }

function confetti() {
  const emoji = ['🎉','⭐','🏆','✨','🎮','💛'];
  for (let i = 0; i < 40; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.textContent = emoji[Math.floor(Math.random() * emoji.length)];
    c.style.left = Math.random() * 100 + 'vw';
    c.style.animationDuration = (2.2 + Math.random() * 2) + 's';
    c.style.animationDelay = Math.random() * 0.8 + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 5500);
  }
}

// ===== МЕНЮ =====
function buildMenu() {
  const grid = $('seasonGrid');
  grid.innerHTML = '';
  const commonCard = document.createElement('div');
  commonCard.className = 'card mini gold-card';
  commonCard.innerHTML =
    '<div class="card-emoji">🌟</div><h3>Общая вселенная</h3>' +
    '<p>45 вопросов о Лололошке и Minecraft</p>' +
    '<div class="card-meta">Рекорд: ' + getBest('common') + '/45</div>';
  commonCard.addEventListener('click', () => startQuiz('common', 'Общая вселенная', COMMON));
  grid.appendChild(commonCard);

  SEASONS.forEach(s => {
    const card = document.createElement('div');
    card.className = 'card mini';
    card.innerHTML =
      '<div class="card-emoji">' + s.emoji + '</div><h3>' + s.name + '</h3>' +
      '<p>' + s.desc + '</p>' +
      '<div class="card-meta">Рекорд: ' + getBest(s.id) + '/30</div>';
    card.addEventListener('click', () => startQuiz(s.id, s.name, seasonQuestions(s.id)));
    grid.appendChild(card);
  });
}

// ===== ИГРА =====
let quiz = null;

function startQuiz(id, title, questions) {
  quiz = { id, title, questions: shuffled(questions), idx: 0, score: 0 };
  $('playTitle').textContent = title;
  renderQuestion();
  show('playView');
}

function renderQuestion() {
  const q = quiz.questions[quiz.idx];
  $('playProgress').style.width = (quiz.idx / quiz.questions.length * 100) + '%';
  $('playStatus').textContent = 'Вопрос ' + (quiz.idx + 1) + ' из ' + quiz.questions.length + ' • Правильно: ' + quiz.score;
  $('playQ').textContent = q.q;
  const box = $('playAnswers');
  box.innerHTML = '';
  $('playWhy').style.display = 'none';
  $('nextBtn').style.display = 'none';

  q.a.forEach((text, i) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn';
    btn.textContent = text;
    btn.addEventListener('click', () => {
      box.querySelectorAll('.answer-btn').forEach((b, bi) => {
        b.disabled = true;
        if (bi === q.c) b.classList.add('correct');
      });
      if (i === q.c) {
        quiz.score++;
        btn.classList.add('correct');
      } else {
        btn.classList.add('wrong');
      }
      $('playWhy').textContent = '💡 ' + q.why;
      $('playWhy').style.display = 'block';
      $('nextBtn').textContent = (quiz.idx + 1 === quiz.questions.length) ? 'Результат 🏁' : 'Дальше →';
      $('nextBtn').style.display = 'inline-block';
    });
    box.appendChild(btn);
  });
}

$('nextBtn').addEventListener('click', () => {
  quiz.idx++;
  if (quiz.idx < quiz.questions.length) renderQuestion();
  else finishQuiz();
});

function finishQuiz() {
  const total = quiz.questions.length;
  const pct = Math.round(quiz.score / total * 100);
  $('playProgress').style.width = '100%';
  $('playStatus').textContent = 'Готово!';
  $('playQ').textContent = '🏁 Результат';
  $('playAnswers').innerHTML = '';
  $('playWhy').style.display = 'none';
  $('nextBtn').style.display = 'none';

  const best = getBest(quiz.id);
  const isRecord = quiz.score > best;
  if (isRecord) localStorage.setItem(bestKey(quiz.id), String(quiz.score));

  let verdict;
  if (pct === 100) verdict = '🏆 Идеально! Ты знаешь всё!';
  else if (pct >= 80) verdict = '🔥 Отличный результат!';
  else if (pct >= 60) verdict = '👍 Неплохо! Ещё чуть-чуть до топа.';
  else verdict = '📚 Есть куда расти — попробуй ещё раз!';

  $('playResult').innerHTML =
    '<div class="score-big">' + quiz.score + '<span>/' + total + '</span></div>' +
    '<p>' + verdict + '</p>' +
    (isRecord && quiz.score > 0 ? '<p class="new-record">🎖 Новый личный рекорд!</p>' : '') +
    '<div class="demo-controls" style="justify-content:center">' +
    '<button class="btn" id="againBtn">Пройти ещё раз 🔄</button>' +
    '<button class="btn ghost" id="toMenuBtn">В меню</button></div>';
  $('playResult').style.display = 'block';
  $('againBtn').addEventListener('click', () => startQuiz(quiz.id, quiz.title, quiz.id === 'common' ? COMMON : seasonQuestions(quiz.id)));
  $('toMenuBtn').addEventListener('click', () => { buildMenu(); show('menuView'); $('playResult').style.display = 'none'; });
  if (pct >= 80) confetti();
}

$('backBtn').addEventListener('click', () => {
  buildMenu(); show('menuView'); $('playResult').style.display = 'none';
});

// ===== СВОЙ ТЕСТ =====
function customList() {
  try { return JSON.parse(localStorage.getItem('lq_custom') || '[]'); }
  catch (e) { return []; }
}
function saveCustom(list) { localStorage.setItem('lq_custom', JSON.stringify(list)); }

function renderCustom() {
  const list = customList();
  $('customCount').textContent = 'Вопросов в твоём тесте: ' + list.length;
  const box = $('customList');
  box.innerHTML = '';
  list.forEach((q, i) => {
    const row = document.createElement('div');
    row.className = 'custom-row';
    row.innerHTML = '<b>' + (i + 1) + '.</b> ' + q.q + ' <span class="hint">(ответ: ' + q.a[q.c] + ')</span>';
    const del = document.createElement('button');
    del.className = 'del-btn'; del.textContent = '✕';
    del.addEventListener('click', () => {
      const l = customList(); l.splice(i, 1); saveCustom(l); renderCustom();
    });
    row.appendChild(del);
    box.appendChild(row);
  });
  $('playCustomBtn').style.display = list.length >= 2 ? 'inline-block' : 'none';
}

$('addCustomBtn').addEventListener('click', () => {
  const q = $('cQ').value.trim();
  const a = [$('cA1').value.trim(), $('cA2').value.trim(), $('cA3').value.trim(), $('cA4').value.trim()];
  const c = Number(document.querySelector('input[name="cCorrect"]:checked').value);
  if (!q || a.some(x => !x) || new Set(a).size < 4) {
    $('customMsg').textContent = 'Заполни вопрос и все 4 РАЗНЫХ варианта ответа!';
    return;
  }
  const list = customList();
  list.push({ q, a, c, why: $('cWhy').value.trim() || 'Ответ на твой вопрос: ' + a[c] });
  saveCustom(list);
  $('cQ').value = ''; $('cA1').value = ''; $('cA2').value = ''; $('cA3').value = ''; $('cA4').value = ''; $('cWhy').value = '';
  $('customMsg').textContent = 'Вопрос добавлен! ✔';
  renderCustom();
});

$('playCustomBtn').addEventListener('click', () => {
  const list = customList();
  if (list.length >= 2) startQuiz('custom', 'Твой тест', list);
});

// экспорт файлом
$('exportFileBtn').addEventListener('click', () => {
  const list = customList();
  if (!list.length) { $('customMsg').textContent = 'Сначала добавь хотя бы один вопрос!'; return; }
  const blob = new Blob([JSON.stringify({ quiz: 'lololoshka_custom', questions: list }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const aEl = document.createElement('a');
  aEl.href = url; aEl.download = 'мой_квиз.json'; aEl.click();
  URL.revokeObjectURL(url);
  $('customMsg').textContent = 'Файл скачан — отправь его другу!';
});

// экспорт кодом
$('exportCodeBtn').addEventListener('click', () => {
  const list = customList();
  if (!list.length) { $('customMsg').textContent = 'Сначала добавь хотя бы один вопрос!'; return; }
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(list))));
  $('shareCode').value = code;
  $('shareCode').style.display = 'block';
  $('customMsg').textContent = 'Скопируй код и отправь другу!';
});

// импорт из файла
$('importFile').addEventListener('change', e => {
  const f = e.target.files[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      const qs = Array.isArray(data) ? data : data.questions;
      if (!Array.isArray(qs) || !qs.length) throw 0;
      qs.forEach(q => { if (q.q && Array.isArray(q.a) && q.a.length === 4 && typeof q.c === 'number') customList_push(q); });
      $('customMsg').textContent = 'Импортировано! Вопросов теперь: ' + customList().length;
      renderCustom();
    } catch (err) { $('customMsg').textContent = 'Не получилось прочитать файл 😕'; }
  };
  reader.readAsText(f);
  e.target.value = '';
});
function customList_push(q) {
  const list = customList();
  list.push({ q: q.q, a: q.a, c: q.c, why: q.why || 'Ответ: ' + q.a[q.c] });
  saveCustom(list);
}

// импорт из кода
$('importCodeBtn').addEventListener('click', () => {
  const code = $('importCode').value.trim();
  if (!code) { $('customMsg').textContent = 'Вставь код от друга в поле ниже!'; return; }
  try {
    const qs = JSON.parse(decodeURIComponent(escape(atob(code))));
    if (!Array.isArray(qs) || !qs.length) throw 0;
    qs.forEach(q => { if (q.q && Array.isArray(q.a) && q.a.length === 4 && typeof q.c === 'number') customList_push(q); });
    $('customMsg').textContent = 'Код принят! Вопросов теперь: ' + customList().length;
    $('importCode').value = '';
    renderCustom();
  } catch (err) { $('customMsg').textContent = 'Код повреждён — проверь, весь ли ты его вставил 😕'; }
});

$('toCustomBtn').addEventListener('click', () => { renderCustom(); show('customView'); });
$('customBackBtn').addEventListener('click', () => show('menuView'));

// ===== СТАРТ =====
buildMenu();
show('menuView');
