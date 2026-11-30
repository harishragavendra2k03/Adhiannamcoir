import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  Send,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import Navbar from '../Components/common/Navbar'
import Footer from '../Components/common/Footer'
import BackToTop from '../Components/common/BackToTop'
import WhatsAppFloat from '../Components/common/WhatsAppFloat'

/* ==========================================================================
   CONFIGURABLE ASSETS & COMPANY INFORMATION
   ========================================================================== */
const COMPANY_INFO = {
  name: 'Adhi Annam Coir Comforts Pvt. Ltd.',
  tagline: 'Natural Fibre. Global Quality. Sustainable Comfort.',
  description:
    'Adhi Annam Coir Comforts Pvt. Ltd. is a leading manufacturer and exporter of eco-friendly coir products, promoting sustainability through innovation and quality craftsmanship.',
  address:
    '2/154-1, Unjavelampatti Udumalai Road, Pollachi, Coimbatore - 642003, India',
  phone: '+91 95662 94433',
  phoneRaw: '+919566294433',
  secondaryPhone: '+91 95000 70146',
  email: 'hello@adhiannamcoir.com',
  workingHours: 'Monday – Saturday: 9:00 AM – 6:30 PM (IST)',
  whatsappNumber: '919566294433',
  whatsappUrl:
    'https://wa.me/919566294433?text=Hello%20Adhi%20Annam%20Coir%20Comforts%2C%20I%20would%20like%20to%20request%20a%20product%20quote.',
  linkedinUrl: 'https://www.linkedin.com/company/adhi-annam-coir',
  googleMapsLink:
    'https://www.google.com/maps/search/?api=1&query=Adhi+Annam+Coir+Comforts+Pvt.+Limited+Pollachi+Tamil+Nadu',
  googleMapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1960.5105011767712!2d77.0633889!3d10.6554761!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba839d51e3fac99%3A0x89ca2ec4703d1734!2sAdhi%20Annam%20Coir%20Comforts%20Pvt.%20Limited!5e0!3m2!1sen!2sin!4v1794812287931!5m2!1sen!2sin',
}

const IMAGES = {
  hero: 'https://static.wixstatic.com/media/d79127_c450c39e7c8247778750c4b1108fec67~mv2.png',
  productionProcess:
    'https://static.wixstatic.com/media/ab8198_e0a2b899735b4d9ba9cf4519a34e706d~mv2.jpg',
  finishedProducts:
    'https://static.wixstatic.com/media/d79127_c372723bab94492c82306a1d9f97d7ce~mv2.png',
}

const PRODUCT_OPTIONS = [
  'Coconut Coir Scrubber',
  'Coir Planting Supplies',
  'Coir Packaging',
  'Coir Interior Panel',
  'Coir Erosion Control',
  'Coir Filtration',
  'Coir Roll & Sheet',
  'Coir Mattresses',
  'Other',
]

const MAX_REQUIREMENT = 500

/* ==========================================================================
   VALIDATION RULES
   ========================================================================== */
const validateField = (name, value) => {
  switch (name) {
    case 'firstName': {
      const v = value.trim()
      if (!v) return 'Please enter your name.'
      if (!/^[a-zA-Z\s]+$/.test(value)) return 'Name can contain only letters and spaces.'
      if (v.length < 3) return 'Name must contain at least 3 characters.'
      if (v.length > 50) return 'Name must not exceed 50 characters.'
      return ''
    }
    case 'product':
      return value ? '' : 'Please select a product category.'
    case 'email': {
      const v = value.trim()
      if (!v) return 'Please enter your email address.'
      // Comprehensive email regex: user@domain.tld
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))
        return 'Please enter a valid email address.'
      return ''
    }
    case 'phone': {
      const v = value.trim()
      if (!v) return 'Please enter your phone number.'
      if (!/^\d+$/.test(v)) return 'Only numbers are allowed.'
      if (v.length < 10) return 'Phone number must contain exactly 10 digits.'
      return ''
    }
    case 'company': {
      const v = value.trim()
      if (!v) return 'Please enter your company name.'
      if (v.length < 3) return 'Company name must contain at least 3 characters.'
      return ''
    }
    case 'requirement': {
      const v = value.trim()
      if (!v) return 'Please enter your message.'
      if (v.length < 10) return 'Message must contain at least 10 characters.'
      return ''
    }
    default:
      return ''
  }
}

