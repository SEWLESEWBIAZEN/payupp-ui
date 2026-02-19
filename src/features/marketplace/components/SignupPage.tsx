import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Chrome, Apple, Facebook, ArrowLeft, CheckCircle2, AlertCircle, Loader2, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
export interface SignupPageProps {
  onBack?: () => void;
  onSignupSuccess?: (method: string, email?: string, name?: string) => void;
  onLogin?: () => void;
}
export const SignupPage = ({
  onBack,
  onSignupSuccess,
  onLogin
}: SignupPageProps) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [signupMethod, setSignupMethod] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  // Email validation
  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  // Password strength checker
  const getPasswordStrength = (password: string) => {
    if (password.length < 6) return {
      strength: 'weak',
      color: 'text-red-600'
    };
    if (password.length < 10) return {
      strength: 'medium',
      color: 'text-yellow-600'
    };
    return {
      strength: 'strong',
      color: 'text-green-600'
    };
  };

  // Handle social signup
  const handleSocialSignup = async (provider: 'google' | 'apple' | 'facebook') => {
    setIsLoading(true);
    setSignupMethod(provider);
    setError('');

    // Simulate OAuth flow
    setTimeout(() => {
      setIsLoading(false);
      onSignupSuccess?.(provider);
    }, 1500);
  };

  // Handle email/password signup
  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!fullName.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (!email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!agreeToTerms) {
      setError('Please agree to the Terms of Service and Privacy Policy');
      return;
    }
    setIsLoading(true);
    setSignupMethod('email');

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onSignupSuccess?.('email', email, fullName);
    }, 1500);
  };
  const passwordStrength = password ? getPasswordStrength(password) : null;
  return <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 sm:py-12 flex items-center justify-center px-4">
      <motion.div initial={{
      opacity: 0,
      y: 20
    }} animate={{
      opacity: 1,
      y: 0
    }} className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 sm:px-8 py-8 sm:py-10 text-white text-center relative">
            {onBack && <button onClick={onBack} className="absolute left-4 top-4 p-2 hover:bg-white/10 rounded-lg transition-colors">
                <ArrowLeft size={20} />
              </button>}
            <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
              <User size={32} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Create account</h1>
            <p className="text-primary-foreground/90 text-sm">Join PayUpp and start sending money</p>
          </div>

          <div className="px-6 sm:px-8 py-8">
            {/* Error Message */}
            <AnimatePresence>
              {error && <motion.div initial={{
              opacity: 0,
              y: -10
            }} animate={{
              opacity: 1,
              y: 0
            }} exit={{
              opacity: 0,
              y: -10
            }} className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                  <AlertCircle size={20} className="text-red-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-red-800">{error}</p>
                </motion.div>}
            </AnimatePresence>

            {/* Social Signup Buttons */}
            <div className="space-y-3 mb-6">
              <button onClick={() => handleSocialSignup('google')} disabled={isLoading} className="w-full flex items-center justify-center gap-3 px-4 py-3.5 bg-background border-2 border-border rounded-xl hover:bg-muted transition-all font-medium text-foreground disabled:opacity-50 disabled:cursor-not-allowed group">
                {isLoading && signupMethod === 'google' ? <Loader2 size={20} className="animate-spin text-primary" /> : <Chrome size={20} className="group-hover:scale-110 transition-transform" />}
                <span>Continue with Google</span>
              </button>

              <button onClick={() => handleSocialSignup('apple')} disabled={isLoading} className="w-full flex items-center justify-center gap-3 px-4 py-3.5 bg-black border-2 border-black rounded-xl hover:bg-gray-900 transition-all font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed group">
                {isLoading && signupMethod === 'apple' ? <Loader2 size={20} className="animate-spin" /> : <Apple size={20} className="group-hover:scale-110 transition-transform" />}
                <span>Continue with Apple</span>
              </button>

              <button onClick={() => handleSocialSignup('facebook')} disabled={isLoading} className="w-full flex items-center justify-center gap-3 px-4 py-3.5 bg-[#1877F2] border-2 border-[#1877F2] rounded-xl hover:bg-[#166FE5] transition-all font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed group">
                {isLoading && signupMethod === 'facebook' ? <Loader2 size={20} className="animate-spin" /> : <Facebook size={20} className="group-hover:scale-110 transition-transform" />}
                <span>Continue with Facebook</span>
              </button>
            </div>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-background text-muted-foreground font-medium">Or sign up with email</span>
              </div>
            </div>

            {/* Email/Password Form */}
            <form onSubmit={handleEmailSignup} className="space-y-4">
              {/* Full Name Field */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-foreground mb-2">
                  Full name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User size={18} className="text-muted-foreground" />
                  </div>
                  <input id="fullName" type="text" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="John Doe" className="w-full pl-11 pr-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-background text-foreground" disabled={isLoading} />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail size={18} className="text-muted-foreground" />
                  </div>
                  <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="w-full pl-11 pr-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-background text-foreground" disabled={isLoading} />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock size={18} className="text-muted-foreground" />
                  </div>
                  <input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Create a strong password" className="w-full pl-11 pr-12 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-background text-foreground" disabled={isLoading} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted-foreground hover:text-foreground" disabled={isLoading}>
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {passwordStrength && <p className={`mt-1.5 text-xs font-medium ${passwordStrength.color}`}>
                    Password strength: {passwordStrength.strength}
                  </p>}
              </div>

              {/* Confirm Password Field */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-2">
                  Confirm password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock size={18} className="text-muted-foreground" />
                  </div>
                  <input id="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Confirm your password" className="w-full pl-11 pr-12 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-background text-foreground" disabled={isLoading} />
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted-foreground hover:text-foreground" disabled={isLoading}>
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="flex items-start gap-2">
                <input type="checkbox" id="agreeToTerms" checked={agreeToTerms} onChange={e => setAgreeToTerms(e.target.checked)} className="w-4 h-4 text-primary border-border rounded focus:ring-2 focus:ring-primary cursor-pointer mt-0.5" disabled={isLoading} />
                <label htmlFor="agreeToTerms" className="text-sm text-muted-foreground cursor-pointer">
                  I agree to the{' '}
                  <a href="#" className="text-primary hover:text-primary/90 font-medium">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-primary hover:text-primary/90 font-medium">
                    Privacy Policy
                  </a>
                </label>
              </div>

              {/* Signup Button */}
              <button type="submit" disabled={isLoading || !fullName || !email || !password || !confirmPassword || !agreeToTerms} className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-primary/30">
                {isLoading && signupMethod === 'email' ? <>
                    <Loader2 size={20} className="animate-spin" />
                    <span>Creating account...</span>
                  </> : <>
                    <span>Create account</span>
                    <CheckCircle2 size={18} />
                  </>}
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{' '}
                <button onClick={onLogin} className="text-primary hover:text-primary/90 font-semibold" disabled={isLoading}>
                  Sign in
                </button>
              </p>
            </div>

            {/* Security Notice */}
            <div className="mt-6 bg-muted/50 rounded-xl p-4 border border-border">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle2 size={16} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-1">Secure signup</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Your data is encrypted and protected with bank-level security. We never share your information.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Badges */}
        <div className="mt-6 flex items-center justify-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <CheckCircle2 size={14} className="text-primary" />
            <span>256-bit encryption</span>
          </div>
          <div className="flex items-center gap-1">
            <CheckCircle2 size={14} className="text-green-600" />
            <span>GDPR compliant</span>
          </div>
        </div>
      </motion.div>
    </div>;
};