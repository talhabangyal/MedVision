export const policyCategories = [
    {
        title: "User Agreements",
        items: [
            {
                id: "terms",
                title: "Terms of Service",
                href: "/policies/terms",
                category: "User Agreements",
                description: "General legal terms, user obligations, and intellectual property conditions for accessing MedVision AI.",
                lastUpdated: "November 2026",
            },
            {
                id: "clinical-terms",
                title: "Terms of Clinical Use",
                href: "/policies/clinical-terms",
                category: "User Agreements",
                description: "Mandatory clinical guidelines, radiologist diagnostic sign-off rules, and AI decision-support limitations.",
                lastUpdated: "November 2026",
            },
        ],
    },
    {
        title: "Privacy and Data Protection",
        items: [
            {
                id: "privacy",
                title: "Privacy Policy",
                href: "/policies/privacy",
                category: "Privacy and Data Protection",
                description: "How MedVision AI collects, processes, encrypts, and retains personal details and diagnostic telemetry.",
                lastUpdated: "November 2026",
            },
            {
                id: "cookies",
                title: "Cookies Policy",
                href: "/policies/cookies",
                category: "Privacy and Data Protection",
                description: "Details about session tokens, PACS image viewer caching, performance telemetry, and cookie preferences.",
                lastUpdated: "November 2026",
            },
            {
                id: "hipaa",
                title: "HIPAA Privacy Standards",
                href: "/policies/hipaa",
                category: "Privacy and Data Protection",
                description: "Compliance with HIPAA Security & Privacy Rules, Protected Health Information (PHI), and Business Associate Agreements.",
                lastUpdated: "November 2026",
            },
        ],
    },
    {
        title: "Compliance & Security",
        items: [
            {
                id: "security",
                title: "Security & Access Controls",
                href: "/policies/security",
                category: "Compliance & Security",
                description: "End-to-end cryptographic standards, DICOM TLS transport, role-based access control, and audit trails.",
                lastUpdated: "November 2026",
            },
        ],
    },
];
export function getPolicyByPath(pathname) {
    for (const cat of policyCategories) {
        const found = cat.items.find((item) => item.href === pathname);
        if (found)
            return found;
    }
    return undefined;
}
