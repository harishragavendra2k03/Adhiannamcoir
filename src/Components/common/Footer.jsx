import { Globe2, Mail, MapPin, Phone } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Trade Shows', to: '/tradeShows' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

const productLinks = [
  { label: 'Coir Packaging', to: '/products/coir-packaging' },
  { label: 'Coir Filtration', to: '/products/coir-filtration' },
  { label: 'Coir Interior Panels', to: '/products/coir-interior-panels' },
  { label: 'Coir Horticulture', to: '/products/coir-horticulture' },
  { label: 'Coir Mattresses', to: '/products/coir-mattresses' },
  { label: 'Coir Erosion Control', to: '/products/coir-erosion-control' },
]

const WhatsAppIcon = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2C6.58 2 2.14 6.43 2.14 11.89c0 1.75.46 3.45 1.34 4.95L2.05 22l5.3-1.39c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.9-4.43 9.9-9.89C22 6.47 17.5 2 12.04 2zm5.77 14.14c-.24.68-1.39 1.3-1.92 1.39-.5.08-1.13.12-1.83-.1-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-3 0-1.42.74-2.12 1-2.42.26-.29.57-.37.76-.37h.55c.17 0 .41-.06.64.49.24.57.83 2 .9 2.14.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.37-.44.5-.15.15-.3.31-.13.6.17.29.76 1.26 1.63 2.05 1.12.99 2.05 1.3 2.34 1.45.29.15.46.12.63-.07.17-.2.73-.85.93-1.14.2-.3.39-.25.66-.15.27.1 1.7.8 1.99.94.29.15.49.22.56.34.07.13.07.71-.17 1.38z" />
  </svg>
)

const GMAIL_COMPOSE_URL =
  'https://mail.google.com/mail/?view=cm&fs=1&to=hello@adhiannamcoir.com&su=Business%20Enquiry%20-%20Adhi%20Annam%20Coir%20Comforts'

const brandActionLinks = [
  {
    label: 'Official Website',
    href: 'https://www.adhiannamcoir.com',
    Icon: Globe2,
    isExternal: true,
  },
  {
    label: 'Email Us (Gmail Compose)',
    href: GMAIL_COMPOSE_URL,
    Icon: Mail,
    isExternal: true,
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/919566294433?text=Hello%20Adhi%20Annam%20Coir%20Comforts%2C%20I%20would%20like%20to%20know%20more%20about%20your%20products.',
    Icon: WhatsAppIcon,
    isExternal: true,
  },
]

const Footer = () => {
  const { pathname } = useLocation()
  const currentYear = new Date().getFullYear()

  const handleLogoClick = () => {
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }
  
  return (
    <footer className="bg-[#292824] text-[#F5EFE5] border-t border-[#A95332]/20">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 xl:grid-cols-4 xl:gap-10">
          {/* Company Info */}
          <section aria-labelledby="footer-company">
            <h2 id="footer-company" className="sr-only">
              Company
            </h2>
            <Link
              to="/"
              onClick={handleLogoClick}
              aria-label="Adhi Annam Coir Comforts home"
              className="inline-flex rounded-xl bg-white px-3.5 py-2 border border-[#D3B58B]/40 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <img
                src="/New%20Logo%20updated%20design%20(23_01_2025).avif"
                alt="Adhi Annam Coir Comforts Pvt. Ltd."
                className="h-11 w-44 object-contain object-left"
              />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#F5EFE5]/75">
              Premium natural-fibre coir solutions engineered for global industry, sustainable horticulture, protective packaging, and eco living.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {brandActionLinks.map(({ label, href, Icon, isExternal }) => (
                <a
                  key={label}
                  href={href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  title={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D3B58B]/30 bg-[#292824] text-[#D3B58B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A95332] hover:bg-[#A95332] hover:text-white"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>

          {/* Quick Links */}
          <section aria-labelledby="footer-quick-links">
            <h2
              id="footer-quick-links"
              className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D3B58B]"
            >
              Quick Navigation
            </h2>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#F5EFE5]/75 transition-colors duration-200 hover:text-[#A95332]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Product Categories */}
          <section aria-labelledby="footer-product-categories">
            <h2
              id="footer-product-categories"
              className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D3B58B]"
            >
              Export Solutions
            </h2>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#F5EFE5]/75 transition-colors duration-200 hover:text-[#A95332]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* Contact Details */}
          <section aria-labelledby="footer-contact">
            <h2
              id="footer-contact"
              className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D3B58B]"
            >
              Global Export Desk
            </h2>
            <ul className="space-y-4 text-sm leading-6 text-[#F5EFE5]/75">
              <li className="flex items-start gap-3">
                <MapPin
                  size={18}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[#A95332]"
                />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Adhi+Annam+Coir+Comforts+Pvt+Ltd+2%2F154-1+Unjavelampatti+Udumalai+Road+Pollachi+Coimbatore+642003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-[#D3B58B]"
                >
                  Adhi Annam Coir Comforts Pvt Ltd., 2/154-1, Unjavelampatti Udumalai Road, Pollachi, Coimbatore - 642003, India
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  size={18}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[#A95332]"
                />
                <a
                  href={GMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Compose email to hello@adhiannamcoir.com on Gmail"
                  className="transition-colors duration-200 hover:text-[#D3B58B]"
                >
                  hello@adhiannamcoir.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  size={18}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[#A95332]"
                />
                <a
                  href="tel:+919566294433"
                  className="transition-colors duration-200 hover:text-[#D3B58B]"
                >
                  +91 95662 94433
                </a>
              </li>
            </ul>
          </section>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 border-t border-[#F5EFE5]/10 pt-6 text-xs text-[#F5EFE5]/50">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {currentYear} Adhi Annam Coir Comforts Pvt. Ltd. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 items-center">
              <Link
                to="/contact"
                className="transition-colors duration-200 hover:text-[#D3B58B]"
              >
                Enquire Bulk Order
              </Link>
              <Link
                to="/products"
                className="transition-colors duration-200 hover:text-[#D3B58B]"
              >
                Export Catalog
              </Link>
              <span className="text-[#D3B58B]/80 font-medium">ISO 9001:2015 &amp; 14001:2015 Certified</span>
            </div>
          </div>

          {/* Legal Links */}
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#F5EFE5]/5 pt-3">
            <Link
              to="/privacy-policy"
              className="transition-colors duration-200 hover:text-[#D3B58B]"
            >
              Privacy Policy
            </Link>
            <span className="text-[#F5EFE5]/20">|</span>
            <Link
              to="/terms-and-conditions"
              className="transition-colors duration-200 hover:text-[#D3B58B]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
