import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroMotionBackground } from "@/components/hero-motion-background";
import {
  ArrowRight,
  Wrench,
  Shield,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  HardHat,
  Hammer,
  Ruler,
  FileText,
  DollarSign,
  BarChart3,
  Building2,
  Truck,
  Calculator,
  BookOpen,
  Clock,
  Scale,
  Users,
  Zap,
  Settings,
  Warehouse,
  CircuitBoard,
  Flame,
  Droplets,
  Home,
  Layers,
  Target,
  Quote,
} from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: BarChart3,
    title: "Accounting Method Selection",
    description:
      "Strategic choice between percentage of completion and completed contract methods to optimize tax timing and cash flow.",
  },
  {
    icon: BookOpen,
    title: "Job Costing & Project Accounting",
    description:
      "Accurate project-level tracking of costs, overhead allocation, and profitability analysis for each contract.",
  },
  {
    icon: Truck,
    title: "Equipment Depreciation Strategies",
    description:
      "Maximize Section 179 and bonus depreciation to accelerate equipment deductions and preserve cash for operations.",
  },
  {
    icon: FileText,
    title: "Licensing & Bonding Guidance",
    description:
      "Navigate contractor licensing requirements and bonding considerations with proper tax treatment.",
  },
  {
    icon: Users,
    title: "Worker Classification Compliance",
    description:
      "Proper 1099 vs W-2 classification to avoid costly IRS and state audits on worker misclassification.",
  },
  {
    icon: Calculator,
    title: "QBI Deduction Optimization",
    description:
      "Maximize your 20% Qualified Business Income deduction with strategies specific to contractor income levels.",
  },
  {
    icon: Clock,
    title: "Retainage Accounting",
    description:
      "Proper handling of retention amounts with correct revenue recognition and tax timing strategies.",
  },
  {
    icon: Scale,
    title: "Change Order & Claims Treatment",
    description:
      "Navigate tax implications of change orders, disputed amounts, and contract claims with audit-ready documentation.",
  },
  {
    icon: Shield,
    title: "Union & Prevailing Wage Compliance",
    description:
      "Tax-efficient handling of union dues, benefits, and prevailing wage requirements on government contracts.",
  },
];

const contractorTypes = [
  { name: "Electrical", icon: Zap, color: "from-amber-400 to-amber-500" },
  { name: "Plumbing", icon: Droplets, color: "from-blue-400 to-blue-500" },
  { name: "HVAC", icon: Flame, color: "from-orange-400 to-orange-500" },
  { name: "Roofing", icon: Home, color: "from-slate-500 to-slate-600" },
  { name: "General", icon: Building2, color: "from-navy-500 to-navy-600" },
  { name: "Concrete/Masonry", icon: Layers, color: "from-stone-400 to-stone-500" },
];

const painPoints = [
  {
    icon: Clock,
    title: "Cash Flow Timing",
    description:
      "Retainage holds and payment delays create cash crunches. We help manage tax obligations around your actual cash position.",
    stat: "10%",
    statLabel: "Typical Retainage Hold",
  },
  {
    icon: Users,
    title: "Worker Classification Audits",
    description:
      "IRS and state agencies aggressively audit contractors for worker misclassification. Penalties include back taxes, interest, and fines.",
    stat: "$50K+",
    statLabel: "Average Audit Cost",
  },
  {
    icon: Truck,
    title: "Equipment Decisions",
    description:
      "Buy vs lease, new vs used, timing purchases—each choice has major tax implications that affect your bottom line for years.",
    stat: "100%",
    statLabel: "Bonus Depreciation (2024)",
  },
];

const benefits = [
  {
    icon: Truck,
    title: "Maximize Equipment Deductions",
    description:
      "Strategic timing of equipment purchases with Section 179 and bonus depreciation to reduce taxable income when it matters most.",
  },
  {
    icon: Shield,
    title: "Avoid Classification Penalties",
    description:
      "Proper worker classification documentation and practices that withstand IRS and state labor audits.",
  },
  {
    icon: TrendingUp,
    title: "Improve Cash Flow",
    description:
      "Tax timing strategies aligned with your project cycles, retainage, and actual cash position—not just paper income.",
  },
  {
    icon: Target,
    title: "Project-Level Clarity",
    description:
      "Know exactly which jobs are profitable with proper job costing that feeds directly into tax-optimized planning.",
  },
];

