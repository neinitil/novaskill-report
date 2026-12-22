import React, { useState } from 'react';
import {
  TrendingUp,
  Clock,
  Users,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  ArrowRight,
  Flame,
  MessageSquare,
  PhoneCall,
  Bot,
  X,
  Calendar,
  Zap,
  BarChart3,
  Sliders,
} from 'lucide-react';

type MonthKey = 'june' | 'july' | 'august';
type FunnelType = 'warm' | 'hot';

interface MonthData {
  label: string;
  warmDaily: number;
  hotDaily: number;
  warmGrowth: string;
  hotGrowth: string;
  ratio: string;
}

const MONTHS_DATA: Record<MonthKey, MonthData> = {
  june: {
    label: 'Июнь',
    warmDaily: 92,
    hotDaily: 9,
    warmGrowth: 'Базовый уровень',
    hotGrowth: 'Базовый уровень',
    ratio: '10,2',
  },
  july: {
    label: 'Июль',
    warmDaily: 127,
    hotDaily: 14,
    warmGrowth: '+38% к июню',
    hotGrowth: '+56% к июню',
    ratio: '9,1',
  },
  august: {
    label: 'Август',
    warmDaily: 176,
    hotDaily: 18,
    warmGrowth: '+91% к июню',
    hotGrowth: '+100% к июню',
    ratio: '9,8',
  },
};

const FUNNEL_DATA: Record<
  FunnelType,
  {
    subtitle: string;
    accentColor: string;
    barColor: string;
    steps: { name: string; count: number; note: string }[];
  }
> = {
  warm: {
    subtitle: 'Длинное плечо прогрева: без быстрого касания большинство остывает',
    accentColor: 'text-indigo-600',
    barColor: 'bg-indigo-600',
    steps: [
      { name: 'Новые тёплые контакты', count: 100, note: 'Входящий поток (100%)' },
      { name: 'Начали диалог с менеджером', count: 64, note: '36% теряются до старта диалога' },
      { name: 'Оформили заказ или внесли деньги', count: 18, note: 'Конверсия из диалога — 28,1%' },
      { name: 'Полностью оплатили за 14 дней', count: 7, note: 'Итоговая конверсия в оплату — 7%' },
    ],
  },
  hot: {
    subtitle: 'Высокая готовность к покупке: конверсия в оплату в 6,1× выше тёплых',
    accentColor: 'text-amber-600',
    barColor: 'bg-amber-500',
    steps: [
      { name: 'Новые горячие заявки', count: 100, note: 'Целевой спрос с вебинаров (100%)' },
      { name: 'Начали диалог с менеджером', count: 82, note: '18% не дождались быстрого ответа' },
      { name: 'Оформили заказ или внесли деньги', count: 61, note: 'Конверсия из диалога — 74,4%' },
      { name: 'Полностью оплатили за 14 дней', count: 43, note: 'Итоговая конверсия в оплату — 43%' },
    ],
  },
};

