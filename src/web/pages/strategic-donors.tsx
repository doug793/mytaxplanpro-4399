import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroMotionBackground } from "@/components/hero-motion-background";
import {
  ArrowRight,
  Heart,
  Gift,
  Shield,
  TrendingUp,
  Building2,
  Sparkles,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Quote,
  Calculator,
  Landmark,
  Users,
  DollarSign,
  Target,
  Award,
} from "lucide-react";
import { useState } from "react";

const services = [
  {
    icon: Building2,
    title: "Charitable Remainder Trusts (CRTs)",
    description:
      "Receive income for life while supporting causes you care about, with significant tax benefits on appreciated assets.",
  },
  {
    icon: Gift,
    title: "Donor Advised Funds Optimization",
    description:
      "Maximize your charitable giving flexibility while achieving immediate tax deductions and strategic grant-making control.",
  },
  {
    icon: Landmark,
    title: "Qualified Charitable Distributions",
    description:
      "Direct IRA distributions to charity to satisfy RMDs tax-free while supporting your philanthropic mission.",
  },
  {
    icon: Shield,
    title: "Private Foundation Planning",
    description:
      "Establish a lasting philanthropic legacy with personalized giving structures and multi-generational involvement.",
  },
  {
    icon: TrendingUp,
    title: "Appreciated Asset Donation",
    description:
      "Donate stocks, real estate, or other appreciated assets to eliminate capital gains while maximizing deductions.",
  },
  {
    icon: Sparkles,
    title: "Charitable Lead Trusts",
    description:
      "Transfer wealth to heirs with reduced gift and estate taxes while supporting charities during the trust term.",
  },
];

const benefits = [
  {
    icon: DollarSign,
    title: "Maximize Tax Deductions",
    description:
      "Strategic giving can reduce your tax burden by up to 60% of your adjusted gross income.",
    stat: "60%",
    statLabel: "AGI Deduction Potential",
  },
  {
    icon: Target,
    title: "Legacy Planning",
    description:
      "Create multi-generational giving strategies that involve your family and perpetuate your values.",
    stat: "∞",
    statLabel: "Generational Impact",
  },
  {
    icon: Award,
    title: "Impact Maximization",
    description:
      "Every dollar you give goes further through tax-efficient vehicles that multiply your charitable impact.",
    stat: "2-3x",
    statLabel: "Giving Leverage",
  },
];

const caseStudy = {
  scenario:
    "A successful business owner with $500,000 in highly appreciated stock facing substantial capital gains tax",
  challenge:
    "Wanted to support education initiatives while minimizing tax exposure on stock sale",
  solution:
    "Established a Charitable Remainder Unitrust (CRUT) funded with appreciated stock",
  results: [
    { label: "Capital Gains Tax Avoided", value: "$100,000+" },
    { label: "Immediate Tax Deduction", value: "$185,000" },
    { label: "Annual Income Stream", value: "$25,000" },
    { label: "Charity Remainder Gift", value: "$350,000+" },
  ],
};

const faqs = [
  {
    question: "What is the difference between a Donor Advised Fund and a Private Foundation?",
    answer:
      "A Donor Advised Fund (DAF) offers simplicity and immediate tax benefits with minimal administrative burden, while a Private Foundation provides more control and the ability to employ family members but requires greater oversight and has lower deduction limits. DAFs are ideal for most donors, while foundations suit those seeking maximum control and family involvement.",
  },
  {
    question: "How do Charitable Remainder Trusts work?",
    answer:
      "A CRT allows you to transfer assets (often appreciated securities or real estate) into an irrevocable trust. You receive income from the trust for life or a term of years, get an immediate partial tax deduction, avoid capital gains on the contributed assets, and the remainder goes to your chosen charity. It's an excellent way to convert highly appreciated assets into income while supporting causes you care about.",
  },
  {
    question: "What assets can I donate for maximum tax benefit?",
    answer:
      "Long-term appreciated assets typically provide the greatest tax benefit because you can deduct the full fair market value while avoiding capital gains tax entirely. This includes stocks, mutual funds, real estate, and business interests. We help identify assets in your portfolio that would generate the highest tax savings when donated.",
  },
  {
    question: "Can I involve my children in my charitable giving?",
    answer:
      "Absolutely. Private Foundations and Donor Advised Funds both offer opportunities for family involvement. You can include children as advisors, board members, or grant-makers, teaching philanthropy values while potentially providing employment. Family charitable structures can create lasting legacy and shared purpose across generations.",
  },
  {
    question: "What are the deadlines for charitable giving deductions?",
    answer:
      "Gifts must be completed by December 31st to qualify for the current tax year deduction. However, timing of complex gifts like real estate or private stock may require months of preparation. We recommend beginning strategic giving conversations in Q3 to ensure proper execution before year-end.",
  },
];

