import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Home, 
  LayoutGrid, 
  ShoppingBag, 
  User, 
  Heart, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Package,
  Bell,
  CreditCard,
  MapPin
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useTranslation } from '../hooks/useTranslation';
import { translations } from '../i18n';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const { t } = useTranslation();

  const menuItems: { label: keyof typeof translations['en'], icon: any, path: string }[] = [
    { label: 'home', icon: Home, path: '/' },
    { label: 'categories', icon: LayoutGrid, path: '/category/electronics' },
    { label: 'cart', icon: ShoppingBag, path: '/cart' },
    { label: 'profile', icon: User, path: '/profile' },
    { label: 'myOrders', icon: Package, path: '/tracking/123' },
    { label: 'wishlist', icon: Heart, path: '#' },
    { label: 'notifications', icon: Bell, path: '#' },
    { label: 'paymentMethods', icon: CreditCard, path: '#' },
    { label: 'addressBook', icon: MapPin, path: '#' },
    { label: 'settings', icon: Settings, path: '#' },
    { label: 'helpSupport', icon: HelpCircle, path: '#' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Sidebar Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 h-full w-[85%] max-w-sm bg-white dark:bg-zinc-950 z-[70] shadow-2xl overflow-y-auto"
          >
            <div className="p-6 flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-700 to-emerald-500 flex items-center justify-center shadow-lg">
                    <ShoppingBag className="text-white" size={24} />
                  </div>
                  <span className="text-2xl font-black tracking-tighter text-emerald-700 font-headline">{t('appName')}</span>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-500 hover:text-emerald-600 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* User Profile Quick View */}
              <div className="mb-8 p-4 bg-emerald-50 dark:bg-emerald-900/10 rounded-2xl flex items-center gap-4">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo-yNXq8W_pILE0wmDpsCD4sPGAE1XNrF4HuoWpjsLaOvzSWf6GRuR5i3by17jMb2g7RiJG86iBUDXdApAhZapH9Lqo6i3n14tLmWV0WUfX_CxJva-Kv1QMh_Pw687R8qBgEquHwOZSmAf8YRfah9Waxk_Q7BqPLKE6HKW1bah-jaSN-_j7sgB0uWQBJga-7hRRajC3Eyee_HKm_kqquVyBpet_lR5c8QhxCtA1pdhduKbf4SQ-ROpGzarzDgdHKkHwNQsNqZj-OE" 
                  alt="User" 
                  className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-zinc-800"
                />
                <div>
                  <p className="font-bold text-on-surface">ভল্লাম কিউরেটর</p>
                  <p className="text-xs text-zinc-500">প্রিমিয়াম মেম্বার</p>
                </div>
              </div>

              {/* Menu Items */}
              <nav className="flex-1 space-y-1">
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.label}
                      to={item.path}
                      onClick={onClose}
                      className={cn(
                        "flex items-center gap-4 p-4 rounded-xl transition-all duration-200 group",
                        isActive 
                          ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/20" 
                          : "text-zinc-600 dark:text-zinc-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/10 hover:text-emerald-700"
                      )}
                    >
                      <item.icon size={20} className={cn("transition-transform group-hover:scale-110", isActive ? "text-white" : "text-zinc-400 group-hover:text-emerald-600")} />
                      <span className="font-bold tracking-tight">{t(item.label)}</span>
                    </Link>
                  );
                })}
              </nav>

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800">
                <button className="flex items-center gap-4 p-4 w-full rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/10 transition-all duration-200 font-bold">
                  <LogOut size={20} />
                  <span>{t('logout')}</span>
                </button>
                <p className="mt-4 text-center text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-400">
                  {t('appName')} {t('version')} v1.0.4
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
