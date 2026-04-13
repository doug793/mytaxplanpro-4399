import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Metadata } from "@/components/metadata";
import { HeroMotionBackground } from "@/components/hero-motion-background";
import {
  Heart,
  Bitcoin,
  ShoppingCart,
  Rocket,
  Wrench,
  Building,
  ArrowRight,
  Shield,
  TrendingUp,
  Users,
  Target,
  CheckCircle,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const clientTypes = [
  {
    icon: Heart,
    title: "Strategic Donors",
    description: "Maximize charitable impact while optimizing tax benefits through strategic giving structures.",
    href: "/strategic-donors",
    color: "from-rose-500 to-rose-600",
  },
  {
    icon: Bitcoin,
    title: "Crypto Investors",
    description: "Navigate the complex tax landscape of digital assets with compliant, audit-ready strategies.",
    href: "/crypto-investors",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Companies",
    description: "Optimize multi-state tax obligations and maximize deductions for online businesses.",
    href: "/ecommerce",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Rocket,
    title: "SMB Startups",
    description: "Build tax-efficient foundations from day one with strategies that scale with your growth.",
    href: "/startups",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: Wrench,
    title: "Specialty Contractors",
    description: "Industry-specific tax planning for contractors with unique revenue and expense patterns.",
    href: "/contractors",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: Building,
    title: "Real Estate Investors",
    description: "Strategic tax planning for landlords and property managers with 1031 exchanges, cost segregation, and REPS.",
    href: "/real-estate",
    color: "from-teal-500 to-cyan-600",
  },
];

const valueProps = [
  {
    icon: Target,
    title: "Clarity",
    description: "Clear understanding of your tax position and opportunities",
  },
  {
    icon: TrendingUp,
    title: "Cash Flow",
    description: "Optimize timing and maximize available capital",
  },
  {
    icon: Shield,
    title: "Compliance",
    description: "Legal, executable, and defensible under audit",
  },
  {
    icon: Users,
    title: "Connected",
    description: "Aligned with your life goals and seasons of life",
  },
];

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center overflow-hidden">
    {/* Motion Background */}
    <HeroMotionBackground variant="default" />
    
    {/* Additional gold accent layers */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold-500/8 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-gold-500/5 to-transparent" />
    </div>

    {/* Floating decorative elements */}
    <div className="absolute top-32 right-[15%] w-64 h-64 rounded-full bg-gold-500/10 blur-3xl animate-float" />
    <div className="absolute bottom-32 left-[10%] w-48 h-48 rounded-full bg-navy-400/20 blur-2xl animate-float" style={{ animationDelay: '2s' }} />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
      <div className="max-w-4xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8 opacity-0 animate-fade-up">
          <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
          <span className="text-gold-300 text-sm font-medium tracking-wide">
            Tax Advisory Excellence
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.1] mb-8 opacity-0 animate-fade-up stagger-1">
          Tax Fluential
          <span className="block text-gold-gradient mt-2">Solutions</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl sm:text-2xl text-slate-300 leading-relaxed mb-12 max-w-3xl opacity-0 animate-fade-up stagger-2">
          We create <span className="text-gold-400 font-medium">Tax Advantaged Financial Solutions</span> that provide the clarity, cash flow optimization, and compliance your financial future deserves.
        </p>

        {/* Value props row */}
        <div className="flex flex-wrap gap-6 mb-12 opacity-0 animate-fade-up stagger-3">
          {valueProps.map((prop, index) => (
            <div key={prop.title} className="flex items-center gap-2 text-slate-300">
              <CheckCircle className="w-5 h-5 text-gold-400" />
              <span className="text-sm font-medium">{prop.title}</span>
              {index < valueProps.length - 1 && (
                <span className="text-navy-600 ml-4 hidden sm:inline">•</span>
              )}
            </div>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-up stagger-4">
          <Button
            size="lg"
            className="bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-8 h-14 rounded-xl shadow-lg shadow-gold-500/30 transition-all hover:shadow-xl hover:shadow-gold-500/40 group"
          >
            Schedule a Consultation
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
      </div>
    </div>

    {/* Bottom wave separator */}
    <div className="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 80" fill="none" className="w-full">
        <path
          d="M0 80V40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0Z"
          fill="#fdfcf9"
        />
      </svg>
    </div>
  </section>
);

const MissionSection = () => (
  <section className="py-24 bg-cream relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-gold-200/40 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto text-center animate-on-scroll">
        <div className="gold-line mx-auto mb-8" />
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-navy-900 leading-tight mb-8">
          Our Mission
        </h2>
        <p className="text-xl sm:text-2xl text-navy-700 leading-relaxed">
          We partner with and create custom <span className="text-gold-500 font-medium">Tax and Financial Solutions</span> for Businesses and Individuals, who are seeking to{" "}
          <span className="font-medium text-navy-900">Maximize and Leverage Their Net Worth</span> and{" "}
          <span className="font-medium text-navy-900">Enhance their Quality of Life.</span>
        </p>
      </div>
    </div>
  </section>
);

const ValuePropsSection = () => (
  <section className="py-24 bg-white relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16 animate-on-scroll">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          What We Deliver
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Tax advantaged financial solutions built on four pillars of excellence
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {valueProps.map((prop, index) => (
          <Card
            key={prop.title}
            className="group bg-gradient-to-br from-white to-slate-50 border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 card-hover animate-on-scroll"
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center shadow-lg shadow-navy-900/20 group-hover:scale-110 transition-transform duration-300">
                <prop.icon className="w-8 h-8 text-gold-400" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
                {prop.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {prop.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const ClientTypesSection = () => (
  <section className="py-24 bg-slate-50 relative overflow-hidden bg-grid-pattern">
    <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-transparent to-white/80" />
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16 animate-on-scroll">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Who We Serve
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Specialized tax solutions tailored to your unique financial landscape
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {clientTypes.map((client, index) => (
          <Card
            key={client.title}
            className="group bg-white border-slate-200/60 shadow-sm hover:shadow-2xl transition-all duration-500 card-hover overflow-hidden animate-on-scroll"
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <CardContent className="p-0">
              {/* Gradient header */}
              <div className={`h-2 bg-gradient-to-r ${client.color}`} />
              
              <div className="p-8">
                <div className={`w-14 h-14 mb-6 rounded-xl bg-gradient-to-br ${client.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <client.icon className="w-7 h-7 text-white" />
                </div>
                
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
                  {client.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {client.description}
                </p>
                
                <a
                  href={client.href}
                  className="inline-flex items-center text-sm font-medium text-navy-800 hover:text-gold-500 transition-colors group/link"
                >
                  Learn more
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const ContactFormSection = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission would be handled here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-gold-100/60 to-transparent rounded-full blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-navy-100/40 to-transparent rounded-full blur-3xl translate-x-1/3" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Content */}
          <div className="animate-on-scroll">
            <div className="gold-line mb-6" />
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-6 leading-tight">
              Request a <span className="text-gold-500">Consultation</span>
            </h2>
            <p className="text-lg text-navy-700 mb-10 leading-relaxed">
              Take the first step toward optimizing your tax strategy. Fill out the form and our team will reach out within 24 hours to schedule your personalized consultation.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-medium text-navy-900 mb-1">Call Us</h4>
                  <p className="text-slate-600">(555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-medium text-navy-900 mb-1">Email Us</h4>
                  <p className="text-slate-600">info@taxfluential.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-medium text-navy-900 mb-1">Our Office</h4>
                  <p className="text-slate-600">Serving clients nationwide</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right - Form */}
          <div className="animate-on-scroll delay-200">
            <Card className="bg-white border-slate-200/60 shadow-xl overflow-hidden">
              <div className="h-1.5 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400" />
              <CardContent className="p-8">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-navy-900 mb-2">
                      Thank You!
                    </h3>
                    <p className="text-slate-600">
                      We'll be in touch within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-navy-800 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-all text-navy-900"
                        placeholder="John Smith"
                      />
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-navy-800 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-all text-navy-900"
                          placeholder="john@example.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-navy-800 mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-all text-navy-900"
                          placeholder="(555) 123-4567"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-navy-800 mb-2">
                        What can we help you with?
                      </label>
                      <select
                        id="service"
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-all text-navy-900 bg-white"
                      >
                        <option value="">Select a service area</option>
                        <option value="tax-planning">Tax Planning & Strategy</option>
                        <option value="wealth-building">Wealth Building & Preservation</option>
                        <option value="business-advisory">Business Advisory</option>
                        <option value="compliance">Compliance & Audit Support</option>
                        <option value="crypto">Crypto Tax Services</option>
                        <option value="charitable">Strategic Charitable Giving</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-navy-800 mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20 outline-none transition-all text-navy-900 resize-none"
                        placeholder="Tell us briefly about your situation and goals..."
                      />
                    </div>
                    
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold h-14 rounded-xl shadow-lg shadow-gold-500/20 transition-all hover:shadow-xl hover:shadow-gold-500/30 group"
                    >
                      Request Consultation
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTASection = () => (
  <section className="py-24 bg-navy-900 relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-navy-400/20 rounded-full blur-2xl" />
    </div>
    
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
      <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center shadow-xl shadow-gold-500/30">
        <svg className="w-8 h-8 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      
      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-6 leading-tight">
        Ready to Transform Your
        <span className="block text-gold-gradient">Tax Strategy?</span>
      </h2>
      <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
        Schedule a consultation to discover how our custom solutions can maximize your net worth and enhance your quality of life.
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
          Contact Us
        </Button>
      </div>
    </div>
  </section>
);

const Index = () => {
  useEffect(() => {
    // Scroll animation observer
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-up");
          entry.target.classList.remove("opacity-0", "translate-y-8");
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll(".animate-on-scroll");
    elements.forEach((el) => {
      el.classList.add("opacity-0", "translate-y-8", "transition-all", "duration-700");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <head>
        <title>Tax Fluential Solutions | Tax Advantaged Financial Solutions</title>
        <meta name="description" content="We create Tax Advantaged Financial Solutions that provide clarity, cash flow optimization, best practices, compliance, and strategies connected to your life goals." />
      </head>
      <div className="min-h-screen bg-cream">
        <Navigation />
        <main>
          <HeroSection />
          <MissionSection />
          <ValuePropsSection />
          <ClientTypesSection />
          <ContactFormSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
