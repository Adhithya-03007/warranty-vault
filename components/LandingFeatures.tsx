import {
  ScanLine,
  Database,
  Mail,
  BarChart3,
  ShieldCheck,
  Lock,
  Layers,
  Zap,
  FileText,
  CalendarClock,
} from 'lucide-react';

export default function LandingFeatures() {
  const features = [
    {
      icon: ScanLine,
      title: 'AI Warranty Scanner',
      description:
        'Upload a receipt, invoice, or warranty card and let AI extract important details such as the product name, purchase date, warranty period, and expiry date.',
      badge: 'AI Powered',
    },
    {
      icon: FileText,
      title: 'Digital Warranty Vault',
      description:
        'Keep your physical warranty cards, invoices, receipts, and product documents safely stored in one organized digital space.',
      badge: 'Digital Storage',
    },
    {
      icon: CalendarClock,
      title: 'Smart Expiry Reminders',
      description:
        'WarrantyWise keeps track of every expiry date and sends timely email reminders so you know when your warranty is approaching its end.',
      badge: 'Resend Emails',
    },
    {
      icon: ShieldCheck,
      title: 'Secure & Private',
      description:
        'Your warranty information belongs to you. Supabase authentication and Row Level Security help keep your personal data and documents protected.',
      badge: 'Protected',
    },
    {
      icon: BarChart3,
      title: 'Warranty Analytics',
      description:
        'See your active, expiring, and expired warranties at a glance with simple visual analytics and category-based insights.',
      badge: 'Recharts',
    },
    {
      icon: Layers,
      title: 'Complete Warranty Management',
      description:
        'Add, edit, delete, search, filter, and organize all your warranties while keeping the important product information together.',
      badge: 'Full CRUD',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#FFFDF7] py-24">

      {/* Soft background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-[#E1EBDD] opacity-50 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 bottom-10 h-[400px] w-[400px] rounded-full bg-[#EEE7D5] opacity-50 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-3xl space-y-5 text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#CDD9C8] bg-[#EAF0E6] px-4 py-2 text-xs font-semibold text-[#5E7358]">
            <Zap className="h-3.5 w-3.5" />
            <span>Everything in One Place</span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#29382D] sm:text-5xl">
            Your complete
            <span className="text-[#71866B]"> warranty companion.</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-[#718074] sm:text-lg">
            From scanning a warranty card to receiving an expiry reminder,
            WarrantyWise keeps your important warranty information organized,
            accessible, and secure.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

          {features.map((item, idx) => {
            const Icon = item.icon;

            return (
              <div
                key={idx}
                className="group relative flex min-h-[280px] flex-col justify-between rounded-2xl border border-[#DCE3D6] bg-[#F9F8F1] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C2D0BB] hover:bg-[#FFFDF7] hover:shadow-[0_18px_45px_rgba(70,85,67,0.10)]"
              >

                <div>

                  {/* Icon + Badge */}
                  <div className="mb-6 flex items-center justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D3DED0] bg-[#E7EEE2] transition-all duration-300 group-hover:bg-[#DCE7D6]">
                      <Icon className="h-5.5 w-5.5 text-[#657B60] transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    <span className="rounded-full border border-[#D8E0D3] bg-[#EFF3EB] px-2.5 py-1 text-[10px] font-bold text-[#6C7D68]">
                      {item.badge}
                    </span>

                  </div>

                  {/* Title */}
                  <h3 className="mb-3 text-xl font-bold text-[#344536] transition-colors duration-300 group-hover:text-[#60765A]">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-6 text-[#748075]">
                    {item.description}
                  </p>

                </div>

                {/* Bottom */}
                <div className="mt-7 flex items-center gap-2 border-t border-[#E0E5DC] pt-5 text-xs font-semibold text-[#71866B]">

                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#E4ECE0]">
                    <CheckIcon />
                  </div>

                  <span>Built into WarrantyWise</span>

                </div>

              </div>
            );
          })}

        </div>

        {/* Bottom statement */}
        <div className="mx-auto mt-14 max-w-3xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#D9E1D5] bg-[#F2F5EF] px-5 py-3 text-sm text-[#647363]">
            <Lock className="h-4 w-4 text-[#71866B]" />
            <span>
              Your warranties. Your documents. Your information.
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-[#71866B]"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}