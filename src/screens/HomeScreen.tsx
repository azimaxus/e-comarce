import { motion } from 'motion/react';
import { Search, Clock, Star, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS } from '../constants';
import { useTranslation } from '../hooks/useTranslation';

export default function HomeScreen() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-4 space-y-10"
    >
      {/* Search Bar */}
      <section className="relative">
        <div className="flex items-center bg-zinc-100 rounded-xl px-4 py-3 gap-3 transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-500/20">
          <Search className="text-zinc-400" size={20} />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            className="bg-transparent border-none focus:ring-0 w-full text-sm font-medium placeholder:text-zinc-400"
          />
        </div>
      </section>

      {/* Hero Banner */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[420px] md:h-[500px]">
        <div className="md:col-span-2 relative group overflow-hidden rounded-xl bg-emerald-800 flex items-end p-8">
          {/* Mobile Hero Image */}
          <img
            src="https://picsum.photos/seed/hero-mobile/800/1000"
            alt="Eid Sale Mobile"
            className="block md:hidden absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Desktop Hero Image */}
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXpg2_XVLaxiaE7C-hOwcoQ3jEFix-T9-W_7KO5zcTau61ZHqWuOINiY1J8b4QLiUyfqwai4h7DLnLWJgGxnJJvAY8vHGycERpgCgXYfxEtbJ3AyP4DRJjM1KdTLF58Q8D_D2EOAZW3nMwa8yMsJU-LTd_RHmjEbVZqGsWAS4fA-OW3gvVT2FSyTKP5QvaeG1ST9sWyHOkocExSK2rlMGjiCWTI9GvhbLn8WiDnf6UM1FP56I5BNQHdyAyxRtA94NfbMWl5CpEels"
            alt="Eid Sale Desktop"
            className="hidden md:block absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 space-y-3 max-w-md">
            <span className="uppercase tracking-widest font-bold text-white bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px]">
              {t('seasonalExclusive')}
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tighter">
              {t('eidSale')}
            </h2>
            <p className="text-white/80 text-sm font-medium">
              {t('heroDescription')}
            </p>
            <button className="mt-4 px-8 py-3 bg-gradient-to-tr from-emerald-700 to-emerald-500 text-white rounded-full font-bold text-sm shadow-xl active:scale-95 transition-transform">
              {t('exploreNow')}
            </button>
          </div>
        </div>

        <div className="hidden md:flex flex-col gap-4">
          <div className="flex-1 relative rounded-xl overflow-hidden group bg-rose-800 p-6 flex flex-col justify-end">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1tAJHwRJ2wZ15dsltknQ4XkptYwWn2LsnMvNw-u1NVg_QFJqgiu8-wLfmnR2--ylhR3rlR3aZIuG0SsZGgrCl--4bZuYvJoQQPH42dmhkChYKbl0uaHgmA3i-ZlWfULNbo5ntqRBtBA6Exadoo0wOZzC4aOhK7oRqHnoYRpcGl9LenqpdQ3WjqcDtm_OdEGHv__NlCN3BJwpXuRijSbma9LccAhwT2Q-r8PV2frVuavKj4qdA7i_Wm3VAu16jZfGA_mVZixf13NM"
              alt="Watches"
              className="absolute inset-0 w-full h-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/80">{t('newArrival')}</p>
              <h3 className="text-xl font-bold text-white">{t('timelessIcons')}</h3>
            </div>
          </div>
          <div className="flex-1 relative rounded-xl overflow-hidden group bg-emerald-600 p-6 flex flex-col justify-end">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAYG4BvzA-i15dve-qK7DZOt0jgn7WYXFboaNQRmi4Rcf2KAexvcCcFVV5pK9KzF_8aiRz7P-KwyV18UuOQNaePgzxwlrlpkTB44GDa76s0doc2SOZU1A9DOrfx2JcAzqENaayB2Wevhc21rA-zxYQcPiA30Z-ejbJuKpRmDjADYpo99ygZv8c4KDmHtZ93MiY1LaRw-HgPp03uh8nnvy6s5j9Ikv5GJf2N4Jv1sG5aw8HA2paI-nCLfCZtuNGbjLDQQ-Af5w-0Mp0"
              alt="Home"
              className="absolute inset-0 w-full h-full object-cover opacity-40 transition-transform duration-700 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white/80">{t('modernHome')}</p>
              <h3 className="text-xl font-bold text-white">{t('refinedSpaces')}</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h3 className="text-2xl font-bold tracking-tight">{t('browseByCategory')}</h3>
          <span className="text-emerald-700 text-sm font-semibold cursor-pointer hover:underline">{t('viewAll')}</span>
        </div>
        <div className="grid grid-cols-5 gap-4">
          {SAMPLE_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              className="flex flex-col items-center gap-3 group cursor-pointer"
            >
              <div className="w-full aspect-square bg-zinc-100 rounded-2xl flex items-center justify-center transition-all group-hover:bg-emerald-100 group-hover:-translate-y-1">
                <span className="text-emerald-800 text-3xl">
                  {/* Mock icon mapping */}
                  {cat.id === 'electronics' && '💻'}
                  {cat.id === 'fashion' && '👕'}
                  {cat.id === 'kitchen' && '🍳'}
                  {cat.id === 'beauty' && '💄'}
                  {cat.id === 'grocery' && '🍎'}
                </span>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash Sale */}
      <section className="bg-zinc-50 -mx-4 px-4 py-10 space-y-6">
        {/* Flash Sale Banner */}
        <div className="relative w-full h-40 md:h-64 rounded-2xl overflow-hidden mb-8 group">
          {/* Mobile Image */}
          <img 
            src="https://picsum.photos/seed/flash-mobile/800/400" 
            alt="Flash Sale Mobile" 
            className="block md:hidden w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Desktop Image */}
          <img 
            src="https://picsum.photos/seed/flash-desktop/1600/600" 
            alt="Flash Sale Desktop" 
            className="hidden md:block w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-rose-900/80 to-transparent flex flex-col justify-center p-8">
            <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest mb-2">{t('limitedTimeOffer')}</span>
            <h3 className="text-2xl md:text-4xl font-black text-white tracking-tighter uppercase">{t('flashSaleMadness')}</h3>
            <p className="text-white/70 text-xs md:text-sm font-medium mt-1">{t('flashSaleDescription')}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h3 className="text-2xl font-bold tracking-tight">{t('flashSale')}</h3>
            <div className="flex items-center gap-2 bg-rose-600 text-white px-3 py-1 rounded-full text-xs font-bold">
              <Clock size={14} />
              <span>02 : 14 : 55</span>
            </div>
          </div>
          <span className="text-emerald-700 text-sm font-semibold cursor-pointer">{t('viewAll')}</span>
        </div>
        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4">
          {SAMPLE_PRODUCTS.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="min-w-[240px] bg-white p-3 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer flex-shrink-0"
            >
              <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden mb-3">
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute top-2 left-2 bg-rose-600 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                  -40%
                </div>
              </div>
              <h4 className="font-bold text-sm truncate mb-1">{product.name}</h4>
              <p className="text-emerald-700 font-bold text-lg">
                ${product.discountPrice || product.price}{' '}
                {product.discountPrice && (
                  <span className="text-zinc-400 text-xs line-through font-medium ml-1">${product.price}</span>
                )}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section className="space-y-6 pb-12">
        <h3 className="text-2xl font-bold tracking-tight">{t('recommendedForYou')}</h3>
        <div className="grid grid-cols-2 gap-4">
          {SAMPLE_PRODUCTS.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="bg-white rounded-xl overflow-hidden flex flex-col group cursor-pointer"
            >
              <div className="relative aspect-square">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
                <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-zinc-900">
                  <Heart size={18} />
                </button>
              </div>
              <div className="p-4 space-y-2">
                <h4 className="text-sm font-semibold line-clamp-1">{product.name}</h4>
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  <span className="text-[12px] font-bold">{product.rating}</span>
                  <span className="text-[12px] text-zinc-400 ml-1">({product.reviewsCount})</span>
                </div>
                <p className="text-emerald-700 font-bold">${product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
