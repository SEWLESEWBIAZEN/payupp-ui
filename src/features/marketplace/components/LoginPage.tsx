import React, { useState } from 'react';
import { 
  Mail, Lock, Eye, EyeOff, Chrome, Apple, Facebook, 
  ArrowLeft, CheckCircle2, AlertCircle, Loader2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface LoginPageProps {
  onBack?: () => void;
  onLoginSuccess?: (method: string, email?: string) => void;
  onForgotPassword?: () => void;
  onSignUp?: () => void;
}

type Provider = 'google' | 'apple' | 'facebook' | 'email';

export const LoginPage = ({
  onBack,
  onLoginSuccess,
  onForgotPassword,
  onSignUp
}: LoginPageProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginMethod, setLoginMethod] = useState<Provider | null>(null);
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSocialLogin = async (provider: Provider) => {
    setIsLoading(true);
    setLoginMethod(provider);
    setError('');

    // Simulate OAuth flow
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess?.(provider);
    }, 1500);
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) return setError('Please enter both email and password');
    if (!isValidEmail(email)) return setError('Please enter a valid email address');
    if (password.length < 6) return setError('Password must be at least 6 characters');

    setIsLoading(true);
    setLoginMethod('email');

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess?.('email', email);
    }, 1500);
  };

  const socialProviders = [
    { id: 'google', icon: Chrome, label: 'Continue with Google', style: 'bg-background border-2 border-border text-foreground hover:bg-muted hover:border-border' },
    { id: 'apple', icon: Apple, label: 'Continue with Apple', style: 'bg-black border-2 border-black text-white hover:bg-gray-900' },
    { id: 'facebook', icon: Facebook, label: 'Continue with Facebook', style: 'bg-[#1877F2] border-2 border-[#1877F2] text-white hover:bg-[#166FE5]' },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 sm:py-12 flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
          
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 sm:px-8 py-8 sm:py-10 text-white text-center relative">
            {onBack && (
              <button onClick={onBack} className="absolute left-4 top-4 p-2 hover:bg-white/10 rounded-lg transition-colors">
                <ArrowLeft size={20} />
              </button>
            )}
            <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Lock size={32} />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Welcome back</h1>
            <p className="text-primary-foreground/90 text-sm">Sign in to continue to PayUpp</p>
          </div>

          <div className="px-6 sm:px-8 py-8">
            <AnimatePresence>
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0, y: -10 }} 
                  className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3"
                >
                  <AlertCircle size={20} className="text-red-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-red-800">{error}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-3 mb-6">
              {socialProviders.map((provider) => (
                <button 
                  key={provider.id}
                  onClick={() => handleSocialLogin(provider.id)} 
                  disabled={isLoading} 
                  className={`w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed group ${provider.style}`}
                >
                  {isLoading && loginMethod === provider.id 
                    ? <Loader2 size={20} className={`animate-spin ${provider.id === 'google' ? 'text-primary' : ''}`} /> 
                    : <provider.icon size={20} className="group-hover:scale-110 transition-transform" />
                  }
                  <span>{provider.label}</span>
                </button>
              ))}
            </div>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-background text-muted-foreground font-medium">Or continue with email</span>
              </div>
            </div>

            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail size={18} className="text-muted-foreground" />
                  </div>
                  <input 
                    id="email" 
                    type="email" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                    placeholder="you@example.com" 
                    className="w-full pl-11 pr-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-background text-foreground" 
                    disabled={isLoading} 
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock size={18} className="text-muted-foreground" />
                  </div>
                  <input 
                    id="password" 
                    type={showPassword ? 'text' : 'password'} 
                    value={password} 
                    onChange={e => setPassword(e.target.value)} 
                    placeholder="Enter your password" 
                    className="w-full pl-11 pr-12 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-background text-foreground" 
                    disabled={isLoading} 
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)} 
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted-foreground hover:text-foreground" 
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={rememberMe} 
                    onChange={e => setRememberMe(e.target.checked)} 
                    className="w-4 h-4 text-primary border-border rounded focus:ring-2 focus:ring-primary cursor-pointer" 
                    disabled={isLoading} 
                  />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground">Remember me</span>
                </label>
                <button type="button" onClick={onForgotPassword} className="text-sm text-primary hover:text-primary/90 font-medium" disabled={isLoading}>
                  Forgot password?
                </button>
              </div>

              <button 
                type="submit" 
                disabled={isLoading || !email || !password} 
                className="w-full bg-primary text-primary-foreground font-semibold py-3.5 rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-primary/30"
              >
                {isLoading && loginMethod === 'email' ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign in</span>
                    <CheckCircle2 size={18} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{' '}
                <button onClick={onSignUp} className="text-primary hover:text-primary/90 font-semibold" disabled={isLoading}>
                  Sign up
                </button>
              </p>
            </div>

            <div className="mt-6 bg-muted/50 rounded-xl p-4 border border-border">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center shrink-0">
                  <CheckCircle2 size={16} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-1">Secure login</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Your data is encrypted and protected with bank-level security. We never share your information.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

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
    </div>
  );
};