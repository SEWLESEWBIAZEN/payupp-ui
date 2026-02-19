import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Star, CheckCircle2, ShieldCheck, Clock, CreditCard,
  Building2, Banknote, Smartphone, Info, TrendingUp,
  Users, Globe, ArrowRight, DollarSign, Award, MapPin,
  Send, Receipt
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// UI Components
import { AnnouncementBar } from './AnnouncementBar';
import { TransferCalculatorCard } from './TransferCalculatorCard';
import { BrowseOffers } from './BrowseOffers';
import { OfferDetailsView } from './OfferDetailsView';
import { LoginPage } from './LoginPage';
import { SignupPage } from './SignupPage';
import { ProfileKYC } from './ProfileKYC';
import BecomeAgentApplication from './BecomeAgentApplication';
import { SendMoneyFlow } from './SendMoneyFlow';
import ProfilePage from './ProfilePage';
import { ChatWidget } from './ChatWidget';

// Logic & Data
import { Agent, Currency, PayoutMethod } from '../lib/types';
import { AGENTS, RECEIVING_CURRENCIES, SENDING_CURRENCIES } from '../lib/mock-data';
import { formatCurrency } from '../lib/utils';
import { useCalculateRateQuery } from '../lib/query';

type PageType = 'home' | 'results' | 'how-it-works' | 'become-agent' | 'help' | 'pricing' |
                'waitlist' | 'agent-signup' | 'browse-offers' | 'login' | 'signup' |
                'profile-kyc' | 'agent-application' | 'send-money-flow' | 'offer-details' | 'profile';

type PayUppMarketplaceProps = { initialPage?: PageType };

