import { Navigation } from "@/components/Navigation";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactForm } from "@/components/ContactForm";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone, Linkedin, CheckCircle2, TrendingUp, Target, Zap, Sparkles } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-gray-900 via-gray-900 to-emerald-950 overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-900/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Available for New Projects</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-display text-white leading-tight mb-6">
                Turning Strategic Thinking Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Market Positioning</span>
              </h1>
              <p className="text-lg text-gray-300 mb-8 max-w-xl leading-relaxed">
                I help brands find their voice, define their narrative, and execute content strategies that drive tangible growth and market authority.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <ScrollLink
                  to="contact"
                  smooth={true}
                  className="px-8 py-4 rounded-xl bg-emerald-600 text-white font-semibold text-center hover:bg-emerald-500 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/25 cursor-pointer"
                >
                  Book Discovery Call
                </ScrollLink>
                <ScrollLink
                  to="services"
                  smooth={true}
                  className="px-8 py-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white font-semibold text-center hover:bg-white/10 transition-all cursor-pointer"
                >
                  View Services
                </ScrollLink>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative hidden lg:block"
            >
              <div className="relative aspect-square max-w-md mx-auto">
                {/* Hero Image */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden bg-gray-800 border border-gray-700">
                  {/* Portrait of business woman sitting at desk */}
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" 
                    alt="Strategic Planning"
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60" />
                </div>

                {/* Floating Card */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 max-w-xs"
                >
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-bold">98% Success Rate</p>
                    <p className="text-xs text-gray-500">First-review approval on strategy docs</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 mb-4">Strategic Clarity Meets Creative Execution</h2>
            <div className="w-20 h-1.5 bg-emerald-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
              <TrendingUp className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="text-4xl font-bold text-gray-900 mb-2">200%</h3>
              <p className="text-gray-600">Average organic traffic growth for clients within 6 months.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
              <Target className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="text-4xl font-bold text-gray-900 mb-2">$30K+</h3>
              <p className="text-gray-600">Secured in grant funding through compelling narrative design.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
              <Zap className="w-10 h-10 text-emerald-600 mb-4" />
              <h3 className="text-4xl font-bold text-gray-900 mb-2">180+</h3>
              <p className="text-gray-600">Strategic assets delivered across tech, finance, and lifestyle sectors.</p>
            </div>
          </div>

          <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-600 leading-relaxed">
            <p>
              I believe that great brands aren't just built on good products—they're built on clear, compelling stories. As a Brand Strategist and Content Lead, I bridge the gap between high-level business goals and the words that get customers to care.
            </p>
            <p>
              My approach is rooted in deep research and market psychology. I don't just "write content"; I engineer narratives that position your brand as the only logical choice in your market. Whether it's a pitch deck for investors or a full-scale content calendar, every word serves a strategic purpose.
            </p>
            <p>
              From helping startups secure their first round of funding to guiding established companies through rebrands, my work transforms confusion into clarity and browsers into buyers.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 mb-4">Services Tailored for Growth</h2>
              <p className="text-gray-600 text-lg">Choose the package that aligns with your current business stage.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard
              title="Strategic Content Partnerships"
              price="₦75,000"
              features={[
                "Monthly Content Calendar",
                "4 SEO-Optimized Blog Posts",
                "Social Media Strategy",
                "Weekly Performance Review",
                "Email Newsletter Setup"
              ]}
              delay={0}
            />
            <ServiceCard
              title="Brand Strategy Intensive"
              price="₦180,000"
              isPopular={true}
              features={[
                "Full Brand Identity Workshop",
                "Competitor Analysis",
                "Tone of Voice Guidelines",
                "Core Value Proposition",
                "Go-to-Market Strategy",
                "30-Day Content Roadmap"
              ]}
              delay={0.1}
            />
            <ServiceCard
              title="Grant & Proposal Writing"
              price="₦60,000"
              features={[
                "Narrative Development",
                "Impact Statement Creation",
                "Budget Justification",
                "Application Review",
                "Compliance Check"
              ]}
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 mb-12 text-center">Insights on Strategy</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[16/10] bg-gray-100 rounded-2xl mb-4 overflow-hidden">
                  {/* Generic business/strategy images */}
                  <img 
                    src={`https://images.unsplash.com/photo-${i === 1 ? '1552664730-d307ca884978' : i === 2 ? '1542744173-8e7e53415bb0' : '1553484771-371a605b060b'}?q=80&w=800&auto=format&fit=crop`}
                    alt="Blog Post"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center gap-2 text-sm text-emerald-600 font-medium mb-2">
                  <span>Strategy</span>
                  <span>•</span>
                  <span>5 min read</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {i === 1 ? "Why Your Brand Story Isn't Resonating" : i === 2 ? "The ROI of Strategic Positioning" : "Content That Converts vs. Content That Clutters"}
                </h3>
                <p className="text-gray-500 line-clamp-2">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display text-gray-900 mb-6">Let's Build Something Remarkable</h2>
              <p className="text-lg text-gray-600 mb-10">
                Ready to elevate your brand? Fill out the form, and I'll get back to you within 24 hours to schedule your free discovery session.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 text-emerald-600">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <a href="mailto:ajayithewriter@gmail.com" className="font-semibold text-gray-900 hover:text-emerald-600 transition-colors">
                      ajayithewriter@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 text-emerald-600">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-semibold text-gray-900">+234 (0) 123 456 7890</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 text-emerald-600">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="font-semibold text-gray-900">Lagos, Nigeria (Remote Worldwide)</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 text-emerald-600">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Social</p>
                    <a href="#" className="font-semibold text-gray-900 hover:text-emerald-600 transition-colors">
                      LinkedIn Profile
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50">
              <h3 className="text-2xl font-bold font-display text-gray-900 mb-6">Send a Message</h3>
              <ContactForm />
            </div>
          </div>
          
          {/* Process Steps */}
          <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {["Contact", "Discovery", "Proposal", "Kickoff"].map((step, index) => (
              <div key={step} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-sm">
                  {index + 1}
                </div>
                <span className="font-semibold text-gray-900">{step}</span>
                {index < 3 && <div className="hidden lg:block w-full h-px bg-gray-100 ml-4" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-display font-bold">
            Precious<span className="text-emerald-500">Ajayi</span>
          </div>
          <p className="text-gray-400 text-sm">
            © 2025 Precious Ajayi. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
