import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroMotionBackground } from "@/components/hero-motion-background";
import {
  ArrowRight,
  Rocket,
  Shield,
  TrendingUp,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Building2,
  DollarSign,
  Target,
  Award,
  Lightbulb,
  Users,
  PiggyBank,
  FileText,
  Calculator,
  Briefcase,
  BarChart3,
  Clock,
  Zap,
  Layers,
  ArrowUpRight,
  Sparkles,
  Quote,
} from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: Building2,
    title: "Entity Selection & Structure",
    description:
      "Strategic comparison of LLC, S-Corp, and C-Corp structures to optimize for taxes, liability protection, and investor readiness.",
  },
  {
    icon: Lightbulb,
    title: "R&D Tax Credit",
    description:
      "Identify and claim valuable research and development credits—often worth $250K+ annually for qualifying tech and product companies.",
  },
  {
    icon: Award,
    title: "QSBS Planning",
    description:
      "Qualified Small Business Stock strategies that can exclude up to 100% of capital gains on a successful exit—potentially millions in tax savings.",
  },
  {
    icon: FileText,
    title: "Startup Expense Deductions",
    description:
      "Maximize Section 195 deductions and properly capitalize vs. expense costs to accelerate tax benefits in early years.",
  },
  {
    icon: Users,
    title: "Founder Compensation Strategy",
    description:
      "Optimal salary vs. distribution planning for founders, including reasonable compensation analysis for S-Corp compliance.",
  },
  {
    icon: Sparkles,
    title: "Equity Compensation Planning",
    description:
      "Tax-smart structuring of ISOs, NSOs, and RSUs for founders and employees—avoid costly surprises on exercise and vest events.",
  },
  {
    icon: PiggyBank,
    title: "Payroll Tax Optimization",
    description:
      "Strategic payroll timing, employment tax credits, and quarterly deposit optimization to preserve cash flow.",
  },
  {
    icon: Calculator,
    title: "Estimated Tax Planning",
    description:
      "Cash flow-aware quarterly tax planning that avoids penalties while maximizing working capital.",
  },
  {
    icon: Briefcase,
    title: "Exit & M&A Tax Planning",
    description:
      "Early-stage preparation for eventual sale, merger, or IPO—structure decisions now that save millions later.",
  },
];

const growthStages = [
  {
    stage: "Idea & Formation",
    label: "Stage 1",
    description: "Get the foundation right from day one",
    items: [
      "Entity selection (LLC, S-Corp, C-Corp)",
      "Founder equity structuring",
      "Initial accounting setup",
      "State registration strategy",
    ],
    accent: "from-blue-400 to-blue-500",
  },
  {
    stage: "Pre-Revenue & Seed",
    label: "Stage 2",
    description: "Maximize early-stage tax advantages",
    items: [
      "R&D credit documentation",
      "QSBS qualification tracking",
      "Startup expense optimization",
      "Investor-ready financials",
    ],
    accent: "from-indigo-400 to-indigo-500",
  },
  {
    stage: "Growth & Scale",
    label: "Stage 3",
    description: "Tax strategy that scales with you",
    items: [
      "Multi-state tax planning",
      "Employee equity programs",
      "Transfer pricing (if applicable)",
      "International expansion prep",
    ],
    accent: "from-violet-400 to-violet-500",
  },
  {
    stage: "Exit Preparation",
    label: "Stage 4",
    description: "Position for maximum after-tax proceeds",
    items: [
      "QSBS gain exclusion claims",
      "M&A transaction structuring",
      "Stock vs. asset sale analysis",
      "Earnout tax planning",
    ],
    accent: "from-purple-400 to-purple-500",
  },
];

