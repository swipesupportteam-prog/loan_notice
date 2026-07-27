import { ShieldCheck, Lock, Server, FileCheck2, Activity, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-slate-100 text-slate-900 font-sans selection:bg-blue-200 py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-400/10 blur-3xl pointer-events-none"></div>
      
      <div className="max-w-5xl mx-auto space-y-12 relative z-10">
        
        <Link href="/" className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-blue-900 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Generator
        </Link>

        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-900 text-white shadow-xl shadow-blue-900/20 mb-4">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">Security Architecture</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Enterprise-grade security built into every layer of our processing infrastructure. We protect your data as if it were our own.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          
          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl border border-white shadow-xl shadow-slate-200/50 space-y-4 relative group">
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Lock className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">256-Bit AES Encryption</h3>
            <p className="text-slate-600 leading-relaxed">
              All Personally Identifiable Information (PII), including Social Security Numbers and addresses, is encrypted at rest using AES-256 and strictly in transit via TLS 1.3.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl border border-white shadow-xl shadow-slate-200/50 space-y-4 relative group">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Server className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Ephemeral Processing</h3>
            <p className="text-slate-600 leading-relaxed">
              Your sensitive data is processed entirely in isolated memory to generate legal documents and is automatically, permanently purged immediately after processing.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl border border-white shadow-xl shadow-slate-200/50 space-y-4 relative group">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <FileCheck2 className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">SOC 2 Type II Certified Base</h3>
            <p className="text-slate-600 leading-relaxed">
              Our hosting and database infrastructure strictly adheres to SOC 2 Type II compliance frameworks, ensuring continuous external auditing of our security practices.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl border border-white shadow-xl shadow-slate-200/50 space-y-4 relative group">
            <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Activity className="w-6 h-6 text-rose-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Active Threat Protection</h3>
            <p className="text-slate-600 leading-relaxed">
              We leverage an Enterprise-tier global firewall network to actively block malicious traffic, DDoS attempts, and unauthorized automated bots from accessing our portal.
            </p>
          </div>

        </div>

        <div className="bg-blue-900 text-white p-12 rounded-3xl text-center space-y-6 shadow-2xl shadow-blue-900/20 relative overflow-hidden mt-16">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <h2 className="text-3xl font-bold relative z-10">Deploy Securely Today</h2>
          <p className="text-blue-200 relative z-10 max-w-xl mx-auto text-lg">Experience our bank-level infrastructure. Your legal documents, generated in seconds without compromising trust.</p>
          <Button asChild className="mt-6 bg-white text-blue-900 hover:bg-slate-100 h-14 px-8 rounded-xl font-bold text-lg relative z-10">
            <Link href="/">Launch Generator Portal</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
