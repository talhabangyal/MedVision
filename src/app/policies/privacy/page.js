import React from "react";
import { PolicyDocument } from "@/components/policies";
export const metadata = {
    title: "Privacy Policy — MedVision AI",
    description: "Learn how MedVision AI collects, processes, encrypts, and protects clinical diagnostic imaging and personal data under HIPAA and global standards.",
};
export default function PrivacyPolicyPage() {
    return (<PolicyDocument title="Privacy Policy" category="Privacy and Data Protection" effectiveDate="November 2026" leadParagraph={<p>
          At MedVision AI (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;), we value
          your privacy and are committed to protecting your personal information and clinical
          diagnostic data. This Privacy Policy outlines our practices regarding the collection,
          use, disclosure, and cryptographic protection of your data when you access our clinical
          web application, utilize our 3D DICOM image viewing platform, or interact with our
          automated segmentation algorithms. By using our services, you agree to the terms of
          this policy. Please review it carefully to understand how we handle your information.
        </p>} sections={[
            {
                id: "introduction",
                number: "1.",
                title: "Introduction",
                content: (<div className="space-y-3">
              <p>
                MedVision AI is dedicated to providing an ultra-secure, clinical-grade computing
                environment for medical officers, radiologists, clinical researchers, and
                healthcare institutions. We recognize that medical imaging datasets contain
                sensitive Protected Health Information (PHI) requiring the highest echelon of
                safeguards under HIPAA, HITECH, GDPR, and international health data standards.
              </p>
              <p>
                This policy applies to all healthcare professionals, administrative officers,
                and patients accessing MedVision AI through web portals, DICOM PACS integration
                relays, and serverless diagnostic APIs.
              </p>
            </div>),
            },
            {
                id: "information-we-collect",
                number: "2.",
                title: "Information We Collect",
                content: (<div className="space-y-4">
              <p>
                We collect information necessary to deliver high-performance medical image
                analysis, secure multi-user collaboration, and regulatory compliance.
              </p>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#373435]">
                  2.1 Personal &amp; Professional Identifiers
                </h3>
                <p>
                  When you register for a MedVision AI account, we collect your name, institutional
                  email address, medical specialization (e.g., Diagnostic Radiology, Oncology,
                  Neuroradiology), clinical affiliation/hospital name, and professional medical
                  credentials for identity verification.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#373435]">
                  2.2 Clinical Imaging &amp; DICOM Datasets
                </h3>
                <p>
                  When clinical scans (MRI, CT, PET, Histopathology) are uploaded, we process
                  DICOM v3.0 metadata and pixel slice arrays. Depending on institutional
                  configuration, datasets are either cryptographically de-identified prior to
                  analysis or processed under an active Business Associate Agreement (BAA).
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#373435]">
                  2.3 Technical Telemetry &amp; Device Logs
                </h3>
                <p>
                  We automatically log access timestamps, workstation IP addresses, browser agent
                  telemetry, GPU acceleration capabilities, and diagnostic workflow interaction
                  metrics to maintain system reliability, detect anomalies, and fulfill audit
                  logging standards.
                </p>
              </div>
            </div>),
            },
            {
                id: "how-we-process",
                number: "3.",
                title: "How We Process and Safeguard Your Data",
                content: (<div className="space-y-3">
              <p>We process collected data strictly for the following purposes:</p>
              <ul className="list-disc pl-5 space-y-1.5 marker:text-[#009966]">
                <li>
                  Executing AI-driven volumetric 3D reconstruction and multi-planar organ/tumor
                  segmentation.
                </li>
                <li>
                  Providing real-time collaboration between attending physicians, radiologists,
                  and clinical researchers.
                </li>
                <li>
                  Verifying institutional identity, maintaining access permissions, and preventing
                  unauthorized patient record retrieval.
                </li>
                <li>
                  Generating non-re-identifiable aggregate metrics to calibrate diagnostic model
                  precision and runtime latency.
                </li>
              </ul>
              <div className="p-4 rounded-2xl bg-[#009966]/10 border border-[#009966]/20 text-xs text-slate-700 space-y-1">
                <span className="font-bold text-[#009966]">Notice on Model Training:</span>
                <p>
                  MedVision AI never uses protected patient medical imaging datasets to train
                  public artificial intelligence models without explicit institutional consent
                  and full HIPAA Safe Harbor de-identification.
                </p>
              </div>
            </div>),
            },
            {
                id: "hipaa-compliance",
                number: "4.",
                title: "HIPAA Security Rule & BAA Compliance",
                content: (<div className="space-y-3">
              <p>
                In compliance with the Health Insurance Portability and Accountability Act
                (HIPAA) and the HITECH Act, MedVision AI functions as a Business Associate for
                covered healthcare entities.
              </p>
              <p>
                All data in transit is encrypted using TLS 1.3 with forward secrecy, and all
                persistent storage volumes utilize AES-256 hardware encryption with managed
                cryptographic keys. Audit logs for patient record queries are immutable and
                retained for a minimum of 6 years in accordance with clinical record mandates.
              </p>
            </div>),
            },
            {
                id: "data-sharing",
                number: "5.",
                title: "Data Sharing and Third-Party Integrations",
                content: (<div className="space-y-3">
              <p>
                We do not sell, rent, or monetize clinical data under any circumstances. We share
                information only under strict parameters:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 marker:text-[#009966]">
                <li>
                  <strong>Authorized Healthcare Teams:</strong> Members of your hospital or
                  department granted explicit role-based access.
                </li>
                <li>
                  <strong>Hospital PACS / VNA Systems:</strong> When you initiate a bidirectional
                  DICOM transfer to your institutional archive.
                </li>
                <li>
                  <strong>Regulated Sub-processors:</strong> Cloud infrastructure providers
                  (Vercel Fluid Compute, AWS GovCloud, Google Cloud Healthcare API) who have
                  executed binding HIPAA Business Associate Agreements.
                </li>
              </ul>
            </div>),
            },
            {
                id: "retention",
                number: "6.",
                title: "Retention & Cryptographic Disposal",
                content: (<p>
              We retain patient diagnostic data only for the duration specified in your
              healthcare institution&rsquo;s service agreement. Upon termination of service or upon
              verified institutional deletion requests, all associated DICOM slices, annotations,
              and derived volumetric meshes are cryptographically erased using DoD 5220.22-M
              standard sanitation routines.
            </p>),
            },
            {
                id: "rights",
                number: "7.",
                title: "Your Rights and Access Controls",
                content: (<p>
              Depending on your jurisdiction and patient status, you have the right to request
              access to the diagnostic logs we maintain, request correction of erroneous
              administrative records, and revoke consent for non-essential telemetry. Requests
              must be coordinated through your treating medical facility&rsquo;s compliance
              office.
            </p>),
            },
            {
                id: "contact",
                number: "8.",
                title: "Contact Our Data Protection Officer",
                content: (<div className="p-4 rounded-2xl bg-white/70 border border-slate-200/80 text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-slate-800">MedVision AI Data Privacy Office</p>
              <p>Email: privacy@medvision.ai</p>
              <p>Clinical Compliance Line: +1 (800) 555-MEDV-HIPAA</p>
              <p>Address: 400 Technology Square, Cambridge, MA 02139</p>
            </div>),
            },
        ]}/>);
}
