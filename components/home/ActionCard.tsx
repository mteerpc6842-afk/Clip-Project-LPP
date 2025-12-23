import Image from "next/image";

const RecordActionCards = () => {
  return (
    <div className="flex flex-col sm:flex-row gap-8 w-full max-w-3xl mx-auto">
      {/* Insert Record Card */}
      <div className="group relative flex-1 rounded-3xl p-8 bg-white backdrop-blur-xl border border-border/40 shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_70px_rgba(0,0,0,0.14)] cursor-pointer overflow-hidden">
        {/* Accent line */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-saffron via-saffron-light to-saffron" />

        {/* Corner ring */}
        <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full border border-saffron/20" />

        {/* Hover glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_top,rgba(255,153,51,0.18),transparent_60%)]" />

        {/* Icon (40px preserved) */}
        <div className="relative z-10 mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-saffron/15 group-hover:scale-110 transition-transform duration-300">
          <Image src="/svg/add.svg" alt="Insert" width={40} height={40} />
        </div>

        {/* Main Heading (Highlighted Properly) */}
        <a href="/insert" className="relative z-10 font-display text-2xl font-bold text-black mb-3 tracking-tight">
          Add & Edit Record
          <span className="block mt-1 h-[2px] w-10 bg-saffron rounded-full" />
        </a>

        {/* Description */}
        <p className="relative z-10 text-muted-foreground text-sm leading-relaxed mb-6">
          Submit new government records securely through our verified digital
          infrastructure with full audit tracking.
        </p>

        {/* Divider */}
        <div className="relative z-10 h-px w-full bg-border/40 mb-5" />

        {/* Action */}
        <div className="relative z-10 inline-flex items-center gap-2 text-saffron font-semibold text-sm transition-all duration-300 group-hover:gap-3">
          <span>Get Started</span>
          <Image src="/svg/rightorg.svg" alt="Arrow" width={14} height={14} />
        </div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-saffron/5 to-transparent" />
      </div>

      {/* Search Record Card */}
      <div className="group relative flex-1 rounded-3xl p-8 bg-white backdrop-blur-xl border border-border/40 shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_30px_70px_rgba(0,0,0,0.14)] cursor-pointer overflow-hidden">
        {/* Accent line */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-indian-green via-indian-green-light to-indian-green" />

        {/* Corner ring */}
        <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full border border-indian-green/20" />

        {/* Hover glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_top,rgba(19,136,8,0.18),transparent_60%)]" />

        {/* Icon (40px preserved) */}
        <div className="relative z-10 mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-indian-green/15 group-hover:scale-110 transition-transform duration-300">
          <Image src="/svg/search.svg" alt="Search" width={40} height={40} />
        </div>

    

        {/* Main Heading (Highlighted Properly) */}
        <h3 className="relative z-10 font-display text-2xl font-bold text-black mb-3 tracking-tight">
          Search Record
          <span className="block mt-1 h-[2px] w-10 bg-indian-green rounded-full" />
        </h3>

        {/* Description */}
        <p className="relative z-10 text-muted-foreground text-sm leading-relaxed mb-6">
          Instantly search and verify existing government records using our
          intelligent and tamper-proof system.
        </p>

        {/* Divider */}
        <div className="relative z-10 h-px w-full bg-border/40 mb-5" />

        {/* Action */}
        <div className="relative z-10 inline-flex items-center gap-2 text-indian-green font-semibold text-sm transition-all duration-300 group-hover:gap-3">
          <span>Search Now</span>
          <Image src="/svg/rightgree.svg" alt="Arrow" width={14} height={14} />
        </div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-indian-green/5 to-transparent" />
      </div>
    </div>
  );
};

export default RecordActionCards;
