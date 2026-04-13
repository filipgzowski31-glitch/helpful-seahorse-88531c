import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import { ShieldCheck } from 'lucide-react'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Chwilówki Porównywarka – Najlepsze Chwilówki Online 2026' },
      {
        name: 'description',
        content:
          'Porównaj najlepsze chwilówki online. Sprawdź oprocentowanie, prowizje i warunki spłaty. Znajdź najtańszą pożyczkę chwilową dopasowaną do Twoich potrzeb.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <head>
        <HeadContent />
      </head>
      <body className="bg-gray-50 text-gray-900">
        <header className="bg-white border-b shadow-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl text-emerald-700">
              <ShieldCheck size={24} className="text-emerald-600" />
              Chwilówki<span className="text-gray-900">Porównaj</span>
            </Link>
            <nav className="flex items-center gap-6 text-sm font-medium">
              <Link to="/" className="hover:text-emerald-700 transition-colors">
                Porównywarka
              </Link>
              <Link to="/faq" className="hover:text-emerald-700 transition-colors">
                FAQ
              </Link>
              <a
                href="#kalkulator"
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors"
              >
                Kalkulator
              </a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="bg-gray-800 text-gray-400 text-sm py-10 px-4 mt-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h4 className="text-white font-semibold mb-3">ChwilówkiPorównaj</h4>
                <p className="leading-relaxed">
                  Niezależna porównywarka pożyczek chwilowych. Pomagamy znaleźć najtańszą ofertę dopasowaną do Twoich potrzeb.
                </p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Przydatne linki</h4>
                <ul className="space-y-1">
                  <li><Link to="/" className="hover:text-white transition-colors">Porównywarka</Link></li>
                  <li><a href="#kalkulator" className="hover:text-white transition-colors">Kalkulator</a></li>
                  <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Ostrzeżenie</h4>
                <p className="leading-relaxed text-xs">
                  Pożyczki chwilowe wiążą się z wysokimi kosztami. Przed zaciągnięciem pożyczki dokładnie przeczytaj warunki umowy. RRSO może wynosić ponad 1000%. Pożyczaj odpowiedzialnie.
                </p>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-6 text-center text-xs">
              © 2026 ChwilówkiPorównaj. Strona ma charakter informacyjny. Linki do pożyczkodawców mogą być linkami afiliacyjnymi.
            </div>
          </div>
        </footer>
        <Scripts />
      </body>
    </html>
  )
}
