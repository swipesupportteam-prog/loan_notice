import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Lock } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-slate-100 text-slate-900 font-sans selection:bg-blue-200 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-400/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        
        <Link href="/" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-blue-900 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Generator
        </Link>

        <div className="bg-white/80 backdrop-blur-xl p-8 md:p-16 rounded-3xl border border-white shadow-2xl shadow-blue-900/5 relative">
          
          {/* Trust Badges */}
          <div className="absolute -top-5 -right-5 bg-white px-4 py-2 rounded-xl shadow-lg border border-slate-100 flex items-center gap-2 z-20 hidden md:flex">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Privacy Guaranteed</span>
          </div>

          <div className="mb-12 pb-8 border-b border-slate-100 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">Privacy Policy</h1>
            <p className="text-slate-500 font-medium">Effective Date: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="prose prose-lg prose-slate max-w-none">
            <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">1</div>
              Information We Collect
            </h3>
            <p className="text-slate-600">We collect information that you voluntarily provide to us when you use the Secure Docs Portal. This includes:</p>
            <ul className="text-slate-600 space-y-2 list-none pl-0">
              <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2.5"></div> <strong>Personal Information:</strong> Full names, phone numbers, and email addresses.</li>
              <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2.5"></div> <strong>Sensitive Information:</strong> Social Security Numbers (SSNs) and physical addresses required strictly for document generation.</li>
            </ul>

            <h3 className="text-2xl font-bold text-slate-900 mt-10 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">2</div>
              How We Use Your Information
            </h3>
            <p className="text-slate-600">We use your personal and sensitive information for the sole purpose of generating legally-formatted notices. We strictly prohibit the use of your data for marketing, profiling, or behavioral tracking.</p>

            <div className="my-10 p-6 bg-blue-50 rounded-2xl border border-blue-100">
              <h3 className="text-xl font-bold text-blue-900 mb-2 mt-0 flex items-center gap-2">
                <Lock className="w-5 h-5" /> Our "No Data Selling" Guarantee
              </h3>
              <p className="text-blue-800 m-0">
                <strong>We do not sell, rent, or trade your personal information to third parties under any circumstances.</strong> Your data is treated as strictly confidential and is heavily guarded by enterprise security protocols.
              </p>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mt-10 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">3</div>
              Data Security
            </h3>
            <p className="text-slate-600">We implement robust, bank-level security measures designed to protect your personal information. All sensitive data is encrypted at rest and in transit. Please review our <Link href="/security" className="text-blue-600 hover:underline font-semibold">Security Overview</Link> for detailed technical specifications regarding our infrastructure.</p>

            <h3 className="text-2xl font-bold text-slate-900 mt-10 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">4</div>
              Data Retention & Purging
            </h3>
            <p className="text-slate-600">Generated documents are securely retained in an encrypted vault for a maximum of 24 hours to allow for authorized user download. After this exact window, secure download links automatically expire and the records are permanently purged from active servers.</p>
          </div>

          <div className="mt-16 pt-8 border-t border-slate-100 text-center">
            <Link href="/" className="inline-flex items-center justify-center h-12 px-8 rounded-xl bg-slate-900 text-white font-bold hover:bg-blue-900 transition-colors shadow-lg">
              Return to Secure Portal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
