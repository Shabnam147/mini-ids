# 🛡️ Mini IDS Dashboard

### Network Threat Detection & SOC Monitoring Lab

A lightweight, educational **Intrusion Detection System (IDS)** that demonstrates how a Security Operations Center (SOC) can transform network activity into prioritized and investigable security alerts.

The Mini IDS combines **signature-based detection** and **anomaly-based detection** to identify suspicious web and network activity, assign risk levels, and support security alert investigation.

> **Note:** All traffic and alerts displayed by this project are simulated **DEMO / LAB DATA**.

## 🚀 Key Features

* 🔍 Signature-based threat detection
* 📊 Anomaly-based detection
* ⚠️ Risk scoring and severity classification
* 🚨 SOC-style security alerts
* 🔎 Alert investigation and triage
* 🌐 Network activity monitoring
* 📈 Security event visualization
* 🛡️ Simulated incident response workflow

## 🎯 Threats Detected

The system demonstrates detection of:

* **Port Scanning** — identifies repeated connection attempts across multiple ports
* **SQL Injection** — detects common SQL injection payload patterns
* **Cross-Site Scripting (XSS)** — identifies suspicious script payloads
* **Directory Traversal** — detects path traversal patterns such as `../`
* **Credential Exposure** — flags potentially insecure credential transmission
* **Denial of Service (DoS)** — identifies abnormal traffic volume and repeated requests
* **Anomalous Behavior** — detects traffic patterns that deviate from expected behavior
* **Unauthorized Activity** — identifies suspicious network behavior

## 🔬 Detection Approach

### Signature-Based Detection

Matches network activity against known attack patterns.

Examples include:

* SQL injection payloads
* XSS payloads
* Directory traversal patterns
* Credential exposure indicators

This approach is fast and precise for known attack patterns.

### Anomaly-Based Detection

Identifies behavior that differs significantly from an expected baseline.

Examples include:

* Unusual traffic spikes
* High request volume
* Port scanning behavior
* Abnormal connection frequency

Using both approaches allows the system to identify both **known attack patterns and suspicious behavioral anomalies**.

## 🔄 SOC Investigation Workflow

```text
Network Activity
       ↓
Detection Engine
       ↓
Threat Identification
       ↓
Risk / Severity Scoring
       ↓
Alert Generation
       ↓
SOC Analyst Investigation
       ↓
Response / Escalation
       ↓
Prevention
```

The project demonstrates the type of workflow used by SOC analysts when investigating security events.

## 🧰 Technology Stack

| Technology | Purpose                                    |
| ---------- | ------------------------------------------ |
| HTML5      | Frontend structure                         |
| CSS3       | Dashboard styling                          |
| JavaScript | Frontend logic and detection functionality |
| Node.js    | Backend runtime                            |
| Express.js | Detection/API engine                       |
| MongoDB    | Event and alert storage                    |
| PCAP       | Packet capture / network data              |
| Helmet     | API security                               |
| JWT        | Authentication                             |
| Git / npm  | Development and package management         |

## 📁 Project Structure

```text
mini-ids/
├── css/
├── js/
├── alerts.html
├── architecture.html
├── business-impact.html
├── dashboard.html
├── documentation.html
├── index.html
├── threats.html
└── README.md
```

## 🌐 Live Demo

**Mini IDS Dashboard:**
https://mini-ids.netlify.app/

**GitHub Repository:**
https://github.com/Shabnam147/mini-ids

## 💡 Why I Built This

I built this project to move beyond cybersecurity theory and gain practical experience with **threat detection, network security, alert analysis, risk assessment, and SOC workflows**.

It demonstrates how raw security events can be transformed into actionable alerts that an analyst can investigate and prioritize.

## 👩‍💻 Skills Demonstrated

* Intrusion Detection
* Threat Detection
* Network Security
* SOC Operations
* Security Alert Triage
* Incident Investigation
* Risk Assessment
* Signature-Based Detection
* Anomaly-Based Detection
* Web Security
* JavaScript
* Node.js / Express
* MongoDB
* API Security
* Git / GitHub

---

### 📌 Project Status

**Educational / Portfolio Project**

Designed for learning, demonstration, and SOC/cybersecurity portfolio purposes. All displayed security events are simulated laboratory data.
