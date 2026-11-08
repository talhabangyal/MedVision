"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Mail, Lock, CheckCircle2, ArrowLeft, RefreshCw, KeyRound } from "lucide-react";
import {
  AuthLayout,
  AuthInput,
  AuthButton,
  VerificationCodeInput,
} from "@/components/auth";

export default function ForgotPasswordPage() {
  // Steps: 1 = Enter Email, 2 = 6-Box Alphanumeric Code, 3 = New Password, 4 = Success
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // UI State
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Timer for step 2 code resend
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (step === 2 && countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    } else if (countdown === 0) {
      setCanResend(true);
    }
    return () => clearTimeout(timer);
  }, [step, countdown]);

  // Step 1: Send verification email
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !email.includes("@")) {
      setErrorMessage("Please enter a valid institutional email address.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setCountdown(30);
      setCanResend(false);
      setStep(2);
    }, 900);
  };

  // Step 2: Verify 6-box alphanumeric code
  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (code.length < 6) {
      setErrorMessage("Please enter all 6 characters of the security code.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(3);
    }, 800);
  };

  // Resend code handler
  const handleResendCode = () => {
    if (!canResend) return;
    setCanResend(false);
    setCountdown(30);
    setCode("");
    alert(`A new 6-character code has been dispatched to ${email}`);
  };

  // Step 3: Set new password
  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (newPassword.length < 8) {
      setErrorMessage("Password must be at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please verify.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(4);
    }, 1000);
  };

  return (
    <AuthLayout
      title={
        step === 1
          ? "Reset Password"
          : step === 2
          ? "Security Code"
          : step === 3
          ? "New Password"
          : "Password Reset"
      }
      subtitle={
        step === 1
          ? "Step 1 of 3: Enter your registered clinical email to receive a verification code"
          : step === 2
          ? "Step 2 of 3: Enter the 6-character code sent to your email"
          : step === 3
          ? "Step 3 of 3: Create a new secure password for your clinical account"
          : "Your account credentials have been successfully updated"
      }
      quote={{
        text: "Ensuring HIPAA-compliant security while allowing rapid emergency access is critical in healthcare imaging. MedVision's authentication protects patient diagnostic archives seamlessly.",
        author: "Dr. Jonathan Hayes, CISSP",
        role: "Chief Medical Information Officer, Boston Health",
        avatarUrl:
          "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=160&h=160",
      }}
    >
      {/* Step Indicators */}
      {step < 4 && (
        <div className="flex items-center justify-center gap-2 mb-6">
          <div
            className={`h-1.5 rounded-full transition-all duration-300 ${
              step >= 1
                ? "w-8 bg-[#009966] shadow-[0_0_8px_rgba(0,153,102,0.45)]"
                : "w-4 bg-slate-300/70"
            }`}
          />
          <div
            className={`h-1.5 rounded-full transition-all duration-300 ${
              step >= 2
                ? "w-8 bg-[#009966] shadow-[0_0_8px_rgba(0,153,102,0.45)]"
                : "w-4 bg-slate-300/70"
            }`}
          />
          <div
            className={`h-1.5 rounded-full transition-all duration-300 ${
              step >= 3
                ? "w-8 bg-[#009966] shadow-[0_0_8px_rgba(0,153,102,0.45)]"
                : "w-4 bg-slate-300/70"
            }`}
          />
        </div>
      )}

      {/* STEP 1: EMAIL INPUT */}
      {step === 1 && (
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <p className="text-xs text-slate-500 text-center">
            We will send a 6-character alphanumeric authentication code to verify your identity.
          </p>

          <AuthInput
            label="Registered Clinical Email"
            required
            type="email"
            placeholder="doctor@hospital.org"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leftIcon={<Mail className="w-[18px] h-[18px]" strokeWidth={1.8} />}
          />

          {errorMessage && (
            <p className="text-xs text-[#ED3237] bg-rose-50/80 border border-[#ED3237]/25 rounded-2xl p-2.5 text-center font-medium shadow-2xs">
              {errorMessage}
            </p>
          )}

          <div className="pt-2">
            <AuthButton type="submit" isLoading={isLoading}>
              Send Verification Code
            </AuthButton>
          </div>

          <div className="text-center pt-2">
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-[#009966] font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </form>
      )}

      {/* STEP 2: 6-BOX CODE INPUT (SUPPORTS DIGITS & CHARACTERS) */}
      {step === 2 && (
        <form onSubmit={handleCodeSubmit} className="space-y-5">
          <div className="text-center space-y-1">
            <p className="text-xs text-slate-500">
              Code sent to: <span className="font-semibold text-slate-800">{email}</span>
            </p>
            <button
              type="button"
              onClick={() => {
                setStep(1);
                setErrorMessage("");
              }}
              className="text-[11px] text-[#009966] hover:underline font-semibold"
            >
              Edit email address
            </button>
          </div>

          {/* 6 Box Input supporting digits & characters */}
          <div className="py-2">
            <VerificationCodeInput
              length={6}
              value={code}
              onChange={setCode}
            />
            <p className="text-[11px] text-slate-400 text-center mt-2">
              Supports alphanumeric characters (letters A-Z and digits 0-9)
            </p>
          </div>

          {/* Resend Code Section */}
          <div className="flex items-center justify-center text-xs text-slate-500 gap-1.5">
            <RefreshCw className={`w-3.5 h-3.5 ${!canResend ? "opacity-40" : "text-[#009966]"}`} />
            {canResend ? (
              <button
                type="button"
                onClick={handleResendCode}
                className="text-[#009966] font-semibold hover:underline"
              >
                Resend Code
              </button>
            ) : (
              <span>Resend code in {countdown}s</span>
            )}
          </div>

          {errorMessage && (
            <p className="text-xs text-[#ED3237] bg-rose-50/80 border border-[#ED3237]/25 rounded-2xl p-2.5 text-center font-medium shadow-2xs">
              {errorMessage}
            </p>
          )}

          <div className="pt-2">
            <AuthButton type="submit" isLoading={isLoading} disabled={code.length < 6}>
              Verify Code
            </AuthButton>
          </div>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-[#009966] font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Step 1</span>
            </button>
          </div>
        </form>
      )}

      {/* STEP 3: ENTER NEW PASSWORD */}
      {step === 3 && (
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div className="flex items-center gap-2 p-2.5 bg-[#009966]/10 backdrop-blur-md rounded-2xl border border-[#009966]/20 text-[#009966] text-xs font-medium shadow-2xs">
            <KeyRound className="w-4 h-4 shrink-0 text-[#009966]" />
            <span>Code verified. Please choose your new password.</span>
          </div>

          {/* New Password */}
          <AuthInput
            label="New Password"
            required
            type="password"
            placeholder="Enter new password (min. 8 chars)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            leftIcon={<Lock className="w-[18px] h-[18px]" strokeWidth={1.8} />}
          />

          {/* Confirm Password */}
          <AuthInput
            label="Confirm New Password"
            required
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            leftIcon={<Lock className="w-[18px] h-[18px]" strokeWidth={1.8} />}
          />

          {errorMessage && (
            <p className="text-xs text-[#ED3237] bg-rose-50/80 border border-[#ED3237]/25 rounded-2xl p-2.5 text-center font-medium shadow-2xs">
              {errorMessage}
            </p>
          )}

          <div className="pt-2">
            <AuthButton type="submit" isLoading={isLoading}>
              Update Password
            </AuthButton>
          </div>

          <div className="text-center pt-2">
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-[#009966] font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Cancel and return to Sign In</span>
            </Link>
          </div>
        </form>
      )}

      {/* STEP 4: SUCCESS STATE */}
      {step === 4 && (
        <div className="text-center space-y-5 py-4">
          <div className="w-16 h-16 rounded-full bg-[#009966]/15 text-[#009966] mx-auto flex items-center justify-center ring-8 ring-[#009966]/10 shadow-[0_0_24px_rgba(0,153,102,0.2)]">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl font-bold text-slate-900">Password Changed!</h2>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Your clinical account password has been safely updated. You can now log into MedVision with your new credentials.
            </p>
          </div>

          <div className="pt-3">
            <Link href="/auth/login">
              <AuthButton type="button">
                Proceed to Sign In
              </AuthButton>
            </Link>
          </div>
        </div>
      )}
    </AuthLayout>
  );
}
