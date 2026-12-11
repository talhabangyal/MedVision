"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  X,
  CheckCircle2,
  Clock,
  User,
  Mail,
  Phone,
  CreditCard,
  Building,
  QrCode,
  Upload,
  Download,
  Send,
  ArrowRight,
  ArrowLeft,
  FileText,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { VerificationCodeInput } from "@/components/auth/VerificationCodeInput";

export interface DoctorOption {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  fee: number;
  avatar: string;
  slots: string[];
}

export const medicalDoctors: DoctorOption[] = [
  {
    id: "dr-vance",
    name: "Dr. Elena Vance, MD, PhD",
    specialty: "Neuroradiology & MRI Diagnostics",
    hospital: "Cambridge Clinical Imaging",
    fee: 42000,
    avatar:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=140&h=140",
    slots: [
      "Tomorrow, 09:30 AM",
      "Tomorrow, 02:00 PM",
      "Wednesday, 11:00 AM",
      "Wednesday, 04:30 PM",
      "Friday, 10:00 AM",
    ],
  },
  {
    id: "prof-thorne",
    name: "Prof. Marcus Thorne",
    specialty: "Computational Pathology & 3D Imaging",
    hospital: "Oxford Medical Science",
    fee: 50000,
    avatar:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=140&h=140",
    slots: [
      "Tomorrow, 10:30 AM",
      "Tomorrow, 03:30 PM",
      "Thursday, 09:00 AM",
      "Thursday, 01:00 PM",
    ],
  },
  {
    id: "dr-mitchell",
    name: "Dr. Sarah Mitchell, MD",
    specialty: "Chief of Diagnostic Radiology",
    hospital: "Johns Hopkins Hospital",
    fee: 56000,
    avatar:
      "https://images.unsplash.com/photo-1594824813501-48358488e0f6?auto=format&fit=crop&q=80&w=140&h=140",
    slots: [
      "Wednesday, 08:30 AM",
      "Wednesday, 01:30 PM",
      "Thursday, 11:00 AM",
      "Friday, 03:00 PM",
    ],
  },
  {
    id: "dr-hayes",
    name: "Dr. Jonathan Hayes, MD, CISSP",
    specialty: "Chief Medical Information Officer",
    hospital: "Boston Health",
    fee: 45000,
    avatar:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=140&h=140",
    slots: [
      "Tomorrow, 01:00 PM",
      "Thursday, 10:00 AM",
      "Friday, 02:30 PM",
      "Friday, 05:00 PM",
    ],
  },
];

interface BookDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookDemoModal({ isOpen, onClose }: BookDemoModalProps) {
  // Step 1: User & Booking Info
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [selectedDoctorId, setSelectedDoctorId] = useState(medicalDoctors[0].id);
  const [selectedTiming, setSelectedTiming] = useState(medicalDoctors[0].slots[0]);

  // Step 2: 6-Box Alphanumeric Code Verification
  const [verificationCode, setVerificationCode] = useState("");
  const [countdown, setCountdown] = useState(30);

  // Step 3: Payment & Proof
  const [paymentMethod, setPaymentMethod] = useState<"bank" | "paypro" | "qr">("bank");
  const [uploadedProofName, setUploadedProofName] = useState<string | null>(null);

