# Stephen Michael S

Software Engineer in Semarang, Indonesia · Wear OS / Android (Kotlin) · Backend & Full-Stack Systems (Python, TypeScript, Node.js)

[LinkedIn](https://www.linkedin.com/in/stephmichaels/) · [NiroWear](https://michaelxdips.github.io/NiroWear/) · [Repositories](https://github.com/michaelxdips?tab=repositories)

---

I build constrained client software, deterministic backend pipelines, and transactional web applications. Across mobile and web work, I focus on on-device security, fail-closed data flows, concurrency safety, and automated test and release verification.

## Featured Projects

### [NiroWear](https://github.com/michaelxdips/NiroWear)
Bring-your-own-key AI chat client for Wear OS (API 30+, 384-480 px round and square watches), written in Kotlin and Jetpack Compose Material 3. MIT licensed · [Product site](https://michaelxdips.github.io/NiroWear/) · [Releases](https://github.com/michaelxdips/NiroWear/releases/latest)

- **Watch-native document rendering & streaming:** Custom `ResponseParser` and lazy `RenderUnit` pipeline rendering Markdown, native LaTeX math (JLaTeXMath bounded bitmaps with readable fallback), 24-line lazy code chunks, and multi-column tables unwrapped into labelled vertical records. Coalesces SSE deltas at a 16 ms frame budget across explicit OpenAI Responses, OpenAI-compatible, Gemini, and Anthropic adapters.
- **On-device security & LAN pairing:** Encrypts API keys with Android Keystore AES-256-GCM (`FLAG_SECURE`, fail-closed, `allowBackup=false`). Phone-to-watch setup runs a single-use local HTTPS listener secured with ECDH P-256, HKDF-SHA256, AES-256-GCM, and 6-digit SAS verification.
- **Automated verification & release CI:** GitHub Actions pipeline running JVM unit tests, Android Lint, ktlint, Wear OS API 34 emulator UI smoke tests, EN/ID string parity checks, Gradle verification metadata, and signed APK releases.

### [WartaPasar (Ronce)](https://github.com/michaelxdips/WartaPasar)
Offline-first deterministic editorial engine for Indonesia Stock Exchange (IDX) market news, built with Python, SQLite, and a static Next.js / TypeScript reader.

- **Fail-closed editorial pipeline:** Enforces five explicit stages: atomic provider archiving, cutoff-bounded deterministic replay, strict numeric claim provenance review (currency, scale, period, and source), hash-bound edition approval, and a preflight publish gate backed by a durable offline outbox.
- **Verification:** Covered by 252 Python `unittest` cases, a local operator workbench (`workbench.py`), and a browser smoke harness for the `web/` reader.

### [Telkom Management Inventory V2](https://github.com/michaelxdips/Telkom-ManagementInventoryV2)
Web-based office supplies (ATK) inventory and request management system built with React 19, Vite, Node.js, Express, MySQL, and Docker.

- **Concurrency & access control:** Uses MySQL ACID transactions with row-level locking to enforce zero-minus stock guarantees under concurrent approvals, paired with 3-tier RBAC, stateless JWT + Bcrypt authentication, Helmet.js, rate limiting, and full audit logging.
- **Operational workflow:** Two-stage approval workflow with real-time Server-Sent Events (SSE) notifications, stock opname snapshots, Excel bulk import, and Excel/PDF reporting.

## Technical Skills

| Area | Skills & Technologies |
|---|---|
| **Mobile & Wear OS** | Kotlin, Jetpack Compose (Wear OS Material 3), Room (SQLite), DataStore, OkHttp, `kotlinx.serialization`, Android Keystore, JLaTeXMath, Gradle (verification metadata, Android Lint, ktlint) |
| **Web & Frontend** | TypeScript, JavaScript, React 19, Next.js, Vite, HTML, CSS Modules, Server-Sent Events (SSE) |
| **Backend & Data** | Python, Node.js, Express, MySQL (ACID transactions, row-level locking), SQLite, REST APIs, JWT + Bcrypt, RBAC, Helmet.js |
| **Security & Protocols** | AES-256-GCM, ECDH P-256, HKDF-SHA256, SAS verification, TLS/HTTPS LAN pairing, fail-closed API and publish gates |
| **Testing & Delivery** | GitHub Actions CI/CD, JUnit, Android instrumented emulator tests, Python `unittest`, Docker & Docker Compose, GitHub Pages, signed APK release automation |

## Connect

Open to software engineering opportunities (Android / Wear OS, backend, or full-stack) and open-source collaboration: [linkedin.com/in/stephmichaels](https://www.linkedin.com/in/stephmichaels/)
