import Link from 'next/link';
import ScrollAnimations from '@/components/ScrollAnimations';
import ParallaxScroll from '@/components/ParallaxScroll';
import ContactForm from '@/components/ContactForm';
import FlowingBackground from '@/components/FlowingBackground';

export default function Home() {
  return (
    <div className="min-h-screen">
      <ScrollAnimations />
      <ParallaxScroll />
      <FlowingBackground />

      {/* Minimal Navbar - Dark */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-sm border-b border-neutral-800">
        <div className="container mx-auto px-6 py-5 flex items-center justify-between max-w-6xl">
          <div className="text-xl font-semibold tracking-tight text-white">
            LocalLift Digital
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-sm text-neutral-400 hover:text-white transition-colors">
              Services
            </Link>
            <Link href="#work" className="text-sm text-neutral-400 hover:text-white transition-colors">
              Work
            </Link>
            <Link
              href="#contact"
              className="text-sm text-white hover:text-neutral-400 transition-colors"
            >
              Get in touch →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-48 pb-32 px-6 relative">
        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="text-center space-y-8 slide-up">
            <p className="eyebrow">Web Design for Local Businesses</p>
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-semibold text-white leading-[0.9] tracking-tighter">
              Websites that work for local businesses
            </h1>
            <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              Clean, focused design for service businesses across the United States.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link
                href="#contact"
                className="px-8 py-4 bg-white text-black text-base font-medium rounded-lg hover:bg-neutral-200 transition-colors"
              >
                Request free review
              </Link>
              <Link
                href="#services"
                className="px-8 py-4 text-neutral-400 text-base font-medium hover:text-white transition-colors"
              >
                See what we do
              </Link>
            </div>
          </div>

          {/* Hero showcase image */}
          <div className="mt-32 slide-up-delay">
            <div className="w-full aspect-[16/9] bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden parallax-image" data-speed="0.2">
              <img
                src="/hero-showcase.jpg"
                alt="Web design and development workspace showcase"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About / Founder Section */}
      <section className="py-32 px-6 border-t border-neutral-900 scroll-animate">
        <div className="container mx-auto max-w-5xl">
          <p className="eyebrow mb-12">About</p>
          <div className="grid md:grid-cols-[320px_1fr] gap-16 items-start">
            {/* Portrait photo */}
            <div className="w-80 h-80 rounded-2xl border border-neutral-800 overflow-hidden parallax-image" data-speed="0.15">
              <img
                src="/founder-photo.jpg"
                alt="Founder portrait"
                className="w-full h-full object-cover"
              />
            </div>

            {/* About content */}
            <div className="space-y-6 pt-4">
              <h2 className="text-4xl md:text-5xl font-semibold text-white tracking-tight leading-tight">
                We help local business owners turn their websites into tools that generate customers
              </h2>
              <div className="space-y-4 text-lg text-neutral-400 leading-relaxed">
                <p>
                  After years of seeing service businesses struggle with overcomplicated sites, we started LocalLift to create simple, effective web presence that drives real results.
                </p>
                <p>
                  No fluff. No jargon. Just websites that work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 scroll-animate">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-2 gap-12 md:gap-16">
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-semibold text-white mb-3 tracking-tight">3+</div>
              <div className="text-lg text-neutral-400">Years of Experience</div>
            </div>
            <div className="text-center">
              <div className="text-5xl md:text-6xl font-semibold text-white mb-3 tracking-tight">75+</div>
              <div className="text-lg text-neutral-400">Projects Delivered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 border-t border-neutral-900 scroll-animate">
        <div className="container mx-auto max-w-4xl">
          <p className="eyebrow mb-6">Services</p>
          <h2 className="text-5xl md:text-6xl font-semibold text-white mb-20 tracking-tight">
            What we do
          </h2>

          <div className="space-y-12">
            {/* Service 1 */}
            <div className="p-10 border border-neutral-800 rounded-xl space-y-4 bg-neutral-950">
              <h3 className="text-2xl font-semibold text-white">
                Local Business Websites
              </h3>
              <p className="text-lg text-neutral-400 leading-relaxed">
                Simple, mobile-friendly websites designed to convert visitors into customers. Built for dentists, plumbers, gyms, clinics, and service providers.
              </p>
              <ul className="space-y-2 text-neutral-500">
                <li>• 1–5 page websites focused on clarity</li>
                <li>• Mobile-first design that works everywhere</li>
                <li>• Clear calls-to-action and fast loading</li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="p-10 border border-neutral-800 rounded-xl space-y-4 bg-neutral-950">
              <h3 className="text-2xl font-semibold text-white">
                Website Redesigns
              </h3>
              <p className="text-lg text-neutral-400 leading-relaxed">
                Modernize your existing site with better clarity, stronger messaging, and improved user experience that drives more inquiries.
              </p>
              <ul className="space-y-2 text-neutral-500">
                <li>• Modern layouts that build trust</li>
                <li>• Improved messaging and positioning</li>
                <li>• Better user experience and navigation</li>
              </ul>
            </div>

            {/* Service 3 */}
            <div className="p-10 border border-neutral-800 rounded-xl space-y-4 bg-neutral-950">
              <h3 className="text-2xl font-semibold text-white">
                Landing Pages
              </h3>
              <p className="text-lg text-neutral-400 leading-relaxed">
                Focused single-page sites built to generate calls and bookings. Perfect for promotions, ads, or specific service offerings.
              </p>
              <ul className="space-y-2 text-neutral-500">
                <li>• Single-goal pages optimized for conversion</li>
                <li>• Clear value proposition and CTA</li>
                <li>• Ideal for promotions or paid advertising</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Statement Section - Framer-style visual rhythm */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-3xl text-center">
          <p className="text-4xl md:text-5xl font-medium text-white tracking-tight leading-snug">
            Simple websites. Real results.
          </p>
        </div>
      </section>

      {/* Work / Portfolio Section */}
      <section id="work" className="py-32 px-6 border-t border-neutral-900 scroll-animate">
        <div className="container mx-auto max-w-5xl">
          <p className="eyebrow mb-6">Selected Work</p>
          <h2 className="text-5xl md:text-6xl font-semibold text-white mb-6 tracking-tight">
            Recent projects
          </h2>
          <p className="text-xl text-neutral-400 mb-20 max-w-2xl">
            Examples of websites built for local businesses across the United States
          </p>

          {/* Grid of project images */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="aspect-[4/3] bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
              <img
                src="/project-1.jpg"
                alt="Interior design website project"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-[4/3] bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
              <img
                src="/project-2.png"
                alt="Grayscale landing page project"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-[4/3] bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
              <img
                src="/project-3.png"
                alt="Photography website UI project"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-[4/3] bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
              <img
                src="/project-4.jpg"
                alt="Creative portfolio website project"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Client Reviews Section */}
      <section className="py-32 px-6 border-t border-neutral-900 scroll-animate">
        <div className="container mx-auto max-w-6xl">
          {/* Header with Image and Content */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            {/* Left - Workspace Image */}
            <div className="aspect-[4/3] bg-neutral-900 rounded-xl border border-neutral-800 overflow-hidden">
              <img
                src="/reviews-workspace.png"
                alt="Design workspace"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right - Content */}
            <div className="space-y-8">
              <p className="eyebrow">Reviews</p>
              <h2 className="text-5xl md:text-6xl font-semibold text-white tracking-tight leading-tight">
                Client Reviews
              </h2>
              <p className="text-xl text-neutral-400 leading-relaxed">
                Real feedback from clients who trusted our design expertise to elevate their brands successfully.
              </p>
              <div className="flex gap-4">
                <Link
                  href="mailto:contactlocalliftdigital@gmail.com"
                  className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-black transition-colors"
                >
                  Book a Free Call
                </Link>
                <Link
                  href="#services"
                  className="px-6 py-3 border border-neutral-800 text-white rounded-lg hover:border-white transition-colors"
                >
                  See Services
                </Link>
              </div>
            </div>
          </div>

          {/* Testimonial Cards */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Testimonial 1 */}
            <div className="p-8 border border-neutral-800 rounded-xl bg-neutral-950 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-neutral-800 overflow-hidden">
                  <img
                    src="/sarah-mitchell.png"
                    alt="Sarah Mitchell"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">Sarah Mitchell</h3>
                  <p className="text-sm text-neutral-400">Owner, Mitchell Home Remodeling</p>
                </div>
              </div>
              <p className="text-neutral-300 leading-relaxed">
                "Working with the team was a seamless experience. Their ability to merge creativity with functionality resulted in designs that not only looked stunning but also drove meaningful engagement. Highly recommended!"
              </p>
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold text-white">5.0</span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="p-8 border border-neutral-800 rounded-xl bg-neutral-950 space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-neutral-800 overflow-hidden">
                  <img
                    src="/david-chen.png"
                    alt="David Chen"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">David Chen</h3>
                  <p className="text-sm text-neutral-400">Dentist, Chen Family Dental</p>
                </div>
              </div>
              <p className="text-neutral-300 leading-relaxed">
                "Their strategic approach to design brought our brand vision to life. The packaging and brand elements they developed elevated our aesthetic and aligned perfectly with our sustainability values."
              </p>
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold text-white">5.0</span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-32 px-6 border-t border-neutral-900 scroll-animate">
        <div className="container mx-auto max-w-3xl text-center">
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-semibold text-white tracking-tight leading-snug">
                Claim your free website review
              </h2>
              <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
                Get honest, actionable feedback on your website. No commitment required.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-black text-white border-t border-neutral-900">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white">LocalLift Digital</h3>
              <p className="text-sm text-neutral-400">
                Helping local businesses across the United States build powerful web presence that drives real results.
              </p>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Quick Links</h4>
              <div className="flex flex-col space-y-2">
                <Link href="#services" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Services
                </Link>
                <Link href="#work" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Work
                </Link>
                <Link href="#contact" className="text-sm text-neutral-400 hover:text-white transition-colors">
                  Get in Touch
                </Link>
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Contact</h4>
              <div className="space-y-2">
                <a
                  href="mailto:contactlocalliftdigital@gmail.com"
                  className="text-sm text-neutral-400 hover:text-white transition-colors block"
                >
                  contactlocalliftdigital@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-neutral-900 text-center">
            <p className="text-sm text-neutral-600">
              © 2026 LocalLift Digital. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