export const PayUppMarketplace = ({ initialPage = 'home' }: PayUppMarketplaceProps) => {
  const navigate = useNavigate();
  const [page, setPage] = useState<PageType>(initialPage);

  useEffect(() => {
    setPage(initialPage);
  }, [initialPage]);

  const [sendAmount, setSendAmount] = useState<string>('1000');
  const [sendCurrency, setSendCurrency] = useState<Currency>(SENDING_CURRENCIES.find(c => c.code === 'GHS') || SENDING_CURRENCIES[0]);
  const [receiveCurrency, setReceiveCurrency] = useState<Currency>(RECEIVING_CURRENCIES.find(c => c.code === 'USD') || RECEIVING_CURRENCIES[0]);
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [selectedOffer, setSelectedOffer] = useState<any>(null);
  const [selectedFilters, setSelectedFilters] = useState({
    deliverySpeed: 'all',
    payoutMethod: 'all' as PayoutMethod | 'all'
  });
  const handleSearch = () => {
    if (sendAmount && parseFloat(sendAmount) > 0) {
      const searchParams = new URLSearchParams({
        amount: sendAmount,
        from: sendCurrency.code,
        to: receiveCurrency.code,
      });
      navigate(`/agents?${searchParams.toString()}`);
    }
  };

  const handleSelectAgent = (offer: any) => {
    setSelectedOffer({
      ...offer,
      receiveAmount: (parseFloat(offer.amount.replace(/,/g, '')) * offer.exchangeRate).toFixed(2),
      availableMethods: ['bank', 'cash', 'mobile_money'],
      verificationStatus: offer.verified ? 'premium' : 'verified',
      location: `${offer.fromCountry} → ${offer.toCountry}`
    });
    setPage('send-money-flow');
  };

  const filteredAgents = AGENTS.filter(agent => {
    if (agent.type !== 'all-in-one') return false;
    if (selectedFilters.payoutMethod !== 'all' && !agent.availableMethods.includes(selectedFilters.payoutMethod)) return false;
    return true;
  });

  const rateParams =
    sendCurrency.code !== receiveCurrency.code && parseFloat(sendAmount || '0') > 0
      ? { from: sendCurrency.code, to: receiveCurrency.code, amount: sendAmount }
      : null;
  const { data: rateData, isFetching: isRateLoading, isError: isRateError } = useCalculateRateQuery(rateParams);

  console.log('rateData', rateData);

  const getReceiveAmountDisplay = () => {
    if (rateData != null) {
      return formatCurrency(rateData.recipientReceives, receiveCurrency.code);
    }
    if (isRateLoading) return '…';
    if (isRateError) return '—';
    const amount = parseFloat(sendAmount || '0');
    if (selectedAgent) {
      const received = (amount - selectedAgent.fee) * selectedAgent.exchangeRate;
      return formatCurrency(received, receiveCurrency.code);
    }
    if (filteredAgents.length === 0) return formatCurrency(0, receiveCurrency.code);
    const rates = filteredAgents.map(a => (amount - a.fee) * a.exchangeRate);
    const min = Math.min(...rates);
    const max = Math.max(...rates);
    return min === max
      ? formatCurrency(min, receiveCurrency.code)
      : `${formatCurrency(min, receiveCurrency.code)} - ${formatCurrency(max, receiveCurrency.code)}`;
  };

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-all overflow-x-hidden ">
      <AnnouncementBar onClick={() => setPage('home')} />
      <main>
        <AnimatePresence mode="wait">
          {page === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12 lg:py-16"
            >
              <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
                {/* Text Content */}
                <div className="order-2 lg:order-1 text-center lg:text-left">
                  <span className="inline-block text-[var(--primary-foreground)] font-bold mb-3 sm:mb-4 px-3 py-1 bg-primary rounded-full text-xs sm:text-sm">
                    P2P Money Transfer
                  </span>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[var(--foreground)] mb-4 sm:mb-6 leading-tight">
                    Global transfers, <br />
                    <span className="text-[var(--primary-foreground)]">local expertise.</span>
                  </h1>
                  <p className="text-base sm:text-lg text-[var(--muted-foreground)] mb-6 sm:mb-8 max-w-lg mx-auto lg:mx-0">
                    Connect with verified local agents to send money anywhere in the world at the best possible rates.
                  </p>
                  <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6">
                    {[
                      { label: '500+', sub: 'Verified Agents' },
                      { label: '$10M+', sub: 'Transferred' },
                      { label: '4.8★', sub: 'User Rating' }
                    ].map((stat, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-xl sm:text-2xl font-bold text-[var(--foreground)]">{stat.label}</div>
                        <div className="text-[10px] sm:text-xs text-[var(--muted-foreground)] uppercase tracking-wider">{stat.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <TransferCalculatorCard
                  sendAmount={sendAmount}
                  onSendAmountChange={setSendAmount}
                  sendCurrency={sendCurrency}
                  onSendCurrencyChange={setSendCurrency}
                  receiveCurrency={receiveCurrency}
                  onReceiveCurrencyChange={setReceiveCurrency}
                  receiveAmountDisplay={getReceiveAmountDisplay()}
                  isRateLoading={isRateLoading}
                  onFindAgent={handleSearch}
                  onSwapCurrencies={() => {
                    setSendCurrency(receiveCurrency);
                    setReceiveCurrency(sendCurrency);
                  }}
                  isFindingAgent={false}
                />
              </div>
            </motion.div>
          ) : (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              {/* Dynamic Page Router */}
              {page === 'browse-offers' && <BrowseOffers onSelectAgent={handleSelectAgent} />}
              {page === 'login' && <LoginPage onSignUp={() => setPage('signup')} />}
              {page === 'send-money-flow' && selectedOffer && <SendMoneyFlow offer={selectedOffer} onComplete={() => setPage('home')} />}
              {/* ... other pages ... */}
            </div>
          )}
        </AnimatePresence>
         {/* Trust Features - Responsive */}
         <section className="py-12 sm:py-16 bg-background text-foreground">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/40 dark:bg-primary/80  rounded-xl flex items-center justify-center shrink-0">
                      <ShieldCheck size={24} className="text-slate-100" />
                    </div>
                    <div>
                      <h3 className="font-bold dark:text-slate-100 mb-2">Multiple corridors</h3>
                      <p className="text-sm text-foreground dark:text-slate-100">
                        P2P is open to all payment corridors and countries.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/40 dark:bg-primary/80  rounded-xl flex items-center justify-center shrink-0">
                      <Clock size={24} className="text-slate-100" />
                    </div>
                    <div>
                      <h3 className="font-bold dark:text-slate-100 mb-2">Local payment options</h3>
                      <p className="text-sm text-foreground">
                        Locals get to share varied payment options that are available.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 sm:col-span-2 md:col-span-1">
                    <div className="w-12 h-12 bg-primary/40 dark:bg-primary/80  rounded-xl flex items-center justify-center shrink-0">
                      <Users size={24} className="text-slate-100" />
                    </div>
                    <div>
                      <h3 className="font-bold mb-2 dark:text-slate-100">Verified agents</h3>
                      <p className="text-sm text-foreground">
                        Every agent passes our 6-point verification process.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
      </main>      
      <ChatWidget />
    </div>
  );
};