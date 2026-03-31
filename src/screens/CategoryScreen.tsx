import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Filter, ArrowUpDown, Smartphone, Headphones, Watch, Camera, Gamepad2, Zap } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function CategoryScreen() {
  const { id } = useParams();
  const { t } = useTranslation();
  const categoryName = t(id as any) || id;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 p-6 md:p-10 bg-surface"
    >
      {/* Breadcrumbs & Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-zinc-400 font-semibold mb-2">
            <Link to="/" className="hover:text-emerald-700">{t('home')}</Link>
            <ChevronRight size={14} />
            <span className="text-emerald-700">{categoryName}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold headline-font tracking-tight text-on-surface">
            {categoryName}
          </h2>
        </div>

        {/* Filter & Sort Bar */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-zinc-100 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-zinc-200 transition-all active:scale-95">
            <Filter size={14} />
            {t('filter')}
          </button>
          <button className="flex items-center gap-2 bg-zinc-100 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-zinc-200 transition-all active:scale-95">
            <ArrowUpDown size={14} />
            {t('sort')}
          </button>
        </div>
      </div>

      {/* Bento Grid of Subcategories */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Large Featured Category */}
        <div className="col-span-2 row-span-1 md:row-span-2 group relative overflow-hidden rounded-xl bg-zinc-200 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)]">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
          <img
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtEEdjloojJudlmJ0NJN3JhmZBezCmbU7eAuqq7WvJqvf73RM_T2l217ag3GBk7RZAEYYzoOMczL0E10uhb-p1H5h2CFMtqaIQf83K69_ENKIH6ZjIW--X24FBTYsCoguBAnShu0Ujl8ox6qKoY52XrBN0acGMCjL-gbLWBrcwadJHQyfNPZ7HDiXeEqQUCxJeIs3Ehid5bMPMUocc-1GwRhzObmxczZ5fMlQ5kOjMB50XdSmTP-b-dgE9taJZoPze7E0zVgkk-Uk"
            alt="Laptops"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-0 left-0 p-8 z-20">
            <h3 className="text-2xl font-bold text-white headline-font mb-1">{t('laptopsPc')}</h3>
            <p className="text-white/80 text-sm font-medium">420 {t('items')}</p>
            <button className="mt-4 bg-white text-emerald-900 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-emerald-50 transition-colors">
              {t('explore')}
            </button>
          </div>
        </div>

        {/* Subcategory Cards */}
        {[
          { name: 'smartphones', icon: Smartphone, count: '1.2k+', color: 'emerald' },
          { name: 'audioMusic', icon: Headphones, count: '850', color: 'rose' },
          { name: 'wearables', icon: Watch, count: '320', color: 'amber' },
          { name: 'cameras', icon: Camera, count: '150', color: 'blue' },
          { name: 'gaming', icon: Gamepad2, count: '560', color: 'zinc' },
        ].map((sub) => (
          <div
            key={sub.name}
            className="group flex flex-col bg-white p-6 rounded-xl shadow-[0_32px_64px_-15px_rgba(0,0,0,0.04)] hover:shadow-xl transition-all border border-transparent hover:border-emerald-100"
          >
            <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all">
              <sub.icon size={24} />
            </div>
            <h4 className="headline-font font-bold text-lg mb-1">{t(sub.name as any)}</h4>
            <p className="text-xs text-zinc-500 font-medium mb-4">{t('latestReleases')}</p>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-1 rounded">
                {sub.count} {t('items').toUpperCase()}
              </span>
              <ChevronRight className="text-zinc-300 group-hover:translate-x-1 transition-transform" size={18} />
            </div>
          </div>
        ))}

        {/* Promotional Banner */}
        <div className="col-span-2 bg-gradient-to-br from-emerald-800 to-emerald-950 rounded-xl p-8 flex items-center justify-between overflow-hidden relative">
          <div className="z-10 max-w-md">
            <span className="bg-white/20 text-white text-[10px] font-bold py-1 px-3 rounded-full backdrop-blur-md mb-4 inline-block">
              {t('limitedOffer')}
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white headline-font leading-tight mb-4">
              {t('upgradeTech')}
            </h3>
            <button className="bg-emerald-300 text-emerald-900 px-8 py-3 rounded-full font-bold text-sm hover:brightness-110 active:scale-95 transition-all shadow-lg">
              {t('viewParticipatingBrands')}
            </button>
          </div>
          <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 transform translate-x-10">
            <Zap size={180} className="text-white" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
