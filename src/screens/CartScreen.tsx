import { motion } from 'motion/react';
import { Heart, Trash2, Minus, Plus, Lock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SAMPLE_PRODUCTS } from '../constants';
import { useTranslation } from '../hooks/useTranslation';

export default function CartScreen() {
  const { t } = useTranslation();
  const cartItems = [
    { ...SAMPLE_PRODUCTS[0], quantity: 1 },
    { ...SAMPLE_PRODUCTS[1], quantity: 1 },
    { ...SAMPLE_PRODUCTS[2], quantity: 2 },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + (item.discountPrice || item.price) * item.quantity, 0);
  const tax = 42.50;
  const total = subtotal + tax;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-8 px-6 max-w-5xl mx-auto"
    >
      {/* Page Header */}
      <section className="mb-10">
        <h2 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface mb-2">{t('myShoppingBag')}</h2>
        <p className="text-zinc-500 font-medium">{t('cartItemsCount').replace('{count}', cartItems.length.toString())}</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Product List Section */}
        <div className="lg:col-span-7 space-y-6">
          {cartItems.map((item) => (
            <div key={item.id} className="group relative flex gap-6 p-4 bg-white rounded-xl transition-all duration-300 hover:shadow-lg">
              <div className="w-32 h-40 flex-shrink-0 bg-zinc-100 rounded-lg overflow-hidden">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
              </div>
              <div className="flex flex-col justify-between flex-grow">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[0.6875rem] font-semibold tracking-widest text-zinc-400 uppercase font-label block mb-1">
                      {t(item.category as any) || item.category}
                    </span>
                    <h3 className="text-lg font-bold font-headline leading-tight">{item.name}</h3>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button className="text-zinc-400 hover:text-rose-600 transition-colors">
                      <Heart size={20} />
                    </button>
                    <button className="text-zinc-400 hover:text-rose-600 transition-colors">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-end mt-4">
                  <div className="bg-zinc-100 px-3 py-1.5 rounded-full flex items-center gap-4">
                    <button className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-zinc-200 transition-colors active:scale-90">
                      <Minus size={18} />
                    </button>
                    <span className="font-bold text-sm">{item.quantity}</span>
                    <button className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-zinc-200 transition-colors active:scale-90">
                      <Plus size={18} />
                    </button>
                  </div>
                  <p className="text-xl font-extrabold font-headline">৳{(item.discountPrice || item.price) * item.quantity}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5">
          <div className="bg-zinc-100 rounded-xl p-8 sticky top-28 shadow-sm">
            <h3 className="text-2xl font-extrabold font-headline mb-8">{t('summary')}</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center text-zinc-600 font-medium">
                <span>{t('subtotal')}</span>
                <span>৳{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-zinc-600 font-medium">
                <span>{t('shipping')}</span>
                <span className="text-emerald-700 font-bold">{t('calculatedAtCheckout')}</span>
              </div>
              <div className="flex justify-between items-center text-zinc-600 font-medium">
                <span>{t('taxEstimations')}</span>
                <span>৳{tax.toLocaleString()}</span>
              </div>
            </div>
            
            <div className="h-[1px] bg-zinc-200 mb-8"></div>
            
            <div className="flex justify-between items-end mb-10">
              <span className="text-zinc-500 font-bold uppercase tracking-widest text-[11px] mb-1">{t('totalEstimated')}</span>
              <span className="text-3xl font-extrabold font-headline tracking-tighter">৳{total.toLocaleString()}</span>
            </div>
            
            <Link
              to="/checkout"
              className="w-full py-5 bg-gradient-to-tr from-emerald-700 to-emerald-500 text-white font-headline font-bold text-lg rounded-full shadow-[0_32px_64px_-15px_rgba(13,99,27,0.3)] transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
            >
              {t('proceedToCheckout')}
              <ArrowRight size={20} />
            </Link>
            
            <div className="mt-8 flex items-center gap-3 justify-center text-zinc-400">
              <Lock size={14} />
              <p className="text-xs font-medium uppercase tracking-widest">{t('securePayment')}</p>
            </div>
          </div>

          <div className="mt-6 bg-emerald-100 text-emerald-900 p-6 rounded-xl flex items-center justify-between">
            <div>
              <p className="font-bold text-sm">{t('addPersonalizedNote')}</p>
              <p className="text-xs opacity-80">{t('freeWithMembership')}</p>
            </div>
            <button className="bg-white/30 backdrop-blur-md px-4 py-2 rounded-full font-bold text-xs hover:bg-white/50 transition-colors">
              {t('addGiftWrap')}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
