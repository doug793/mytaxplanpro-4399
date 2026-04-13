import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Metadata } from "@/components/metadata";
import { HeroMotionBackground } from "@/components/hero-motion-background";
import {
  ArrowRight,
  Building,
  Shield,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Home,
  Key,
  Landmark,
  FileText,
  DollarSign,
  BarChart3,
  Building2,
  Calculator,
  Clock,
  Scale,
  Users,
  Repeat,
  PiggyBank,
  Target,
  MapPin,
  Calendar,
  Percent,
  RefreshCw,
  Warehouse,
  Hotel,
  Store,
  Quote,
} from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: RefreshCw,
    title: "1031 Like-Kind Exchanges",
    description:
      "Strategic planning and execution of tax-deferred exchanges to defer capital gains and grow your real estate portfolio.",
  },
  {
    icon: BarChart3,
    title: "Cost Segregation Studies",
    description:
      "Accelerate depreciation deductions by identifying and reclassifying building components for faster tax write-offs.",
  },
  {
    icon: Scale,
    title: "Passive Activity Loss Strategy",
    description:
      "Navigate passive loss limitations and develop strategies to maximize deductions against other income sources.",
  },
  {
    icon: Users,
    title: "Real Estate Professional Status",
    description:
      "Qualify for REPS status to unlock unlimited loss deductions against ordinary income through proper documentation.",
  },
  {
    icon: Landmark,
    title: "Opportunity Zone Investments",
    description:
      "Leverage Qualified Opportunity Zone funds for capital gains deferral and potential tax-free appreciation.",
  },
  {
    icon: Hotel,
    title: "Short-Term Rental Optimization",
    description:
      "Tax strategies specific to Airbnb, VRBO, and vacation rentals including average rental period analysis.",
  },
  {
    icon: Calculator,
    title: "Depreciation Strategies",
    description:
      "Maximize MACRS depreciation, bonus depreciation, and Section 179 deductions for real estate improvements.",
  },
  {
    icon: Building2,
    title: "Entity Structuring",
    description:
      "Optimal LLC, LP, or S-Corp structures for real estate holdings with liability protection and tax efficiency.",
  },
  {
    icon: PiggyBank,
    title: "Self-Directed IRA Investments",
    description:
      "Navigate the rules for real estate investments within self-directed retirement accounts for tax-advantaged growth.",
  },
  {
    icon: FileText,
    title: "Installment Sales Planning",
    description:
      "Structure property sales to spread gain recognition over time and manage tax bracket exposure.",
  },
  {
    icon: Shield,
    title: "Capital Gains Strategies",
    description:
      "Section 121 exclusions, deferral strategies, and long-term planning to minimize capital gains tax on sales.",
  },
  {
    icon: Target,
    title: "Property Management Deductions",
    description:
      "Maximize deductible expenses for property managers including travel, home office, and operating costs.",
  },
];

const investorTypes = [
  { name: "Single-Family Landlords", icon: Home, color: "from-emerald-500 to-emerald-600" },
  { name: "Multi-Family Investors", icon: Building, color: "from-teal-500 to-teal-600" },
  { name: "Commercial Property", icon: Store, color: "from-slate-500 to-slate-600" },
  { name: "Fix & Flip", icon: RefreshCw, color: "from-amber-500 to-amber-600" },
  { name: "Short-Term Rentals", icon: Hotel, color: "from-rose-500 to-rose-600" },
  { name: "Property Managers", icon: Key, color: "from-indigo-500 to-indigo-600" },
];

const painPoints = [
  {
    icon: Clock,
    title: "1031 Exchange Deadlines",
    description:
      "Missing the 45-day identification or 180-day closing deadline means losing your tax deferral. We ensure you never miss a critical date.",
    stat: "45 Days",
    statLabel: "ID Deadline",
  },
  {
    icon: Scale,
    title: "Passive Loss Limitations",
    description:
      "Rental losses blocked by passive activity rules? Learn strategies to unlock suspended losses and offset other income.",
    stat: "$25K",
    statLabel: "Annual Rental Loss Allowance",
  },
  {
    icon: Users,
    title: "REPS Qualification",
    description:
      "Real Estate Professional Status requires 750+ hours AND more than half your working time in real estate. We help you qualify and document.",
    stat: "750+",
    statLabel: "Hours Required",
  },
];

