"use client";

import React, { useState } from "react";
import Link from "next/link";
import { User, Mail, Lock, ShieldCheck, Stethoscope, Hospital } from "lucide-react";
import {
  AuthLayout,
  AuthInput,
  AuthRoleSelector,
  SocialAuthButtons,
  AuthButton,
} from "@/components/auth";

export default function SignUpPage() {
  const [role, setRole] = useState("patient");
  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [hospitalName, setHospitalName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!name.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (role === "medical_officer") {
      if (!specialization.trim()) {
        setErrorMessage("Please enter your medical specialization.");
        return;
      }
      if (!hospitalName.trim()) {
        setErrorMessage("Please enter your hospital or institution name.");
        return;
      }
    }
    if (!email.trim()) {
      setErrorMessage(
        role === "medical_officer"
          ? "Please enter your hospital or institutional email."
          : "Please enter your email address."
      );
      return;
    }
    if (password.length < 8) {
      setErrorMessage("Password must be at least 8 characters.");
      return;
    }
    if (!agreeTerms) {
      setErrorMessage("Please accept the HIPAA & Medical Data Privacy Agreement.");
      return;
    }

    setIsLoading(true);
    // Simulate signup registration for medical imaging platform
    setTimeout(() => {
      setIsLoading(false);
      const extraInfo =
        role === "medical_officer"
          ? ` [${specialization} at ${hospitalName}]`
          : "";
      alert(
        `Account created successfully for ${name}${extraInfo} (${email}) as ${role.toUpperCase().replace("_", " ")}!`
      );
    }, 1200);
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Register your credentials for clinical imaging and analysis"
      quote={{
        text: "The volumetric rendering and automated tumor segmentation features in MedVision accelerated our clinical trials significantly. Onboarding our entire research lab took just minutes.",
        author: "Prof. Marcus Thorne",
        role: "Head of Computational Pathology, Oxford Medical Science",
        avatarUrl:
          "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=160&h=160",
      }}
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Role Selector: Patient, Medical Officer (Admin excluded from signup) */}
        <AuthRoleSelector
          selectedRole={role}
          onChange={setRole}
          options={[
            { id: "patient", label: "Patient" },
            { id: "medical_officer", label: "Medical Officer" },
          ]}
        />

        {/* Social / Institutional Sign Up */}
        <SocialAuthButtons
          rolePrefix="Sign up"
          onGoogleClick={() => alert("Signing up via Google Workspace...")}
          onAppleClick={() => alert("Signing up via Hospital Institutional SSO...")}
        />

        {/* Name Input */}
        <AuthInput
          label="Full Name"
          required
          type="text"
          placeholder={role === "medical_officer" ? "Dr. Alexander Reed" : "Alexander Reed"}
          value={name}
          onChange={(e) => setName(e.target.value)}
          leftIcon={<User className="w-[18px] h-[18px]" strokeWidth={1.8} />}
        />

        {/* Dynamic Medical Officer Fields: Specialization & Hospital Name */}
        {role === "medical_officer" && (
          <>
            <AuthInput
              label="Specialization"
              required
              type="text"
              placeholder="e.g. Diagnostic Radiology, Oncology"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              leftIcon={<Stethoscope className="w-[18px] h-[18px]" strokeWidth={1.8} />}
            />
            <AuthInput
              label="Hospital Name"
              required
              type="text"
              placeholder="e.g. Johns Hopkins Hospital"
              value={hospitalName}
              onChange={(e) => setHospitalName(e.target.value)}
              leftIcon={<Hospital className="w-[18px] h-[18px]" strokeWidth={1.8} />}
            />
          </>
        )}

        {/* Email Input */}
        <AuthInput
          label={role === "medical_officer" ? "Institutional Email" : "Email Address"}
          required
          type="email"
          placeholder={role === "medical_officer" ? "alex.reed@medical.org" : "alex@example.com"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          leftIcon={<Mail className="w-[18px] h-[18px]" strokeWidth={1.8} />}
        />

        {/* Password Input */}
        <AuthInput
          label="Password"
          required
          type="password"
          placeholder="At least 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          leftIcon={<Lock className="w-[18px] h-[18px]" strokeWidth={1.8} />}
        />

        {/* Medical & HIPAA Agreement Checkbox */}
        <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded text-[#009966] accent-[#009966] border-slate-300 focus:ring-[#009966] cursor-pointer"
          />
          <span className="text-[11px] text-slate-500 leading-snug">
            I agree to the{" "}
            <Link
              href="/policies/hipaa"
              target="_blank"
              className="text-[#009966] font-semibold underline hover:text-[#007A52] transition-colors"
            >
              HIPAA Privacy Standards
            </Link>{" "}
            and{" "}
            <Link
              href="/policies/clinical-terms"
              target="_blank"
              className="text-[#009966] font-semibold underline hover:text-[#007A52] transition-colors"
            >
              Terms of Clinical Use
            </Link>
            .
          </span>
        </label>

        {errorMessage && (
          <p className="text-xs text-[#ED3237] bg-rose-50/80 border border-[#ED3237]/25 rounded-2xl p-2.5 text-center font-medium shadow-2xs">
            {errorMessage}
          </p>
        )}

        {/* Submit Button */}
        <div className="pt-2">
          <AuthButton type="submit" isLoading={isLoading}>
            Create Account
          </AuthButton>
        </div>

        {/* Footer Link */}
        <div className="text-center pt-2">
          <p className="text-xs text-slate-600">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-[#009966] hover:text-[#007A52] font-bold hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
}
