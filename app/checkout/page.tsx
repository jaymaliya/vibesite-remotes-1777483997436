'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open(): void };
  }
}

function CheckoutForm() {
  const searchParams = useSearchParams();
  const productName = searchParams.get('productName') || 'AC Remote';
  const price = parseInt(searchParams.get('price') || '599', 10);

  const [form, setForm] = useState({ name: '', phone: '', address: '', pincode: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => setScriptLoaded(true);
    document.body.appendChild(script);
    return () => { document.body.removeChild(script); };
  }, []);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit mobile number';
    if (!form.address.trim()) e.address = 'Address is required';
    if (!/^\d{6}$/.test(form.pincode)) e.pincode = 'Enter a valid 6-digit pincode';
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: '' }));
  };

  const handlePayment = async () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    if (!scriptLoaded) { alert('Payment SDK loading. Please wait.'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: price, productName }),
      });
      const data = await res.json();
      if (!data.orderId) throw new Error('Order creation failed');

      const options = {
        key: data.keyId,
        amount: price * 100,
        currency: 'INR',
        name: 'Remotes',
        description: productName,
        order_id: data.orderId,
        prefill: { name: form.name, contact: form.phone },
        notes: { address: form.address, pincode: form.pincode },
        theme: { color: '#111111' },
        handler: () => {
          window.location.href = '/?order=success';
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      alert('Payment initialization failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const shippingFee = price >= 499 ? 0 : 49;
  const total = price + shippingFee;

  return (
    <div className="min-h-screen bg-brand-light">
      <div className="max-w-4xl mx-auto section-padding py-12">
        <div className="mb-8">
          <a href="/" className="text-sm text-brand-muted hover:text-brand-primary transition-colors flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to store
          </a>
          <h1 className="text-2xl font-semibold text-brand-primary mt-4">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3 bg-white border border-brand-border p-6 sm:p-8">
            <h2 className="text-base font-semibold text-brand-primary mb-6 pb-4 border-b border-brand-border">Delivery Information</h2>
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-medium text-brand-muted uppercase tracking-wide mb-1.5">Full Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={`w-full border ${errors.name ? 'border-red-400' : 'border-brand-border'} px-4 py-3 text-sm text-brand-primary outline-none focus:border-brand-primary transition-colors bg-white`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-brand-muted uppercase tracking-wide mb-1.5">Mobile Number</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  maxLength={10}
                  className={`w-full border ${errors.phone ? 'border-red-400' : 'border-brand-border'} px-4 py-3 text-sm text-brand-primary outline-none focus:border-brand-primary transition-colors bg-white`}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-brand-muted uppercase tracking-wide mb-1.5">Delivery Address</label>
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="House/flat number, street, area, city"
                  rows={3}
                  className={`w-full border ${errors.address ? 'border-red-400' : 'border-brand-border'} px-4 py-3 text-sm text-brand-primary outline-none focus:border-brand-primary transition-colors bg-white resize-none`}
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-brand-muted uppercase tracking-wide mb-1.5">Pincode</label>
                <input
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  placeholder="6-digit pincode"
                  maxLength={6}
                  className={`w-full border ${errors.pincode ? 'border-red-400' : 'border-brand-border'} px-4 py-3 text-sm text-brand-primary outline-none focus:border-brand-primary transition-colors bg-white`}
                />
                {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-brand-border p-6">
              <h2 className="text-base font-semibold text-brand-primary mb-5 pb-4 border-b border-brand-border">Order Summary</h2>
              <div className="flex items-start gap-4 mb-5 pb-5 border-b border-brand-border">
                <div className="w-16 h-16 bg-brand-light flex-shrink-0 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=200&q=80"
                    alt={productName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-brand-primary">{productName}</p>
                  <p className="text-xs text-brand-muted mt-1">Qty: 1</p>
                </div>
              </div>
              <div className="space-y-2.5 text-sm mb-5">
                <div className="flex justify-between">
                  <span className="text-brand-muted">Subtotal</span>
                  <span className="text-brand-primary">₹{price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Shipping</span>
                  <span className={shippingFee === 0 ? 'text-green-600 font-medium' : 'text-brand-primary'}>
                    {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                  </span>
                </div>
              </div>
              <div className="flex justify-between text-sm font-semibold pt-4 border-t border-brand-border mb-6">
                <span className="text-brand-primary">Total</span>
                <span className="text-brand-primary text-base">₹{total}</span>
              </div>
              <button
                onClick={handlePayment}
                disabled={loading}
                className="w-full bg-brand-primary text-white py-3.5 text-sm font-medium tracking-wide hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing...' : `Pay ₹${total}`}
              </button>
              <div className="mt-4 flex items-center justify-center gap-2">
                <svg className="w-4 h-4 text-brand-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <p className="text-xs text-brand-muted">Secured by Razorpay</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-brand-muted">Loading...</div>}>
      <CheckoutForm />
    </Suspense>
  );
}
