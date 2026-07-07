import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  HeartHandshake,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
  Video,
} from 'lucide-react'
import { siteData } from './siteData.js'

// All per-client content comes from siteData.js. Layout/UI below never changes.
const { brand, profile: PROFILE, services, focusAreas, methods, reasons, faqs } = siteData

// Map the icon name strings in siteData.services to lucide components.
const ICONS = { UserRound, HeartHandshake, Video, UsersRound, Sparkles }

function openCalendly() {
  window.open(PROFILE.calendlyUrl, '_blank', 'noopener,noreferrer')
}

function openWhatsApp(message = `Hi ${PROFILE.name}, I would like to book a consultation.`) {
  const encoded = encodeURIComponent(message)
  window.open(`https://wa.me/${PROFILE.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer')
}

function handleSubmit(event) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const message = [
    `Hi ${PROFILE.name}, I would like to book a consultation.`,
    '',
    `Name: ${data.get('name')}`,
    `Phone: ${data.get('phone')}`,
    `Email: ${data.get('email')}`,
    `Preferred date: ${data.get('date')}`,
    `Message: ${data.get('message')}`,
  ].join('\n')

  openWhatsApp(message)
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-700">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold text-slate-950 md:text-5xl">{title}</h2>
      {text ? <p className="mt-5 text-base leading-8 text-slate-600 md:text-lg">{text}</p> : null}
    </div>
  )
}

function FuturisticVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[430px] overflow-hidden rounded-[2rem] border border-white/70 bg-white/60 p-6 shadow-2xl shadow-cyan-900/10 backdrop-blur md:max-w-[520px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(103,232,249,0.34),transparent_38%),linear-gradient(135deg,rgba(255,255,255,0.9),rgba(224,242,254,0.52))]" />
      <div className="therapy-stage">
        <div className="halo-ring ring-one" />
        <div className="halo-ring ring-two" />
        <div className="halo-ring ring-three" />
        <div className="avatar-orb">
          <span>{brand.initials}</span>
        </div>
        <div className="signal-card card-a">
          <ShieldCheck size={18} />
          <span>Safe pace</span>
        </div>
        <div className="signal-card card-b">
          <HeartHandshake size={18} />
          <span>Compassionate</span>
        </div>
        <div className="signal-card card-c">
          <Sparkles size={18} />
          <span>Self-worth</span>
        </div>
      </div>
    </div>
  )
}

function Header() {
  const links = ['About', 'Services', 'Why', 'Book', 'FAQ', 'Contact']

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label={`${PROFILE.name} home`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-sm font-semibold text-cyan-100">
            {brand.initials}
          </span>
          <span className="hidden text-sm font-semibold text-slate-950 sm:inline">{PROFILE.name}</span>
        </a>
        <div className="hidden items-center gap-1 rounded-full border border-slate-200 bg-white/80 p-1 md:flex">
          {links.map((link) => (
            <a
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-cyan-50 hover:text-slate-950"
              href={`#${link.toLowerCase()}`}
              key={link}
            >
              {link}
            </a>
          ))}
        </div>
        <button
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-cyan-900"
          onClick={openCalendly}
          type="button"
        >
          <CalendarCheck size={17} />
          Book
        </button>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 lg:px-8">
      <div className="mesh-bg" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:min-h-[calc(100vh-80px)] lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-4 py-2 text-sm font-medium text-cyan-900 shadow-sm">
            <Sparkles size={16} />
            {PROFILE.heroBadge}
          </div>
          <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[1.02] text-slate-950 sm:text-6xl lg:text-7xl">
            {PROFILE.name}
          </h1>
          <p className="mt-5 text-xl font-medium text-slate-700 md:text-2xl">
            {PROFILE.profession} <span className="text-slate-400">| {PROFILE.pronouns}</span>
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">{PROFILE.heroIntro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="btn-primary" onClick={openCalendly} type="button">
              Book a Consultation
              <ArrowRight size={18} />
            </button>
            <button className="btn-secondary" onClick={() => openWhatsApp()} type="button">
              <MessageCircle size={18} />
              Contact on WhatsApp
            </button>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {PROFILE.heroStats.map(([label, value]) => (
              <div className="rounded-2xl border border-white bg-white/75 p-4 shadow-sm" key={label}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</p>
                <p className="mt-2 text-sm font-semibold text-slate-950">{value}</p>
              </div>
            ))}
          </div>
        </div>
        <FuturisticVisual />
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section bg-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-700">About</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950 md:text-5xl">{PROFILE.aboutHeading}</h2>
        </div>
        <div className="space-y-6 text-lg leading-8 text-slate-600">
          {PROFILE.aboutParagraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <div className="flex flex-wrap gap-3 pt-2">
            {methods.map((method) => (
              <span className="rounded-full bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-950" key={method}>
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="section bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Online therapy sessions"
          text="Session options and pricing are based on the visible booking details provided."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {services.map((service) => {
            const Icon = ICONS[service.icon] || UserRound
            return (
              <article className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/15 transition hover:-translate-y-1 hover:bg-white/[0.09]" key={service.title}>
                <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-cyan-300/10 blur-2xl" />
                <div className="relative flex items-start justify-between gap-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300 text-slate-950">
                    <Icon size={23} />
                  </div>
                  {service.badge ? (
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-950">{service.badge}</span>
                  ) : null}
                </div>
                <h3 className="relative mt-6 text-xl font-semibold">{service.title}</h3>
                <p className="relative mt-3 text-slate-300">{service.detail}</p>
                <div className="relative mt-6 flex flex-wrap items-center gap-3 text-sm">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-slate-100">
                    <Clock3 size={16} />
                    {service.duration}
                  </span>
                  <span className="rounded-full bg-cyan-300/15 px-3 py-2 font-semibold text-cyan-100">{service.price}</span>
                  <span className="rounded-full bg-white/10 px-3 py-2 text-slate-100">Video meeting</span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function WhyChoose() {
  return (
    <section id="why" className="section bg-cyan-50/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why choose me"
          title="A steady online space to understand yourself with care"
          text="The site avoids exaggerated claims and focuses on the qualities visible in the provided profile."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div className="rounded-3xl border border-white bg-white p-6 shadow-xl shadow-cyan-900/5" key={reason.title}>
              <CheckCircle2 className="text-cyan-700" size={26} />
              <h3 className="mt-5 text-lg font-semibold text-slate-950">{reason.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{reason.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 rounded-3xl border border-cyan-100 bg-white p-6 shadow-xl shadow-cyan-900/5">
          <h3 className="text-xl font-semibold text-slate-950">Common focus areas</h3>
          <div className="mt-5 flex flex-wrap gap-3">
            {focusAreas.map((area) => (
              <span className="rounded-full border border-cyan-100 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-950" key={area}>
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Appointment() {
  return (
    <section id="book" className="section bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
        <div className="rounded-[2rem] bg-slate-950 p-7 text-white shadow-2xl shadow-slate-900/20 md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">Appointment</p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Book a consultation</h2>
          <p className="mt-5 leading-8 text-slate-300">
            Use the booking button to schedule. If you prefer messaging first, submit the form and it will
            open WhatsApp with your details filled in.
          </p>
          <button className="mt-7 inline-flex items-center gap-2 rounded-full bg-cyan-200 px-5 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-white" onClick={openCalendly} type="button">
            <CalendarCheck size={19} />
            Open Booking
          </button>
          <a
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 font-semibold text-white transition hover:border-cyan-200 hover:text-cyan-100 sm:w-auto sm:ml-3"
            href={PROFILE.topmateUrl}
            rel="noreferrer"
            target="_blank"
          >
            View Profile
            <ArrowRight size={18} />
          </a>
        </div>
        <form className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl shadow-cyan-900/8 md:p-8" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="field">
              <span>Name</span>
              <input name="name" placeholder="Your name" required type="text" />
            </label>
            <label className="field">
              <span>Phone</span>
              <input name="phone" placeholder="Your phone number" required type="tel" />
            </label>
            <label className="field">
              <span>Email</span>
              <input name="email" placeholder="you@example.com" required type="email" />
            </label>
            <label className="field">
              <span>Preferred Date</span>
              <input name="date" required type="date" />
            </label>
            <label className="field sm:col-span-2">
              <span>Message</span>
              <textarea name="message" placeholder="Tell me briefly what you would like support with." rows="5" />
            </label>
          </div>
          <button className="btn-primary mt-6 w-full justify-center" type="submit">
            Send via WhatsApp
            <MessageCircle size={18} />
          </button>
        </form>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="section bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Client words can be added here"
          text="These cards are editable placeholders, ready for real client feedback."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5" key={item}>
              <p className="text-lg leading-8 text-slate-600">Add client testimonial here.</p>
              <p className="mt-6 text-sm font-semibold text-slate-950">Client name placeholder</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQ() {
  return (
    <section id="faq" className="section bg-white">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="FAQ" title="Before you book" />
        <div className="mt-10 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
          {faqs.map((faq) => (
            <details className="group p-6" key={faq.question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-slate-950">
                {faq.question}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-50 text-cyan-800 transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 leading-7 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">Contact</p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Start with a clear next step.</h2>
          <p className="mt-5 max-w-xl leading-8 text-slate-300">
            Book online or message on WhatsApp to ask about session options.
          </p>
        </div>
        <div className="grid gap-4">
          {[
            [Phone, 'Phone', PROFILE.whatsappNumber ? `+${PROFILE.whatsappNumber}` : 'Placeholder phone number'],
            [Mail, 'Email', PROFILE.email],
            [MessageCircle, 'WhatsApp', PROFILE.whatsappNumber ? `+${PROFILE.whatsappNumber}` : 'Placeholder WhatsApp number'],
            [MapPin, 'Service area', PROFILE.serviceArea],
          ].map(([Icon, label, value]) => (
            <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.06] p-5" key={label}>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-200 text-slate-950">
                <Icon size={22} />
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</p>
                <p className="mt-1 font-semibold text-white">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 border-t border-slate-200 pt-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-slate-950">{PROFILE.name}</p>
          <p className="mt-1 text-sm text-slate-500">{PROFILE.profession}</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-600">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#book">Book</a>
          <a href="#contact">Contact</a>
        </div>
        <p className="text-sm text-slate-500">Copyright 2026 {PROFILE.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChoose />
        <Appointment />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
