import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroMotionBackground } from "@/components/hero-motion-background";
import {
  ArrowRight,
  ShoppingCart,
  Shield,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  MapPin,
  Package,
  Globe,
  FileText,
  DollarSign,
  BarChart3,
  Building,
  Truck,
  Calculator,
  BookOpen,
  Store,
  Boxes,
  Receipt,
  Scale,
  Clock,
  Search,
  Target,
} from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: MapPin,
    title: "Multi-State Sales Tax Compliance",
    description:
      "Navigate nexus requirements across all 50 states with automated compliance monitoring and timely filings.",
  },
  {
    icon: Search,
    title: "Nexus Analysis & Registration",
    description:
      "Comprehensive evaluation of your tax obligations in each state based on physical presence and economic thresholds.",
  },
  {
    icon: Boxes,
    title: "Inventory Accounting Methods",
    description:
      "Strategic selection and implementation of FIFO, LIFO, or weighted average to optimize your tax position.",
  },
  {
    icon: Store,
    title: "Amazon FBA & Marketplace Tax",
    description:
      "Specialized support for FBA sellers including inventory nexus, marketplace facilitator rules, and fee reconciliation.",
  },
  {
    icon: Globe,
    title: "International Sales & VAT",
    description:
      "Navigate cross-border selling, import duties, VAT registration, and international tax treaty benefits.",
  },
  {
    icon: Package,
    title: "Cost of Goods Sold Optimization",
    description:
      "Maximize COGS deductions through proper inventory costing, freight allocation, and tariff treatment.",
  },
  {
    icon: BarChart3,
    title: "Platform Integration & Reporting",
    description:
      "Seamless data integration from Shopify, Amazon, eBay, WooCommerce, and other platforms for accurate reporting.",
  },
  {
    icon: BookOpen,
    title: "E-Commerce Bookkeeping",
    description:
      "Industry-specific bookkeeping practices that capture all revenue streams, fees, and adjustments correctly.",
  },
];

const painPoints = [
  {
    icon: MapPin,
    title: "Wayfair Impact",
    description:
      "The 2018 Supreme Court decision changed everything. Economic nexus means you may owe sales tax in states where you've never set foot.",
    stat: "45+",
    statLabel: "States with Economic Nexus",
  },
  {
    icon: Store,
    title: "Marketplace Complexity",
    description:
      "Marketplace facilitator laws vary by state. Some platforms collect tax, others don't. Keeping track is a full-time job.",
    stat: "46",
    statLabel: "Marketplace Facilitator States",
  },
  {
    icon: Boxes,
    title: "Inventory Chaos",
    description:
      "FBA and 3PL warehouses create nexus where you store inventory. Each location potentially triggers new tax obligations.",
    stat: "100+",
    statLabel: "FBA Warehouse Locations",
  },
];

const benefits = [
  {
    icon: Shield,
    title: "Avoid State Audits",
    description:
      "Proper nexus registration and compliance prevents costly back-taxes, penalties, and interest from state auditors.",
  },
  {
    icon: TrendingUp,
    title: "Maximize Deductions",
    description:
      "Proper inventory accounting, COGS optimization, and expense categorization to reduce your taxable income.",
  },
  {
    icon: Target,
    title: "Scale Confidently",
    description:
      "Compliant tax infrastructure that grows with your business without creating future liabilities.",
  },
  {
    icon: Calculator,
    title: "Accurate Reporting",
    description:
      "Reconciled platform data and proper documentation that stands up to IRS and state examination.",
  },
];

const faqs = [
  {
    question: "What is economic nexus and does it affect my business?",
    answer:
      "Economic nexus means you have sales tax obligations in a state based on your sales volume or transaction count, even without physical presence. Most states have adopted thresholds around $100,000 in sales or 200 transactions. If you sell online nationally, you likely have nexus in multiple states. We analyze your sales data to identify exactly where you have obligations.",
  },
  {
    question: "How does Amazon FBA create tax nexus?",
    answer:
      "When you use Fulfillment by Amazon (FBA), your inventory is stored in Amazon warehouses across the country. In most states, having inventory stored there creates physical nexus for sales tax purposes—even if you never visit that state. This can trigger sales tax collection requirements in dozens of states. We help FBA sellers identify nexus states and implement compliant collection.",
  },
  {
    question: "Do I still need to collect sales tax if I sell on marketplaces?",
    answer:
      "It depends. Marketplace facilitator laws in most states require platforms like Amazon, eBay, and Etsy to collect and remit sales tax on your behalf. However, the rules vary by state and platform. You may still need to register, file returns (even if showing $0), and handle sales through your own website. We create a clear compliance roadmap for your specific situation.",
  },
  {
    question: "What inventory accounting method should I use?",
    answer:
      "The best method depends on your products, pricing trends, and tax strategy. FIFO (First In, First Out) works well when costs are rising, as it reduces taxable income. LIFO (Last In, First Out) has different benefits but isn't allowed for GAAP or international reporting. Specific identification suits high-value items. We analyze your inventory patterns to recommend and implement the optimal method.",
  },
  {
    question: "How do I handle returns, refunds, and chargebacks for tax purposes?",
    answer:
      "Returns and refunds require adjustments to both sales tax collected and income reported. Many states allow sales tax refunds through amended returns or credits. Chargebacks have different treatment depending on the reason and outcome. Platform fees related to disputes may be deductible. We ensure proper treatment of all adjustments to protect your tax position.",
  },
  {
    question: "What records should I keep as an e-commerce seller?",
    answer:
      "Essential records include: platform sales reports, payment processor statements, inventory purchase invoices, shipping records, sales tax collected by jurisdiction, customer location data, COGS calculations, and return/refund documentation. We recommend maintaining 7 years of records. Our systems help automate record-keeping and ensure you're audit-ready.",
  },
];

