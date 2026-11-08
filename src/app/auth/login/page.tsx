"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Lock, Stethoscope, Hospital } from "lucide-react";
import {
  AuthLayout,
  AuthInput,
  AuthRoleSelector,
  SocialAuthButtons,
  AuthButton,
} from "@/components/auth";

export default function LoginPage() {
  const [role, setRole] = useState("admin");
  const [specialization, setSpecialization] = useState("");
  const [hospitalName, setHospitalName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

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

    if (!email || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    setIsLoading(true);
    // Simulate authentication processing for medical imaging platform
    setTimeout(() => {
      setIsLoading(false);
      const extra =
        role === "medical_officer" ? ` (${specialization} - ${hospitalName})` : "";
      alert(`Authenticated successfully as ${role.toUpperCase().replace("_", " ")}${extra}: ${email}`);
    }, 1000);
  };

  return (
    <AuthLayout
      title="Sign In"
      subtitle="Welcome back! Please enter your details to continue"
      quote={{
        text: "Seamless diagnostic experience! MedVision makes segmenting and analyzing 3D DICOM MRI and CT scans fast and precise. An indispensable tool in our radiology department.",
        author: "Dr. Sarah Mitchell, MD",
        role: "Chief of Neuroradiology, Johns Hopkins Hospital",
        avatarUrl:
          "https://images.unsplash.com/photo-1594824813501-48358488e0f6?auto=format&fit=crop&q=80&w=160&h=160",
      }}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Role Selector: 1st Admin, 2nd Patient, 3rd Medical Officer */}
        <AuthRoleSelector
          selectedRole={role}
          onChange={(newRole) => {
            setRole(newRole);
            setErrorMessage("");
          }}
          options={[
            { id: "admin", label: "Admin" },
            { id: "patient", label: "Patient" },
            { id: "medical_officer", label: "Medical Officer" },
          ]}
        />

        {/* Social / Institutional Sign In Buttons */}
        <SocialAuthButtons
          rolePrefix="Sign in"
          onGoogleClick={() => alert("Initiating Google Workspace authentication...")}
          onAppleClick={() => alert("Initiating Hospital Institutional SSO...")}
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
          label={role === "medical_officer" ? "Institutional Email" : "Email"}
          required
          type="email"
          placeholder={role === "medical_officer" ? "doctor@hospital.org" : "user@domain.com"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          leftIcon={<Mail className="w-[18px] h-[18px]" strokeWidth={1.8} />}
        />

        {/* Password Input with Forgot Password link */}
        <AuthInput
          label="Password"
          required
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          leftIcon={<Lock className="w-[18px] h-[18px]" strokeWidth={1.8} />}
          rightLink={{
            text: "Forgot password?",
            href: "/auth/forgot-password",
          }}
        />

        {errorMessage && (
          <p className="text-xs text-[#ED3237] bg-rose-50/80 border border-[#ED3237]/25 rounded-2xl p-2.5 text-center font-medium shadow-2xs">
            {errorMessage}
          </p>
        )}

        {/* Action Button */}
        <div className="pt-2">
          <AuthButton type="submit" isLoading={isLoading}>
            Sign In
          </AuthButton>
        </div>

        {/* Footer Link */}
        <div className="text-center pt-2">
          <p className="text-xs text-slate-600">
            Don&apos;t have an account?{" "}
            <Link
              href="/auth/signup"
              className="text-[#009966] hover:text-[#007A52] font-bold hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </form>
    </AuthLayout>
  );
}