const HeroSection = () => (
  <section className="relative min-h-[70vh] flex items-center overflow-hidden pt-20">
    {/* Motion Background */}
    <HeroMotionBackground variant="rose" />
    
    {/* Gradient accents */}
    <div className="absolute top-20 right-[10%] w-96 h-96 rounded-full bg-rose-500/10 blur-3xl" />
    <div className="absolute bottom-10 left-[5%] w-72 h-72 rounded-full bg-gold-500/10 blur-3xl" />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-500/20 backdrop-blur-sm rounded-full mb-8 opacity-0 animate-fade-up">
          <Heart className="w-4 h-4 text-rose-400" />
          <span className="text-rose-200 text-sm font-medium tracking-wide">
            Strategic Philanthropy
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] mb-6 opacity-0 animate-fade-up stagger-1">
          Tax-Smart Giving Strategies for
          <span className="block text-gold-gradient mt-2">Strategic Donors</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-slate-300 leading-relaxed opacity-0 animate-fade-up stagger-2 max-w-2xl mb-10">
          Maximize your charitable impact while optimizing tax benefits. We help
          philanthropic individuals and families create giving strategies that
          align with their values and financial goals.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up stagger-3">
          <Button
            size="lg"
            className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-8 h-14 rounded-xl shadow-lg shadow-gold-500/30 transition-all hover:shadow-xl hover:shadow-gold-500/40 group"
          >
            Schedule a Donor Strategy Session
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

        {/* Quick value props */}
        <div className="mt-12 flex flex-wrap gap-6 opacity-0 animate-fade-up stagger-4">
          {[
            "Maximize Tax Deductions",
            "Create Lasting Legacy",
            "Multiply Your Impact",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-slate-300">
              <CheckCircle className="w-5 h-5 text-gold-400" />
              <span className="text-sm font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Bottom wave */}
    <div className="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 80" fill="none" className="w-full">
        <path
          d="M0 80V50C360 20 720 60 1080 40C1260 30 1380 50 1440 60V80H0Z"
          fill="#fdfcf9"
        />
      </svg>
    </div>
  </section>
);

const ServicesSection = () => (
  <section className="py-24 bg-cream relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute top-40 right-0 w-80 h-80 bg-gradient-to-br from-rose-100/40 to-transparent rounded-full blur-3xl" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Strategic Giving Solutions
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Sophisticated charitable vehicles designed to maximize both your impact
          and tax benefits
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <Card
            key={service.title}
            className="group bg-white border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 card-hover overflow-hidden"
          >
            <CardContent className="p-0">
              {/* Gradient accent */}
              <div className="h-1.5 bg-gradient-to-r from-rose-500 to-rose-600" />

              <div className="p-8">
                <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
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

const BenefitsSection = () => (
  <section className="py-24 bg-white relative overflow-hidden bg-grid-pattern">
    <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          The Power of Strategic Giving
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          When philanthropy meets tax strategy, everyone benefits
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {benefits.map((benefit, index) => (
          <Card
            key={benefit.title}
            className="group bg-gradient-to-br from-navy-800 to-navy-900 border-0 shadow-xl overflow-hidden"
          >
            <CardContent className="p-8 text-center">
              {/* Stat highlight */}
              <div className="mb-6">
                <div className="text-5xl font-serif font-bold text-gold-400 mb-1">
                  {benefit.stat}
                </div>
                <div className="text-xs uppercase tracking-wider text-slate-400">
                  {benefit.statLabel}
                </div>
              </div>

              <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-gold-500/20 flex items-center justify-center">
                <benefit.icon className="w-7 h-7 text-gold-400" />
              </div>

              <h3 className="font-serif text-xl font-semibold text-white mb-3">
                {benefit.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const CaseStudySection = () => (
  <section className="py-24 bg-navy-900 relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0">
      <div className="absolute top-20 left-[10%] w-72 h-72 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-[15%] w-96 h-96 bg-rose-500/5 rounded-full blur-3xl" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="w-16 h-[3px] bg-gradient-to-r from-gold-400 to-gold-500 mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-4">
          Strategic Giving in Action
        </h2>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          A real example of how tax-smart philanthropy transforms financial outcomes
        </p>
      </div>

      <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 md:p-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Story */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold-500/20 rounded-full mb-6">
              <Calculator className="w-4 h-4 text-gold-400" />
              <span className="text-gold-300 text-xs font-medium uppercase tracking-wider">
                Case Study
              </span>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm uppercase tracking-wider text-slate-400 mb-2">
                  The Scenario
                </h4>
                <p className="text-white leading-relaxed">{caseStudy.scenario}</p>
              </div>

              <div>
                <h4 className="text-sm uppercase tracking-wider text-slate-400 mb-2">
                  The Challenge
                </h4>
                <p className="text-slate-300 leading-relaxed">
                  {caseStudy.challenge}
                </p>
              </div>

              <div>
                <h4 className="text-sm uppercase tracking-wider text-slate-400 mb-2">
                  Our Solution
                </h4>
                <p className="text-slate-300 leading-relaxed">{caseStudy.solution}</p>
              </div>
            </div>
          </div>

          {/* Right - Results */}
          <div>
            <h4 className="text-sm uppercase tracking-wider text-slate-400 mb-6">
              The Results
            </h4>

            <div className="grid grid-cols-2 gap-4">
              {caseStudy.results.map((result, index) => (
                <div
                  key={result.label}
                  className="bg-navy-800/50 rounded-xl p-6 border border-white/5"
                >
                  <div className="font-serif text-2xl sm:text-3xl font-bold text-gold-400 mb-2">
                    {result.value}
                  </div>
                  <div className="text-sm text-slate-400">{result.label}</div>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-500 mt-6 italic">
              *Results are illustrative and actual outcomes depend on individual
              circumstances, asset values, and tax situation at time of gift.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TestimonialSection = () => (
  <section className="py-24 bg-gradient-to-br from-cream via-white to-rose-50/30 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-gold-200/30 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center shadow-xl shadow-rose-500/20">
          <Quote className="w-8 h-8 text-white" />
        </div>

        <blockquote className="font-serif text-2xl sm:text-3xl text-navy-900 leading-relaxed mb-8 italic">
          "Tax Fluential helped us realize that our charitable giving could do so
          much more. The CRT they designed not only supported our foundation
          but provided income for our retirement while eliminating a major tax
          burden. It was truly transformational."
        </blockquote>

        <div className="flex items-center justify-center gap-4">
          <div className="w-14 h-14 rounded-full bg-navy-800 flex items-center justify-center">
            <Users className="w-7 h-7 text-gold-400" />
          </div>
          <div className="text-left">
            <div className="font-semibold text-navy-900">The Johnson Family</div>
            <div className="text-sm text-slate-600">Strategic Donor Client</div>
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
      <span className="font-serif text-lg font-semibold text-navy-900 pr-4 group-hover:text-gold-500 transition-colors">
        {question}
      </span>
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-100 group-hover:bg-gold-100 flex items-center justify-center transition-colors">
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
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600">
            Common questions about strategic charitable giving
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
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gold-500/10 rounded-full blur-2xl" />
    </div>

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
      <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center shadow-xl shadow-gold-500/30">
        <Heart className="w-8 h-8 text-navy-900" />
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-6 leading-tight">
        Ready to Make Your Giving
        <span className="block text-gold-gradient">Work Harder?</span>
      </h2>
      <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
        Schedule a complimentary donor strategy consultation to discover how
        tax-smart philanthropy can transform both your giving impact and
        financial position.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          size="lg"
          className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-10 h-14 rounded-xl shadow-lg shadow-gold-500/30 transition-all hover:shadow-xl hover:shadow-gold-500/40 group"
        >
          Schedule Your Donor Strategy Session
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

const StrategicDonors = () => {
  return (
    <>
      <head>
        <title>Strategic Donors | Tax Fluential Solutions</title>
        <meta name="description" content="Maximize your charitable impact while optimizing tax benefits. Expert guidance on CRTs, donor advised funds, and strategic giving structures." />
      </head>
      <div className="min-h-screen bg-cream">
        <Navigation />
        <main>
          <HeroSection />
          <ServicesSection />
          <BenefitsSection />
          <CaseStudySection />
          <TestimonialSection />
          <FAQSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default StrategicDonors;
