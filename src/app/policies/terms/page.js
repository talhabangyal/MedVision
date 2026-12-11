import React from "react";
import { PolicyDocument } from "@/components/policies";
export const metadata = {
    title: "Terms of Service — MedVision AI",
    description: "Official terms and conditions governing the access and clinical usage of MedVision AI diagnostic imaging tools.",
};
export default function TermsOfServicePage() {
    return (<PolicyDocument title="Terms of Service" category="User Agreements" effectiveDate="November 2026" leadParagraph={<p>
          Welcome to MedVision AI. These Terms of Service (&ldquo;Terms&rdquo;) constitute a
          legally binding agreement between MedVision AI (&ldquo;Company&rdquo;, &ldquo;we&rdquo;,
          &ldquo;our&rdquo;) and the licensed healthcare professional, hospital organization,
          researcher, or individual patient (&ldquo;User&rdquo;, &ldquo;you&rdquo;) accessing our
          clinical imaging and analysis platform. By registering an account, connecting a PACS
          archive, or analyzing medical imagery, you agree to be bound by these Terms.
        </p>} sections={[
            {
                id: "acceptance",
                number: "1.",
                title: "Acceptance of Terms & Eligibility",
                content: (<p>
              By accessing or using MedVision AI, you represent and warrant that you are at least
              18 years of age and possess the legal authority to enter into these Terms.
              Physicians, medical officers, and clinical specialists represent that they hold an
              active, unencumbered medical license or authorized institutional research affiliation
              in their operating jurisdiction.
            </p>),
            },
            {
                id: "clinical-disclaimer",
                number: "2.",
                title: "Clinical Decision Support Disclaimer",
                content: (<div className="space-y-3">
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-900 space-y-1.5">
                <span className="font-bold flex items-center gap-1.5 text-amber-800">
                  CRITICAL MEDICAL DISCLAIMER:
                </span>
                <p>
                  MedVision AI is designed as a software-assisted clinical decision support (CDS)
                  system. The AI models, 3D volumetric reconstructions, and segmentation boundary
                  overlays do not constitute autonomous diagnostic findings or definitive medical
                  prescriptions.
                </p>
              </div>
              <p>
                All automated observations, contour delineations, and volumetric estimates must be
                independently inspected, validated, and signed off by a certified medical officer,
                board-certified radiologist, or licensed attending physician prior to any clinical
                intervention or treatment planning.
              </p>
            </div>),
            },
            {
                id: "account-security",
                number: "3.",
                title: "Institutional Accounts & Security",
                content: (<p>
              Users are solely responsible for maintaining the confidentiality of their clinical login
              credentials, tokens, and multi-factor authentication (MFA) devices. Sharing credentials
              across medical team members is strictly prohibited under HIPAA Security Standards. You
              must immediately notify MedVision Security of any unauthorized account access or
              compromised workstation.
            </p>),
            },
            {
                id: "imaging-consent",
                number: "4.",
                title: "Medical Imaging & Patient Consent",
                content: (<p>
              Healthcare institutions and clinical investigators uploading DICOM studies certify
              that they have obtained all necessary patient consents, institutional review board (IRB)
              clearances, or HIPAA authorizations required by law to process the imaging data through
              cloud-accelerated computing pipelines.
            </p>),
            },
            {
                id: "intellectual-property",
                number: "5.",
                title: "Intellectual Property Rights",
                content: (<p>
              All proprietary neural network architectures, volumetric rendering shaders,
              interface code, and brand trademarks remain the exclusive property of MedVision AI.
              Healthcare institutions retain complete ownership of their uploaded primary clinical
              DICOM images and physician-authored diagnostic reports.
            </p>),
            },
            {
                id: "availability",
                number: "6.",
                title: "Service Availability & Emergency Workflows",
                content: (<p>
              While MedVision AI targets a 99.95% operational uptime SLA across multi-region Fluid
              Compute clusters, our service is not designed as a primary emergency room PACS failover.
              Hospitals must maintain primary local diagnostic workstations for time-critical acute
              trauma evaluations.
            </p>),
            },
            {
                id: "liability",
                number: "7.",
                title: "Limitation of Liability",
                content: (<p>
              To the maximum extent permitted by applicable law, MedVision AI and its affiliates
              shall not be held liable for indirect, punitive, or consequential damages resulting
              from clinical treatment decisions made by medical professionals, network latency
              interruptions, or unauthorized third-party intrusion of institutional networks.
            </p>),
            },
            {
                id: "termination",
                number: "8.",
                title: "Term & Termination",
                content: (<p>
              MedVision AI reserves the right to suspend or terminate access to any account that
              violates patient privacy laws, attempts reverse engineering of model weights, or
              compromises platform security. Upon termination, institutional archives are handled
              strictly in accordance with our HIPAA Data Retention schedule.
            </p>),
            },
        ]}/>);
}
