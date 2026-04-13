import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { HeroMotionBackground } from "@/components/hero-motion-background";
import {
  ArrowRight,
  Shield,
  Lightbulb,
  Users,
  Award,
  CheckCircle,
  Building2,
  GraduationCap,
  BadgeCheck,
  Clock,
} from "lucide-react";

const coreValues = [
  {
    icon: Shield,
    title: "Integrity",
    description:
      "We operate with complete transparency and honesty in every interaction, building relationships founded on trust.",
    accent: "from-navy-700 to-navy-800",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "We continuously evolve our strategies to leverage the latest tax laws, technologies, and financial planning techniques.",
    accent: "from-gold-400 to-gold-500",
  },
  {
    icon: Users,
    title: "Client-Centered",
    description:
      "Your goals are our compass. Every solution we design starts and ends with your unique needs and aspirations.",
    accent: "from-navy-600 to-navy-700",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "We hold ourselves to the highest professional standards, delivering work that exceeds expectations every time.",
    accent: "from-gold-500 to-amber-600",
  },
];

const whyChooseUs = [
  {
    title: "Personalized Service",
    description:
      "No cookie-cutter solutions. We craft strategies tailored specifically to your financial situation, goals, and life stage.",
  },
  {
    title: "Deep Expertise",
    description:
      "Decades of combined experience across complex tax scenarios, from crypto investments to strategic charitable giving.",
  },
  {
    title: "Proven Results",
    description:
      "Our clients consistently see measurable improvements in their tax position and overall financial health.",
  },
  {
    title: "Audit-Ready Strategies",
    description:
      "Every recommendation we make is legal, executable, and fully defensible under IRS scrutiny.",
  },
];

const credentials = [
  { label: "CPA", full: "Certified Public Accountant" },
  { label: "EA", full: "Enrolled Agent" },
  { label: "CFP", full: "Certified Financial Planner" },
  { label: "MST", full: "Master of Science in Taxation" },
];

const HeroSection = () => (
  <section className="relative min-h-[60vh] flex items-center overflow-hidden pt-20">
    {/* Motion Background */}
    <HeroMotionBackground variant="default" />
    
    {/* Gold accent orbs */}
    <div className="absolute top-20 right-[20%] w-80 h-80 rounded-full bg-gold-500/8 blur-3xl" />
    <div className="absolute bottom-10 left-[10%] w-56 h-56 rounded-full bg-gold-400/10 blur-2xl" />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="max-w-3xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8 opacity-0 animate-fade-up">
          <Building2 className="w-4 h-4 text-gold-400" />
          <span className="text-gold-300 text-sm font-medium tracking-wide">
            Our Story
          </span>
        </div>

        {/* Main heading */}
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] mb-6 opacity-0 animate-fade-up stagger-1">
          About Tax Fluential
          <span className="block text-gold-gradient mt-2">Solutions</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-slate-300 leading-relaxed opacity-0 animate-fade-up stagger-2 max-w-2xl mx-auto">
          Founded on the belief that exceptional tax planning should be
          accessible to everyone who seeks to maximize their financial
          potential.
        </p>
      </div>
    </div>

    {/* Bottom curve */}
    <div className="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 60" fill="none" className="w-full">
        <path d="M0 60V20Q360 60 720 20T1440 20V60H0Z" fill="#fdfcf9" />
      </svg>
    </div>
  </section>
);