const platforms = [
  { name: "Shopify", color: "bg-emerald-500" },
  { name: "Amazon", color: "bg-orange-500" },
  { name: "eBay", color: "bg-blue-500" },
  { name: "WooCommerce", color: "bg-purple-500" },
  { name: "Etsy", color: "bg-orange-400" },
  { name: "Walmart", color: "bg-blue-600" },
];

const HeroSection = () => (
  <section className="relative min-h-[70vh] flex items-center overflow-hidden pt-20">
    {/* Motion Background */}
    <HeroMotionBackground variant="emerald" />
    
    {/* Gradient accents - e-commerce emerald/teal tones */}
    <div className="absolute top-10 right-[15%] w-96 h-96 rounded-full bg-emerald-500/15 blur-3xl" />
    <div className="absolute bottom-20 left-[5%] w-80 h-80 rounded-full bg-teal-500/10 blur-3xl" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-3xl" />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 backdrop-blur-sm rounded-full mb-8 opacity-0 animate-fade-up">
          <ShoppingCart className="w-4 h-4 text-emerald-400" />
          <span className="text-emerald-200 text-sm font-medium tracking-wide">
            E-Commerce Tax Specialists
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] mb-6 opacity-0 animate-fade-up stagger-1">
          E-Commerce Tax Solutions
          <span className="block text-gold-gradient mt-2">for Online Sellers</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-slate-300 leading-relaxed opacity-0 animate-fade-up stagger-2 max-w-2xl mb-10">
          Multi-state sales tax compliance, nexus navigation, and inventory optimization 
          for Amazon sellers, Shopify stores, and online entrepreneurs scaling nationwide.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up stagger-3">
          <Button
            size="lg"
            className="bg-emerald-500 hover:bg-emerald-400 text-navy-900 font-semibold px-8 h-14 rounded-xl shadow-lg shadow-emerald-500/30 transition-all hover:shadow-xl hover:shadow-emerald-500/40 group"
          >
            Schedule E-Commerce Tax Consultation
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

        {/* Platform logos */}
        <div className="mt-12 opacity-0 animate-fade-up stagger-4">
          <div className="text-xs text-slate-400 uppercase tracking-wider mb-4">
            We Work With Sellers On
          </div>
          <div className="flex flex-wrap gap-3">
            {platforms.map((platform) => (
              <div
                key={platform.name}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/10"
              >
                <div className={`w-2 h-2 rounded-full ${platform.color}`} />
                <span className="text-white/80 text-sm font-medium">
                  {platform.name}
                </span>
              </div>
            ))}
          </div>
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
    <div className="absolute top-20 right-0 w-80 h-80 bg-gradient-to-br from-emerald-100/50 to-transparent rounded-full blur-3xl" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-100 rounded-full mb-6">
          <AlertTriangle className="w-4 h-4 text-red-500" />
          <span className="text-red-700 text-sm font-medium">
            The Challenge
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Sales Tax Complexity is Exploding
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Post-Wayfair, e-commerce sellers face a maze of state tax obligations that can cripple unprepared businesses.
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
          Complete E-Commerce Tax Services
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          From multi-state compliance to inventory optimization, we handle every aspect of e-commerce taxation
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
              <div className="h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />

              <div className="p-6">
                <div className="w-12 h-12 mb-4 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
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

