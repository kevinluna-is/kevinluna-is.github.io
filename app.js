const experience = [
  {
    company: "It's IT LLC",
    role: "Information Systems Specialist II",
    bullets: [
      "Investigate and respond to 25+ security events daily using Splunk SIEM and Datto EDR across 1,000+ endpoints and 50 managed client environments.",
      "Execute containment, remediation, and recovery for malware infections and account compromise incidents.",
      "Maintain zero-trust endpoint controls through ThreatLocker application allowlisting and policy enforcement.",
      "Manage Microsoft Entra ID across 50 M365 environments, including MFA, conditional access, lifecycle management, and least-privilege controls.",
      "Investigate phishing and email-based threats using Inky and Hornetsecurity, including email tracing, malicious content analysis, and mail flow review.",
      "Tune SaaS Alerts detections and implement security recommendations that improved average tenant security scores by 8-12%."
    ]
  },
  {
    company: "Sarasota County Schools",
    role: "Technology Support Professional",
    bullets: [
      "Delivered enterprise technical support while minimizing disruption to business and educational operations.",
      "Administered Microsoft 365, Microsoft Entra ID, Group Policy, SCCM, and Windows account management.",
      "Supported endpoint deployment, asset lifecycle management, auditing, and maintenance activities."
    ]
  }
];

const skillGroups = [
  {
    title: "Security Operations",
    skills: ["Security Monitoring", "Alert Triage", "Incident Response", "Threat Detection", "Root Cause Analysis", "Containment And Remediation"]
  },
  {
    title: "Identity and Access Management",
    skills: ["Microsoft Entra ID", "IAM", "MFA", "Conditional Access", "Least Privilege", "User Lifecycle Management"]
  },
  {
    title: "Endpoint and Email Security",
    skills: ["Endpoint Security", "EDR", "MDR", "Application Allowlisting", "Email Security", "Phishing Analysis"]
  },
  {
    title: "Security Tools",
    skills: ["Splunk SIEM", "Datto EDR", "ThreatLocker", "SaaS Alerts", "Inky", "Hornetsecurity", "Wireshark", "Nmap"]
  },
  {
    title: "Scripting and Administration",
    skills: ["PowerShell", "Python", "Microsoft 365", "Group Policy", "SCCM", "Windows Account Management"]
  },
  {
    title: "Frameworks and Compliance",
    skills: ["MITRE ATT&CK", "NIST CSF", "CIS Controls", "PCI-DSS", "Security Hardening", "Vulnerability Remediation"]
  }
];

const certifications = [
  {
    name: "SSCP",
    issuer: "ISC2",
    status: "Active",
    badge: "assets/badges/isc2-sscp.png?v=2",
    skills: ["Access Controls", "Security Operations", "Risk Management"]
  },
  {
    name: "CySA+",
    issuer: "CompTIA",
    status: "Active",
    badge: "assets/badges/comptia-cysa-plus.png",
    skills: ["Threat Hunting", "Incident Response", "Security Analytics"]
  },
  {
    name: "PenTest+",
    issuer: "CompTIA",
    status: "Active",
    badge: "assets/badges/comptia-pentest-plus.png",
    skills: ["Penetration Testing", "Vulnerability Assessment", "Exploitation"]
  },
  {
    name: "Security+",
    issuer: "CompTIA",
    status: "Active",
    badge: "assets/badges/comptia-security-plus.png",
    skills: ["Security Operations", "Threat Detection", "Risk Management"]
  },
  {
    name: "Network+",
    issuer: "CompTIA",
    status: "Active",
    badge: "assets/badges/comptia-network-plus.png",
    skills: ["Network Infrastructure", "Troubleshooting", "Secure Connectivity"]
  },
  {
    name: "A+",
    issuer: "CompTIA",
    status: "Active",
    badge: "assets/badges/comptia-a-plus.png",
    skills: ["Endpoint Support", "Hardware", "Operating Systems"]
  },
  {
    name: "Project+",
    issuer: "CompTIA",
    status: "Active",
    badge: "assets/badges/comptia-project-plus.png",
    skills: ["Project Management", "Risk Planning", "Delivery Coordination"]
  },
  {
    name: "ITIL 4 Foundation",
    issuer: "PeopleCert",
    status: "Active",
    badge: "assets/badges/itil-4-foundation.png",
    skills: ["Service Management", "IT Operations", "Process Improvement"]
  },
  {
    name: "Linux Essentials",
    issuer: "Linux Professional Institute",
    status: "Active",
    badge: "assets/badges/linux-essentials.png",
    skills: ["Linux Administration", "Command Line", "Open Source"]
  }
];

const experienceList = document.querySelector("#experience-list");
const skillGroupContainer = document.querySelector("#skill-groups");
const certGrid = document.querySelector("#cert-grid");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

function renderExperience() {
  experienceList.innerHTML = experience
    .map((job) => {
      const bullets = job.bullets.map((bullet) => `<li>${bullet}</li>`).join("");
      return `
        <article class="line-item">
          <p class="meta company-name">${job.company}</p>
          <h3>${job.role}</h3>
          <ul>${bullets}</ul>
        </article>
      `;
    })
    .join("");
}

function renderSkills() {
  skillGroupContainer.innerHTML = skillGroups
    .map((group) => {
      const skills = group.skills.map((skill) => `<span>${skill}</span>`).join("");
      return `
        <article class="skill-group">
          <h3>${group.title}</h3>
          <div class="skill-list">${skills}</div>
        </article>
      `;
    })
    .join("");
}

function renderCertifications() {
  certGrid.innerHTML = certifications
    .map((cert) => {
      const initials = cert.name
        .replace(/[+]/g, "P")
        .split(/\s+/)
        .map((word) => word[0])
        .join("")
        .slice(0, 4)
        .toUpperCase();

      const badgeClass = cert.issuer === "CompTIA" ? " cert-badge-comptia" : "";
      const badge = cert.badge
        ? `<img class="cert-badge-image${badgeClass}" src="${cert.badge}" alt="${cert.issuer} ${cert.name} certification badge">`
        : `<div class="cert-badge">${initials}</div>`;

      return `
        <article class="cert-card">
          ${badge}
          <h3>${cert.name}</h3>
          <p>${cert.issuer}</p>
          ${cert.skills ? `<div class="cert-skills">${cert.skills.map((skill) => `<span>${skill}</span>`).join("")}</div>` : ""}
        </article>
      `;
    })
    .join("");
}

function setupNavigation() {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

renderExperience();
renderSkills();
renderCertifications();
setupNavigation();