const StorySection = () => (
  <section className="py-24 bg-cream relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute top-40 right-0 w-72 h-72 bg-gradient-to-br from-gold-200/30 to-transparent rounded-full blur-3xl" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <div>
          <div className="gold-line mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-6 leading-tight">
            Expertise Built on Experience,
            <span className="text-gold-500"> Driven by Results</span>
          </h2>
          <div className="space-y-5 text-navy-700 leading-relaxed">
            <p>
              Tax Fluential Solutions was founded with a singular mission: to
              transform how individuals and businesses approach their tax
              strategy. We recognized that too many people leave money on the
              table simply because they don't have access to sophisticated tax
              planning.
            </p>
            <p>
              Our team brings together decades of experience across public
              accounting, private wealth management, and specialized tax
              advisory. We've seen firsthand how the right strategies can change
              financial trajectories—and we're committed to making that
              expertise available to our clients.
            </p>
            <p>
              What sets us apart is our holistic approach. We don't just look at
              your tax return; we look at your entire financial picture, your
              goals, and your life stage to create strategies that truly serve
              your best interests.
            </p>
          </div>
        </div>

        {/* Visual element */}
        <div className="relative">
          <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Decorative top bar */}
            <div className="h-2 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400" />

            <div className="p-8 sm:p-10">
              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-6 rounded-xl bg-slate-50">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-navy-800">
                    <Clock className="w-6 h-6 text-gold-400" />
                  </div>
                  <div className="font-serif text-4xl font-bold text-navy-900 mb-1">
                    25+
                  </div>
                  <div className="text-sm text-slate-600">
                    Years Combined Experience
                  </div>
                </div>
                <div className="text-center p-6 rounded-xl bg-slate-50">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-navy-800">
                    <Users className="w-6 h-6 text-gold-400" />
                  </div>
                  <div className="font-serif text-4xl font-bold text-navy-900 mb-1">
                    500+
                  </div>
                  <div className="text-sm text-slate-600">Clients Served</div>
                </div>
                <div className="text-center p-6 rounded-xl bg-slate-50">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-navy-800">
                    <BadgeCheck className="w-6 h-6 text-gold-400" />
                  </div>
                  <div className="font-serif text-4xl font-bold text-navy-900 mb-1">
                    100%
                  </div>
                  <div className="text-sm text-slate-600">Audit Success Rate</div>
                </div>
                <div className="text-center p-6 rounded-xl bg-slate-50">
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 rounded-full bg-navy-800">
                    <GraduationCap className="w-6 h-6 text-gold-400" />
                  </div>
                  <div className="font-serif text-4xl font-bold text-navy-900 mb-1">
                    4+
                  </div>
                  <div className="text-sm text-slate-600">
                    Professional Credentials
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating accent */}
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-gold-400 to-gold-500 rounded-2xl -z-10 opacity-60" />
        </div>
      </div>
    </div>
  </section>
);