export function App() {
  const [selectedMonth, setSelectedMonth] = useState<MonthKey>('august');
  const [funnelType, setFunnelType] = useState<FunnelType>('hot');
  const [managersInShift, setManagersInShift] = useState<number>(7);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const REQUIRED_HOURS_PER_DAY = 48;
  const USEFUL_HOURS_PER_SHIFT = 7;

  const availableHours = managersInShift * USEFUL_HOURS_PER_SHIFT;
  const loadPerManager = +(REQUIRED_HOURS_PER_DAY / managersInShift).toFixed(1);
  const utilizationPercent = Math.round((REQUIRED_HOURS_PER_DAY / availableHours) * 100);
  const hoursDelta = availableHours - REQUIRED_HOURS_PER_DAY;

  let scenarioStatus: {
    label: string;
    badgeClass: string;
    borderClass: string;
    description: string;
    icon: React.ReactNode;
  };

  if (managersInShift < 7) {
    scenarioStatus = {
      label: 'Дефицит ресурса',
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
      borderClass: 'border-rose-300 bg-rose-50/40',
      description: `Не хватает ${Math.abs(hoursDelta)} ч/день. Нагрузка ${loadPerManager} ч при норме 7 ч — очередь заявок будет расти каждый день.`,
      icon: <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0" />,
    };
  } else if (managersInShift <= 8) {
    scenarioStatus = {
      label: 'Баланс (впритык)',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
      borderClass: 'border-amber-300 bg-amber-50/40',
      description: `Поток 48 ч закрывается (запас +${hoursDelta} ч/день). Норма для спокойных дней, но любой больничный или вечерний пик создаст задержки.`,
      icon: <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />,
    };
  } else {
    scenarioStatus = {
      label: 'Резерв и запас прочности',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      borderClass: 'border-emerald-300 bg-emerald-50/40',
      description: `Запас +${hoursDelta} ч/день (загрузка ${utilizationPercent}%). Позволяет перекрыть вечерний пик 18:30–22:30, болезни и дни живых запусков.`,
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />,
    };
  }

  const currentMonth = MONTHS_DATA[selectedMonth];
  const currentFunnel = FUNNEL_DATA[funnelType];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Шапка */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
              NS
            </div>
            <div className="truncate">
              <div className="font-semibold text-sm sm:text-base text-slate-900 truncate">
                NovaSkill · Отдел продаж
              </div>
              <div className="text-[11px] text-slate-500 hidden sm:block">
                Аналитический отчёт · Июнь–Август 2026
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white text-xs sm:text-sm font-medium transition shadow-sm cursor-pointer shrink-0"
          >
            <span>Показать рекомендацию</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* БЛОК 1: Главный вывод */}
        <section className="bg-slate-900 text-white rounded-2xl p-5 sm:p-7 shadow-sm">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-medium mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>Решение для коммерческого директора</span>
          </div>

          <h1 className="text-xl sm:text-3xl font-bold tracking-tight leading-snug mb-3">
            Переходить на свой отдел продаж: поэтапно нанять 10–12 менеджеров с фокусом на вечер
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5 max-w-3xl">
            За лето поток вырос в <strong className="text-white">2 раза</strong>, но аутсорс отвечает
            в среднем через <strong className="text-amber-300">8 ч 40 мин</strong>, а{' '}
            <strong className="text-white">64% лидов</strong> приходят с 18:30 до 22:30. На горячих
            заявках конверсия в оплату достигает <strong className="text-emerald-300">43%</strong>{' '}
            — медленная обработка напрямую срезает выручку.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-4 border-t border-slate-800">
            <div className="bg-slate-800/70 rounded-xl p-3">
              <div className="text-[11px] text-slate-400">Потребность в смену</div>
              <div className="text-lg sm:text-xl font-bold text-white mt-0.5">7 чел.</div>
              <div className="text-[11px] text-slate-400">48 ч / 7 ч выработки</div>
            </div>
            <div className="bg-slate-800/70 rounded-xl p-3">
              <div className="text-[11px] text-slate-400">Базовый штат (7/0)</div>
              <div className="text-lg sm:text-xl font-bold text-white mt-0.5">8–10 чел.</div>
              <div className="text-[11px] text-slate-400">при графике 6/1 или 5/2</div>
            </div>
            <div className="bg-slate-800/70 rounded-xl p-3">
              <div className="text-[11px] text-slate-400">Штат с резервом</div>
              <div className="text-lg sm:text-xl font-bold text-emerald-400 mt-0.5">11–12 чел.</div>
              <div className="text-[11px] text-slate-400">+25% на отпуска и пики</div>
            </div>
            <div className="bg-slate-800/70 rounded-xl p-3">
              <div className="text-[11px] text-slate-400">Вечерний трафик</div>
              <div className="text-lg sm:text-xl font-bold text-amber-300 mt-0.5">64%</div>
              <div className="text-[11px] text-slate-400">с 18:30 до 22:30</div>
            </div>
          </div>
        </section>

        {/* БЛОК 2: Динамика потока и переключатель периода */}
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg">
                <TrendingUp className="w-5 h-5 text-indigo-600" />
                <h2>1. Рост входящего потока (Июнь – Август)</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Выберите месяц, чтобы посмотреть среднесуточную нагрузку
              </p>
            </div>

            <div
              role="group"
              aria-label="Выбор периода"
              className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start sm:self-auto"
            >
              {(Object.keys(MONTHS_DATA) as MonthKey[]).map((key) => {
                const active = selectedMonth === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedMonth(key)}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer ${
                      active
                        ? 'bg-white text-indigo-700 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {MONTHS_DATA[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">Тёплые контакты / день</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                  {currentMonth.warmGrowth}
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
                {currentMonth.warmDaily}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                1 горячая заявка на ~{currentMonth.ratio} тёплых
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">Горячие заявки / день</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700">
                  {currentMonth.hotGrowth}
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">
                {currentMonth.hotDaily}
              </div>
              <div className="text-xs text-slate-500 mt-1">Целевые лиды после вебинаров</div>
            </div>

            <div className="rounded-xl bg-amber-50/60 border border-amber-200/80 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-amber-900">Пики в дни живых запусков</span>
                <Flame className="w-4 h-4 text-amber-600 shrink-0" />
              </div>
              <div className="text-xl sm:text-2xl font-bold text-slate-900 mt-2">
                420 / до 690 макс
              </div>
              <div className="text-xs text-amber-900/80 mt-1">
                Пик горячих: <strong>86 заявок/день</strong> (длится ~2 дня)
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="text-xs font-semibold text-slate-700">
                Динамика среднесуточного потока (нажмите на столбец)
              </span>
              <div className="flex items-center gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-indigo-500" />
                  Тёплые
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-amber-500" />
                  Горячие
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 h-44 items-end">
              {(Object.keys(MONTHS_DATA) as MonthKey[]).map((key) => {
                const item = MONTHS_DATA[key];
                const isSelected = key === selectedMonth;
                const warmHeight = Math.round((item.warmDaily / 180) * 100);
                const hotHeight = Math.max(14, Math.round((item.hotDaily / 180) * 100));

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSelectedMonth(key)}
                    className={`h-full flex flex-col justify-end items-center rounded-xl p-2 transition cursor-pointer ${
                      isSelected
                        ? 'bg-white ring-2 ring-indigo-500 shadow-xs'
                        : 'hover:bg-white/70'
                    }`}
                  >
                    <div className="w-full flex-1 flex items-end justify-center gap-2 px-2 pt-4">
                      <div className="flex flex-col items-center justify-end h-full w-1/3 max-w-10">
                        <span className="text-[11px] font-semibold text-slate-700 mb-1">
                          {item.warmDaily}
                        </span>
                        <div
                          style={{ height: `${warmHeight}%` }}
                          className="w-full bg-indigo-500 rounded-t-md transition-all duration-300"
                        />
                      </div>

                      <div className="flex flex-col items-center justify-end h-full w-1/3 max-w-10">
                        <span className="text-[11px] font-semibold text-amber-700 mb-1">
                          {item.hotDaily}
                        </span>
                        <div
                          style={{ height: `${hotHeight}%` }}
                          className="w-full bg-amber-500 rounded-t-md transition-all duration-300"
                        />
                      </div>
                    </div>

                    <span
                      className={`text-xs font-semibold mt-2 ${
                        isSelected ? 'text-indigo-700' : 'text-slate-600'
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* БЛОК 3: Диагностика аутсорса и профиль нагрузки */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg">
                <Clock className="w-5 h-5 text-rose-600" />
                <h2>2. Узкие места текущей обработки</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 mb-4">
                График работы отдела: 7 дней в неделю, основной поток — вечером
              </p>

              <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 mb-4">
                <div className="flex items-center justify-between text-xs font-medium mb-2">
                  <span className="text-slate-600 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    Распределение лидов в течение дня
                  </span>
                  <span className="text-indigo-700 font-bold">64% вечером</span>
                </div>
                <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-slate-200">
                  <div className="bg-slate-400 h-full" style={{ width: '36%' }} />
                  <div className="bg-indigo-600 h-full" style={{ width: '64%' }} />
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 mt-1.5">
                  <span>Остальные 20 часов: 36%</span>
                  <span className="font-semibold text-indigo-700">18:30 – 22:30: 64%</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 mb-4">
                <div className="rounded-xl bg-rose-50 border border-rose-200/70 p-3 text-center">
                  <div className="text-base sm:text-lg font-bold text-rose-700">8 ч 40 м</div>
                  <div className="text-[11px] text-rose-900/80 mt-0.5">медиана 1-го касания</div>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-center">
                  <div className="text-base sm:text-lg font-bold text-slate-900">6%</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">ответ за 15 минут</div>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-center">
                  <div className="text-base sm:text-lg font-bold text-slate-900">34%</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">ответ за 3 раб. часа</div>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-amber-50 border border-amber-200/80 p-3 flex items-start gap-2.5 text-xs text-amber-950">
              <Bot className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <p>
                На <strong>65% входящих сообщений</strong> сначала отвечает только автоматика;
                менеджер подключается позже или не подключается вовсе.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg">
                <Users className="w-5 h-5 text-indigo-600" />
                <h2>3. Текущий аутсорс в цифрах</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 mb-4">
                Показатели загрузки на одного менеджера подрядчика в день
              </p>

              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600">Менеджеров в штате подрядчика</span>
                  <span className="font-bold text-slate-900">12 чел.</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600">Среднее количество в смене</span>
                  <span className="font-bold text-slate-900">9,2 чел.</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 py-1">
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                      <PhoneCall className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Попыток звонка</span>
                    </div>
                    <div className="text-lg font-bold text-slate-900 mt-1">96 / день</div>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                      <MessageSquare className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Сообщений</span>
                    </div>
                    <div className="text-lg font-bold text-slate-900 mt-1">118 / день</div>
                  </div>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-600">Телефон полностью (включая гудки)</span>
                  <span className="font-bold text-slate-900">128 мин (2,1 ч)</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-slate-600">Зафиксированная активность</span>
                  <span className="font-bold text-slate-900">6,2 ч / день</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-slate-100 p-3 text-xs text-slate-600 mt-3">
              Несмотря на 9,2 чел. в смене и высокий объём звонков/сообщений, внешний колл-центр не
              закрывает вечерний пик и фокусируется на формальной активности вместо горячих сделок.
            </div>
          </div>
        </section>

        {/* БЛОК 4: Интерактивная воронка конверсии */}
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg">
                <BarChart3 className="w-5 h-5 text-indigo-600" />
                <h2>4. Воронка продаж (на 100 обращений)</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{currentFunnel.subtitle}</p>
            </div>

            <div
              role="group"
              aria-label="Тип обращений в воронке"
              className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200 self-start sm:self-auto"
            >
              <button
                type="button"
                onClick={() => setFunnelType('warm')}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer ${
                  funnelType === 'warm'
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Тёплые контакты
              </button>
              <button
                type="button"
                onClick={() => setFunnelType('hot')}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer ${
                  funnelType === 'hot'
                    ? 'bg-white text-amber-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Горячие заявки
              </button>
            </div>
          </div>

          <div className="space-y-3.5">
            {currentFunnel.steps.map((step, index) => (
              <div key={step.name} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-medium text-slate-800">
                    {index + 1}. {step.name}
                  </span>
                  <span className={`font-bold ${currentFunnel.accentColor} shrink-0`}>
                    {step.count} из 100 ({step.count}%)
                  </span>
                </div>

                <div className="w-full h-7 bg-slate-100 rounded-lg p-1 overflow-hidden">
                  <div
                    style={{ width: `${step.count}%` }}
                    className={`h-full ${currentFunnel.barColor} rounded-md transition-all duration-300 flex items-center justify-end pr-2`}
                  >
                    {step.count >= 15 && (
                      <span className="text-[11px] font-bold text-white">{step.count}%</span>
                    )}
                  </div>
                </div>

                <div className="text-[11px] text-slate-500">{step.note}</div>
              </div>
            ))}
          </div>
        </section>

        {/* БЛОК 5: Интерактивный калькулятор штата и сценарий смены */}
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-xs">
          <div className="mb-5">
            <div className="flex items-center gap-2 text-slate-900 font-bold text-base sm:text-lg">
              <Sliders className="w-5 h-5 text-indigo-600" />
              <h2>5. Расчёт собственного штата и симулятор смены</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Допущения: поток требует <strong>48 полезных часов/день</strong>, 1 менеджер даёт{' '}
              <strong>7 полезных часов за смену</strong>, отдел работает{' '}
              <strong>7 дней в неделю</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="text-xs font-medium text-slate-500">Расчётная потребность в день</div>
              <div className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">7 менеджеров</div>
              <div className="text-xs text-slate-500 mt-1">
                48 ч ÷ 7 ч = 6,86 → округляем вверх
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4">
              <div className="text-xs font-medium text-slate-500">Базовый штат (на 7 дней/нед)</div>
              <div className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                8–10 менеджеров
              </div>
              <div className="text-xs text-slate-500 mt-1">
                336 ч/нед: <strong>8 чел.</strong> при 6/1 или <strong>10 чел.</strong> при 5/2
              </div>
            </div>

            <div className="rounded-xl bg-indigo-50/70 border border-indigo-200/80 p-4">
              <div className="text-xs font-medium text-indigo-900">Штат с резервом (+25%)</div>
              <div className="text-xl sm:text-2xl font-bold text-indigo-700 mt-1">
                11–12 менеджеров
              </div>
              <div className="text-xs text-indigo-900/80 mt-1">
                Закрывает отпуска, болезни и 2-дневные пики запусков
              </div>
            </div>
          </div>

          <div
            className={`rounded-2xl border p-4 sm:p-5 transition-colors ${scenarioStatus.borderClass}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <label
                  htmlFor="shift-slider"
                  className="text-sm sm:text-base font-bold text-slate-900 block"
                >
                  Сценарий: менеджеров в смене —{' '}
                  <span className="text-indigo-700">{managersInShift} чел.</span>
                </label>
                <span className="text-xs text-slate-600">
                  Двигайте слайдер или используйте кнопки, чтобы проверить нагрузку
                </span>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setManagersInShift((prev) => Math.max(4, prev - 1))}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  aria-label="Уменьшить количество менеджеров"
                >
                  −
                </button>
                <span className="w-10 text-center font-bold text-base text-slate-900">
                  {managersInShift}
                </span>
                <button
                  type="button"
                  onClick={() => setManagersInShift((prev) => Math.min(14, prev + 1))}
                  className="w-9 h-9 rounded-lg bg-white border border-slate-300 font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  aria-label="Увеличить количество менеджеров"
                >
                  +
                </button>
              </div>
            </div>

            <input
              id="shift-slider"
              type="range"
              min={4}
              max={14}
              value={managersInShift}
              onChange={(e) => setManagersInShift(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer mb-1.5"
            />
            <div className="flex justify-between text-[11px] text-slate-500 mb-4">
              <span>4 чел. (дефицит)</span>
              <span>7 чел. (минимум)</span>
              <span>14 чел. (макс. резерв)</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-4">
              <div className="bg-white/90 rounded-xl p-3 border border-slate-200/70">
                <div className="text-[11px] text-slate-500">Нагрузка на 1 чел.</div>
                <div className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  {loadPerManager} ч{' '}
                  <span className="text-xs font-normal text-slate-400">/ 7 ч</span>
                </div>
              </div>

              <div className="bg-white/90 rounded-xl p-3 border border-slate-200/70">
                <div className="text-[11px] text-slate-500">Полезных часов смены</div>
                <div className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  {availableHours} ч{' '}
                  <span className="text-xs font-normal text-slate-400">/ 48 ч</span>
                </div>
              </div>

              <div className="bg-white/90 rounded-xl p-3 border border-slate-200/70">
                <div className="text-[11px] text-slate-500">Загрузка команды</div>
                <div className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                  {utilizationPercent}%
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-3.5 border border-slate-200/80 flex items-start gap-3">
              {scenarioStatus.icon}
              <div className="space-y-1">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${scenarioStatus.badgeClass}`}
                >
                  {scenarioStatus.label}
                </span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {scenarioStatus.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* БЛОК 6: Итоговый призыв к действию */}
        <section className="bg-indigo-600 text-white rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base sm:text-lg font-bold">
              Готовый план перехода без потери текущих продаж
            </h2>
            <p className="text-xs sm:text-sm text-indigo-100 mt-1">
              Откройте пошаговую стратегию найма, распределения смен и SLA первого ответа.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 font-semibold text-sm transition cursor-pointer shrink-0"
          >
            <span>Показать рекомендацию</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </main>

      <footer className="max-w-5xl w-full mx-auto px-4 py-5 text-center text-xs text-slate-400">
        Интерактивный управленческий отчёт для NovaSkill · Данные за июнь–август 2026
      </footer>

      {/* МОДАЛЬНОЕ ОКНО С УПРАВЛЕНЧЕСКОЙ РЕКОМЕНДАЦИЕЙ */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 shadow-xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                  Управленческое решение
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                  Переходить на собственный отдел (гибридный старт)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Закрыть окно"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 py-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-emerald-950">
                <strong>Вердикт:</strong> Переход экономически оправдан. За 3 месяца поток вырос
                вдвое (до 176 тёплых и 18 горячих в день), а аутсорс теряет конверсию из-за
                медианы ответа <strong>8 ч 40 мин</strong> и 65% автоответов.
              </div>

              <div className="space-y-2.5">
                <h4 className="font-bold text-slate-900">Как организовать переход в 3 шага:</h4>
                <p>
                  <strong>1. Недели 1–3 (фокус на горячих лидах):</strong> нанять первых 5–6
                  штатных менеджеров и забрать на них все горячие заявки (конверсия 43%) с жёстким
                  SLA первого ответа <strong>до 10–15 минут</strong>. Аутсорс временно оставить на
                  тёплой базе.
                </p>
                <p>
                  <strong>2. Недели 4–6 (выход на полный штат):</strong> добрать команду до
                  расчётных 8–10 базовых мест + 2 резервных. Настроить смещённые смены (например,
                  14:00–23:00), чтобы пик с 18:30 до 22:30 (64% потока) закрывали 8–9 человек
                  одновременно.
                </p>
                <p>
                  <strong>3. Регламент живых запусков:</strong> на 2 пиковых дня вебинаров (до
                  420–690 контактов) выводить резерв смены и подключать преквалификацию ботом
                  только для сбора контакта с передачей живому менеджеру.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium cursor-pointer"
              >
                Понятно, вернуться к отчёту
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