const faqs = [
  {
    question: "What's the difference between percentage of completion and completed contract method?",
    answer:
      "Percentage of completion recognizes income as work progresses, based on costs incurred relative to total estimated costs. Completed contract defers all income until the project is substantially complete. The right choice depends on your contract sizes, project duration, and cash flow needs. Generally, completed contract is better for tax deferral if you qualify, but percentage of completion is required for certain large contracts or if your average annual receipts exceed $27 million. We analyze your specific situation to recommend the optimal method.",
  },
  {
    question: "How should I handle retainage on my taxes?",
    answer:
      "Retainage creates a timing difference between when you earn income and when you receive payment. Under the accrual method, you generally recognize revenue when earned, even if retainage is held back. However, strategic structuring of your accounting method and contract terms can help manage this. We help contractors optimize retainage treatment to align tax obligations with actual cash flow, including look-back calculations and alternative methods where applicable.",
  },
  {
    question: "Can I deduct the full cost of equipment I buy this year?",
    answer:
      "In most cases, yes. Section 179 allows you to deduct up to $1.16 million (2024) of qualified equipment in the year you place it in service. Additionally, 100% bonus depreciation is available for equipment placed in service before 2027 (phasing down after 2026). This can create massive first-year deductions. However, strategic timing may be valuable—sometimes it's better to defer deductions to years with higher income. We model different scenarios to maximize your after-tax position.",
  },
  {
    question: "What's the risk if I classify workers as 1099 when they should be W-2?",
    answer:
      "Worker misclassification is one of the IRS's top audit priorities for contractors. If audited and found non-compliant, you could owe: back employment taxes (Social Security, Medicare) on all misclassified workers, plus interest; failure to withhold penalties (up to 20% of wages); state unemployment taxes and penalties; and potential state labor law violations with separate fines. We help establish proper classification practices and documentation that withstand scrutiny.",
  },
  {
    question: "How does the QBI deduction work for contractors?",
    answer:
      "The Qualified Business Income deduction allows eligible businesses to deduct up to 20% of qualified business income. For contractors operating as pass-through entities (S-Corps, LLCs, sole proprietors), this can mean significant tax savings. However, there are income thresholds and limitations—at higher income levels, your deduction may be limited by W-2 wages paid or the UBIA of qualified property. We structure your compensation and entity to maximize this deduction.",
  },
  {
    question: "Should my contracting business be an LLC, S-Corp, or C-Corp?",
    answer:
      "Most contractors operate as LLCs taxed as S-Corps, which provides liability protection while allowing pass-through taxation and potential self-employment tax savings. However, the right structure depends on your revenue, profit margins, and exit plans. S-Corps require reasonable owner compensation, which has trade-offs. We analyze your specific numbers to determine whether an S-Corp election will actually save you money—sometimes it doesn't.",
  },
];

