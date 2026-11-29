import { FaChevronDown } from 'react-icons/fa'

const faqs = [
  {
    q: 'TypingBaazi par kaun kaun se government exams ki typing practice kar sakte hain?',
    a: 'Hum SSC CGL (DEST), SSC CHSL (LDC/JSA), RRB NTPC (Clerk/Typist), RRB Group D, Supreme Court Junior Court Assistant, aur various High Court clerk posts ke liye typing practice sets provide karte hain. Har exam ka pattern, speed requirement, aur duration alag hota hai — humne sabko alag-alag practice sets mein cover kiya hai.',
  },
  {
    q: 'SSC CGL typing test (DEST) mein kitni speed chahiye?',
    a: 'SSC CGL ka Data Entry Speed Test (DEST) qualifying nature ka hai. Isme 15 minutes mein approximately 2000 key depressions type karne hote hain (jo lagbhag 8000 KDPH ke barabar hai). Minimum accuracy requirement category-wise hai — UR ke liye 20%, OBC/EWS ke liye 25%, aur SC/ST/others ke liye 30% maximum errors allowed hain [citation:2][citation:10].',
  },
  {
    q: 'SSC CHSL LDC/JSA ke liye English aur Hindi typing speed kya hai?',
    a: 'SSC CHSL 2026 ke according, LDC/JSA ke liye English typing 35 WPM aur Hindi typing 30 WPM chahiye. Test ki duration 10 minutes hai (scribe eligible candidates ke liye 15 minutes). Hindi typing Mangal font mein hi allowed hai — koi aur font use karne par disqualification ho sakta hai [citation:3][citation:9][citation:11].',
  },
  {
    q: 'RRB NTPC typing test mein kitni speed required hai?',
    a: 'RRB NTPC ke Clerk/Typist posts ke liye Typing Skill Test (TST) qualifying hota hai. English mein 30 WPM aur Hindi mein 25 WPM speed required hai [citation:4][citation:5][citation:12]. Test ki duration generally 10-15 minutes hoti hai.',
  },
  {
    q: 'Supreme Court Junior Court Assistant ke liye typing speed kya hai?',
    a: 'Supreme Court ke Junior Court Assistant post ke liye English typing 35 WPM required hai. Test 10 minutes ka hota hai aur qualifying nature ka hai [citation:1].',
  },
  {
    q: 'Kya High Court clerk posts mein bhi typing test hota hai?',
    a: 'Haan, various High Courts ke clerk posts mein typing test hota hai. Generally English 30 WPM aur Hindi 25 WPM required hoti hai, aur test qualifying nature ka hota hai. Exact requirement ke liye respective High Court ki notification check karna zaroori hai [citation:8].',
  },
  {
    q: 'Kya IBPS ya SBI exams mein separate typing test hota hai?',
    a: 'Nahi. IBPS PO/Clerk aur SBI PO/Clerk mein separate speed typing test nahi hota. Lekin Mains mein descriptive paper (essay/letter) computer par type karna hota hai, isliye basic typing speed (approximately 25-30 WPM) comfortable hona chahiye taaki time par complete kar sako [citation:6].',
  },
  {
    q: 'Kya main free mein typing practice kar sakta hoon?',
    a: 'Bilkul. Har exam ka ek free practice set available hai, aur ek alag "Free Typing Practice" section bhi hai jahan bina login ke unlimited practice aur restart kar sakte ho. Saath hi Learn Typing ke pehle 5 lessons bhi free hain.',
  },
  {
    q: 'Paid practice sets kaise unlock hote hain?',
    a: 'Exam package purchase karne ke baad us exam ke saare paid practice sets automatically unlock ho jaate hain. Purchase ke baad "My Profile" section mein apne unlocked sets dekh sakte ho.',
  },
  {
    q: 'Result analysis mein kya kya milta hai?',
    a: 'Har typing test ke baad aapko speed (WPM), accuracy percentage, total errors, correct/incorrect characters ka breakdown, aur mistake analysis milta hai. Isse aapko pata chalta hai ki kaun si keys par zyada galtiyan ho rahi hain aur kahan improve karna hai.',
  },
]

export default function FAQ() {
  return (
    <section className="bg-surface border-t border-border">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-text-muted">
            Typing tests, exam requirements, aur TypingBaazi ke baare mein common sawaalon ke jawab.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details
              key={i}
              className="group bg-background border border-border rounded-xl overflow-hidden open:shadow-md open:shadow-brand-600/5 transition-shadow"
            >
              <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none select-none">
                <span className="text-sm sm:text-base font-semibold text-text-primary group-open:text-brand-600 transition-colors">
                  {faq.q}
                </span>
                <FaChevronDown
                  className="text-text-muted shrink-0 transition-transform group-open:rotate-180"
                  size={14}
                />
              </summary>
              <div className="px-5 pb-4 pt-0">
                <p className="text-sm text-text-muted leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}