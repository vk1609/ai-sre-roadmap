window.ROADMAP_DATA = {
  sheetUrl: "https://docs.google.com/spreadsheets/d/1MvAo8u3kcvq4pUttwjZ6v2LbIAFuCGk4-wcjpp3GxEs/edit?usp=drivesdk",
  driveFolderUrl: "https://drive.google.com/drive/folders/1ZShhkvbSDWlMmDJ2v1tlfffQKs4dyEEs",
  profile: [
    ["Starting Role", "Java L2 Support Engineer"],
    ["Environment", "On-Premises (Linux VMs / bare metal, strict data privacy)"],
    ["Observability Stack", "Splunk + Dynatrace"],
    ["Target Role", "AI + SRE Engineer (Automation, Observability & Guardrailed AIOps)"],
    ["Weekly Commitment", "12–15 hrs/week (30% concepts • 60% hands-on labs • 10% writeups)"],
    ["Capstone Project", "Private, Air-Gapped-Ready 'Java L2 AI Triage Copilot'"]
  ],
  milestones: [
    {
      month: "Month 1",
      weeks: "Weeks 1–4",
      title: "Foundations & JVM Observability",
      desc: "Containerized Spring Boot + Postgres/Nginx stack with zero-code OTel tracing, JVM/SLO dashboards, and burn-rate alerts."
    },
    {
      month: "Month 2",
      weeks: "Weeks 5–8",
      title: "Automation & Local AIOps",
      desc: "Ansible playbooks + alert hygiene + Python Drain3 log clustering + anomaly detection + local Ollama inference."
    },
    {
      month: "Month 3",
      weeks: "Weeks 9–12",
      title: "Guardrailed AI Triage Copilot",
      desc: "Offline RAG + read-only MCP/tool agent + PII scrubber + 10-incident eval suite + architecture demo video."
    }
  ],
  rules: [
    {
      title: "1. Build > Binge",
      desc: "Watch videos at 1.25x, pause immediately, and run every tiny command or demo on your own laptop."
    },
    {
      title: "2. Use Real Java Failures",
      desc: "Practice on OOMKilled, GC pauses, HikariCP timeouts, deadlocks, Nginx 502s, disk full, and expired TLS certs."
    },
    {
      title: "3. Never Leak Company Data",
      desc: "Always use synthetic or sanitized logs in personal labs and GitHub repos—never paste prod logs into public LLMs."
    },
    {
      title: "4. Leverage Your Day-Job Advantage",
      desc: "Pair your Splunk + Dynatrace skills with open-source equivalents (Loki, OTel, Prometheus) so you stay vendor-neutral."
    }
  ],
  weeks: [
    {
      id: "w1",
      month: "Month 1",
      week: "Week 1",
      theme: "SRE Mindset + Python + SPL",
      hours: 12,
      topics: "SLIs, SLOs, SLAs, error budgets, toil, blameless postmortems; Python ops basics (requests, json, re, file I/O); systemd & journalctl; SPL commands (stats, rare, cluster, eventstats).",
      lab: "Write 2 SLIs + 1 SLO for your main work Java app; build a Python script that parses a sample Java log and outputs the top 5 Exceptions with counts & timestamps."
    },
    {
      id: "w2",
      month: "Month 1",
      week: "Week 2",
      theme: "Linux, JVM & Proxy Deep Dive",
      hours: 14,
      topics: "Linux CPU/RAM/disk I/O (vmstat, iostat, ss, lsof, df/du, ulimits); Nginx/HAProxy 502/504 timeouts; JVM CLI (jcmd, jstack, jstat, jmap, GC logs, heap dumps); pair Dynatrace views with raw CLI.",
      lab: "Run Spring Boot in Docker with tight memory + slow DB query; capture thread dump & GC log and diagnose both; verify container-safe MaxRAMPercentage."
    },
    {
      id: "w3",
      month: "Month 1",
      week: "Week 3",
      theme: "Docker + Kubernetes (k3s / kind)",
      hours: 14,
      topics: "Multi-stage Docker builds; K8s Pods, Deployments, Services, ConfigMaps/Secrets, startup/readiness/liveness probes (slow JVM startup!), requests vs limits, HPA, RBAC.",
      lab: "Deploy Spring Boot + Postgres on kind/k3s; inject & fix 5 Java failures (CrashLoopBackOff, OOMKilled 137, probe flapping during GC, DB pool exhaustion, bad Service selector)."
    },
    {
      id: "w4",
      month: "Month 1",
      week: "Week 4",
      theme: "OpenTelemetry + Observability",
      hours: 14,
      topics: "Zero-code OTel Java Agent; OTel Collector → Prometheus (PromQL), Grafana, Loki, Tempo; mirror Dynatrace SLO & JVM dashboards (heap, GC, threads, HikariCP, p95, 5xx, cert expiry).",
      lab: "Instrument Spring Boot with -javaagent; build Golden Signals + JVM + SLO burn-rate Grafana dashboard and Alertmanager rules."
    },
    {
      id: "w5",
      month: "Month 2",
      week: "Week 5",
      theme: "On-Prem Automation (Ansible + APIs)",
      hours: 14,
      topics: "Ansible inventory, playbooks, handlers, templates, idempotency; Splunk REST API / splunk-sdk (Python); Dynatrace Problem webhook receiver (FastAPI).",
      lab: "Write Ansible playbooks for rolling restart + health check, log/thread-dump bundle collection, and disk/TLS-cert audit; build FastAPI webhook listener."
    },
    {
      id: "w6",
      month: "Month 2",
      week: "Week 6",
      theme: "Incident Hygiene & Fault Simulation",
      hours: 12,
      topics: "Alert fatigue reduction (grouping, throttling, inhibition, silencing); turning L2 checks into runnable scripts; blameless postmortems; MTTD/MTTR tracking.",
      lab: "Audit noisy Splunk/Dynatrace alerts; simulate 3 classic outages (DB slowdown, connection leak, full disk / bad Nginx config) & write 3 SRE postmortems."
    },
    {
      id: "w7",
      month: "Month 2",
      week: "Week 7",
      theme: "Classical AIOps (Logs + Metrics ML)",
      hours: 14,
      topics: "Dynatrace Davis AI (deterministic causal topology vs probabilistic LLMs); time-series anomaly detection (Z-score, Isolation Forest); log template mining (Drain3).",
      lab: "Python script querying Prometheus/Loki (or exported Splunk CSV): cluster 10,000 noisy Java lines with Drain3 & flag latency/GC anomalies before static thresholds fire."
    },
    {
      id: "w8",
      month: "Month 2",
      week: "Week 8",
      theme: "Self-Hosted AI & LLMOps Reliability",
      hours: 14,
      topics: "Ollama local inference (3B–8B quantized models for 8–16GB RAM); vLLM concepts; AI SRE metrics (TTFT, tokens/s, 429 rate, context limit, GPU VRAM, cost, fallbacks).",
      lab: "Run Ollama locally; wrap an LLM call in FastAPI with timeouts, retries, caching, fallback & export latency/token/error metrics to Prometheus."
    },
    {
      id: "w9",
      month: "Month 3",
      week: "Week 9",
      theme: "Offline RAG Over Java Runbooks",
      hours: 14,
      topics: "Chunking, metadata filtering, hybrid search (BM25 + embeddings); local vector DB (Qdrant or Chroma in Docker); citation-grounded answers & abstention ('I don't know').",
      lab: "Build offline Ops Q&A over synthetic/sanitized Java runbooks, KEDB, Nginx/DB troubleshooting notes & postmortems—zero data leaves your laptop."
    },
    {
      id: "w10",
      month: "Month 3",
      week: "Week 10",
      theme: "Read-Only Triage Agent (Tools / MCP)",
      hours: 15,
      topics: "Function calling & Model Context Protocol (MCP); building safe read-only tools for metrics, logs, topology, recent commits, and runbook search.",
      lab: "Build MCP/tool-calling agent triggered by mock Dynatrace Problem Card / Alertmanager webhook → gathers evidence & drafts structured L2→L3 triage brief."
    },
    {
      id: "w11",
      month: "Month 3",
      week: "Week 11",
      theme: "Guardrails, Security & Eval Suite",
      hours: 14,
      topics: "Read-only by default + human-in-the-loop approval; PII/secret scrubbing (JDBC passwords, tokens, IPs, emails); prompt-injection defense in logs; golden eval harness.",
      lab: "Replay 10 classic on-prem incidents + 2 prompt-injection log tests; score root-cause accuracy, citation faithfulness, latency & token cost."
    },
    {
      id: "w12",
      month: "Month 3",
      week: "Week 12",
      theme: "Portfolio, Resume & Interview Prep",
      hours: 12,
      topics: "Architecture diagram, threat model, MTTR before/after summary; reproducible docker-compose repo; resume rewrite around automation & impact; SRE + AI system design.",
      lab: "Publish GitHub capstone + 3–5 min demo video; rehearse JVM/Linux/K8s debugging, SLO math & 'how to add AI safely to on-call'."
    }
  ],
  resources: [
    { id: "r1", topic: "SRE Mindset", type: "YouTube Search", title: "What is Site Reliability Engineering (SRE)? — IBM Technology", url: "https://www.youtube.com/results?search_query=What+is+Site+Reliability+Engineering+SRE+IBM+Technology", bestFor: "Visual 10-min intro (Golden Signals, SLOs, toil)", priority: "Must" },
    { id: "r2", topic: "SRE Mindset", type: "Free Book", title: "Google SRE Book — Ch. 3: Embracing Risk", url: "https://sre.google/sre-book/embracing-risk/", bestFor: "Understanding error budgets & risk", priority: "Must" },
    { id: "r3", topic: "SRE Mindset", type: "Free Book", title: "Google SRE Book — Ch. 4: Service Level Objectives", url: "https://sre.google/sre-book/service-level-objectives/", bestFor: "Mapping L2 SLAs to SLIs/SLOs", priority: "Must" },
    { id: "r4", topic: "Python for Ops", type: "Free Book", title: "Automate the Boring Stuff with Python", url: "https://automatetheboringstuff.com", bestFor: "Regex, files, CSV/JSON & HTTP scripting", priority: "Must" },
    { id: "r5", topic: "Python for Ops", type: "YouTube Search", title: "Python for DevOps / FastAPI Beginner Tutorial", url: "https://www.youtube.com/results?search_query=Python+for+DevOps+full+course+free", bestFor: "FastAPI webhooks & log automation", priority: "High" },
    { id: "r6", topic: "Java / JVM", type: "YouTube Search", title: "JVM Thread Dump Analysis Tutorial (Pierre-Hugues Charbonneau / yCrash)", url: "https://www.youtube.com/results?search_query=JVM+Thread+Dump+Analysis+Tutorial+Hands-on", bestFor: "Deep thread dump & OOM walkthroughs", priority: "Must" },
    { id: "r7", topic: "Java / JVM", type: "Official Docs", title: "Oracle Java Troubleshooting Guide", url: "https://docs.oracle.com/en/java/javase/troubleshoot.html", bestFor: "Official JDK diagnostic commands & guides", priority: "Must" },
    { id: "r8", topic: "Java / JVM", type: "Official Docs", title: "OpenJDK Garbage Collection Tuning Guide", url: "https://docs.oracle.com/en/java/javase/gctuning.html", bestFor: "Understanding GC logs & pause tuning", priority: "High" },
    { id: "r9", topic: "Splunk", type: "YouTube Search", title: "Splunk Tutorial for Beginners — Edureka / SPL Masterclass", url: "https://www.youtube.com/results?search_query=Splunk+Tutorial+for+Beginners+Edureka", bestFor: "Visual Splunk architecture & SPL basics", priority: "High" },
    { id: "r10", topic: "Splunk", type: "Free Course", title: "Splunk Training & Free eLearning Catalog", url: "https://www.splunk.com/en_us/training.html", bestFor: "Official free Splunk learning paths", priority: "Must" },
    { id: "r11", topic: "Splunk", type: "Official Docs", title: "Splunk Documentation & SPL Reference", url: "https://docs.splunk.com/", bestFor: "SPL commands (stats, rare, cluster, eventstats)", priority: "Must" },
    { id: "r12", topic: "Splunk", type: "Official Docs", title: "Splunk REST API Documentation", url: "https://dev.splunk.com/enterprise/docs/restapi/", bestFor: "Automating Splunk searches programmatically", priority: "High" },
    { id: "r13", topic: "Splunk", type: "Official Docs", title: "Splunk Enterprise SDK for Python", url: "https://dev.splunk.com/enterprise/docs/python/sdk-python/", bestFor: "Connecting Python scripts to Splunk", priority: "Must" },
    { id: "r14", topic: "Dynatrace", type: "Free Course", title: "Dynatrace University (Essentials, Grail/DQL, Assist)", url: "https://university.dynatrace.com", bestFor: "Official free Dynatrace eLearning courses", priority: "Must" },
    { id: "r15", topic: "Dynatrace", type: "Official Docs", title: "Dynatrace Davis AI Documentation", url: "https://docs.dynatrace.com/docs/discover-dynatrace/platform/davis-ai", bestFor: "How deterministic causal root-cause AI works", priority: "Must" },
    { id: "r16", topic: "Dynatrace", type: "Official Docs", title: "Dynatrace OpenTelemetry Integration Docs", url: "https://docs.dynatrace.com/docs/ingest-from/open-telemetry", bestFor: "Sending OTel signals into Dynatrace", priority: "High" },
    { id: "r17", topic: "Docker & K8s", type: "YouTube", title: "Docker Tutorial for Beginners (3 Hours) — TechWorld with Nana", url: "https://www.youtube.com/watch?v=3c-iBn73dDE", bestFor: "Easiest full Docker crash course", priority: "Must" },
    { id: "r18", topic: "Docker & K8s", type: "YouTube", title: "Kubernetes Tutorial for Beginners (4 Hours) — TechWorld with Nana", url: "https://www.youtube.com/watch?v=X48VuDVv0do", bestFor: "Clear visual K8s fundamentals", priority: "Must" },
    { id: "r19", topic: "Observability", type: "YouTube", title: "How Prometheus Monitoring Works — TechWorld with Nana", url: "https://www.youtube.com/watch?v=h4Sl21AKiDg", bestFor: "Prometheus pull model & architecture", priority: "Must" },
    { id: "r20", topic: "Observability", type: "YouTube", title: "Setup Prometheus Monitoring on K8s — TechWorld with Nana", url: "https://www.youtube.com/watch?v=mLPg49b33sA", bestFor: "Helm + Prometheus + Grafana hands-on", priority: "High" },
    { id: "r21", topic: "Observability", type: "YouTube Search", title: "OpenTelemetry: Simplifying Hybrid Cloud Monitoring — IBM Technology", url: "https://www.youtube.com/results?search_query=OpenTelemetry+Simplifying+Hybrid+Cloud+Monitoring+IBM+Technology", bestFor: "Quick conceptual OTel explainer", priority: "Must" },
    { id: "r22", topic: "Observability", type: "Official Docs", title: "OpenTelemetry Java Zero-Code Agent Docs", url: "https://opentelemetry.io/docs/zero-code/java/agent/", bestFor: "Drop-in -javaagent instrumentation for Spring Boot", priority: "Must" },
    { id: "r23", topic: "Observability", type: "Official Docs", title: "Grafana OpenTelemetry App Instrumentation Guide", url: "https://grafana.com/docs/opentelemetry/instrument/application/", bestFor: "Connecting OTel signals to Grafana stack", priority: "High" },
    { id: "r24", topic: "Observability", type: "Official Docs", title: "Grafana Loki Official Docs", url: "https://grafana.com/docs/loki/latest/", bestFor: "Self-hosted log aggregation (Splunk lab twin)", priority: "High" },
    { id: "r25", topic: "Ansible", type: "YouTube", title: "Ansible 101 Playlist — Jeff Geerling (Start with Episodes 1–5)", url: "https://www.youtube.com/playlist?list=PL2_OBreMn7FqpbtlqCqIuWp6hG7QZ0Gq3", bestFor: "Best hands-on on-prem automation series", priority: "Must" },
    { id: "r26", topic: "Ansible", type: "Official Docs", title: "Ansible Official Documentation", url: "https://docs.ansible.com/", bestFor: "Playbooks, modules, handlers & inventories", priority: "Must" },
    { id: "r27", topic: "AIOps & AI", type: "YouTube Search", title: "What is AIOps? — IBM Technology", url: "https://www.youtube.com/results?search_query=What+is+AIOps+IBM+Technology", bestFor: "Clear intro to alert correlation & noise reduction", priority: "Must" },
    { id: "r28", topic: "AIOps & AI", type: "GitHub", title: "Drain3 Log Template Mining (logpai/Drain3)", url: "https://github.com/logpai/Drain3", bestFor: "Cluster noisy Java logs into templates in Python", priority: "Must" },
    { id: "r29", topic: "AIOps & AI", type: "YouTube Search", title: "What is Retrieval-Augmented Generation (RAG)? — IBM Technology", url: "https://www.youtube.com/results?search_query=What+is+Retrieval-Augmented+Generation+RAG+IBM+Technology", bestFor: "Simple RAG concept for runbook Q&A", priority: "Must" },
    { id: "r30", topic: "AIOps & AI", type: "Official Docs", title: "Ollama (Local Private LLMs)", url: "https://ollama.com/", bestFor: "Run private quantized LLMs on your laptop", priority: "Must" },
    { id: "r31", topic: "AIOps & AI", type: "Official Docs", title: "Qdrant Quickstart Docs", url: "https://qdrant.tech/documentation/quickstart/", bestFor: "Local vector DB for offline runbook RAG", priority: "Must" },
    { id: "r32", topic: "AIOps & AI", type: "Official Docs", title: "Model Context Protocol (MCP) Docs", url: "https://modelcontextprotocol.io/", bestFor: "Standard way to wire read-only tools to AI agents", priority: "Must" },
    { id: "r33", topic: "AIOps & AI", type: "YouTube Search", title: "Build MCP Locally with Ollama Python", url: "https://www.youtube.com/results?search_query=Build+MCP+locally+with+Ollama+Python", bestFor: "Hands-on local MCP agent tutorial", priority: "High" }
  ],
  stackMap: [
    {
      work: "Splunk (Logs, Alerts, SPL)",
      lab: "Grafana Loki / OpenSearch (or Splunk trial)",
      skill: "Advanced SPL (stats, rare, cluster, eventstats) + Python REST API / splunk-sdk",
      why: "Shows you can automate log triage instead of clicking dashboards manually"
    },
    {
      work: "Dynatrace (APM, PurePath, JVM, Davis AI)",
      lab: "OpenTelemetry Java Agent + Tempo + Prometheus + Grafana",
      skill: "SLOs & Error Budgets, DQL/Grail basics, causal AI (Davis) vs probabilistic LLMs",
      why: "Strong vendor-neutral observability + sharp AIOps architecture perspective"
    },
    {
      work: "Linux VMs (RHEL/Ubuntu, systemd, Tomcat/JAR)",
      lab: "Docker Compose → k3s or kind (local)",
      skill: "jcmd/jstack/jstat, GC logs, ulimits, disk/cert checks, Linux cgroups & probes",
      why: "Bridges legacy on-prem VMs to modern container/K8s SRE roles"
    },
    {
      work: "Nginx / HAProxy / On-Prem Load Balancer",
      lab: "Nginx container in Docker Compose",
      skill: "Upstream health checks, timeouts, 502/504 troubleshooting, TLS cert expiry",
      why: "Covers the most common real-world on-prem outage patterns"
    },
    {
      work: "Manual SSH-into-Servers & L2 Runbooks",
      lab: "Ansible playbooks (local containers / Vagrant)",
      skill: "Idempotent rolling restarts, diagnostic bundle collection, health gates",
      why: "Directly replaces repetitive L2 toil with auditable automation"
    },
    {
      work: "Static Threshold Alerts & Alert Storms",
      lab: "Alertmanager + Python (Drain3 + Isolation Forest)",
      skill: "Alert grouping/throttling, log template clustering, anomaly detection",
      why: "Proves measurable MTTD/MTTR & noise-reduction mindset"
    },
    {
      work: "Strict Privacy / No Public ChatGPT for Logs",
      lab: "Ollama + Qdrant (100% local / offline)",
      skill: "Offline RAG, PII/secret scrubbing, read-only MCP agents, prompt-injection defense",
      why: "Makes you uniquely valuable for regulated banking/telecom/on-prem orgs"
    }
  ],
  week1: [
    {
      id: "d1",
      day: "Day 1 (Mon)",
      focus: "SRE Big Picture",
      action: "Watch IBM Technology 'What is SRE?' (~10 min) + 'What is OpenTelemetry?' (~10 min); read Google SRE Book Ch. 3.",
      criteria: "Write 5 bullet notes on Golden Signals & error budgets."
    },
    {
      id: "d2",
      day: "Day 2 (Tue)",
      focus: "SLOs on Your Work App",
      action: "Read Google SRE Book Ch. 4 (SLOs); identify 2 SLIs (availability, latency) + 1 SLO for your main Java app at work.",
      criteria: "Draft 1-page SLI/SLO spec in markdown or notebook."
    },
    {
      id: "d3",
      day: "Day 3 (Wed)",
      focus: "Dev Environment + Python",
      action: "Install Python, VS Code & Docker Desktop (or Podman); verify python --version and docker run hello-world.",
      criteria: "Working local workspace + Git repo initialized."
    },
    {
      id: "d4",
      day: "Day 4 (Thu)",
      focus: "Python Log Basics",
      action: "Skim Automate the Boring Stuff chapters on strings/regex, files & JSON; write a script to read a sample Java log file.",
      criteria: "Script reads log lines and matches ERROR/Exception lines."
    },
    {
      id: "d5",
      day: "Day 5 (Fri)",
      focus: "Splunk SPL Level-Up",
      action: "Review Splunk docs/training for stats, rare, cluster & eventstats; test 3 new SPL queries on a Java error log.",
      criteria: "Save 3 reusable SPL triage snippets."
    },
    {
      id: "d6",
      day: "Day 6 (Sat)",
      focus: "Mini-Lab Build",
      action: "Create/export a sanitized sample Spring Boot log; finish Python script grouping top 5 Exceptions with counts & first/last seen.",
      criteria: "Script outputs clean summary JSON/table."
    },
    {
      id: "d7",
      day: "Day 7 (Sun)",
      focus: "Review & Document",
      action: "Push your script + README to GitHub; mark Week 1 Done in the Roadmap tab; preview Week 2 JVM & Linux commands.",
      criteria: "1 repo commit + clear Week 2 starting goal."
    }
  ]
};