const benefits = [
  {
    icon: RefreshCw,
    title: "Defer & Eliminate Capital Gains",
    description:
      "Use 1031 exchanges, Opportunity Zones, and installment sales to defer gains indefinitely—or eliminate them entirely with basis step-up.",
  },
  {
    icon: BarChart3,
    title: "Maximize Depreciation",
    description:
      "Cost segregation and bonus depreciation can generate hundreds of thousands in first-year deductions on a single property.",
  },
  {
    icon: Users,
    title: "Achieve REPS Status",
    description:
      "Proper REPS qualification unlocks unlimited rental loss deductions against ordinary income—a game-changer for high earners.",
  },
  {
    icon: TrendingUp,
    title: "Build Wealth Tax-Efficiently",
    description:
      "Strategic entity structures, reinvestment timing, and exit planning to maximize after-tax wealth accumulation.",
  },
];

const stats = [
  { value: "100%", label: "Bonus Depreciation", sublabel: "(through 2026)" },
  { value: "$500K", label: "Section 121 Exclusion", sublabel: "(married)" },
  { value: "0%", label: "Tax on 1031 Exchange", sublabel: "(properly executed)" },
];

const faqs = [
  {
    question: "How does a 1031 exchange work and what are the deadlines?",
    answer:
      "A 1031 exchange allows you to defer capital gains tax when you sell investment property and reinvest in like-kind property. You have 45 days from closing to identify replacement properties (up to 3 properties or unlimited if value is ≤200% of sold property) and 180 days to close. The exchange must be facilitated by a Qualified Intermediary who holds the funds. Both properties must be investment or business use—your primary residence doesn't qualify. We help you navigate these rules to ensure a compliant exchange.",
  },
  {
    question: "What is cost segregation and how much can it save me?",
    answer:
      "Cost segregation is an engineering-based study that reclassifies building components from 39-year (commercial) or 27.5-year (residential) depreciation to 5, 7, or 15-year classes. Combined with bonus depreciation, you can potentially deduct 60-80% of a building's cost in year one. For example, a $1 million rental property might generate $200,000-$400,000 in first-year depreciation deductions. Cost seg typically makes sense for properties worth $500K+ and requires a qualified study to withstand IRS scrutiny.",
  },
  {
    question: "How do I qualify for Real Estate Professional Status (REPS)?",
    answer:
      "REPS requires meeting two tests: (1) You must spend more than 750 hours during the year in real property trades or businesses in which you materially participate, AND (2) more than half of your total working hours must be in these real estate activities. If married and filing jointly, only one spouse needs to qualify. The benefit is that rental losses become non-passive, meaning they can offset unlimited W-2 or business income. Documentation is critical—we help you track hours and establish proper grouping elections.",
  },
  {
    question: "What are the tax benefits of short-term rentals (Airbnb/VRBO)?",
    answer:
      "Short-term rentals have unique tax benefits. If average guest stay is 7 days or less, the rental is automatically treated as non-passive if you materially participate—you don't need REPS. Combined with cost segregation, this can create massive deductions against ordinary income. However, if average stay exceeds 7 days, it's treated as a regular rental. We analyze your rental patterns and help structure your properties for maximum tax advantage.",
  },
  {
    question: "Should I hold rental properties in an LLC?",
    answer:
      "Generally yes, but the structure matters. A single-member LLC provides liability protection while being tax-neutral (disregarded entity). For multiple properties, consider separate LLCs for each property held under a parent LLC for management efficiency. S-Corps rarely make sense for rental properties due to the limitation on using passive losses. We help design an entity structure that balances liability protection, tax efficiency, and administrative simplicity.",
  },
  {
    question: "How can I avoid paying capital gains tax when I sell?",
    answer:
      "Several strategies exist: (1) 1031 exchange into another property, (2) Convert to primary residence for 2+ years to use Section 121 exclusion ($250K/$500K), (3) Invest gains into Qualified Opportunity Zone fund, (4) Installment sale to spread gains over time, (5) Hold until death for stepped-up basis (heirs inherit at current market value). The best strategy depends on your goals, timeline, and overall financial situation. Often we combine multiple strategies for optimal results.",
  },
];

