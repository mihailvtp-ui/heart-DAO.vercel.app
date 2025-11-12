import React, {useEffect, useState} from 'react';
import { motion } from 'framer-motion';
import { ConnectButton } from '@rainbow-me/rainbowkit';

type Lang = 'en'|'ua';

const t = {
  en: {
    nav: ['Mission','How It Works','Tokenomics','Projects','Governance','Partners','Community'],
    heroH: 'Building the Future of Sustainable Innovation',
    heroP: 'Invest, govern, and grow with $HEART — the token powering the Heart of Earth DAO. We fund real-world innovations in clean energy, regenerative retreats, beekeeping, and education.',
    invest:'Invest Now', join:'Join DAO',
    deck:'Download Investor Deck (PDF)',
    glance:'At a glance',
    glanceLines:[
      'Fixed supply: 100,000,000 $HEART',
      'Treasury-backed funding for real-world projects',
      'Buyback & burn from project revenues',
      'DAO governance via community voting'
    ],
    missionH:'Our Mission',
    missionP:'Heart of Earth mobilizes capital and community to accelerate sustainable technologies and nature‑aligned living. We bridge Web3 finance with real assets to create measurable ecological and social value.',
    visionH:'Our Vision',
    visionP:'A network of autonomous, self‑sufficient hubs — powered by clean energy, regenerative agriculture, wellness retreats, and education — governed transparently by $HEART holders.',
    howH:'How It Works',
    howCards:[
      {t:'Invest',d:'Acquire $HEART on DEX. Funds flow to the DAO treasury and initial liquidity pool.'},
      {t:'Fund',d:'DAO votes to allocate treasury into high‑impact projects (energy, retreats, beekeeping, education).'},
      {t:'Grow',d:'Projects generate revenue → buyback & burn $HEART + optional dividends in stablecoins.'}
    ],
    tokenH:'Tokenomics',
    supplyH:'Supply & Allocation',
    supply:[
      'Total supply: 100,000,000 $HEART',
      'Initial circulating: 5,000,000 (5%)',
      'Treasury & R&D: 40%',
      'Community & Staking: 25%',
      'Liquidity & MM: 10%',
      'Team (4‑year vest): 15%',
      'Partners & Advisors (2‑year vest): 5%'
    ],
    driversH:'Value Drivers',
    drivers:[
      'Real‑world cashflows fund buybacks and burns',
      'Governance rights over project pipeline',
      'Staking for yield and voting power',
      'Locked liquidity for investor confidence'
    ],
    projectsH:'Flagship Projects',
    projects:[
      {t:'Clean Energy', d:'Solar micro‑grids, wind, bio‑energy for autonomous hubs.'},
      {t:'Retreat Centers', d:'Regenerative wellness destinations with education and community programs.'},
      {t:'Beekeeping & Pollination', d:'Next‑gen hives, biodiversity corridors, and local honey value‑chains.'},
    ],
    govH:'Governance',
    govP:'Proposals, discussions, and votes are conducted on‑chain and via an open forum. A multisig wallet executes community‑approved decisions. Heart of Earth OÜ acts as the legal agent of the DAO for contracts and compliance.',
    partnersH:'Partners',
    partnersP:'We collaborate with innovators across energy tech, regenerative agriculture, Web3 tooling, and impact finance.',
    communityH:'Join the Community',
    communityP:'Follow progress, participate in proposals, and co‑create the future with $HEART holders worldwide.',
    footer:'All rights reserved.',
    wallet:'Connect Wallet',
    chain:(id:number)=>` · chain ${id}`,
    switch:'UA'
  },
  ua: {
    nav: ['Місія','Як це працює','Токеноміка','Проєкти','Управління','Партнери','Комʼюніті'],
    heroH: 'Створюємо майбутнє сталої інновації',
    heroP: 'Інвестуй, управляй і зростай разом із $HEART — токеном, який живить DAO «Серце Землі». Ми фінансуємо реальні інновації у чистій енергетиці, ретритних центрах, бджільництві та освіті.',
    invest:'Інвестувати', join:'Долучитися до DAO',
    deck:'Завантажити інвесторську пропозицію (PDF)',
    glance:'Коротко',
    glanceLines:[
      'Фіксована емісія: 100,000,000 $HEART',
      'Фінансування реальних проєктів зі скарбниці DAO',
      'Buyback & burn із доходів проєктів',
      'Управління через голосування спільноти'
    ],
    missionH:'Наша місія',
    missionP:'«Серце Землі» об’єднує капітал і спільноту для прискорення сталих технологій і життя в гармонії з природою. Ми поєднуємо Web3‑фінанси з реальними активами, створюючи вимірювану екологічну й соціальну цінність.',
    visionH:'Наше бачення',
    visionP:'Мережа автономних, самодостатніх хабів — на основі чистої енергії, регенеративного землеробства, ретритів і освіти — з прозорим управлінням власниками $HEART.',
    howH:'Як це працює',
    howCards:[
      {t:'Інвестуй',d:'Купуй $HEART на DEX. Кошти потрапляють у скарбницю DAO та початковий пул ліквідності.'},
      {t:'Фінансуй',d:'DAO голосує за розподіл скарбниці на високоефективні проєкти (енергія, ретрити, бджільництво, освіта).'},
      {t:'Зростай',d:'Проєкти генерують дохід → викуп і спалення $HEART + опційні дивіденди у стейблкоїнах.'}
    ],
    tokenH:'Токеноміка',
    supplyH:'Емісія та алокація',
    supply:[
      'Загальна емісія: 100,000,000 $HEART',
      'Початкова циркуляція: 5,000,000 (5%)',
      'Скарбниця та R&D: 40%',
      'Комʼюніті та стейкінг: 25%',
      'Ліквідність і MM: 10%',
      'Команда (вестинг 4 роки): 15%',
      'Партнери та радники (вестинг 2 роки): 5%'
    ],
    driversH:'Фактори цінності',
    drivers:[
      'Грошові потоки з реальних активів — на викупи й спалення',
      'Права управління портфелем проєктів',
      'Стейкінг для доходності та голосів',
      'Заблокована ліквідність для довіри інвесторів'
    ],
    projectsH:'Ключові проєкти',
    projects:[
      {t:'Чиста енергія', d:'Сонячні мікромережі, вітер, біоенергія для автономних хабів.'},
      {t:'Ретрит‑центри', d:'Оздоровчі простори з освітою та програмами для спільноти.'},
      {t:'Бджільництво та запилення', d:'Нові вулики, біокоридори та локальні ланцюги доданої вартості меду.'},
    ],
    govH:'Управління',
    govP:'Пропозиції, обговорення та голосування відбуваються он‑чейн та на відкритому форумі. Multisig‑гаманець виконує рішення спільноти. Heart of Earth OÜ — юридичний агент DAO для контрактів і комплаєнсу.',
    partnersH:'Партнери',
    partnersP:'Працюємо з інноваторами у сфері енерготеху, регенеративного землеробства, Web3‑інструментів та impact‑фінансів.',
    communityH:'Долучайся до спільноти',
    communityP:'Слідкуй за прогресом, бери участь у пропозиціях і співавторстві майбутнього разом із власниками $HEART по всьому світу.',
    footer:'Всі права захищено.',
    wallet:'Підключити гаманець',
    chain:(id:number)=>` · мережа ${id}`,
    switch:'EN'
  }
} as const;

