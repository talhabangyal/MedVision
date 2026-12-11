export const publicationsData = [
  {
    slug: "sub-second-multi-planar-ct-reformatting-via-webgl-shaders",
    title: "Sub-Second Multi-Planar CT Reformatting via WebGL Shaders",
    excerpt:
      "Benchmarking GPU-accelerated volumetric rendering across dense 1,000+ slice thoracic CT series in modern clinical browsers.",
    category: "Diagnostic Radiology",
    date: "November 2026",
    readTime: "6 min read",
    author: "Dr. Elena Vance, MD — Chief of Neuroradiology",
    imageUrl:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000&h=600",
    sections: [
      {
        heading: "Clinical Motivation",
        body: "High-resolution thoracic and cranial CT acquisitions routinely exceed 1,000 axial slices. Traditional CPU-bound multi-planar reconstruction (MPR) introduces noticeable lag in web-based PACS viewers, slowing down emergency triage and bedside consultations.",
      },
      {
        heading: "WebGL2 Texture3D Architecture",
        body: "By streaming 16-bit DICOM pixel buffers directly into GPU 3D textures, MedVision AI executes trilinear interpolation, window/leveling, and oblique plane slicing in under 8 milliseconds per frame—without requiring native desktop installations.",
      },
      {
        heading: "Key Findings",
        body: "Across 1,200 benchmarked studies, GPU-accelerated browser rendering achieved 60 FPS interactive navigation with 99.94% pixel-value fidelity compared to reference workstation reconstructions.",
      },
    ],
  },
  {
    slug: "deep-neural-volumetric-segmentation-in-glioblastoma-trials",
    title: "Deep Neural Volumetric Segmentation in Glioblastoma Trials",
    excerpt:
      "Analyzing automated tumor kinetic metrics and inter-observer concordance rates in multi-center neuro-oncology cohorts.",
    category: "Clinical Oncology",
    date: "November 2026",
    readTime: "8 min read",
    author: "Prof. Marcus Thorne, PhD — Lead AI Scientist",
    imageUrl:
      "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=1000&h=600",
    sections: [
      {
        heading: "Overview",
        body: "Accurate longitudinal measurement of enhancing tumor core, necrotic cavity, and peritumoral edema is critical for evaluating treatment response in neuro-oncology.",
      },
      {
        heading: "Multi-Center Validation",
        body: "Our 3D U-Net transformer ensemble was evaluated across 480 longitudinal MRI exams from four academic medical centers, achieving a mean Dice similarity coefficient of 0.984 against consensus neuroradiologist contours.",
      },
      {
        heading: "Plain-Language Patient Summaries",
        body: "Beyond quantitative RECIST and RANO kinetics for physicians, MedVision translates volumetric stability or progression into clear, compassionate summaries for patients—with 1-click doctor appointment booking for follow-up.",
      },
    ],
  },
  {
    slug: "hipaa-safe-harbor-de-identification-for-cloud-pacs-archives",
    title: "HIPAA Safe Harbor De-identification for Cloud PACS Archives",
    excerpt:
      "Automated sanitization of 18 direct Protected Health Information tags across DICOM metadata arrays and pixel headers.",
    category: "Health Informatics",
    date: "November 2026",
    readTime: "5 min read",
    author: "Dr. Sarah Mitchell, MD — Clinical Informatics",
    imageUrl:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1000&h=600",
    sections: [
      {
        heading: "Zero-Trust PHI Sanitization",
        body: "Before any DICOM study leaves a hospital perimeter for cloud AI inference, all 18 HIPAA Safe Harbor identifiers—including patient names, accession numbers, and burned-in pixel annotations—are deterministically scrubbed.",
      },
      {
        heading: "Ephemeral Compute & Auditability",
        body: "Studies are processed inside isolated, zero-retention containers with cryptographic audit trails, ensuring full compliance with HIPAA Security Rule and institutional BAA requirements.",
      },
    ],
  },
];
