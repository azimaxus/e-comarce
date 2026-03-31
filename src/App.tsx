import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  LayoutGrid, 
  ShoppingBag, 
  User, 
  Search, 
  Menu, 
  ArrowLeft, 
  Share2, 
  Star, 
  Truck, 
  ChevronRight, 
  Package, 
  Heart, 
  HelpCircle, 
  Settings, 
  LogOut,
  MapPin,
  Wallet,
  ShieldCheck,
  CheckCircle,
  Circle,
  ChevronDown,
  Package2,
  Check,
  Headset
} from 'lucide-react';
import { cn } from './lib/utils';

// Screens
import SplashScreen from './screens/SplashScreen';
import HomeScreen from './screens/HomeScreen';
import CategoryScreen from './screens/CategoryScreen';
import ProductDetailsScreen from './screens/ProductDetailsScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import ProfileScreen from './screens/ProfileScreen';
import LoginScreen from './screens/LoginScreen';
import OrderTrackingScreen from './screens/OrderTrackingScreen';
import ErrorBoundary from './components/ErrorBoundary';
import Sidebar from './components/Sidebar';

import { useTranslation } from './hooks/useTranslation';
import { translations } from './i18n';

export default function App() {
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsSplashVisible(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ErrorBoundary>
      <Router>
        <AnimatePresence mode="wait">
          {isSplashVisible ? (
            <SplashScreen key="splash" />
          ) : (
            <MainLayout isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
          )}
        </AnimatePresence>
      </Router>
    </ErrorBoundary>
  );
}

function MainLayout({ isSidebarOpen, setIsSidebarOpen }: { isSidebarOpen: boolean, setIsSidebarOpen: (open: boolean) => void }) {
  const location = useLocation();
  const hideNavPaths = ['/login', '/checkout', '/splash'];
  const shouldHideNav = hideNavPaths.includes(location.pathname);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-sans antialiased">
      {!shouldHideNav && <TopAppBar onMenuClick={() => setIsSidebarOpen(true)} />}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      <main className={cn("pb-32", !shouldHideNav && "pt-16")}>
        <Routes location={location}>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/category/:id" element={<CategoryScreen />} />
          <Route path="/product/:id" element={<ProductDetailsScreen />} />
          <Route path="/cart" element={<CartScreen />} />
          <Route path="/checkout" element={<CheckoutScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/tracking/:id" element={<OrderTrackingScreen />} />
        </Routes>
      </main>

      {!shouldHideNav && <BottomNavBar />}
    </div>
  );
}

function TopAppBar({ onMenuClick }: { onMenuClick: () => void }) {
  const { t } = useTranslation();
  return (
    <header className="fixed top-0 w-full z-50 bg-emerald-50/80 dark:bg-zinc-950/80 backdrop-blur-xl flex items-center justify-between px-6 h-16 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)]">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="text-emerald-800 dark:text-emerald-400 active:scale-95 duration-200 transition-colors p-2 hover:bg-emerald-100/50 rounded-full"
        >
          <Menu size={24} />
        </button>
        <Link to="/" className="text-xl font-extrabold tracking-tighter text-emerald-900 dark:text-emerald-100 font-headline">{t('appName')}</Link>
      </div>
      <div className="flex items-center gap-2">
        <button className="text-emerald-800 dark:text-emerald-400 active:scale-95 duration-200 transition-colors p-2 hover:bg-emerald-100/50 rounded-full">
          <Search size={24} />
        </button>
      </div>
    </header>
  );
}

function BottomNavBar() {
  const location = useLocation();
  const { t } = useTranslation();
  
  const navItems: { path: string, icon: any, label: keyof typeof translations['en'] }[] = [
    { path: '/', icon: Home, label: 'home' },
    { path: '/category/electronics', icon: LayoutGrid, label: 'categories' },
    { path: '/cart', icon: ShoppingBag, label: 'cart' },
    { path: '/profile', icon: User, label: 'profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 p-6 pointer-events-none">
      <div className="max-w-md mx-auto bg-white/80 dark:bg-zinc-950/85 backdrop-blur-xl p-2 rounded-3xl shadow-[0_-32px_64px_-10px_rgba(0,0,0,0.08)] flex items-center justify-around pointer-events-auto border border-white/20">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path.split('/')[1]));
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "relative flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-300 group",
                isActive ? "bg-emerald-600 text-white shadow-lg shadow-emerald-900/20" : "text-zinc-400 hover:text-emerald-600"
              )}
            >
              <item.icon size={22} className={cn("transition-transform duration-300", isActive ? "scale-110" : "group-hover:scale-110")} />
              {isActive && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute -bottom-1 w-1 h-1 bg-white rounded-full"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
