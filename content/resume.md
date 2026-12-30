---
title: "Resume"
slug: "resume"
type: "pages"
layout: "resume"
icon: "📜"
---

## Summary

I build automated QA labs at DH2i that test SQL Server clusters across Windows, Linux, and Kubernetes. After starting at Intel as a contractor, I spent **2 years and 4 months as an Intel employee** (Jun 2022 – Sep 2024), moving from network validation to managing Cisco-bound releases.

## Engineering Experience

### Software QA Engineer

#### DH2i | Clackamas, Oregon

{{< date >}}Jul 2026 – Present{{< /date >}}

- Building a QA lab that provisions VM clusters from JSON using **Packer, Terraform, and Ansible**.
- Built tools to deploy and validate **SQL Server** clusters with **DxEnterprise** on Windows, Linux, and Kubernetes (DxOperator on k3s).

### Intel Corporation | Hillsboro, Oregon

- **Cut environment reproduction time by 50%** for the validation team with a PXE/iPXE provisioning platform.
- **Owned builds and license compliance** for Intel releases shipping hundreds of components to Cisco.

#### Data Center / Systems Administrator (contract via Kelly OCG)

{{< date >}}Feb 2026 – Jul 2026{{< /date >}}

- Automated OS provisioning and configuration across Intel's Global IT Lab Compute with **Ansible, AWX, FOG, and Python**.
- Built **Grafana** dashboards to track provisioning metrics and failure rates across labs.

#### Technology Project/Program Management Analyst

{{< date >}}Apr 2024 – Sep 2024{{< /date >}}

*Acting Software Legal Compliance Liaison & Release Engineer*

- Gated releases on static analysis (**Coverity**, previously **Klocwork**) and software composition analysis (**Black Duck Protex** and **Black Duck Binary Analysis**). Maintained the compliance audit trail.
- Coordinated security advisories and disclosures with PSIRT across product lines.

#### Network Product Validation Technician

{{< date >}}Jun 2022 – Apr 2024{{< /date >}}

- Validated NIC firmware, drivers, and virtualization workloads across Linux, ESXi, and Windows. Helped the team reproduce complex customer issues.
- Wired **100G fiber backbones** and built **Python automation** for switch management, OS deployment, and test orchestration.

#### Engineer I — Network Validation (contract via Kelly OCG)

{{< date >}}Aug 2021 – Jun 2022{{< /date >}}

- Reproduced customer networking issues on Linux and Windows. Built validation and data collection tools the team adopted as standard.

### Technical Support & Developer

#### Bertram Communications | Random Lake, Wisconsin

{{< date >}}Nov 2019 – Mar 2021{{< /date >}}

- Developed features for **Powercode**, an ISP management SaaS serving **300+ ISPs worldwide**. Sole engineer on **DHCP Option 82** relay support and **RADIUS authentication** integration, improving provisioning reliability across the customer base.
- Built an internal test lab from scratch, with documentation and knowledge base articles. Stack: PHP, MySQL, CentOS, Linux networking.

## Additional Experience

- **Inventory Clerk — Process Automation** · Randstad/GXO at Applied Materials (Intel Fabs) · Sep 2025 – Jan 2026 — Automated equipment kit tracking with Power Automate, SharePoint, and Excel alongside SAP.
- **Senior Software Engineering Reviewer** · AI/LLM Training Platforms (under NDA) · Feb 2025 – Sep 2025 — Reviewed code and refined engineering specifications and issue reports for LLM training data.
- **IT Support** · Lakeshore College · Jun – Nov 2019 — Supported Windows and macOS clients on a Windows enterprise network.
- **Technical Support / Linux System Administrator** · Central Oregon Internet · Mar 2002 – Jun 2003 — Started my Linux career maintaining Debian servers, building spam and virus filters, and supporting Windows, macOS, and Linux clients.

## Selected Projects

### Noodlebot

Built a workflow that turns written plans into pull requests. AI agents write tests first, implement the changes, and submit them for independent agent review and CI checks. I review each pull request before merging. In one two-week period, Noodlebot produced 194 of the 206 pull requests I merged across my projects.

### The Monolith — Cross-Architecture Linux Live ISO Builder

Built a deterministic, Docker-based build system that cross-compiles a complete bootable Linux system targeting i486 through modern x86. Gentoo crossdev toolchain with musl libc. Full attestation stack including Syft, Grype, and SLSA Provenance. Every binary statically linked to eliminate runtime dependencies and minimize seek latency on optical media. SquashFS root with overlayfs, hybrid UEFI and BIOS boot, kernel 6.12 LTS, pinned package versions with checksum verification. Full GNU userland with networking, SSH, text editors, and games. Boots on hardware spanning 30+ years of x86 architecture.

### Personliness — Personality Assessment Platform

Designed and built a full-stack application that scores historical figures across 36 personality traits using an original psychometric rubric, then matches users to figures via trait-by-trait similarity analysis. Authored the scoring methodology including anti-halo rules, era normalization, source-critical confidence calibration, and multi-pass LLM refinement — producing defensible scores at $0.20/figure. 140+ figures scored. Stack: Django, React, PostgreSQL, Celery, Redis, Nginx, Docker. LLM integration with OpenAI, Anthropic, and Ollama backends. Deployed on self-hosted Kubernetes.

### Hybrid Cloud Kubernetes Platform

Architected and operate a highly available three-node K3s cluster spanning bare metal and cloud VMs. GitOps via FluxCD, Traefik ingress, Longhorn distributed storage, Authentik SSO, full observability stack. Runs production workloads including media ingestion pipelines, web applications, and automation services.

## Technical Skills

<dl class="skills-grid">
<dt>Test Automation</dt><dd>Packer, Terraform, Ansible, Microsoft SQL Server clustering, DxEnterprise, DxOperator</dd>
<dt>Platforms</dt><dd>Linux (Debian, Ubuntu, RHEL, Arch, Gentoo), BSD, Windows Server, VMware ESXi, Proxmox</dd>
<dt>Infrastructure</dt><dd>Kubernetes/K3s, Docker, Helm, FluxCD, Terraform, Ansible/AWX, Traefik, Nginx, Longhorn, JuiceFS, FOG</dd>
<dt>Cloud</dt><dd>AWS (S3, Lambda, API Gateway, CloudFront, Route 53), cloud-native architecture, hybrid cloud</dd>
<dt>Networking</dt><dd>WireGuard, VLANs, DHCP/Kea, BIND/DNS, PXE/iPXE, 100G+ fiber, switch automation, RADIUS</dd>
<dt>Languages</dt><dd>Python, Bash, JavaScript/React, PHP, Go, Rust, Lua</dd>
<dt>Data &amp; Apps</dt><dd>Django, PostgreSQL, Redis, Celery, REST APIs, Grafana, Power BI, SAP, LLM integration (OpenAI, Anthropic, Ollama)</dd>
<dt>Supply Chain</dt><dd>Coverity, Klocwork, Black Duck Binary Analysis, SBOM, open-source license compliance (SWLC)</dd>
<dt>Build Systems</dt><dd>Release engineering, cross-compilation, automated &amp; deterministic builds</dd>
<dt>Methods</dt><dd>AI-augmented development, system design, GitOps, CI/CD (GitHub Actions, Jenkins), Power Automate, technical writing</dd>
</dl>

## Education & Certifications

**Lakeshore College** — IT Networking coursework (Sep 2018 – Dec 2019) &ensp;|&ensp; CompTIA A+ &ensp;|&ensp; AWS Certified Cloud Practitioner
