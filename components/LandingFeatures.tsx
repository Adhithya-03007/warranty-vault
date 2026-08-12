import { ScanLine, Database, Mail, BarChart3, ShieldCheck, Lock, Layers, Zap } from 'lucide-react';

export default function LandingFeatures() {
  const features = [
    {
      icon: ScanLine,
      title: 'Groq Vision AI Scanner',
      description:
        'Upload any receipt, invoice, or physical warranty slip. Powered by Groq Llama 3.2 Vision for ultra-fast, structured JSON extraction.',
      color: 'from-cyan-500 to-blue-500',
      badge: 'Groq Vision',
    },
    {
      icon: Database,
      title: 'Supabase RLS Database',
      description:
        'PostgreSQL database protected with strict Row Level Security policies. Your financial records & warranty data are 100% private to you.',
      color: 'from-emerald-500 to-teal-500',
      badge: 'Supabase DB',
    },
    {
      icon: Mail,
      title: 'Resend Automated Emails',
      description:
        'Receive crisp HTML email alerts 30 days and 7 days before warranties expire. Never miss a free replacement or repair window again.',
      color: 'from-blue-500 to-indigo-500',
      badge: 'Resend API',
    },
    {
      icon: BarChart3,
      title: 'Recharts Visual Analytics',
      description:
        'Interactive charts rendering expiry timelines, category investment breakdowns, active vs. expired status, and total protected value.',
      color: 'from-purple-500 to-pink-500',
      badge: 'Recharts',
    },
    {
      icon: Lock,
      title: 'Protected Routes & Auth',
      description:
        'Full Supabase Email & Password authentication with Next.js edge middleware enforcing protected access to your private dashboard.',
      color: 'from-amber-500 to-orange-500',
      badge: 'Supabase Auth',
    },
    {
      icon: Layers,
      title: 'Full CRUD & Receipt Storage',
      description:
        'Add, edit, delete, search, and filter warranties with direct file upload storage in Supabase buckets and serial number copy actions.',
      color: 'from-sky-500 to-cyan-500',
      badge: 'Supabase Storage',
    },
  ];

  return (
    <section className="py-20 bg-[#070a11] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
            <Zap className="w-3.5 h-3.5" />
            <span>Full-Stack Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Built for Total Peace of Mind
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Every feature engineered with cutting-edge open stack APIs—combining AI vision, secure database storage, and instant notifications.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-panel-interactive rounded-2xl p-8 border border-slate-800/80 relative flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${item.color} p-0.5 shadow-lg`}>
                      <div className="w-full h-full bg-[#090d16] rounded-[10px] flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/60 flex items-center gap-2 text-xs font-medium text-cyan-400">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <span>Production Ready</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
