import { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const navigationLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Trade Shows', to: '/tradeShows' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

const products = [
  { label: 'Coir Packaging', to: '/products/coir-packaging' },
  { label: 'Coir Filtration', to: '/products/coir-filtration' },
  { label: 'Coir Interior Panels', to: '/products/coir-interior-panels' },
  { label: 'Coir Scrubbers', to: '/products/coir-scrubbers' },
  { label: 'Coir Horticulture', to: '/products/coir-horticulture' },
  { label: 'Coir Rolls & Sheets', to: '/products/coir-rolls-and-sheets' },
  { label: 'Coir Erosion Control', to: '/products/coir-erosion-control' },
  { label: 'Coir Mattresses', to: '/products/coir-mattresses' },
  { label: 'Coir Corporate Gifts', to: '/products/coir-corporate-gifts' },
]

const Navbar = () => {
  const { pathname } = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProductsOpen, setIsProductsOpen] = useState(false)
  const [hasLogoError, setHasLogoError] = useState(false)

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 15)

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })

    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  const closeMenus = () => {
    setIsMobileMenuOpen(false)
    setIsProductsOpen(false)
  }

  
  const handleLogoClick = () => {
    closeMenus()
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }
  

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full border-b transition-all duration-300 ease-in-out bg-[#F5EFE5]/95 backdrop-blur-md ${
        isScrolled
          ? 'border-[#D3B58B]/30 shadow-[0_8px_24px_rgba(41,40,36,0.08)] py-2'
          : 'border-[#E4D6C2]/60 shadow-[0_2px_12px_rgba(41,40,36,0.04)] py-3'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={handleLogoClick}
          aria-label="Adhi Annam Coir Comforts home"
          className={`flex shrink-0 items-center rounded-lg bg-white/95 px-3 py-1 border border-[#E4D6C2]/70 shadow-sm transition-all duration-300 hover:border-[#A95332]/40 ${
            isScrolled ? 'h-11' : 'h-13'
          }`}
        >
          {hasLogoError ? (
            <span
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="text-xl font-bold tracking-[0.08em] text-[#292824]"
            >
              ADHI <span className="text-[#A95332]">ANNAM</span>
            </span>
          ) : (
            <img
              src="/New%20Logo%20updated%20design%20(23_01_2025).avif"
              alt="Adhi Annam Coir Comforts"
              onError={() => setHasLogoError(true)}
              className="h-full w-44 object-contain object-left"
            />
          )}
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 xl:flex 2xl:gap-8">
          {navigationLinks.slice(0, 2).map((link) => {
            const isActive = pathname === link.to
            return (
              <Link
                key={link.label}
                to={link.to}
                className={`relative whitespace-nowrap text-sm font-medium transition-colors duration-200 py-1 ${
                  isActive
                    ? 'text-[#A95332] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#A95332]'
                    : 'text-[#292824] hover:text-[#A95332]'
                }`}
              >
                {link.label}
              </Link>
            )
          })}

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIsProductsOpen(true)}
            onMouseLeave={() => setIsProductsOpen(false)}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={isProductsOpen}
              aria-controls="desktop-products-menu"
              onClick={() => setIsProductsOpen((isOpen) => !isOpen)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') setIsProductsOpen(false)
              }}
              className={`flex items-center gap-1.5 whitespace-nowrap text-sm font-medium transition-colors duration-200 py-1 ${
                pathname.startsWith('/products')
                  ? 'text-[#A95332] font-semibold'
                  : 'text-[#292824] hover:text-[#A95332]'
              }`}
            >
              Products
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={`transition-transform duration-200 text-[#A95332] ${
                  isProductsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isProductsOpen && (
              <div
                id="desktop-products-menu"
                className="absolute left-1/2 top-full z-50 grid w-[36rem] -translate-x-1/2 grid-cols-2 gap-1.5 rounded-2xl border border-[#D3B58B]/40 bg-white p-3.5 shadow-[0_16px_36px_rgba(41,40,36,0.14)]"
              >
                {products.map((product) => {
                  const isCurrent = pathname === product.to
                  return (
                    <Link
                      key={product.label}
                      to={product.to}
                      onClick={() => setIsProductsOpen(false)}
                      className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-150 ${
                        isCurrent
                          ? 'bg-[#F5EFE5] text-[#A95332] font-semibold'
                          : 'text-[#292824] hover:bg-[#FAF6F0] hover:text-[#A95332]'
                      }`}
                    >
                      {product.label}
                    </Link>
                  )
                })}
                <div className="col-span-2 mt-2 border-t border-[#E4D6C2] pt-2 px-2 text-right">
                  <Link
                    to="/products"
                    onClick={() => setIsProductsOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#A95332] hover:text-[#8C4024]"
                  >
                    View All Categories &rarr;
                  </Link>
                </div>
              </div>
            )}
          </div>

          {navigationLinks.slice(2).map((link) => {
            const isActive = pathname === link.to
            return (
              <Link
                key={link.label}
                to={link.to}
                className={`relative whitespace-nowrap text-sm font-medium transition-colors duration-200 py-1 ${
                  isActive
                    ? 'text-[#A95332] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#A95332]'
                    : 'text-[#292824] hover:text-[#A95332]'
                }`}
              >
                {link.label}
              </Link>
            )
          })}

          {/* Primary CTA */}
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#A95332] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#8C4024] hover:shadow-md hover:-translate-y-0.5"
          >
            <span>Get a Quote</span>
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
          className="rounded-xl p-2.5 text-[#292824] transition-colors hover:bg-[#E4D6C2]/60 xl:hidden border border-[#E4D6C2]"
        >
          {isMobileMenuOpen ? (
            <X size={24} aria-hidden="true" className="text-[#A95332]" />
          ) : (
            <Menu size={24} aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="absolute left-0 right-0 top-full max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-[#D3B58B]/30 bg-[#F5EFE5] px-6 pb-8 pt-4 shadow-2xl xl:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navigationLinks.slice(0, 2).map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={closeMenus}
                className="border-b border-[#E4D6C2] py-3.5 text-sm font-medium text-[#292824] transition-colors hover:text-[#A95332]"
              >
                {link.label}
              </Link>
            ))}

            <div className="border-b border-[#E4D6C2]">
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={isProductsOpen}
                aria-controls="mobile-products-menu"
                onClick={() => setIsProductsOpen((isOpen) => !isOpen)}
                className="flex w-full items-center justify-between py-3.5 text-left text-sm font-medium text-[#292824] transition-colors hover:text-[#A95332]"
              >
                <span>Products</span>
                <ChevronDown
                  size={17}
                  aria-hidden="true"
                  className={`transition-transform duration-200 text-[#A95332] ${
                    isProductsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isProductsOpen && (
                <div id="mobile-products-menu" className="grid grid-cols-1 gap-1 pb-3 pl-3">
                  {products.map((product) => (
                    <Link
                      key={product.label}
                      to={product.to}
                      onClick={closeMenus}
                      className="py-2 text-sm text-[#5E5B53] transition-colors hover:text-[#A95332]"
                    >
                      {product.label}
                    </Link>
                  ))}
                  <Link
                    to="/products"
                    onClick={closeMenus}
                    className="pt-2 text-xs font-semibold text-[#A95332]"
                  >
                    View All Categories &rarr;
                  </Link>
                </div>
              )}
            </div>

            {navigationLinks.slice(2).map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={closeMenus}
                className="border-b border-[#E4D6C2] py-3.5 text-sm font-medium text-[#292824] transition-colors hover:text-[#A95332]"
              >
                {link.label}
              </Link>
            ))}

            <Link
              to="/contact"
              onClick={closeMenus}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#A95332] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#8C4024]"
            >
              <span>Get a Quote</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
