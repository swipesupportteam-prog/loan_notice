'use client';

import React, { useState, useEffect, forwardRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { toast } from 'sonner';
import { Loader2, ShieldCheck, Lock, ArrowRight, ShieldAlert, BadgeCheck, Zap, Star, StarHalf } from 'lucide-react';

import { customerFormSchema, CustomerFormValues } from '@/lib/schemas';
import { submitCustomerForm } from '@/app/actions';
import { formatSSN, formatZipCode } from '@/lib/utils';
import PhoneInput, { getCountryCallingCode, Country, parsePhoneNumber } from 'react-phone-number-input';
import enLabels from 'react-phone-number-input/locale/en.json';
import 'react-phone-number-input/style.css';

// Create custom labels with country codes (e.g., "United States +1")
const customLabels: Record<string, string> = { ...enLabels };
Object.keys(customLabels).forEach((countryCode) => {
  if (countryCode !== 'ZZ') {
    try {
      const callingCode = getCountryCallingCode(countryCode as Country);
      if (callingCode) {
        customLabels[countryCode] = `${customLabels[countryCode]} +${callingCode}`;
      }
    } catch (e) {
      // Ignore if country calling code is not found
    }
  }
});

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { CountrySelect } from '@/components/ui/country-select';
import Footer from '@/components/Footer';

// Custom hook-based counter for the statistics row
function AnimatedCounter({ end, prefix = "", suffix = "", duration = 2000 }: { end: number, prefix?: string, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // easeOutExpo curve
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <>{prefix}{count}{suffix}</>;
}

const CustomPhoneInput = React.forwardRef<HTMLInputElement, any>((props, ref) => {
  return (
    <input
      {...props}
      ref={ref}
      onKeyDown={(e) => {
        if (
          ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key) ||
          e.ctrlKey || e.metaKey
        ) {
          return;
        }
        const digits = e.currentTarget.value.replace(/\D/g, '');
        // 10 digits max
        if (digits.length >= 10 && /^\d$/.test(e.key)) {
          e.preventDefault();
        }
        if (props.onKeyDown) {
          props.onKeyDown(e);
        }
      }}
      onPaste={(e) => {
        const pastedText = e.clipboardData.getData('text');
        const digits = e.currentTarget.value.replace(/\D/g, '');
        const pastedDigits = pastedText.replace(/\D/g, '');
        if (digits.length + pastedDigits.length > 10) {
          e.preventDefault();
        }
        if (props.onPaste) {
          props.onPaste(e);
        }
      }}
    />
  );
});
CustomPhoneInput.displayName = 'CustomPhoneInput';

export default function LandingPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerFormSchema),
    defaultValues: {
      fullName: '',
      ssn: '',
      phone: '',
      email: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
    },
  });

  async function onSubmit(data: CustomerFormValues) {
    setIsSubmitting(true);
    try {
      const result = await submitCustomerForm(data);
      
      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success('Identity verification securely submitted. Preparing documents for your review.');
      router.push(`/download/${result.customerId}`);
    } catch (error) {
      toast.error('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0B1E36] text-slate-900 font-sans selection:bg-blue-200">
      
      {/* GLOBAL HEADER */}
      <header className="absolute top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-[#0B1E36] tracking-tight">Horizon Recovery</span>
          </div>
          <div className="flex items-center gap-6 text-sm font-semibold text-slate-600">
            <Link href="/security" className="hover:text-blue-900 transition-colors">Security</Link>
            <Link href="/privacy" className="hover:text-blue-900 transition-colors">Privacy</Link>
          </div>
        </div>
      </header>

      {/* HERO & FORM SECTION */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-gradient-to-br from-[#0B1E36] via-[#11294A] to-[#0A192F] min-h-screen flex items-center">
        {/* Soft Background Orbs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[800px] h-[800px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[800px] h-[800px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* LEFT: High Impact Typography & Graphic */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-5 space-y-8"
            >
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-900/50 text-blue-200 text-sm font-semibold mb-6 shadow-sm border border-blue-400/30">
                  <BadgeCheck className="w-4 h-4 text-emerald-400" /> Regulatory Compliant Financial Infrastructure
                </div>
                
                <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 text-white leading-[1.1]">
                  Horizon Recovery <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Financial.</span>
                </h1>
                
                <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                  Welcome to the official identity verification portal for your pending financial application. We utilize banking-grade encryption to ensure your credit profile and financial data remain permanently protected during the approval process.
                </p>
              </div>

              {/* Neo-Banking Image inside a beautiful soft card */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/10 border border-white/60 bg-white/50 backdrop-blur-sm p-2 hidden sm:block">
                <Image 
                  src="/hero-transfer.png" 
                  alt="Modern Financial Security" 
                  width={600} 
                  height={400} 
                  className="rounded-xl w-full h-auto object-cover"
                  priority
                />
                
                {/* Floating micro-badge on the image */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-lg shadow-lg border border-white flex items-center gap-2"
                >
                  <Zap className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-bold text-slate-800">Processed Instantly</span>
                </motion.div>
              </div>
            </motion.div>

            {/* RIGHT: The Premium Form Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="lg:col-span-7 relative"
            >
              {/* Floating Trust Badges Overlapping the Form */}
              <div className="absolute -top-5 -left-5 bg-white px-4 py-2 rounded-xl shadow-lg border border-slate-100 flex items-center gap-2 z-20 hidden md:flex">
                <ShieldAlert className="w-5 h-5 text-green-500" />
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">AES-256 Encrypted</span>
              </div>
              <div className="absolute -bottom-5 -right-5 bg-white px-4 py-2 rounded-xl shadow-lg border border-slate-100 flex items-center gap-2 z-20 hidden md:flex">
                <Lock className="w-5 h-5 text-blue-600" />
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Zero Retention</span>
              </div>

              {/* The Glass Card - Call to Action */}
              <div className="bg-white/80 backdrop-blur-xl border border-white shadow-2xl shadow-slate-200/50 rounded-3xl p-8 sm:p-12 relative z-10 flex flex-col items-center justify-center text-center">
                
                <div className="mb-8">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShieldCheck className="w-8 h-8 text-blue-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Financial Identity Intake</h2>
                  <p className="text-slate-500 text-base max-w-md mx-auto">
                    To proceed with your application, you must verify your identity through our secure encrypted portal.
                  </p>
                </div>

                <Dialog>
                  <DialogTrigger 
                    render={
                      <Button 
                        size="lg" 
                        className="w-full sm:w-auto h-16 px-10 text-lg font-bold bg-blue-900 text-white hover:bg-blue-800 transition-colors rounded-xl shadow-lg shadow-blue-900/20 group"
                      />
                    }
                  >
                    Begin Secure Verification
                    <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </DialogTrigger>
                  
                  <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto p-0 border-0 bg-transparent shadow-none">
                    <div className="bg-white/95 backdrop-blur-xl border border-white shadow-2xl shadow-slate-200/50 rounded-3xl p-6 sm:p-12">
                      <DialogHeader className="mb-6 sm:mb-8">
                        <DialogTitle className="text-2xl font-bold text-slate-900">Financial Identity Intake</DialogTitle>
                        <DialogDescription className="text-slate-500 text-sm mt-1">
                          Please provide the required details to verify your financial profile. All data is encrypted via AES-256.
                        </DialogDescription>
                      </DialogHeader>

                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <FormField
                              control={form.control}
                              name="fullName"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-slate-700 font-semibold text-sm">Legal Full Name</FormLabel>
                                  <FormControl>
                                    <Input className="h-12 bg-slate-50/50 border-slate-200 focus-visible:ring-blue-600 rounded-xl transition-all" {...field} />
                                  </FormControl>
                                  <FormMessage className="text-red-500" />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="ssn"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-slate-700 font-semibold text-sm flex items-center gap-2">
                                    Social Security Number
                                    <Lock className="w-3.5 h-3.5 text-blue-600" />
                                  </FormLabel>
                                  <FormControl>
                                    <Input 
                                      className="h-12 bg-slate-50/50 border-slate-200 focus-visible:ring-blue-600 rounded-xl transition-all font-mono"
                                      {...field} 
                                      onChange={(e) => {
                                        field.onChange(formatSSN(e.target.value));
                                      }}
                                    />
                                  </FormControl>
                                  <FormMessage className="text-red-500" />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="phone"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-slate-700 font-semibold text-sm">Phone Number</FormLabel>
                                  <FormControl>
                                    <PhoneInput 
                                      className="h-12 bg-slate-50/50 border border-slate-200 focus-within:ring-2 focus-within:ring-blue-600 rounded-xl transition-all px-0 [&>input]:bg-transparent [&>input]:border-none [&>input]:outline-none [&>input]:h-full [&>input]:px-3"
                                      countries={['US']}
                                      defaultCountry="US"
                                      limitMaxLength={true}
                                      labels={customLabels}
                                      countrySelectComponent={CountrySelect}
                                      inputComponent={CustomPhoneInput}
                                      placeholder="Enter phone number"
                                      {...field}
                                      onChange={(value) => {
                                        if (value && value.length > 12) {
                                          return;
                                        }
                                        field.onChange(value);
                                      }}
                                    />
                                  </FormControl>
                                  <FormMessage className="text-red-500" />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="email"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-slate-700 font-semibold text-sm">Email Address</FormLabel>
                                  <FormControl>
                                    <Input className="h-12 bg-slate-50/50 border-slate-200 focus-visible:ring-blue-600 rounded-xl transition-all" type="email" {...field} />
                                  </FormControl>
                                  <FormMessage className="text-red-500" />
                                </FormItem>
                              )}
                            />
                          </div>

                          <FormField
                            control={form.control}
                            name="address"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-slate-700 font-semibold text-sm">Street Address</FormLabel>
                                <FormControl>
                                  <Input className="h-12 bg-slate-50/50 border-slate-200 focus-visible:ring-blue-600 rounded-xl transition-all" {...field} />
                                </FormControl>
                                <FormMessage className="text-red-500" />
                              </FormItem>
                            )}
                          />

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <FormField
                              control={form.control}
                              name="city"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-slate-700 font-semibold text-sm">City</FormLabel>
                                  <FormControl>
                                    <Input className="h-12 bg-slate-50/50 border-slate-200 focus-visible:ring-blue-600 rounded-xl transition-all" {...field} />
                                  </FormControl>
                                  <FormMessage className="text-red-500" />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="state"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-slate-700 font-semibold text-sm">State</FormLabel>
                                  <FormControl>
                                    <Input className="h-12 bg-slate-50/50 border-slate-200 focus-visible:ring-blue-600 rounded-xl transition-all" {...field} />
                                  </FormControl>
                                  <FormMessage className="text-red-500" />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="zipCode"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-slate-700 font-semibold text-sm">ZIP Code</FormLabel>
                                  <FormControl>
                                    <Input 
                                      className="h-12 bg-slate-50/50 border-slate-200 focus-visible:ring-blue-600 rounded-xl transition-all"
                                      {...field} 
                                      onChange={(e) => {
                                        field.onChange(formatZipCode(e.target.value));
                                      }}
                                    />
                                  </FormControl>
                                  <FormMessage className="text-red-500" />
                                </FormItem>
                              )}
                            />
                          </div>

                          <div className="pt-6">
                            <Button 
                              type="submit" 
                              className="w-full h-14 text-base font-bold bg-blue-900 text-white hover:bg-blue-800 transition-colors rounded-xl shadow-lg shadow-blue-900/20 group" 
                              disabled={isSubmitting}
                            >
                              {isSubmitting ? (
                                <>
                                  <Loader2 className="mr-3 h-5 w-5 animate-spin" />
                                  Establishing Secure Connection...
                                </>
                              ) : (
                                <>
                                  Verify Financial Identity
                                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                              )}
                            </Button>
                            <p className="text-xs text-slate-500 text-center mt-4 flex items-center justify-center gap-1">
                              <Lock className="w-3 h-3" /> Encrypted via TLS 1.3. By continuing, you agree to our <Link href="/terms" className="underline hover:text-blue-900">Terms</Link>.
                            </p>
                          </div>
                        </form>
                      </Form>
                    </div>
                  </DialogContent>
                </Dialog>

              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* INSTITUTIONAL TRUST & VERIFICATION SECTION */}
      <section className="py-24 bg-[#050F1E] border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Heavy Institutional Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 border-b border-white/10 pb-16">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">
                <AnimatedCounter end={50} prefix="$" suffix="B+" />
              </div>
              <div className="text-blue-400 font-semibold uppercase tracking-widest text-sm">Protected Assets</div>
            </div>
            <div className="text-center border-y md:border-y-0 md:border-x border-white/10 py-8 md:py-0">
              <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">
                <AnimatedCounter end={2} suffix="M+" />
              </div>
              <div className="text-blue-400 font-semibold uppercase tracking-widest text-sm">Identities Verified</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 tracking-tight">
                <AnimatedCounter end={100} suffix="%" />
              </div>
              <div className="text-blue-400 font-semibold uppercase tracking-widest text-sm">Regulatory Compliance</div>
            </div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-6">Verified Enterprise Trust</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 bg-white/5 rounded-2xl p-6 border border-white/10 inline-flex mx-auto backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex text-amber-400">
                  <Star className="w-6 h-6 fill-current drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" /><Star className="w-6 h-6 fill-current drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" /><Star className="w-6 h-6 fill-current drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" /><Star className="w-6 h-6 fill-current drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" /><Star className="w-6 h-6 fill-current drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-lg font-bold text-white leading-tight">4.9/5 Rating</span>
                  <span className="text-slate-400 font-medium text-xs uppercase tracking-wider">Independent Audit</span>
                </div>
              </div>
              <div className="hidden md:block w-px h-10 bg-white/20"></div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-emerald-400" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-lg font-bold text-white leading-tight">SOC 2 Type II</span>
                  <span className="text-slate-400 font-medium text-xs uppercase tracking-wider">Continuously Certified</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Review 1 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl relative backdrop-blur-sm">
              <div className="flex text-amber-400 mb-6">
                <Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-slate-300 leading-relaxed mb-8 font-medium">"The identity verification infrastructure provided by Horizon Recovery is flawless. As a fiduciary institution, absolute data security is our only priority. Their AES-256 pipeline and strict zero-retention policy deliver total cryptographic certainty."</p>
              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <div>
                  <h4 className="font-bold text-white flex items-center gap-1.5">Michael R. <BadgeCheck className="w-4 h-4 text-blue-400" /></h4>
                  <p className="text-xs text-blue-400 uppercase tracking-widest mt-1">Director of Finance</p>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl relative backdrop-blur-sm">
              <div className="flex text-amber-400 mb-6">
                <Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-slate-300 leading-relaxed mb-8 font-medium">"Our compliance requirements are incredibly strict. Finding a portal that integrates TLS 1.3 transport with immediate memory purging was critical. Horizon Recovery has built the gold standard for secure financial intake."</p>
              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <div>
                  <h4 className="font-bold text-white flex items-center gap-1.5">David T. <BadgeCheck className="w-4 h-4 text-blue-400" /></h4>
                  <p className="text-xs text-blue-400 uppercase tracking-widest mt-1">Chief Compliance Officer</p>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl relative backdrop-blur-sm">
              <div className="flex text-amber-400 mb-6">
                <Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" /><Star className="w-5 h-5 fill-current" />
              </div>
              <p className="text-slate-300 leading-relaxed mb-8 font-medium">"We process high net-worth approvals daily. Transitioning to Horizon Recovery's encrypted gateway immediately resolved our data liability concerns. It is highly secure, fast, and completely reliable for enterprise deployment."</p>
              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <div>
                  <h4 className="font-bold text-white flex items-center gap-1.5">Sarah L. <BadgeCheck className="w-4 h-4 text-blue-400" /></h4>
                  <p className="text-xs text-blue-400 uppercase tracking-widest mt-1">VP, Asset Management</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