const HeroSection = () => (
  <section className="relative min-h-[75vh] flex items-center overflow-hidden pt-20">
    {/* Motion Background */}
    <HeroMotionBackground variant="emerald" />
    
    {/* Dynamic gradient accents - forest green / slate blue */}
    <div className="absolute top-20 right-[10%] w-[500px] h-[500px] rounded-full bg-emerald-500/15 blur-3xl animate-float" />
    <div className="absolute bottom-10 left-[5%] w-80 h-80 rounded-full bg-teal-500/20 blur-3xl animate-float" style={{ animationDelay: '3s' }} />
    <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-gold-500/10 blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 backdrop-blur-sm rounded-full mb-8 opacity-0 animate-fade-up">
          <Building className="w-4 h-4 text-emerald-400" />
          <span className="text-emerald-200 text-sm font-medium tracking-wide">
            Real Estate Tax Specialists
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] mb-6 opacity-0 animate-fade-up stagger-1">
          Tax Strategies for
          <span className="block text-gold-gradient mt-2">Real Estate Investors</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-slate-300 leading-relaxed opacity-0 animate-fade-up stagger-2 max-w-2xl mb-10">
          Maximize returns with 1031 exchanges, cost segregation, REPS qualification, and tax-efficient 
          strategies designed for landlords, investors, and property managers.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up stagger-3">
          <Button
            size="lg"
            className="bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-8 h-14 rounded-xl shadow-lg shadow-emerald-500/30 transition-all hover:shadow-xl hover:shadow-emerald-500/40 group"
          >
            Schedule Real Estate Tax Consultation
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 bg-white/5 text-white hover:bg-white/10 hover:border-white/50 font-medium px-8 h-14 rounded-xl backdrop-blur-sm"
          >
            View Our Services
          </Button>
        </div>

        {/* Quick stats */}
        <div className="mt-12 grid grid-cols-3 gap-6 opacity-0 animate-fade-up stagger-4 max-w-xl">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-gold-400 mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">
                {stat.label}
              </div>
              <div className="text-[10px] text-slate-500">
                {stat.sublabel}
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

