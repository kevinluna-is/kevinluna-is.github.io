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
    page: "certifications/sscp.html",
    skills: ["Access Controls", "Application Security", "Communications Security", "Cryptography", "Incident Recovery", "Incident Response", "Network Security", "Risk Analysis", "Risk Identification", "Risk Monitoring", "Security Administration", "Security Operations", "Systems Security"],
    skillGroups: [
      {
        title: "Security Operations",
        skills: ["Security Operations", "Security Administration", "Incident Response", "Incident Recovery"]
      },
      {
        title: "Risk and Controls",
        skills: ["Access Controls", "Risk Analysis", "Risk Identification", "Risk Monitoring"]
      },
      {
        title: "Systems and Communications",
        skills: ["Systems Security", "Network Security", "Application Security", "Communications Security", "Cryptography"]
      }
    ],
    summary: "The Systems Security Certified Practitioner validates hands-on knowledge for implementing, monitoring, and administering secure IT infrastructure across security operations, access controls, risk, and incident response.",
    learned: [
      "Applied access control concepts across authentication, authorization, least privilege, identity lifecycle management, and administrative security responsibilities.",
      "Strengthened security operations practices for monitoring environments, responding to incidents, supporting recovery, and maintaining resilient systems.",
      "Connected risk analysis, systems security, application security, communications security, cryptography, and network security to practical infrastructure decisions."
    ]
  },
  {
    name: "CySA+",
    issuer: "CompTIA",
    status: "Active",
    badge: "assets/badges/comptia-cysa-plus.png",
    page: "certifications/cysa-plus.html",
    skills: ["Behavioral Analytics", "Blue Teamer", "Cyber-incident Response", "Cybersecurity Analytics", "Cybersecurity Architecture", "Cybersecurity Engineering", "Reporting And Communication", "Risk Management", "Threat Intelligence", "Threat Management", "Vulnerability Analysis", "Vulnerability Management"],
    summary: "Focuses on defensive analysis, threat detection, vulnerability response, and incident handling across modern security environments.",
    learned: [
      "Analyzed alerts, logs, indicators, and behavioral patterns to identify suspicious activity and support response decisions.",
      "Used vulnerability management and threat intelligence concepts to prioritize remediation based on risk, exposure, and business impact.",
      "Built stronger security analytics habits around detection logic, correlation, SIEM workflows, triage, containment, recovery, and reporting."
    ]
  },
  {
    name: "PenTest+",
    issuer: "CompTIA",
    status: "Active",
    badge: "assets/badges/comptia-pentest-plus.png",
    page: "certifications/pentest-plus.html",
    skills: ["Attacks And Exploits", "Cybersecurity Compliance", "Embedded Device Testing", "Exfiltration", "Framework NIST", "GDPR Compliance", "HITRUST Compliance", "Information Gathering", "MITRE ATT&CK", "PCI-DSS Compliance", "Penetration Testing", "Planning And Scoping", "Reconnaissance", "Red Teamer", "Reporting And Communication", "Secure Code Analysis", "SOC 2 Compliance", "Vulnerability Assessment", "Vulnerability Identification", "Vulnerability Management", "Web Application Testing"],
    summary: "Covers penetration testing methodology, vulnerability validation, exploitation concepts, reporting, and remediation guidance.",
    learned: [
      "Built familiarity with planning, scoping, rules of engagement, and documentation for structured security assessments.",
      "Validated vulnerabilities through practical testing methodology, controlled exploitation concepts, and evidence collection.",
      "Connected offensive testing techniques to defensive improvement by translating findings into clear reports, prioritized remediation, and risk reduction."
    ]
  },
  {
    name: "Security+",
    issuer: "CompTIA",
    status: "Active",
    badge: "assets/badges/comptia-security-plus.png",
    page: "certifications/security-plus.html",
    skills: ["Access Control", "Cryptography", "Cyber Forensics", "Data Security", "Disaster Recovery Planning", "Firewall Configuration", "Information Security Management", "Malware Identification", "Mobile Device Security", "Network Security", "Security Awareness", "Security Configuration", "Security Management", "Security Policies", "Threat Detection", "Threat Management"],
    summary: "Establishes core security knowledge across threats, architecture, operations, identity, risk, and governance.",
    learned: [
      "Established foundational knowledge for identifying and addressing threats, attacks, vulnerabilities, and common defensive control gaps.",
      "Connected risk management, threat management, cryptography, secure configuration, and network security concepts to practical security operations.",
      "Reinforced security awareness, policy, incident readiness, and core protection practices used to support resilient enterprise environments."
    ]
  },
  {
    name: "Network+",
    issuer: "CompTIA",
    status: "Active",
    badge: "assets/badges/comptia-network-plus.png",
    page: "certifications/network-plus.html",
    skills: ["BCDR", "Cloud Networking", "DHCP", "Domain Name System (DNS)", "Infrastructure As Code (IaC)", "Network Management", "Network Security", "Network Troubleshooting", "Routing And Switching", "Software Defined Networking", "System/Network Configuration", "Virtualization", "Virtual Private Networking (VPN)", "Vulnerability Management", "Wide Area Network (WAN)", "Wireless Networks", "Wireless Technologies"],
    summary: "Builds foundational networking knowledge across infrastructure, protocols, troubleshooting, operations, and secure connectivity.",
    learned: [
      "Strengthened understanding of routing, switching, DNS, DHCP, WAN connectivity, VPNs, wireless networks, virtualization, and core network services.",
      "Practiced structured network troubleshooting across connectivity, configuration, performance, availability, and secure access scenarios.",
      "Connected network management, network security, cloud networking, vulnerability management, and resilient infrastructure concepts to operational support work."
    ]
  },
  {
    name: "A+",
    issuer: "CompTIA",
    status: "Active",
    badge: "assets/badges/comptia-a-plus.png",
    page: "certifications/a-plus.html",
    skills: ["Backup And Recovery", "Cloud Computing", "Cybersecurity", "Help Desk", "IT Support", "Linux", "Mac Support", "Mobile Device Support", "Networking", "Operating Systems (OS)", "System Configuration (SC)", "Systems Administration", "Technical Support", "Troubleshooting", "Virtualization"],
    summary: "Covers endpoint support fundamentals across hardware, operating systems, troubleshooting, security, and service workflows.",
    learned: [
      "Built foundational knowledge across endpoint support, operating systems, device configuration, mobile support, cloud concepts, virtualization, and user-facing troubleshooting.",
      "Practiced practical support workflows for diagnosing system issues, restoring services, documenting findings, and communicating clearly with users.",
      "Connected IT support fundamentals to cybersecurity basics such as malware identification, secure configuration, privacy awareness, backup, and recovery."
    ]
  },
  {
    name: "Project+",
    issuer: "CompTIA",
    status: "Active",
    badge: "assets/badges/comptia-project-plus.png",
    page: "certifications/project-plus.html",
    skills: ["Budgeting", "Change Management", "Excellent Communicator", "Executing A Project", "IT Project Management", "Procurement", "Project Coordination", "Project Management", "Project Planning", "Quality Assurance", "Risk Management", "Scheduling", "Stakeholder Management"],
    summary: "Supports structured planning, coordination, communication, risk tracking, and delivery across technical projects.",
    learned: [
      "Applied project lifecycle concepts across initiating, planning, executing, monitoring, closing, scheduling, budgeting, and quality assurance.",
      "Reinforced communication planning, stakeholder management, resource coordination, procurement awareness, documentation, and change control practices.",
      "Connected risk management and structured project coordination to technical delivery, operational changes, and security improvement initiatives."
    ]
  },
  {
    name: "ITIL 4 Foundation",
    issuer: "PeopleCert",
    status: "Active",
    badge: "assets/badges/itil-4-foundation.png",
    page: "certifications/itil-4-foundation.html",
    skills: ["Service Management Concepts", "Service Value System", "Four Dimensions Of Service Management", "Guiding Principles", "Service Value Chain", "ITIL Practices", "Continual Improvement", "Service Level Agreements", "Incident Management", "Problem Management", "Information Security Management", "Service Desk", "Service Delivery Management", "Stakeholder Management", "Risk Management"],
    summary: "Provides service management principles for improving IT operations, value delivery, support practices, and process maturity.",
    learned: [
      "Learned the ITIL 4 service value system, service value chain, four dimensions of service management, guiding principles, governance, and continual improvement concepts.",
      "Connected ITIL practices such as incident management, problem management, service desk, service level management, release and deployment, and information security management to day-to-day operations.",
      "Reinforced how structured service management improves reliability, stakeholder communication, user experience, operational consistency, and business-aligned technology delivery."
    ]
  },
  {
    name: "Linux Essentials",
    issuer: "Linux Professional Institute",
    status: "Active",
    badge: "assets/badges/linux-essentials.png",
    page: "certifications/linux-essentials.html",
    skills: ["Bash", "Command Line", "DNS Client Configuration", "File Permissions", "Linux", "Linux File Permissions", "Linux User Management", "Open Source Software", "Security", "Shell Scripting"],
    summary: "Introduces Linux systems, command-line usage, open-source concepts, filesystems, permissions, and administration basics.",
    learned: [
      "Practiced Linux command-line fundamentals, shell navigation, file management, command options, variables, quoting, and working efficiently with text-based tools.",
      "Built familiarity with Linux distributions, open source software, common applications, operating system components, processes, programs, backups, archives, and simple shell scripts.",
      "Connected Linux administration basics to security concepts such as users, groups, file permissions, public and private directories, system access, and practical lab workflows."
    ]
  }
];

