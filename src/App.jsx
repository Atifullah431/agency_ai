import React, { useState, useEffect, useRef } from 'react'
import logo from './assets/logo.svg'
import arrow_icon from './assets/arrow_icon.svg'
import group_profile from './assets/group_profile.png'
import hero_img from './assets/hero_img.png'
import microsoft_logo from './assets/microsoft_logo.png'
import zoom_logo from './assets/zoom_logo.png'
import coinbase_logo from './assets/coinbase_logo.png'
import rakuten_logo from './assets/rakuten_logo.png'
import google_logo from './assets/google_logo.svg'
import ads_icon from './assets/ads_icon.svg'
import content_icon from './assets/content_icon.svg'
import marketing_icon from './assets/marketing_icon.svg'
import social_icon from './assets/social_icon.svg'

import email_icon from './assets/email_icon.svg'
import person_icon from './assets/person_icon.svg'

import facebook_icon from './assets/facebook_icon.svg'
import twitter_icon from './assets/twitter_icon.svg'
import instagram_icon from './assets/instagram_icon.svg'
import linkedin_icon from './assets/linkedin_icon.svg'

import menu_icon from './assets/menu_icon.svg'
import close_icon from './assets/close_icon.svg'

import work_mobile_app from './assets/work_mobile_app.png'
import work_fitness_app from './assets/work_fitness_app.png'
import work_dashboard_management from './assets/work_dashboard_management.png'
import emailjs from '@emailjs/browser'


// ─── Scroll-reveal hook ───────────────────────────────────────────────────────
function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return [ref, visible]
}

// ─── Animated wrapper ─────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useReveal()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const services = [
  { icon: ads_icon,       title: 'Advertising',       description: 'We turn bold ideas into powerful digital solutions that connect and engage your audience.' },
  { icon: marketing_icon, title: 'Content Marketing',  description: 'We help you execute your plan and deliver measurable, data-driven results.' },
  { icon: content_icon,   title: 'Content Writing',    description: 'We help you create a compelling content strategy that drives sustainable growth.' },
  { icon: social_icon,    title: 'Social Media',       description: 'We help you build a strong social media presence and deeply engage your audience.' },
]

const works = [
  { img: work_mobile_app,          title: 'Mobile App Marketing',  description: 'We turn bold ideas into powerful digital solutions that connect.' },
  { img: work_fitness_app,         title: 'Fitness App Promotion', description: 'We help you create a marketing strategy that drives results.' },
  { img: work_dashboard_management,title: 'Dashboard Management',  description: 'We help you execute your plan and deliver measurable results.' },
]

// ─── CSS for custom keyframes (injected once) ─────────────────────────────────
const globalStyle = `
  @keyframes fadeSlideUp   { from { opacity:0; transform:translateY(40px) } to { opacity:1; transform:translateY(0) } }
  @keyframes fadeIn        { from { opacity:0 } to { opacity:1 } }
  @keyframes floatY        { 0%,100% { transform:translateY(0) } 50% { transform:translateY(-10px) } }
  @keyframes marquee       { from { transform:translateX(0) } to { transform:translateX(-50%) } }
  @keyframes pulseBorder   { 0%,100% { box-shadow:0 0 0 0 rgba(59,130,246,.4) } 50% { box-shadow:0 0 0 8px rgba(59,130,246,0) } }

  .hero-badge   { animation: fadeSlideUp .7s ease .1s both }
  .hero-heading { animation: fadeSlideUp .7s ease .25s both }
  .hero-sub     { animation: fadeSlideUp .7s ease .4s both }
  .hero-cta     { animation: fadeSlideUp .7s ease .55s both }
  .hero-img     { animation: fadeSlideUp .9s ease .7s both, floatY 6s ease-in-out 1.6s infinite }
  .hero-logos   { animation: fadeIn 1s ease 1.2s both }

  .marquee-track { display:flex; width:max-content; animation: marquee 22s linear infinite }
  .marquee-track:hover { animation-play-state:paused }

  .btn-pulse { animation: pulseBorder 2.5s ease-in-out infinite }
`

