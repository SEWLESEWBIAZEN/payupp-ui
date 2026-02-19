import React, { useState } from 'react';
import { Search, Bell, ArrowLeft, CheckCircle2, Loader2, Radio } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * NoAgentsFoundView Component
 * 
 * Displays when no agents are available for a user's transfer search.
 * This component provides a seamless experience by:
 * 
 * Features:
 * 1. Search Summary Card - Shows the user's search details (e.g., "1,000 GHS → USD")
 * 2. Radar Animation - Subtle pulsing animation indicating active searching
 * 3. Notification Signup - "Notify Me" button to subscribe to alerts
 * 4. "Back to search" button - Returns user to modify their search
 * 5. Informative Cards - Explains why no agents are found and what happens next
 * 
 * Integration:
 * - Automatically shown in PayUppMarketplace when filteredAgents.length === 0
 * - Matches PayUpp brand colors (blue, white, gray with pink accent pills)
 * - Fully responsive design for mobile, tablet, and desktop
 * 
 * @example
 * <NoAgentsFoundView
 *   sendAmount="1000"
 *   sendCurrency="GHS"
 *   receiveCurrency="USD"
 *   sendCurrencyFlag="🇬🇭"
 *   receiveCurrencyFlag="🇺🇸"
 *   onBack={() => setPage('home')}
 * />
 */

interface NoAgentsFoundViewProps {
  sendAmount: string;
  sendCurrency: string;
  receiveCurrency: string;
  sendCurrencyFlag: string;
  receiveCurrencyFlag: string;
  onBack: () => void;
}
export const NoAgentsFoundView: React.FC<NoAgentsFoundViewProps> = ({
  sendAmount,
  sendCurrency,
  receiveCurrency,
  sendCurrencyFlag,
  receiveCurrencyFlag,
  onBack
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const handleNotifyMe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };
  return <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 py-3 sm:py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <button onClick={onBack} className="text-blue-600 hover:text-blue-700 font-medium mb-2 flex items-center gap-2 text-sm sm:text-base transition-colors">
            <ArrowLeft size={18} />
            Back to search
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            No agents available right now
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
        <div className="space-y-6">
          {/* Search Summary Card */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} className="bg-white rounded-2xl border border-gray-200 shadow-lg p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Your search:</h3>
              
              {/* Radar Animation */}
              <div className="relative w-12 h-12">
                <motion.div className="absolute inset-0 bg-blue-500 rounded-full opacity-20" animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0, 0.3]
              }} transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }} />
                <motion.div className="absolute inset-0 bg-blue-500 rounded-full opacity-20" animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0, 0.3]
              }} transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }} />
                <div className="absolute inset-0 bg-blue-600 rounded-full flex items-center justify-center">
                  <Radio className="text-white" size={20} />
                </div>
              </div>
            </div>

            {/* Transfer Details with Pills */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 sm:p-6 border border-blue-100">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-center">
                <div className="flex items-center gap-2">
                  <span className="text-3xl">{sendCurrencyFlag}</span>
                  <div className="px-4 py-2 rounded-full border-2 border-pink-600 bg-white">
                    <span className="text-xl sm:text-2xl font-bold text-pink-600">
                      {parseFloat(sendAmount).toLocaleString()} {sendCurrency}
                    </span>
                  </div>
                </div>
                
                <motion.div animate={{
                x: [0, 5, 0]
              }} transition={{
                duration: 1.5,
                repeat: Infinity
              }} className="text-gray-400">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </motion.div>

                <div className="flex items-center gap-2">
                  <div className="px-4 py-2 rounded-full border-2 border-pink-600 bg-white">
                    <span className="text-xl sm:text-2xl font-bold text-pink-600">
                      {receiveCurrency}
                    </span>
                  </div>
                  <span className="text-3xl">{receiveCurrencyFlag}</span>
                </div>
              </div>
            </div>

            {/* Searching Message */}
            <div className="mt-4 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                <Loader2 className="animate-spin" size={16} />
                <span>Actively searching for agents...</span>
              </div>
            </div>
          </motion.div>

          {/* Main Message Card */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.1
        }} className="bg-white rounded-2xl border border-gray-200 shadow-lg p-5 sm:p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="text-blue-600" size={32} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                We're on it!
              </h2>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
                We will find an agent and notify you <span className="font-semibold text-blue-600">ASAP</span> once we find one.
              </p>
            </div>

            {!isSubmitted ? <>
                {/* Notification Form */}
                <form onSubmit={handleNotifyMe} className="space-y-4">
                  <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 text-white font-semibold py-3 sm:py-4 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-base sm:text-lg">
                    {isSubmitting ? <>
                        <Loader2 className="animate-spin" size={20} />
                        <span>Setting up notification...</span>
                      </> : <>
                        <Bell size={20} />
                        <span>Notify Me</span>
                      </>}
                  </button>
                </form>

                <p className="text-xs text-gray-500 text-center mt-4">
                  We'll notify you as soon as an agent becomes available for your transfer route
                </p>
              </> : (/* Success State */
          <motion.div initial={{
            opacity: 0,
            scale: 0.9
          }} animate={{
            opacity: 1,
            scale: 1
          }} className="text-center py-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="text-green-600" size={32} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                  All set!
                </h3>
                <p className="text-base text-gray-600 mb-6">
                  We'll notify you when an agent is available
                </p>
                <button onClick={onBack} className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                  <ArrowLeft size={18} />
                  Try a different search
                </button>
              </motion.div>)}
          </motion.div>

          {/* Info Cards */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.2
        }} className="grid sm:grid-cols-2 gap-4">
            {/* Why no agents card */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Search size={16} className="text-purple-600" />
                </div>
                Why no agents?
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                This route may be less common or agents are currently busy. We're actively working to expand our network.
              </p>
            </div>

            {/* What happens next card */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Bell size={16} className="text-blue-600" />
                </div>
                What happens next?
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                We'll send you a notification the moment an agent becomes available for your route.
              </p>
            </div>
          </motion.div>

          {/* Alternative Options Banner */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.3
        }} className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white text-center">
            <h3 className="text-lg sm:text-xl font-bold mb-2">
              Looking for alternatives?
            </h3>
            <p className="text-blue-100 mb-4 text-sm sm:text-base">
              Try adjusting your search amount or explore different currency pairs
            </p>
            <button onClick={onBack} className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors">
              <ArrowLeft size={18} />
              Modify search
            </button>
          </motion.div>
        </div>
      </div>
    </div>;
};