const experienceList = document.querySelector("#experience-list");
const skillGroupContainer = document.querySelector("#skill-groups");
const certGrid = document.querySelector("#cert-grid");
const certModal = document.querySelector("#cert-modal");
const certModalContent = document.querySelector("#cert-modal-content");
const brandLink = document.querySelector(".brand");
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
          <p class="skill-line">${skills}</p>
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
        <button class="cert-card" type="button" data-cert-index="${certifications.indexOf(cert)}" aria-label="${cert.page ? `Open page for ${cert.name}` : `View details for ${cert.name}`}">
          ${badge}
          <h3>${cert.name}</h3>
          <p>${cert.issuer}</p>
        </button>
      `;
    })
    .join("");
}

function preloadCertificationBadges() {
  certifications.forEach((cert) => {
    if (!cert.badge) {
      return;
    }

    const image = new Image();
    image.src = cert.badge;
  });
}

function openCertificationModal(cert) {
  const badgeClass = cert.issuer === "CompTIA" ? " cert-badge-comptia" : "";
  const badge = cert.badge
    ? `<img class="cert-modal-badge${badgeClass}" src="${cert.badge}" alt="${cert.issuer} ${cert.name} certification badge">`
    : "";
  const learned = cert.learned.map((item) => `<li>${item}</li>`).join("");
  const skills = cert.skillGroups
    ? cert.skillGroups
        .map((group) => {
          const groupSkills = group.skills.map((skill) => `<span>${skill}</span>`).join("");
          return `
            <div class="cert-skill-group">
              <p>${group.title}</p>
              <div class="cert-skills cert-modal-skills">${groupSkills}</div>
            </div>
          `;
        })
        .join("")
    : `<div class="cert-skills cert-modal-skills">${cert.skills.map((skill) => `<span>${skill}</span>`).join("")}</div>`;

  certModalContent.innerHTML = `
    <header class="cert-modal-header">
      ${badge}
      <h3 id="cert-modal-title">${cert.name}</h3>
      <p>${cert.issuer}</p>
    </header>
    <p class="cert-modal-summary">${cert.summary}</p>
    <div class="cert-modal-divider"></div>
    <p class="cert-modal-label">What I learned</p>
    <ul class="cert-modal-list">${learned}</ul>
    <p class="cert-modal-label cert-modal-skills-label">Related skills</p>
    <div class="cert-modal-skill-groups">${skills}</div>
  `;

  certModal.classList.add("is-open");
  certModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  certModal.querySelector("[data-cert-close]").focus();
}

function closeCertificationModal() {
  certModal.classList.remove("is-open");
  certModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function setupCertifications() {
  certGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-cert-index]");

    if (!card) {
      return;
    }

    const cert = certifications[Number(card.dataset.certIndex)];

    if (cert.page) {
      window.location.href = cert.page;
      return;
    }

    openCertificationModal(cert);
  });

  certModal.addEventListener("click", (event) => {
    if (event.target.matches("[data-cert-close]")) {
      closeCertificationModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && certModal.classList.contains("is-open")) {
      closeCertificationModal();
    }
  });
}

function setupNavigation() {
  brandLink.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });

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
preloadCertificationBadges();
setupCertifications();
setupNavigation();