const InvestorTypesSection = () => (
  <section className="py-16 bg-cream relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <p className="text-slate-600 font-medium">Serving All Real Estate Investors</p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-4">
        {investorTypes.map((type) => (
          <div
            key={type.name}
            className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl border border-slate-200/60 shadow-sm hover:shadow-lg hover:border-emerald-200 transition-all duration-300 group"
          >
            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${type.color} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
              <type.icon className="w-5 h-5 text-white" />
            </div>
            <span className="font-medium text-navy-800">{type.name}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const PainPointsSection = () => (
  <section className="py-24 bg-white relative overflow-hidden">
    {/* Background */}
    <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-emerald-100/60 to-transparent rounded-full blur-3xl" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full mb-6">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <span className="text-amber-800 text-sm font-medium">
            Real Estate Tax Challenges
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Unique Challenges You Face
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Real estate investing offers incredible tax advantages—but only if you navigate the complex rules correctly
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {painPoints.map((point, index) => (
          <Card
            key={point.title}
            className="bg-gradient-to-br from-white to-slate-50 border-slate-200/60 shadow-md hover:shadow-xl transition-all duration-300 card-hover overflow-hidden"
          >
            <CardContent className="p-0">
              <div className="h-1 bg-gradient-to-r from-amber-400 to-orange-500" />
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-amber-100 flex items-center justify-center">
                    <point.icon className="w-7 h-7 text-amber-600" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-serif font-bold text-navy-900">
                      {point.stat}
                    </div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider">
                      {point.statLabel}
                    </div>
                  </div>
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
  <section className="py-24 bg-slate-50 relative overflow-hidden bg-grid-pattern">
    <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-transparent to-white/80" />
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Real Estate Tax Services
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Comprehensive tax strategies to maximize returns and minimize tax liability on your real estate investments
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <Card
            key={service.title}
            className="bg-white border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 card-hover"
          >
            <CardContent className="p-8">
              <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-navy-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const BenefitsSection = () => (
  <section className="py-24 bg-navy-900 relative overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left - Visual */}
        <div className="bg-gradient-to-br from-navy-800/80 to-navy-900/80 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/20 rounded-full mb-4">
              <Building className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-300 text-xs font-medium uppercase tracking-wider">
                Example Tax Savings
              </span>
            </div>
            <h3 className="font-serif text-2xl font-semibold text-white">
              Cost Segregation Impact
            </h3>
          </div>

          {/* Tax savings visualization */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "$1M", label: "Property Purchase", icon: Building2 },
              { value: "27.5 yr", label: "Standard Depreciation", icon: Clock },
              { value: "$36K", label: "Annual Deduction", icon: Calculator },
              { value: "→", label: "With Cost Seg", icon: RefreshCw },
              { value: "5-15 yr", label: "Accelerated Classes", icon: BarChart3 },
              { value: "$350K+", label: "Year 1 Deduction", icon: TrendingUp },
            ].map((item, index) => (
              <div
                key={item.label}
                className={`p-4 rounded-xl ${
                  index === 5
                    ? "bg-green-500/20 border border-green-500/30"
                    : "bg-navy-800/50 border border-white/5"
                }`}
              >
                <item.icon
                  className={`w-5 h-5 mb-2 ${
                    index === 5 ? "text-green-400" : "text-emerald-400"
                  }`}
                />
                <div
                  className={`font-serif text-2xl font-bold ${
                    index === 5 ? "text-green-400" : "text-white"
                  }`}
                >
                  {item.value}
                </div>
                <div className="text-xs text-slate-400">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Success message */}
          <div className="mt-8 p-4 bg-green-500/10 rounded-xl border border-green-500/20">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-green-300 font-medium text-sm mb-1">
                  10x First-Year Deductions
                </div>
                <div className="text-slate-400 text-xs leading-relaxed">
                  Cost segregation combined with bonus depreciation can accelerate 
                  deductions by a factor of 10 in the first year of ownership.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Benefits */}
        <div>
          <div className="w-16 h-[3px] bg-gradient-to-r from-emerald-400 to-teal-500 mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-6 leading-tight">
            Why Investors
            <span className="text-gold-gradient"> Choose Us</span>
          </h2>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            We speak real estate. From 1031 exchanges and cost segregation 
            to REPS qualification and entity structuring—we maximize every tax advantage.
          </p>

          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div key={benefit.title} className="flex items-start gap-4">
                <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                  <benefit.icon className="w-5 h-5 text-emerald-400" />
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
  <section className="py-24 bg-gradient-to-br from-cream via-white to-emerald-50/30 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Our Real Estate Tax Process
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          A systematic approach to real estate tax planning and optimization
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            step: "01",
            title: "Portfolio Review",
            description:
              "Analyze your current holdings, entity structures, and depreciation schedules for optimization opportunities.",
            icon: BarChart3,
          },
          {
            step: "02",
            title: "Strategy Design",
            description:
              "Develop a customized tax strategy addressing 1031 exchanges, cost segregation, and REPS qualification.",
            icon: Target,
          },
          {
            step: "03",
            title: "Implementation",
            description:
              "Execute strategies with proper documentation, coordinate with QIs for exchanges, and commission cost seg studies.",
            icon: Settings,
          },
          {
            step: "04",
            title: "Ongoing Optimization",
            description:
              "Monitor portfolio changes, track REPS hours, and adjust strategies as you acquire or dispose of properties.",
            icon: RefreshCw,
          },
        ].map((item, index) => (
          <div key={item.step} className="relative">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200/60 card-hover h-full">
              {/* Step number */}
              <div className="absolute -top-4 left-8 w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">{item.step}</span>
              </div>

              <div className="pt-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-6">
                  <item.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>

            {/* Connector line */}
            {index < 3 && (
              <div className="hidden lg:block absolute top-1/2 -right-4 w-8 border-t-2 border-dashed border-emerald-300" />
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Settings = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-emerald-100/40 to-transparent rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="gold-line mx-auto mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
            Real Estate Tax FAQs
          </h2>
          <p className="text-lg text-slate-600">
            Common questions about real estate tax strategies and planning
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-slate-50 rounded-xl border border-slate-200/60 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-100/50 transition-colors"
              >
                <span className="font-serif text-lg font-semibold text-navy-900 pr-4">
                  {faq.question}
                </span>
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-emerald-600" />
                  )}
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialSection = () => (
  <section className="py-24 bg-gradient-to-br from-emerald-900 via-[#0f3028] to-navy-900 relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl" />
    </div>

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center">
        <Quote className="w-16 h-16 mx-auto text-emerald-500/30 mb-8" />
        
        <blockquote className="font-serif text-2xl sm:text-3xl text-white leading-relaxed mb-8">
          "With their cost segregation strategy and 1031 exchange planning, we've deferred over 
          <span className="text-gold-400"> $500,000 in capital gains</span> while growing our portfolio 
          from 3 to 12 properties."
        </blockquote>

        <div className="flex items-center justify-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
            <span className="text-white font-serif font-bold text-xl">MJ</span>
          </div>
          <div className="text-left">
            <div className="text-white font-medium">Multi-Family Investor</div>
            <div className="text-emerald-300 text-sm">12 Properties, $8M Portfolio</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const CTASection = () => (
  <section className="py-24 bg-cream relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-gold-200/50 to-transparent rounded-full blur-3xl" />

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
      <div className="gold-line mx-auto mb-6" />
      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-6 leading-tight">
        Ready to Optimize Your <span className="text-gold-500">Real Estate Taxes</span>?
      </h2>
      <p className="text-lg text-navy-700 mb-10 max-w-2xl mx-auto leading-relaxed">
        Schedule a consultation with our real estate tax specialists. We'll analyze your portfolio 
        and identify strategies to defer taxes, accelerate deductions, and build wealth more efficiently.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          size="lg"
          className="bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-10 h-14 rounded-xl shadow-lg shadow-emerald-500/30 transition-all hover:shadow-xl hover:shadow-emerald-500/40 group"
        >
          Schedule Real Estate Tax Consultation
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="border-navy-300 text-navy-800 hover:bg-navy-50 font-medium px-8 h-14 rounded-xl"
        >
          Call (555) 123-4567
        </Button>
      </div>

      {/* Trust indicators */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-500" />
          <span>No obligation</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-500" />
          <span>Free initial assessment</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-500" />
          <span>Nationwide service</span>
        </div>
      </div>
    </div>
  </section>
);

export default function RealEstate() {
  return (
    <>
      <Metadata
        title="Real Estate Tax Strategies | Tax Fluential Solutions"
        description="Tax strategies for real estate investors, landlords, and property managers. 1031 exchanges, cost segregation, REPS qualification, and more."
      />
      <Navigation />
      <main>
        <HeroSection />
        <InvestorTypesSection />
        <PainPointsSection />
        <ServicesSection />
        <BenefitsSection />
        <ProcessSection />
        <TestimonialSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