const NexusMapSection = () => (
  <section className="py-24 bg-navy-900 relative overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0">
      <div className="absolute top-10 left-[10%] w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-[10%] w-96 h-96 bg-teal-500/5 rounded-full blur-3xl" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Left - Visual */}
        <div className="relative">
          {/* Complexity diagram */}
          <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 rounded-full mb-4">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-300 text-xs font-medium uppercase tracking-wider">
                  Typical E-Commerce Seller
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-white">
                Your Multi-State Tax Map
              </h3>
            </div>

            {/* Stats visualization */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "12+", label: "Nexus States", icon: MapPin },
                { value: "50+", label: "Tax Rates", icon: Receipt },
                { value: "4", label: "Filing Frequencies", icon: FileText },
                { value: "$$$", label: "At Risk", icon: DollarSign },
                { value: "3+", label: "Sales Platforms", icon: Store },
                { value: "?", label: "Missing Filings", icon: AlertTriangle },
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
                      index === 5 ? "text-red-400" : "text-emerald-400"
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

            {/* Warning message */}
            <div className="mt-8 p-4 bg-red-500/10 rounded-xl border border-red-500/20">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-red-300 font-medium text-sm mb-1">
                    State Audit Risk
                  </div>
                  <div className="text-slate-400 text-xs leading-relaxed">
                    States are aggressively auditing e-commerce sellers. Back taxes, 
                    penalties, and interest can exceed years of profit.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Solution */}
        <div>
          <div className="w-16 h-[3px] bg-gradient-to-r from-emerald-400 to-teal-500 mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-6 leading-tight">
            We Handle the
            <span className="text-gold-gradient"> Complexity</span>
          </h2>
          <p className="text-lg text-slate-300 mb-8 leading-relaxed">
            Our e-commerce tax team specializes in multi-state compliance. We 
            identify your nexus footprint, get you registered, and keep you 
            compliant—so you can focus on growing your business.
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
          Our E-Commerce Tax Process
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          A systematic approach to e-commerce tax compliance and optimization
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            step: "01",
            title: "Analyze",
            description:
              "We review your sales data to identify all states where you have nexus obligations.",
            icon: Search,
          },
          {
            step: "02",
            title: "Register",
            description:
              "Handle state registrations, permits, and set up proper collection systems.",
            icon: FileText,
          },
          {
            step: "03",
            title: "Automate",
            description:
              "Integrate tax calculation with your platforms for accurate, real-time collection.",
            icon: BarChart3,
          },
          {
            step: "04",
            title: "Comply",
            description:
              "Ongoing filing, remittance, and monitoring to keep you audit-ready year-round.",
            icon: Shield,
          },
        ].map((item, index) => (
          <div key={item.step} className="relative">
            {/* Connector line */}
            {index < 3 && (
              <div className="hidden lg:block absolute top-12 left-[60%] w-full h-[2px] bg-gradient-to-r from-emerald-500/50 to-transparent" />
            )}

            <Card className="bg-white border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
              <CardContent className="p-8 text-center">
                {/* Step number */}
                <div className="text-5xl font-serif font-bold text-emerald-500/20 mb-4">
                  {item.step}
                </div>

                <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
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

const StatsSection = () => (
  <section className="py-16 bg-emerald-50/50 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { value: "$12,000+", label: "Average Annual Tax Savings" },
          { value: "100%", label: "Audit Defense Rate" },
          { value: "500+", label: "E-Commerce Clients" },
          { value: "50", label: "States Covered" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="font-serif text-3xl sm:text-4xl font-bold text-emerald-600 mb-2">
              {stat.value}
            </div>
            <div className="text-slate-600 text-sm">{stat.label}</div>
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
      <span className="font-serif text-lg font-semibold text-navy-900 pr-4 group-hover:text-emerald-600 transition-colors">
        {question}
      </span>
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 group-hover:bg-emerald-100 flex items-center justify-center transition-colors">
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
            E-Commerce Tax FAQs
          </h2>
          <p className="text-lg text-slate-600">
            Answers to the most common e-commerce tax questions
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
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl" />
    </div>

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
      <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-xl shadow-emerald-500/30">
        <ShoppingCart className="w-8 h-8 text-navy-900" />
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-6 leading-tight">
        Scale Your E-Commerce
        <span className="block text-gold-gradient">Without Tax Anxiety</span>
      </h2>
      <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
        Stop worrying about state audits and compliance gaps. Get expert e-commerce 
        tax support that lets you focus on growth.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          size="lg"
          className="bg-emerald-500 hover:bg-emerald-400 text-navy-900 font-semibold px-10 h-14 rounded-xl shadow-lg shadow-emerald-500/30 transition-all hover:shadow-xl hover:shadow-emerald-500/40 group"
        >
          Schedule E-Commerce Tax Review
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

      {/* Growth message */}
      <div className="mt-10 inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 rounded-full">
        <TrendingUp className="w-4 h-4 text-emerald-400" />
        <span className="text-emerald-200 text-sm">
          Join hundreds of e-commerce sellers who scaled confidently with compliant tax infrastructure
        </span>
      </div>
    </div>
  </section>
);

const Ecommerce = () => {
  return (
    <>
      <head>
        <title>E-Commerce Tax Solutions | Tax Fluential Solutions</title>
        <meta name="description" content="Simplify multi-state sales tax compliance for your e-commerce business. Expert nexus analysis, inventory accounting, and marketplace tax solutions." />
      </head>
      <div className="min-h-screen bg-cream">
        <Navigation />
        <main>
          <HeroSection />
          <PainPointsSection />
          <ServicesSection />
          <NexusMapSection />
          <ProcessSection />
          <StatsSection />
          <FAQSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Ecommerce;