/* ==========================================================================
   FIELD CLASS HELPER — applies red/terracotta/neutral border based on state
   ========================================================================== */
const fieldClass = (name, touched, errors, base) => {
  if (!touched[name])
    return `${base} border-[#E4D6C2] focus:border-[#A95332] focus:ring-[#A95332]/20`
  if (errors[name])
    return `${base} border-red-400 focus:border-red-500 focus:ring-red-300/30 bg-red-50/40`
  return `${base} border-[#A95332]/60 focus:border-[#A95332] focus:ring-[#A95332]/20`
}

/* ==========================================================================
   INLINE ERROR MESSAGE COMPONENT
   ========================================================================== */
function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
      <XCircle size={12} className="shrink-0" />
      {message}
    </p>
  )
}

/* ==========================================================================
   INLINE SUCCESS INDICATOR (small checkmark beside label)
   ========================================================================== */
function FieldValid({ show }) {
  if (!show) return null
  return <CheckCircle2 size={13} className="ml-1 inline text-[#A95332]" aria-hidden="true" />
}

/* ==========================================================================
   MAIN CONTACT COMPONENT
   ========================================================================== */
export default function Contact({ renderLayout = false }) {
  const prefersReducedMotion = useReducedMotion()
  const formRef = useRef(null)

  /* ---- Form data ---- */
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    product: '',
    email: '',
    phone: '',
    company: '',
    requirement: '',
  })

  /* ---- Which fields the user has interacted with ---- */
  const [touched, setTouched] = useState({})

  /* ---- Errors per field ---- */
  const [errors, setErrors] = useState({})

  /* ---- Submission states ---- */
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submittedData, setSubmittedData] = useState(null)
  const [submitError, setSubmitError] = useState('')

  /* ---- Copy-to-clipboard ---- */
  const [copiedField, setCopiedField] = useState(null)

  const handleCopy = (text, fieldName) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text)
      setCopiedField(fieldName)
      setTimeout(() => setCopiedField(null), 2000)
    }
  }

  /* ================================================================
     REAL-TIME INPUT HANDLER
     – Sanitises phone (digits only, max 10) and name (alpha+space)
     – Validates immediately when the field has already been touched
     ================================================================ */
  const handleInputChange = (e) => {
    let { name, value } = e.target

    // ── Phone: strip non-digits, cap at 10 ──────────────────────
    if (name === 'phone') {
      value = value.replace(/\D/g, '').slice(0, 10)
    }

    // ── First Name: strip numbers & special chars ────────────────
    if (name === 'firstName') {
      value = value.replace(/[^a-zA-Z\s]/g, '')
    }

    // ── Requirement: enforce max length ─────────────────────────
    if (name === 'requirement') {
      value = value.slice(0, MAX_REQUIREMENT)
    }

    setFormData((prev) => ({ ...prev, [name]: value }))

    // Validate live only after the field has been touched once
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
    }
  }

  /* ================================================================
     BLUR HANDLER — marks field as touched, runs validation
     ================================================================ */
  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  /* ================================================================
     SUBMIT HANDLER
     ================================================================ */
  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')

    // Mark every validated field as touched so errors show
    const allTouched = {
      firstName: true,
      product: true,
      email: true,
      phone: true,
      company: true,
      requirement: true,
    }
    setTouched(allTouched)

    // Run full validation
    const fields = ['firstName', 'product', 'email', 'phone', 'company', 'requirement']
    const newErrors = {}
    fields.forEach((f) => {
      const err = validateField(f, formData[f])
      if (err) newErrors[f] = err
    })
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      // Scroll & focus the first invalid field
      requestAnimationFrame(() => {
        const firstInvalid =
          formRef.current?.querySelector('[aria-invalid="true"]') ||
          formRef.current?.querySelector('.border-red-400')
        if (firstInvalid) {
          firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' })
          firstInvalid.focus()
        }
      })
      return
    }

    setIsSubmitting(true)

    /* ======================================================================
       BACKEND INTEGRATION PLACEHOLDER:
       When your backend API or email service (e.g. Node API, Formspree,
       Resend, EmailJS, AWS SES) is ready, replace this mock block with:

       try {
         const response = await fetch('/api/quotations', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(formData),
         })
         if (!response.ok) throw new Error('Submission failed')
         setIsSubmitted(true)
       } catch (err) {
         setSubmitError('Failed to send enquiry. Please contact us via phone or WhatsApp.')
       } finally {
         setIsSubmitting(false)
       }
       ====================================================================== */

    setTimeout(() => {
      setSubmittedData({
        ...formData,
        referenceId: `AACC-${Math.floor(100000 + Math.random() * 900000)}`,
        timestamp: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      })
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 900)
  }

  /* ================================================================
     RESET
     ================================================================ */
  const handleResetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      product: '',
      email: '',
      phone: '',
      company: '',
      requirement: '',
    })
    setErrors({})
    setTouched({})
    setSubmitError('')
    setIsSubmitted(false)
    setSubmittedData(null)
  }

  /* ================================================================
     HELPER: is a field currently valid (touched + no error + has value)
     ================================================================ */
  const isValid = (name) =>
    touched[name] && !errors[name] && formData[name].trim().length > 0

  /* ================================================================
     BASE INPUT CLASS (shared between inputs, selects, textarea)
     ================================================================ */
  const BASE = 'mt-1.5 w-full rounded-xl border px-4 py-3 text-sm text-[#292824] placeholder-[#5E5B53]/60 transition-all focus:bg-white focus:outline-none focus:ring-2'

  /* ================================================================
     PAGE CONTENT
     ================================================================ */
  const pageContent = (
    <main className="overflow-hidden bg-[#F5EFE5] text-[#292824]">

      {/* ==============================================================
          1. HERO SECTION
          ============================================================== */}
      <section
        aria-label="Contact Adhi Annam Hero"
        className="relative isolate flex min-h-[520px] items-end overflow-hidden bg-[#292824] pb-16 pt-32 text-white sm:min-h-[580px] sm:pb-20 lg:min-h-[620px]"
      >
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <motion.img
            src={IMAGES.hero}
            alt="Adhi Annam Coir natural manufacturing and products"
            className="h-full w-full object-cover object-center"
            initial={prefersReducedMotion ? false : { scale: 1.08 }}
            animate={prefersReducedMotion ? undefined : { scale: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#292824] via-[#292824]/85 to-[#292824]/65" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(169,83,50,0.22),transparent_50%)]" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <motion.nav
            aria-label="Breadcrumb"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex items-center gap-2 text-xs font-medium text-[#F5EFE5]/80 sm:text-sm"
          >
            <Link to="/" className="transition-colors hover:text-[#D3B58B]">Home</Link>
            <span className="text-[#D3B58B]/70">/</span>
            <span className="font-semibold text-[#F5EFE5]">Contact</span>
          </motion.nav>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D3B58B]/35 bg-[#D3B58B]/10 px-4 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D3B58B]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#F5EFE5] sm:text-xs">
                CONTACT ADHI ANNAM
              </p>
            </div>

            <h1
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="mt-4 text-4xl leading-[1.15] text-white sm:text-5xl lg:text-6xl"
            >
              Get In Touch
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#F5EFE5]/90 sm:text-lg">
              Let&apos;s connect and explore how our natural coir solutions can support your business
              requirements.
            </p>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-4 sm:gap-6"
          >
            {[
              { label: 'Location', value: 'Pollachi, India' },
              { label: 'Response Time', value: '< 24 Business Hours' },
              { label: 'Direct Line', value: '+91 95662 94433' },
              { label: 'Global Standards', value: 'ISO 9001 & 14001' },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-xs uppercase tracking-wider text-[#D3B58B]">{label}</p>
                <p className="mt-1 text-sm font-medium text-white sm:text-base">{value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==============================================================
          2. MAIN CONTACT SECTION
          ============================================================== */}
      <section id="request-a-quote" className="relative bg-[#F5EFE5] py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">

            {/* ---- LEFT COLUMN: Company Info ---- */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between space-y-10 lg:col-span-5"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#E4D6C2] px-3.5 py-1 text-xs font-semibold text-[#292824]">
                  <Sparkles size={14} className="text-[#A95332]" />
                  Direct Factory Connections
                </div>

                <h2
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                  className="mt-4 text-3xl leading-tight text-[#292824] sm:text-4xl"
                >
                  Get In Touch
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#5E5B53] sm:text-base">
                  Reach our manufacturing headquarters directly for custom formulations, bulk
                  exports, private labeling, and technical specifications.
                </p>

                {/* Company Badge */}
                <div className="mt-6 rounded-xl border border-[#E4D6C2] bg-[#FAF6F0] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#292824] text-[#D3B58B]">
                      <Building2 size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-[#A95332]">
                        Corporate Headquarters &amp; Factory
                      </p>
                      <h3 className="text-base font-bold text-[#292824]">{COMPANY_INFO.name}</h3>
                    </div>
                  </div>
                </div>

                {/* Contact Cards */}
                <div className="mt-6 space-y-4">
                  {/* Address */}
                  <a
                    href={COMPANY_INFO.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 rounded-xl border border-[#E4D6C2] bg-white p-4 transition-all duration-200 hover:border-[#A95332]/50 hover:bg-[#FAF6F0] hover:shadow-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E4D6C2] text-[#292824] transition-colors group-hover:bg-[#292824] group-hover:text-white">
                      <MapPin size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#A95332]">
                          Factory &amp; Registered Address
                        </span>
                        <ExternalLink size={14} className="text-[#A95332] opacity-0 transition-opacity group-hover:opacity-100" />
                      </div>
                      <p className="mt-1 text-sm font-medium leading-relaxed text-[#292824]">
                        {COMPANY_INFO.address}
                      </p>
                      <span className="mt-1 inline-block text-xs font-semibold text-[#A95332] group-hover:underline">
                        Open in Google Maps &rarr;
                      </span>
                    </div>
                  </a>

                  {/* Phone */}
                  <div className="group flex items-center justify-between rounded-xl border border-[#E4D6C2] bg-white p-4 transition-all duration-200 hover:border-[#A95332]/50 hover:bg-[#FAF6F0] hover:shadow-sm">
                    <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="flex flex-1 items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E4D6C2] text-[#292824] transition-colors group-hover:bg-[#292824] group-hover:text-white">
                        <Phone size={20} />
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#A95332]">
                          Call Us Directly
                        </span>
                        <p className="text-base font-semibold text-[#292824]">{COMPANY_INFO.phone}</p>
                        <p className="text-xs text-[#5E5B53]">{COMPANY_INFO.workingHours}</p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(COMPANY_INFO.phone, 'phone')}
                      className="ml-2 rounded-lg p-2 text-[#A95332] transition-colors hover:bg-[#E4D6C2] hover:text-[#292824]"
                      title="Copy phone number"
                      aria-label="Copy phone number"
                    >
                      {copiedField === 'phone' ? (
                        <CheckCircle2 size={18} className="text-[#A95332]" />
                      ) : (
                        <Copy size={18} />
                      )}
                    </button>
                  </div>

                  {/* Email */}
                  <div className="group flex items-center justify-between rounded-xl border border-[#E4D6C2] bg-white p-4 transition-all duration-200 hover:border-[#A95332]/50 hover:bg-[#FAF6F0] hover:shadow-sm">
                    <a href={`mailto:${COMPANY_INFO.email}`} className="flex flex-1 items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E4D6C2] text-[#292824] transition-colors group-hover:bg-[#292824] group-hover:text-white">
                        <Mail size={20} />
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#A95332]">
                          Email Enquiries
                        </span>
                        <p className="text-base font-semibold text-[#292824]">{COMPANY_INFO.email}</p>
                        <p className="text-xs text-[#5E5B53]">Typically replies within 24 business hours</p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                      className="ml-2 rounded-lg p-2 text-[#A95332] transition-colors hover:bg-[#E4D6C2] hover:text-[#292824]"
                      title="Copy email address"
                      aria-label="Copy email address"
                    >
                      {copiedField === 'email' ? (
                        <CheckCircle2 size={18} className="text-[#A95332]" />
                      ) : (
                        <Copy size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Social */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5E5B53]">
                    Connect Online:
                  </span>
                  <a
                    href={COMPANY_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E4D6C2] bg-white px-3.5 py-2 text-xs font-semibold text-[#292824] transition-all hover:border-[#292824] hover:bg-[#292824] hover:text-white"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.39 9.74v-8.37H5.07v8.37h2.78Z" />
                    </svg>
                    LinkedIn
                  </a>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E4D6C2] bg-white px-3.5 py-2 text-xs font-semibold text-[#292824] transition-all hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
                  >
                    <MessageCircle size={15} />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Manufacturing Photos */}
              <div className="pt-2">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#A95332]">
                    Manufacturing &amp; Facility Photographs
                  </span>
                  <span className="text-[11px] text-[#5E5B53]">Pollachi, Tamil Nadu</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { src: IMAGES.finishedProducts, alt: 'Finished coconut coir scrubbers and products inside manufacturing facility', caption: 'Coir Finished Products' },
                    { src: IMAGES.productionProcess, alt: 'Coconut coir manufacturing and natural fibre production process', caption: 'Fibre Production Unit' },
                  ].map(({ src, alt, caption }) => (
                    <motion.div
                      key={caption}
                      whileHover={prefersReducedMotion ? {} : { y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E4D6C2] bg-[#FAF6F0] shadow-sm"
                    >
                      <img src={src} alt={alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#292824]/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <p className="absolute bottom-2 left-2 right-2 text-[11px] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        {caption}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* ---- RIGHT COLUMN: Quote Form ---- */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="rounded-2xl border border-[#E4D6C2] bg-white p-6 shadow-[0_12px_40px_rgba(41,40,36,0.07)] sm:p-8 lg:p-10">
                {/* Card Header */}
                <div className="border-b border-[#E4D6C2]/80 pb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A95332]">
                      B2B Quotations &amp; Enquiries
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4D6C2] px-2.5 py-0.5 text-[11px] font-medium text-[#292824]">
                      <Clock size={12} />
                      Prompt response
                    </span>
                  </div>
                  <h2
                    style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                    className="mt-2 text-2xl font-normal text-[#292824] sm:text-3xl"
                  >
                    Request a Quote
                  </h2>
                  <p className="mt-2 text-sm text-[#5E5B53] sm:text-base">
                    Tell us about your requirements. Our team will be happy to assist you.
                  </p>
                </div>

                {/* ===== SUCCESS STATE ===== */}
                {isSubmitted && submittedData ? (
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
                    animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
                    className="py-8"
                  >
                    <div className="rounded-xl border border-[#A95332]/30 bg-[#FAF6F0] p-6 sm:p-8 text-center">
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#292824] text-[#D3B58B]">
                        <CheckCircle2 size={32} />
                      </div>
                      <h3
                        style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                        className="mt-4 text-2xl text-[#292824]"
                      >
                        Enquiry Received Successfully!
                      </h3>
                      <p className="mt-2 text-sm text-[#5E5B53]">
                        Thank you, <strong className="text-[#292824]">{submittedData.firstName}</strong>.
                        We have logged your quotation request for{' '}
                        <strong className="text-[#292824]">{submittedData.product}</strong> on behalf of{' '}
                        <strong className="text-[#292824]">{submittedData.company}</strong>.
                      </p>

                      <div className="mt-6 rounded-lg border border-[#E4D6C2] bg-white p-4 text-left text-xs sm:text-sm">
                        <div className="flex justify-between border-b border-[#E4D6C2] pb-2 font-mono text-[11px] sm:text-xs">
                          <span className="text-[#5E5B53]">Reference ID:</span>
                          <span className="font-bold text-[#292824]">{submittedData.referenceId}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-2.5">
                          <div>
                            <span className="text-[#5E5B53]">Product:</span>
                            <p className="font-semibold text-[#292824]">{submittedData.product}</p>
                          </div>
                          <div>
                            <span className="text-[#5E5B53]">Contact Email:</span>
                            <p className="font-semibold text-[#292824] truncate">{submittedData.email}</p>
                          </div>
                          {submittedData.phone && (
                            <div>
                              <span className="text-[#5E5B53]">Phone:</span>
                              <p className="font-semibold text-[#292824]">{submittedData.phone}</p>
                            </div>
                          )}
                          <div>
                            <span className="text-[#5E5B53]">Logged at:</span>
                            <p className="font-semibold text-[#292824]">{submittedData.timestamp}</p>
                          </div>
                        </div>
                      </div>

                      <p className="mt-5 text-xs text-[#5E5B53]">
                        Our export desk in Pollachi typically replies within 24 business hours.
                      </p>

                      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                        <button
                          type="button"
                          onClick={handleResetForm}
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#292824] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#A95332]"
                        >
                          <RefreshCw size={14} />
                          Submit Another Enquiry
                        </button>
                        <a
                          href={COMPANY_INFO.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#25D366] bg-[#25D366]/10 px-5 py-2.5 text-xs font-semibold text-[#292824] transition-colors hover:bg-[#25D366] hover:text-white"
                        >
                          <MessageCircle size={14} />
                          Quick WhatsApp Follow-up
                        </a>
                      </div>
                    </div>
                  </motion.div>
                ) : (

                  /* ===== FORM ===== */
                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-6 space-y-5"
                    aria-label="Request a Quote Form"
                  >

                    {/* ── First Name & Last Name ── */}
                    <div className="grid gap-5 sm:grid-cols-2">

                      {/* First Name */}
                      <div>
                        <label
                          htmlFor="firstName"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#292824]"
                        >
                          First Name <span className="text-red-500">*</span>
                          <FieldValid show={isValid('firstName')} />
                        </label>
                        <input
                          id="firstName"
                          name="firstName"
                          type="text"
                          autoComplete="given-name"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          aria-required="true"
                          aria-invalid={touched.firstName && !!errors.firstName}
                          aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                          placeholder="e.g. Anand"
                          maxLength={50}
                          className={fieldClass('firstName', touched, errors, BASE)}
                        />
                        <FieldError id="firstName-error" message={touched.firstName ? errors.firstName : ''} />
                      </div>

                      {/* Last Name (optional) */}
                      <div>
                        <label
                          htmlFor="lastName"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#292824]"
                        >
                          Last Name{' '}
                          <span className="text-xs font-normal normal-case text-[#5E5B53]">(Optional)</span>
                        </label>
                        <input
                          id="lastName"
                          name="lastName"
                          type="text"
                          autoComplete="family-name"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          placeholder="e.g. Kumar"
                          className={`${BASE} border-[#E4D6C2] focus:border-[#A95332] focus:ring-[#A95332]/20`}
                        />
                      </div>
                    </div>

                    {/* ── Product Dropdown ── */}
                    <div>
                      <label
                        htmlFor="product"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#292824]"
                      >
                        Product Interest <span className="text-red-500">*</span>
                        <FieldValid show={isValid('product')} />
                      </label>
                      <select
                        id="product"
                        name="product"
                        value={formData.product}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={touched.product && !!errors.product}
                        aria-describedby={errors.product ? 'product-error' : undefined}
                        className={fieldClass('product', touched, errors, BASE)}
                      >
                        <option value="">Select a product category...</option>
                        {PRODUCT_OPTIONS.map((prod) => (
                          <option key={prod} value={prod}>{prod}</option>
                        ))}
                      </select>
                      <FieldError id="product-error" message={touched.product ? errors.product : ''} />
                    </div>

                    {/* ── Email & Phone ── */}
                    <div className="grid gap-5 sm:grid-cols-2">

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#292824]"
                        >
                          Email <span className="text-red-500">*</span>
                          <FieldValid show={isValid('email')} />
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          aria-required="true"
                          aria-invalid={touched.email && !!errors.email}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          placeholder="name@company.com"
                          className={fieldClass('email', touched, errors, BASE)}
                        />
                        <FieldError id="email-error" message={touched.email ? errors.email : ''} />
                      </div>

                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#292824]"
                        >
                          Phone Number <span className="text-red-500">*</span>
                          <FieldValid show={isValid('phone')} />
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          onBlur={handleBlur}
                          aria-required="true"
                          aria-invalid={touched.phone && !!errors.phone}
                          aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'}
                          placeholder="10-digit number"
                          maxLength={10}
                          inputMode="numeric"
                          pattern="\d{10}"
                          className={fieldClass('phone', touched, errors, BASE)}
                        />
                        {!errors.phone || !touched.phone ? (
                          <p id="phone-hint" className="mt-1 text-[11px] text-[#5E5B53]">
                            Enter exactly 10 digits · no spaces
                          </p>
                        ) : (
                          <FieldError id="phone-error" message={errors.phone} />
                        )}
                      </div>
                    </div>

                    {/* ── Company Name ── */}
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#292824]"
                      >
                        Company Name <span className="text-red-500">*</span>
                        <FieldValid show={isValid('company')} />
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={formData.company}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={touched.company && !!errors.company}
                        aria-describedby={errors.company ? 'company-error' : undefined}
                        placeholder="e.g. GreenCo Solutions Ltd."
                        className={fieldClass('company', touched, errors, BASE)}
                      />
                      <FieldError id="company-error" message={touched.company ? errors.company : ''} />
                    </div>

                    {/* ── Requirement / Message ── */}
                    <div>
                      <label
                        htmlFor="requirement"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#292824]"
                      >
                        Your Requirement <span className="text-red-500">*</span>
                        <FieldValid show={isValid('requirement')} />
                      </label>
                      <textarea
                        id="requirement"
                        name="requirement"
                        rows={4}
                        value={formData.requirement}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={touched.requirement && !!errors.requirement}
                        aria-describedby={errors.requirement ? 'requirement-error' : 'requirement-count'}
                        placeholder="Please share product specifications, required dimensions, container volumes, target port or delivery timeline..."
                        maxLength={MAX_REQUIREMENT}
                        className={fieldClass('requirement', touched, errors, BASE)}
                      />
                      <div className="mt-1 flex items-start justify-between gap-2">
                        <FieldError id="requirement-error" message={touched.requirement ? errors.requirement : ''} />
                        <p
                          id="requirement-count"
                          className={`ml-auto shrink-0 text-[11px] tabular-nums ${
                            formData.requirement.length >= MAX_REQUIREMENT
                              ? 'text-red-500 font-semibold'
                              : formData.requirement.length >= MAX_REQUIREMENT * 0.9
                              ? 'text-amber-600'
                              : 'text-[#5E5B53]'
                          }`}
                          aria-live="polite"
                        >
                          {formData.requirement.length} / {MAX_REQUIREMENT}
                        </p>
                      </div>
                    </div>

                    {/* ── Global submit error ── */}
                    {submitError && (
                      <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                        {submitError}
                      </div>
                    )}

                    {/* ── Submit Button ── */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#292824] px-6 py-4 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#A95332] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A95332] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw size={18} className="animate-spin text-[#D3B58B]" />
                          <span>Processing Enquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Enquiry</span>
                          <Send size={16} className="transition-transform group-hover:translate-x-0.5" />
                        </>
                      )}
                    </button>

                    {/* Privacy Note */}
                    <div className="flex items-center justify-center gap-2 pt-1 text-center text-xs text-[#5E5B53]">
                      <Lock size={14} className="text-[#A95332]" />
                      <span>Your info is kept confidential and never shared with third parties</span>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==============================================================
          3. LOCATION SECTION
          ============================================================== */}
      <section className="bg-[#E4D6C2]/50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A95332]">
              Manufacturing Base &amp; Logistics
            </span>
            <h2
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="mt-2 text-3xl leading-tight text-[#292824] sm:text-4xl"
            >
              Our Location
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5E5B53] sm:text-base">
              Visit Adhi Annam Coir Comforts and connect with our team.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Location Details */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E4D6C2] bg-white p-6 shadow-sm sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#292824] text-[#D3B58B]">
                  <MapPin size={24} />
                </div>
                <h3
                  style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                  className="mt-5 text-2xl text-[#292824]"
                >
                  Pollachi Unit
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5E5B53]">
                  Situated in the heart of India&apos;s primary coconut belt, our Pollachi manufacturing
                  facility has direct access to top-grade organic coconut husks and seamless logistical
                  connectivity to Cochin and Tuticorin international seaports.
                </p>
                <div className="mt-6 rounded-xl border border-[#E4D6C2] bg-[#FAF6F0] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A95332]">
                    Official Verified Address
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-[#292824]">
                    {COMPANY_INFO.address}
                  </p>
                </div>
                <ul className="mt-6 space-y-2.5 text-xs text-[#5E5B53] sm:text-sm">
                  {[
                    'Near STC College, Udumalai Road',
                    '~45 km from Coimbatore International Airport (CJB)',
                    'Direct highway and port container haulage routes',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-[#A95332]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[#E4D6C2] pt-4">
                <a
                  href={COMPANY_INFO.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#292824] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A95332]"
                >
                  <MapPin size={16} />
                  <span>Open in Google Maps</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="h-[420px] overflow-hidden rounded-2xl border border-[#E4D6C2] bg-[#FAF6F0] shadow-md lg:col-span-7"
            >
              <iframe
                title="Adhi Annam Coir Comforts Pvt. Ltd. Official Facility Location"
                src={COMPANY_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )

  if (renderLayout) {
    return (
      <>
        <Navbar />
        {pageContent}
        <WhatsAppFloat />
        <BackToTop />
        <Footer />
      </>
    )
  }

  return pageContent
}
