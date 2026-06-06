const state = {
  section: "instances",
  selectedRegion: "Mumbai",
  selectedSize: "Starter",
  selectedOS: "Ubuntu 22.04 LTS",
};

const instances = [
  {
    name: "harsh-vm-01",
    status: "Running",
    region: "Mumbai",
    spec: "4vCPU · 8GB · 100GB",
    ip: "103.45.22.17",
    price: "INR 0.0012",
  },
];

const transactions = [
  ["harsh-vm-01 · compute", "Debit", "-INR 43.20", "Today, 10:56"],
  ["UPI Top-up · GPay", "Credit", "+INR 500.00", "Today, 10:00"],
];

const sections = [
  {
    title: "Compute",
    items: [
      ["instances", "Instances", "MON"],
      ["deploy", "Deploy VM", "RKT"],
      ["database", "Managed DB", "DB"],
      ["storage", "Storage", "HD"],
    ],
  },
  {
    title: "Networking",
    items: [
      ["networks", "Networks", "NET"],
      ["firewall", "Firewall", "SHD"],
    ],
  },
  {
    title: "Platform",
    items: [
      ["marketplace", "Marketplace", "SHOP", "WIP"],
      ["subscriptions", "Subscriptions", "PKG"],
    ],
  },
  {
    title: "Account",
    items: [
      ["wallet", "Wallet", "PAY"],
      ["kyc", "KYC Verify", "ID"],
      ["billing", "Billing", "REC"],
      ["referrals", "Referrals", "GFT"],
      ["analytics", "Analytics", "BAR"],
      ["support", "Support", "MSG", "3"],
      ["settings", "Settings", "SET"],
      ["telegram", "Telegram Bot", "TG"],
    ],
  },
];

const titles = {
  instances: ["Instances", "Compute · live resources"],
  deploy: ["Deploy VM", "Create a pay-per-second cloud server"],
  database: ["Managed DB", "Database clusters"],
  storage: ["Storage", "Volumes and snapshots"],
  networks: ["Networks", "VPCs and floating IPs"],
  firewall: ["Firewall", "Inbound and outbound rules"],
  marketplace: ["Marketplace", "Deployable apps"],
  subscriptions: ["Subscriptions", "Recurring platform products"],
  wallet: ["Wallet", "Balance and payment methods"],
  kyc: ["KYC Verify", "Account verification"],
  billing: ["Billing", "Invoices and spend"],
  referrals: ["Referrals", "Credits for friends"],
  analytics: ["Analytics", "Usage metrics"],
  support: ["Support", "Tickets and help"],
  settings: ["Settings", "Profile and API access"],
  telegram: ["Telegram Bot", "Commands and connection"],
};

const plans = [
  ["Starter", "2vCPU · 4GB · 50GB", "INR 0.0006/s", "INR 2.16", "INR 1,555"],
  ["Pro", "4vCPU · 8GB · 100GB", "INR 0.0012/s", "INR 4.32", "INR 3,110"],
  ["Power", "8vCPU · 16GB · 200GB", "INR 0.0024/s", "INR 8.64", "INR 6,220"],
  ["GPU", "4vCPU · 16GB · A100", "INR 0.024/s", "INR 86.40", "Contact"],
];

function init() {
  wireRoutes();
  renderTerminal();
  renderNav();
  renderDashboard();
  document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
    document.querySelector(".nav-actions").classList.toggle("open");
  });
  document.getElementById("sidebarToggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", (event) => {
    if (event.target.id === "modalOverlay") closeModal();
  });
}

function wireRoutes() {
  document.querySelectorAll("[data-route]").forEach((el) => {
    el.addEventListener("click", () => showRoute(el.dataset.route));
  });
  document.querySelectorAll("[data-section]").forEach((el) => {
    el.addEventListener("click", () => setSection(el.dataset.section));
  });
}