const HeroSection = () => (
  <section className="relative min-h-[75vh] flex items-center overflow-hidden pt-20">
    {/* Motion Background */}
    <HeroMotionBackground variant="violet" />
    
    {/* Dynamic gradient accents */}
    <div className="absolute top-20 right-[10%] w-[500px] h-[500px] rounded-full bg-violet-500/15 blur-3xl animate-float" />
    <div className="absolute bottom-10 left-[5%] w-80 h-80 rounded-full bg-purple-500/20 blur-3xl animate-float" style={{ animationDelay: '3s' }} />
    <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-gold-500/10 blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/20 backdrop-blur-sm rounded-full mb-8 opacity-0 animate-fade-up">
          <HardHat className="w-4 h-4 text-violet-400" />
          <span className="text-violet-200 text-sm font-medium tracking-wide">
            Contractor Tax Specialists
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] mb-6 opacity-0 animate-fade-up stagger-1">
          Tax Solutions for
          <span className="block text-gold-gradient mt-2">Specialty Contractors</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-slate-300 leading-relaxed opacity-0 animate-fade-up stagger-2 max-w-2xl mb-10">
          Industry-specific tax strategies for construction professionals. Maximize equipment deductions, 
          navigate worker classification, and optimize cash flow around your project cycles.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up stagger-3">
          <Button
            size="lg"
            className="bg-violet-500 hover:bg-violet-400 text-white font-semibold px-8 h-14 rounded-xl shadow-lg shadow-violet-500/30 transition-all hover:shadow-xl hover:shadow-violet-500/40 group"
          >
            Schedule Contractor Tax Consultation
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
          {[
            { value: "$1.16M", label: "Section 179 Limit" },
            { value: "100%", label: "Bonus Depreciation" },
            { value: "20%", label: "QBI Deduction" },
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

const ContractorTypesSection = () => (
  <section className="py-16 bg-cream relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <p className="text-slate-600 font-medium">Serving All Specialty Trades</p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-4">
        {contractorTypes.map((type) => (
          <div
            key={type.name}
            className="flex items-center gap-3 px-6 py-3 bg-white rounded-xl border border-slate-200/60 shadow-sm hover:shadow-lg hover:border-violet-200 transition-all duration-300 group"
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
    <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-violet-100/60 to-transparent rounded-full blur-3xl" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 rounded-full mb-6">
          <AlertTriangle className="w-4 h-4 text-amber-600" />
          <span className="text-amber-800 text-sm font-medium">
            Contractor Tax Challenges
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Unique Issues You Face
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Construction businesses deal with complex tax challenges that most accountants don't understand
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
          Contractor Tax Services
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Specialized expertise in the unique tax challenges facing construction professionals
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <Card
            key={service.title}
            className="bg-white border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 card-hover"
          >
            <CardContent className="p-8">
              <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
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
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-violet-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left - Visual */}
        <div className="bg-gradient-to-br from-navy-800/80 to-navy-900/80 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-violet-500/20 rounded-full mb-4">
              <Wrench className="w-4 h-4 text-violet-400" />
              <span className="text-violet-300 text-xs font-medium uppercase tracking-wider">
                Typical Contractor Scenario
              </span>
            </div>
            <h3 className="font-serif text-2xl font-semibold text-white">
              Your Equipment & Tax Strategy
            </h3>
          </div>

          {/* Equipment visualization */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "$250K", label: "Equipment Purchase", icon: Truck },
              { value: "$250K", label: "Year 1 Deduction", icon: Calculator },
              { value: "$0", label: "With Section 179", icon: DollarSign },
              { value: "~$75K", label: "Tax Savings", icon: TrendingUp },
              { value: "20%", label: "QBI Deduction", icon: BarChart3 },
              { value: "30%+", label: "Effective Tax Rate", icon: Scale },
            ].map((item, index) => (
              <div
                key={item.label}
                className={`p-4 rounded-xl ${
                  index === 3
                    ? "bg-green-500/20 border border-green-500/30"
                    : "bg-navy-800/50 border border-white/5"
                }`}
              >
                <item.icon
                  className={`w-5 h-5 mb-2 ${
                    index === 3 ? "text-green-400" : "text-violet-400"
                  }`}
                />
                <div
                  className={`font-serif text-2xl font-bold ${
                    index === 3 ? "text-green-400" : "text-white"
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
                  Strategic Equipment Timing
                </div>
                <div className="text-slate-400 text-xs leading-relaxed">
                  Proper timing of equipment purchases can save tens of thousands 
                  in taxes while keeping equipment for your projects.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Benefits */}
        <div>
          <div className="w-16 h-[3px] bg-gradient-to-r from-violet-400 to-purple-500 mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-6 leading-tight">
            Why Contractors
            <span className="text-gold-gradient"> Choose Us</span>
          </h2>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            We understand the construction industry. From retainage and job costing 
            to worker classification and equipment decisions—we speak your language.
          </p>

          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div key={benefit.title} className="flex items-start gap-4">
                <div className="w-10 h-10 flex-shrink-0 rounded-xl bg-violet-500/20 flex items-center justify-center">
                  <benefit.icon className="w-5 h-5 text-violet-400" />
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
  <section className="py-24 bg-gradient-to-br from-cream via-white to-violet-50/30 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Our Contractor Tax Process
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          A systematic approach to contractor tax planning and optimization
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            step: "01",
            title: "Assess",
            description:
              "Review your current entity structure, accounting methods, and tax position for optimization opportunities.",
            icon: BarChart3,
          },
          {
            step: "02",
            title: "Strategize",
            description:
              "Develop a customized tax strategy around your equipment needs, project cycles, and cash flow patterns.",
            icon: Target,
          },
          {
            step: "03",
            title: "Implement",
            description:
              "Execute strategies including entity restructuring, accounting method elections, and depreciation planning.",
            icon: Settings,
          },
          {
            step: "04",
            title: "Optimize",
            description:
              "Ongoing monitoring and adjustment to maximize deductions and maintain compliance year-round.",
            icon: TrendingUp,
          },
        ].map((item, index) => (
          <div key={item.step} className="relative">
            {/* Connector line */}
            {index < 3 && (
              <div className="hidden lg:block absolute top-12 left-[60%] w-full h-[2px] bg-gradient-to-r from-violet-500/50 to-transparent" />
            )}

            <Card className="bg-white border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
              <CardContent className="p-8 text-center">
                {/* Step number */}
                <div className="text-5xl font-serif font-bold text-violet-500/20 mb-4">
                  {item.step}
                </div>
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg">
                  <item.icon className="w-6 h-6 text-white" />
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
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) => (
  <div className="border-b border-slate-200 last:border-0">
    <button
      onClick={onClick}
      className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
    >
      <span className="font-serif text-lg font-medium text-navy-900 group-hover:text-violet-600 transition-colors pr-4">
        {question}
      </span>
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 group-hover:bg-violet-100 flex items-center justify-center transition-colors">
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-violet-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-500 group-hover:text-violet-500" />
        )}
      </div>
    </button>
    <div
      className={`overflow-hidden transition-all duration-300 ${
        isOpen ? "max-h-96 pb-6" : "max-h-0"
      }`}
    >
      <p className="text-slate-600 leading-relaxed">{answer}</p>
    </div>
  </div>
);

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="gold-line mx-auto mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
            Contractor Tax FAQ
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Common questions about tax planning for specialty contractors
          </p>
        </div>

        <Card className="bg-white border-slate-200/60 shadow-lg">
          <CardContent className="p-8">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

const TestimonialSection = () => (
  <section className="py-24 bg-slate-50 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-violet-100/60 to-transparent rounded-full blur-3xl" />
    
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-xl shadow-violet-500/30">
          <Quote className="w-8 h-8 text-white" />
        </div>
        
        <blockquote className="font-serif text-2xl sm:text-3xl text-navy-900 leading-relaxed mb-8">
          "They understand the construction business. The equipment depreciation strategy alone 
          saved us over $60,000 in the first year, and now our job costing actually makes sense for tax planning."
        </blockquote>
        
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-full bg-navy-800 flex items-center justify-center">
            <span className="text-gold-400 font-serif font-bold">JM</span>
          </div>
          <div className="text-left">
            <div className="font-medium text-navy-900">John M.</div>
            <div className="text-sm text-slate-600">Owner, Precision Electric LLC</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const CTASection = () => (
  <section className="py-24 bg-navy-900 relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/15 rounded-full blur-2xl" />
    </div>

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
      <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center shadow-xl shadow-gold-500/30">
        <HardHat className="w-8 h-8 text-navy-900" />
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-6 leading-tight">
        Ready to Optimize Your
        <span className="block text-gold-gradient">Contractor Tax Strategy?</span>
      </h2>
      <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
        Schedule a consultation to discover how industry-specific tax strategies 
        can maximize your deductions and improve your cash flow.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          size="lg"
          className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-10 h-14 rounded-xl shadow-lg shadow-gold-500/30 transition-all hover:shadow-xl hover:shadow-gold-500/40 group"
        >
          Schedule Your Consultation
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:border-white/50 font-medium px-10 h-14 rounded-xl"
        >
          Call (555) 123-4567
        </Button>
      </div>
    </div>
  </section>
);

const Contractors = () => {
  return (
    <>
      <head>
        <title>Contractor Tax Solutions | Tax Fluential Solutions</title>
        <meta name="description" content="Specialized tax planning for specialty contractors and construction businesses. Expert guidance on accounting methods, equipment depreciation, and compliance." />
      </head>
      <div className="min-h-screen bg-cream">
        <Navigation />
        <main>
          <HeroSection />
          <ContractorTypesSection />
          <PainPointsSection />
          <ServicesSection />
          <BenefitsSection />
          <ProcessSection />
          <FAQSection />
          <TestimonialSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Contractors;
