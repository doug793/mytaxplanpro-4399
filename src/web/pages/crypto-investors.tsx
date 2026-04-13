import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroMotionBackground } from "@/components/hero-motion-background";
import {
  ArrowRight,
  Bitcoin,
  Shield,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Zap,
  Layers,
  Image,
  Cpu,
  RefreshCcw,
  GitBranch,
  Calculator,
  BarChart3,
  Lock,
  FileSearch,
  Scale,
  Clock,
  Wallet,
  Activity,
} from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: BarChart3,
    title: "Gain/Loss Tracking & Reporting",
    description:
      "Comprehensive tracking across all exchanges and wallets to accurately calculate your crypto tax liability with defensible cost basis.",
  },
  {
    icon: Layers,
    title: "DeFi & Staking Tax Implications",
    description:
      "Navigate the complex tax treatment of yield farming, liquidity pools, staking rewards, and protocol interactions.",
  },
  {
    icon: Image,
    title: "NFT Transaction Tax Treatment",
    description:
      "Proper classification and reporting of NFT purchases, sales, royalties, and creator income across all marketplaces.",
  },
  {
    icon: Cpu,
    title: "Mining & Validator Income",
    description:
      "Accurate reporting of mining rewards, validator income, and the proper treatment of equipment and operational expenses.",
  },
  {
    icon: RefreshCcw,
    title: "Crypto-to-Crypto Exchange Tracking",
    description:
      "Every swap is a taxable event. We track all transactions to ensure accurate reporting and optimized cost basis.",
  },
  {
    icon: GitBranch,
    title: "Hard Fork & Airdrop Treatment",
    description:
      "Proper income recognition and cost basis establishment for forked coins, airdrops, and token distributions.",
  },
  {
    icon: Calculator,
    title: "Cost Basis Optimization",
    description:
      "Strategic selection of accounting methods (FIFO, LIFO, HIFO, Specific ID) to minimize your tax liability legally.",
  },
  {
    icon: Scale,
    title: "Historical Analysis",
    description:
      "Review of prior-year positions including historical like-kind exchange treatment and amended return opportunities.",
  },
];

const painPoints = [
  {
    icon: AlertTriangle,
    title: "IRS Crypto Scrutiny",
    description:
      "The IRS has made crypto a compliance priority. Every tax return now asks: 'Did you receive, sell, or exchange any digital assets?'",
    stat: "10,000+",
    statLabel: "IRS Letters Sent in 2023",
  },
  {
    icon: Layers,
    title: "Complex Reporting",
    description:
      "Multiple exchanges, DeFi protocols, and wallet types create a nightmare of transaction data that must be reconciled.",
    stat: "1000s",
    statLabel: "Transactions per User",
  },
  {
    icon: Wallet,
    title: "Multi-Wallet Chaos",
    description:
      "Hot wallets, cold storage, exchange accounts, and DeFi protocols all need to be tracked and consolidated.",
    stat: "87%",
    statLabel: "Users with 3+ Wallets",
  },
];

const benefits = [
  {
    icon: Shield,
    title: "Stay 100% Compliant",
    description:
      "Full compliance with IRS requirements, proper Form 8949 reporting, and documentation that stands up to audit.",
  },
  {
    icon: TrendingUp,
    title: "Minimize Tax Liability",
    description:
      "Strategic tax-loss harvesting, optimal cost basis methods, and timing strategies to legally reduce what you owe.",
  },
  {
    icon: Lock,
    title: "Avoid Penalties",
    description:
      "Proper reporting prevents costly penalties, interest charges, and potential criminal liability for unreported crypto income.",
  },
  {
    icon: FileSearch,
    title: "Audit-Ready Records",
    description:
      "Comprehensive documentation and defensible positions that protect you if the IRS comes knocking.",
  },
];

