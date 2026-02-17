'use client';

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#001f3f] via-[#003366] to-[#001f3f]">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-[#ff851b] rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#ff851b] rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 text-center">
          {/* Logo */}
          <div className="mb-12 flex justify-center">
            <Image
              src="https://ljnung6dfgwtqv5w.public.blob.vercel-storage.com/ae1e74d5-42e7-4db7-bae1-2366366c58ce/sliderescue-logo-1771344807619.png"
              alt="SlideRescue Logo"
              width={280}
              height={80}
              priority
              className="h-16 w-auto sm:h-20"
            />
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Your Deck Deserves Better.{" "}
            <span className="text-[#ff851b]">You Deserve More Time.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl sm:text-2xl lg:text-3xl mb-12 text-gray-200 max-w-4xl mx-auto leading-relaxed font-light">
            We turn cluttered, confusing slides into high-impact visual stories.{" "}
            <span className="font-semibold text-white">In under 24 hours.</span>
          </p>

          {/* CTA Button */}
          <button
            onClick={scrollToPricing}
            className="bg-[#ff851b] hover:bg-[#ff9933] text-white font-bold text-lg sm:text-xl px-12 py-5 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-[#ff851b]/50"
          >
            Rescue My Slides
          </button>

          {/* Trust Indicator */}
          <p className="mt-8 text-sm text-gray-300">
            Trusted by executives at Fortune 500 companies
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-[#ff851b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-[#001a33]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold mb-16 text-center">
            Sound Familiar?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "⏰",
                title: "Last Minute Presentation?",
                description: "It's 11 PM and you're presenting tomorrow morning. Your slides look like a mess."
              },
              {
                icon: "🗑️",
                title: "Cluttered Slides?",
                description: "Too much text, inconsistent formatting, and charts that nobody can read."
              },
              {
                icon: "😓",
                title: "No Time to Design?",
                description: "You're an expert in your field, not a graphic designer. You have better things to do."
              }
            ].map((problem, idx) => (
              <div key={idx} className="bg-[#002a4d] p-8 rounded-2xl border border-[#003d66] hover:border-[#ff851b] transition-all duration-300 hover:transform hover:scale-105">
                <div className="text-5xl mb-4">{problem.icon}</div>
                <h3 className="text-2xl font-semibold mb-4">{problem.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{problem.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-3xl font-bold text-[#ff851b]">
              Don't let bad design sink a great idea.
            </p>
          </div>
        </div>
      </section>

      {/* Our Solution Section */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-gradient-to-br from-[#001f3f] to-[#002952]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold mb-8 text-center">
            The SlideRescue Difference
          </h2>
          <p className="text-xl text-gray-200 text-center mb-16 max-w-3xl mx-auto">
            We transform your presentations from forgettable to unforgettable
          </p>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: "✨",
                title: "High-Impact Visual Design",
                description: "Professional layouts, stunning graphics, and visual storytelling that makes your message impossible to ignore."
              },
              {
                icon: "⚡",
                title: "Same-Day Turnaround",
                description: "Upload by 9 AM, get your redesigned deck by 5 PM. We work at your speed, not ours."
              },
              {
                icon: "📊",
                title: "Professional Storytelling",
                description: "We don't just make slides pretty. We restructure your narrative for maximum impact and clarity."
              }
            ].map((solution, idx) => (
              <div key={idx} className="text-center">
                <div className="text-6xl mb-6">{solution.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{solution.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{solution.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-[#001a33]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold mb-16 text-center">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connection Lines */}
            <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#ff851b] to-transparent"></div>

            {[
              {
                step: "1",
                title: "Upload Your Deck",
                description: "Send us your raw presentation. Any format works."
              },
              {
                step: "2",
                title: "We Design",
                description: "Our team transforms your slides into a visual masterpiece."
              },
              {
                step: "3",
                title: "You Win The Room",
                description: "Deliver with confidence. Impress your audience."
              }
            ].map((step, idx) => (
              <div key={idx} className="text-center relative z-10">
                <div className="w-20 h-20 bg-[#ff851b] text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg shadow-[#ff851b]/50">
                  {step.step}
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 sm:px-8 lg:px-12 bg-gradient-to-br from-[#001f3f] to-[#002952]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold mb-8 text-center">
            Choose Your Rescue
          </h2>
          <p className="text-xl text-gray-200 text-center mb-16">
            Professional presentation design, delivered fast
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Standard Rescue */}
            <div className="bg-[#002a4d] p-10 rounded-3xl border-2 border-[#003d66] hover:border-[#ff851b] transition-all duration-300 hover:transform hover:scale-105">
              <h3 className="text-3xl font-bold mb-4">Standard Rescue</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-[#ff851b]">$299</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#ff851b] mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg">24-hour turnaround</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#ff851b] mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg">Up to 15 slides</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#ff851b] mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg">1 revision round</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-[#ff851b] mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg">Professional design</span>
                </li>
              </ul>
              <button className="w-full bg-[#ff851b] hover:bg-[#ff9933] text-white font-bold text-lg py-4 rounded-full transition-all duration-300">
                Get Started
              </button>
            </div>

            {/* Express Rescue */}
            <div className="bg-gradient-to-br from-[#ff851b] to-[#ff9933] p-10 rounded-3xl border-2 border-[#ff851b] transform hover:scale-105 transition-all duration-300 relative shadow-2xl shadow-[#ff851b]/50">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-white text-[#001f3f] px-6 py-2 rounded-full font-bold text-sm">
                MOST POPULAR
              </div>
              <h3 className="text-3xl font-bold mb-4 text-white">Express Rescue</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">$499</span>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-white mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-white font-semibold">12-hour turnaround</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-white mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-white font-semibold">Up to 20 slides</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-white mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-white font-semibold">Priority support</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-white mr-3 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-lg text-white font-semibold">2 revision rounds</span>
                </li>
              </ul>
              <button className="w-full bg-white text-[#ff851b] font-bold text-lg py-4 rounded-full hover:bg-gray-100 transition-all duration-300">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6 sm:px-8 lg:px-12 bg-[#001a33]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold mb-8 text-center">
            Ready to Rescue Your Slides?
          </h2>
          <p className="text-xl text-gray-200 text-center mb-12">
            Get in touch and let's transform your presentation
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-[#ff851b]">Contact Us</h3>
                <p className="text-lg mb-6 text-gray-300">
                  Have questions? Want to discuss your project? Reach out directly:
                </p>
                <a
                  href="mailto:sebastian.pellegrino@doanything.com"
                  className="text-xl font-semibold text-[#ff851b] hover:text-[#ff9933] transition-colors flex items-center"
                >
                  <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  sebastian.pellegrino@doanything.com
                </a>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4">Fast Response</h3>
                <p className="text-gray-300 text-lg">
                  We typically respond within 2 hours during business hours.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#002a4d] border border-[#003d66] rounded-lg focus:outline-none focus:border-[#ff851b] text-white"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#002a4d] border border-[#003d66] rounded-lg focus:outline-none focus:border-[#ff851b] text-white"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-[#002a4d] border border-[#003d66] rounded-lg focus:outline-none focus:border-[#ff851b] text-white resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#ff851b] hover:bg-[#ff9933] text-white font-bold text-lg py-4 rounded-full transition-all duration-300 transform hover:scale-105"
                >
                  {submitted ? 'Message Sent!' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-[#001020] border-t border-[#003d66]">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6">
            <Image
              src="https://ljnung6dfgwtqv5w.public.blob.vercel-storage.com/ae1e74d5-42e7-4db7-bae1-2366366c58ce/sliderescue-logo-1771344807619.png"
              alt="SlideRescue Logo"
              width={200}
              height={60}
              className="h-12 w-auto mx-auto"
            />
          </div>
          <p className="text-gray-400 mb-4">
            Professional presentation design, delivered fast.
          </p>
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} SlideRescue. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
