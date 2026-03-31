import { motion } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Search, Star, Truck, ChevronRight, ShoppingBag, Heart } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../constants';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { useTranslation } from '../hooks/useTranslation';

export default function ProductDetailsScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const product = SAMPLE_PRODUCTS.find((p) => p.id === id) || SAMPLE_PRODUCTS[0];
  const [selectedSize, setSelectedSize] = useState('US 8');
  const [selectedColor, setSelectedColor] = useState('red');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-surface font-body text-on-surface antialiased"
    >
      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 bg-emerald-50/80 dark:bg-zinc-950/80 backdrop-blur-xl flex items-center justify-between px-6 h-16 w-full shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)]">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="active:scale-95 duration-200 text-emerald-800 dark:text-emerald-400 p-2 hover:bg-emerald-100/50 dark:hover:bg-zinc-800/50 transition-colors rounded-full"
          >
            <ArrowLeft size={24} />
          </button>
          <span className="text-xl font-extrabold tracking-tighter text-emerald-900 dark:text-emerald-100 font-headline">{t('appName')}</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="active:scale-95 duration-200 text-emerald-800 dark:text-emerald-400 p-2 hover:bg-emerald-100/50 dark:hover:bg-zinc-800/50 transition-colors rounded-full">
            <Search size={24} />
          </button>
          <button className="active:scale-95 duration-200 text-emerald-800 dark:text-emerald-400 p-2 hover:bg-emerald-100/50 dark:hover:bg-zinc-800/50 transition-colors rounded-full">
            <Share2 size={24} />
          </button>
        </div>
      </header>

      <main className="pt-16 pb-32 max-w-screen-xl mx-auto px-4 md:px-8">
        <section className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Gallery */}
          <div className="md:col-span-7 flex flex-col gap-4">
            <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-zinc-100">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-rose-600 text-white px-3 py-1 rounded-full text-xs font-bold font-label tracking-widest uppercase">
                  {t('limitedEdition')}
                </span>
              </div>
            </div>
            <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
              {product.images.map((img, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border-2",
                    i === 0 ? "border-emerald-600" : "border-transparent grayscale hover:grayscale-0"
                  )}
                >
                  <img src={img} alt="Detail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="md:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="font-label text-xs uppercase tracking-widest text-zinc-400">{t('collection2024')}</span>
                <div className="h-1 w-1 rounded-full bg-zinc-200"></div>
                <div className="flex items-center text-emerald-700">
                  <Star size={14} className="fill-emerald-700" />
                  <span className="font-label text-sm font-bold ml-1">{product.rating}</span>
                  <span className="text-zinc-400 text-xs ml-1">({product.reviewsCount} {t('reviews')})</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-headline font-extrabold tracking-tight text-on-surface">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-4">
                <span className="text-3xl font-headline font-bold text-emerald-700">৳{product.discountPrice || product.price}</span>
                {product.discountPrice && (
                  <span className="text-xl font-headline text-zinc-400 line-through">৳{product.price}</span>
                )}
                {product.discountPrice && (
                  <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold font-label">
                    21% {t('off')}
                  </span>
                )}
              </div>
            </div>

            <div className="bg-zinc-50 p-6 rounded-xl space-y-3">
              <h3 className="font-headline font-bold text-lg">{t('productEssence')}</h3>
              <p className="text-zinc-600 leading-relaxed text-sm">{product.description}</p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-label text-sm font-bold tracking-wide uppercase">{t('selectSize')}</span>
                <button className="text-emerald-700 text-xs font-bold hover:underline">{t('sizeGuide')}</button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {['US 8', 'US 9', 'US 10', 'US 11'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "py-3 rounded-lg border-2 transition-all font-bold text-sm",
                      selectedSize === size
                        ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                        : "border-transparent bg-zinc-100 hover:bg-zinc-200"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <span className="font-label text-sm font-bold tracking-wide uppercase">{t('colorway')}</span>
              <div className="flex gap-3">
                {['red', 'black', 'emerald'].map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      "w-10 h-10 rounded-full ring-offset-2 transition-all",
                      color === 'red' && "bg-rose-600",
                      color === 'black' && "bg-zinc-900",
                      color === 'emerald' && "bg-emerald-700",
                      selectedColor === color ? "ring-2 ring-emerald-600" : "ring-1 ring-transparent hover:ring-zinc-300"
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="border-t border-zinc-100 pt-6 flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700">
                  <Truck size={20} />
                </div>
                <div>
                  <p className="font-bold">{t('freeExpressShipping')}</p>
                  <p className="text-zinc-400 text-xs">{t('arrivesInDays')}</p>
                </div>
              </div>
              <ChevronRight className="text-zinc-400" size={20} />
            </div>
          </div>
        </section>
      </main>

      {/* Quick-Shop Tray */}
      <div className="fixed bottom-0 left-0 w-full z-50 px-4 pb-6 md:pb-8">
        <div className="max-w-3xl mx-auto bg-white/85 backdrop-blur-xl rounded-full p-2 flex items-center gap-3 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.1)] border border-zinc-100">
          <button className="flex-[1] flex items-center justify-center gap-2 bg-gradient-to-tr from-emerald-700 to-emerald-500 text-white py-4 px-6 rounded-full font-headline font-bold active:scale-95 duration-200 shadow-lg shadow-emerald-900/10">
            <ShoppingBag size={20} />
            <span>{t('addToCart')}</span>
          </button>
          <button className="flex-[1] bg-zinc-900 text-white py-4 px-6 rounded-full font-headline font-bold active:scale-95 duration-200 shadow-lg shadow-black/5">
            {t('buyNow')}
          </button>
          <button className="w-14 h-14 flex items-center justify-center rounded-full bg-zinc-100 text-zinc-900 active:scale-90 duration-300">
            <Heart size={24} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