const painPoints = [
  {
    icon: DollarSign,
    title: "Cash Flow Constraints",
    description:
      "Every dollar matters. We help preserve capital through strategic tax timing and credit monetization.",
    stat: "$50K+",
    statLabel: "Avg. First-Year Savings",
  },
  {
    icon: Layers,
    title: "Equity Complexity",
    description:
      "Stock options, vesting schedules, and 83(b) elections create landmines. We help you navigate them.",
    stat: "83(b)",
    statLabel: "Election Deadline: 30 Days",
  },
  {
    icon: Building2,
    title: "Entity Choice Paralysis",
    description:
      "LLC? S-Corp? C-Corp? The wrong choice can cost tens of thousands. We guide you to the optimal structure.",
    stat: "15-20%",
    statLabel: "Potential Tax Difference",
  },
];

const benefits = [
  {
    icon: TrendingUp,
    title: "Save From Day One",
    description:
      "Proper structure and strategy from inception can save hundreds of thousands over your company's life.",
  },
  {
    icon: Users,
    title: "Attract Investors",
    description:
      "Clean books, optimal entity structure, and documented R&D credits make due diligence smooth.",
  },
  {
    icon: Target,
    title: "Prepare for Exit",
    description:
      "Early QSBS qualification and documentation can mean millions in tax-free gains when you exit.",
  },
  {
    icon: Shield,
    title: "Stay Compliant",
    description:
      "Avoid the penalties, interest, and investor concerns that come from tax compliance failures.",
  },
];

const faqs = [
  {
    question: "Should my startup be an LLC, S-Corp, or C-Corp?",
    answer:
      "It depends on your funding plans, growth trajectory, and exit strategy. LLCs offer simplicity and pass-through taxation but are harder for VC investment. S-Corps can reduce self-employment taxes but have shareholder limits. C-Corps are preferred by institutional investors and enable QSBS benefits but face double taxation without proper planning. We analyze your specific situation to recommend the optimal structure—and can help restructure if you've already formed.",
  },
  {
    question: "What is QSBS and why does it matter?",
    answer:
      "Qualified Small Business Stock (QSBS) under Section 1202 can exclude 100% of capital gains (up to $10M or 10x basis) on qualifying C-Corp stock held for 5+ years. For a successful exit, this could save millions in federal taxes. However, strict requirements must be met from the start regarding entity type, business activities, and asset limits. We help ensure you're on track from day one and document everything needed to claim the exclusion.",
  },
  {
    question: "How do I know if my startup qualifies for R&D tax credits?",
    answer:
      "The R&D credit applies to activities involving technological uncertainty, experimentation, and qualified purposes—broader than most founders realize. Software development, product engineering, process improvements, and even certain prototyping can qualify. Startups can often claim credits against payroll taxes even before profitability. We conduct a comprehensive review of your activities to maximize your credit while ensuring audit-ready documentation.",
  },
  {
    question: "What is an 83(b) election and when should I file it?",
    answer:
      "An 83(b) election allows you to pay taxes on equity compensation at grant rather than vesting. If your company stock is worth little now but you expect significant appreciation, filing an 83(b) can save substantial taxes. The catch: you must file within 30 days of grant—no exceptions. We ensure founders and early employees understand their options and meet this critical deadline.",
  },
  {
    question: "How should I pay myself as a founder?",
    answer:
      "Founder compensation strategy depends on your entity type, profitability, and personal tax situation. S-Corp owners must take 'reasonable compensation' as salary (subject to employment taxes) but can take additional profits as distributions. C-Corp founders need to balance salary deductions against dividend/capital gains treatment. We design compensation structures that minimize total tax while maintaining IRS compliance.",
  },
  {
    question: "When should startups start thinking about tax planning?",
    answer:
      "Day one. Entity selection, founder equity structuring, and initial accounting practices all have long-term tax implications. Decisions made in the first months can cost or save hundreds of thousands later. Even pre-revenue startups should document R&D activities, structure equity properly, and choose the right entity. We offer startup-friendly engagements to get these foundations right from the start.",
  },
];

