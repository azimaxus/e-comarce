import { motion } from 'motion/react';
import { ShoppingBag, Mail, Facebook } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import React from 'react';
import { useTranslation } from '../hooks/useTranslation';

export default function LoginScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-surface text-on-surface min-h-screen flex items-center justify-center p-4"
    >
      <main className="w-full max-w-md">
        {/* Brand Identity */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-xl bg-gradient-to-tr from-emerald-700 to-emerald-500 shadow-xl mb-6">
            <ShoppingBag className="text-white" size={40} />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tighter text-emerald-700 font-headline">{t('appName')}</h1>
          <p className="text-zinc-500 font-medium mt-2">{t('modernCurator')}</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-xl p-8 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)] relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-emerald-100/20 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-on-surface font-headline mb-2">{t('welcomeBack')}</h2>
            <p className="text-sm text-zinc-500 mb-8">{t('loginWithPhone')}</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2 ml-1">
                  {t('phoneNumber')}
                </label>
                <div className="relative flex items-center">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                    <span className="text-sm font-semibold text-emerald-700">+880</span>
                    <div className="w-[1px] h-4 bg-zinc-200 mx-2"></div>
                  </div>
                  <input
                    type="tel"
                    placeholder="1XXX-XXXXXX"
                    className="block w-full pl-20 pr-4 py-4 bg-zinc-50 border-none rounded-lg text-on-surface font-medium focus:ring-2 focus:ring-emerald-500/20 focus:bg-white transition-all placeholder:text-zinc-300"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-tr from-emerald-700 to-emerald-500 text-white rounded-full font-bold text-sm tracking-wide shadow-lg active:scale-[0.98] transition-all duration-200"
              >
                {t('continue')}
              </button>
            </form>

            <div className="flex items-center my-10">
              <div className="flex-grow h-px bg-zinc-100"></div>
              <span className="px-4 text-[10px] font-bold uppercase tracking-widest text-zinc-400">{t('orContinueWith')}</span>
              <div className="flex-grow h-px bg-zinc-100"></div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button className="flex items-center justify-center gap-3 w-full py-3.5 bg-zinc-50 hover:bg-zinc-100 text-on-surface rounded-full transition-colors duration-200">
                <Mail size={20} />
                <span className="text-sm font-semibold">{t('loginWithEmailOtp')}</span>
              </button>
              <div className="flex gap-4">
                <button className="flex-1 flex items-center justify-center py-3.5 bg-zinc-50 hover:bg-zinc-100 rounded-full transition-colors duration-200">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBa3IflGc3_lgK8rTqaB4YoKAA4uyxbQRfHiFr9_CLuX1PhFv8lz5vfk_Vpl9zowIbe7hMQ1gt6CbUEX8Ek0C0Ii6AgKbfK9mB3xxb6aiNYomM42ahyYxGXimqxPaEDHOJSSos406kHAWo-aLaHo2misQKHP-keOstkPA3cHhBne2N4uizBOQsSA2KNjwYutiXAol3At_JeJ7yJoVBgpEvKpauMGn5tvW7k7IdAlUn7-JPbdy6vXH0CO1g8hj9-pTGCvz8CHS9hQ7E"
                    alt="Google"
                    className="w-5 h-5"
                    referrerPolicy="no-referrer"
                  />
                </button>
                <button className="flex-1 flex items-center justify-center py-3.5 bg-zinc-50 hover:bg-zinc-100 rounded-full transition-colors duration-200">
                  <Facebook size={20} className="text-blue-600 fill-blue-600" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-zinc-500">
          {t('newToVollam')} <Link to="#" className="text-emerald-700 font-bold hover:underline">{t('createAccount')}</Link>
        </p>

        <div className="mt-12 flex justify-center gap-6">
          <Link to="#" className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-emerald-700 transition-colors">{t('privacyPolicy')}</Link>
          <Link to="#" className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-emerald-700 transition-colors">{t('termsOfService')}</Link>
        </div>
      </main>

      {/* Side Illustration */}
      <div className="hidden lg:block fixed right-0 top-0 w-1/3 h-full overflow-hidden">
        <div className="relative h-full w-full">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwYbhxV8IwbDNr4BdY82pwUymdEEw-v66V9bh4SoCwU2h2HpjJvlLsDxvYdoxKZ1LsAydKgCbyqsnV8mY6tZaytYZlKbFkpgVCpHgnvKW5KGZfW3Onh_FBsckF5UHKfcPUlJEq_gJwCaSeYxNWDbItVndbJk-IyHirellVO4bahDrJvvHemVX0c-v1uLn1f_xAbPmybfF9AWiQjhcEbQBu4_28CQEoBQwJ94kRt5NKJaYIKOx3qkQbFZipOjyof1DRNAU3Np_0Ztw"
            alt="Lifestyle"
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface to-transparent"></div>
          <div className="absolute bottom-20 left-12 max-w-xs">
            <span className="inline-block px-3 py-1 bg-rose-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-full mb-4">
              {t('newCollection')}
            </span>
            <h3 className="text-3xl font-bold font-headline text-on-surface leading-tight">{t('elevateEssentials')}</h3>
            <p className="mt-4 text-zinc-500 font-medium">{t('joinShoppers')}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
