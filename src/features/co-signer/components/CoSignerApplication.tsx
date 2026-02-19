"use client";

import * as React from "react";
import { useState, useRef } from "react";
import { ShieldCheck, User, Camera, Mail, Phone, MapPin, Upload, Check, AlertCircle, Loader2, ChevronRight, ChevronLeft, FileText, Video, CheckCircle2, Home, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
export interface CoSignerApplicationProps {
  agentName?: string;
  onComplete?: () => void;
  onBack?: () => void;
}
type CoSignerStep = 'introduction' | 'personal-details' | 'government-id' | 'face-verification' | 'complete';
interface StepInfo {
  number: number;
  title: string;
  description: string;
  icon: any;
}
const STEPS_INFO: Record<CoSignerStep, StepInfo> = {
  'introduction': {
    number: 1,
    title: 'Introduction & Relationship',
    description: 'Tell us about your relationship',
    icon: User
  },
  'personal-details': {
    number: 2,
    title: 'Personal Details',
    description: 'Provide your contact information',
    icon: FileText
  },
  'government-id': {
    number: 3,
    title: 'Government ID',
    description: 'Upload valid identification',
    icon: FileText
  },
  'face-verification': {
    number: 4,
    title: 'Live Face Check',
    description: 'Verify your identity',
    icon: Video
  },
  'complete': {
    number: 5,
    title: 'Complete',
    description: 'Co-signer verification complete',
    icon: CheckCircle2
  }
};
export default function CoSignerApplication({
  agentName = "John Doe",
  onComplete,
  onBack
}: CoSignerApplicationProps) {
  const [currentStep, setCurrentStep] = useState<CoSignerStep>('introduction');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Step 1: Introduction & Relationship
  const [knowsAgent, setKnowsAgent] = useState<boolean | null>(null);
  const [relationship, setRelationship] = useState('');
  const [otherRelationship, setOtherRelationship] = useState('');
  const [financialCrime, setFinancialCrime] = useState<boolean | null>(null);
  const [acceptsTerms, setAcceptsTerms] = useState(false);
  const [showFinancialCrimeConfirm, setShowFinancialCrimeConfirm] = useState(false);

  // Step 2: Personal Details
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [physicalAddress, setPhysicalAddress] = useState('');

  // Step 3: Government ID
  const [idType, setIdType] = useState<'passport' | 'drivers-license' | 'national-id'>('passport');
  const [idFront, setIdFront] = useState<File | null>(null);
  const [idBack, setIdBack] = useState<File | null>(null);

  // Step 4: Face Verification
  const [faceCheckStep, setFaceCheckStep] = useState<'ready' | 'center' | 'left' | 'right' | 'up' | 'down' | 'complete'>('ready');
  const [faceVerified, setFaceVerified] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const totalSteps = 4;
  const relationships = ['Spouse', 'Family Member', 'Co-Worker', 'Partner', 'Friend', 'Other'];

  // Start face verification
  const startFaceVerification = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setFaceCheckStep('center');
    } catch (err) {
      setError('Unable to access camera. Please grant camera permissions.');
    }
  };

  // Face check sequence
  const completeFaceStep = () => {
    const steps: typeof faceCheckStep[] = ['center', 'left', 'right', 'up', 'down', 'complete'];
    const currentIndex = steps.indexOf(faceCheckStep);
    if (currentIndex < steps.length - 1) {
      setTimeout(() => {
        setFaceCheckStep(steps[currentIndex + 1]);
      }, 1500);
    }
    if (faceCheckStep === 'down') {
      setTimeout(() => {
        if (stream) {
          stream.getTracks().forEach(track => track.stop());
        }
        setFaceVerified(true);
        setTimeout(() => setCurrentStep('complete'), 1000);
      }, 2000);
    }
  };
  React.useEffect(() => {
    if (faceCheckStep !== 'ready' && faceCheckStep !== 'complete') {
      completeFaceStep();
    }
  }, [faceCheckStep]);

  // Complete application
  React.useEffect(() => {
    if (currentStep === 'complete') {
      setTimeout(() => {
        onComplete?.();
      }, 3000);
    }
  }, [currentStep]);

  // Validation for each step
  const canProceedFromStep1 = () => {
    return knowsAgent !== null && relationship !== '' && (relationship !== 'Other' || otherRelationship.trim() !== '') && financialCrime !== null && acceptsTerms;
  };
  const canProceedFromStep2 = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return phoneNumber.trim() !== '' && email.trim() !== '' && emailRegex.test(email) && physicalAddress.trim() !== '';
  };
  const canProceedFromStep3 = () => {
    if (idType === 'passport') {
      return idFront !== null;
    }
    return idFront !== null && idBack !== null;
  };
  const handleNextStep = () => {
    if (currentStep === 'introduction' && canProceedFromStep1()) {
      setCurrentStep('personal-details');
    } else if (currentStep === 'personal-details' && canProceedFromStep2()) {
      setCurrentStep('government-id');
    } else if (currentStep === 'government-id' && canProceedFromStep3()) {
      setCurrentStep('face-verification');
    }
  };
  const handlePreviousStep = () => {
    if (currentStep === 'personal-details') {
      setCurrentStep('introduction');
    } else if (currentStep === 'government-id') {
      setCurrentStep('personal-details');
    } else if (currentStep === 'face-verification') {
      setCurrentStep('government-id');
    }
  };
  const stepInfo = STEPS_INFO[currentStep];
  const StepIcon = stepInfo.icon;
  return <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldCheck size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Co-Signer Verification for {agentName}
          </h1>
          <p className="text-gray-600">
            Help verify {agentName} as a trusted PayUpp agent
          </p>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">Progress</span>
            <span className="text-sm font-semibold text-blue-600">
              {stepInfo.number} of {totalSteps}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all duration-500" style={{
            width: `${stepInfo.number / totalSteps * 100}%`
          }} />
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          {/* Step Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8 text-white text-center">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
              <StepIcon size={32} />
            </div>
            <h2 className="text-2xl font-bold mb-2">{stepInfo.title}</h2>
            <p className="text-blue-100">{stepInfo.description}</p>
          </div>

          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {/* Step 1: Introduction & Relationship */}
              {currentStep === 'introduction' && <motion.div key="introduction" initial={{
              opacity: 0,
              x: 20
            }} animate={{
              opacity: 1,
              x: 0
            }} exit={{
              opacity: 0,
              x: -20
            }} className="space-y-6">
                  {/* Do you know the agent? */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Do you know {agentName}? <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-3">
                      <button onClick={() => setKnowsAgent(true)} className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-all ${knowsAgent === true ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-700 hover:border-gray-300'}`}>
                        Yes
                      </button>
                      <button onClick={() => setKnowsAgent(false)} className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-all ${knowsAgent === false ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-700 hover:border-gray-300'}`}>
                        No
                      </button>
                    </div>
                  </div>

                  {/* Relationship */}
                  {knowsAgent && <motion.div initial={{
                opacity: 0,
                height: 0
              }} animate={{
                opacity: 1,
                height: 'auto'
              }} className="space-y-3">
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        How are you related? <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {relationships.map(rel => <button key={rel} onClick={() => setRelationship(rel)} className={`py-3 px-4 rounded-lg border-2 font-medium transition-all ${relationship === rel ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-700 hover:border-gray-300'}`}>
                            {rel}
                          </button>)}
                      </div>

                      {relationship === 'Other' && <motion.div initial={{
                  opacity: 0,
                  height: 0
                }} animate={{
                  opacity: 1,
                  height: 'auto'
                }}>
                          <input type="text" value={otherRelationship} onChange={e => setOtherRelationship(e.target.value)} placeholder="Please specify..." className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </motion.div>}
                    </motion.div>}

                  {/* Financial Crime Question */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Has {agentName} ever been involved in or been found guilty of a financial crime? <span className="text-red-500">*</span>
                    </label>
                    <div className="flex gap-3">
                      <button onClick={() => setShowFinancialCrimeConfirm(true)} className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-all ${financialCrime === true ? 'border-red-600 bg-red-50 text-red-700' : 'border-gray-200 text-gray-700 hover:border-gray-300'}`}>
                        Yes
                      </button>
                      <button onClick={() => setFinancialCrime(false)} className={`flex-1 py-3 px-4 rounded-lg border-2 font-medium transition-all ${financialCrime === false ? 'border-green-600 bg-green-50 text-green-700' : 'border-gray-200 text-gray-700 hover:border-gray-300'}`}>
                        No
                      </button>
                    </div>
                  </div>

                  {/* Terms Acceptance */}
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                    <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                      <ShieldCheck size={20} />
                      Co-Signer Responsibility
                    </h4>
                    <p className="text-sm text-blue-800 mb-4 leading-relaxed">
                      As a co-signer, you accept liability and responsibility to complete transactions if {agentName} is unavailable after receiving user funds. This is a serious commitment to ensure PayUpp users are protected.
                    </p>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" checked={acceptsTerms} onChange={e => setAcceptsTerms(e.target.checked)} className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 mt-0.5" />
                      <span className="text-sm text-blue-900">
                        <strong>I accept to be a co-signer for {agentName}</strong> and understand the liability and responsibility involved.
                      </span>
                    </label>
                  </div>

                  {error && <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-2">
                      <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />
                      <p className="text-sm text-red-800">{error}</p>
                    </div>}
                </motion.div>}

              {/* Step 2: Personal Details */}
              {currentStep === 'personal-details' && <motion.div key="personal-details" initial={{
              opacity: 0,
              x: 20
            }} animate={{
              opacity: 1,
              x: 0
            }} exit={{
              opacity: 0,
              x: -20
            }} className="space-y-6">
                  {/* Phone Number */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Phone size={18} className="text-gray-400" />
                      </div>
                      <input type="tel" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} placeholder="+1 (555) 123-4567" className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail size={18} className="text-gray-400" />
                      </div>
                      <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                  </div>

                  {/* Physical Address */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Physical Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute top-3 left-0 pl-4 flex items-start pointer-events-none">
                        <MapPin size={18} className="text-gray-400" />
                      </div>
                      <textarea value={physicalAddress} onChange={e => setPhysicalAddress(e.target.value)} placeholder="123 Main Street, Apt 4B, New York, NY 10001" rows={3} className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                  </div>

                  {error && <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-2">
                      <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />
                      <p className="text-sm text-red-800">{error}</p>
                    </div>}
                </motion.div>}

              {/* Step 3: Government ID */}
              {currentStep === 'government-id' && <motion.div key="government-id" initial={{
              opacity: 0,
              x: 20
            }} animate={{
              opacity: 1,
              x: 0
            }} exit={{
              opacity: 0,
              x: -20
            }} className="space-y-6">
                  {/* ID Type Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-3">
                      ID Type <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      <button onClick={() => setIdType('passport')} className={`px-4 py-3 rounded-xl border-2 text-sm font-semibold transition-all ${idType === 'passport' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'}`}>
                        Passport
                      </button>
                      <button onClick={() => setIdType('drivers-license')} className={`px-4 py-3 rounded-xl border-2 text-sm font-semibold transition-all ${idType === 'drivers-license' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'}`}>
                        Driver's License
                      </button>
                      <button onClick={() => setIdType('national-id')} className={`px-4 py-3 rounded-xl border-2 text-sm font-semibold transition-all ${idType === 'national-id' ? 'border-blue-600 bg-blue-50 text-blue-600' : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'}`}>
                        National ID
                      </button>
                    </div>
                  </div>

                  {/* File Upload Section */}
                  <div className="space-y-4">
                    {/* Front of ID */}
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-2">
                        Front of ID <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input type="file" accept="image/*" onChange={e => setIdFront(e.target.files?.[0] || null)} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                      </div>
                      {idFront && <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                          <Check size={16} /> {idFront.name}
                        </p>}
                    </div>

                    {/* Back of ID (only for Driver's License and National ID) */}
                    {idType !== 'passport' && <div>
                        <label className="block text-sm font-medium text-gray-900 mb-2">
                          Back of ID <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input type="file" accept="image/*" onChange={e => setIdBack(e.target.files?.[0] || null)} className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                        </div>
                        {idBack && <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                            <Check size={16} /> {idBack.name}
                          </p>}
                      </div>}
                  </div>

                  {/* Info Note */}
                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <p className="text-sm text-blue-800">
                      <strong>Note:</strong> Please ensure your ID is clear, readable, and not expired. All information must be visible.
                    </p>
                  </div>

                  {error && <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-2">
                      <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />
                      <p className="text-sm text-red-800">{error}</p>
                    </div>}
                </motion.div>}

              {/* Step 3: Face Verification */}
              {currentStep === 'face-verification' && <motion.div key="face-verification" initial={{
              opacity: 0,
              x: 20
            }} animate={{
              opacity: 1,
              x: 0
            }} exit={{
              opacity: 0,
              x: -20
            }} className="text-center">
                  {faceCheckStep === 'ready' ? <>
                      <p className="text-gray-600 mb-6">
                        We'll guide you through a quick face verification to confirm your identity.
                      </p>
                      <div className="bg-blue-50 rounded-xl p-6 mb-6">
                        <ul className="text-left space-y-2 text-sm text-gray-700">
                          <li className="flex items-start gap-2">
                            <Check size={18} className="text-blue-600 shrink-0 mt-0.5" />
                            <span>Make sure you're in a well-lit area</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Check size={18} className="text-blue-600 shrink-0 mt-0.5" />
                            <span>Remove glasses and face coverings</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <Check size={18} className="text-blue-600 shrink-0 mt-0.5" />
                            <span>Follow the on-screen instructions</span>
                          </li>
                        </ul>
                      </div>
                      <button onClick={startFaceVerification} className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 flex items-center justify-center gap-2">
                        <Camera size={18} />
                        <span>Start Face Verification</span>
                      </button>
                    </> : faceCheckStep === 'complete' ? <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                      <CheckCircle2 size={48} className="text-green-600 mx-auto mb-3" />
                      <p className="text-green-800 font-medium text-lg">Face verified successfully!</p>
                    </div> : <>
                      <div className="bg-gray-900 rounded-xl overflow-hidden mb-6 relative">
                        <video ref={videoRef} autoPlay playsInline muted className="w-full h-80 object-cover" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-white text-center bg-black/50 px-6 py-3 rounded-lg">
                            <p className="text-xl font-bold mb-1">
                              {faceCheckStep === 'center' && 'Look at the camera'}
                              {faceCheckStep === 'left' && 'Turn your head LEFT'}
                              {faceCheckStep === 'right' && 'Turn your head RIGHT'}
                              {faceCheckStep === 'up' && 'Look UP'}
                              {faceCheckStep === 'down' && 'Look DOWN'}
                            </p>
                            <Loader2 size={24} className="animate-spin mx-auto mt-2" />
                          </div>
                        </div>
                      </div>
                    </>}

                  {error && <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2">
                      <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />
                      <p className="text-sm text-red-800">{error}</p>
                    </div>}
                </motion.div>}

              {/* Step 4: Complete */}
              {currentStep === 'complete' && <motion.div key="complete" initial={{
              opacity: 0,
              scale: 0.9
            }} animate={{
              opacity: 1,
              scale: 1
            }} className="text-center py-8">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={56} className="text-green-600" />
                  </div>

                  <h3 className="text-3xl font-bold text-gray-900 mb-3">
                    Thank You!
                  </h3>
                  <p className="text-lg text-gray-600 mb-8">
                    Thank you for accepting to be a co-signer for {agentName}
                  </p>

                  <div className="bg-blue-50 rounded-xl p-6 text-left">
                    <h4 className="font-semibold text-blue-900 mb-3">Your Responsibility as Co-Signer:</h4>
                    <ul className="space-y-2 text-sm text-blue-800">
                      <li className="flex items-start gap-2">
                        <Check size={16} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>You will step in if {agentName} is unavailable to complete a transaction</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check size={16} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>You accept liability for transactions if {agentName} has received user funds</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check size={16} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>You help ensure PayUpp users are protected and transactions are completed</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-6 text-sm text-gray-500">
                    Redirecting you back...
                  </div>
                </motion.div>}
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          {currentStep !== 'complete' && <div className="px-6 sm:px-8 pb-6 sm:pb-8 flex gap-3">
              {currentStep !== 'introduction' && currentStep !== 'face-verification' && <button onClick={handlePreviousStep} className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium flex items-center gap-2">
                  <ChevronLeft size={18} />
                  <span>Back</span>
                </button>}

              {currentStep === 'introduction' && <button onClick={onBack} className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  Cancel
                </button>}

              {currentStep !== 'face-verification' && <button onClick={handleNextStep} disabled={currentStep === 'introduction' && !canProceedFromStep1() || currentStep === 'personal-details' && !canProceedFromStep2() || currentStep === 'government-id' && !canProceedFromStep3()} className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${currentStep === 'introduction' && canProceedFromStep1() || currentStep === 'personal-details' && canProceedFromStep2() || currentStep === 'government-id' && canProceedFromStep3() ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 shadow-lg' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                  <span>Continue</span>
                  <ChevronRight size={18} />
                </button>}
            </div>}
        </div>

        {/* Back Button (outside card) */}
        {currentStep !== 'complete' && onBack && <button onClick={onBack} className="mt-6 text-gray-600 hover:text-gray-900 font-medium text-sm flex items-center gap-2 mx-auto">
            <ChevronLeft size={18} />
            <span>Back to Home</span>
          </button>}

        {/* Financial Crime Confirmation Modal */}
        <AnimatePresence>
          {showFinancialCrimeConfirm && <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowFinancialCrimeConfirm(false)}>
              <motion.div initial={{
            scale: 0.95,
            opacity: 0
          }} animate={{
            scale: 1,
            opacity: 1
          }} exit={{
            scale: 0.95,
            opacity: 0
          }} onClick={e => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center shrink-0">
                    <AlertCircle size={24} className="text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Confirm Financial Crime
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Do you want to confirm that {agentName} has been involved in or been found guilty of a financial crime?
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => {
                setFinancialCrime(null);
                setShowFinancialCrimeConfirm(false);
              }} className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap">
                    No - I made a mistake
                  </button>
                  <button onClick={() => {
                setFinancialCrime(true);
                setShowFinancialCrimeConfirm(false);
              }} className="flex-1 py-3 px-4 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap">
                    Yes - I am sure
                  </button>
                </div>
              </motion.div>
            </motion.div>}
        </AnimatePresence>
      </div>
    </div>;
}