const faqs = [
  {
    question: "Do I need to report crypto if I didn't cash out to USD?",
    answer:
      "Yes. Every crypto-to-crypto trade is a taxable event. When you swap Bitcoin for Ethereum, that's a sale of Bitcoin that triggers capital gains or losses. Even receiving staking rewards or airdrops creates taxable income, regardless of whether you converted to fiat currency.",
  },
  {
    question: "How does the IRS know about my crypto transactions?",
    answer:
      "Major exchanges are required to report to the IRS and issue 1099 forms. Additionally, blockchain transactions are public and permanent. The IRS uses sophisticated blockchain analytics tools to trace transactions. They've already sent over 10,000 letters to crypto holders based on exchange data. Starting in 2025, reporting requirements expand significantly under new regulations.",
  },
  {
    question: "What if I have crypto from years ago that I never reported?",
    answer:
      "You have options. Depending on your situation, we may recommend filing amended returns, taking advantage of voluntary disclosure programs, or other remediation strategies. The key is addressing unreported crypto proactively before the IRS contacts you. Penalties are generally much lower for voluntary corrections than for discovered non-compliance.",
  },
  {
    question: "How are NFTs taxed differently than regular crypto?",
    answer:
      "NFTs may be classified as collectibles, which face a higher maximum capital gains rate (28% vs 20% for long-term gains). Additionally, NFT creators face self-employment tax on sales and may need to track royalty income. The gas fees for minting and trading can be added to cost basis or deducted. We help navigate these unique NFT tax considerations.",
  },
  {
    question: "What about DeFi—lending, liquidity pools, yield farming?",
    answer:
      "DeFi creates some of the most complex crypto tax situations. Interest and rewards are typically taxable income when received. LP token transactions, impermanent loss, and protocol interactions each have specific tax treatments. Many DeFi users unknowingly create dozens of taxable events daily. We specialize in untangling these complex DeFi positions.",
  },
  {
    question: "Can I use crypto losses to offset other income?",
    answer:
      "Crypto losses can offset crypto gains dollar-for-dollar. Beyond that, up to $3,000 of net capital losses can offset ordinary income annually, with excess losses carrying forward indefinitely. This makes tax-loss harvesting a powerful strategy, especially in down markets. We help identify harvesting opportunities while navigating wash sale considerations.",
  },
];

