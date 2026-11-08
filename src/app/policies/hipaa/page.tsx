import React from "react";
import { PolicyDocument } from "@/components/policies";

export const metadata = {
  title: "HIPAA Privacy Standards — MedVision AI",
  description:
    "Comprehensive HIPAA & HITECH compliance architecture, Business Associate Agreement (BAA) provisions, and PHI protection protocols.",
};

export default function HipaaStandardsPage() {
  return (
    <PolicyDocument
      title="HIPAA Privacy Standards"
      category="Privacy and Data Protection"
      effectiveDate="November 2026"
      leadParagraph={
        <p>
          At MedVision AI, the protection of Protected Health Information (PHI) and electronic
          Protected Health Information (ePHI) is embedded into the core of our technical
          architecture. We comply fully with the Health Insurance Portability and Accountability
          Act of 1996 (HIPAA), the Health Information Technology for Economic and Clinical Health
          (HITECH) Act, and the Omnibus Rule. This document details our institutional security
          safeguards, cryptographic protocols, and Business Associate obligations.
        </p>
      }
      sections={[
        {
          id: "baa-framework",
          number: "1.",
          title: "Business Associate Agreement (BAA) Framework",
          content: (
            <div className="space-y-3">
              <p>
                MedVision AI operates as a certified Business Associate to covered healthcare
                providers, hospitals, academic imaging laboratories, and diagnostic centers. Prior
                to ingesting identifiable DICOM studies or clinical patient records, we execute a
                legally binding Business Associate Agreement (BAA) guaranteeing:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 marker:text-[#009966]">
                <li>Strict restriction of ePHI usage solely to the authorized diagnostic services.</li>
                <li>Implementation of administrative, physical, and technical safeguards.</li>
                <li>Notification of any unauthorized security event or suspected breach within 72 hours.</li>
                <li>Pass-through compliance requirements on all certified sub-processors.</li>
              </ul>
            </div>
          ),
        },
        {
          id: "technical-safeguards",
          number: "2.",
          title: "Technical Safeguards & Cryptographic Protocols",
          content: (
            <div className="space-y-3">
              <p>
                Our platform enforces rigorous cryptographic protections at every tier of the
                imaging pipeline:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-white/70 border border-slate-200/80 space-y-1">
                  <h4 className="text-xs font-bold text-[#009966] uppercase tracking-wider">
                    Encryption In Transit
                  </h4>
                  <p className="text-xs text-slate-600">
                    TLS 1.3 with ECDHE forward secrecy for all web traffic, DICOM C-STORE over
                    TLS, and secure RESTful endpoint payloads.
                  </p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/70 border border-slate-200/80 space-y-1">
                  <h4 className="text-xs font-bold text-[#009966] uppercase tracking-wider">
                    Encryption At Rest
                  </h4>
                  <p className="text-xs text-slate-600">
                    FIPS 140-2 validated AES-256 volume encryption for all persistent volumetric
                    slices, model caches, and database records.
                  </p>
                </div>
              </div>
            </div>
          ),
        },
        {
          id: "safe-harbor",
          number: "3.",
          title: "DICOM Safe Harbor De-identification",
          content: (
            <div className="space-y-3">
              <p>
                For research studies, multi-center trials, and algorithm validation workflows,
                MedVision AI provides an automated DICOM sanitization engine operating under the
                HIPAA Safe Harbor standard (45 CFR § 164.514(b)(2)).
              </p>
              <p>
                Our engine automatically scrubs all 18 direct HIPAA identifiers embedded in DICOM
                headers, including Patient Name (0010,0010), Patient ID (0010,0020), Study Date
                (0008,0020), Referring Physician (0008,0090), and burned-in pixel metadata,
                replacing them with cryptographic pseudo-identifiers.
              </p>
            </div>
          ),
        },
        {
          id: "audit-logging",
          number: "4.",
          title: "Audit Trails & Access Accounting",
          content: (
            <p>
              Every interaction with a clinical scan—including study viewing, volumetric slice
              magnification, 3D segmentation inference, report generation, and export—is logged
              into an append-only, tamper-evident audit ledger. Audit trails record the authenticated
              physician ID, timestamp, patient study UID, and IP address, retained for six (6)
              years in compliance with 45 CFR § 164.312(b).
            </p>
          ),
        },
        {
          id: "incident-response",
          number: "5.",
          title: "Breach Notification Protocols",
          content: (
            <p>
              In the event of a confirmed security incident involving unauthorized access to ePHI,
              MedVision AI will notify affected covered entities without unreasonable delay and in
              no case later than 72 hours following formal discovery, providing root cause analysis,
              affected dataset UIDs, and remediation measures.
            </p>
          ),
        },
        {
          id: "contact-compliance",
          number: "6.",
          title: "Requesting a Business Associate Agreement",
          content: (
            <div className="p-4 rounded-2xl bg-[#009966]/10 border border-[#009966]/20 text-xs text-slate-700 space-y-1">
              <span className="font-bold text-[#009966]">Institutional Inquiries:</span>
              <p>
                Healthcare systems and university research centers can request our standard BAA or
                schedule a security audit review by emailing{" "}
                <strong>hipaa-compliance@medvision.ai</strong>.
              </p>
            </div>
          ),
        },
      ]}
    />
  );
}
