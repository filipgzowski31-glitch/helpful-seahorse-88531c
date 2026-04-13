import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export const Route = createFileRoute('/faq')({
  component: FAQ,
})

const faqs = [
  {
    question: 'Czym jest chwilówka?',
    answer:
      'Chwilówka to krótkoterminowa pożyczka gotówkowa udzielana przez instytucje pozabankowe. Charakteryzuje się szybkim procesem wnioskowania – decyzja jest podejmowana nawet w ciągu kilku minut, a pieniądze trafiają na konto tego samego dnia. Termin spłaty wynosi zazwyczaj od 7 do 90 dni.',
  },
  {
    question: 'Co to jest RRSO i dlaczego jest ważne?',
    answer:
      'RRSO (Rzeczywista Roczna Stopa Oprocentowania) to wskaźnik, który pokazuje całkowity koszt kredytu w ujęciu rocznym, uwzględniając odsetki, prowizje i inne opłaty. Im niższe RRSO, tym tańsza pożyczka. Przy chwilówkach RRSO może wynosić kilkaset lub nawet kilka tysięcy procent – dlatego koniecznie porównuj oferty.',
  },
  {
    question: 'Jak działa pierwsza pożyczka za darmo?',
    answer:
      'Wiele firm pożyczkowych oferuje pierwszą pożyczkę bez odsetek i prowizji dla nowych klientów. Oznacza to, że jeśli pożyczysz 1000 zł na 30 dni, oddajesz dokładnie 1000 zł. To dobra opcja dla osób pożyczających po raz pierwszy – warto z niej skorzystać i porównać oferty.',
  },
  {
    question: 'Jakie dokumenty są potrzebne do chwilówki?',
    answer:
      'Większość firm wymaga jedynie dowodu osobistego i dostępu do konta bankowego. Niektóre pożyczkodawcy weryfikują tożsamość przez przelew weryfikacyjny (często 1 grosz) lub aplikację mobilną banku. Zaświadczenie o dochodach jest zazwyczaj wymagane tylko przy wyższych kwotach.',
  },
  {
    question: 'Co się stanie, jeśli nie spłacę pożyczki w terminie?',
    answer:
      'Niespłacenie chwilówki w terminie wiąże się z dodatkowymi opłatami i odsetkami karnymi. Pożyczkodawca może też wpisać Cię do rejestru dłużników (BIK, BIG). W skrajnych przypadkach sprawa trafia do windykacji lub sądu. Jeśli masz problem ze spłatą, skontaktuj się z pożyczkodawcą i poproś o restrukturyzację długu.',
  },
  {
    question: 'Czy chwilówka przez internet jest bezpieczna?',
    answer:
      'Tak, o ile korzystasz z ofert legalnych instytucji wpisanych do rejestru KNF (Komisja Nadzoru Finansowego). Na naszej porównywarce prezentujemy wyłącznie takich pożyczkodawców. Zawsze czytaj umowę przed podpisaniem i upewnij się, że znasz całkowity koszt pożyczki.',
  },
  {
    question: 'Jak wybrać najlepszą chwilówkę?',
    answer:
      'Przy wyborze chwilówki zwróć uwagę na: RRSO (całkowity koszt), prowizję, odsetki, reptuację firmy i opinie klientów, koszty opóźnienia w spłacie oraz dodatkowe benefity (np. pierwsza za darmo). Skorzystaj z naszego kalkulatora, by obliczyć dokładny koszt dla wybranej kwoty i okresu.',
  },
  {
    question: 'Czy strona jest bezpłatna?',
    answer:
      'Tak, korzystanie z porównywarki jest całkowicie bezpłatne. Strona może otrzymywać wynagrodzenie od pożyczkodawców w formie prowizji za przekierowanie (linki afiliacyjne), co nie wpływa na obiektywność porównania – prezentujemy oferty według rzeczywistych kosztów i ocen klientów.',
  },
]

function FAQ() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Często zadawane pytania
        </h1>
        <p className="text-center text-gray-500 mb-14 max-w-xl mx-auto">
          Wszystko, co musisz wiedzieć o chwilówkach i naszej porównywarce.
        </p>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Accordion key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>

        <div className="mt-12 bg-amber-50 border border-amber-200 rounded-xl p-6 text-sm text-amber-800">
          <h3 className="font-bold mb-2">⚠️ Ważne ostrzeżenie</h3>
          <p>
            Pożyczki chwilowe są drogie i przeznaczone wyłącznie na krótkoterminowe potrzeby
            finansowe. Przed zaciągnięciem pożyczki upewnij się, że będziesz w stanie ją spłacić
            w terminie. W razie problemów finansowych skontaktuj się z doradcą finansowym lub
            skorzystaj z pomocy organizacji non-profit zajmujących się doradztwem zadłużeniowym.
          </p>
        </div>
      </div>
    </div>
  )
}

function Accordion({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-base pr-4">{question}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 transition-transform text-gray-400 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed">{answer}</div>
      )}
    </div>
  )
}
