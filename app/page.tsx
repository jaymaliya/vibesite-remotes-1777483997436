'use client';
import { useRouter } from 'next/navigation';

const products = [
  {
    id: 'ac-remote-universal',
    name: 'Universal AC Remote',
    subtitle: 'Works with 2000+ AC Models',
    price: 599,
    originalPrice: 999,
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80',
    specs: ['Compatible with all major brands', 'Auto-detect mode', '10m range', '2 AAA batteries included'],
    badge: 'Best Seller',
  },
  {
    id: 'ac-remote-smart',
    name: 'Smart AC Remote',
    subtitle: 'LCD Display + Timer Function',
    price: 899,
    originalPrice: 1499,
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80',
    specs: ['LCD backlit display', '24-hour timer', 'Sleep mode', 'Energy save function'],
    badge: 'Popular',
  },
  {
    id: 'ac-remote-pro',
    name: 'Pro AC Remote',
    subtitle: 'Multi-Brand + Memory Function',
    price: 1199,
    originalPrice: 1999,
    image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80',
    specs: ['Stores 3 AC profiles', 'Turbo cool mode', 'Child lock', '15m extended range'],
    badge: 'Premium',
  },
];

const brands = ['Samsung', 'LG', 'Daikin', 'Voltas', 'Hitachi', 'Blue Star', 'Panasonic', 'Carrier'];

export default function HomePage() {
  const router = useRouter();

  const handleBuyNow = (product: typeof products[0]) => {
    const params = new URLSearchParams({
      productId: product.id,
      productName: product.name,
      price: product.price.toString(),
    });
    router.push(`/checkout?${params.toString()}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-white border-b border-brand-border">
        <div className="max-w-content mx-auto section-padding py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-brand-muted uppercase mb-4">AC Remote Controls</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight text-brand-primary mb-6">
              Control your comfort.
              <br />
              <span className="text-gray-400">Simply.</span>
            </h1>
            <p className="text-lg text-brand-muted leading-relaxed mb-8 max-w-xl">
              Universal AC remotes compatible with all major brands. Replace your lost or broken remote in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#products" className="btn-primary text-center">Shop Now</a>
              <a href="#compatibility" className="btn-outline text-center">Check Compatibility</a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-brand-light border-b border-brand-border">
        <div className="max-w-content mx-auto section-padding py-5">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-brand-muted">
            {['Free Shipping above ₹499', 'COD Available', '30-Day Returns', '1 Year Warranty'].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-brand-accent rounded-full" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20">
        <div className="max-w-content mx-auto section-padding">
          <div className="mb-12">
            <p className="text-xs font-medium tracking-widest text-brand-muted uppercase mb-2">Our Products</p>
            <h2 className="text-3xl font-semibold text-brand-primary">Choose Your Remote</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="product-card group">
                <div className="relative overflow-hidden bg-brand-light aspect-square">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-brand-primary text-white text-xs font-medium px-2.5 py-1">
                    {product.badge}
                  </span>
                </div>
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-base font-semibold text-brand-primary mb-1">{product.name}</h3>
                    <p className="text-sm text-brand-muted">{product.subtitle}</p>
                  </div>
                  <ul className="space-y-1.5 mb-6">
                    {product.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 mt-0.5 text-brand-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {spec}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="text-xl font-semibold text-brand-primary">₹{product.price}</span>
                      <span className="text-sm text-brand-muted line-through ml-2">₹{product.originalPrice}</span>
                    </div>
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1">
                      {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                    </span>
                  </div>
                  <button
                    onClick={() => handleBuyNow(product)}
                    className="btn-primary w-full mt-4 text-center"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compatibility */}
      <section id="compatibility" className="py-20 bg-brand-light border-y border-brand-border">
        <div className="max-w-content mx-auto section-padding">
          <div className="mb-10">
            <p className="text-xs font-medium tracking-widest text-brand-muted uppercase mb-2">Compatibility</p>
            <h2 className="text-3xl font-semibold text-brand-primary">Works with every major brand</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {brands.map((brand) => (
              <span key={brand} className="border border-brand-border bg-white px-5 py-2.5 text-sm font-medium text-brand-primary">
                {brand}
              </span>
            ))}
            <span className="border border-dashed border-brand-border bg-white px-5 py-2.5 text-sm text-brand-muted">
              +2000 more models
            </span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-content mx-auto section-padding">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Instant Setup', desc: 'Auto-detect technology pairs with your AC in under 60 seconds. No manual code entry required.' },
              { title: 'Built to Last', desc: 'Durable ABS body, responsive buttons, and reliable IR signal rated for 100,000+ presses.' },
              { title: 'All Functions', desc: 'Cool, heat, fan, dry modes. Temperature, timer, sleep — all original functions preserved.' },
            ].map((f) => (
              <div key={f.title} className="border-t-2 border-brand-primary pt-6">
                <h3 className="text-base font-semibold text-brand-primary mb-3">{f.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-20 bg-brand-primary">
        <div className="max-w-content mx-auto section-padding text-center">
          <h2 className="text-3xl font-semibold text-white mb-4">Lost your AC remote?</h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">Get a replacement delivered to your door. Order now and we'll ship the same day.</p>
          <a href="#products" className="inline-block bg-white text-brand-primary px-8 py-3 text-sm font-medium tracking-wide hover:bg-gray-100 transition-colors">
            Shop Now
          </a>
        </div>
      </section>
    </div>
  );
}
