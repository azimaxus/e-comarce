import { motion } from 'motion/react';
import { ArrowLeft, MapPin, ShoppingBag, ChevronDown, Wallet, Banknote, ShieldCheck, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SAMPLE_PRODUCTS } from '../constants';
import { cn } from '../lib/utils';
import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';

export default function CheckoutScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [paymentMethod, setPaymentMethod] = useState('nagad');

  const total = 12450;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-surface text-on-surface antialiased pb-32"
    >
      {/* Top Nav */}
      <nav className="fixed top-0 w-full z-50 bg-emerald-50/80 dark:bg-zinc-950/80 backdrop-blur-xl shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)] flex items-center justify-between px-6 h-16 w-full">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="flex items-center justify-center p-2 text-emerald-800 dark:text-emerald-400 active:scale-95 duration-200">
            <ArrowLeft size={24} />
          </button>
          <span className="text-xl font-extrabold tracking-tighter text-emerald-900 dark:text-emerald-100 font-headline">{t('appName')}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">{t('secureCheckout')}</span>
        </div>
      </nav>

      <main className="mt-24 max-w-2xl mx-auto px-6 space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">{t('finalizeOrder')}</h1>
          <p className="text-zinc-500 text-sm">{t('finalizeOrderDesc')}</p>
        </header>

        {/* Delivery Address */}
        <section className="bg-white rounded-xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.02)] transition-all hover:shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MapPin className="text-emerald-700 fill-emerald-700" size={20} />
              <h2 className="text-lg font-bold tracking-tight">{t('deliveryAddress')}</h2>
            </div>
            <button className="text-emerald-700 font-bold text-sm px-4 py-1.5 rounded-full hover:bg-emerald-50 transition-colors">{t('edit')}</button>
          </div>
          <div className="space-y-1">
            <p className="font-bold text-on-surface">Jane Doe</p>
            <p className="text-zinc-500 text-sm leading-relaxed">House 24, Road 7, Block C<br />Banani, Dhaka 1213, Bangladesh</p>
            <p className="text-zinc-500 text-sm">+880 1712 345678</p>
          </div>
        </section>

        {/* Order Summary */}
        <section className="bg-zinc-100 rounded-xl overflow-hidden">
          <div className="p-6 flex items-center justify-between cursor-pointer group">
            <div className="flex items-center gap-2">
              <ShoppingBag className="text-zinc-500" size={20} />
              <h2 className="text-lg font-bold tracking-tight">{t('orderSummary')}</h2>
              <span className="ml-2 text-xs font-bold bg-zinc-200 px-2 py-0.5 rounded text-zinc-600">3 {t('items')}</span>
            </div>
            <ChevronDown className="text-zinc-400 transition-transform group-hover:translate-y-0.5" size={20} />
          </div>
          <div className="px-6 pb-6 pt-2 border-t border-zinc-200/50">
            <div className="flex justify-between items-center text-sm font-medium">
              <div className="flex -space-x-3">
                {SAMPLE_PRODUCTS.slice(0, 2).map((p, i) => (
                  <div key={i} className="w-10 h-10 rounded-lg bg-white border-2 border-zinc-100 overflow-hidden">
                    <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-lg bg-zinc-200 border-2 border-zinc-100 flex items-center justify-center text-[10px] font-bold">
                  +1
                </div>
              </div>
              <div className="text-right">
                <p className="text-zinc-500 text-xs">{t('totalAmount')}</p>
                <p className="text-xl font-extrabold text-emerald-700">৳ {total.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Wallet className="text-emerald-700" size={20} />
            <h2 className="text-lg font-bold tracking-tight">{t('paymentMethod')}</h2>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {[
              { id: 'nagad', name: t('nagadWallet'), desc: t('nagadDesc'), color: '#f15a22' },
              { id: 'bkash', name: t('bkashPayment'), desc: t('bkashDesc'), color: '#e2136e' },
              { id: 'cod', name: t('cashOnDelivery'), desc: t('codDesc'), icon: Banknote },
            ].map((method) => (
              <label
                key={method.id}
                className={cn(
                  "relative flex items-center p-5 rounded-xl cursor-pointer transition-all border-2",
                  paymentMethod === method.id 
                    ? "bg-white border-emerald-600 ring-4 ring-emerald-600/5" 
                    : "bg-zinc-50 border-transparent hover:bg-zinc-100"
                )}
              >
                <input
                  type="radio"
                  name="payment"
                  className="hidden"
                  checked={paymentMethod === method.id}
                  onChange={() => setPaymentMethod(method.id)}
                />
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center",
                      method.id === 'cod' ? "bg-emerald-100 text-emerald-800" : "bg-zinc-100"
                    )}>
                      {method.icon ? <method.icon size={24} /> : (
                        <span className="font-black italic text-lg tracking-tighter" style={{ color: method.color }}>
                          {method.name.split(' ')[0]}
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-on-surface">{method.name}</p>
                      <p className="text-xs text-zinc-500">{method.desc}</p>
                    </div>
                  </div>
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                    paymentMethod === method.id ? "border-emerald-600 bg-emerald-600" : "border-zinc-300"
                  )}>
                    {paymentMethod === method.id && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </section>

        <div className="flex items-center justify-center gap-3 py-4 opacity-60">
          <ShieldCheck size={16} />
          <p className="text-[10px] uppercase font-bold tracking-[0.2em] font-label">{t('sslSecure')}</p>
        </div>
      </main>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 w-full p-6 z-50">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white/80 dark:bg-zinc-950/85 backdrop-blur-xl p-4 rounded-3xl shadow-[0_-32px_64px_-10px_rgba(0,0,0,0.08)] flex items-center justify-between">
            <div className="pl-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{t('totalToPay')}</p>
              <p className="text-2xl font-black text-on-surface">৳ {total.toLocaleString()}</p>
            </div>
            <button 
              onClick={() => navigate('/tracking/123')}
              className="bg-gradient-to-tr from-emerald-700 to-emerald-500 text-white px-10 py-4 rounded-full font-bold text-sm tracking-tight shadow-xl shadow-emerald-900/20 active:scale-95 transition-all duration-300 flex items-center gap-2"
            >
              {t('placeOrder')}
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
