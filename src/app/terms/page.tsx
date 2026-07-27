import Link from 'next/link';
import { ArrowLeft, Building2 } from 'lucide-react';

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-slate-100 text-slate-900 font-sans selection:bg-blue-200 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 -ml-20 -mt-20 w-96 h-96 rounded-full bg-blue-400/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        
        <Link href="/" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-blue-900 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Generator
        </Link>

        <div className="bg-white/80 backdrop-blur-xl p-8 md:p-16 rounded-3xl border border-white shadow-2xl shadow-blue-900/5 relative">
          
          {/* Trust Badges */}
          <div className="absolute -top-5 -right-5 bg-white px-4 py-2 rounded-xl shadow-lg border border-slate-100 flex items-center gap-2 z-20 hidden md:flex">
            <Building2 className="w-5 h-5 text-blue-600" />
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Enterprise Terms</span>
          </div>

          <div className="mb-12 pb-8 border-b border-slate-100 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">Terms of Service</h1>
            <p className="text-slate-500 font-medium">Effective Date: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="prose prose-lg prose-slate max-w-none">
            <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">1</div>
              Acceptance of Terms
            </h3>
            <p className="text-slate-600">By accessing or utilizing the Secure Docs Portal, you agree to be bound unconditionally by these Terms of Service. If you disagree with any provision of these terms, you are strictly prohibited from accessing the service.</p>

            <h3 className="text-2xl font-bold text-slate-900 mt-10 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">2</div>
              Use License & Restrictions
            </h3>
            <p className="text-slate-600">We grant you a revocable, non-exclusive, non-transferable license to utilize our algorithmic platform strictly to generate legal notices. You explicitly agree to use this infrastructure only for lawful, legitimate purposes and shall not deploy the system to harass, defraud, or illegally threaten any individual.</p>

            <h3 className="text-2xl font-bold text-slate-900 mt-10 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">3</div>
              Authorization of Data Processing
            </h3>
            <p className="text-slate-600">You are singularly responsible for the accuracy and legality of the information provided to our generator. By inputting Personally Identifiable Information (PII) belonging to third parties, you legally confirm and warrant that you possess the explicit legal right and authorization to process said data.</p>

            <div className="my-10 p-6 bg-slate-50 rounded-2xl border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-2 mt-0">
                Disclaimer of Legal Advice
              </h3>
              <p className="text-slate-700 m-0">
                <strong>We are an infrastructure provider, not a law firm.</strong> The materials and generated documents on the Secure Docs Portal are provided on an 'as is' basis. We make no warranties regarding their legal efficacy. All generated documents should be rigorously reviewed by qualified, retained legal counsel before deployment.
              </p>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 mt-10 flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">4</div>
              Limitation of Liability
            </h3>
            <p className="text-slate-600">In no event shall Secure Docs Portal, its executives, or its technical suppliers be liable for any direct, indirect, punitive, or consequential damages (including, without limitation, damages for loss of data, legal penalties, or business interruption) arising out of the use or inability to use the generated materials.</p>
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
