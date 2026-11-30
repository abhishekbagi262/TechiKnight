# 🛡️ NOVA_Mitra — Intelligent Emergency Decision-Support Assistant
> *"When disaster strikes, seconds turn into lifetimes. NOVA_Mitra turns panic into prioritized action."*

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0.7-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7.2-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.17-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Emergency Protocol](https://img.shields.io/badge/Dispatch-108_Medical_%7C_112_Fire_%7C_100_Police-red)](#-the-triage-trio-emergency-protocol)

---

## 📖 The Story Behind NOVA_Mitra

In high-stress emergencies — an active house break-in in the middle of the night, a sudden cardiac collapse of a loved one, or rapidly rising monsoon floodwaters — the human brain undergoes **acute sympathetic nervous system arousal** (the "fight-or-flight" response). 

During this state:
- **Cognitive Tunneling Occurs**: Peripheral awareness drops, reading comprehension degrades, and memory retrieval fails. People forget simple emergency phone numbers or frantically search generic search engines, wading through walls of SEO-bloated articles or medical jargon.
- **The "Freeze" Dilemma**: Victims waste critical minutes hesitating on what to do first. Confront an intruder or lock the door? Throw water on a grease fire or evacuate? Move an accident victim or leave the helmet on?
- **Network Degradation**: Cellular towers frequently congest or collapse during localized disasters or cloudburst floods, rendering heavy cloud-dependent LLM chatbots completely useless.

**NOVA_Mitra** (*Mitra* = Friend / Guardian) was engineered from the ground up to solve these exact human factors:
1. **Zero-Fluff, Sub-Millisecond Guidance**: No conversational pleasantries during peril. The user receives prioritized, numbered survival steps within milliseconds.
2. **Deterministic Offline Resilience**: Operates at 100% functionality without internet. Built with a local stateful decision-tree engine that requires zero external API keys.
3. **Multi-Turn Contextual Awareness**: It remembers the evolving crisis. When a user tells NOVA_Mitra *"There is a thief in my house"* and then whispers *"I am hiding in my bedroom"*, the assistant does not repeat general intruder advice — it immediately pivots to bedroom-barricade defense, phone silencing, and discreet dispatch.

---

## ⚡ The Triage Trio: Emergency Protocol

NOVA_Mitra adheres to India's dedicated and unified dispatch routing:

```
┌─────────────────────────────────────────────────────────────┐
│                   🚨 THE TRIAGE TRIO                        │
├─────────────────┬───────────────────────┬───────────────────┤
│ Medical Crisis  │ Fire & Disaster       │ Police & Threat   │
│ 🚑 DIAL 108     │ 🚒 DIAL 112           │ 🚔 DIAL 100       │
│ Ambulance / CPR │ Fire Rescue / NDRF    │ Break-in / Stalker│
└─────────────────┴───────────────────────┴───────────────────┘
```

- **🚑 Dial 108 — Medical Emergency**: Direct dispatch for Advanced Life Support (ALS) ambulances, EMT teams, cardiac arrest, and acute trauma.
- **🚒 Dial 112 — Fire & Disaster Hazard**: Structure fires, smoke inhalation defense, flood evacuations, and state disaster relief.
- **🚔 Dial 100 — Police & Intrusion**: Active burglaries, home break-ins, assault threats, stalkers, and immediate law enforcement intervention.

---

## 🧠 Architecture: Context-Aware Decision Engine

NOVA_Mitra utilizes a **Hybrid Dual-Engine Architecture** that combines deterministic local intelligence with optional cloud AI expansion:

```
                     ┌───────────────────────────────┐
                     │      User Emergency Prompt    │
                     └───────────────┬───────────────┘
                                     │
                     ┌───────────────▼───────────────┐
                     │    Context & Intent Parser    │
                     │  (Analyzes Active Category    │
                     │   + Historical Conversation)  │
                     └───────────────┬───────────────┘
                                     │
                   ┌─────────────────┴─────────────────┐
                   │                                   │
       [ Gemini API Key Set? ]                         │ [ No API Key / Offline ]
                   │                                   │
        ┌──────────▼──────────┐              ┌─────────▼─────────┐
        │  Gemini 1.5 Flash   │              │ NOVA_Mitra Local  │
        │  Generative Stream  │              │ Decision Engine   │
        └──────────┬──────────┘              └─────────┬─────────┘
                   │ (Failover / Offline)              │
                   └─────────────────┬─────────────────┘
                                     │
                     ┌───────────────▼───────────────┐
                     │   Structured Response Schema  │
                     ├───────────────────────────────┤
                     │ 1. Urgency Level Badge        │
                     │ 2. Immediate Step-1 Directive │
                     │ 3. Chronological Steps        │
                     │ 4. Crucial Prohibitions       │
                     │ 5. Situational Follow-Up      │
                     │ 6. Instant One-Tap Call (112) │
                     └───────────────────────────────┘
```

### 12 Hardened Emergency Classifications:
1. **Theft / Home Intrusion**: Hiding, barricading, silence protocol, no-confrontation directives.
2. **Medical Emergency**: Unresponsiveness, dispatcher-guided CPR (100–120 bpm rhythm), stroke FAST check, choking.
3. **Fire & Smoke Hazard**: Escape over extinguishment, 30cm floor crawl, back-of-hand door temperature checks.
4. **Road Accident**: Good Samaritan law protection, traffic safety perimeter, spine immobilization, helmet preservation.
5. **Flood & Inundation**: Electrical breaker isolation, moving water warnings (15cm foot / 30cm car sweep thresholds).
6. **Earthquake Tremors**: Drop, Cover, and Hold On; window avoidance; post-tremor gas leak checks.
7. **Gas Leak / LPG Hazard**: Strict anti-switch spark rule, natural ventilation, perimeter clearance.
8. **Electrical Hazard**: 10-meter ground voltage perimeter, dry non-conductive barriers.
9. **Personal Safety / Stalker**: Public haven navigation, live location broadcasting, high-decibel deterrence.
10. **Domestic Violence**: Discreet room securing, 1091 Women Helpline & 100 Police integration.
11. **Missing Person**: Search grid prioritisation, 1098 Childline, descriptive asset logging.
12. **Preparedness**: 72-hour survival Go-Bag provisions (water, dry rations, first-aid, power banks).

---

## 🎨 Visual Design Philosophy

NOVA_Mitra intentionally abandons the dark, glowing, crypto-dashboard tropes of modern hackathons in favor of an **editorial emergency response system**:

- **Canvas (`#F4F6F8`) & Surface (`#FFFFFF`)**: Crisp, daylight-readable, glare-resistant interface designed for high-stress clarity.
- **Deep Navy (`#101C2C`)**: Authoritative, legible typography adhering to WCAG AAA accessibility contrast ratios.
- **Emergency Red (`#D92D3A`)**: Reserved strictly for high-urgency directives, warnings, and emergency call buttons.
- **No Decorative Clutter**: Zero unnecessary animations, no distracting parallax, no confusing iconography — every pixel serves a survival function.

---

## 🕹️ Interactive Features

| Capability | Technical Mechanism | Survival Benefit |
| :--- | :--- | :--- |
| **GPS Coordinate Broadcast** | HTML5 Geolocation API | Formats latitude & longitude for instant 1-click clipboard copy to read aloud to 112/108 dispatchers. |
| **Zero-Fabrication Facility Search** | Google Maps Search API | Generates real-time, verified queries for nearby trauma hospitals, police stations, and fire brigades without hallucinating bed availability. |
| **72-Hour Kit Checklist** | Browser `LocalStorage` | Dynamic progress gauge tracking 12 critical survival provisions; works completely offline. |
| **Multi-Language Support** | In-Memory i18n Dictionary | Instant toggling between **English**, **Hindi (हिंदी)**, and **Kannada (ಕನ್ನಡ)**. |
| **Voice In & Voice Out** | Web Speech API | Hands-free voice speech-to-text input and audio readout of urgent instructions for visually impaired or injured users. |
| **Personal ICE Manager** | Persistent Client DB | Stores personal In-Case-of-Emergency next-of-kin contacts for one-tap calling. |

---

## 🧪 Validated Multi-Turn Scenarios

The test harness in `test-nova.cjs` executes and validates multi-turn conversation states:

```bash
node test-nova.cjs
```

```
--- EXECUTING NOVA_MITRA PART 9 CONVERSATION TESTS ---
✓ TEST 1 (Thief in house): PASSED - Intruder safety instructions & 100 Police priority provided.
✓ TEST 2 (I am hiding in my bedroom): PASSED - Context-aware continuation recognized.
✓ TEST 3 (Should I confront him?): PASSED - Strictly advises not to confront intruder.
✓ TEST 4 (Fire in kitchen): PASSED - Kitchen fire evacuation & 112 priority given.
✓ TEST 5 (Father collapsed & unresponsive): PASSED - Medical CPR & 108 Ambulance protocol triggered.
✓ TEST 6 (What should I pack in an emergency kit?): PASSED - Informational kit guidance, no false alarm.
✓ TEST 7 (The person has left my house): PASSED - Adapted advice: stay secure, preserve evidence, call 100.
✓ TEST 8 (Thanks): PASSED - Natural closure without restarting emergency workflow.

======================================================
ALL 8 MANDATORY NOVA_MITRA TESTS PASSED WITH 100% SUCCESS
======================================================
```

---

## 💻 Quickstart: Running Locally

### 1. Prerequisites
- **Node.js** >= 18.0.0 (Tested on Node v24.19)
- **npm** >= 9.0.0

### 2. Setup & Installation
```bash
# Clone the repository
git clone https://github.com/your-username/nova-mitra.git
cd nova-mitra

# Install dependencies
npm install
```

### 3. Launch Development Server
```bash
npm run dev
```
Navigate to **[http://localhost:5173](http://localhost:5173)** in your browser.

### 4. Build for Production
```bash
npm run build
npm run preview
```

---

## 🚢 Pushing to Your GitHub Repository

To push this codebase to your own GitHub account:

```bash
# 1. Create a new repository on https://github.com/new (e.g., "nova-mitra")

# 2. Add your repository remote URL
git remote add origin https://github.com/<YOUR-GITHUB-USERNAME>/<YOUR-REPO-NAME>.git

# 3. Rename branch to main (if preferred) and push
git branch -M main
git push -u origin main
```

---

## ⚖️ Safety & Ethical Compliance

1. **NOVA_Mitra is an informational decision-support tool**: It does **not** replace professional first responders and does not autonomously dispatch emergency services.
2. **Never delay dialing emergency dispatch**: In any life-threatening situation, immediately dial **108** (Medical), **112** (Fire), or **100** (Police).
3. **Privacy by Design**: No personal GPS coordinates, voice recordings, or emergency contacts are transmitted to external ad trackers or centralized storage. All user data resides strictly within client-side `LocalStorage`.

---

<div align="center">
  <sub>Built with ❤️ for public safety and resilient emergency response.</sub>
</div>
