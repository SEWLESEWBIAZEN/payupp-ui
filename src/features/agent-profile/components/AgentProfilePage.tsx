"use client";

import * as React from "react";
import { useState } from "react";
import { User, Mail, Phone, MapPin, Calendar, Shield, CheckCircle2, XCircle, Clock, Star, TrendingUp, Award, FileText, Upload, AlertCircle, DollarSign, Users, Building2, X, ChevronRight, BadgeCheck, Edit2, Camera, Package, Activity } from "lucide-react";
export interface AgentProfilePageProps {
  agentData?: {
    name: string;
    email: string;
    phone?: string;
    location?: string;
    joinedDate?: string;
    avatar?: string;
    agentId?: string;
  };
  onBack?: () => void;
}
interface VerificationItem {
  id: string;
  name: string;
  status: 'completed' | 'pending' | 'not-started';
  icon: any;
}
interface Review {
  id: string;
  rating: number;
  comment: string;
  date: string;
  reviewer: string;
}
interface QualificationLevel {
  level: string;
  limit: string;
  requirements: string[];
  status: 'completed' | 'current' | 'locked';
}
interface Transaction {
  id: string;
  date: string;
  sender: string;
  recipient: string;
  amount: string;
  currency: string;
  status: 'completed' | 'pending' | 'cancelled';
  commission: string;
}
export default function AgentProfilePage({
  agentData = {
    name: 'Jane Smith',
    email: 'jane.smith@agent.com',
    phone: '+254 712 345 678',
    location: 'Nairobi, Kenya',
    joinedDate: 'November 2023',
    avatar: undefined,
    agentId: 'AGT-2024-001'
  },
  onBack
}: AgentProfilePageProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'rates' | 'verification' | 'reviews' | 'qualifications' | 'transactions'>('overview');
  const [showGuarantorModal, setShowGuarantorModal] = useState(false);
  const [showDocumentUpload, setShowDocumentUpload] = useState(false);
  const [currentQualificationLevel, setCurrentQualificationLevel] = useState(1);
  const [guarantorName, setGuarantorName] = useState('');
  const [guarantorEmail, setGuarantorEmail] = useState('');
  const [guarantorPhone, setGuarantorPhone] = useState('');
  const [uploadedDocument, setUploadedDocument] = useState<File | null>(null);
  const [selectedDocType, setSelectedDocType] = useState('');

  // Currency rates state
  interface CurrencyRate {
    id: string;
    fromCurrency: string;
    toCurrency: string;
    baseAmount: number;
    exchangeAmount: number;
    officialRate: number;
  }
  const [currencyRates, setCurrencyRates] = useState<CurrencyRate[]>([{
    id: '1',
    fromCurrency: 'USD',
    toCurrency: 'KES',
    baseAmount: 1,
    exchangeAmount: 146.28,
    // 1.5% below official rate of 148.5
    officialRate: 148.5
  }, {
    id: '2',
    fromCurrency: 'GBP',
    toCurrency: 'KES',
    baseAmount: 1,
    exchangeAmount: 185.48,
    // 1.5% below official rate of 188.2
    officialRate: 188.2
  }]);
  const [showAddRateModal, setShowAddRateModal] = useState(false);
  const [editingRate, setEditingRate] = useState<CurrencyRate | null>(null);
  const [newRate, setNewRate] = useState({
    fromCurrency: 'USD',
    toCurrency: 'KES',
    baseAmount: 1,
    exchangeAmount: 0
  });

  // Account details state for receiving and sending
  interface ReceivingAccount {
    id: string;
    country: string;
    accountType: string;
    details: string;
  }
  interface SendingCountry {
    id: string;
    country: string;
    paymentOptions: string[];
  }
  const [receivingAccounts, setReceivingAccounts] = useState<ReceivingAccount[]>([{
    id: '1',
    country: 'United States',
    accountType: 'Bank Account',
    details: 'Chase Bank - Account ending in 1234'
  }, {
    id: '2',
    country: 'United Kingdom',
    accountType: 'Fintech',
    details: 'Revolut - Email: jane@example.com'
  }]);
  const [sendingCountries, setSendingCountries] = useState<SendingCountry[]>([{
    id: '1',
    country: 'Kenya',
    paymentOptions: ['M-Pesa', 'Bank Transfer', 'Equity Bank', 'KCB']
  }, {
    id: '2',
    country: 'Nigeria',
    paymentOptions: ['Bank Transfer', 'Flutterwave', 'Paystack']
  }]);
  const [showAddReceivingAccount, setShowAddReceivingAccount] = useState(false);
  const [showAddSendingCountry, setShowAddSendingCountry] = useState(false);
  const [newReceivingAccount, setNewReceivingAccount] = useState({
    country: '',
    accountType: '',
    details: ''
  });
  const [newSendingCountry, setNewSendingCountry] = useState({
    country: '',
    paymentOptions: ''
  });

  // Sample verification items
  const verificationItems: VerificationItem[] = [{
    id: 'email',
    name: 'Email Verification',
    status: 'completed',
    icon: Mail
  }, {
    id: 'phone',
    name: 'Phone Verification',
    status: 'completed',
    icon: Phone
  }, {
    id: 'government-id',
    name: 'Government ID',
    status: 'completed',
    icon: FileText
  }, {
    id: 'face',
    name: 'Face Verification',
    status: 'completed',
    icon: Camera
  }, {
    id: 'sof',
    name: 'Source of Funds',
    status: 'completed',
    icon: DollarSign
  }, {
    id: 'bank-statement',
    name: 'Financial Documents',
    status: 'completed',
    icon: Building2
  }, {
    id: 'location',
    name: 'Location Services',
    status: 'completed',
    icon: MapPin
  }, {
    id: 'social',
    name: 'Social Verification',
    status: 'completed',
    icon: Users
  }];

  // Sample reviews (for agents)
  const reviews: Review[] = [{
    id: '1',
    rating: 5,
    comment: 'Excellent agent! Very fast and reliable service. Funds received within minutes.',
    date: '2 days ago',
    reviewer: 'Michael T.'
  }, {
    id: '2',
    rating: 5,
    comment: 'Professional and trustworthy. Made the transfer process smooth and easy.',
    date: '5 days ago',
    reviewer: 'Sarah K.'
  }, {
    id: '3',
    rating: 5,
    comment: 'Best agent I\'ve worked with! Great communication and quick delivery.',
    date: '1 week ago',
    reviewer: 'David M.'
  }, {
    id: '4',
    rating: 4,
    comment: 'Good service overall. Had a minor delay but agent was very communicative.',
    date: '2 weeks ago',
    reviewer: 'Emma L.'
  }, {
    id: '5',
    rating: 5,
    comment: 'Highly recommended! Will definitely use again for future transfers.',
    date: '3 weeks ago',
    reviewer: 'James R.'
  }];
  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const totalReviews = reviews.length;

  // Qualification levels for agents
  const qualificationLevels: QualificationLevel[] = [{
    level: 'Level 1',
    limit: '$100',
    requirements: ['Complete KYC verification', 'Verify email and phone'],
    status: currentQualificationLevel >= 0 ? 'completed' : 'current'
  }, {
    level: 'Level 2',
    limit: '$1,000',
    requirements: ['Complete first transfer under $100', 'Social Verification (compulsory)', 'Add a guarantor (who agrees to bear liability)'],
    status: currentQualificationLevel >= 1 ? 'completed' : currentQualificationLevel === 0 ? 'current' : 'locked'
  }, {
    level: 'Level 3',
    limit: '$10,000',
    requirements: ['Upload legal document (any of the following):', '• Property Document', '• Car Document', '• Marriage Certificate', '• Police Clearance Certificate', '• School/University Certificate', '• Utility Bill', '• Business Registration Document', '• Tax Bills', '• Insurance Documents', '• Tenancy Agreements or Rent Receipts', '• Government Correspondence'],
    status: currentQualificationLevel >= 2 ? 'completed' : currentQualificationLevel === 1 ? 'current' : 'locked'
  }, {
    level: 'Level 4',
    limit: '$100,000',
    requirements: ['Upload another legal document (different from Level 3)', 'Add a second guarantor'],
    status: currentQualificationLevel >= 3 ? 'completed' : currentQualificationLevel === 2 ? 'current' : 'locked'
  }, {
    level: 'Level 5',
    limit: '$1,000,000',
    requirements: ['Business only - Upload Business Certificate or Registration Documents', 'Provide Social Security or TIN'],
    status: currentQualificationLevel >= 4 ? 'completed' : currentQualificationLevel === 3 ? 'current' : 'locked'
  }];

  // Sample transaction history
  const transactions: Transaction[] = [{
    id: 'TXN-12345',
    date: '2024-01-15',
    sender: 'Michael T.',
    recipient: 'John K.',
    amount: '500.00',
    currency: 'USD',
    status: 'completed',
    commission: '12.50'
  }, {
    id: 'TXN-12344',
    date: '2024-01-14',
    sender: 'Sarah M.',
    recipient: 'Mary A.',
    amount: '250.00',
    currency: 'USD',
    status: 'completed',
    commission: '5.75'
  }, {
    id: 'TXN-12343',
    date: '2024-01-13',
    sender: 'David L.',
    recipient: 'Peter N.',
    amount: '1,200.00',
    currency: 'USD',
    status: 'completed',
    commission: '27.60'
  }, {
    id: 'TXN-12342',
    date: '2024-01-12',
    sender: 'Emma R.',
    recipient: 'Grace W.',
    amount: '750.00',
    currency: 'USD',
    status: 'completed',
    commission: '17.25'
  }, {
    id: 'TXN-12341',
    date: '2024-01-11',
    sender: 'James P.',
    recipient: 'Lucy O.',
    amount: '950.00',
    currency: 'USD',
    status: 'completed',
    commission: '21.85'
  }];

  // Calculate stats
  const totalTransfers = transactions.length;
  const totalEarnings = transactions.reduce((sum, t) => sum + parseFloat(t.commission), 0).toFixed(2);
  const totalVolume = transactions.reduce((sum, t) => sum + parseFloat(t.amount.replace(/,/g, '')), 0).toLocaleString();

  // Currency rate handlers
  const handleAddRate = () => {
    setEditingRate(null);
    const defaultExchange = getDefaultRate('USD', 'KES', 1);
    setNewRate({
      fromCurrency: 'USD',
      toCurrency: 'KES',
      baseAmount: 1,
      exchangeAmount: parseFloat(defaultExchange.toFixed(2))
    });
    setShowAddRateModal(true);
  };
  const handleEditRate = (rate: CurrencyRate) => {
    setEditingRate(rate);
    setNewRate({
      fromCurrency: rate.fromCurrency,
      toCurrency: rate.toCurrency,
      baseAmount: rate.baseAmount,
      exchangeAmount: rate.exchangeAmount
    });
    setShowAddRateModal(true);
  };
  const handleSaveRate = () => {
    if (!newRate.exchangeAmount || newRate.exchangeAmount <= 0) {
      alert('Please enter a valid exchange amount');
      return;
    }
    const officialRate = getOfficialRate(newRate.fromCurrency, newRate.toCurrency);
    const yourRatePerUnit = newRate.exchangeAmount / newRate.baseAmount;

    // Validate that user's rate is lower than official rate
    if (yourRatePerUnit >= officialRate) {
      alert(`Your rate must be lower than the official rate of ${officialRate.toFixed(2)} ${newRate.toCurrency} per ${newRate.fromCurrency}`);
      return;
    }
    if (editingRate) {
      // Update existing rate
      setCurrencyRates(rates => rates.map(r => r.id === editingRate.id ? {
        ...r,
        fromCurrency: newRate.fromCurrency,
        toCurrency: newRate.toCurrency,
        baseAmount: newRate.baseAmount,
        exchangeAmount: newRate.exchangeAmount,
        officialRate: officialRate
      } : r));
    } else {
      // Add new rate
      const rate: CurrencyRate = {
        id: Date.now().toString(),
        ...newRate,
        officialRate: officialRate
      };
      setCurrencyRates(rates => [...rates, rate]);
    }
    setShowAddRateModal(false);
    setEditingRate(null);
  };
  const handleDeleteRate = (id: string) => {
    if (confirm('Are you sure you want to delete this currency route?')) {
      setCurrencyRates(rates => rates.filter(r => r.id !== id));
    }
  };

  // Handlers for receiving accounts and sending countries
  const handleAddReceivingAccount = () => {
    if (!newReceivingAccount.country || !newReceivingAccount.accountType || !newReceivingAccount.details) {
      alert('Please fill in all account details');
      return;
    }
    const account: ReceivingAccount = {
      id: Date.now().toString(),
      country: newReceivingAccount.country,
      accountType: newReceivingAccount.accountType,
      details: newReceivingAccount.details
    };
    setReceivingAccounts(accounts => [...accounts, account]);
    setShowAddReceivingAccount(false);
    setNewReceivingAccount({
      country: '',
      accountType: '',
      details: ''
    });
  };
  const handleAddSendingCountry = () => {
    if (!newSendingCountry.country || !newSendingCountry.paymentOptions) {
      alert('Please fill in all details');
      return;
    }
    const paymentOptionsArray = newSendingCountry.paymentOptions.split(',').map(opt => opt.trim()).filter(opt => opt.length > 0);
    if (paymentOptionsArray.length === 0) {
      alert('Please enter at least one payment option');
      return;
    }
    const country: SendingCountry = {
      id: Date.now().toString(),
      country: newSendingCountry.country,
      paymentOptions: paymentOptionsArray
    };
    setSendingCountries(countries => [...countries, country]);
    setShowAddSendingCountry(false);
    setNewSendingCountry({
      country: '',
      paymentOptions: ''
    });
  };

  // Mock official exchange rate fetcher
  const getOfficialRate = (from: string, to: string): number => {
    const rates: Record<string, Record<string, number>> = {
      'USD': {
        'KES': 148.5,
        'NGN': 780.2,
        'GHS': 12.8,
        'EUR': 0.92
      },
      'GBP': {
        'KES': 188.2,
        'NGN': 985.5,
        'GHS': 16.2,
        'EUR': 1.17
      },
      'EUR': {
        'KES': 161.3,
        'NGN': 845.6,
        'GHS': 13.9,
        'USD': 1.09
      }
    };
    return rates[from]?.[to] || 0;
  };

  // Calculate default rate (1.5% below official)
  const getDefaultRate = (from: string, to: string, baseAmount: number = 1): number => {
    const officialRate = getOfficialRate(from, to);
    const defaultRatePerUnit = officialRate * 0.985; // 1.5% below official
    return defaultRatePerUnit * baseAmount;
  };
  const handleGuarantorSubmit = () => {
    if (!guarantorName || !guarantorEmail || !guarantorPhone) {
      alert('Please fill in all guarantor details');
      return;
    }
    // Simulate sending message to guarantor
    alert(`Message sent to ${guarantorName} (${guarantorEmail}) to approve and agree to bear liability.`);
    setShowGuarantorModal(false);
    setGuarantorName('');
    setGuarantorEmail('');
    setGuarantorPhone('');
  };
  const handleDocumentUpload = () => {
    if (!uploadedDocument || !selectedDocType) {
      alert('Please select document type and upload a file');
      return;
    }
    alert(`Document uploaded successfully: ${uploadedDocument.name}`);
    setShowDocumentUpload(false);
    setUploadedDocument(null);
    setSelectedDocType('');
  };
  const renderStatusBadge = (status: 'completed' | 'pending' | 'not-started' | 'current' | 'locked' | 'cancelled') => {
    const styles = {
      completed: 'bg-green-100 text-green-700 border-green-200',
      pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'not-started': 'bg-gray-100 text-gray-600 border-gray-200',
      current: 'bg-blue-100 text-blue-700 border-blue-200',
      locked: 'bg-gray-100 text-gray-500 border-gray-200',
      cancelled: 'bg-red-100 text-red-700 border-red-200'
    };
    const icons = {
      completed: <CheckCircle2 className="w-4 h-4" />,
      pending: <Clock className="w-4 h-4" />,
      'not-started': <XCircle className="w-4 h-4" />,
      current: <TrendingUp className="w-4 h-4" />,
      locked: <XCircle className="w-4 h-4" />,
      cancelled: <XCircle className="w-4 h-4" />
    };
    return <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
        {icons[status]}
        <span className="capitalize">{status === 'not-started' ? 'Not Started' : status}</span>
      </span>;
  };
  const renderStarRating = (rating: number) => {
    return <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(star => <Star key={star} size={16} className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} />)}
      </div>;
  };
  return <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-32"></div>
          <div className="px-6 pb-6">
            {/* User Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-2xl font-bold text-gray-900">{agentData.name}</h1>
                    <BadgeCheck className="w-6 h-6 text-blue-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Alias: IronBear</p>
                  <p className="text-xs text-gray-500 mb-2">(We do not share your actual name and details with anyone on the platform. You have complete privacy.)</p>
                  <p className="text-gray-600 mb-2">{agentData.email}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    {agentData.phone && <div className="flex items-center gap-1">
                        <Phone size={14} />
                        <span>{agentData.phone}</span>
                      </div>}
                    {agentData.location && <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{agentData.location}</span>
                      </div>}
                    {agentData.joinedDate && <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>Joined {agentData.joinedDate}</span>
                      </div>}
                    {agentData.agentId && <div className="flex items-center gap-1">
                        <BadgeCheck size={14} />
                        <span className="font-mono">{agentData.agentId}</span>
                      </div>}
                  </div>
                </div>
                <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-all flex items-center gap-2">
                  <Edit2 size={16} />
                  Edit Profile
                </button>
              </div>
            </div>

            {/* Agent Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Rating</p>
                  <p className="text-xl font-bold text-gray-900">{averageRating.toFixed(1)}/5</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Transfers</p>
                  <p className="text-xl font-bold text-gray-900">{totalTransfers}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Earnings</p>
                  <p className="text-xl font-bold text-gray-900">${totalEarnings}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Current Limit</p>
                  <p className="text-xl font-bold text-gray-900">
                    {qualificationLevels[currentQualificationLevel].limit}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden mb-6">
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              <button onClick={() => setActiveTab('overview')} className={`px-6 py-4 font-medium transition-all border-b-2 whitespace-nowrap ${activeTab === 'overview' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}>
                Overview
              </button>
              <button onClick={() => setActiveTab('rates')} className={`px-6 py-4 font-medium transition-all border-b-2 whitespace-nowrap ${activeTab === 'rates' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}>
                My Business
              </button>
              <button onClick={() => setActiveTab('verification')} className={`px-6 py-4 font-medium transition-all border-b-2 whitespace-nowrap ${activeTab === 'verification' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}>
                Verification
              </button>
              <button onClick={() => setActiveTab('reviews')} className={`px-6 py-4 font-medium transition-all border-b-2 whitespace-nowrap ${activeTab === 'reviews' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}>
                Reviews & Ratings
              </button>
              <button onClick={() => setActiveTab('qualifications')} className={`px-6 py-4 font-medium transition-all border-b-2 whitespace-nowrap ${activeTab === 'qualifications' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}>
                Qualifications
              </button>
              <button onClick={() => setActiveTab('transactions')} className={`px-6 py-4 font-medium transition-all border-b-2 whitespace-nowrap ${activeTab === 'transactions' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'}`}>
                Transactions
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Account Overview</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Account Status</p>
                      <p className="text-lg font-semibold text-gray-900">Active</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Account Type</p>
                      <p className="text-lg font-semibold text-gray-900">Agent</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Verification Status</p>
                      <div className="flex items-center gap-2">
                        {renderStatusBadge('completed')}
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Security Level</p>
                      <div className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-green-600" />
                        <p className="text-lg font-semibold text-gray-900">High</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Co-Signer & Guarantor</h3>
                  <div className="p-5 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                    <div className="space-y-4">
                      {/* Co-Signer */}
                      <div className="p-4 bg-white rounded-lg border border-gray-200">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                              <Users className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-gray-700">Co-Signer</p>
                              <p className="text-xs text-gray-500">Primary account co-signer</p>
                            </div>
                          </div>
                          {renderStatusBadge('completed')}
                        </div>
                        <div className="pl-13">
                          <p className="font-medium text-gray-900">Michael Anderson</p>
                          <p className="text-sm text-gray-600">michael.anderson@example.com</p>
                          <p className="text-sm text-gray-600">+254 700 123 456</p>
                        </div>
                      </div>

                      {/* Guarantors */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-gray-700">Guarantors</p>
                          <button onClick={() => setShowGuarantorModal(true)} className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                            + Add Guarantor
                          </button>
                        </div>
                        
                        {/* Guarantor 1 */}
                        <div className="p-4 bg-white rounded-lg border border-gray-200">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                <Shield className="w-5 h-5 text-green-600" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">Sarah Johnson</p>
                                <p className="text-xs text-gray-500">Guarantor 1</p>
                              </div>
                            </div>
                            {renderStatusBadge('completed')}
                          </div>
                          <div className="pl-13">
                            <p className="text-sm text-gray-600">sarah.johnson@example.com</p>
                            <p className="text-sm text-gray-600">+254 711 234 567</p>
                            <p className="text-xs text-gray-500 mt-2">Liable for Level 2 transactions</p>
                          </div>
                        </div>

                        {/* Guarantor 2 */}
                        <div className="p-4 bg-white rounded-lg border border-gray-200">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                <Shield className="w-5 h-5 text-green-600" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">David Kimani</p>
                                <p className="text-xs text-gray-500">Guarantor 2</p>
                              </div>
                            </div>
                            {renderStatusBadge('completed')}
                          </div>
                          <div className="pl-13">
                            <p className="text-sm text-gray-600">david.kimani@example.com</p>
                            <p className="text-sm text-gray-600">+254 722 345 678</p>
                            <p className="text-xs text-gray-500 mt-2">Liable for Level 4 transactions</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Agent Performance</h3>
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Current Qualification Level</span>
                      <Award className="w-6 h-6 text-blue-600" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900 mb-1">
                      {qualificationLevels[currentQualificationLevel].level}
                    </p>
                    <p className="text-sm text-gray-600">
                      Transfer limit: {qualificationLevels[currentQualificationLevel].limit}
                    </p>
                    <button onClick={() => setActiveTab('qualifications')} className="mt-3 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                      View qualification details
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-3">
                    {transactions.slice(0, 3).map(txn => <div key={txn.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <DollarSign className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{txn.sender} → {txn.recipient}</p>
                            <p className="text-sm text-gray-600">{txn.date}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-gray-900">${txn.amount}</p>
                          <p className="text-sm text-green-600">+${txn.commission}</p>
                        </div>
                      </div>)}
                  </div>
                  <button onClick={() => setActiveTab('transactions')} className="mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                    View all transactions
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>}

            {/* Your Business Tab */}
            {activeTab === 'rates' && <div className="space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Currency Exchange Rates</h3>
                    <p className="text-sm text-gray-600 mt-1">Set your exchange rates for different currency routes</p>
                  </div>
                  <button onClick={handleAddRate} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium text-sm flex items-center gap-2">
                    <DollarSign size={16} />
                    Add Currency Route
                  </button>
                </div>

                {currencyRates.length === 0 ? <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
                    <DollarSign className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 mb-4">No currency routes added yet</p>
                    <button onClick={handleAddRate} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium text-sm">
                      Add Your First Route
                    </button>
                  </div> : <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {currencyRates.map(rate => {
                const officialRate = rate.officialRate;
                const yourRate = rate.exchangeAmount / rate.baseAmount;
                const difference = ((yourRate - officialRate) / officialRate * 100).toFixed(2);
                const isHigher = yourRate > officialRate;

                // Calculate scaled values for display
                const rateFor1 = yourRate;
                const rateFor10 = yourRate * 10;
                const rateFor100 = yourRate * 100;
                return <div key={rate.id} className="p-5 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                                <DollarSign className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xl font-bold text-gray-900">{rate.fromCurrency}</span>
                                  <ChevronRight className="w-5 h-5 text-gray-400" />
                                  <span className="text-xl font-bold text-gray-900">{rate.toCurrency}</span>
                                </div>
                                <p className="text-sm text-gray-600">Currency Route</p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <button onClick={() => handleEditRate(rate)} className="p-2 hover:bg-white/50 rounded-lg transition-all">
                                <Edit2 size={16} className="text-blue-600" />
                              </button>
                              <button onClick={() => handleDeleteRate(rate.id)} className="p-2 hover:bg-white/50 rounded-lg transition-all">
                                <X size={16} className="text-red-600" />
                              </button>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="p-3 bg-white rounded-lg">
                              <p className="text-xs text-gray-600 mb-2">Your Rate</p>
                              <div className="space-y-1">
                                <p className="text-sm font-semibold text-gray-900">
                                  1 {rate.fromCurrency} = {rateFor1.toFixed(2)} {rate.toCurrency}
                                </p>
                                <p className="text-sm text-gray-700">
                                  10 {rate.fromCurrency} = {rateFor10.toFixed(2)} {rate.toCurrency}
                                </p>
                                <p className="text-sm text-gray-700">
                                  100 {rate.fromCurrency} = {rateFor100.toLocaleString('en-US', {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                          })} {rate.toCurrency}
                                </p>
                              </div>
                            </div>

                            <div className="p-3 bg-white rounded-lg border border-gray-200">
                              <p className="text-xs text-gray-600 mb-1">Official Market Rate</p>
                              <p className="text-sm font-semibold text-gray-700">
                                1 {rate.fromCurrency} = {officialRate.toFixed(2)} {rate.toCurrency}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <div className={`px-2 py-1 rounded text-xs font-medium ${isHigher ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                  {isHigher ? '+' : ''}{difference}%
                                </div>
                                <span className="text-xs text-gray-600">
                                  {isHigher ? 'above' : 'below'} market rate
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>;
              })}</div>}

                {/* Exchange Rate Tool Link Button */}
                <div className="flex justify-center">
                  <button onClick={() => {
                // Navigate to exchange rate tool
                const event = new CustomEvent('navigate-exchange-rate');
                window.dispatchEvent(event);
              }} className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all font-semibold text-sm flex items-center gap-2 shadow-lg hover:shadow-xl">
                    <TrendingUp size={18} />
                    Check Live Exchange Rates
                  </button>
                </div>

                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-blue-900">Rate Management Tips</p>
                      <ul className="text-xs text-blue-700 mt-2 space-y-1">
                        <li>• Your rate must always be lower than the official market rate</li>
                        <li>• Default rate is set at 1.5% below market rate</li>
                        <li>• Rates scale proportionally (e.g., 1→10→100)</li>
                        <li>• Update rates regularly to stay competitive</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Your Accounts Section */}
                <div className="pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Your Accounts</h3>
                  
                  {/* Receiving Countries Section */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="text-md font-semibold text-gray-900">Receiving Countries</h4>
                        <p className="text-sm text-gray-600">Your account details for receiving funds</p>
                      </div>
                      <button onClick={() => setShowAddReceivingAccount(true)} className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all font-medium text-sm flex items-center gap-2">
                        <Building2 size={16} />
                        Add Account
                      </button>
                    </div>
                    
                    {receivingAccounts.length === 0 ? <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
                        <Building2 className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600 text-sm">No receiving accounts added yet</p>
                      </div> : <div className="space-y-3">
                        {receivingAccounts.map(account => <div key={account.id} className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
                            <div className="flex items-start justify-between">
                              <div className="flex items-start gap-3 flex-1">
                                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center shrink-0">
                                  <Building2 className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <MapPin className="w-4 h-4 text-gray-600" />
                                    <p className="font-semibold text-gray-900">{account.country}</p>
                                  </div>
                                  <p className="text-sm text-gray-700 font-medium">{account.accountType}</p>
                                  <p className="text-sm text-gray-600">{account.details}</p>
                                </div>
                              </div>
                              <button onClick={() => {
                        if (confirm('Are you sure you want to remove this account?')) {
                          setReceivingAccounts(accounts => accounts.filter(a => a.id !== account.id));
                        }
                      }} className="p-2 hover:bg-white/50 rounded-lg transition-all">
                                <X size={16} className="text-red-600" />
                              </button>
                            </div>
                          </div>)}
                      </div>}
                  </div>

                  {/* Sending Countries Section */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="text-md font-semibold text-gray-900">Sending Countries</h4>
                        <p className="text-sm text-gray-600">Payment options you offer for sending money</p>
                      </div>
                      <button onClick={() => setShowAddSendingCountry(true)} className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all font-medium text-sm flex items-center gap-2">
                        <DollarSign size={16} />
                        Add Country
                      </button>
                    </div>
                    
                    {sendingCountries.length === 0 ? <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
                        <DollarSign className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600 text-sm">No sending countries added yet</p>
                      </div> : <div className="space-y-3">
                        {sendingCountries.map(country => <div key={country.id} className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                            <div className="flex items-start justify-between">
                              <div className="flex items-start gap-3 flex-1">
                                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center shrink-0">
                                  <MapPin className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex-1">
                                  <p className="font-semibold text-gray-900 mb-2">{country.country}</p>
                                  <div className="flex flex-wrap gap-2">
                                    {country.paymentOptions.map((option, idx) => <span key={idx} className="px-3 py-1 bg-white text-purple-700 rounded-full text-xs font-medium border border-purple-200">
                                        {option}
                                      </span>)}
                                  </div>
                                </div>
                              </div>
                              <button onClick={() => {
                        if (confirm('Are you sure you want to remove this country?')) {
                          setSendingCountries(countries => countries.filter(c => c.id !== country.id));
                        }
                      }} className="p-2 hover:bg-white/50 rounded-lg transition-all">
                                <X size={16} className="text-red-600" />
                              </button>
                            </div>
                          </div>)}
                      </div>}
                  </div>
                </div>

                {/* NOTE at the bottom */}
                <div className="p-4 bg-amber-50 border-2 border-amber-300 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-amber-900 mb-2">Proceed with Care:</p>
                      <p className="text-sm text-amber-900">
                        All transactions should be conducted on the platform to enable proper monitoring and record-keeping. 
                        The platform does not support money laundering, terrorism, sex trafficking, fraud or the financing of criminal activities. 
                        Agents who transact outside the platform or knowingly engage in illegal activity will be held fully liable for their actions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>}

            {/* Verification Tab */}
            {activeTab === 'verification' && <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Verification Progress</h3>
                <div className="space-y-3">
                  {verificationItems.map(item => {
                const Icon = item.icon;
                return <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-all">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.status === 'completed' ? 'bg-green-100' : item.status === 'pending' ? 'bg-yellow-100' : 'bg-gray-200'}`}>
                            <Icon size={20} className={item.status === 'completed' ? 'text-green-600' : item.status === 'pending' ? 'text-yellow-600' : 'text-gray-500'} />
                          </div>
                          <span className="font-medium text-gray-900">{item.name}</span>
                        </div>
                        {renderStatusBadge(item.status)}
                      </div>;
              })}
                </div>
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-blue-900">Your account is verified</p>
                      <p className="text-xs text-blue-700 mt-1">
                        All required verification steps have been completed. Your account is secure and ready to use.
                      </p>
                    </div>
                  </div>
                </div>
              </div>}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Reviews & Ratings</h3>
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-xl font-bold text-gray-900">{averageRating.toFixed(1)}</span>
                    <span className="text-gray-600">({totalReviews} reviews)</span>
                  </div>
                </div>
                <div className="space-y-4">
                  {reviews.map(review => <div key={review.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-medium text-gray-900">{review.reviewer}</p>
                          <p className="text-sm text-gray-500">{review.date}</p>
                        </div>
                        {renderStarRating(review.rating)}
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>)}
                </div>
              </div>}

            {/* Qualifications Tab */}
            {activeTab === 'qualifications' && <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Qualification Levels</h3>
                <p className="text-gray-600 mb-6">
                  Complete requirements to increase your transfer limit and unlock higher levels.
                </p>
                <div className="space-y-4">
                  {qualificationLevels.map((level, index) => <div key={index} className={`p-5 rounded-lg border-2 ${level.status === 'completed' ? 'bg-green-50 border-green-200' : level.status === 'current' ? 'bg-blue-50 border-blue-400' : 'bg-gray-50 border-gray-200 opacity-75'}`}>
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-lg font-bold text-gray-900">{level.level}</h4>
                            {renderStatusBadge(level.status)}
                          </div>
                          <p className="text-2xl font-bold text-blue-600">{level.limit}</p>
                          <p className="text-sm text-gray-600">Transfer limit per transaction</p>
                        </div>
                        {level.status === 'completed' && <CheckCircle2 className="w-8 h-8 text-green-600" />}
                      </div>
                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700 mb-2">Requirements:</p>
                        <ul className="space-y-1">
                          {level.requirements.map((req, reqIndex) => <li key={reqIndex} className="text-sm text-gray-700 flex items-start gap-2">
                              {level.status === 'completed' ? <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 shrink-0" /> : <span className="w-4 h-4 rounded-full border-2 border-gray-400 mt-0.5 shrink-0"></span>}
                              <span>{req}</span>
                            </li>)}
                        </ul>
                      </div>
                      {level.status === 'current' && <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
                          {(index === 1 || index === 3) && <button onClick={() => setShowGuarantorModal(true)} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium text-sm">
                              Add Guarantor
                            </button>}
                          {(index === 2 || index === 3 || index === 4) && <button onClick={() => setShowDocumentUpload(true)} className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all font-medium text-sm">
                              Upload Document
                            </button>}
                        </div>}
                    </div>)}
                </div>
              </div>}

            {/* Transactions Tab */}
            {activeTab === 'transactions' && <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Transaction History</h3>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Total Volume</p>
                    <p className="text-xl font-bold text-gray-900">${totalVolume}</p>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Transaction ID</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Sender</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Recipient</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                        <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Commission</th>
                        <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map(txn => <tr key={txn.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4 text-sm font-mono text-gray-900">{txn.id}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{txn.date}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{txn.sender}</td>
                          <td className="py-3 px-4 text-sm text-gray-700">{txn.recipient}</td>
                          <td className="py-3 px-4 text-sm text-right font-semibold text-gray-900">
                            ${txn.amount} {txn.currency}
                          </td>
                          <td className="py-3 px-4 text-sm text-right font-semibold text-green-600">
                            +${txn.commission}
                          </td>
                          <td className="py-3 px-4 text-center">
                            {renderStatusBadge(txn.status)}
                          </td>
                        </tr>)}
                    </tbody>
                  </table>
                </div>
              </div>}
          </div>
        </div>

        {/* Back Button */}
        {onBack && <button onClick={onBack} className="text-gray-600 hover:text-gray-900 font-medium flex items-center gap-2">
            <X size={20} />
            Close Profile
          </button>}
      </div>

      {/* Guarantor Modal */}
      {showGuarantorModal && <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Add Guarantor</h3>
              <button onClick={() => setShowGuarantorModal(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-all">
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              Your guarantor will receive a message to approve and agree to bear liability for your transactions.
            </p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Guarantor Name
                </label>
                <input type="text" value={guarantorName} onChange={e => setGuarantorName(e.target.value)} placeholder="Full name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Guarantor Email
                </label>
                <input type="email" value={guarantorEmail} onChange={e => setGuarantorEmail(e.target.value)} placeholder="email@example.com" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Guarantor Phone
                </label>
                <input type="tel" value={guarantorPhone} onChange={e => setGuarantorPhone(e.target.value)} placeholder="+1 (555) 000-0000" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowGuarantorModal(false)} className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium">
                Cancel
              </button>
              <button onClick={handleGuarantorSubmit} className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium">
                Send Request
              </button>
            </div>
          </div>
        </div>}

      {/* Document Upload Modal */}
      {showDocumentUpload && <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Upload Legal Document</h3>
              <button onClick={() => setShowDocumentUpload(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-all">
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              Upload one of the following legal documents to proceed to the next level.
            </p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Document Type
                </label>
                <select value={selectedDocType} onChange={e => setSelectedDocType(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option value="">Select document type...</option>
                  <option value="property">Property Document</option>
                  <option value="car">Car Document</option>
                  <option value="marriage">Marriage Certificate</option>
                  <option value="police">Police Clearance Certificate</option>
                  <option value="school">School/University Certificate</option>
                  <option value="utility">Utility Bill</option>
                  <option value="business">Business Registration Document</option>
                  <option value="tax">Tax Bills</option>
                  <option value="insurance">Insurance Documents</option>
                  <option value="tenancy">Tenancy Agreements or Rent Receipts</option>
                  <option value="government">Government Correspondence</option>
                  <option value="ssn">Social Security / TIN</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Document
                </label>
                <input type="file" onChange={e => setUploadedDocument(e.target.files?.[0] || null)} accept=".pdf,.jpg,.jpeg,.png" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                {uploadedDocument && <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                    <CheckCircle2 size={16} /> {uploadedDocument.name}
                  </p>}
                <p className="text-xs text-gray-500 mt-2">
                  Accepted formats: PDF, JPG, PNG (Max 10MB)
                </p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowDocumentUpload(false)} className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium">
                Cancel
              </button>
              <button onClick={handleDocumentUpload} className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all font-medium">
                Upload
              </button>
            </div>
          </div>
        </div>}

      {/* Add/Edit Currency Rate Modal */}
      {showAddRateModal && <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">
                {editingRate ? 'Edit Currency Rate' : 'Add Currency Route'}
              </h3>
              <button onClick={() => setShowAddRateModal(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-all">
                <X size={20} />
              </button>
            </div>
            
            <p className="text-sm text-gray-600 mb-6">
              Set your exchange rate for this currency route. Compare with official rates to stay competitive.
            </p>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    From Currency
                  </label>
                  <select value={newRate.fromCurrency} onChange={e => setNewRate({
                ...newRate,
                fromCurrency: e.target.value
              })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="USD">USD - US Dollar</option>
                    <option value="EUR">EUR - Euro</option>
                    <option value="GBP">GBP - British Pound</option>
                    <option value="CAD">CAD - Canadian Dollar</option>
                    <option value="AUD">AUD - Australian Dollar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    To Currency
                  </label>
                  <select value={newRate.toCurrency} onChange={e => setNewRate({
                ...newRate,
                toCurrency: e.target.value
              })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="KES">KES - Kenyan Shilling</option>
                    <option value="NGN">NGN - Nigerian Naira</option>
                    <option value="GHS">GHS - Ghanaian Cedi</option>
                    <option value="ZAR">ZAR - South African Rand</option>
                    <option value="UGX">UGX - Ugandan Shilling</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Base Amount
                </label>
                <div className="flex gap-2">
                  {[1, 10, 100].map(amount => <button key={amount} onClick={() => {
                const officialRate = getOfficialRate(newRate.fromCurrency, newRate.toCurrency);
                const defaultExchange = getDefaultRate(newRate.fromCurrency, newRate.toCurrency, amount);
                setNewRate({
                  ...newRate,
                  baseAmount: amount,
                  exchangeAmount: parseFloat(defaultExchange.toFixed(2))
                });
              }} className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${newRate.baseAmount === amount ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                      {amount}
                    </button>)}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Select the base amount in {newRate.fromCurrency} you want to set the rate for
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Exchange Amount
                </label>
                <div className="relative">
                  <input type="number" value={newRate.exchangeAmount || ''} onChange={e => setNewRate({
                ...newRate,
                exchangeAmount: parseFloat(e.target.value) || 0
              })} placeholder="0.00" step="0.01" className="w-full px-4 py-3 pr-16 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                    {newRate.toCurrency}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  How much {newRate.toCurrency} will the recipient get for {newRate.baseAmount} {newRate.fromCurrency}
                </p>
              </div>

              {newRate.exchangeAmount > 0 && <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-700">Your Rate</p>
                      <p className="text-lg font-bold text-gray-900 mb-1">
                        1 {newRate.fromCurrency} = {(newRate.exchangeAmount / newRate.baseAmount).toFixed(2)} {newRate.toCurrency}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-blue-200">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-700">Official Rate</p>
                        <p className="text-sm font-semibold text-gray-700">
                          1 {newRate.fromCurrency} = {getOfficialRate(newRate.fromCurrency, newRate.toCurrency).toFixed(2)} {newRate.toCurrency}
                        </p>
                      </div>
                    </div>
                    {(() => {
                const officialRate = getOfficialRate(newRate.fromCurrency, newRate.toCurrency);
                const yourRate = newRate.exchangeAmount / newRate.baseAmount;
                const diff = ((yourRate - officialRate) / officialRate * 100).toFixed(2);
                const isHigher = yourRate > officialRate;
                return <div className="flex items-center gap-2 mt-2">
                        <div className={`px-2 py-1 rounded text-xs font-medium ${isHigher ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                          {isHigher ? '+' : ''}{diff}%
                        </div>
                        <span className="text-xs text-gray-600">
                          {isHigher ? 'above' : 'below'} market rate
                        </span>
                        {isHigher && <span className="text-xs text-red-600 font-medium ml-auto">⚠️ Must be below official rate</span>}
                      </div>;
              })()}
                  </div>
                </div>}
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAddRateModal(false)} className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium">
                Cancel
              </button>
              <button onClick={handleSaveRate} className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-medium">
                {editingRate ? 'Update Rate' : 'Add Rate'}
              </button>
            </div>
          </div>
        </div>}

      {/* Add Receiving Account Modal */}
      {showAddReceivingAccount && <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Add Receiving Account</h3>
              <button onClick={() => setShowAddReceivingAccount(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-all">
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              Add your account details for receiving funds from customers.
            </p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country
                </label>
                <input type="text" value={newReceivingAccount.country} onChange={e => setNewReceivingAccount({
              ...newReceivingAccount,
              country: e.target.value
            })} placeholder="e.g., United States" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account Type
                </label>
                <select value={newReceivingAccount.accountType} onChange={e => setNewReceivingAccount({
              ...newReceivingAccount,
              accountType: e.target.value
            })} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                  <option value="">Select type...</option>
                  <option value="Bank Account">Bank Account</option>
                  <option value="Mobile Money">Mobile Money</option>
                  <option value="Fintech">Fintech</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Account Details
                </label>
                <input type="text" value={newReceivingAccount.details} onChange={e => setNewReceivingAccount({
              ...newReceivingAccount,
              details: e.target.value
            })} placeholder="e.g., Chase Bank - Account ending in 1234" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAddReceivingAccount(false)} className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium">
                Cancel
              </button>
              <button onClick={handleAddReceivingAccount} className="flex-1 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all font-medium">
                Add Account
              </button>
            </div>
          </div>
        </div>}

      {/* Add Sending Country Modal */}
      {showAddSendingCountry && <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Add Sending Country</h3>
              <button onClick={() => setShowAddSendingCountry(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-all">
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              Add a country and the payment options you offer for sending money there.
            </p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Country
                </label>
                <input type="text" value={newSendingCountry.country} onChange={e => setNewSendingCountry({
              ...newSendingCountry,
              country: e.target.value
            })} placeholder="e.g., Kenya" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Payment Options
                </label>
                <input type="text" value={newSendingCountry.paymentOptions} onChange={e => setNewSendingCountry({
              ...newSendingCountry,
              paymentOptions: e.target.value
            })} placeholder="e.g., Zelle, Venmo, PayPal, Bank Account" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                <p className="text-xs text-gray-500 mt-2">
                  Separate multiple options with commas
                </p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowAddSendingCountry(false)} className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium">
                Cancel
              </button>
              <button onClick={handleAddSendingCountry} className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all font-medium">
                Add Country
              </button>
            </div>
          </div>
        </div>}
    </div>;
}