function showRoute(route) {
  document.getElementById("landing").classList.toggle("view-active", route === "landing");
  document.getElementById("dashboard").classList.toggle("view-active", route === "dashboard");
  if (route === "dashboard") renderDashboard();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setSection(section) {
  state.section = section;
  document.getElementById("sidebar").classList.remove("open");
  renderNav();
  renderDashboard();
}

function renderTerminal() {
  const lines = [
    "You    deploy 4vCPU 8GB Mumbai",
    "       Finding best node in Mumbai...",
    "       Balance: INR 240.00 available",
    "       Spinning up vm-mum-a8f3...",
    "OK     VM live! IP: 103.45.22.17",
    "       SSH: ssh root@103.45.22.17",
    "       Billing: INR 0.0012/sec · Pay-per-second",
    "You    topup 500 upi",
  ];
  const body = document.getElementById("terminalBody");
  body.innerHTML = lines
    .map((line, index) => `<div class="terminal-line ${index === lines.length - 1 ? "cursor" : ""}" style="animation-delay:${index * 0.4}s">${line}</div>`)
    .join("");
}

function renderNav() {
  const nav = document.getElementById("dashboardNav");
  nav.innerHTML = sections
    .map(
      (group) => `
      <div class="nav-section">
        <p class="nav-section-title">${group.title}</p>
        ${group.items
          .map(([id, label, icon, badge]) => {
            const badgeClass = badge === "3" ? "mini-badge red" : "mini-badge";
            return `<button class="nav-item ${state.section === id ? "active" : ""}" data-section="${id}">
              <span><code>${icon}</code>${label}</span>
              ${badge ? `<em class="${badgeClass}">${badge}</em>` : ""}
            </button>`;
          })
          .join("")}
      </div>`
    )
    .join("");
  nav.querySelectorAll("[data-section]").forEach((el) => el.addEventListener("click", () => setSection(el.dataset.section)));
}

function renderDashboard() {
  const [title, subtitle] = titles[state.section];
  document.getElementById("pageTitle").textContent = title;
  document.getElementById("pageSubtitle").textContent = subtitle;
  const content = document.getElementById("dashboardContent");
  content.innerHTML = pages[state.section]();
  bindPageActions();
}

function bindPageActions() {
  document.querySelectorAll("[data-modal]").forEach((el) => {
    el.addEventListener("click", () => openModal(el.dataset.modal));
  });
  document.querySelectorAll("[data-pick]").forEach((el) => {
    el.addEventListener("click", () => {
      const [key, value] = el.dataset.pick.split(":");
      state[key] = value;
      renderDashboard();
    });
  });
}

function metric(label, value, change, color = "") {
  return `<article class="card metric"><small>${label}</small><strong class="${color}">${value}</strong><p class="change">${change}</p></article>`;
}

function badge(text, variant) {
  return `<span class="badge ${variant}">${text}</span>`;
}

function table(headers, rows) {
  return `<div class="card table-wrap"><table class="table"><thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
    .join("")}</tbody></table></div>`;
}

function empty(title, desc, cta = "") {
  return `<div class="card empty-state"><i>--</i><h3>${title}</h3><p>${desc}</p>${cta}</div>`;
}

function option(key, value, title, sub) {
  const selected = state[key] === value ? "selected" : "";
  return `<button class="option-card ${selected}" data-pick="${key}:${value}"><strong>${title}</strong><small>${sub}</small></button>`;
}

function bars(values) {
  return `<div class="bars">${values.map((v, i) => `<span style="height:${v}%;animation-delay:${i * 0.025}s"></span>`).join("")}</div>`;
}

const pages = {
  instances() {
    return `
      <div class="metric-grid">
        ${metric("Total Instances", "1", "deployed today", "accent")}
        ${metric("Running", "1", "All healthy", "green-text")}
        ${metric("Stopped", "0", "No stopped VMs")}
        ${metric("This Month", "INR 43.20", "Pay-per-second", "accent")}
      </div>
      ${table(
        ["Name", "Status", "Region", "Spec", "IP", "INR/sec", "Actions"],
        instances.map((vm) => [
          `<code>${vm.name}</code>`,
          badge(vm.status, "run"),
          `India · ${vm.region}`,
          `<code>${vm.spec}</code>`,
          `<code class="accent">${vm.ip}</code>`,
          `<code class="green-text">${vm.price}</code>`,
          `<button class="btn ghost">SSH</button> <button class="btn ghost">Console</button> <button class="btn danger">Stop</button>`,
        ])
      )}
      <article class="card telegram-panel">
        <div><h3>Manage via Telegram</h3><p>Deploy, stop, and monitor VMs from @SmartAICloudBot.</p></div>
        <button class="btn primary">Open Bot</button>
      </article>`;
  },

  deploy() {
    const current = plans.find((plan) => plan[0] === state.selectedSize) || plans[0];
    return `
      <div class="deploy-grid">
        <div class="form-stack">
          <article class="card"><h3>Region</h3><div class="region-row">
            ${["Mumbai", "Delhi", "Bangalore", "Singapore", "Frankfurt"].map((r) => option("selectedRegion", r, r, r === "Mumbai" || r === "Delhi" || r === "Bangalore" ? "India region" : "Global region")).join("")}
          </div></article>
          <article class="card"><h3>Instance Size</h3><div class="option-grid">
            ${plans.map((p) => option("selectedSize", p[0], p[0], `${p[1]} · ${p[2]}`)).join("")}
            ${option("selectedSize", "Custom", "Custom", "Define your own · Contact us")}
          </div></article>
          <article class="card"><h3>Operating System</h3><div class="option-grid">
            ${["Ubuntu 22.04 LTS", "Debian 12 Stable", "CentOS 9 Stream", "Alpine Minimal", "Windows 2022 Server"].map((os) => option("selectedOS", os, os, "Ready image")).join("")}
          </div></article>
          <article class="card"><h3>Details</h3><div class="field-grid">
            <div class="field"><label>Instance Name</label><input value="my-server-01" /></div>
            <div class="field"><label>SSH Key</label><select><option>harsh-macbook (default)</option><option>Add new...</option></select></div>
          </div></article>
          <div class="actions-row"><button class="btn ghost">Cancel</button><button class="btn primary">Create Instance</button></div>
        </div>
        <aside class="card summary-card">
          <h3>Summary</h3>
          <div class="summary-row"><span>Region</span><strong>${state.selectedRegion}</strong></div>
          <div class="summary-row"><span>Size</span><strong>${current[0]} · ${current[1].split(" · ")[0]}</strong></div>
          <div class="summary-row"><span>OS</span><strong>${state.selectedOS.replace(" LTS", "")}</strong></div>
          <div class="summary-row"><span>Per second</span><strong>${current[2].replace("/s", "")}</strong></div>
          <div class="summary-row"><span>Per hour</span><strong>${current[3]}</strong></div>
          <div class="summary-row"><span>Est. monthly</span><strong>${current[4]}</strong></div>
          <div class="info-box">Pay only for what you use. Billing stops on destroy.</div>
        </aside>
      </div>`;
  },

  database() {
    return `<div class="metric-grid">${metric("Clusters", "0", "None yet")}${metric("Storage", "0 GB", "No data")}${metric("Connections", "0", "Idle")}${metric("Cost/mo", "INR 0", "No spend")}</div>${empty("No clusters yet", "Create PostgreSQL, MySQL, or Redis in one region.", '<button class="btn primary" data-modal="db">Create Cluster</button>')}`;
  },

  storage() {
    return `<div class="metric-grid">${metric("Volumes", "0", "None attached")}${metric("Total Size", "0 GB", "No allocation")}${metric("Snapshots", "0", "No backups")}${metric("Cost/mo", "INR 0", "No spend")}</div>${empty("No volumes yet", "Add block storage volumes and snapshots when your app grows.")}`;
  },

  networks() {
    return `<div class="two-col">${empty("No VPC networks", "Create private networks for isolated services.")}${empty("No floating IPs", "Reserve public IPs and attach them to instances.")}</div>`;
  },

  firewall() {
    return empty("No rules yet", "Add inbound and outbound rules for SSH, HTTP, HTTPS, or custom ports.", '<button class="btn primary">Add Rule</button>');
  },

  marketplace() {
    return `<article class="card wip-banner">Marketplace is under development. Check back soon.</article><div class="feature-grid"><article class="card muted-card"><h3>Docker</h3><p>One-click container runtime.</p></article><article class="card muted-card"><h3>Kubernetes</h3><p>Managed clusters for production apps.</p></article><article class="card muted-card"><h3>Grafana</h3><p>Metrics dashboards and alerts.</p></article></div>`;
  },

  subscriptions() {
    return empty("No subscriptions", "Recurring products and managed platform services will appear here.");
  },

  wallet() {
    return `
      <div class="two-col">
        <article class="card balance-card"><small>Available Balance</small><span class="amount">INR 240.00</span><p>Approx. $2.88 USD · 0.0024 XDC</p><button class="btn primary" data-modal="topup">Top Up</button></article>
        <article class="card"><h3>Top Up Methods</h3><div class="two-col"><button class="option-card selected"><strong>UPI</strong><small>GPay · PhonePe · Paytm</small></button><button class="option-card"><strong>Crypto</strong><small>XDC · USDT · USDC</small></button></div><br><button class="btn primary" data-modal="topup">Top Up Wallet</button></article>
      </div>
      <article class="card" style="margin-top:14px"><h3>Usage</h3><p><strong>INR 43.20</strong> this month of INR 500 limit</p><div class="progress"><span></span></div><p>8.6% of monthly budget used</p></article>
      <div style="margin-top:14px">${table(["Description", "Type", "Amount", "Date"], transactions.map((t) => [t[0], badge(t[1], t[1] === "Credit" ? "run" : "stop"), `<code>${t[2]}</code>`, t[3]]))}</div>`;
  },

  kyc() {
    return table(["Item", "Status", "Action"], [
      ["Email Verified · harshg@gmail.com", badge("Verified", "run"), ""],
      ["Phone Number · Not verified", badge("Pending", "pend"), '<button class="btn ghost">Verify</button>'],
      ["Government ID Aadhaar/PAN · Not submitted", badge("Required", "stop"), '<button class="btn ghost">Upload</button>'],
    ]);
  },

  billing() {
    return `<div class="metric-grid">${metric("Balance", "INR 240", "Available", "accent")}${metric("This Month", "INR 43.20", "In progress")}${metric("Last Month", "INR 0", "No spend")}${metric("Total Spent", "INR 43.20", "Lifetime")}</div>${table(["Invoice", "Amount", "Status", "Action"], [["June 2026", "INR 43.20", badge("In Progress", "pend"), '<button class="btn ghost">Download</button>']])}`;
  },

  referrals() {
    return `<article class="card"><small>Referral Code</small><h3 class="mono accent">HARSH-CLOUD</h3><p>Share this code. Friends get INR 100 free credits. You get INR 50 per referral.</p></article><div class="metric-grid" style="margin-top:14px">${metric("Referrals", "0", "No invites yet")}${metric("Earned", "INR 0", "Available rewards")}${metric("Pending", "INR 0", "Awaiting activation")}${metric("Next Bonus", "INR 50", "Per referral", "accent")}</div>`;
  },

  analytics() {
    return `<div class="metric-grid">${metric("Uptime", "99.9%", "Last 30 days", "green-text")}${metric("CPU Avg", "12%", "Healthy")}${metric("RAM Avg", "34%", "Normal")}${metric("Bandwidth", "2.4 GB", "This month")}</div><div class="mini-chart-grid"><article class="card"><h3>CPU Usage (24h)</h3>${bars([12, 18, 14, 28, 22, 31, 19, 15, 11, 13, 26, 35, 28, 21, 19, 17, 22, 25, 18, 15, 12, 16, 14, 20])}</article><article class="card"><h3>Spend (30 days)</h3>${bars([1, 1, 2, 1, 1, 3, 2, 2, 3, 4, 2, 1, 2, 2, 3, 4, 5, 3, 3, 4, 6, 8, 12, 100])}</article></div>`;
  },

  support() {
    return `<div class="two-col"><article class="card"><h3>New Ticket</h3><div class="field"><label>Subject</label><input placeholder="Billing question" /></div><br><div class="field"><label>Category</label><select><option>Technical</option><option>Billing</option><option>Account</option></select></div><br><div class="field"><label>Message</label><textarea placeholder="Tell support what happened"></textarea></div><br><button class="btn primary">Submit</button></article><article class="card"><h3>Quick Help</h3><p>Documentation</p><p>Telegram</p><p>Twitter</p><p>Discord</p></article></div><div style="margin-top:14px">${empty("No recent tickets", "Submitted tickets will show up here.")}</div>`;
  },

  settings() {
    return `<div class="two-col"><article class="card"><h3>Profile</h3><div class="field"><label>Full Name</label><input value="Harsh G." /></div><br><div class="field"><label>Email</label><input value="harshg@gmail.com" /></div><br><button class="btn primary">Save</button></article><article class="card"><h3>API Keys</h3><p class="mono">sk_live_••••••••••••9a1</p><button class="btn ghost">Reveal</button> <button class="btn ghost">Regenerate</button> <button class="btn primary">New</button></article></div><article class="card telegram-panel"><div><h3>Telegram Bot</h3><p>Not connected. Link your Telegram account to manage infra from chat.</p></div><button class="btn primary">Connect</button></article>`;
  },

  telegram() {
    return `<article class="card telegram-panel"><div><h3>@SmartAICloudBot</h3><p>Deploy, inspect, stop, destroy, top up, and check balances from Telegram.</p></div><div><button class="btn primary">Open Bot</button> <button class="btn ghost">View Docs</button></div></article><div style="margin-top:14px">${table(["Command", "Description", "Example"], [["/deploy", "Spin up a new VM", "/deploy 4vCPU Mumbai"], ["/status", "List all running VMs", "/status"], ["/stop", "Stop a VM", "/stop harsh-vm-01"], ["/destroy", "Delete a VM permanently", "/destroy harsh-vm-01"], ["/topup", "Add wallet credits", "/topup 500 upi"], ["/balance", "Check wallet balance", "/balance"]])}</div>`;
  },
};

function openModal(type) {
  const content = document.getElementById("modalContent");
  if (type === "db") {
    content.innerHTML = `<h3>Create Cluster</h3><div class="field"><label>Cluster Name</label><input value="prod-postgres-01" /></div><br><div class="field"><label>Engine</label><select><option>PostgreSQL</option><option>MySQL</option><option>Redis</option></select></div><br><div class="field"><label>Region</label><select><option>Mumbai</option><option>Delhi</option><option>Bangalore</option></select></div><br><button class="btn primary">Create Cluster</button>`;
  } else {
    content.innerHTML = `<h3>Top Up Wallet</h3><p>Choose a payment rail and amount.</p><div class="field"><label>Amount</label><input value="500" /></div><br><div class="field"><label>Method</label><select><option>UPI · GPay</option><option>UPI · PhonePe</option><option>XDC</option><option>USDT</option></select></div><br><button class="btn primary">Continue</button>`;
  }
  document.getElementById("modalOverlay").classList.add("open");
  document.getElementById("modalOverlay").setAttribute("aria-hidden", "false");
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.getElementById("modalOverlay").setAttribute("aria-hidden", "true");
}

init();
