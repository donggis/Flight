export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="px-6 pt-20 pb-16 text-center max-w-4xl mx-auto">
        <div className="inline-block bg-blue-50 text-blue-700 text-sm font-medium px-3 py-1 rounded-full mb-6">
          ✈ Flight disruption protection
        </div>
        <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Your flight is delayed.<br />
          <span className="text-blue-600">We handle the rest.</span>
        </h1>
        <p className="text-xl text-gray-500 mb-8 max-w-2xl mx-auto">
          Reroute monitors your flights in real time, estimates your compensation eligibility,
          and prepares your claim — before you even reach the airline queue.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="/calculator"
            className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
            Check my compensation →
          </a>
          <a href="/dashboard"
            className="border border-gray-200 text-gray-700 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition">
            Monitor my trips
          </a>
        </div>
      </section>

      {/* Value props */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: '⚡', title: 'Instant detection', desc: 'We spot disruptions before the airline tells you — sometimes hours earlier.' },
            { icon: '📋', title: 'Auto-generated claims', desc: 'Your compensation package is ready to submit while you\'re still at the gate.' },
            { icon: '🔄', title: 'Smarter rebooking', desc: 'We rank alternatives based on your preferences — not just the first available seat.' },
          ].map(v => (
            <div key={v.title} className="bg-white p-6 rounded-xl border border-gray-100">
              <div className="text-3xl mb-3">{v.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{v.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-20 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Simple pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <div className="border border-gray-200 rounded-xl p-8">
            <h3 className="font-bold text-xl mb-1">Individual</h3>
            <div className="text-4xl font-bold mb-1">$29<span className="text-lg font-normal text-gray-400">/mo</span></div>
            <p className="text-gray-500 text-sm mb-6">+ 25% of successful claims</p>
            <ul className="space-y-3 text-sm text-gray-600">
              {['Real-time flight monitoring','EU261 & carrier policies','Auto claim generation','Rebooking recommendations','Email & SMS alerts'].map(f => (
                <li key={f} className="flex items-center gap-2"><span className="text-green-500">✓</span>{f}</li>
              ))}
            </ul>
          </div>
          <div className="border-2 border-blue-600 rounded-xl p-8 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">Most popular</div>
            <h3 className="font-bold text-xl mb-1">Corporate</h3>
            <div className="text-4xl font-bold mb-1">$10–30<span className="text-lg font-normal text-gray-400">/user/mo</span></div>
            <p className="text-gray-500 text-sm mb-6">Volume discounts available</p>
            <ul className="space-y-3 text-sm text-gray-600">
              {['Everything in Individual','Team dashboard','Travel policy controls','Bulk trip import','Priority support'].map(f => (
                <li key={f} className="flex items-center gap-2"><span className="text-green-500">✓</span>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">FAQ</h2>
          <div className="space-y-6">
            {[
              { q: 'Which flights are covered?', a: 'All flights departing from the EU, and flights arriving in the EU operated by EU carriers — covered under EU261/2004. US carrier policies are supported too.' },
              { q: 'How much can I claim?', a: '€250–€600 depending on distance. Short-haul (under 1,500km) = €250. Medium-haul = €400. Long-haul over 3,500km = €600.' },
              { q: 'Do you need my booking details?', a: 'Just your booking reference and the flight number. We handle the rest.' },
              { q: 'When do you charge the 25%?', a: 'Only on the individual plan, only when a claim is successfully paid out. No win, no fee.' },
            ].map(faq => (
              <div key={faq.q} className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