const HeroSection = () => (
  <section className="relative min-h-[70vh] flex items-center overflow-hidden pt-20">
    {/* Motion Background */}
    <HeroMotionBackground variant="amber" />
    
    {/* Gradient accents - crypto amber/orange tones */}
    <div className="absolute top-10 right-[15%] w-96 h-96 rounded-full bg-amber-500/15 blur-3xl" />
    <div className="absolute bottom-20 left-[5%] w-80 h-80 rounded-full bg-orange-500/10 blur-3xl" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold-500/5 blur-3xl" />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 backdrop-blur-sm rounded-full mb-8 opacity-0 animate-fade-up">
          <Bitcoin className="w-4 h-4 text-amber-400" />
          <span className="text-amber-200 text-sm font-medium tracking-wide">
            Crypto Tax Specialists
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] mb-6 opacity-0 animate-fade-up stagger-1">
          Navigate Crypto Taxes
          <span className="block text-gold-gradient mt-2">With Confidence</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-slate-300 leading-relaxed opacity-0 animate-fade-up stagger-2 max-w-2xl mb-10">
          The IRS is watching. Don't let complex crypto transactions become a
          compliance nightmare. We help digital asset investors stay compliant
          while minimizing tax liability.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up stagger-3">
          <Button
            size="lg"
            className="bg-amber-500 hover:bg-amber-400 text-navy-900 font-semibold px-8 h-14 rounded-xl shadow-lg shadow-amber-500/30 transition-all hover:shadow-xl hover:shadow-amber-500/40 group"
          >
            Schedule Crypto Tax Consultation
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 bg-white/5 text-white hover:bg-white/10 hover:border-white/50 font-medium px-8 h-14 rounded-xl backdrop-blur-sm"
          >
            Learn More
          </Button>
        </div>

        {/* Quick stats */}
        <div className="mt-12 flex flex-wrap gap-8 opacity-0 animate-fade-up stagger-4">
          {[
            { value: "100%", label: "Audit Success Rate" },
            { value: "10K+", label: "Transactions Processed" },
            { value: "$0", label: "IRS Penalties for Clients" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-serif font-bold text-amber-400">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Bottom wave */}
    <div className="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 80" fill="none" className="w-full">
        <path
          d="M0 80V40C480 80 960 0 1440 40V80H0Z"
          fill="#fdfcf9"
        />
      </svg>
    </div>
  </section>
);

const PainPointsSection = () => (
  <section className="py-24 bg-cream relative overflow-hidden">
    {/* Background */}
    <div className="absolute top-20 right-0 w-80 h-80 bg-gradient-to-br from-amber-100/50 to-transparent rounded-full blur-3xl" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 rounded-full mb-6">
          <AlertTriangle className="w-4 h-4 text-red-500" />
          <span className="text-red-700 text-sm font-medium">
            The Problem
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Crypto Tax Complexity is Real
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Most crypto investors are unknowingly non-compliant. Here's what you're up against.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {painPoints.map((point, index) => (
          <Card
            key={point.title}
            className="group bg-white border-red-200/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <CardContent className="p-0">
              {/* Warning accent */}
              <div className="h-1.5 bg-gradient-to-r from-red-500 to-orange-500" />

              <div className="p-8">
                {/* Stat */}
                <div className="mb-6 text-center">
                  <div className="text-4xl font-serif font-bold text-red-500 mb-1">
                    {point.stat}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-slate-500">
                    {point.statLabel}
                  </div>
                </div>

                <div className="w-12 h-12 mb-4 rounded-xl bg-red-100 flex items-center justify-center">
                  <point.icon className="w-6 h-6 text-red-500" />
                </div>

                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
                  {point.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {point.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const ServicesSection = () => (
  <section className="py-24 bg-white relative overflow-hidden bg-grid-pattern">
    <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Comprehensive Crypto Tax Services
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          From simple trading to complex DeFi, we handle every aspect of digital asset taxation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <Card
            key={service.title}
            className="group bg-white border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 card-hover overflow-hidden"
          >
            <CardContent className="p-0">
              {/* Gradient accent */}
              <div className="h-1 bg-gradient-to-r from-amber-500 to-orange-500" />

              <div className="p-6">
                <div className="w-12 h-12 mb-4 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="font-serif text-lg font-semibold text-navy-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const ComplexityVisual = () => (
  <section className="py-24 bg-navy-900 relative overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <div className="absolute top-10 left-[10%] w-72 h-72 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-[10%] w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left - Visual */}
        <div className="relative">
          {/* Crypto complexity diagram */}
          <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 rounded-full mb-4">
                <Activity className="w-4 h-4 text-amber-400" />
                <span className="text-amber-300 text-xs font-medium uppercase tracking-wider">
                  One Year of Crypto Activity
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-white">
                The Average Active Trader
              </h3>
            </div>

            {/* Stats visualization */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "3+", label: "Exchanges", icon: RefreshCcw },
                { value: "5+", label: "Wallets", icon: Wallet },
                { value: "500+", label: "Transactions", icon: Activity },
                { value: "50+", label: "Token Types", icon: Layers },
                { value: "10+", label: "DeFi Protocols", icon: GitBranch },
                { value: "∞", label: "Headaches", icon: AlertTriangle },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className={`p-4 rounded-xl ${
                    index === 5
                      ? "bg-red-500/20 border border-red-500/30"
                      : "bg-navy-800/50 border border-white/5"
                  }`}
                >
                  <item.icon
                    className={`w-5 h-5 mb-2 ${
                      index === 5 ? "text-red-400" : "text-amber-400"
                    }`}
                  />
                  <div
                    className={`font-serif text-2xl font-bold ${
                      index === 5 ? "text-red-400" : "text-white"
                    }`}
                  >
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-400">{item.label}</div>
                </div>
              ))}
            </div>

            {/* Arrow down */}
            <div className="text-center mt-8">
              <div className="inline-flex items-center gap-2 text-slate-400">
                <span className="text-sm">All feeding into one tax return</span>
                <ChevronDown className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Right - Solution */}
        <div>
          <div className="w-16 h-[3px] bg-gradient-to-r from-amber-400 to-gold-500 mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-6 leading-tight">
            We Untangle the
            <span className="text-gold-gradient"> Complexity</span>
          </h2>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            Our specialized crypto tax team has the tools, expertise, and
            experience to consolidate all your digital asset activity into
            accurate, compliant tax reporting.
          </p>

          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div key={benefit.title} className="flex items-start gap-4">
                <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-amber-500/20 flex items-center justify-center">
                  <benefit.icon className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-medium text-white mb-1">{benefit.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ProcessSection = () => (
  <section className="py-24 bg-gradient-to-br from-cream via-white to-amber-50/30 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Our Crypto Tax Process
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          A systematic approach to conquering crypto tax complexity
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            step: "01",
            title: "Collect",
            description:
              "We gather transaction data from all your exchanges, wallets, and DeFi protocols.",
            icon: Wallet,
          },
          {
            step: "02",
            title: "Reconcile",
            description:
              "Our systems consolidate and verify every transaction across all platforms.",
            icon: RefreshCcw,
          },
          {
            step: "03",
            title: "Optimize",
            description:
              "We identify the best cost basis method and tax-saving opportunities.",
            icon: TrendingUp,
          },
          {
            step: "04",
            title: "Report",
            description:
              "Deliver complete, audit-ready tax forms and supporting documentation.",
            icon: FileSearch,
          },
        ].map((item, index) => (
          <div key={item.step} className="relative">
            {/* Connector line */}
            {index < 3 && (
              <div className="hidden lg:block absolute top-12 left-[60%] w-full h-[2px] bg-gradient-to-r from-amber-500/50 to-transparent" />
            )}

            <Card className="bg-white border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
              <CardContent className="p-8 text-center">
                {/* Step number */}
                <div className="text-5xl font-serif font-bold text-amber-500/20 mb-4">
                  {item.step}
                </div>

                <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FAQItem = ({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) => (
  <div className="border-b border-slate-200">
    <button
      onClick={onToggle}
      className="w-full py-6 flex items-center justify-between text-left group"
    >
      <span className="font-serif text-lg font-semibold text-navy-900 pr-4 group-hover:text-amber-500 transition-colors">
        {question}
      </span>
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 group-hover:bg-amber-100 flex items-center justify-center transition-colors">
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-navy-700" />
        ) : (
          <ChevronDown className="w-5 h-5 text-navy-700" />
        )}
      </div>
    </button>
    {isOpen && (
      <div className="pb-6 animate-fade-in">
        <p className="text-slate-600 leading-relaxed">{answer}</p>
      </div>
    )}
  </div>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="gold-line mx-auto mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
            Crypto Tax FAQs
          </h2>
          <p className="text-lg text-slate-600">
            Answers to the most common cryptocurrency tax questions
          </p>
        </div>

        <div>
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => (
  <section className="py-24 bg-navy-900 relative overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-orange-500/10 rounded-full blur-2xl" />
    </div>

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
      <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-xl shadow-amber-500/30">
        <Bitcoin className="w-8 h-8 text-navy-900" />
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-6 leading-tight">
        Don't Wait for the
        <span className="block text-gold-gradient">IRS to Find You</span>
      </h2>
      <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
        Get ahead of crypto tax compliance. Schedule a consultation to review
        your digital asset portfolio and ensure you're properly positioned.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          size="lg"
          className="bg-amber-500 hover:bg-amber-400 text-navy-900 font-semibold px-10 h-14 rounded-xl shadow-lg shadow-amber-500/30 transition-all hover:shadow-xl hover:shadow-amber-500/40 group"
        >
          Schedule Crypto Tax Review
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:border-white/50 font-medium px-10 h-14 rounded-xl"
        >
          Contact Us
        </Button>
      </div>

      {/* Urgency note */}
      <div className="mt-10 inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 rounded-full">
        <Clock className="w-4 h-4 text-red-400" />
        <span className="text-red-200 text-sm">
          Tax season deadline: April 15th - Don't wait until the last minute
        </span>
      </div>
    </div>
  </section>
);

const CryptoInvestors = () => {
  return (
    <>
      <head>
        <title>Crypto Tax Services | Tax Fluential Solutions</title>
        <meta name="description" content="Navigate crypto taxes with confidence. Expert guidance on DeFi, staking, NFTs, and digital asset taxation to keep you compliant and minimize liability." />
      </head>
      <div className="min-h-screen bg-cream">
        <Navigation />
        <main>
          <HeroSection />
          <PainPointsSection />
          <ServicesSection />
          <ComplexityVisual />
          <ProcessSection />
          <FAQSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default CryptoInvestors;
