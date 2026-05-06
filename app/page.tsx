export default function Home() {
  const faqs = [
    {
      q: 'Which sleep trackers and productivity tools are supported?',
      a: 'SleepSync integrates with Fitbit, Oura Ring, and Apple Health for sleep data, and connects to Google Calendar, Todoist, and Notion for productivity metrics.'
    },
    {
      q: 'How does the correlation analysis work?',
      a: 'We analyze your sleep quality scores alongside task completion rates, calendar event density, and focus time to surface statistically meaningful patterns unique to you.'
    },
    {
      q: 'Is my health and productivity data kept private?',
      a: 'Yes. Your data is encrypted at rest and in transit, never sold to third parties, and you can delete everything at any time from your account settings.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Health &amp; Productivity
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Discover How Sleep Shapes<br />
          <span className="text-[#58a6ff]">Your Work Performance</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          SleepSync connects your Fitbit, Oura, or Apple Health data with Google Calendar, Todoist, and Notion to reveal the exact sleep patterns that make you most productive.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-4 rounded-lg text-base transition-colors"
        >
          Start Correlating — $11/mo
        </a>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '📊', title: 'Sleep–Productivity Charts', desc: 'Visual dashboards mapping sleep quality scores to daily output metrics.' },
            { icon: '🔗', title: 'Multi-Tool Integration', desc: 'Pulls data from 3 sleep trackers and 3 productivity platforms automatically.' },
            { icon: '💡', title: 'Personalized Insights', desc: 'AI-generated recommendations for your optimal sleep window and schedule.' }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$11<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to optimize sleep for peak performance</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Fitbit, Oura & Apple Health sync',
              'Google Calendar, Todoist & Notion integration',
              'Interactive sleep–productivity dashboard',
              'Weekly personalized insights report',
              'Optimal sleep schedule recommendations',
              'Cancel anytime'
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e]">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} SleepSync. All rights reserved.
      </footer>
    </main>
  )
}
