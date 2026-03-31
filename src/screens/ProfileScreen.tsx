import { motion } from 'motion/react';
import { Package, Heart, Star, MapPin, Settings, LogOut, ChevronRight, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useTranslation } from '../hooks/useTranslation';

export default function ProfileScreen() {
  const { t } = useTranslation();
  const stats = [
    { label: t('totalOrders'), value: '12', color: 'bg-emerald-100 text-emerald-800' },
    { label: t('wishlistItems'), value: '28', color: 'bg-rose-100 text-rose-800' },
  ];

  const menuItems = [
    { label: t('myOrders'), icon: Package, path: '/tracking/123' },
    { label: t('myWishlist'), icon: Heart, path: '#' },
    { label: t('myReviews'), icon: Star, path: '#' },
    { label: t('vouchers'), icon: Star, path: '#', badge: t('activeCodes') },
    { label: t('addressBook'), icon: MapPin, path: '#' },
    { label: t('settings'), icon: Settings, path: '#' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 max-w-2xl mx-auto"
    >
      {/* Profile Header */}
      <section className="mb-10">
        <div className="flex items-center gap-6 p-6 bg-white rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.04)]">
          <div className="relative">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo-yNXq8W_pILE0wmDpsCD4sPGAE1XNrF4HuoWpjsLaOvzSWf6GRuR5i3by17jMb2g7RiJG86iBUDXdApAhZapH9Lqo6i3n14tLmWV0WUfX_CxJva-Kv1QMh_Pw687R8qBgEquHwOZSmAf8YRfah9Waxk_Q7BqPLKE6HKW1bah-jaSN-_j7sgB0uWQBJga-7hRRajC3Eyee_HKm_kqquVyBpet_lR5c8QhxCtA1pdhduKbf4SQ-ROpGzarzDgdHKkHwNQsNqZj-OE"
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border-4 border-emerald-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 right-0 bg-emerald-600 w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
              <UserCheck size={12} className="text-white fill-white" />
            </div>
          </div>
          <div className="flex-1">
            <h1 className="font-headline text-2xl font-extrabold text-on-surface tracking-tight">{t('appName')} Curator</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full">
                {t('premiumMember')}
              </span>
            </div>
            <p className="text-sm text-zinc-400 mt-1 font-medium">{t('memberSince')}</p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-4 mb-10">
        {stats.map((stat) => (
          <div key={stat.label} className={cn("p-4 rounded-xl flex flex-col items-center justify-center text-center", stat.color)}>
            <span className="text-2xl font-bold font-headline">{stat.value}</span>
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-80">{stat.label}</span>
          </div>
        ))}
      </section>

      {/* Menu List */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-4 px-2">{t('accountManagement')}</h3>
        {menuItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className="group flex items-center justify-between p-4 bg-zinc-50 hover:bg-white transition-all duration-300 rounded-lg cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-emerald-700 shadow-sm">
                <item.icon size={20} />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-on-surface">{item.label}</span>
                {item.badge && <span className="text-[10px] text-rose-600 font-bold">{item.badge}</span>}
              </div>
            </div>
            <ChevronRight className="text-zinc-300 group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
        ))}

        {/* Logout */}
        <div className="group flex items-center justify-between p-4 bg-rose-50 hover:bg-rose-100 transition-all duration-300 rounded-lg cursor-pointer mt-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-rose-600 shadow-sm">
              <LogOut size={20} />
            </div>
            <span className="font-semibold text-rose-600">{t('logout')}</span>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
