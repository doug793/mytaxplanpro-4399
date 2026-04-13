import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroMotionBackground } from "@/components/hero-motion-background";
import {
  ArrowRight,
  Calculator,
  LineChart,
  Building,
  PiggyBank,
  Shield,
  Scale,
  TrendingUp,
  FileText,
  Briefcase,
  Target,
  DollarSign,
  BarChart3,
  RefreshCcw,
  Users,
  Landmark,
  AlertTriangle,
  CheckSquare,
  FileCheck,
} from "lucide-react";

interface Service {
  icon: React.ElementType;
  title: string;
  description: string;
}

interface ServiceCategory {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  gradient: string;
  services: Service[];
}

const serviceCategories: ServiceCategory[] = [
  {
    title: "Tax Planning & Strategy",
    subtitle: "Proactive strategies to minimize tax burden and maximize savings",
    icon: Calculator,
    gradient: "from-navy-700 to-navy-900",
    services: [
      {
        icon: Target,
        title: "Individual Tax Planning",
        description:
          "Personalized strategies to optimize your tax position throughout the year, not just at filing time.",
      },
      {
        icon: Building,
        title: "Business Tax Strategy",
        description:
          "Comprehensive tax planning for businesses of all sizes to reduce liability and improve cash flow.",
      },
      {
        icon: LineChart,
        title: "Multi-Year Tax Projections",
        description:
          "Long-term planning to anticipate and prepare for future tax obligations and opportunities.",
      },
      {
        icon: Briefcase,
        title: "Entity Structure Optimization",
        description:
          "Analysis and restructuring recommendations to ensure your business entity maximizes tax efficiency.",
      },
      {
        icon: RefreshCcw,
        title: "Tax-Loss Harvesting Strategies",
        description:
          "Strategic realization of losses to offset gains and reduce overall tax liability.",
      },
    ],
  },
  {
    title: "Wealth Building & Preservation",
    subtitle: "Strategies to grow and protect your financial legacy",
    icon: TrendingUp,
    gradient: "from-gold-500 to-amber-600",
    services: [
      {
        icon: Shield,
        title: "Asset Protection Strategies",
        description:
          "Structuring your assets to protect them from potential creditors and legal exposure.",
      },
      {
        icon: PiggyBank,
        title: "Retirement Planning",
        description:
          "Tax-advantaged retirement strategies to maximize savings and minimize retirement tax burden.",
      },
      {
        icon: BarChart3,
        title: "Investment Tax Optimization",
        description:
          "Strategic positioning of investments to minimize taxes and maximize after-tax returns.",
      },
      {
        icon: Landmark,
        title: "Estate Planning Integration",
        description:
          "Coordinating tax strategy with estate planning to preserve wealth across generations.",
      },
    ],
  },
  {
    title: "Business Advisory",
    subtitle: "Strategic guidance to accelerate business growth and success",
    icon: Briefcase,
    gradient: "from-navy-600 to-navy-800",
    services: [
      {
        icon: FileText,
        title: "Business Formation & Structure",
        description:
          "Guidance on optimal entity selection and formation for tax efficiency and liability protection.",
      },
      {
        icon: DollarSign,
        title: "Cash Flow Optimization",
        description:
          "Strategies to improve cash flow through tax timing, deductions, and credit optimization.",
      },
      {
        icon: BarChart3,
        title: "Financial Statement Analysis",
        description:
          "Deep analysis of financial statements to identify tax savings opportunities and risks.",
      },
      {
        icon: TrendingUp,
        title: "Growth Strategy Consulting",
        description:
          "Tax-conscious growth planning to scale your business while maintaining efficiency.",
      },
      {
        icon: Users,
        title: "Exit Planning",
        description:
          "Tax-optimized strategies for business succession, sale, or transition to maximize value.",
      },
    ],
  },
  {
    title: "Compliance & Audit Support",
    subtitle: "Expert representation and support when you need it most",
    icon: Scale,
    gradient: "from-gold-400 to-gold-600",
    services: [
      {
        icon: FileCheck,
        title: "Tax Return Preparation",
        description:
          "Accurate, thorough tax return preparation for individuals and businesses at all complexity levels.",
      },
      {
        icon: AlertTriangle,
        title: "IRS Audit Representation",
        description:
          "Expert representation and defense during IRS examinations to protect your interests.",
      },
      {
        icon: CheckSquare,
        title: "State Tax Compliance",
        description:
          "Multi-state tax compliance management for businesses operating across jurisdictions.",
      },
      {
        icon: RefreshCcw,
        title: "Amended Return Services",
        description:
          "Correction and optimization of previously filed returns to recover refunds or correct errors.",
      },
    ],
  },
];

const HeroSection = () => (
  <section className="relative min-h-[55vh] flex items-center overflow-hidden pt-20">
    {/* Motion Background */}
    <HeroMotionBackground variant="default" />
    
    {/* Gold accents */}
    <div className="absolute top-10 right-[10%] w-96 h-96 rounded-full bg-gold-500/10 blur-3xl" />
    <div className="absolute bottom-0 left-[5%] w-72 h-72 rounded-full bg-navy-400/20 blur-3xl" />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-3xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8 opacity-0 animate-fade-up">
          <Calculator className="w-4 h-4 text-gold-400" />
          <span className="text-gold-300 text-sm font-medium tracking-wide">
            Comprehensive Services
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] mb-6 opacity-0 animate-fade-up stagger-1">
          Advisory
          <span className="block text-gold-gradient mt-2">Offerings</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-slate-300 leading-relaxed opacity-0 animate-fade-up stagger-2 max-w-2xl mx-auto mb-8">
          Strategic tax and financial advisory services designed to optimize
          your wealth and secure your financial future.
        </p>

        <div className="opacity-0 animate-fade-up stagger-3">
          <Button
            size="lg"
            className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-8 h-14 rounded-xl shadow-lg shadow-gold-500/30 transition-all hover:shadow-xl hover:shadow-gold-500/40 group"
          >
            Schedule a Consultation
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>

    {/* Bottom curve */}
    <div className="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 60" fill="none" className="w-full">
        <path d="M0 60V30Q360 0 720 30T1440 30V60H0Z" fill="#fdfcf9" />
      </svg>
    </div>
  </section>
);

