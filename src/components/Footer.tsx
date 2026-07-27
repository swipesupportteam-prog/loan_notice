import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#020812] text-slate-400 py-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-20">
          <div>
            <h3 className="text-blue-500 font-bold uppercase tracking-widest text-xs mb-6">Company</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/p/company/about-us" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><Link href="/p/company/leadership" className="hover:text-blue-400 transition-colors">Leadership</Link></li>
              <li><Link href="/p/company/careers" className="hover:text-blue-400 transition-colors">Careers</Link></li>
              <li><Link href="/p/company/contact-us" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
              <li><Link href="/p/company/global-offices" className="hover:text-blue-400 transition-colors">Global Offices</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-blue-500 font-bold uppercase tracking-widest text-xs mb-6">Solutions</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/p/solutions/debt-recovery" className="hover:text-blue-400 transition-colors">First-Party Debt Recovery</Link></li>
              <li><Link href="/p/solutions/asset-investigation" className="hover:text-blue-400 transition-colors">Asset Investigation</Link></li>
              <li><Link href="/p/solutions/litigation-support" className="hover:text-blue-400 transition-colors">Litigation Support</Link></li>
              <li><Link href="/p/solutions/skip-tracing" className="hover:text-blue-400 transition-colors">Skip Tracing</Link></li>
              <li><Link href="/p/solutions/institutional-onboarding" className="hover:text-blue-400 transition-colors">Institutional Onboarding</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-blue-500 font-bold uppercase tracking-widest text-xs mb-6">Platform</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/p/platform/horizon-verify" className="hover:text-blue-400 transition-colors">HorizonVerify™</Link></li>
              <li><Link href="/p/platform/crypto-analytics" className="hover:text-blue-400 transition-colors">Crypto-Asset Analytics</Link></li>
              <li><Link href="/p/platform/compliance-ai" className="hover:text-blue-400 transition-colors">Compliance AI</Link></li>
              <li><Link href="/p/platform/enterprise-api" className="hover:text-blue-400 transition-colors">Enterprise API</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-blue-500 font-bold uppercase tracking-widest text-xs mb-6">Industries</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/p/industries/banking-finance" className="hover:text-blue-400 transition-colors">Banking & Finance</Link></li>
              <li><Link href="/p/industries/private-wealth" className="hover:text-blue-400 transition-colors">Private Wealth</Link></li>
              <li><Link href="/p/industries/commercial-lending" className="hover:text-blue-400 transition-colors">Commercial Lending</Link></li>
              <li><Link href="/p/industries/real-estate" className="hover:text-blue-400 transition-colors">Real Estate</Link></li>
              <li><Link href="/p/industries/government" className="hover:text-blue-400 transition-colors">Government</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-blue-500 font-bold uppercase tracking-widest text-xs mb-6">Resources</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/security" className="hover:text-blue-400 transition-colors">Security Architecture</Link></li>
              <li><Link href="/p/resources/case-studies" className="hover:text-blue-400 transition-colors">Case Studies</Link></li>
              <li><Link href="/p/resources/faq" className="hover:text-blue-400 transition-colors">F.A.Q.</Link></li>
              <li><Link href="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-blue-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-white/5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-blue-500" />
            <span className="text-2xl font-bold text-white tracking-tight">Horizon Recovery</span>
          </div>
          <div className="text-sm font-medium text-slate-500">
            © 2021 Horizon Recovery Financial. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