  // Navigation & UI States
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailSentNotice, setEmailSentNotice] = useState(false);
  const [invoiceId, setInvoiceId] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedDoctor =
    medicalDoctors.find((d) => d.id === selectedDoctorId) || medicalDoctors[0];

  // Auto-switch timing if doctor changes
  const handleDoctorChange = (doctorId: string) => {
    setSelectedDoctorId(doctorId);
    const doc = medicalDoctors.find((d) => d.id === doctorId);
    if (doc && doc.slots.length > 0) {
      setSelectedTiming(doc.slots[0]);
    }
  };

  // Generate unique invoice ID once reaching Step 4
  useEffect(() => {
    if (currentStep === 4 && !invoiceId) {
      const timer = setTimeout(() => {
        const rand = Math.floor(1000 + Math.random() * 9000);
        setInvoiceId(`MEDV-DEMO-2026-${rand}`);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [currentStep, invoiceId]);

  // Handle countdown for verification code in Step 2
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (currentStep === 2 && countdown > 0) {
      timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [currentStep, countdown]);

  // Prevent background scroll when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Validation: Step 1 -> Step 2
  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!firstName.trim()) {
      setErrorMessage("Please enter your first name.");
      return;
    }
    if (!lastName.trim()) {
      setErrorMessage("Please enter your last name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMessage("Please enter a valid institutional or personal email.");
      return;
    }
    if (!mobile.trim() || mobile.length < 7) {
      setErrorMessage("Please enter a valid contact mobile number.");
      return;
    }
    if (!selectedTiming) {
      setErrorMessage("Please select a consultation timing slot.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setCountdown(30);
      setVerificationCode("");
      setCurrentStep(2);
    }, 300);
  };

  // Validation: Step 2 -> Step 3
  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (verificationCode.length < 6) {
      setErrorMessage("Please enter the complete 6-character code sent to your email.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setCurrentStep(3);
    }, 300);
  };

  // Handle Receipt Upload in Step 3
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedProofName(file.name);
    }
  };

  // Validation: Step 3 -> Step 4
  const handleStep3Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!uploadedProofName && paymentMethod === "bank") {
      setErrorMessage("Please upload your bank transfer payment receipt / screenshot.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setCurrentStep(4);
    }, 300);
  };

  // Invoice Actions
  const handleDownloadInvoice = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleSendInvoiceEmail = () => {
    setEmailSentNotice(true);
    setTimeout(() => setEmailSentNotice(false), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Deep Apple Liquid Glass Backdrop */}
      <div
        className="fixed inset-0 bg-[#101815]/45 backdrop-blur-xl transition-opacity"
        onClick={onClose}
      />

      {/* Main Apple Liquid Glass Modal Shell */}
      <div className="liquid-glass-shell relative w-full max-w-2xl rounded-[32px] sm:rounded-[40px] overflow-hidden z-10 my-auto text-[#373435] animate-glass-fade-up">
        {/* Top Specular Edge Reflection */}
        <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent" />

        {/* Ambient Top Glow */}
        <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#009966]/12 to-transparent pointer-events-none" />

        {/* Modal Top Header Bar */}
        <div className="relative flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#009966]/12 border border-[#009966]/20 text-[#009966] flex items-center justify-center font-bold shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-[#373435]">
                {currentStep === 1 && "Book a Clinical Demo"}
                {currentStep === 2 && "Email Verification"}
                {currentStep === 3 && "Payment Method & Pricing"}
                {currentStep === 4 && "Demo Booking Confirmed!"}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Step {currentStep} of 4 • MedVision AI Specialist Consultation
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="liquid-btn-glass w-9 h-9 rounded-full text-slate-600 hover:text-[#373435] flex items-center justify-center cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Segmented Step Indicator Pills */}
        <div className="px-6 sm:px-8 pt-3.5 pb-1 flex items-center gap-2">
          {[1, 2, 3, 4].map((stepNum) => (
            <div
              key={stepNum}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                currentStep >= stepNum
                  ? "bg-gradient-to-r from-[#00A870] to-[#009966] shadow-[0_0_10px_rgba(0,153,102,0.35)]"
                  : "bg-slate-900/10"
              }`}
            />
          ))}
        </div>

        {/* Step Content Bodies */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {/* STEP 1: FORM (User Info, Doctor Select, Available Timing, Pricing) */}
          {currentStep === 1 && (
            <form onSubmit={handleStep1Submit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* First Name */}
                <div className="space-y-1 text-left">
                  <label className="text-xs font-bold text-[#373435] px-1">
                    First Name <span className="text-[#ED3237]">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <User className="absolute left-3.5 w-4 h-4 text-slate-500 pointer-events-none z-10" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alexander"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="liquid-glass-input w-full text-xs sm:text-sm rounded-full py-3 pl-10 pr-4 text-[#373435] placeholder:text-slate-400"
                    />
                  </div>
                </div>

                {/* Last Name */}
                <div className="space-y-1 text-left">
                  <label className="text-xs font-bold text-[#373435] px-1">
                    Last Name <span className="text-[#ED3237]">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <User className="absolute left-3.5 w-4 h-4 text-slate-500 pointer-events-none z-10" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Reed"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="liquid-glass-input w-full text-xs sm:text-sm rounded-full py-3 pl-10 pr-4 text-[#373435] placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </div>

              {/* Email & Mobile Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1 text-left">
                  <label className="text-xs font-bold text-[#373435] px-1">
                    Institutional Email <span className="text-[#ED3237]">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="absolute left-3.5 w-4 h-4 text-slate-500 pointer-events-none z-10" />
                    <input
                      type="email"
                      required
                      placeholder="doctor@hospital.org"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="liquid-glass-input w-full text-xs sm:text-sm rounded-full py-3 pl-10 pr-4 text-[#373435] placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div className="space-y-1 text-left">
                  <label className="text-xs font-bold text-[#373435] px-1">
                    Mobile Number <span className="text-[#ED3237]">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <Phone className="absolute left-3.5 w-4 h-4 text-slate-500 pointer-events-none z-10" />
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 019-2834"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className="liquid-glass-input w-full text-xs sm:text-sm rounded-full py-3 pl-10 pr-4 text-[#373435] placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </div>

              {/* Dropdown List of Medical Doctors */}
              <div className="space-y-1.5 text-left pt-1">
                <label className="text-xs font-bold text-[#373435] px-1">
                  Select Attending Medical Doctor / Specialist{" "}
                  <span className="text-[#ED3237]">*</span>
                </label>
                <div className="relative">
                  <select
                    value={selectedDoctorId}
                    onChange={(e) => handleDoctorChange(e.target.value)}
                    className="liquid-glass-input w-full text-xs sm:text-sm rounded-2xl py-3.5 pl-4 pr-10 font-semibold text-[#373435] cursor-pointer"
                  >
                    {medicalDoctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} — {doc.specialty} (PKR {doc.fee.toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Selected Doctor Summary Glass Card */}
              <div className="liquid-glass-card p-3.5 rounded-2xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Image
                    src={selectedDoctor.avatar}
                    alt={selectedDoctor.name}
                    width={48}
                    height={48}
                    unoptimized
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#009966] shadow-sm"
                  />
                  <div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#373435]">
                      {selectedDoctor.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-medium">
                      {selectedDoctor.hospital}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Session Fee
                  </span>
                  <p className="text-base sm:text-lg font-black text-[#009966]">
                    PKR {selectedDoctor.fee.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Select Available Timing for Selected Doctor */}
              <div className="space-y-1.5 text-left pt-1">
                <label className="text-xs font-bold text-[#373435] flex items-center justify-between px-1">
                  <span>Available Consultation Slots for {selectedDoctor.name.split(",")[0]}</span>
                  <span className="text-[11px] text-[#009966] font-semibold flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Real-time Calendar</span>
                  </span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {selectedDoctor.slots.map((slot) => {
                    const isSelected = selectedTiming === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTiming(slot)}
                        className={`py-2.5 px-3.5 rounded-xl text-xs font-bold transition-all text-left flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? "liquid-btn-emerald"
                            : "liquid-btn-glass text-slate-700 hover:text-[#009966]"
                        }`}
                      >
                        <span className="truncate relative z-10">{slot}</span>
                        {isSelected && <CheckCircle2 className="w-3.5 h-3.5 shrink-0 relative z-10" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pricing Display Summary Box */}
              <div className="p-3.5 rounded-2xl bg-[#009966]/10 backdrop-blur-md border border-[#009966]/20 flex items-center justify-between text-xs shadow-[inset_0_1px_1px_rgba(255,255,255,0.7)]">
                <div className="flex items-center gap-2 text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-[#009966]" />
                  <span>
                    Consultation &amp; 3D PACS Demo Fee:{" "}
                    <strong className="text-slate-900">PKR {selectedDoctor.fee.toLocaleString()}</strong>
                  </span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#009966] bg-white/80 px-2.5 py-0.5 rounded-full border border-[#009966]/25">
                  Guaranteed Slot
                </span>
              </div>

              {errorMessage && (
                <p className="text-xs text-[#ED3237] bg-rose-50/85 backdrop-blur-md border border-[#ED3237]/25 rounded-2xl p-2.5 text-center font-medium">
                  {errorMessage}
                </p>
              )}

              {/* Next Step Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="liquid-btn-emerald w-full py-3.5 px-6 rounded-full text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span>{isLoading ? "Verifying..." : "Next: Verify Email Code"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: 6-DIGIT/CHARACTER CODE INPUT */}
          {currentStep === 2 && (
            <form onSubmit={handleStep2Submit} className="space-y-6 text-center py-2">
              <div className="space-y-1.5">
                <div className="w-12 h-12 rounded-full bg-[#009966]/15 border border-[#009966]/25 text-[#009966] mx-auto flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-[#373435]">Enter 6-Character Code</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  We have dispatched an alphanumeric verification code to{" "}
                  <strong className="text-slate-800">{email}</strong>. Please enter the code below
                  to proceed.
                </p>
              </div>

              {/* 6-box input supporting digits and uppercase characters */}
              <div className="py-2">
                <VerificationCodeInput
                  length={6}
                  value={verificationCode}
                  onChange={setVerificationCode}
                />
                <p className="text-[11px] text-slate-400 mt-2">
                  Supports alphanumeric characters (letters A-Z and digits 0-9)
                </p>
              </div>

              {/* Resend Countdown */}
              <div className="text-xs text-slate-500">
                {countdown > 0 ? (
                  <span>Resend code in {countdown}s</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setCountdown(30)}
                    className="text-[#009966] font-bold hover:underline cursor-pointer"
                  >
                    Resend Verification Code
                  </button>
                )}
              </div>

              {/* Pricing Pill in Step 2 */}
              <div className="liquid-glass-card p-3.5 rounded-2xl text-xs text-slate-600 flex items-center justify-between">
                <span>Selected: {selectedDoctor.name.split(",")[0]}</span>
                <span className="font-extrabold text-[#009966]">PKR {selectedDoctor.fee.toLocaleString()}</span>
              </div>

              {errorMessage && (
                <p className="text-xs text-[#ED3237] bg-rose-50/85 backdrop-blur-md border border-[#ED3237]/25 rounded-2xl p-2.5 text-center font-medium">
                  {errorMessage}
                </p>
              )}

              {/* Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="liquid-btn-glass w-1/3 py-3 px-4 rounded-full text-xs font-semibold text-slate-600 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 inline mr-1" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={isLoading || verificationCode.length < 6}
                  className="liquid-btn-emerald w-2/3 py-3.5 px-6 rounded-full text-xs font-bold flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span>{isLoading ? "Validating..." : "Verify & Continue"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: PRICING & PAYMENT SELECTION + PROOF UPLOAD */}
          {currentStep === 3 && (
            <form onSubmit={handleStep3Submit} className="space-y-5">
              {/* Pricing Breakdown Glass Card */}
              <div className="liquid-glass-card p-4 rounded-2xl space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Specialist Consultation ({selectedDoctor.name.split(",")[0]})</span>
                  <span className="font-semibold text-slate-800">PKR {selectedDoctor.fee.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Volumetric PACS 3D Sandbox Setup</span>
                  <span className="font-semibold text-[#009966]">FREE (PKR 0)</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Scheduled Time</span>
                  <span className="font-semibold text-slate-800">{selectedTiming}</span>
                </div>
                <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-sm">
                  <span className="font-black text-[#373435]">Total Payable Amount</span>
                  <span className="text-xl font-black text-[#009966]">
                    PKR {selectedDoctor.fee.toLocaleString()}.00
                  </span>
                </div>
              </div>

              {/* Payment Method Selection: Bank Transfer, PayPro, QR Transfer */}
              <div className="space-y-2 text-left">
                <label className="text-xs font-bold text-[#373435] px-1">
                  Select Payment Method <span className="text-[#ED3237]">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {/* Bank Transfer */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("bank")}
                    className={`p-3 rounded-2xl text-center transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                      paymentMethod === "bank"
                        ? "bg-[#009966]/12 border border-[#009966] text-[#009966] shadow-[0_4px_14px_rgba(0,153,102,0.14),_inset_0_1px_1px_rgba(255,255,255,0.9)] font-bold"
                        : "liquid-btn-glass text-slate-700"
                    }`}
                  >
                    <Building className="w-5 h-5" />
                    <span className="text-xs">Bank Transfer</span>
                  </button>

                  {/* PayPro Payment */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("paypro")}
                    className={`p-3 rounded-2xl text-center transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                      paymentMethod === "paypro"
                        ? "bg-[#009966]/12 border border-[#009966] text-[#009966] shadow-[0_4px_14px_rgba(0,153,102,0.14),_inset_0_1px_1px_rgba(255,255,255,0.9)] font-bold"
                        : "liquid-btn-glass text-slate-700"
                    }`}
                  >
                    <CreditCard className="w-5 h-5" />
                    <span className="text-xs">PayPro Gateway</span>
                  </button>

                  {/* QR Transfer */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("qr")}
                    className={`p-3 rounded-2xl text-center transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                      paymentMethod === "qr"
                        ? "bg-[#009966]/12 border border-[#009966] text-[#009966] shadow-[0_4px_14px_rgba(0,153,102,0.14),_inset_0_1px_1px_rgba(255,255,255,0.9)] font-bold"
                        : "liquid-btn-glass text-slate-700"
                    }`}
                  >
                    <QrCode className="w-5 h-5" />
                    <span className="text-xs">QR Transfer</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Payment Details display */}
              {paymentMethod === "bank" && (
                <div className="liquid-glass-card p-4 rounded-2xl text-xs space-y-1.5 text-left">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Bank Name:</span>
                    <strong className="text-slate-800">Standard Chartered / Healthcare Bank</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Account Title:</span>
                    <strong className="text-slate-800">MedVision AI Inc. Clinical Escrow</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">IBAN / Account:</span>
                    <strong className="text-[#009966]">US64 SVBK 0001 2345 6789 0123</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Swift / BIC Code:</span>
                    <strong className="text-slate-800">SVBKUS33XXX</strong>
                  </div>
                </div>
              )}

              {paymentMethod === "paypro" && (
                <div className="liquid-glass-card p-4 rounded-2xl text-xs space-y-2 text-left">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">PayPro Invoice ID:</span>
                    <strong className="text-[#009966]">PPRO-MEDV-88219</strong>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Supports Master, Visa, UnionPay, or 1BILL institutional health cards.
                  </p>
                </div>
              )}

              {paymentMethod === "qr" && (
                <div className="liquid-glass-card p-4 rounded-2xl flex items-center gap-4 text-left">
                  <div className="w-24 h-24 rounded-xl bg-[#252324] p-2 text-white flex items-center justify-center shrink-0">
                    <QrCode className="w-20 h-20 text-white" />
                  </div>
                  <div className="space-y-1 text-xs">
                    <p className="font-extrabold text-[#373435]">Scan with any Banking App</p>
                    <p className="text-[11px] text-slate-500">
                      Scan the clinical QR code to complete transfer of{" "}
                      <strong className="text-[#009966]">PKR {selectedDoctor.fee.toLocaleString()}</strong> directly.
                    </p>
                  </div>
                </div>
              )}

              {/* Upload Proof / Receipt Option */}
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-bold text-[#373435] flex items-center justify-between px-1">
                  <span>Upload Payment Receipt / Screenshot</span>
                  {paymentMethod === "bank" && (
                    <span className="text-[#ED3237] text-[10px]">* Required for Bank Transfer</span>
                  )}
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="liquid-glass-card border-2 border-dashed border-slate-300/90 hover:border-[#009966] p-4 rounded-2xl text-center cursor-pointer transition-colors"
                >
                  {uploadedProofName ? (
                    <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#009966]">
                      <FileText className="w-4 h-4" />
                      <span>{uploadedProofName}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedProofName(null);
                        }}
                        className="text-[#ED3237] text-xs hover:underline ml-2"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1 text-slate-500">
                      <Upload className="w-6 h-6 mx-auto text-[#009966]" />
                      <p className="text-xs font-semibold text-slate-700">
                        Click to upload payment receipt or drag &amp; drop
                      </p>
                      <p className="text-[10px] text-slate-400">PNG, JPG, PDF up to 10MB</p>
                    </div>
                  )}
                </div>
              </div>

              {errorMessage && (
                <p className="text-xs text-[#ED3237] bg-rose-50/85 backdrop-blur-md border border-[#ED3237]/25 rounded-2xl p-2.5 text-center font-medium">
                  {errorMessage}
                </p>
              )}

              {/* Buttons */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="liquid-btn-glass w-1/3 py-3.5 px-4 rounded-full text-xs font-semibold text-slate-600 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 inline mr-1" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="liquid-btn-emerald w-2/3 py-3.5 px-6 rounded-full text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span>{isLoading ? "Generating Invoice..." : "Confirm & Get Invoice"}</span>
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: INVOICE GENERATION & DOWNLOAD / EMAIL */}
          {currentStep === 4 && (
            <div className="space-y-6 text-center py-2">
              <div className="w-14 h-14 rounded-full bg-[#009966]/15 border border-[#009966]/25 text-[#009966] mx-auto flex items-center justify-center ring-8 ring-[#009966]/10">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h3 className="text-xl font-black text-[#373435]">Booking &amp; Demo Confirmed!</h3>
                <p className="text-xs text-slate-500">
                  Your appointment with {selectedDoctor.name} has been booked.
                </p>
              </div>

              {/* Formatted Invoice Preview Card */}
              <div className="liquid-glass-card p-5 rounded-3xl text-left space-y-4 print:p-0">
                {/* Invoice Top Bar */}
                <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Official Invoice
                    </span>
                    <h4 className="text-xs sm:text-sm font-black text-[#373435]">{invoiceId}</h4>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#009966]/12 text-[#009966] border border-[#009966]/25">
                    PAID / CONFIRMED
                  </span>
                </div>

                {/* Patient & Doctor Details */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Clinician</span>
                    <p className="font-extrabold text-[#373435]">
                      {firstName} {lastName}
                    </p>
                    <p className="text-slate-500">{email}</p>
                    <p className="text-slate-500">{mobile}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Consultant</span>
                    <p className="font-extrabold text-[#373435]">{selectedDoctor.name}</p>
                    <p className="text-slate-500">{selectedDoctor.hospital}</p>
                    <p className="text-[#009966] font-semibold">{selectedTiming}</p>
                  </div>
                </div>

                {/* Line Items */}
                <div className="border-t border-slate-200/70 pt-3 space-y-1 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Clinical 3D Demo &amp; Volumetric Consultation</span>
                    <span>PKR {selectedDoctor.fee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>DICOM Cloud Sandbox Workspace</span>
                    <span className="text-[#009966] font-semibold">PKR 0</span>
                  </div>
                  <div className="flex justify-between text-slate-400 text-[11px]">
                    <span>Payment Mode:</span>
                    <span className="capitalize text-slate-600">
                      {paymentMethod === "bank"
                        ? "Bank Wire Transfer"
                        : paymentMethod === "paypro"
                        ? "PayPro Gateway"
                        : "Instant QR Transfer"}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-[#373435] pt-2 border-t border-slate-200/70">
                    <span>Total Paid</span>
                    <span className="text-base text-[#009966]">PKR {selectedDoctor.fee.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {emailSentNotice && (
                <div className="p-2.5 rounded-2xl bg-[#009966]/10 backdrop-blur-md border border-[#009966]/30 text-xs font-bold text-[#009966] animate-glass-fade-up">
                  ✓ Invoice successfully sent to {email}!
                </div>
              )}

              {/* Action Buttons: Download PDF & Get on Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleDownloadInvoice}
                  className="liquid-btn-glass py-3 px-5 rounded-full text-xs font-bold text-[#373435] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#009966]" />
                  <span>Download Invoice (PDF)</span>
                </button>

                <button
                  type="button"
                  onClick={handleSendInvoiceEmail}
                  className="liquid-btn-emerald py-3 px-5 rounded-full text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    <span>Send Invoice to Email</span>
                  </span>
                </button>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-bold text-slate-500 hover:text-slate-800 underline cursor-pointer"
                >
                  Finished &amp; Close Window
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