const ValuesSection = () => (
  <section className="py-24 bg-white relative overflow-hidden bg-grid-pattern">
    <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Our Core Values
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          The principles that guide every decision we make and every strategy we
          create
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {coreValues.map((value, index) => (
          <Card
            key={value.title}
            className="group bg-white border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 card-hover overflow-hidden"
          >
            <CardContent className="p-0">
              <div
                className={`h-1.5 bg-gradient-to-r ${value.accent}`}
              />
              <div className="p-8">
                <div className="flex items-start gap-5">
                  <div
                    className={`w-14 h-14 flex-shrink-0 rounded-xl bg-gradient-to-br ${value.accent} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-navy-900 mb-2">
                      {value.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const WhyChooseUsSection = () => (
  <section className="py-24 bg-navy-900 relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute inset-0">
      <div className="absolute top-20 left-[15%] w-64 h-64 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-[10%] w-80 h-80 bg-navy-400/20 rounded-full blur-3xl" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <div>
          <div className="w-16 h-[3px] bg-gradient-to-r from-gold-400 to-gold-500 mb-6" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-6 leading-tight">
            Why Choose
            <span className="text-gold-gradient"> Tax Fluential?</span>
          </h2>
          <p className="text-lg text-slate-300 mb-10 leading-relaxed">
            We combine deep expertise with genuine care for your financial
            success. Here's what sets us apart:
          </p>

          <div className="space-y-6">
            {whyChooseUs.map((item, index) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="w-8 h-8 flex-shrink-0 rounded-full bg-gold-500/20 flex items-center justify-center mt-0.5">
                  <CheckCircle className="w-5 h-5 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-medium text-white mb-1">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Credentials card */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 sm:p-10">
          <h3 className="font-serif text-2xl font-semibold text-white mb-8 text-center">
            Professional Credentials & Affiliations
          </h3>

          <div className="grid grid-cols-2 gap-6 mb-8">
            {credentials.map((cred) => (
              <div
                key={cred.label}
                className="bg-white/5 rounded-xl p-5 text-center border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="font-serif text-2xl font-bold text-gold-400 mb-1">
                  {cred.label}
                </div>
                <div className="text-xs text-slate-400">{cred.full}</div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-slate-400 text-sm mb-2">Member of:</p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-white/5 rounded-full text-xs text-slate-300 border border-white/10">
                AICPA
              </span>
              <span className="px-4 py-2 bg-white/5 rounded-full text-xs text-slate-300 border border-white/10">
                State CPA Society
              </span>
              <span className="px-4 py-2 bg-white/5 rounded-full text-xs text-slate-300 border border-white/10">
                NAEA
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TeamSection = () => (
  <section className="py-24 bg-cream relative overflow-hidden">
    {/* Background decoration */}
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-gold-200/30 to-transparent rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      <div className="text-center mb-16">
        <div className="gold-line mx-auto mb-6" />
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4">
          Meet Our Team
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Dedicated professionals committed to your financial success
        </p>
      </div>

      {/* Team placeholder */}
      <div className="max-w-3xl mx-auto">
        <Card className="bg-white border-slate-200/60 shadow-lg overflow-hidden">
          <CardContent className="p-0">
            <div className="h-2 bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400" />
            <div className="p-10 sm:p-12">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
                {/* Avatar placeholder */}
                <div className="w-32 h-32 flex-shrink-0 rounded-2xl bg-gradient-to-br from-navy-700 to-navy-800 flex items-center justify-center shadow-xl">
                  <span className="font-serif text-5xl font-bold text-gold-400">
                    TF
                  </span>
                </div>

                <div className="text-center sm:text-left">
                  <h3 className="font-serif text-2xl font-semibold text-navy-900 mb-1">
                    Leadership Team
                  </h3>
                  <p className="text-gold-500 font-medium mb-4">
                    Founding Partners
                  </p>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    Our founding team brings together expertise from Big Four
                    accounting firms, private wealth management, and specialized
                    tax advisory. With decades of combined experience, we've
                    helped hundreds of clients navigate complex tax situations
                    and achieve their financial goals.
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                    <span className="px-3 py-1 bg-navy-50 text-navy-700 rounded-full text-xs font-medium">
                      Tax Strategy
                    </span>
                    <span className="px-3 py-1 bg-navy-50 text-navy-700 rounded-full text-xs font-medium">
                      Wealth Planning
                    </span>
                    <span className="px-3 py-1 bg-navy-50 text-navy-700 rounded-full text-xs font-medium">
                      Business Advisory
                    </span>
                    <span className="px-3 py-1 bg-navy-50 text-navy-700 rounded-full text-xs font-medium">
                      Estate Planning
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
);

const CTASection = () => (
  <section className="py-24 bg-gradient-to-br from-slate-50 to-white relative overflow-hidden">
    {/* Decorative elements */}
    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-gold-200/40 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
    <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-navy-200/20 to-transparent rounded-full blur-2xl translate-y-1/2 -translate-x-1/3" />

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
      <div className="bg-white rounded-3xl shadow-2xl shadow-navy-900/10 p-10 sm:p-14 border border-slate-100">
        <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center shadow-xl">
          <svg
            className="w-8 h-8 text-gold-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 mb-4 leading-tight">
          Ready to Start the Conversation?
        </h2>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
          Let's discuss how our expertise can help you achieve your financial
          goals. Schedule a complimentary consultation today.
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
            className="border-navy-200 text-navy-800 hover:bg-navy-50 font-medium px-10 h-14 rounded-xl"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  </section>
);

const About = () => {
  return (
    <>
      <head>
        <title>About Us | Tax Fluential Solutions</title>
        <meta name="description" content="Learn about Tax Fluential Solutions - our story, core values, and why we're the trusted choice for tax planning and financial advisory services." />
      </head>
      <div className="min-h-screen bg-cream">
        <Navigation />
        <main>
          <HeroSection />
          <StorySection />
          <ValuesSection />
          <WhyChooseUsSection />
          <TeamSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default About;