function cn(...c:string[]){ return c.filter(Boolean).join(' ') }

export default function Landing(){
  const [lang,setLang]=useState<Lang>('en');
  const L = t[lang];

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a className="flex items-center gap-2" href="#">
            <span className="h-8 w-8 rounded-full bg-gradient-to-br from-emerald-400 to-lime-500 shadow" />
            <span className="font-semibold tracking-tight">Heart of Earth</span>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            {L.nav.map((label,i)=>(
              <a key={i} href={'#'+label.toLowerCase().replace(/\s|’|ʼ|'/g,'')} className="text-sm hover:text-emerald-600">{label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={()=>setLang(lang==='en'?'ua':'en')} className="rounded-xl border border-neutral-300 px-3 py-1.5 text-sm hover:border-neutral-400">{L.switch}</button>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 via-white to-white" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <motion.h1 initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.6}}
                className="text-4xl md:text-5xl font-extrabold tracking-tight">
                {L.heroH}
              </motion.h1>
              <p className="mt-5 text-lg text-neutral-700 max-w-prose">{L.heroP}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#invest" className="rounded-2xl px-6 py-3 bg-neutral-900 text-white font-medium shadow hover:bg-neutral-800">{L.invest}</a>
                <a href="#community" className="rounded-2xl px-6 py-3 bg-white border border-neutral-300 font-medium hover:border-neutral-400">{L.join}</a>
                <a href="/investor-deck.pdf" target="_blank" download className="rounded-2xl px-6 py-3 bg-white border border-emerald-300 font-medium hover:border-emerald-400">{L.deck}</a>
              </div>
            </div>
            <div className="md:pl-8">
              <div className="rounded-3xl border border-neutral-200 shadow-sm p-6 bg-white">
                <h3 className="font-semibold mb-2">{L.glance}</h3>
                <ul className="space-y-2 text-sm text-neutral-700">
                  {L.glanceLines.map((line,i)=>(<li key={i}>• {line}</li>))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ... (rest of sections identical to v3; omitted for brevity since unchanged) ... */}
      <section id="mission" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">{L.missionH}</h2>
            <p className="mt-4 text-neutral-700 leading-relaxed">{L.missionP}</p>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">{L.visionH}</h2>
            <p className="mt-4 text-neutral-700 leading-relaxed">{L.visionP}</p>
          </div>
        </div>
      </section>

      <section id="howitworks" className="bg-emerald-50/60 border-y border-emerald-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl md:text-3xl font-bold">{L.howH}</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {L.howCards.map((b,idx)=>(
              <div key={idx} className="rounded-2xl bg-white p-6 border border-neutral-200 shadow-sm">
                <h3 className="font-semibold">{b.t}</h3>
                <p className="mt-2 text-sm text-neutral-700">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tokenomics" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">{L.tokenH}</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-neutral-200 p-6">
            <h4 className="font-semibold mb-2">{L.supplyH}</h4>
            <ul className="text-sm text-neutral-700 space-y-2">
              {L.supply.map((s,i)=>(<li key={i}>• {s}</li>))}
            </ul>
          </div>
          <div className="rounded-2xl border border-neutral-200 p-6">
            <h4 className="font-semibold mb-2">{L.driversH}</h4>
            <ul className="text-sm text-neutral-700 space-y-2">
              {L.drivers.map((d,i)=>(<li key={i}>• {d}</li>))}
            </ul>
          </div>
        </div>
      </section>

      <section id="projects" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl md:text-3xl font-bold">{L.projectsH}</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {L.projects.map((p,idx)=>(
              <div key={idx} className="rounded-2xl border border-neutral-200 p-6 shadow-sm">
                <h3 className="font-semibold">{p.t}</h3>
                <p className="mt-2 text-sm text-neutral-700">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="governance" className="bg-emerald-50/60 border-y border-emerald-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-2xl md:text-3xl font-bold">{L.govH}</h2>
          <p className="mt-4 text-neutral-700 max-w-3xl">{L.govP}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#" className="rounded-2xl px-4 py-2 bg-white border border-neutral-300 hover:border-neutral-400 text-sm">Docs</a>
            <a href="#" className="rounded-2xl px-4 py-2 bg-neutral-900 text-white hover:bg-neutral-800 text-sm">Forum</a>
          </div>
        </div>
      </section>

      <section id="partners" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl md:text-3xl font-bold">{L.partnersH}</h2>
        <p className="mt-3 text-neutral-700">{L.partnersP}</p>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-6 opacity-80">
          {['Aurora Labs','GreenGrid','BeeNext','EduVerse'].map((name)=>(
            <div key={name} className="border border-neutral-200 rounded-xl h-16 flex items-center justify-center text-sm font-medium">
              {name}
            </div>
          ))}
        </div>
      </section>

      <section id="community" className="bg-gradient-to-b from-white to-emerald-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold">{L.communityH}</h2>
          <p className="mt-3 text-neutral-700 max-w-2xl mx-auto">{L.communityP}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="#" className="rounded-2xl px-5 py-2.5 bg-neutral-900 text-white text-sm hover:bg-neutral-800">Telegram</a>
            <a href="#" className="rounded-2xl px-5 py-2.5 bg-white border border-neutral-300 text-sm hover:border-neutral-400">Twitter</a>
            <a href="#" className="rounded-2xl px-5 py-2.5 bg-white border border-neutral-300 text-sm hover:border-neutral-400">Discord</a>
            <a href="#invest" className="rounded-2xl px-5 py-2.5 bg-emerald-600 text-white text-sm hover:bg-emerald-700">{L.invest}</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 text-sm flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-neutral-600">© {new Date().getFullYear()} Heart of Earth DAO. {L.footer}</p>
          <div className="flex gap-4 text-neutral-600">
            <a href="#" className="hover:text-neutral-900">Privacy</a>
            <a href="#" className="hover:text-neutral-900">Terms</a>
            <a href="#" className="hover:text-neutral-900">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
