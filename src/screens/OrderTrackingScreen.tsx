import { motion } from 'motion/react';
import { Truck, Check, Package, Headset, HelpCircle } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useTranslation } from '../hooks/useTranslation';

export default function OrderTrackingScreen() {
  const { id } = useParams();
  const { t } = useTranslation();

  const steps = [
    { title: t('orderPlaced'), desc: t('orderPlacedDesc'), time: 'Dec 18, 10:45 AM', status: 'done', icon: Check },
    { title: t('processing'), desc: t('processingDesc'), time: 'Dec 19, 02:30 PM', status: 'active', icon: Package },
    { title: t('shipped'), desc: t('shippedDesc'), time: t('pending'), status: 'pending', icon: Truck },
    { title: t('delivered'), desc: t('deliveredDesc'), time: t('pending'), status: 'pending', icon: Package },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-8 pb-32 px-6 max-w-3xl mx-auto"
    >
      {/* Order Identity */}
      <section className="mb-12 space-y-4">
        <div className="flex items-center gap-2 text-emerald-700 font-bold font-headline text-sm tracking-widest uppercase">
          <Truck size={16} />
          {t('trackDelivery')}
        </div>
        <div className="bg-white p-8 rounded-xl shadow-[0_32px_64px_-15px_rgba(0,0,0,0.06)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16"></div>
          <div className="relative z-10 flex flex-col md:flex-row md:justify-between md:items-end gap-6">
            <div>
              <h1 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface mb-1">#BD-99201-X</h1>
              <p className="text-zinc-500 font-medium">{t('orderId')}</p>
            </div>
            <div className="text-right">
              <p className="text-zinc-400 text-sm font-bold uppercase tracking-wider mb-1">{t('estimatedArrival')}</p>
              <p className="text-2xl font-bold font-headline text-emerald-700">Dec 24, 2023</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tracking Visualizer */}
      <section className="space-y-0">
        {steps.map((step, i) => (
          <div key={step.title} className={cn("relative flex gap-8 pb-12 group", step.status === 'done' && "step-done", step.status === 'active' && "step-active")}>
            <div className="flex flex-col items-center">
              <div className={cn(
                "z-10 flex items-center justify-center w-12 h-12 rounded-full shadow-lg ring-8 ring-surface",
                step.status === 'done' ? "bg-emerald-600 text-white" : 
                step.status === 'active' ? "bg-emerald-100 text-emerald-700 ring-offset-2 ring-offset-emerald-500/10 shadow-xl" : 
                "bg-zinc-100 text-zinc-400"
              )}>
                <step.icon size={20} className={cn(step.status === 'active' && "fill-emerald-700")} />
              </div>
              {i < steps.length - 1 && (
                <div className={cn(
                  "absolute top-12 left-6 w-0.5 h-full -ml-px",
                  step.status === 'done' ? "bg-emerald-600" : "bg-zinc-100"
                )}></div>
              )}
            </div>
            <div className={cn("pt-1", step.status === 'pending' && "opacity-60")}>
              {step.status === 'active' && (
                <div className="inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-black tracking-tighter uppercase mb-2">
                  {t('inProgress')}
                </div>
              )}
              <h3 className="text-lg font-bold font-headline text-on-surface">{step.title}</h3>
              <p className="text-zinc-500 text-sm mt-1">{step.desc}</p>
              <time className="block mt-2 text-xs font-bold font-label text-zinc-400 uppercase tracking-widest">{step.time}</time>
            </div>
          </div>
        ))}
      </section>

      {/* Support Section */}
      <section className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7">
          <div className="bg-zinc-50 p-8 rounded-xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl font-extrabold font-headline tracking-tight text-on-surface mb-3">{t('needAssistance')}</h2>
              <p className="text-zinc-500 leading-relaxed mb-6">{t('supportDesc')}</p>
              <button className="bg-gradient-to-tr from-emerald-700 to-emerald-500 text-white px-8 py-4 rounded-full font-bold text-sm font-headline flex items-center gap-3 shadow-lg hover:shadow-emerald-500/20 transition-all active:scale-95">
                <Headset size={20} />
                {t('contactSupport')}
              </button>
            </div>
            <div className="absolute -right-8 -bottom-8 opacity-10">
              <HelpCircle size={120} />
            </div>
          </div>
        </div>
        <div className="md:col-span-5 hidden md:block">
          <div className="h-64 rounded-xl overflow-hidden shadow-xl">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrHEs4BoXq0y4zJzGyjvvJI4Xoek7kDRaTJZ9qAIcGrk0PLrAlfYH018VuNj77MB_mK1SdfUeIuiUM2dz9-b7snnMZVMQFXqQyaPyEd25CnguSJCkJfFKy9b3CwlxnNcSZGsdFr8ktAYA2r5RotTilvcDa6s-mdQMWlgqnjxAEF13l6ESblxMLZSConZPOKdLohbVY3nFXUX7umF-gwmADLIvPoY0nnST5zHB9_QK1-WA7u7m4iyiXc4YY-6d3vr9sZ0NR1BVtPxI"
              alt="Support"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>
    </motion.div>
  );
}
