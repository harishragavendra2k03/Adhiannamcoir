import { ChevronRight, Home } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#F5EFE5]/80">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D3B58B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D3B58B]"
      >
        <Home size={13} />
        <span>Home</span>
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <div key={item.label || index} className="flex items-center space-x-2">
            <ChevronRight size={12} className="text-[#D3B58B]/80" />
            {isLast || !item.to ? (
              <span className="font-semibold text-[#D3B58B]">{item.label}</span>
            ) : (
              <Link
                to={item.to}
                className="transition-colors hover:text-[#D3B58B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D3B58B]"
              >
                {item.label}
              </Link>
            )}
          </div>
        )
      })}
    </nav>
  )
}
