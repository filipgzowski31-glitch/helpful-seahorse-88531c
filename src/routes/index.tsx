import { createFileRoute } from '@tanstack/react-router'
import { useState, useMemo } from 'react'
import {
  ArrowUpDown,
  Star,
  ExternalLink,
  ChevronDown,
  Calculator,
  CheckCircle2,
  AlertCircle,
  Info,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

interface Loan {
  id: number
  name: string
  logo: string
  firstFree: boolean
  rating: number
  reviewCount: number
  minAmount: number
  maxAmount: number
  minDays: number
  maxDays: number
  interestRate: number // % per year
  rrso: number // % APRC
  commission: number // % of loan
  minIncome: boolean // required proof of income
  instantDecision: boolean
  affiliateUrl: string
  badge?: string
}

const loans: Loan[] = [
  {
    id: 1,
    name: 'ViaSMS',
    logo: '💳',
    firstFree: true,
    rating: 4.6,
    reviewCount: 8420,
    minAmount: 100,
    maxAmount: 3000,
    minDays: 7,
    maxDays: 30,
    interestRate: 0,
    rrso: 0,
    commission: 0,
    minIncome: false,
    instantDecision: true,
    affiliateUrl: '#viasms',
    badge: 'Pierwsza za darmo',
  },
  {
    id: 2,
    name: 'Wonga',
    logo: '🟠',
    firstFree: true,
    rating: 4.4,
    reviewCount: 12300,
    minAmount: 50,
    maxAmount: 3000,
    minDays: 5,
    maxDays: 30,
    interestRate: 0,
    rrso: 0,
    commission: 0,
    minIncome: false,
    instantDecision: true,
    affiliateUrl: '#wonga',
    badge: 'Popularna',
  },
  {
    id: 3,
    name: 'Creditstar',
    logo: '⭐',
    firstFree: false,
    rating: 4.2,
    reviewCount: 5680,
    minAmount: 200,
    maxAmount: 5000,
    minDays: 7,
    maxDays: 45,
    interestRate: 10,
    rrso: 542,
    commission: 15,
    minIncome: false,
    instantDecision: true,
    affiliateUrl: '#creditstar',
  },
  {
    id: 4,
    name: 'Ferratum',
    logo: '🔵',
    firstFree: true,
    rating: 4.3,
    reviewCount: 7210,
    minAmount: 100,
    maxAmount: 2000,
    minDays: 7,
    maxDays: 30,
    interestRate: 0,
    rrso: 0,
    commission: 0,
    minIncome: false,
    instantDecision: true,
    affiliateUrl: '#ferratum',
    badge: 'Pierwsza za darmo',
  },
  {
    id: 5,
    name: 'Bocian Pożyczki',
    logo: '🐦',
    firstFree: false,
    rating: 3.9,
    reviewCount: 3120,
    minAmount: 300,
    maxAmount: 10000,
    minDays: 30,
    maxDays: 90,
    interestRate: 10,
    rrso: 1163,
    commission: 20,
    minIncome: true,
    instantDecision: false,
    affiliateUrl: '#bocian',
    badge: 'Wysoka kwota',
  },
  {
    id: 6,
    name: 'Ekspres Kasa',
    logo: '💵',
    firstFree: false,
    rating: 4.0,
    reviewCount: 4450,
    minAmount: 100,
    maxAmount: 4000,
    minDays: 7,
    maxDays: 60,
    interestRate: 10,
    rrso: 732,
    commission: 12,
    minIncome: false,
    instantDecision: true,
    affiliateUrl: '#ekspreskasa',
  },
]

type SortKey = 'rating' | 'maxAmount' | 'rrso' | 'commission'

function Home() {
  const [amount, setAmount] = useState(1000)
  const [days, setDays] = useState(30)
  const [sortBy, setSortBy] = useState<SortKey>('rating')
  const [filterFirstFree, setFilterFirstFree] = useState(false)
  const [filterInstant, setFilterInstant] = useState(false)
  const [filterMaxRrso, setFilterMaxRrso] = useState(0)

  const filtered = useMemo(() => {
    let list = loans.filter((l) => {
      if (amount < l.minAmount || amount > l.maxAmount) return false
      if (days < l.minDays || days > l.maxDays) return false
      if (filterFirstFree && !l.firstFree) return false
      if (filterInstant && !l.instantDecision) return false
      if (filterMaxRrso > 0 && l.rrso > filterMaxRrso && l.rrso > 0) return false
      return true
    })

    list = [...list].sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating
      if (sortBy === 'maxAmount') return b.maxAmount - a.maxAmount
      if (sortBy === 'rrso') {
        // free loans (rrso=0) go first, then ascending
        if (a.rrso === 0 && b.rrso === 0) return 0
        if (a.rrso === 0) return -1
        if (b.rrso === 0) return 1
        return a.rrso - b.rrso
      }
      if (sortBy === 'commission') return a.commission - b.commission
      return 0
    })
    return list
  }, [amount, days, sortBy, filterFirstFree, filterInstant, filterMaxRrso])

  // Calculator
  const calcCost = useMemo(() => {
    const loan = filtered[0]
    if (!loan) return null
    const interest = (amount * loan.interestRate * days) / (365 * 100)
    const commissionCost = (amount * loan.commission) / 100
    const total = amount + interest + commissionCost
    return { interest, commissionCost, total, loan }
  }, [filtered, amount, days])

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-700 to-emerald-900 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
            Porównaj Chwilówki Online
          </h1>
          <p className="text-emerald-100 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Znajdź najtańszą pożyczkę chwilową w kilka sekund. Porównujemy{' '}
            <strong>{loans.length} ofert</strong> i pomagamy wybrać najlepszą dla Ciebie.
          </p>

          {/* Quick amount selector */}
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 max-w-2xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="text-left">
                <label className="block text-sm font-semibold mb-1 text-emerald-100">
                  Kwota pożyczki
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={100}
                    max={10000}
                    step={100}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="flex-1 accent-emerald-400"
                  />
                  <span className="text-2xl font-bold min-w-[90px] text-right">
                    {amount.toLocaleString('pl-PL')} zł
                  </span>
                </div>
              </div>
              <div className="text-left">
                <label className="block text-sm font-semibold mb-1 text-emerald-100">
                  Okres spłaty
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={7}
                    max={90}
                    step={1}
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="flex-1 accent-emerald-400"
                  />
                  <span className="text-2xl font-bold min-w-[60px] text-right">
                    {days} dni
                  </span>
                </div>
              </div>
            </div>
            <p className="text-xs text-emerald-200 mt-4">
              Widzisz {filtered.length} ofert dopasowanych do Twoich kryteriów
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar filters */}
          <aside className="lg:w-64 shrink-0">
            <div className="bg-white rounded-xl border p-5 sticky top-24">
              <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                <ArrowUpDown size={18} /> Filtry i sortowanie
              </h2>

              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2 text-gray-700">
                  Sortuj według
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="rating">Ocena klientów</option>
                  <option value="rrso">Najniższe RRSO</option>
                  <option value="commission">Najniższa prowizja</option>
                  <option value="maxAmount">Najwyższa kwota</option>
                </select>
              </div>

              <div className="space-y-3 mb-5">
                <label className="block text-sm font-semibold text-gray-700">Opcje</label>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filterFirstFree}
                    onChange={(e) => setFilterFirstFree(e.target.checked)}
                    className="accent-emerald-600"
                  />
                  Pierwsza pożyczka za darmo
                </label>
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filterInstant}
                    onChange={(e) => setFilterInstant(e.target.checked)}
                    className="accent-emerald-600"
                  />
                  Decyzja natychmiastowa
                </label>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800 flex gap-2">
                <AlertCircle size={14} className="shrink-0 mt-0.5" />
                <span>
                  Pożyczaj odpowiedzialnie. Sprawdź dokładnie warunki przed podpisaniem umowy.
                </span>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            {/* Stats bar */}
            <div className="flex items-center justify-between mb-4">
              <p className="text-gray-600 text-sm">
                Znaleziono <strong>{filtered.length}</strong> ofert dla{' '}
                <strong>{amount.toLocaleString('pl-PL')} zł</strong> na <strong>{days} dni</strong>
              </p>
            </div>

            {/* Loan cards */}
            {filtered.length === 0 ? (
              <div className="bg-white rounded-xl border p-10 text-center text-gray-500">
                <AlertCircle size={40} className="mx-auto mb-3 text-amber-400" />
                <p className="font-medium">Brak ofert spełniających kryteria.</p>
                <p className="text-sm mt-1">Spróbuj zmienić kwotę lub okres spłaty.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((loan, i) => (
                  <LoanCard key={loan.id} loan={loan} rank={i + 1} amount={amount} days={days} />
                ))}
              </div>
            )}

            {/* Trust badges */}
            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {[
                { icon: '🔒', title: 'Bezpieczne', desc: 'Tylko legalni pożyczkodawcy z KNF' },
                { icon: '⚡', title: 'Szybko', desc: 'Pieniądze nawet w 15 minut' },
                { icon: '🆓', title: 'Bezpłatnie', desc: 'Porównywarka jest zawsze darmowa' },
              ].map((t) => (
                <div key={t.title} className="bg-white rounded-xl border p-4 flex items-start gap-3">
                  <span className="text-2xl">{t.icon}</span>
                  <div>
                    <div className="font-semibold text-sm">{t.title}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </main>
        </div>

        {/* Calculator */}
        <section id="kalkulator" className="mt-16">
          <div className="bg-white rounded-2xl border shadow-sm p-8">
            <h2 className="text-2xl font-bold mb-1 flex items-center gap-2">
              <Calculator size={24} className="text-emerald-600" />
              Kalkulator kosztu pożyczki
            </h2>
            <p className="text-gray-500 mb-6 text-sm">
              Oblicz szacunkowy całkowity koszt pożyczki na podstawie najlepszej dostępnej oferty.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className="mb-5">
                  <label className="block text-sm font-semibold mb-1">
                    Kwota pożyczki: <span className="text-emerald-600">{amount.toLocaleString('pl-PL')} zł</span>
                  </label>
                  <input
                    type="range"
                    min={100}
                    max={10000}
                    step={100}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>100 zł</span><span>10 000 zł</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">
                    Okres spłaty: <span className="text-emerald-600">{days} dni</span>
                  </label>
                  <input
                    type="range"
                    min={7}
                    max={90}
                    step={1}
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="w-full accent-emerald-600"
                  />
                  <div className="flex justify-between text-xs text-gray-400 mt-1">
                    <span>7 dni</span><span>90 dni</span>
                  </div>
                </div>
              </div>

              <div>
                {calcCost ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
                    <p className="text-sm text-gray-500 mb-3">
                      Najlepsza oferta: <strong>{calcCost.loan.name}</strong>
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Kwota pożyczki</span>
                        <span className="font-medium">{amount.toLocaleString('pl-PL')} zł</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Odsetki</span>
                        <span className="font-medium">
                          {calcCost.interest === 0 ? (
                            <span className="text-emerald-600 font-semibold">0 zł ✓</span>
                          ) : (
                            `${calcCost.interest.toFixed(2)} zł`
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Prowizja</span>
                        <span className="font-medium">
                          {calcCost.commissionCost === 0 ? (
                            <span className="text-emerald-600 font-semibold">0 zł ✓</span>
                          ) : (
                            `${calcCost.commissionCost.toFixed(2)} zł`
                          )}
                        </span>
                      </div>
                      <div className="border-t border-emerald-300 pt-2 flex justify-between font-bold text-base">
                        <span>Do spłaty łącznie</span>
                        <span className="text-emerald-700">{calcCost.total.toFixed(2)} zł</span>
                      </div>
                    </div>
                    <a
                      href={calcCost.loan.affiliateUrl}
                      className="mt-4 block w-full bg-emerald-600 hover:bg-emerald-700 text-white text-center py-3 rounded-lg font-semibold text-sm transition-colors"
                    >
                      Wnioskuj o {amount.toLocaleString('pl-PL')} zł w {calcCost.loan.name}
                    </a>
                    <p className="text-xs text-gray-400 mt-2 text-center flex items-center justify-center gap-1">
                      <Info size={11} />
                      Kalkulacja ma charakter szacunkowy. Sprawdź warunki u pożyczkodawcy.
                    </p>
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-xl p-5 text-center text-gray-500 text-sm">
                    Brak ofert dla wybranych parametrów.
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Info section */}
        <section className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border p-6">
            <h3 className="font-bold text-lg mb-3">Czym jest chwilówka?</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Chwilówka to krótkoterminowa pożyczka gotówkowa udzielana przez instytucje
              pozabankowe. Można ją otrzymać przez internet w ciągu kilku minut bez
              wychodzenia z domu. Termin spłaty wynosi zazwyczaj od 7 do 90 dni.
            </p>
          </div>
          <div className="bg-white rounded-xl border p-6">
            <h3 className="font-bold text-lg mb-3">Na co zwrócić uwagę?</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              {[
                'RRSO – całkowity roczny koszt pożyczki',
                'Prowizja i opłaty dodatkowe',
                'Koszty przy opóźnieniu spłaty',
                'Reputacja i opinie klientów',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  )
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={13}
          className={s <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}
        />
      ))}
    </div>
  )
}

function LoanCard({
  loan,
  rank,
  amount,
  days,
}: {
  loan: Loan
  rank: number
  amount: number
  days: number
}) {
  const [expanded, setExpanded] = useState(false)
  const interest = (amount * loan.interestRate * days) / (365 * 100)
  const commissionCost = (amount * loan.commission) / 100
  const totalCost = interest + commissionCost
  const isFree = totalCost === 0

  return (
    <div
      className={`bg-white rounded-xl border shadow-sm overflow-hidden ${rank === 1 ? 'border-emerald-400 ring-1 ring-emerald-200' : ''}`}
    >
      {rank === 1 && (
        <div className="bg-emerald-600 text-white text-xs font-semibold px-4 py-1 flex items-center gap-1">
          <Star size={12} className="fill-white" /> Najlepsza oferta
        </div>
      )}
      <div className="p-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {/* Logo & name */}
          <div className="flex items-center gap-3 sm:w-44 shrink-0">
            <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-2xl">
              {loan.logo}
            </div>
            <div>
              <div className="font-bold text-base">{loan.name}</div>
              <div className="flex items-center gap-1 mt-0.5">
                <StarRating rating={loan.rating} />
                <span className="text-xs text-gray-400">({loan.reviewCount.toLocaleString('pl-PL')})</span>
              </div>
              {loan.badge && (
                <span className="inline-block mt-1 text-xs bg-emerald-100 text-emerald-700 font-semibold px-2 py-0.5 rounded-full">
                  {loan.badge}
                </span>
              )}
            </div>
          </div>

          {/* Key stats */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Stat label="Kwota" value={`${loan.minAmount}–${loan.maxAmount.toLocaleString('pl-PL')} zł`} />
            <Stat label="Okres" value={`${loan.minDays}–${loan.maxDays} dni`} />
            <Stat
              label="RRSO"
              value={loan.rrso === 0 ? '0% (darmowa)' : `${loan.rrso}%`}
              highlight={loan.rrso === 0}
            />
            <Stat
              label="Koszt dla Ciebie"
              value={isFree ? 'GRATIS' : `${totalCost.toFixed(2)} zł`}
              highlight={isFree}
            />
          </div>

          {/* CTA */}
          <div className="sm:w-36 shrink-0 flex flex-col gap-2">
            <a
              href={loan.affiliateUrl}
              className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors"
            >
              Weź pożyczkę <ExternalLink size={14} />
            </a>
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center justify-center gap-1 text-xs text-gray-500 hover:text-gray-700 transition-colors"
            >
              Szczegóły{' '}
              <ChevronDown
                size={14}
                className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </div>

        {/* Expanded details */}
        {expanded && (
          <div className="mt-4 pt-4 border-t grid sm:grid-cols-3 gap-4 text-sm text-gray-600">
            <div>
              <p className="font-semibold text-gray-800 mb-1">Parametry</p>
              <ul className="space-y-1">
                <li>Oprocentowanie: <strong>{loan.interestRate}% / rok</strong></li>
                <li>Prowizja: <strong>{loan.commission}%</strong></li>
                <li>RRSO: <strong>{loan.rrso === 0 ? '0%' : `${loan.rrso}%`}</strong></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-gray-800 mb-1">Wymagania</p>
              <ul className="space-y-1">
                <li className="flex items-center gap-1">
                  {loan.minIncome ? (
                    <CheckCircle2 size={14} className="text-amber-500" />
                  ) : (
                    <CheckCircle2 size={14} className="text-emerald-500" />
                  )}
                  Zaświadczenie o dochodach:{' '}
                  <strong>{loan.minIncome ? 'wymagane' : 'nie wymagane'}</strong>
                </li>
                <li className="flex items-center gap-1">
                  <CheckCircle2 size={14} className="text-emerald-500" />
                  Decyzja natychmiastowa:{' '}
                  <strong>{loan.instantDecision ? 'tak' : 'nie'}</strong>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-gray-800 mb-1">Twój koszt</p>
              <ul className="space-y-1">
                <li>Kwota: <strong>{amount.toLocaleString('pl-PL')} zł</strong></li>
                <li>Odsetki: <strong>{interest.toFixed(2)} zł</strong></li>
                <li>Prowizja: <strong>{commissionCost.toFixed(2)} zł</strong></li>
                <li className="font-bold text-emerald-700">
                  Do spłaty: {(amount + totalCost).toFixed(2)} zł
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string
  value: string
  highlight?: boolean
}) {
  return (
    <div>
      <div className="text-xs text-gray-400 mb-0.5">{label}</div>
      <div className={`font-semibold text-sm ${highlight ? 'text-emerald-600' : 'text-gray-800'}`}>
        {value}
      </div>
    </div>
  )
}
