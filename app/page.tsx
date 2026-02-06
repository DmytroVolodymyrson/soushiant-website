const testimonials = [
  {
    quote:
      '“Soushiant helped us automate a messy workflow in days. The time savings were immediate.”',
    name: 'Operations Lead',
    company: 'Growth Studio'
  },
  {
    quote:
      '“Clear strategy, fast execution, and measurable ROI. Our team finally focuses on high-impact work.”',
    name: 'Founder',
    company: 'SaaS Platform'
  },
  {
    quote:
      '“The automation system just works. We reclaimed hours each week without extra headcount.”',
    name: 'Head of Marketing',
    company: 'E-commerce Brand'
  }
];

const services = [
  {
    title: 'AI Workflow Automation',
    description:
      'Connect your tools, remove bottlenecks, and automate repetitive tasks with reliable AI pipelines.'
  },
  {
    title: 'Custom AI Solutions',
    description:
      'Design and build AI assistants and internal tools tailored to your data, team, and goals.'
  },
  {
    title: 'Process Optimization',
    description:
      'Identify high-leverage workflows, streamline operations, and standardize best practices.'
  }
];

const stats = [
  { label: 'Projects', value: '50+' },
  { label: 'Hours Saved', value: '1000+' },
  { label: 'Client Satisfaction', value: '98%' }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div className="absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.15),_transparent_55%)]" />

      <header className="section-padding">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display text-lg font-semibold text-slate-900">
                Soushiant Asadi
              </p>
              <p className="text-sm text-slate-500">AI Automation Consultant</p>
            </div>
            <a
              href="#contact"
              className="rounded-full border border-brand-200 bg-white px-5 py-2 text-sm font-semibold text-brand-700 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card"
            >
              Book a Free Consultation
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="section-padding">
          <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
            <div>
              <div className="mb-6 flex flex-wrap gap-3">
                <span className="badge">Save 15+ hours/week</span>
                <span className="badge">300%+ ROI</span>
              </div>
              <h1 className="font-display text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
                Automate your business. Scale your impact.
              </h1>
              <p className="mt-5 text-lg text-slate-600">
                I help businesses save 15+ hours weekly by building AI systems that
                handle repetitive work.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-700"
                >
                  Book a Free Consultation
                </a>
                <span className="text-sm text-slate-500">
                  Fast turnaround • Practical automation
                </span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute -inset-6 rounded-full bg-brand-100/60 blur-2xl" />
                <img
                  src="/profile.jpg"
                  alt="Soushiant Asadi"
                  className="relative h-72 w-72 rounded-full object-cover shadow-soft ring-4 ring-white sm:h-80 sm:w-80"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl font-semibold text-slate-900">
              Services that unlock leverage
            </h2>
            <p className="mt-3 text-slate-600">
              Build reliable AI systems that move your business forward without
              adding overhead.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {services.map((service) => (
                <div key={service.title} className="card p-6">
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
              <div>
                <h2 className="font-display text-3xl font-semibold text-slate-900">
                  Results clients talk about
                </h2>
                <p className="mt-3 text-slate-600">
                  Practical automation focused on measurable outcomes.
                </p>
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {stats.map((stat) => (
                    <div key={stat.label} className="card p-5 text-center">
                      <p className="font-display text-2xl font-semibold text-brand-700">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-6">
                {testimonials.map((item) => (
                  <div key={item.quote} className="card p-6">
                    <p className="text-sm text-slate-600">{item.quote}</p>
                    <div className="mt-4 text-sm font-semibold text-slate-800">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500">{item.company}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-padding">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <h2 className="font-display text-3xl font-semibold text-slate-900">
                  Let&apos;s automate your next win
                </h2>
                <p className="mt-3 text-slate-600">
                  Share your workflow challenges and I&apos;ll suggest practical AI
                  solutions.
                </p>
                <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50/60 p-6 text-sm text-brand-700">
                  Calendly embed placeholder — add your scheduling link here when
                  ready.
                </div>
              </div>

              <form className="card p-6">
                <div className="grid gap-4">
                  <div>
                    <label className="text-sm font-semibold text-slate-700">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell me about your workflow and goals."
                      className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-700"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="section-padding pt-0">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 text-sm text-slate-500 sm:flex-row">
          <span>© 2026 Soushiant Asadi. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-600">
              LinkedIn
            </a>
            <a href="#" className="hover:text-brand-600">
              Twitter
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
