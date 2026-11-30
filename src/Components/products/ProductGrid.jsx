import ProductCard from './ProductCard'

export default function ProductGrid({ products = [], onEnquire, emptyMessage = 'No products found.' }) {
  if (!products || products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#E4D6C2] bg-[#FAF6F0] p-12 text-center">
        <p className="text-base font-medium text-[#5E5B53]">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id || product.slug} product={product} onEnquire={onEnquire} />
      ))}
    </div>
  )
}
