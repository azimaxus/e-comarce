import { motion } from 'motion/react';
import { ShoppingBag, Globe } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function SplashScreen() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-[#F1F8F1] flex flex-col items-center justify-center p-6 overflow-hidden"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-emerald-200/20 blur-[100px]"></div>
        <div className="absolute -bottom-[15%] -right-[15%] w-[50%] h-[50%] rounded-full bg-emerald-300/10 blur-[120px]"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative mb-12 flex items-center justify-center">
          <div className="relative h-40 w-40 flex items-center justify-center">
            <div className="absolute inset-0 bg-white/40 backdrop-blur-2xl rounded-full shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)] scale-110"></div>
            <motion.div
              initial={{ scale: 0.8, rotate: 0 }}
              animate={{ scale: 1, rotate: 12 }}
              transition={{ type: 'spring', damping: 12 }}
              className="relative h-24 w-24 bg-gradient-to-tr from-emerald-700 to-emerald-500 rounded-3xl flex items-center justify-center shadow-xl"
            >
              <ShoppingBag className="text-white" size={48} />
            </motion.div>
            <motion.div
              initial={{ x: 20, y: 20, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-2 -right-2 h-14 w-14 bg-white rounded-2xl flex items-center justify-center shadow-lg -rotate-[8deg]"
            >
              <Globe className="text-emerald-700" size={24} />
            </motion.div>
          </div>
        </div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-headline text-5xl md:text-6xl font-extrabold tracking-tighter text-zinc-900 mb-3"
        >
          {t('appName')}
        </motion.h1>
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="font-body text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-emerald-800/70"
        >
          {t('trustedMarketplace')}
        </motion.p>
      </div>

      <div className="absolute bottom-12 z-10 w-full flex flex-col items-center">
        <div className="w-12 h-1 bg-zinc-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="w-full h-full bg-emerald-600 rounded-full"
          ></motion.div>
        </div>
        <div className="mt-8 flex gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
          <div className="w-2 h-2 rounded-full bg-zinc-300"></div>
          <div className="w-2 h-2 rounded-full bg-zinc-300"></div>
        </div>
      </div>
    </motion.div>
  );
}