// ─── App ──────────────────────────────────────────────────────────────────────
const App = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className='bg-black min-h-screen text-white overflow-x-hidden'>
      <style>{globalStyle}</style>

      {/* ── Navbar ── */}
      <nav className='sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10 px-6 md:px-12 py-4'>
        <div className='max-w-7xl mx-auto flex items-center justify-between'>
          <img className='brightness-0 invert w-32' src={logo} alt='Company logo' />

          <ul className='hidden md:flex gap-8 text-base font-medium'>
            {['home', 'services', 'ourwork', 'contact'].map((id) => (
              <li key={id}>
                <a
                  className='text-gray-300 hover:text-white transition-colors duration-200 capitalize relative group'
                  href={`#${id}`}
                >
                  {id === 'ourwork' ? 'Our Work' : id.charAt(0).toUpperCase() + id.slice(1)}
                  <span className='absolute -bottom-0.5 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300' />
                </a>
              </li>
            ))}
          </ul>

          <div className='flex items-center gap-4'>
            <a
              href='#contact'
              className='btn-pulse hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all duration-300 text-sm font-medium'
            >
              Contact Us
              <img src={arrow_icon} alt='' className='w-4' aria-hidden='true' />
            </a>
            <button
              className='md:hidden p-2'
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label='Toggle menu'
            >
              <img src={menuOpen ? close_icon : menu_icon} alt='' className='w-6 brightness-0 invert transition-transform duration-300' style={{ transform: menuOpen ? 'rotate(90deg)' : 'rotate(0deg)' }} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className='md:hidden overflow-hidden transition-all duration-300'
          style={{ maxHeight: menuOpen ? '300px' : '0', opacity: menuOpen ? 1 : 0 }}
        >
          <div className='flex flex-col gap-4 px-6 border-t border-white/10 pt-4 pb-4 mt-4'>
            {['home', 'services', 'ourwork', 'contact'].map((id) => (
              <a key={id} href={`#${id}`} className='text-gray-300 hover:text-white capitalize text-lg transition-colors' onClick={() => setMenuOpen(false)}>
                {id === 'ourwork' ? 'Our Work' : id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>
        </div>
      </nav>


      {/* ── Hero ── */}
      <section id='home' className='text-center pt-20 pb-28 px-6'>

        <div className='hero-badge inline-flex items-center gap-3 border border-gray-600 rounded-full px-5 py-2.5 mb-12'>
          <img src={group_profile} alt='Customer group' className='w-20' />
          <span className='text-sm text-gray-300'>Trusted by 10k+ people</span>
        </div>

        <h1 className='hero-heading text-5xl md:text-7xl font-semibold leading-tight max-w-4xl mx-auto'>
          Turning imagination into
          <br />
          <span className='text-blue-500'>digital</span> impact.
        </h1>

        <p className='hero-sub mt-6 text-gray-400 text-lg md:text-xl max-w-xl mx-auto leading-relaxed'>
          Creating meaningful connections and turning big ideas into
          interactive digital experiences.
        </p>

        <div className='hero-cta mt-10 flex items-center justify-center gap-4 flex-wrap'>
          <a href='#contact' className='flex items-center gap-2 px-7 py-3 rounded-full bg-blue-600 hover:bg-blue-500 hover:scale-105 active:scale-95 transition-all duration-300 font-medium'>
            Get Started
            <img src={arrow_icon} alt='' className='w-4' aria-hidden='true' />
          </a>
          <a href='#ourwork' className='px-7 py-3 rounded-full border border-gray-600 hover:border-gray-400 hover:scale-105 active:scale-95 text-gray-300 hover:text-white transition-all duration-300 font-medium'>
            View Our Work
          </a>
        </div>

        <div className='hero-img mt-16 max-w-5xl mx-auto'>
          <img src={hero_img} alt='Product dashboard preview' className='w-full rounded-3xl border border-white/10 shadow-2xl' />
        </div>

        {/* Logo marquee */}
        <div className='hero-logos mt-16 overflow-hidden'>
          <p className='text-gray-500 text-sm uppercase tracking-widest mb-8'>Trusted by leading companies</p>
          <div className='relative'>
            <div className='marquee-track gap-16 items-center opacity-50' style={{ display:'flex', alignItems:'center' }}>
              {[microsoft_logo, rakuten_logo, zoom_logo, coinbase_logo, google_logo,
                microsoft_logo, rakuten_logo, zoom_logo, coinbase_logo, google_logo].map((src, i) => (
                <img key={i} src={src} alt='' className='h-7 object-contain brightness-0 invert shrink-0' aria-hidden='true' />
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* ── Services ── */}
      <section id='services' className='py-28 px-6'>
        <div className='max-w-6xl mx-auto'>
          <Reveal className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-semibold'>How can we help?</h2>
            <p className='text-gray-400 mt-4 max-w-xl mx-auto text-lg leading-relaxed'>
              From strategy to execution, we craft digital solutions that move your business forward.
            </p>
          </Reveal>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {services.map(({ icon, title, description }, i) => (
              <Reveal key={title} delay={i * 0.1}>
                <div className='group flex items-start gap-6 bg-[#081120] border border-[#1B2A41] hover:border-blue-600/50 rounded-3xl p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-900/20 hover:shadow-xl cursor-default'>
                  <div className='shrink-0 w-16 h-16 rounded-2xl bg-[#0d1f35] border border-[#2B3548] flex items-center justify-center group-hover:scale-110 group-hover:border-blue-500/50 transition-all duration-300'>
                    <img src={icon} alt='' className='w-8' aria-hidden='true' />
                  </div>
                  <div>
                    <h3 className='text-xl font-semibold mb-2'>{title}</h3>
                    <p className='text-gray-400 leading-relaxed text-sm'>{description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      {/* ── Our Work ── */}
      <section id='ourwork' className='py-28 px-6 bg-[#050d18]'>
        <div className='max-w-6xl mx-auto'>
          <Reveal className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-semibold'>Our Latest Work</h2>
            <p className='text-gray-400 mt-4 max-w-xl mx-auto text-lg leading-relaxed'>
              From strategy to execution, we craft digital solutions that move your business forward.
            </p>
          </Reveal>

          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
            {works.map(({ img, title, description }, i) => (
              <Reveal key={title} delay={i * 0.12}>
                <div className='group bg-[#081120] border border-[#1B2A41] hover:border-blue-600/50 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/20'>
                  <div className='overflow-hidden'>
                    <img src={img} alt={title} className='w-full h-52 object-cover group-hover:scale-110 transition-transform duration-700' />
                  </div>
                  <div className='p-6'>
                    <h3 className='text-lg font-semibold mb-2'>{title}</h3>
                    <p className='text-gray-400 text-sm leading-relaxed'>{description}</p>
                    <button className='mt-4 inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 text-sm font-medium transition-all duration-200 hover:gap-2.5'>
                      View case study
                      <img src={arrow_icon} alt='' className='w-3.5 brightness-0 invert opacity-60' aria-hidden='true' />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      {/* ── Contact ── */}
      <section id='contact' className='py-28 px-6'>
        <div className='max-w-2xl mx-auto text-center'>
          <Reveal>
            <h2 className='text-4xl md:text-5xl font-semibold'>Let's work together</h2>
            <p className='text-gray-400 mt-4 text-lg leading-relaxed'>
              Have a project in mind? We'd love to hear about it. Send us a message and we'll get back to you as soon as possible.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <form className='mt-12 flex flex-col gap-4 text-left'>
              <div className='flex flex-col sm:flex-row gap-4'>
                <div className='flex-1 flex items-center gap-3 bg-[#081120] border border-[#1B2A41] rounded-2xl px-5 py-4 focus-within:border-blue-500 focus-within:scale-[1.01] transition-all duration-200'>
                  <img src={person_icon} alt='' className='w-5 opacity-50' aria-hidden='true' />
                  <input type='text' placeholder='Your name' className='bg-transparent outline-none flex-1 text-white placeholder-gray-500' />
                </div>
                <div className='flex-1 flex items-center gap-3 bg-[#081120] border border-[#1B2A41] rounded-2xl px-5 py-4 focus-within:border-blue-500 focus-within:scale-[1.01] transition-all duration-200'>
                  <img src={email_icon} alt='' className='w-5 opacity-50' aria-hidden='true' />
                  <input type='email' placeholder='Your email' className='bg-transparent outline-none flex-1 text-white placeholder-gray-500' />
                </div>
              </div>
              <div className='flex items-start gap-3 bg-[#081120] border border-[#1B2A41] rounded-2xl px-5 py-4 focus-within:border-blue-500 focus-within:scale-[1.005] transition-all duration-200'>
                <textarea rows={5} placeholder='Tell us about your project...' className='bg-transparent outline-none flex-1 text-white placeholder-gray-500 resize-none' />
              </div>
              <button type='submit' className='flex items-center justify-center gap-2 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 font-medium text-lg'>
                Send Message
                <img src={arrow_icon} alt='' className='w-4 transition-transform duration-300 group-hover:translate-x-1' aria-hidden='true' />
              </button>
            </form>
          </Reveal>
        </div>
      </section>


      {/* ── Footer ── */}
      <footer className='border-t border-white/10 py-10 px-6'>
        <div className='max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6'>
          <img src={logo} alt='Company logo' className='w-28 brightness-0 invert hover:opacity-70 transition-opacity duration-200' />
          <p className='text-gray-500 text-sm'>© {new Date().getFullYear()} Your Company. All rights reserved.</p>
          <div className='flex items-center gap-5'>
            {[
              { icon: facebook_icon,  label: 'Facebook'  },
              { icon: twitter_icon,   label: 'Twitter'   },
              { icon: instagram_icon, label: 'Instagram' },
              { icon: linkedin_icon,  label: 'LinkedIn'  },
            ].map(({ icon, label }) => (
              <a key={label} href='#' aria-label={label} className='opacity-50 hover:opacity-100 hover:scale-110 transition-all duration-200'>
                <img src={icon} alt={label} className='w-5 brightness-0 invert' />
              </a>
            ))}
          </div>
        </div>
      </footer>

    </div>
  )
}

export default App