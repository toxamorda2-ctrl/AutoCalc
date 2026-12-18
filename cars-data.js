// =============================================================================
// БАЗА ПОПУЛЯРНЫХ АВТОМОБИЛЕЙ ДЛЯ ПРИГОНА ВО ВЛАДИВОСТОК (window.CARS_DB)
// Цены ориентировочные под ключ во Владивостоке (500 000 ₽ – 4 500 000 ₽)
// =============================================================================
window.CARS_DB = [
  // ===========================================================================
  // TOYOTA (14 моделей)
  // ===========================================================================
  {
    id: 'toyota-passo',
    brand: 'Toyota',
    name: 'Toyota Passo',
    shortName: 'Passo',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: '1 000 см³',
    years: '2017–2023',
    priceMin: 580000,
    priceMax: 1050000,
    feature: 'Компактный литровый хэтчбек Toyota с мягкой подвеской, версиями Moda и полным приводом.',
    generations: [
      { code: 'M700A-1', label: 'M700A (2016–2018)', years: '2016–2018', yearStart: 2016, yearEnd: 2018, bodyType: 'Хэтчбек', engine: '1 000 см³', priceMin: 580000, priceMax: 780000 },
      { code: 'M700A-2', label: 'M700A Рестайлинг / Moda (2018–2023)', years: '2018–2023', yearStart: 2018, yearEnd: 2023, bodyType: 'Хэтчбек', engine: '1 000 см³', priceMin: 720000, priceMax: 1050000 }
    ]
  },
  {
    id: 'toyota-vitz-yaris',
    brand: 'Toyota',
    name: 'Toyota Vitz / Yaris',
    shortName: 'Vitz / Yaris',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: '1 000–1 500 см³',
    years: '2017–2024',
    priceMin: 680000,
    priceMax: 1480000,
    feature: 'Легендарная надёжность Toyota, платформа TNGA у Yaris и экономичные гибриды 1.5 л.',
    generations: [
      { code: 'XP130', label: 'Vitz XP130 (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Хэтчбек', engine: '1 000–1 300 см³', priceMin: 680000, priceMax: 920000 },
      { code: 'XP210', label: 'Yaris XP210 (2020–2023)', years: '2020–2023', yearStart: 2020, yearEnd: 2023, bodyType: 'Хэтчбек', engine: '1 000–1 500 см³', priceMin: 950000, priceMax: 1320000 },
      { code: 'XP210-H', label: 'Yaris Hybrid (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Хэтчбек', engine: '1 500 см³ Hybrid', priceMin: 1150000, priceMax: 1480000 }
    ]
  },
  {
    id: 'toyota-aqua',
    brand: 'Toyota',
    name: 'Toyota Aqua',
    shortName: 'Aqua',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: '1 500 см³ Hybrid',
    years: '2018–2024',
    priceMin: 800000,
    priceMax: 1520000,
    feature: 'Эталонный гибрид Toyota: расход 3.6 л/100 км, высокий ресурс батареи и отличная ликвидность.',
    generations: [
      { code: 'NHP10', label: 'NHP10 Рестайлинг (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Хэтчбек', engine: '1 500 см³ Hybrid', priceMin: 800000, priceMax: 1080000 },
      { code: 'MXPK11', label: 'MXPK11 2-е поколение (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Хэтчбек', engine: '1 500 см³ Hybrid', priceMin: 1180000, priceMax: 1520000 }
    ]
  },
  {
    id: 'toyota-roomy-tank',
    brand: 'Toyota',
    name: 'Toyota Roomy / Tank',
    shortName: 'Roomy / Tank',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: '1 000 см³',
    years: '2018–2024',
    priceMin: 850000,
    priceMax: 1320000,
    feature: 'Две сдвижные электродвери, ровный пол, высокий потолок и богатые версии Custom.',
    generations: [
      { code: 'M900A-1', label: 'Tank / Roomy M900A (2017–2020)', years: '2017–2020', yearStart: 2017, yearEnd: 2020, bodyType: 'Хэтчбек', engine: '1 000 см³ / Turbo', priceMin: 850000, priceMax: 1080000 },
      { code: 'M900A-2', label: 'Roomy Рестайлинг (2020–2024)', years: '2020–2024', yearStart: 2020, yearEnd: 2024, bodyType: 'Хэтчбек', engine: '1 000 см³ / Turbo', priceMin: 980000, priceMax: 1320000 }
    ]
  },
  {
    id: 'toyota-corolla-axio',
    brand: 'Toyota',
    name: 'Toyota Corolla Axio',
    shortName: 'Corolla Axio',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Седан',
    engine: '1 500 см³',
    years: '2016–2022',
    priceMin: 880000,
    priceMax: 1350000,
    feature: 'Неубиваемый седан на каждый день: копеечные запчасти, низкий расход и ресурс 300+ тыс. км.',
    hideInSpecific: true,
    generations: [
      { code: 'E160-A1', label: 'E160 Axio (2015–2018)', years: '2015–2018', yearStart: 2015, yearEnd: 2018, bodyType: 'Седан', engine: '1 500 см³', priceMin: 880000, priceMax: 1140000 },
      { code: 'E160-A2', label: 'E160 Axio Hybrid (2019–2022)', years: '2019–2022', yearStart: 2019, yearEnd: 2022, bodyType: 'Седан', engine: '1 500 см³ Hybrid', priceMin: 1080000, priceMax: 1350000 }
    ]
  },
  {
    id: 'toyota-corolla-e210',
    brand: 'Toyota',
    name: 'Toyota Corolla (E210)',
    shortName: 'Corolla',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Седан',
    engine: '1 500–1 800 см³',
    years: '2019–2025',
    priceMin: 1350000,
    priceMax: 2150000,
    feature: 'Платформа TNGA, современный дизайн, гибрид 1.8 л и комплекс безопасности Safety Sense.',
    generations: [
      { code: 'E160-Axio', label: 'E160 Axio (2015–2018)', years: '2015–2018', yearStart: 2015, yearEnd: 2018, bodyType: 'Седан', engine: '1 500 см³', priceMin: 880000, priceMax: 1150000 },
      { code: 'E210', label: 'E210 (2019–2022)', years: '2019–2022', yearStart: 2019, yearEnd: 2022, bodyType: 'Седан', engine: '1 800 см³ / Hybrid', priceMin: 1350000, priceMax: 1850000 },
      { code: 'E210-F', label: 'E210 Рестайлинг (2023–2025)', years: '2023–2025', yearStart: 2023, yearEnd: 2025, bodyType: 'Седан', engine: '1 500–1 800 см³ Hybrid', priceMin: 1750000, priceMax: 2150000 }
    ]
  },
  {
    id: 'toyota-corolla-fielder',
    brand: 'Toyota',
    name: 'Toyota Corolla Fielder',
    shortName: 'Corolla Fielder',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Универсал',
    engine: '1 500 см³',
    years: '2017–2023',
    priceMin: 850000,
    priceMax: 1520000,
    feature: 'Самый популярный универсал ДВ: вместительный багажник, простая подвеска и гибридные версии.',
    generations: [
      { code: 'E160-F1', label: 'E160 Рестайлинг (2016–2018)', years: '2016–2018', yearStart: 2016, yearEnd: 2018, bodyType: 'Универсал', engine: '1 500 см³', priceMin: 850000, priceMax: 1120000 },
      { code: 'E160-F2', label: 'E160 EX / Hybrid (2019–2023)', years: '2019–2023', yearStart: 2019, yearEnd: 2023, bodyType: 'Универсал', engine: '1 500 см³ Hybrid', priceMin: 1100000, priceMax: 1520000 }
    ]
  },
  {
    id: 'toyota-prius',
    brand: 'Toyota',
    name: 'Toyota Prius',
    shortName: 'Prius',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Седан',
    engine: '1 800–2 000 см³ Hybrid',
    years: '2017–2025',
    priceMin: 1220000,
    priceMax: 2650000,
    feature: 'Главный гибрид мира: расход 4 л/100 км, доступен полный привод E-Four и стильный 60-й кузов.',
    generations: [
      { code: 'XW50', label: 'XW50 4-е пок. (2017–2018)', years: '2017–2018', yearStart: 2017, yearEnd: 2018, bodyType: 'Седан', engine: '1 800 см³ Hybrid', priceMin: 1220000, priceMax: 1550000 },
      { code: 'XW50-F', label: 'XW50 Рестайлинг (2019–2022)', years: '2019–2022', yearStart: 2019, yearEnd: 2022, bodyType: 'Седан', engine: '1 800 см³ Hybrid', priceMin: 1480000, priceMax: 1950000 },
      { code: 'XW60', label: 'XW60 5-е пок. (2023–2025)', years: '2023–2025', yearStart: 2023, yearEnd: 2025, bodyType: 'Седан', engine: '1 800–2 000 см³ Hybrid', priceMin: 2150000, priceMax: 2650000 }
    ]
  },
  {
    id: 'toyota-raize',
    brand: 'Toyota',
    name: 'Toyota Raize',
    shortName: 'Raize',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 000–1 200 см³',
    years: '2019–2024',
    priceMin: 1180000,
    priceMax: 1750000,
    feature: 'Компактный кроссовер в стиле RAV4: клиренс 185 мм, низкая пошлина и доступный 4WD.',
    generations: [
      { code: 'A200A', label: 'A200A 1.0 Turbo (2019–2021)', years: '2019–2021', yearStart: 2019, yearEnd: 2021, bodyType: 'Кроссовер', engine: '1 000 см³ Turbo', priceMin: 1180000, priceMax: 1480000 },
      { code: 'A202A', label: 'A202A 1.2 / Hybrid (2022–2024)', years: '2022–2024', yearStart: 2022, yearEnd: 2024, bodyType: 'Кроссовер', engine: '1 200 см³ Hybrid', priceMin: 1420000, priceMax: 1750000 }
    ]
  },
  {
    id: 'toyota-c-hr',
    brand: 'Toyota',
    name: 'Toyota C-HR',
    shortName: 'C-HR',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 200T / 1 800 Hybrid',
    years: '2017–2023',
    priceMin: 1420000,
    priceMax: 2150000,
    feature: 'Футуристичный купе-кроссовер на платформе TNGA с гибридной силовой установкой от Prius.',
    generations: [
      { code: 'NGX50', label: 'NGX50 / ZYX10 (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Кроссовер', engine: '1 200T / 1 800H', priceMin: 1420000, priceMax: 1780000 },
      { code: 'ZYX11', label: 'ZYX11 Рестайлинг (2020–2023)', years: '2020–2023', yearStart: 2020, yearEnd: 2023, bodyType: 'Кроссовер', engine: '1 200T / 1 800H', priceMin: 1720000, priceMax: 2150000 }
    ]
  },
  {
    id: 'toyota-rav4',
    brand: 'Toyota',
    name: 'Toyota RAV4',
    shortName: 'RAV4',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '2 000–2 500 см³',
    years: '2019–2024',
    priceMin: 2450000,
    priceMax: 3750000,
    feature: 'Легендарный полноприводный кроссовер в версиях Adventure, G Z Package и Hybrid.',
    generations: [
      { code: 'XA50-1', label: 'XA50 2.0 4WD (2019–2021)', years: '2019–2021', yearStart: 2019, yearEnd: 2021, bodyType: 'Кроссовер', engine: '2 000 см³ 4WD', priceMin: 2450000, priceMax: 3050000 },
      { code: 'XA50-2', label: 'XA50 Рестайлинг / Hybrid (2022–2024)', years: '2022–2024', yearStart: 2022, yearEnd: 2024, bodyType: 'Кроссовер', engine: '2 000–2 500 Hybrid', priceMin: 2950000, priceMax: 3750000 }
    ]
  },
  {
    id: 'toyota-harrier',
    brand: 'Toyota',
    name: 'Toyota Harrier',
    shortName: 'Harrier',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '2 000–2 500 см³',
    years: '2018–2024',
    priceMin: 2250000,
    priceMax: 4100000,
    feature: 'Премиальный кроссовер уровня Lexus: электрохромная крыша, кожаный салон и тишина хода.',
    generations: [
      { code: 'XU60', label: 'XU60 Рестайлинг (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Кроссовер', engine: '2 000 см³', priceMin: 2250000, priceMax: 2750000 },
      { code: 'XU80-1', label: 'XU80 4-е пок. (2020–2022)', years: '2020–2022', yearStart: 2020, yearEnd: 2022, bodyType: 'Кроссовер', engine: '2 000–2 500H', priceMin: 2780000, priceMax: 3550000 },
      { code: 'XU80-2', label: 'XU80 Z Leather / Hybrid (2023–2024)', years: '2023–2024', yearStart: 2023, yearEnd: 2024, bodyType: 'Кроссовер', engine: '2 500 см³ Hybrid', priceMin: 3450000, priceMax: 4100000 }
    ]
  },
  {
    id: 'toyota-sienta',
    brand: 'Toyota',
    name: 'Toyota Sienta',
    shortName: 'Sienta',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Минивэн',
    engine: '1 500 см³ / Hybrid',
    years: '2018–2024',
    priceMin: 980000,
    priceMax: 1850000,
    feature: 'Компактный семейный минивэн на 5–7 мест с двумя электродверями и гибридом от Toyota.',
    generations: [
      { code: 'XP170', label: 'XP170 Рестайлинг (2018–2022)', years: '2018–2022', yearStart: 2018, yearEnd: 2022, bodyType: 'Минивэн', engine: '1 500 см³ / Hybrid', priceMin: 980000, priceMax: 1450000 },
      { code: 'MXPL10', label: 'MXPL10 3-е пок. (2022–2024)', years: '2022–2024', yearStart: 2022, yearEnd: 2024, bodyType: 'Минивэн', engine: '1 500 см³ Hybrid', priceMin: 1480000, priceMax: 1850000 }
    ]
  },
  {
    id: 'toyota-voxy-noah',
    brand: 'Toyota',
    name: 'Toyota Voxy / Noah',
    shortName: 'Voxy / Noah',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Минивэн',
    engine: '1 800H / 2 000',
    years: '2018–2025',
    priceMin: 1750000,
    priceMax: 3250000,
    feature: 'Полноразмерные 7–8-местные минивэны с капитанскими креслами и версиями ZS Kirameki.',
    generations: [
      { code: 'R80', label: 'R80 Рестайлинг (2018–2021)', years: '2018–2021', yearStart: 2018, yearEnd: 2021, bodyType: 'Минивэн', engine: '1 800H / 2 000', priceMin: 1750000, priceMax: 2350000 },
      { code: 'R90', label: 'R90 4-е поколение (2022–2025)', years: '2022–2025', yearStart: 2022, yearEnd: 2025, bodyType: 'Минивэн', engine: '1 800H / 2 000', priceMin: 2550000, priceMax: 3250000 }
    ]
  },

  // ===========================================================================
  // HONDA (8 моделей)
  // ===========================================================================
  {
    id: 'honda-n-box',
    brand: 'Honda',
    name: 'Honda N-Box',
    shortName: 'N-Box',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кей-кар',
    engine: '660 см³',
    years: '2018–2025',
    priceMin: 700000,
    priceMax: 1180000,
    feature: 'Бестселлер №1 в Японии: комплекс Honda Sensing, 2 электродвери и огромный салон.',
    generations: [
      { code: 'JF3', label: 'JF3/JF4 (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 700000, priceMax: 880000 },
      { code: 'JF3-F', label: 'JF3/JF4 Custom / Рест. (2021–2023)', years: '2021–2023', yearStart: 2021, yearEnd: 2023, bodyType: 'Кей-кар', engine: '660 см³ / Turbo', priceMin: 830000, priceMax: 1050000 },
      { code: 'JF5', label: 'JF5 3-е поколение (2023–2025)', years: '2023–2025', yearStart: 2023, yearEnd: 2025, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 980000, priceMax: 1180000 }
    ]
  },
  {
    id: 'honda-n-wgn',
    brand: 'Honda',
    name: 'Honda N-WGN',
    shortName: 'N-WGN',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кей-кар',
    engine: '660 см³',
    years: '2018–2024',
    priceMin: 620000,
    priceMax: 980000,
    feature: 'Стильный кей-кар с классическими дверями, двухуровневым багажником и Honda Sensing.',
    generations: [
      { code: 'JH1', label: 'JH1/JH2 (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 620000, priceMax: 780000 },
      { code: 'JH3', label: 'JH3/JH4 2-е поколение (2019–2024)', years: '2019–2024', yearStart: 2019, yearEnd: 2024, bodyType: 'Кей-кар', engine: '660 см³ / Turbo', priceMin: 740000, priceMax: 980000 }
    ]
  },
  {
    id: 'honda-fit',
    brand: 'Honda',
    name: 'Honda Fit',
    shortName: 'Fit',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: '1 300–1 500 см³',
    years: '2018–2024',
    priceMin: 850000,
    priceMax: 1580000,
    feature: 'Гибрид e:HEV с расходом 3.8 л/100 км и фирменная трансформация салона Magic Seats.',
    generations: [
      { code: 'GK3/GP5', label: 'GK3 / GP5 3-е пок. (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Хэтчбек', engine: '1 300–1 500 см³', priceMin: 850000, priceMax: 1120000 },
      { code: 'GR1/GR3', label: 'GR1 / GR3 e:HEV (2020–2022)', years: '2020–2022', yearStart: 2020, yearEnd: 2022, bodyType: 'Хэтчбек', engine: '1 300–1 500 см³', priceMin: 1080000, priceMax: 1420000 },
      { code: 'GR-F', label: 'GR Рестайлинг / RS (2023–2024)', years: '2023–2024', yearStart: 2023, yearEnd: 2024, bodyType: 'Хэтчбек', engine: '1 500 см³ e:HEV', priceMin: 1320000, priceMax: 1580000 }
    ]
  },
  {
    id: 'honda-shuttle',
    brand: 'Honda',
    name: 'Honda Shuttle',
    shortName: 'Shuttle',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Универсал',
    engine: '1 500 см³ Hybrid',
    years: '2017–2022',
    priceMin: 1050000,
    priceMax: 1620000,
    feature: 'Огромный ровный спальный багажник 1 141 л, тихий гибрид и доступный полный привод.',
    generations: [
      { code: 'GP7-1', label: 'GK8 / GP7 (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Универсал', engine: '1 500 см³ Hybrid', priceMin: 1050000, priceMax: 1320000 },
      { code: 'GP7-2', label: 'GP7 Рестайлинг (2019–2022)', years: '2019–2022', yearStart: 2019, yearEnd: 2022, bodyType: 'Универсал', engine: '1 500 см³ Hybrid', priceMin: 1280000, priceMax: 1620000 }
    ]
  },
  {
    id: 'honda-civic',
    brand: 'Honda',
    name: 'Honda Civic',
    shortName: 'Civic',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Седан',
    engine: '1 500 см³ Turbo',
    years: '2018–2024',
    priceMin: 1600000,
    priceMax: 2550000,
    feature: 'Бодрый турбомотор 182 л.с., спортивная посадка и эталонная драйверская управляемость.',
    generations: [
      { code: 'FC1', label: 'FC1 10-е пок. (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Седан', engine: '1 500 см³ Turbo', priceMin: 1600000, priceMax: 1950000 },
      { code: 'FL1', label: 'FL1 11-е пок. (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Седан', engine: '1 500 см³ Turbo', priceMin: 2050000, priceMax: 2550000 }
    ]
  },
  {
    id: 'honda-freed',
    brand: 'Honda',
    name: 'Honda Freed',
    shortName: 'Freed',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Минивэн',
    engine: '1 500 см³ / Hybrid',
    years: '2017–2025',
    priceMin: 1150000,
    priceMax: 2450000,
    feature: 'Любимый семейный минивэн: 6–7 мест, капитанские кресла, версии Crosstar и 4WD.',
    generations: [
      { code: 'GB5-1', label: 'GB5 / GB7 (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Минивэн', engine: '1 500 см³ / Hybrid', priceMin: 1150000, priceMax: 1480000 },
      { code: 'GB5-2', label: 'GB5 / GB7 Рестайлинг (2020–2023)', years: '2020–2023', yearStart: 2020, yearEnd: 2023, bodyType: 'Минивэн', engine: '1 500 см³ / Hybrid', priceMin: 1420000, priceMax: 1950000 },
      { code: 'GT', label: 'GT 3-е поколение (2024–2025)', years: '2024–2025', yearStart: 2024, yearEnd: 2025, bodyType: 'Минивэн', engine: '1 500 см³ e:HEV', priceMin: 2050000, priceMax: 2450000 }
    ]
  },
  {
    id: 'honda-stepwgn',
    brand: 'Honda',
    name: 'Honda Stepwgn',
    shortName: 'Stepwgn',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Минивэн',
    engine: '1 500T / 2 000 Hybrid',
    years: '2018–2025',
    priceMin: 1650000,
    priceMax: 2950000,
    feature: 'Полноразмерный 7–8-местный минивэн с дверью Waku Waku и роскошным салоном Spada.',
    generations: [
      { code: 'RP3', label: 'RP3/RP5 Spada (2018–2021)', years: '2018–2021', yearStart: 2018, yearEnd: 2021, bodyType: 'Минивэн', engine: '1 500T / 2 000H', priceMin: 1650000, priceMax: 2250000 },
      { code: 'RP6', label: 'RP6/RP8 6-е пок. (2022–2025)', years: '2022–2025', yearStart: 2022, yearEnd: 2025, bodyType: 'Минивэн', engine: '1 500T / 2 000 e:HEV', priceMin: 2350000, priceMax: 2950000 }
    ]
  },
  {
    id: 'honda-vezel',
    brand: 'Honda',
    name: 'Honda Vezel',
    shortName: 'Vezel',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 500 см³ e:HEV',
    years: '2018–2025',
    priceMin: 1500000,
    priceMax: 2650000,
    feature: 'Стильный кроссовер с тихим гибридом e:HEV, клиренсом 195 мм и просторным вторым рядом.',
    generations: [
      { code: 'RU1/RU3', label: 'RU1/RU3 Рестайлинг (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Кроссовер', engine: '1 500 см³ / Hybrid', priceMin: 1500000, priceMax: 1880000 },
      { code: 'RV3/RV5', label: 'RV5 2-е пок. e:HEV (2021–2023)', years: '2021–2023', yearStart: 2021, yearEnd: 2023, bodyType: 'Кроссовер', engine: '1 500 см³ e:HEV', priceMin: 1920000, priceMax: 2380000 },
      { code: 'RV5-F', label: 'RV5 Рестайлинг (2024–2025)', years: '2024–2025', yearStart: 2024, yearEnd: 2025, bodyType: 'Кроссовер', engine: '1 500 см³ e:HEV', priceMin: 2300000, priceMax: 2650000 }
    ]
  },

  // ===========================================================================
  // NISSAN (8 моделей)
  // ===========================================================================
  {
    id: 'nissan-dayz',
    brand: 'Nissan',
    name: 'Nissan Dayz',
    shortName: 'Dayz',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кей-кар',
    engine: '660 см³',
    years: '2018–2024',
    priceMin: 560000,
    priceMax: 920000,
    feature: 'Современный кей-кар с круговым обзором 360°, системой ProPilot и богатым салоном Highway Star.',
    generations: [
      { code: 'B21W', label: 'B21W (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 560000, priceMax: 720000 },
      { code: 'B43W', label: 'B43W 2-е пок. / ProPilot (2019–2024)', years: '2019–2024', yearStart: 2019, yearEnd: 2024, bodyType: 'Кей-кар', engine: '660 см³ Hybrid', priceMin: 690000, priceMax: 920000 }
    ]
  },
  {
    id: 'nissan-roox',
    brand: 'Nissan',
    name: 'Nissan Roox',
    shortName: 'Roox',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кей-кар',
    engine: '660 см³ Hybrid',
    years: '2018–2024',
    priceMin: 660000,
    priceMax: 1080000,
    feature: 'Высокий микровэн со сдвижными электродверями, открытием взмахом ноги и ProPilot.',
    generations: [
      { code: 'B21A', label: 'Dayz Roox B21A (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 660000, priceMax: 830000 },
      { code: 'B44A', label: 'Roox B44A Новое пок. (2020–2024)', years: '2020–2024', yearStart: 2020, yearEnd: 2024, bodyType: 'Кей-кар', engine: '660 см³ Hybrid', priceMin: 820000, priceMax: 1080000 }
    ]
  },
  {
    id: 'nissan-note',
    brand: 'Nissan',
    name: 'Nissan Note / e-Power',
    shortName: 'Note / e-Power',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: '1 200 см³ / e-Power',
    years: '2018–2024',
    priceMin: 740000,
    priceMax: 1480000,
    feature: 'Доступен классический бензин 1.2 и популярный e-Power с динамикой электрокара и расходом 4 л.',
    generations: [
      { code: 'E12-Gas', label: 'E12 Бензин 1.2 (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Хэтчбек', engine: '1 200 см³', priceMin: 740000, priceMax: 950000 },
      { code: 'E12-EP', label: 'E12 e-Power (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Хэтчбек', engine: '1 200 см³ e-Power', priceMin: 820000, priceMax: 1080000 },
      { code: 'E13-EP', label: 'E13 3-е пок. e-Power (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Хэтчбек', engine: '1 200 см³ e-Power', priceMin: 1120000, priceMax: 1480000 }
    ]
  },
  {
    id: 'nissan-leaf',
    brand: 'Nissan',
    name: 'Nissan Leaf',
    shortName: 'Leaf',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: 'Электро (40–62 кВт·ч)',
    years: '2018–2023',
    priceMin: 950000,
    priceMax: 1650000,
    feature: 'Самый популярный электромобиль РФ: нулевые затраты на бензин, тихий и динамичный ход.',
    generations: [
      { code: 'ZE1-40', label: 'ZE1 40 кВт·ч (2018–2021)', years: '2018–2021', yearStart: 2018, yearEnd: 2021, bodyType: 'Хэтчбек', engine: 'Электро 40 кВт·ч', priceMin: 950000, priceMax: 1320000 },
      { code: 'ZE1-62', label: 'ZE1 e+ 62 кВт·ч (2020–2023)', years: '2020–2023', yearStart: 2020, yearEnd: 2023, bodyType: 'Хэтчбек', engine: 'Электро 62 кВт·ч', priceMin: 1280000, priceMax: 1650000 }
    ]
  },
  {
    id: 'nissan-juke',
    brand: 'Nissan',
    name: 'Nissan Juke',
    shortName: 'Juke',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 500 см³',
    years: '2016–2019',
    priceMin: 980000,
    priceMax: 1420000,
    feature: 'Яркий городской кроссовер с высокой посадкой и простым атмосферным мотором HR15DE.',
    generations: [
      { code: 'F15-1', label: 'F15 Рестайлинг (2016–2018)', years: '2016–2018', yearStart: 2016, yearEnd: 2018, bodyType: 'Кроссовер', engine: '1 500 см³', priceMin: 980000, priceMax: 1220000 },
      { code: 'F15-2', label: 'F15 Personalization (2018–2019)', years: '2018–2019', yearStart: 2018, yearEnd: 2019, bodyType: 'Кроссовер', engine: '1 500–1 600 см³', priceMin: 1180000, priceMax: 1420000 }
    ]
  },
  {
    id: 'nissan-kicks',
    brand: 'Nissan',
    name: 'Nissan Kicks',
    shortName: 'Kicks',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 200 см³ e-Power',
    years: '2020–2024',
    priceMin: 1480000,
    priceMax: 2050000,
    feature: 'Свежий гибридный кроссовер e-Power с электроприводом колёс, ProPilot и версиями e-4ORCE.',
    generations: [
      { code: 'P15-1', label: 'P15 e-Power (2020–2022)', years: '2020–2022', yearStart: 2020, yearEnd: 2022, bodyType: 'Кроссовер', engine: '1 200 см³ e-Power', priceMin: 1480000, priceMax: 1820000 },
      { code: 'P15-2', label: 'P15 4WD e-Power (2022–2024)', years: '2022–2024', yearStart: 2022, yearEnd: 2024, bodyType: 'Кроссовер', engine: '1 200 см³ e-Power 4WD', priceMin: 1750000, priceMax: 2050000 }
    ]
  },
  {
    id: 'nissan-x-trail',
    brand: 'Nissan',
    name: 'Nissan X-Trail',
    shortName: 'X-Trail',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 500 e-Power / 2 000',
    years: '2018–2024',
    priceMin: 1850000,
    priceMax: 3350000,
    feature: 'Просторный внедорожный кроссовер: от проверенного T32 до технологичного T33 e-4ORCE.',
    generations: [
      { code: 'T32', label: 'T32 Рестайлинг (2018–2021)', years: '2018–2021', yearStart: 2018, yearEnd: 2021, bodyType: 'Кроссовер', engine: '2 000 см³ 4WD', priceMin: 1850000, priceMax: 2380000 },
      { code: 'T33', label: 'T33 e-Power e-4ORCE (2022–2024)', years: '2022–2024', yearStart: 2022, yearEnd: 2024, bodyType: 'Кроссовер', engine: '1 500 см³ e-Power', priceMin: 2650000, priceMax: 3350000 }
    ]
  },
  {
    id: 'nissan-serena',
    brand: 'Nissan',
    name: 'Nissan Serena',
    shortName: 'Serena',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Минивэн',
    engine: '1 200 e-Power / 2 000',
    years: '2018–2024',
    priceMin: 1450000,
    priceMax: 2850000,
    feature: 'Семейный 7–8-местный минивэн с двойной дверью багажника, ProPilot и версиями e-Power.',
    generations: [
      { code: 'C27-1', label: 'C27 S-Hybrid / e-Power (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Минивэн', engine: '1 200eP / 2 000', priceMin: 1450000, priceMax: 1920000 },
      { code: 'C27-2', label: 'C27 Рестайлинг (2020–2022)', years: '2020–2022', yearStart: 2020, yearEnd: 2022, bodyType: 'Минивэн', engine: '1 200eP / 2 000', priceMin: 1820000, priceMax: 2350000 },
      { code: 'C28', label: 'C28 6-е поколение (2023–2025)', years: '2023–2025', yearStart: 2023, yearEnd: 2025, bodyType: 'Минивэн', engine: '1 400 e-Power / 2.0', priceMin: 2380000, priceMax: 2850000 }
    ]
  },

  // ===========================================================================
  // SUZUKI (7 моделей)
  // ===========================================================================
  {
    id: 'suzuki-alto',
    brand: 'Suzuki',
    name: 'Suzuki Alto',
    shortName: 'Alto',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кей-кар',
    engine: '660 см³',
    years: '2018–2024',
    priceMin: 520000,
    priceMax: 840000,
    feature: 'Лёгкий и сверхэкономичный кей-кар с минимальными расходами на бензин и страховку.',
    generations: [
      { code: 'HA36S', label: 'HA36S (2018–2021)', years: '2018–2021', yearStart: 2018, yearEnd: 2021, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 520000, priceMax: 680000 },
      { code: 'HA97S', label: 'HA97S Hybrid (2022–2024)', years: '2022–2024', yearStart: 2022, yearEnd: 2024, bodyType: 'Кей-кар', engine: '660 см³ Hybrid', priceMin: 680000, priceMax: 840000 }
    ]
  },
  {
    id: 'suzuki-hustler',
    brand: 'Suzuki',
    name: 'Suzuki Hustler',
    shortName: 'Hustler',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кей-кар',
    engine: '660 см³ Hybrid',
    years: '2017–2024',
    priceMin: 720000,
    priceMax: 1120000,
    feature: 'Харизматичный кросс-кей-кар с клиренсом 180 мм, режимом Snow 4WD и практичным салоном.',
    generations: [
      { code: 'MR41S', label: 'MR41S (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Кей-кар', engine: '660 см³ Hybrid', priceMin: 720000, priceMax: 890000 },
      { code: 'MR92S', label: 'MR92S 2-е поколение (2020–2024)', years: '2020–2024', yearStart: 2020, yearEnd: 2024, bodyType: 'Кей-кар', engine: '660 см³ Hybrid', priceMin: 850000, priceMax: 1120000 }
    ]
  },
  {
    id: 'suzuki-spacia',
    brand: 'Suzuki',
    name: 'Suzuki Spacia',
    shortName: 'Spacia',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кей-кар',
    engine: '660 см³ Hybrid',
    years: '2018–2024',
    priceMin: 680000,
    priceMax: 1080000,
    feature: 'Мягкий гибрид, простор микровэна, 2 электродвери и стильные версии Custom / Gear.',
    generations: [
      { code: 'MK53S', label: 'MK53S (2018–2021)', years: '2018–2021', yearStart: 2018, yearEnd: 2021, bodyType: 'Кей-кар', engine: '660 см³ Hybrid', priceMin: 680000, priceMax: 880000 },
      { code: 'MK53S-C', label: 'MK53S Custom / Gear (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Кей-кар', engine: '660 см³ Hybrid', priceMin: 820000, priceMax: 1080000 }
    ]
  },
  {
    id: 'suzuki-swift',
    brand: 'Suzuki',
    name: 'Suzuki Swift',
    shortName: 'Swift',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: '1 200 см³',
    years: '2017–2024',
    priceMin: 740000,
    priceMax: 1280000,
    feature: 'Азартная управляемость, надёжный 4-цилиндровый мотор 1.2 и доступный 4WD.',
    generations: [
      { code: 'ZC83S', label: 'ZC83S (2017–2020)', years: '2017–2020', yearStart: 2017, yearEnd: 2020, bodyType: 'Хэтчбек', engine: '1 200 см³', priceMin: 740000, priceMax: 960000 },
      { code: 'ZC83S-F', label: 'ZC83S Рестайлинг / Hybrid (2020–2024)', years: '2020–2024', yearStart: 2020, yearEnd: 2024, bodyType: 'Хэтчбек', engine: '1 200 см³ Hybrid', priceMin: 930000, priceMax: 1280000 }
    ]
  },
  {
    id: 'suzuki-solio',
    brand: 'Suzuki',
    name: 'Suzuki Solio',
    shortName: 'Solio',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: '1 200 см³ Hybrid',
    years: '2018–2024',
    priceMin: 830000,
    priceMax: 1300000,
    feature: 'Сдвижные электродвери, мягкий гибрид 1.2 и просторный салон при компактной длине 3.7 м.',
    generations: [
      { code: 'MA36S', label: 'MA36S (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Хэтчбек', engine: '1 200 см³ Hybrid', priceMin: 830000, priceMax: 1050000 },
      { code: 'MA37S', label: 'MA37S 4-е пок. / Bandit (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Хэтчбек', engine: '1 200 см³ Hybrid', priceMin: 980000, priceMax: 1300000 }
    ]
  },
  {
    id: 'suzuki-xbee',
    brand: 'Suzuki',
    name: 'Suzuki Xbee',
    shortName: 'Xbee',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 000 см³ Turbo',
    years: '2018–2024',
    priceMin: 950000,
    priceMax: 1380000,
    feature: 'Доступный кроссовер на классическом 6-АКПП, клиренс 180 мм и зимний режим 4WD.',
    generations: [
      { code: 'MN71S-1', label: 'MN71S (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Кроссовер', engine: '1 000 см³ Turbo', priceMin: 950000, priceMax: 1180000 },
      { code: 'MN71S-2', label: 'MN71S Обновлённый (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Кроссовер', engine: '1 000 см³ Turbo', priceMin: 1120000, priceMax: 1380000 }
    ]
  },
  {
    id: 'suzuki-jimny',
    brand: 'Suzuki',
    name: 'Suzuki Jimny / Sierra',
    shortName: 'Jimny',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '660 Turbo / 1 500',
    years: '2018–2024',
    priceMin: 1320000,
    priceMax: 2250000,
    feature: 'Настоящий рамный внедорожник с мостами, понижайкой и культовой внешностью.',
    generations: [
      { code: 'JB64W', label: 'JB64W 0.66 Turbo 4WD (2018–2024)', years: '2018–2024', yearStart: 2018, yearEnd: 2024, bodyType: 'Кроссовер', engine: '660 см³ Turbo 4WD', priceMin: 1320000, priceMax: 1780000 },
      { code: 'JB74W', label: 'Sierra JB74W 1.5 4WD (2019–2024)', years: '2019–2024', yearStart: 2019, yearEnd: 2024, bodyType: 'Кроссовер', engine: '1 500 см³ 4WD', priceMin: 1750000, priceMax: 2250000 }
    ]
  },

  // ===========================================================================
  // DAIHATSU (5 моделей)
  // ===========================================================================
  {
    id: 'daihatsu-mira-es',
    brand: 'Daihatsu',
    name: 'Daihatsu Mira e:S',
    shortName: 'Mira e:S',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кей-кар',
    engine: '660 см³',
    years: '2017–2024',
    priceMin: 500000,
    priceMax: 780000,
    feature: 'Максимально доступный проходной японский авто с расходом всего 3.5 л/100 км.',
    generations: [
      { code: 'LA350S', label: 'LA350S (2017–2020)', years: '2017–2020', yearStart: 2017, yearEnd: 2020, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 500000, priceMax: 650000 },
      { code: 'LA350S-F', label: 'LA350S Рестайлинг (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 620000, priceMax: 780000 }
    ]
  },
  {
    id: 'daihatsu-move',
    brand: 'Daihatsu',
    name: 'Daihatsu Move / Canbus',
    shortName: 'Move',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кей-кар',
    engine: '660 см³',
    years: '2017–2024',
    priceMin: 560000,
    priceMax: 980000,
    feature: 'Просторный кей-кар с классическими или сдвижными (Canbus) дверями и системой Smart Assist.',
    generations: [
      { code: 'LA150S', label: 'Move LA150S (2017–2022)', years: '2017–2022', yearStart: 2017, yearEnd: 2022, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 560000, priceMax: 780000 },
      { code: 'LA800S', label: 'Move Canbus (2019–2024)', years: '2019–2024', yearStart: 2019, yearEnd: 2024, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 740000, priceMax: 980000 }
    ]
  },
  {
    id: 'daihatsu-tanto',
    brand: 'Daihatsu',
    name: 'Daihatsu Tanto',
    shortName: 'Tanto',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кей-кар',
    engine: '660 см³',
    years: '2017–2024',
    priceMin: 650000,
    priceMax: 1050000,
    feature: 'Отсутствие центральной стойки слева и электродвери — рекордное удобство посадки.',
    generations: [
      { code: 'LA600S', label: 'LA600S (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 650000, priceMax: 800000 },
      { code: 'LA650S', label: 'LA650S (2019–2022)', years: '2019–2022', yearStart: 2019, yearEnd: 2022, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 760000, priceMax: 940000 },
      { code: 'LA650S-F', label: 'LA650S Custom / FunCross (2022–2024)', years: '2022–2024', yearStart: 2022, yearEnd: 2024, bodyType: 'Кей-кар', engine: '660 см³ / Turbo', priceMin: 880000, priceMax: 1050000 }
    ]
  },
  {
    id: 'daihatsu-thor',
    brand: 'Daihatsu',
    name: 'Daihatsu Thor',
    shortName: 'Thor',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: '1 000 см³',
    years: '2018–2024',
    priceMin: 760000,
    priceMax: 1220000,
    feature: 'Брат-близнец Toyota Roomy по более выгодной цене: 2 электродвери и высокий салон.',
    generations: [
      { code: 'M900S-1', label: 'M900S (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Хэтчбек', engine: '1 000 см³ / Turbo', priceMin: 760000, priceMax: 980000 },
      { code: 'M900S-2', label: 'M900S Рестайлинг (2020–2024)', years: '2020–2024', yearStart: 2020, yearEnd: 2024, bodyType: 'Хэтчбек', engine: '1 000 см³ / Turbo', priceMin: 920000, priceMax: 1220000 }
    ]
  },
  {
    id: 'daihatsu-rocky',
    brand: 'Daihatsu',
    name: 'Daihatsu Rocky',
    shortName: 'Rocky',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 000–1 200 см³',
    years: '2019–2024',
    priceMin: 1120000,
    priceMax: 1680000,
    feature: 'Оригинальная версия Toyota Raize на платформе DNGA: клиренс 185 мм, 4WD и низкая пошлина.',
    generations: [
      { code: 'A200S', label: 'A200S 1.0 Turbo (2019–2021)', years: '2019–2021', yearStart: 2019, yearEnd: 2021, bodyType: 'Кроссовер', engine: '1 000 см³ Turbo', priceMin: 1120000, priceMax: 1420000 },
      { code: 'A202S', label: 'A202S 1.2 / e-Smart Hybrid (2022–2024)', years: '2022–2024', yearStart: 2022, yearEnd: 2024, bodyType: 'Кроссовер', engine: '1 200 см³ Hybrid', priceMin: 1360000, priceMax: 1680000 }
    ]
  },

  // ===========================================================================
  // MAZDA (5 моделей)
  // ===========================================================================
  {
    id: 'mazda-demio-2',
    brand: 'Mazda',
    name: 'Mazda Demio / Mazda 2',
    shortName: 'Demio / Mazda 2',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: '1 300–1 500 см³',
    years: '2017–2023',
    priceMin: 700000,
    priceMax: 1220000,
    feature: 'Классический 6-ступенчатый автомат (не вариатор!) и качественная отделка салона.',
    generations: [
      { code: 'DJ-Demio', label: 'Demio DJ (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Хэтчбек', engine: '1 300–1 500 см³', priceMin: 700000, priceMax: 930000 },
      { code: 'DJ-M2', label: 'Mazda 2 DJ Рестайлинг (2020–2023)', years: '2020–2023', yearStart: 2020, yearEnd: 2023, bodyType: 'Хэтчбек', engine: '1 500 см³', priceMin: 920000, priceMax: 1220000 }
    ]
  },
  {
    id: 'mazda-axela-3',
    brand: 'Mazda',
    name: 'Mazda Axela / Mazda 3',
    shortName: 'Axela / Mazda 3',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Седан',
    engine: '1 500–2 000 см³',
    years: '2017–2024',
    priceMin: 1180000,
    priceMax: 2250000,
    feature: 'Премиальный интерьер, классический 6-АКПП и выразительный дизайн Kodo.',
    generations: [
      { code: 'BM/BN', label: 'Axela BM/BN (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Седан', engine: '1 500 см³', priceMin: 1180000, priceMax: 1480000 },
      { code: 'BP', label: 'Mazda 3 BP (2019–2022)', years: '2019–2022', yearStart: 2019, yearEnd: 2022, bodyType: 'Седан', engine: '1 500–2 000 см³', priceMin: 1450000, priceMax: 1920000 },
      { code: 'BP-F', label: 'Mazda 3 BP Обновлённая (2023–2024)', years: '2023–2024', yearStart: 2023, yearEnd: 2024, bodyType: 'Седан', engine: '2 000 см³', priceMin: 1850000, priceMax: 2250000 }
    ]
  },
  {
    id: 'mazda-cx-3',
    brand: 'Mazda',
    name: 'Mazda CX-3',
    shortName: 'CX-3',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 500–2 000 см³',
    years: '2018–2023',
    priceMin: 1220000,
    priceMax: 1780000,
    feature: 'Компактный кроссовер на классическом 6-АКПП с отличной шумоизоляцией и 4WD.',
    generations: [
      { code: 'DK-1', label: 'DK Рестайлинг (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Кроссовер', engine: '1 500–1 800 см³', priceMin: 1220000, priceMax: 1520000 },
      { code: 'DK-2', label: 'DK Обновлённый (2021–2023)', years: '2021–2023', yearStart: 2021, yearEnd: 2023, bodyType: 'Кроссовер', engine: '1 500–2 000 см³', priceMin: 1480000, priceMax: 1780000 }
    ]
  },
  {
    id: 'mazda-cx-30',
    brand: 'Mazda',
    name: 'Mazda CX-30',
    shortName: 'CX-30',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 800D / 2 000',
    years: '2019–2024',
    priceMin: 1580000,
    priceMax: 2320000,
    feature: 'Золотая середина между CX-3 и CX-5: роскошный салон, 6-АКПП, проекция и аудио Bose.',
    generations: [
      { code: 'DM-1', label: 'DM (2019–2021)', years: '2019–2021', yearStart: 2019, yearEnd: 2021, bodyType: 'Кроссовер', engine: '1 800D / 2 000', priceMin: 1580000, priceMax: 1980000 },
      { code: 'DM-2', label: 'DM e-Skyactiv (2022–2024)', years: '2022–2024', yearStart: 2022, yearEnd: 2024, bodyType: 'Кроссовер', engine: '2 000 см³ M-Hybrid', priceMin: 1920000, priceMax: 2320000 }
    ]
  },
  {
    id: 'mazda-cx-5',
    brand: 'Mazda',
    name: 'Mazda CX-5',
    shortName: 'CX-5',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '2 000–2 200 см³',
    years: '2018–2024',
    priceMin: 1900000,
    priceMax: 2880000,
    feature: 'Полноценный семейный кроссовер с 6-АКПП, кожей Nappa, вентиляцией кресел и 4WD.',
    generations: [
      { code: 'KF-1', label: 'KF 2-е поколение (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Кроссовер', engine: '2 000–2 200 см³', priceMin: 1900000, priceMax: 2350000 },
      { code: 'KF-2', label: 'KF Рестайлинг (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Кроссовер', engine: '2 000–2 200 см³', priceMin: 2320000, priceMax: 2880000 }
    ]
  },

  // ===========================================================================
  // SUBARU (5 моделей)
  // ===========================================================================
  {
    id: 'subaru-impreza',
    brand: 'Subaru',
    name: 'Subaru Impreza',
    shortName: 'Impreza',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: '1 600–2 000 см³',
    years: '2017–2024',
    priceMin: 1100000,
    priceMax: 1850000,
    feature: 'Платформа SGP, симметричный 4WD, лучшая пассивная безопасность и EyeSight.',
    generations: [
      { code: 'GT2/GT3', label: 'GT 5-е поколение (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Хэтчбек', engine: '1 600–2 000 см³', priceMin: 1100000, priceMax: 1450000 },
      { code: 'GT-F', label: 'GT Рестайлинг (2020–2023)', years: '2020–2023', yearStart: 2020, yearEnd: 2023, bodyType: 'Хэтчбек', engine: '1 600–2 000 см³', priceMin: 1380000, priceMax: 1850000 }
    ]
  },
  {
    id: 'subaru-levorg',
    brand: 'Subaru',
    name: 'Subaru Levorg',
    shortName: 'Levorg',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Универсал',
    engine: '1 600–1 800 Turbo',
    years: '2017–2024',
    priceMin: 1350000,
    priceMax: 2350000,
    feature: 'Спортивный универсал с постоянным 4WD, турбомотором и комплексом EyeSight X.',
    generations: [
      { code: 'VM4', label: 'VM4 1.6 Turbo (2017–2020)', years: '2017–2020', yearStart: 2017, yearEnd: 2020, bodyType: 'Универсал', engine: '1 600 см³ Turbo', priceMin: 1350000, priceMax: 1720000 },
      { code: 'VN5', label: 'VN5 1.8 Turbo (2020–2024)', years: '2020–2024', yearStart: 2020, yearEnd: 2024, bodyType: 'Универсал', engine: '1 800 см³ Turbo', priceMin: 1820000, priceMax: 2350000 }
    ]
  },
  {
    id: 'subaru-xv-crosstrek',
    brand: 'Subaru',
    name: 'Subaru XV / Crosstrek',
    shortName: 'XV / Crosstrek',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 600–2 000 см³',
    years: '2018–2024',
    priceMin: 1450000,
    priceMax: 2650000,
    feature: 'Клиренс 200 мм, постоянный симметричный 4WD и режим бездорожья X-Mode.',
    generations: [
      { code: 'GT3', label: 'XV GT3 1.6 AWD (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Кроссовер', engine: '1 600 см³ AWD', priceMin: 1450000, priceMax: 1780000 },
      { code: 'GTE', label: 'XV GTE 2.0 e-Boxer (2020–2022)', years: '2020–2022', yearStart: 2020, yearEnd: 2022, bodyType: 'Кроссовер', engine: '2 000 см³ Hybrid', priceMin: 1750000, priceMax: 2150000 },
      { code: 'GU', label: 'Crosstrek GU (2023–2024)', years: '2023–2024', yearStart: 2023, yearEnd: 2024, bodyType: 'Кроссовер', engine: '2 000 см³ Hybrid', priceMin: 2150000, priceMax: 2650000 }
    ]
  },
  {
    id: 'subaru-forester',
    brand: 'Subaru',
    name: 'Subaru Forester',
    shortName: 'Forester',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 800T / 2 000e-Boxer',
    years: '2018–2024',
    priceMin: 2050000,
    priceMax: 3350000,
    feature: 'Эталонный вседорожный кроссовер: клиренс 220 мм, 4WD и турбомотор 1.8 CB18.',
    generations: [
      { code: 'SKE', label: 'SK 2.0 e-Boxer / 2.5 (2018–2021)', years: '2018–2021', yearStart: 2018, yearEnd: 2021, bodyType: 'Кроссовер', engine: '2 000H / 2 500', priceMin: 2050000, priceMax: 2680000 },
      { code: 'SK5', label: 'SK5 1.8 Turbo Sport / Рест. (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Кроссовер', engine: '1 800 см³ Turbo', priceMin: 2550000, priceMax: 3350000 }
    ]
  },
  {
    id: 'subaru-outback',
    brand: 'Subaru',
    name: 'Subaru Outback',
    shortName: 'Outback',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Универсал',
    engine: '1 800T / 2 500',
    years: '2018–2024',
    priceMin: 2250000,
    priceMax: 3750000,
    feature: 'Флагманский кросс-универсал: клиренс 213 мм, премиальный салон Nappa и комфорт трассы.',
    generations: [
      { code: 'BS9', label: 'BS9 2.5 AWD (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Универсал', engine: '2 500 см³ AWD', priceMin: 2250000, priceMax: 2850000 },
      { code: 'BT5', label: 'BT5 1.8 Turbo (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Универсал', engine: '1 800 см³ Turbo AWD', priceMin: 2950000, priceMax: 3750000 }
    ]
  },

  // ===========================================================================
  // MITSUBISHI (5 моделей)
  // ===========================================================================
  {
    id: 'mitsubishi-ek-wagon',
    brand: 'Mitsubishi',
    name: 'Mitsubishi eK Wagon / X',
    shortName: 'eK Wagon / X',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кей-кар',
    engine: '660 см³',
    years: '2018–2024',
    priceMin: 530000,
    priceMax: 920000,
    feature: 'Доступный городской кей-кар с брутальным дизайном Dynamic Shield (eK X) и камерами 360°.',
    generations: [
      { code: 'B11W', label: 'B11W (2017–2019)', years: '2017–2019', yearStart: 2017, yearEnd: 2019, bodyType: 'Кей-кар', engine: '660 см³', priceMin: 530000, priceMax: 690000 },
      { code: 'B33W', label: 'B33W / eK X Hybrid (2019–2024)', years: '2019–2024', yearStart: 2019, yearEnd: 2024, bodyType: 'Кей-кар', engine: '660 см³ Hybrid', priceMin: 680000, priceMax: 920000 }
    ]
  },
  {
    id: 'mitsubishi-delica-d2',
    brand: 'Mitsubishi',
    name: 'Mitsubishi Delica D:2',
    shortName: 'Delica D:2',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Хэтчбек',
    engine: '1 200 см³ Hybrid',
    years: '2018–2024',
    priceMin: 820000,
    priceMax: 1280000,
    feature: 'Компактвэн на базе Suzuki Solio: две сдвижные электродвери, мягкий гибрид и высокий салон.',
    generations: [
      { code: 'MB36S', label: 'MB36S (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Хэтчбек', engine: '1 200 см³ Hybrid', priceMin: 820000, priceMax: 1040000 },
      { code: 'MB37S', label: 'MB37S 3-е поколение (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Хэтчбек', engine: '1 200 см³ Hybrid', priceMin: 980000, priceMax: 1280000 }
    ]
  },
  {
    id: 'mitsubishi-eclipse-cross',
    brand: 'Mitsubishi',
    name: 'Mitsubishi Eclipse Cross',
    shortName: 'Eclipse Cross',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '1 500 Turbo / 2.4 PHEV',
    years: '2018–2024',
    priceMin: 1550000,
    priceMax: 2550000,
    feature: 'Фирменный полный привод S-AWC, тяговитый 1.5 Turbo и подзаряжаемый гибрид PHEV.',
    generations: [
      { code: 'GK1W-1', label: 'GK1W 1.5 Turbo (2018–2020)', years: '2018–2020', yearStart: 2018, yearEnd: 2020, bodyType: 'Кроссовер', engine: '1 500 см³ Turbo', priceMin: 1550000, priceMax: 1980000 },
      { code: 'GK1W-2', label: 'GK1W Рестайлинг / PHEV (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Кроссовер', engine: '1 500T / 2.4 PHEV', priceMin: 1950000, priceMax: 2550000 }
    ]
  },
  {
    id: 'mitsubishi-outlander',
    brand: 'Mitsubishi',
    name: 'Mitsubishi Outlander',
    shortName: 'Outlander',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Кроссовер',
    engine: '2 000–2 400 PHEV',
    years: '2018–2024',
    priceMin: 1850000,
    priceMax: 3850000,
    feature: 'Большой 5–7-местный кроссовер с легендарным полным приводом S-AWC и версиями PHEV.',
    generations: [
      { code: 'GF7W', label: 'GF / GG PHEV (2018–2021)', years: '2018–2021', yearStart: 2018, yearEnd: 2021, bodyType: 'Кроссовер', engine: '2 000–2 400 PHEV', priceMin: 1850000, priceMax: 2450000 },
      { code: 'GN0W', label: 'GN0W 4-е пок. PHEV (2022–2024)', years: '2022–2024', yearStart: 2022, yearEnd: 2024, bodyType: 'Кроссовер', engine: '2 400 см³ PHEV 4WD', priceMin: 3100000, priceMax: 3850000 }
    ]
  },
  {
    id: 'mitsubishi-delica-d5',
    brand: 'Mitsubishi',
    name: 'Mitsubishi Delica D:5',
    shortName: 'Delica D:5',
    country: 'Япония',
    flag: '🇯🇵',
    bodyType: 'Минивэн',
    engine: '2 200 см³ Diesel 4WD',
    years: '2019–2024',
    priceMin: 2650000,
    priceMax: 4250000,
    feature: 'Единственный в мире внедорожный минивэн: турбодизель, 8-АКПП, блокировка 4WD и 7–8 мест.',
    generations: [
      { code: 'CV1W-1', label: 'CV1W Рестайлинг (2019–2021)', years: '2019–2021', yearStart: 2019, yearEnd: 2021, bodyType: 'Минивэн', engine: '2 200 см³ Diesel 4WD', priceMin: 2650000, priceMax: 3350000 },
      { code: 'CV1W-2', label: 'CV1W Jasper / Chamonix (2022–2024)', years: '2022–2024', yearStart: 2022, yearEnd: 2024, bodyType: 'Минивэн', engine: '2 200 см³ Diesel 4WD', priceMin: 3250000, priceMax: 4250000 }
    ]
  },

  // ===========================================================================
  // KIA (5 моделей — Корея, левый руль)
  // ===========================================================================
  {
    id: 'kia-morning-ray',
    brand: 'Kia',
    name: 'Kia Morning / Ray',
    shortName: 'Morning / Ray',
    country: 'Корея',
    flag: '🇰🇷',
    bodyType: 'Хэтчбек',
    engine: '1 000 см³',
    years: '2019–2024',
    priceMin: 880000,
    priceMax: 1380000,
    feature: 'Левый руль из Кореи, классический автомат, подогревы руля и сидений уже в базе.',
    generations: [
      { code: 'JA', label: 'Morning JA (2019–2023)', years: '2019–2023', yearStart: 2019, yearEnd: 2023, bodyType: 'Хэтчбек', engine: '1 000 см³ АКПП', priceMin: 880000, priceMax: 1180000 },
      { code: 'TAM', label: 'Ray Рестайлинг (2020–2024)', years: '2020–2024', yearStart: 2020, yearEnd: 2024, bodyType: 'Хэтчбек', engine: '1 000 см³ АКПП', priceMin: 1020000, priceMax: 1380000 }
    ]
  },
  {
    id: 'kia-k3',
    brand: 'Kia',
    name: 'Kia K3',
    shortName: 'K3',
    country: 'Корея',
    flag: '🇰🇷',
    bodyType: 'Седан',
    engine: '1 600 см³',
    years: '2019–2024',
    priceMin: 1450000,
    priceMax: 2050000,
    feature: 'Корейский аналог Cerato: левый руль, богатые опции (вентиляция, удержание в полосе) и мотор 1.6.',
    generations: [
      { code: 'BD-1', label: 'BD (2019–2021)', years: '2019–2021', yearStart: 2019, yearEnd: 2021, bodyType: 'Седан', engine: '1 600 см³', priceMin: 1450000, priceMax: 1750000 },
      { code: 'BD-2', label: 'BD Рестайлинг (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Седан', engine: '1 600 см³', priceMin: 1680000, priceMax: 2050000 }
    ]
  },
  {
    id: 'kia-k5',
    brand: 'Kia',
    name: 'Kia K5',
    shortName: 'K5',
    country: 'Корея',
    flag: '🇰🇷',
    bodyType: 'Седан',
    engine: '1 600T / 2 000',
    years: '2018–2025',
    priceMin: 1650000,
    priceMax: 2950000,
    feature: 'Левый руль, эффектный бизнес-класс, вентиляция сидений, панорама и камеры 360°.',
    generations: [
      { code: 'JF', label: 'JF Рестайлинг (2018–2019)', years: '2018–2019', yearStart: 2018, yearEnd: 2019, bodyType: 'Седан', engine: '2 000 см³', priceMin: 1650000, priceMax: 1950000 },
      { code: 'DL3', label: 'DL3 3-е поколение (2020–2023)', years: '2020–2023', yearStart: 2020, yearEnd: 2023, bodyType: 'Седан', engine: '2 000 / 1.6T', priceMin: 1950000, priceMax: 2550000 },
      { code: 'DL3-F', label: 'DL3 Рестайлинг (2024–2025)', years: '2024–2025', yearStart: 2024, yearEnd: 2025, bodyType: 'Седан', engine: '2 000 см³', priceMin: 2500000, priceMax: 2950000 }
    ]
  },
  {
    id: 'kia-seltos',
    brand: 'Kia',
    name: 'Kia Seltos',
    shortName: 'Seltos',
    country: 'Корея',
    flag: '🇰🇷',
    bodyType: 'Кроссовер',
    engine: '1 600T / 2 000',
    years: '2019–2024',
    priceMin: 1750000,
    priceMax: 2650000,
    feature: 'Популярный леворульный кроссовер с богатейшим оснащением, проекцией и доступным 4WD.',
    generations: [
      { code: 'SP2-1', label: 'SP2 (2019–2022)', years: '2019–2022', yearStart: 2019, yearEnd: 2022, bodyType: 'Кроссовер', engine: '1 600T / 1.6D', priceMin: 1750000, priceMax: 2180000 },
      { code: 'SP2-2', label: 'SP2 Рестайлинг (2022–2024)', years: '2022–2024', yearStart: 2022, yearEnd: 2024, bodyType: 'Кроссовер', engine: '1 600T / 2 000', priceMin: 2150000, priceMax: 2650000 }
    ]
  },
  {
    id: 'kia-sportage',
    brand: 'Kia',
    name: 'Kia Sportage',
    shortName: 'Sportage',
    country: 'Корея',
    flag: '🇰🇷',
    bodyType: 'Кроссовер',
    engine: '1 600T / 2 000D',
    years: '2019–2024',
    priceMin: 1950000,
    priceMax: 3450000,
    feature: 'Левый руль, просторный салон, тяговитый дизель 2.0 или гибрид 1.6T и два изогнутых экрана.',
    generations: [
      { code: 'QL', label: 'QL The Bold (2019–2021)', years: '2019–2021', yearStart: 2019, yearEnd: 2021, bodyType: 'Кроссовер', engine: '1 600D / 2 000D', priceMin: 1950000, priceMax: 2450000 },
      { code: 'NQ5', label: 'NQ5 5-е поколение (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Кроссовер', engine: '1 600T / 2 000D', priceMin: 2650000, priceMax: 3450000 }
    ]
  },

  // ===========================================================================
  // HYUNDAI (4 модели — Корея, левый руль)
  // ===========================================================================
  {
    id: 'hyundai-avante',
    brand: 'Hyundai',
    name: 'Hyundai Avante (Elantra)',
    shortName: 'Avante',
    country: 'Корея',
    flag: '🇰🇷',
    bodyType: 'Седан',
    engine: '1 600 см³',
    years: '2019–2024',
    priceMin: 1480000,
    priceMax: 2250000,
    feature: 'Стильный леворульный седан (Elantra) с цифровой приборкой, обогревами и мотором 1.6.',
    generations: [
      { code: 'AD', label: 'AD Рестайлинг (2019–2020)', years: '2019–2020', yearStart: 2019, yearEnd: 2020, bodyType: 'Седан', engine: '1 600 см³', priceMin: 1480000, priceMax: 1750000 },
      { code: 'CN7-1', label: 'CN7 7-е поколение (2020–2023)', years: '2020–2023', yearStart: 2020, yearEnd: 2023, bodyType: 'Седан', engine: '1 600 см³ / Hybrid', priceMin: 1720000, priceMax: 2080000 },
      { code: 'CN7-2', label: 'CN7 Рестайлинг (2023–2024)', years: '2023–2024', yearStart: 2023, yearEnd: 2024, bodyType: 'Седан', engine: '1 600 см³', priceMin: 1980000, priceMax: 2250000 }
    ]
  },
  {
    id: 'hyundai-sonata',
    brand: 'Hyundai',
    name: 'Hyundai Sonata',
    shortName: 'Sonata',
    country: 'Корея',
    flag: '🇰🇷',
    bodyType: 'Седан',
    engine: '1 600T / 2 000',
    years: '2019–2024',
    priceMin: 1850000,
    priceMax: 2950000,
    feature: 'Комфортный бизнес-седан с левым рулём, адаптивным круизом и версиями Inspiration.',
    generations: [
      { code: 'DN8-1', label: 'DN8 (2019–2022)', years: '2019–2022', yearStart: 2019, yearEnd: 2022, bodyType: 'Седан', engine: '2 000 / 1.6T', priceMin: 1850000, priceMax: 2450000 },
      { code: 'DN8-2', label: 'DN8 The Edge Рест. (2023–2024)', years: '2023–2024', yearStart: 2023, yearEnd: 2024, bodyType: 'Седан', engine: '2 000 / Hybrid', priceMin: 2450000, priceMax: 2950000 }
    ]
  },
  {
    id: 'hyundai-tucson',
    brand: 'Hyundai',
    name: 'Hyundai Tucson',
    shortName: 'Tucson',
    country: 'Корея',
    flag: '🇰🇷',
    bodyType: 'Кроссовер',
    engine: '1 600T / 2 000D',
    years: '2019–2024',
    priceMin: 2050000,
    priceMax: 3450000,
    feature: 'Леворульный кроссовер с эффектной оптикой, классическим 8-АКПП (дизель) и 4WD.',
    generations: [
      { code: 'TL', label: 'TL Рестайлинг (2019–2020)', years: '2019–2020', yearStart: 2019, yearEnd: 2020, bodyType: 'Кроссовер', engine: '1 600D / 2 000D', priceMin: 2050000, priceMax: 2480000 },
      { code: 'NX4', label: 'NX4 4-е поколение (2021–2024)', years: '2021–2024', yearStart: 2021, yearEnd: 2024, bodyType: 'Кроссовер', engine: '1 600T / 2 000D', priceMin: 2650000, priceMax: 3450000 }
    ]
  },
  {
    id: 'hyundai-santa-fe',
    brand: 'Hyundai',
    name: 'Hyundai Santa Fe',
    shortName: 'Santa Fe',
    country: 'Корея',
    flag: '🇰🇷',
    bodyType: 'Кроссовер',
    engine: '2 200D / 2 500',
    years: '2019–2025',
    priceMin: 2550000,
    priceMax: 4450000,
    feature: 'Большой семейный кроссовер на 5–7 мест, тяговитый дизель 2.2 и комплектация Calligraphy.',
    generations: [
      { code: 'TM', label: 'TM 4-е пок. (2019–2020)', years: '2019–2020', yearStart: 2019, yearEnd: 2020, bodyType: 'Кроссовер', engine: '2 000–2 200D', priceMin: 2550000, priceMax: 2980000 },
      { code: 'TM-F', label: 'TM Рестайлинг (2021–2023)', years: '2021–2023', yearStart: 2021, yearEnd: 2023, bodyType: 'Кроссовер', engine: '2 200D / 2.5', priceMin: 2950000, priceMax: 3650000 },
      { code: 'MX5', label: 'MX5 5-е пок. (2024–2025)', years: '2024–2025', yearStart: 2024, yearEnd: 2025, bodyType: 'Кроссовер', engine: '2 500T / Hybrid', priceMin: 3800000, priceMax: 4450000 }
    ]
  },

  // ===========================================================================
  // КИТАЙ: GEELY (2 модели) & CHANGAN (1 модель)
  // ===========================================================================
  {
    id: 'geely-coolray',
    brand: 'Geely',
    name: 'Geely Coolray (Binyue)',
    shortName: 'Coolray',
    country: 'Китай',
    flag: '🇨🇳',
    bodyType: 'Кроссовер',
    engine: '1 500 см³ Turbo',
    years: '2021–2025',
    priceMin: 1580000,
    priceMax: 2250000,
    feature: 'Динамичный 4-цилиндровый кроссовер 181 л.с., панорамная крыша и камеры 540°.',
    generations: [
      { code: 'SX11', label: 'SX11 1.5T (2021–2022)', years: '2021–2022', yearStart: 2021, yearEnd: 2022, bodyType: 'Кроссовер', engine: '1 500 см³ Turbo', priceMin: 1580000, priceMax: 1880000 },
      { code: 'SX11-Cool', label: 'Binyue Cool / Рест. (2023–2025)', years: '2023–2025', yearStart: 2023, yearEnd: 2025, bodyType: 'Кроссовер', engine: '1 500 см³ Turbo (4 цил.)', priceMin: 1850000, priceMax: 2250000 }
    ]
  },
  {
    id: 'geely-monjaro',
    brand: 'Geely',
    name: 'Geely Monjaro',
    shortName: 'Monjaro',
    country: 'Китай',
    flag: '🇨🇳',
    bodyType: 'Кроссовер',
    engine: '2 000 см³ (238 л.с.)',
    years: '2021–2025',
    priceMin: 2950000,
    priceMax: 4050000,
    feature: 'Платформа Volvo CMA, 8-ст. автомат Aisin, полный привод и три экрана на передней панели.',
    generations: [
      { code: 'KX11-22', label: 'KX11 4WD (2021–2022)', years: '2021–2022', yearStart: 2021, yearEnd: 2022, bodyType: 'Кроссовер', engine: '2 000 см³ 4WD', priceMin: 2950000, priceMax: 3350000 },
      { code: 'KX11-23', label: 'KX11 Рестайлинг (2023–2024)', years: '2023–2024', yearStart: 2023, yearEnd: 2024, bodyType: 'Кроссовер', engine: '2 000 см³ 4WD', priceMin: 3300000, priceMax: 3720000 },
      { code: 'KX11-25', label: 'KX11 New / 2025 (2024–2025)', years: '2024–2025', yearStart: 2024, yearEnd: 2025, bodyType: 'Кроссовер', engine: '2 000 см³ 4WD', priceMin: 3650000, priceMax: 4050000 }
    ]
  },
  {
    id: 'changan-uni-k',
    brand: 'Changan',
    name: 'Changan UNI-K',
    shortName: 'UNI-K',
    country: 'Китай',
    flag: '🇨🇳',
    bodyType: 'Кроссовер',
    engine: '2 000 Turbo / 1.5 iDD',
    years: '2021–2025',
    priceMin: 2650000,
    priceMax: 3850000,
    feature: 'Футуристичный полноразмерный кроссовер с 8-АКПП Aisin, аудио Sony и выдвижными ручками.',
    generations: [
      { code: 'UNIK-22', label: 'UNI-K 2.0T Aisin (2021–2022)', years: '2021–2022', yearStart: 2021, yearEnd: 2022, bodyType: 'Кроссовер', engine: '2 000 см³ Turbo 4WD', priceMin: 2650000, priceMax: 3150000 },
      { code: 'UNIK-24', label: 'UNI-K 4WD / iDD Hybrid (2023–2025)', years: '2023–2025', yearStart: 2023, yearEnd: 2025, bodyType: 'Кроссовер', engine: '2.0T / 1.5 iDD Hybrid', priceMin: 3150000, priceMax: 3850000 }
    ]
  }
];
