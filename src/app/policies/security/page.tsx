import React from "react";
import { PolicyDocument } from "@/components/policies";

export const metadata = {
  title: "Security & Access Controls — MedVision AI",
  description:
    "Explore MedVision AI's enterprise clinical security architecture, role-based access control, cryptographic isolation, and SOC2 compliance.",
};

export default function SecurityControlsPage() {
  return (
    <PolicyDocument
      title="Security & Access Controls"
      category="Compliance & Security"
      effectiveDate="November 2026"
      leadParagraph={
        <p>
          Security in healthcare imaging demands zero-trust architecture, rigorous network
          perimeter defense, and cryptographic data isolation. This document outlines the physical,
          network, and application-layer access controls safeguarding all clinical imaging workloads
          running on the MedVision AI platform.
        </p>
      }
      sections={[
        {
          id: "architecture",
          number: "1.",
          title: "Zero-Trust Clinical Infrastructure",
          content: (
            <p>
              MedVision AI operates on isolated serverless compute clusters with zero-trust network
              segmentation. Every API invocation, DICOM slice download, and neural network
              segmentation pass is authenticated via ephemeral cryptographic tokens and evaluated
              against strict institutional role-based access policies (RBAC).
            </p>
          ),
        },
        {
          id: "authentication",
          number: "2.",
          title: "Authentication & Credential Hardening",
          content: (
            <div className="space-y-3">
              <p>Platform access enforces enterprise-grade identity controls:</p>
              <ul className="list-disc pl-5 space-y-1.5 marker:text-[#009966]">
                <li>
                  <strong>Mandatory MFA:</strong> Multi-factor authentication via FIDO2 WebAuthn,
                  TOTP, or institutional SAML 2.0 / Okta single sign-on.
                </li>
                <li>
                  <strong>Session Inactivity Locks:</strong> Automatic workstation lock after 15
                  minutes of idle time in clinical reading rooms.
                </li>
                <li>
                  <strong>Granular RBAC:</strong> Separation of roles between Hospital Admins,
                  Medical Officers (Radiologists, Oncologists), and Patients.
                </li>
              </ul>
            </div>
          ),
        },
        {
          id: "data-isolation",
          number: "3.",
          title: "Multi-Tenant Cryptographic Isolation",
          content: (
            <p>
              Each healthcare institution&rsquo;s DICOM archives and derived 3D segmentations reside
              in logically partitioned data silos protected by dedicated customer-managed keys (CMK)
              via hardware security modules (HSM). Cross-tenant access is structurally prevented at
              the storage driver level.
            </p>
          ),
        },
        {
          id: "continuous-monitoring",
          number: "4.",
          title: "Continuous Auditing & Penetration Testing",
          content: (
            <p>
              Our infrastructure undergoes annual SOC 2 Type II examinations and independent
              third-party medical software penetration tests. Automated static code analysis and
              container vulnerability scanning occur continuously across our CI/CD pipelines.
            </p>
          ),
        },
        {
          id: "reporting",
          number: "5.",
          title: "Security Incident & Vulnerability Reporting",
          content: (
            <div className="p-4 rounded-2xl bg-[#009966]/10 border border-[#009966]/20 text-xs text-slate-700 space-y-1">
              <span className="font-bold text-[#009966]">Coordinated Vulnerability Disclosure:</span>
              <p>
                Security researchers and hospital IT teams can report potential security concerns to{" "}
                <strong>security@medvision.ai</strong>. We commit to acknowledging reports within 24
                hours and providing regular remediation status updates.
              </p>
            </div>
          ),
        },
      ]}
    />
  );
}
