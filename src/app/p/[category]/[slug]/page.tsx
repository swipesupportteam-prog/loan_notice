import Link from 'next/link';
import { ShieldCheck, ChevronRight, FileText, ArrowRight, LockKeyhole, ShieldBan, Scale, CheckCircle2 } from 'lucide-react';
import Footer from '@/components/Footer';
import { pageContent } from '@/data/pageContent';

function formatTitle(slug?: string) {
  if (!slug) return '';
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default async function GenericInnerPage({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const resolvedParams = await params;
  const rawTitle = formatTitle(resolvedParams.slug);
  const categoryName = formatTitle(resolvedParams.category);
  
  // Look up specific content, or use a highly generic fallback
  const content = pageContent[resolvedParams.slug] || {
    title: rawTitle,
    subtitle: 'Enterprise-grade financial infrastructure.',
    overview: `Welcome to the official documentation and deployment page for our ${rawTitle.toLowerCase()} services. Horizon Recovery Financial provides institutional-grade infrastructure designed to meet the rigorous demands of modern corporate finance and regulatory compliance.`,
    paragraphs: [
      `Our infrastructure is built upon AES-256 encryption, zero-retention data policies, and continuous independent SOC 2 Type II auditing. This ensures that every process related to ${rawTitle.toLowerCase()} is executed with maximum security and fiduciary responsibility.`,
      `For detailed procedural inquiries, API integration support, or to speak with a dedicated compliance officer regarding this topic, please use the secure client portal or contact our global headquarters.`
    ],
    complianceFeature: 'Official Compliance Guarantee',
    complianceDetail: 'All procedures and operations described herein strictly adhere to federal and international financial regulations. Our systems are actively monitored to prevent any unauthorized access or data exposure.'
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200 flex flex-col">
      
      {/* GLOBAL HEADER */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#0B1E36] tracking-tight">Horizon Recovery</span>
          </Link>
          <div className="flex items-center gap-6 text-sm font-semibold text-slate-600">
            <Link href="/" className="hover:text-blue-900 transition-colors hidden sm:block">Home Portal</Link>
            <Link href="/security" className="hover:text-blue-900 transition-colors">Security</Link>
            <Link href="/privacy" className="hover:text-blue-900 transition-colors">Privacy</Link>
          </div>
        </div>
      </header>

      {/* CORPORATE HERO */}
      <section className="bg-[#0B1E36] text-white py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-400 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-sm text-blue-400 font-semibold uppercase tracking-widest mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="capitalize">{categoryName}</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            {content.title}
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            {content.subtitle}
          </p>
        </div>
      </section>

      {/* DOCUMENTATION CONTENT */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-8">
            
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 md:p-12">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-8 border border-blue-100">
                <ShieldCheck className="w-4 h-4" />
                Enterprise Protection Guarantee
              </div>
              
              <h2 className="text-3xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Total Confidence in {content.title}.
              </h2>
              <p className="text-slate-600 leading-relaxed mb-8 font-medium text-lg md:text-xl">
                {content.overview}
              </p>
              
              <div className="space-y-6 mb-10">
                {content.paragraphs.map((p, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0 mt-0.5" />
                    <p className="text-slate-600 leading-relaxed text-lg">
                      {p}
                    </p>
                  </div>
                ))}
              </div>
              
              <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-8 border border-slate-200 shadow-inner">
                <h3 className="text-xl font-bold text-[#0B1E36] mb-3 flex items-center gap-3">
                  <FileText className="w-6 h-6 text-blue-600" />
                  {content.complianceFeature}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed m-0 font-medium">
                  {content.complianceDetail}
                </p>
              </div>
            </div>

            {/* Universal Trust Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
                <div className="w-12 h-12 mx-auto bg-blue-50 rounded-full flex items-center justify-center mb-4">
                  <LockKeyhole className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Military-Grade</h4>
                <p className="text-sm text-slate-500 leading-relaxed">Secured with AES-256 encryption. Your data is mathematically impenetrable.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
                <div className="w-12 h-12 mx-auto bg-blue-50 rounded-full flex items-center justify-center mb-4">
                  <ShieldBan className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Zero Liability</h4>
                <p className="text-sm text-slate-500 leading-relaxed">Instant memory purging ensures your clients' information is never stored or retained.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
                <div className="w-12 h-12 mx-auto bg-blue-50 rounded-full flex items-center justify-center mb-4">
                  <Scale className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">100% Compliant</h4>
                <p className="text-sm text-slate-500 leading-relaxed">Frictionless compliance with SOC 2, ISO 27001, and federal financial regulations.</p>
              </div>
            </div>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#0B1E36] rounded-2xl p-8 text-white shadow-lg">
              <ShieldCheck className="w-10 h-10 text-blue-400 mb-6" />
              <h3 className="text-xl font-bold mb-4">Secure Client Portal</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-8">
                Access your pending cases, submit financial documentation, and securely verify your identity.
              </p>
              <Link href="/" className="inline-flex items-center justify-center w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-6 rounded-xl transition-all group">
                Access Portal
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <h3 className="font-bold text-slate-900 mb-4">Related Categories</h3>
              <ul className="space-y-3">
                <li><Link href="/p/company/about-us" className="text-sm text-slate-600 hover:text-blue-600 font-medium flex items-center justify-between group">Corporate Overview <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition-colors" /></Link></li>
                <li className="pt-3 border-t border-slate-100"><Link href="/p/solutions/debt-recovery" className="text-sm text-slate-600 hover:text-blue-600 font-medium flex items-center justify-between group">Debt Recovery <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition-colors" /></Link></li>
                <li className="pt-3 border-t border-slate-100"><Link href="/security" className="text-sm text-slate-600 hover:text-blue-600 font-medium flex items-center justify-between group">Security Architecture <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition-colors" /></Link></li>
              </ul>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
