
"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import {
  CalendarIcon,
  ChartIcon,
  InboxIcon,
  UsersIcon,
  InstagramIcon,
  FacebookIcon,
  YoutubeIcon,
  TiktokIcon
} from "@/components/ui/icons";

export default function Home() {
  // Go to top button visibility
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 200);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-white">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo and Brand */}
          <button className="flex items-center gap-2 focus:outline-none" onClick={scrollToTop} aria-label="Scroll to top">
            <div className="size-9 flex items-center justify-center">
              {/* Dribbble-like globe icon for Social Sync */}
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="18" cy="18" r="16" stroke="#111827" strokeWidth="2" fill="#fff" />
                <path d="M6 28C10 20 26 20 30 28" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
                <path d="M6 8C10 16 26 16 30 8" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
                <ellipse cx="18" cy="18" rx="7" ry="16" stroke="#111827" strokeWidth="2" />
              </svg>
            </div>
            <span className="text-2xl font-black tracking-tight text-gray-800">Social <span className="text-gray-400">Sync</span></span>
          </button>
          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8 ml-8">
            <a className="text-base font-medium text-black hover:text-black transition" href="#features">Features</a>
            <a className="text-base font-medium text-black hover:text-black transition" href="#capabilities">Use Cases</a>
            <a className="text-base font-medium text-black hover:text-black transition" href="#pricing">Pricing</a>
            <a className="text-base font-medium text-black hover:text-black transition" href="#faq">FAQ</a>
          </nav>
          {/* Right Side */}
          <div className="flex items-center gap-4">
            <a className="text-base font-semibold text-gray-800 hover:text-black transition" href="#signin">Sign in</a>
            <a className="bg-black text-white rounded-full px-6 py-2 font-semibold text-base shadow hover:bg-gray-900 transition" href="#getstarted">Get started</a>
          </div>
        </div>
      </header>
      {/* Hero Section */}
      <section id="hero" className="py-20 border-b bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 leading-tight">Discover Millions of Businesses Across the Globe</h1>
          <p className="text-lg text-slate-600 mb-8">With over 10 million profiles and growing, search, filter, and export business contacts effortlessly.</p>
          <Button className="bg-black hover:bg-slate-800 text-white px-6 py-3 rounded-full text-base font-bold shadow transition">Start Searching for Free</Button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 text-center mb-10">Powerful Features to Simplify Your Search</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
            {/* Feature Cards */}
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center">
              <div className="mb-4"><CalendarIcon className="w-8 h-8 text-gray-400" /></div>
              <div className="font-bold mb-1">Massive Database</div>
              <div className="text-sm text-gray-500">10M+ business profiles across various countries and growing.</div>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center">
              <div className="mb-4"><ChartIcon className="w-8 h-8 text-gray-400" /></div>
              <div className="font-bold mb-1">Global Reach</div>
              <div className="text-sm text-gray-500">Find businesses in the US, Canada, UK, and more countries coming soon.</div>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center">
              <div className="mb-4"><InboxIcon className="w-8 h-8 text-gray-400" /></div>
              <div className="font-bold mb-1">Advanced Filtering</div>
              <div className="text-sm text-gray-500">Filter by country, state, city, category, status, and review count.</div>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center">
              <div className="mb-4"><UsersIcon className="w-8 h-8 text-gray-400" /></div>
              <div className="font-bold mb-1">Batch Export</div>
              <div className="text-sm text-gray-500">Export enriched information to CSV files quickly and easily.</div>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center">
              <div className="mb-4"><ChartIcon className="w-8 h-8 text-gray-400" /></div>
              <div className="font-bold mb-1">Sorting Options</div>
              <div className="text-sm text-gray-500">Sort results by relevance, salary, or review count.</div>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col items-center text-center">
              <div className="mb-4"><InboxIcon className="w-8 h-8 text-gray-400" /></div>
              <div className="font-bold mb-1">Real-Time Updates</div>
              <div className="text-sm text-gray-500">Access the latest database information with real-time data synchronization.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-gray-50 border-b">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-2xl md:text-3xl font-black text-slate-900 mb-1">10,000,000+</div>
            <div className="text-gray-500 text-sm">Profiles</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-black text-slate-900 mb-1">50+</div>
            <div className="text-gray-500 text-sm">States</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-black text-slate-900 mb-1">1,000+</div>
            <div className="text-gray-500 text-sm">Cities</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-black text-slate-900 mb-1">3+</div>
            <div className="text-gray-500 text-sm">Countries</div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-28 bg-gradient-to-br from-white via-blue-50 to-blue-100 dark:from-slate-900 dark:via-slate-900/80 dark:to-slate-800 border-y border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-gradient-to-br from-primary/10 to-blue-400/10 rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-gradient-to-tr from-blue-400/10 to-primary/20 rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-primary font-extrabold tracking-widest uppercase text-base mb-4 drop-shadow-sm">Pricing</h2>
            <h3 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-4 leading-tight">Simple, transparent plans</h3>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Choose the best plan for your social strategy.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            {/* Free Plan */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-center shadow-lg hover:shadow-2xl transition-shadow">
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Free</h4>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black text-slate-900 dark:text-white">$0</span>
                <span className="text-slate-500">/mo</span>
              </div>
              <ul className="space-y-3 mb-8 text-slate-600 dark:text-slate-400 text-base">
                <li>3 Social Profiles</li>
                <li>10 Scheduled Posts</li>
                <li>Basic Analytics</li>
              </ul>
              <Button variant="outline" className="w-full py-3 border border-slate-200 dark:border-slate-700 rounded-lg font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Start for Free</Button>
            </div>
            {/* Pro Plan */}
            <div className="bg-white dark:bg-slate-900 border-2 border-primary rounded-3xl p-12 flex flex-col items-center shadow-2xl relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold">MOST POPULAR</div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2 text-primary">Pro</h4>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black text-slate-900 dark:text-white">$49</span>
                <span className="text-slate-500">/mo</span>
              </div>
              <ul className="space-y-3 mb-8 text-slate-600 dark:text-slate-400 text-base">
                <li>15 Social Profiles</li>
                <li>Unlimited Scheduling</li>
                <li>Advanced Reporting</li>
                <li>Team Management (3 seats)</li>
                <li>Priority Support</li>
              </ul>
              <Button className="w-full py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors">Get Started</Button>
            </div>
            {/* Enterprise Plan */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-10 flex flex-col items-center shadow-lg hover:shadow-2xl transition-shadow">
              <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Enterprise</h4>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black text-slate-900 dark:text-white">Custom</span>
              </div>
              <ul className="space-y-3 mb-8 text-slate-600 dark:text-slate-400 text-base">
                <li>Unlimited Profiles</li>
                <li>Custom Workflows</li>
                <li>API Access</li>
                <li>Dedicated Account Manager</li>
              </ul>
              <Button variant="outline" className="w-full py-3 border border-slate-200 dark:border-slate-700 rounded-lg font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">Contact Sales</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="capabilities" className="relative py-28 bg-gradient-to-br from-white via-blue-50 to-blue-100 dark:from-slate-900 dark:via-slate-900/80 dark:to-slate-800 border-y border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-gradient-to-br from-primary/20 to-blue-400/10 rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-gradient-to-tr from-blue-400/10 to-primary/20 rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-primary font-extrabold tracking-widest uppercase text-base mb-4 drop-shadow-sm">Capabilities</h2>
            <h3 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-4 leading-tight">Everything you need to scale</h3>
            <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">A modern, unified platform for creators, brands, and teams to grow faster and smarter.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 justify-center items-center text-center">
            {/* Feature 1 */}
            <div className="group p-8 rounded-3xl bg-white/80 dark:bg-slate-900/60 shadow-xl border border-slate-100 dark:border-slate-800 backdrop-blur-md hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 relative overflow-hidden flex flex-col items-center text-center">
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-primary/10 to-blue-400/10 rounded-full blur-2xl opacity-40 pointer-events-none" />
              <div className="size-16 bg-gradient-to-br from-primary/20 to-blue-400/20 text-primary rounded-2xl flex items-center justify-center mb-7 group-hover:scale-110 transition-transform shadow-lg mx-auto">
                <CalendarIcon className="w-9 h-9" />
              </div>
              <h4 className="text-2xl font-extrabold mb-3 text-slate-900 dark:text-white">Multi-Platform Scheduling</h4>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                Visual content calendar to plan and auto-publish across all major networks simultaneously.
              </p>
            </div>
            {/* Feature 2 */}
            <div className="group p-8 rounded-3xl bg-white/80 dark:bg-slate-900/60 shadow-xl border border-slate-100 dark:border-slate-800 backdrop-blur-md hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 relative overflow-hidden flex flex-col items-center text-center">
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-blue-400/10 to-primary/10 rounded-full blur-2xl opacity-40 pointer-events-none" />
              <div className="size-16 bg-gradient-to-br from-blue-400/20 to-primary/20 text-primary rounded-2xl flex items-center justify-center mb-7 group-hover:scale-110 transition-transform shadow-lg mx-auto">
                <ChartIcon className="w-9 h-9" />
              </div>
              <h4 className="text-2xl font-extrabold mb-3 text-slate-900 dark:text-white">Advanced Analytics</h4>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                Deep-dive insights into audience growth, engagement rates, and top-performing content.
              </p>
            </div>
            {/* Feature 3 */}
            <div className="group p-8 rounded-3xl bg-white/80 dark:bg-slate-900/60 shadow-xl border border-slate-100 dark:border-slate-800 backdrop-blur-md hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 relative overflow-hidden flex flex-col items-center text-center">
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-primary/10 to-blue-400/10 rounded-full blur-2xl opacity-40 pointer-events-none" />
              <div className="size-16 bg-gradient-to-br from-primary/20 to-blue-400/20 text-primary rounded-2xl flex items-center justify-center mb-7 group-hover:scale-110 transition-transform shadow-lg mx-auto">
                <InboxIcon className="w-9 h-9" />
              </div>
              <h4 className="text-2xl font-extrabold mb-3 text-slate-900 dark:text-white">Unified Inbox</h4>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                Respond to comments and messages from all platforms in one streamlined, central interface.
              </p>
            </div>
            {/* Feature 4 */}
            <div className="group p-8 rounded-3xl bg-white/80 dark:bg-slate-900/60 shadow-xl border border-slate-100 dark:border-slate-800 backdrop-blur-md hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-blue-400/10 to-primary/10 rounded-full blur-2xl opacity-40 pointer-events-none" />
              <div className="size-16 bg-gradient-to-br from-blue-400/20 to-primary/20 text-primary rounded-2xl flex items-center justify-center mb-7 group-hover:scale-110 transition-transform shadow-lg">
                <UsersIcon className="w-9 h-9" />
              </div>
              <h4 className="text-2xl font-extrabold mb-3 text-slate-900 dark:text-white">Team Collaboration</h4>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                Define roles, set approval workflows, and manage brand assets with your entire team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white border-t">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {/* FAQ Item */}
            <details className="group border border-gray-200 rounded-lg p-4">
              <summary className="font-semibold text-gray-800 cursor-pointer flex items-center justify-between">
                <span>How do I export data?</span>
                <svg className="ml-2 w-6 h-6 text-gray-800 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 10l6 6 6-6"/></svg>
              </summary>
              <div className="mt-2 text-gray-600 text-sm">You can export business data in CSV format by using the batch export feature on your dashboard.</div>
            </details>
            <details className="group border border-gray-200 rounded-lg p-4">
              <summary className="font-semibold text-gray-800 cursor-pointer flex items-center justify-between">
                <span>Is my data secure?</span>
                <svg className="ml-2 w-6 h-6 text-gray-800 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 10l6 6 6-6"/></svg>
              </summary>
              <div className="mt-2 text-gray-600 text-sm">Yes, we use industry-standard encryption and security practices to keep your data safe.</div>
            </details>
            <details className="group border border-gray-200 rounded-lg p-4">
              <summary className="font-semibold text-gray-800 cursor-pointer flex items-center justify-between">
                <span>Can I cancel anytime?</span>
                <svg className="ml-2 w-6 h-6 text-gray-800 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 10l6 6 6-6"/></svg>
              </summary>
              <div className="mt-2 text-gray-600 text-sm">Absolutely! You can cancel your subscription at any time from your account settings.</div>
            </details>
            <details className="group border border-gray-200 rounded-lg p-4">
              <summary className="font-semibold text-gray-800 cursor-pointer flex items-center justify-between">
                <span>What regions are currently covered?</span>
                <svg className="ml-2 w-6 h-6 text-gray-800 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 10l6 6 6-6"/></svg>
              </summary>
              <div className="mt-2 text-gray-600 text-sm">We currently cover the US, Canada, UK, and are expanding to more countries soon.</div>
            </details>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-xl font-black mb-2">Biz HQ</div>
            <div className="text-gray-500 text-base">Your Global Business Discovery Engine.</div>
          </div>
          <div>
            <div className="font-bold mb-2">Quick Links</div>
            <ul className="space-y-2">
              <li><a className="text-gray-600 hover:text-black transition" href="#features">Features</a></li>
              <li><a className="text-gray-600 hover:text-black transition" href="#howitworks">How It Works</a></li>
              <li><a className="text-gray-600 hover:text-black transition" href="#capabilities">Use Cases</a></li>
              <li><a className="text-gray-600 hover:text-black transition" href="#pricing">Pricing</a></li>
              <li><a className="text-gray-600 hover:text-black transition" href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <div className="font-bold mb-2">Legal</div>
            <ul className="space-y-2">
              <li><a className="text-gray-600 hover:text-black transition" href="#">Terms of Service</a></li>
              <li><a className="text-gray-600 hover:text-black transition" href="#">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <div className="font-bold mb-2">Connect</div>
            <ul className="space-y-2">
              <li><a className="text-gray-600 hover:text-black transition" href="https://twitter.com/" target="_blank" rel="noopener noreferrer">Twitter</a></li>
              <li><a className="text-gray-600 hover:text-black transition" href="https://facebook.com/" target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a className="text-gray-600 hover:text-black transition" href="mailto:info@bizhq.com">Email Us</a></li>
            </ul>
          </div>
        </div>
        <hr className="my-8 border-gray-200" />
          <div className="text-center text-gray-500 text-sm">© 2024 Social Sync. All rights reserved.</div>
      </footer>
      {/* Go to Top Button */}
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 bg-black text-white rounded-full p-3 shadow-lg hover:bg-gray-800 transition"
          aria-label="Go to top"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7"/></svg>
        </button>
      )}
    </>
  );
}