const ServiceCategorySection = ({
  category,
  index,
}: {
  category: ServiceCategory;
  index: number;
}) => {
  const isEven = index % 2 === 0;

  return (
    <section
      className={`py-20 ${isEven ? "bg-cream" : "bg-white"} relative overflow-hidden`}
    >
      {/* Background decoration */}
      {isEven && (
        <div className="absolute top-20 right-0 w-80 h-80 bg-gradient-to-br from-gold-200/30 to-transparent rounded-full blur-3xl" />
      )}
      {!isEven && (
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-gradient-to-tr from-navy-100/30 to-transparent rounded-full blur-3xl" />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Category Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12">
          <div
            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg`}
          >
            <category.icon className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-900 mb-2">
              {category.title}
            </h2>
            <p className="text-slate-600">{category.subtitle}</p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {category.services.map((service, serviceIndex) => (
            <Card
              key={service.title}
              className="group bg-white border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 card-hover overflow-hidden"
            >
              <CardContent className="p-0">
                {/* Top accent line */}
                <div className={`h-1 bg-gradient-to-r ${category.gradient}`} />

                <div className="p-6">
                  {/* Icon */}
                  <div className="w-12 h-12 mb-4 rounded-xl bg-slate-100 group-hover:bg-gradient-to-br group-hover:from-navy-800 group-hover:to-navy-900 flex items-center justify-center transition-all duration-300">
                    <service.icon className="w-6 h-6 text-navy-700 group-hover:text-gold-400 transition-colors duration-300" />
                  </div>

                  {/* Content */}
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
};

const ProcessSection = () => (
  <section className="py-24 bg-navy-900 relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0">
      <div className="absolute top-20 left-[20%] w-72 h-72 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-[15%] w-96 h-96 bg-navy-400/15 rounded-full blur-3xl" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="w-16 h-[3px] bg-gradient-to-r from-gold-400 to-gold-500 mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-4">
          Our Advisory Process
        </h2>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          A systematic approach to delivering exceptional results
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          {
            step: "01",
            title: "Discovery",
            description:
              "Deep dive into your financial situation, goals, and challenges.",
          },
          {
            step: "02",
            title: "Analysis",
            description:
              "Comprehensive review to identify opportunities and optimize strategies.",
          },
          {
            step: "03",
            title: "Strategy",
            description:
              "Custom solution design tailored to your unique circumstances.",
          },
          {
            step: "04",
            title: "Implementation",
            description:
              "Execute with precision and ongoing support to ensure success.",
          },
        ].map((item, index) => (
          <div key={item.step} className="relative group">
            {/* Connector line */}
            {index < 3 && (
              <div className="hidden lg:block absolute top-8 left-[60%] w-full h-[2px] bg-gradient-to-r from-gold-500/50 to-transparent" />
            )}

            <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 hover:bg-white/10 transition-all duration-300">
              {/* Step number */}
              <div className="text-5xl font-serif font-bold text-gold-500/30 mb-4">
                {item.step}
              </div>

              <h3 className="font-serif text-xl font-semibold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CTASection = () => (
  <section className="py-24 bg-gradient-to-br from-cream via-white to-gold-100/30 relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-gold-200/40 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
    <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-navy-100/30 to-transparent rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
      <div className="gold-line mx-auto mb-8" />

      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy-900 mb-6 leading-tight">
        Ready to Optimize Your
        <span className="text-gold-500"> Tax Strategy?</span>
      </h2>

      <p className="text-xl text-navy-700 mb-10 max-w-2xl mx-auto leading-relaxed">
        Let's discuss how our advisory services can help you achieve your
        financial goals while minimizing your tax burden.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          size="lg"
          className="bg-navy-800 hover:bg-navy-700 text-white font-semibold px-10 h-14 rounded-xl shadow-lg shadow-navy-900/15 transition-all hover:shadow-xl hover:shadow-navy-900/25 group"
        >
          Schedule Your Consultation
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="border-navy-300 text-navy-800 hover:bg-navy-50 hover:border-navy-400 font-medium px-10 h-14 rounded-xl"
        >
          Contact Us
        </Button>
      </div>

      {/* Trust indicators */}
      <div className="mt-12 pt-12 border-t border-slate-200">
        <p className="text-sm text-slate-500 mb-6">Trusted by clients across all industries</p>
        <div className="flex flex-wrap justify-center gap-8 text-slate-400">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-gold-500" />
            <span className="text-sm font-medium text-navy-700">100% Audit Success</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-gold-500" />
            <span className="text-sm font-medium text-navy-700">500+ Clients Served</span>
          </div>
          <div className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-gold-500" />
            <span className="text-sm font-medium text-navy-700">25+ Years Experience</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => {
  return (
    <>
      <head>
        <title>Advisory Offerings | Tax Fluential Solutions</title>
        <meta name="description" content="Explore our comprehensive tax planning, wealth building, business advisory, and compliance services designed to optimize your financial future." />
      </head>
      <div className="min-h-screen bg-cream">
        <Navigation />
        <main>
          <HeroSection />
          {serviceCategories.map((category, index) => (
            <ServiceCategorySection
              key={category.title}
              category={category}
              index={index}
            />
          ))}
          <ProcessSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Services;