const HeroSection = () => (
  <section className="relative min-h-[75vh] flex items-center overflow-hidden pt-20">
    {/* Motion Background */}
    <HeroMotionBackground variant="blue" />
    
    {/* Dynamic gradient accents */}
    <div className="absolute top-20 right-[10%] w-[500px] h-[500px] rounded-full bg-blue-500/15 blur-3xl animate-float" />
    <div className="absolute bottom-10 left-[5%] w-80 h-80 rounded-full bg-indigo-500/20 blur-3xl animate-float" style={{ animationDelay: '3s' }} />
    <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-violet-500/10 blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 backdrop-blur-sm rounded-full mb-8 opacity-0 animate-fade-up">
          <Rocket className="w-4 h-4 text-blue-400" />
          <span className="text-blue-200 text-sm font-medium tracking-wide">
            Startup Tax Specialists
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] mb-6 opacity-0 animate-fade-up stagger-1">
          Tax Strategy for
          <span className="block text-gold-gradient mt-2">Growing Startups & SMBs</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-slate-300 leading-relaxed opacity-0 animate-fade-up stagger-2 max-w-2xl mb-10">
          Build tax-efficient foundations from day one. R&D credits, QSBS planning, 
          entity optimization, and exit preparation for founders who want to keep more of what they build.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up stagger-3">
          <Button
            size="lg"
            className="bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 h-14 rounded-xl shadow-lg shadow-blue-500/30 transition-all hover:shadow-xl hover:shadow-blue-500/40 group"
          >
            Schedule Startup Tax Consultation
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 bg-white/5 text-white hover:bg-white/10 hover:border-white/50 font-medium px-8 h-14 rounded-xl backdrop-blur-sm"
          >
            Explore Our Services
          </Button>
        </div>

        {/* Quick stats */}
        <div className="mt-12 grid grid-cols-3 gap-6 opacity-0 animate-fade-up stagger-4 max-w-xl">
          {[
            { value: "100%", label: "QSBS Gain Exclusion" },
            { value: "$250K+", label: "Avg R&D Credit Value" },
            { value: "30 Days", label: "83(b) Deadline" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-gold-400 mb-1">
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
          d="M0 80V30C320 70 640 10 960 50C1120 70 1320 30 1440 50V80H0Z"
          fill="#fdfcf9"
        />
      </svg>
    </div>
  </section>
);

const PainPointsSection = () => (
  <section className="py-24 bg-cream relative overflow-hidden">
    {/* Background */}
    <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-blue-100/60 to-transparent rounded-full blur-3xl" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full mb-6">
          <Zap className="w-4 h-4 text-amber-600" />
          <span className="text-amber-800 text-sm font-medium">
            The Startup Challenge
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Tax Decisions That Make or Break Startups
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Early choices around entity structure, equity, and compliance have massive long-term implications.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {painPoints.map((point) => (
          <Card
            key={point.title}
            className="group bg-white border-amber-200/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <CardContent className="p-0">
              {/* Warning accent */}
              <div className="h-1.5 bg-gradient-to-r from-amber-400 to-orange-400" />

              <div className="p-8">
                {/* Stat */}
                <div className="mb-6 text-center">
                  <div className="text-4xl font-serif font-bold text-amber-600 mb-1">
                    {point.stat}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-slate-500">
                    {point.statLabel}
                  </div>
                </div>

                <div className="w-12 h-12 mb-4 rounded-xl bg-amber-100 flex items-center justify-center mx-auto">
                  <point.icon className="w-6 h-6 text-amber-600" />
                </div>

                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3 text-center">
                  {point.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed text-center">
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
          Startup Tax Services
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Comprehensive tax strategy designed for founders and growing companies
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <Card
            key={service.title}
            className="group bg-white border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 card-hover overflow-hidden"
          >
            <CardContent className="p-0">
              {/* Gradient accent */}
              <div className="h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500" />

              <div className="p-8">
                <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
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

const GrowthStagesSection = () => (
  <section className="py-24 bg-navy-900 relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0">
      <div className="absolute top-20 left-[10%] w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-[15%] w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center shadow-xl">
          <BarChart3 className="w-8 h-8 text-white" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-4">
          Tax Strategy for Every Stage
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Your tax needs evolve as you grow. We're here for the entire journey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {growthStages.map((stage, index) => (
          <div
            key={stage.stage}
            className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
          >
            {/* Stage number */}
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${stage.accent} mb-4`}>
              <span className="text-xs font-bold text-white">{stage.label}</span>
            </div>

            <h3 className="font-serif text-xl font-semibold text-white mb-2">
              {stage.stage}
            </h3>
            <p className="text-sm text-slate-400 mb-4">
              {stage.description}
            </p>

            <ul className="space-y-2">
              {stage.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                  <CheckCircle className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Connection line (except last) */}
            {index < growthStages.length - 1 && (
              <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-white/20 to-transparent" />
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const BenefitsSection = () => (
  <section className="py-24 bg-slate-50 relative overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0 bg-grid-pattern opacity-50" />
    <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Why Startups Choose Us
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Tax strategy built for founders who want to build, scale, and exit successfully
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {benefits.map((benefit) => (
          <Card
            key={benefit.title}
            className="group bg-white border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 card-hover"
          >
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <benefit.icon className="w-8 h-8 text-gold-400" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const TestimonialSection = () => (
  <section className="py-24 bg-gradient-to-br from-cream via-white to-blue-50/30 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center shadow-xl shadow-blue-500/20">
          <Quote className="w-8 h-8 text-white" />
        </div>

        <blockquote className="font-serif text-2xl sm:text-3xl text-navy-900 leading-relaxed mb-8 italic">
          "Tax Fluential helped us set up our C-Corp correctly from day one for QSBS 
          benefits. When we exited three years later, we saved over $2M in capital gains 
          taxes. That's founder-changing money."
        </blockquote>

        <div className="flex items-center justify-center gap-4">
          <div className="w-14 h-14 rounded-full bg-navy-800 flex items-center justify-center">
            <Rocket className="w-7 h-7 text-gold-400" />
          </div>
          <div className="text-left">
            <div className="font-semibold text-navy-900">SaaS Founder</div>
            <div className="text-sm text-slate-600">Series A Startup, Acquired 2023</div>
          </div>
        </div>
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
      <span className="font-serif text-lg font-semibold text-navy-900 pr-4 group-hover:text-blue-500 transition-colors">
        {question}
      </span>
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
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
            Startup Tax Questions
          </h2>
          <p className="text-lg text-slate-600">
            Common questions from founders and early-stage companies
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
    {/* Background decoration */}
    <div className="absolute inset-0">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gold-500/10 rounded-full blur-2xl" />
    </div>

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
      <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center shadow-xl shadow-gold-500/30">
        <Rocket className="w-8 h-8 text-navy-900" />
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-6 leading-tight">
        Ready to Build Your Startup
        <span className="block text-gold-gradient">on a Tax-Smart Foundation?</span>
      </h2>
      <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
        Schedule a complimentary startup tax consultation to discover how proper 
        structure, credits, and planning can save you hundreds of thousands as you grow.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          size="lg"
          className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-10 h-14 rounded-xl shadow-lg shadow-gold-500/30 transition-all hover:shadow-xl hover:shadow-gold-500/40 group"
        >
          Schedule Your Startup Consultation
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
    </div>
  </section>
);

const Startups = () => {
  return (
    <>
      <head>
        <title>Startup Tax Strategy | Tax Fluential Solutions</title>
        <meta name="description" content="Build tax-efficient foundations for your startup. Expert guidance on entity selection, R&D credits, QSBS planning, and equity compensation." />
      </head>
      <div className="min-h-screen bg-cream">
        <Navigation />
        <main>
          <HeroSection />
          <PainPointsSection />
          <ServicesSection />
          <GrowthStagesSection />
          <BenefitsSection />
          <TestimonialSection />
          <FAQSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Startups;
