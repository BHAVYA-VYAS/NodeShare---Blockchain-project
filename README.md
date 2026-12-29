# NodeShare — Decentralized Cloud Computing Marketplace

A full-stack prototype for a decentralized GPU/compute and storage marketplace, built with React, Vite, Tailwind CSS, and Express. It combines live public market data (CoinGecko and Vast.ai) with an in-memory backend and interactive Web3-style workflows.

## Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS 3, React Router DOM 6, Framer Motion, Lucide React
- **Backend:** Node.js (ESM), Express 4, CORS, dotenv
- **Dev Tooling:** Concurrently (runs backend and frontend together from root), PostCSS, Autoprefixer

## Implemented vs. Simulated Scope

### Implemented
- **REST API (`backend/server.js`):** Express server handling marketplace listings, filtering/sorting, provider resource registration, rental requests, decentralized storage endpoints, contact submissions, and health checks.
- **Live Public Market Data + Offline Fallback:** Fetches GPU node offers from the public Vast.ai API (`console.vast.ai/api/v0/bundles`) and token prices from the public CoinGecko API (`api.coingecko.com/api/v3/simple/price`), falling back to an in-memory dataset when offline or rate-limited.
- **Multi-Page Frontend (`frontend/src/`):** Marketplace browser, resource detail pages, compute cost calculator, provider and client dashboards, decentralized storage hub, wallet overview, analytics charts, admin panel, and authentication UI.

### Simulated / Prototype Scope
- **In-Memory Persistence:** All newly listed compute nodes, storage providers, uploaded file records, and rental state live in memory (`backend/server.js` and `frontend/src/context/AppContext.jsx`) and reset on restart.
- **Mocked Web3 & Compute Flows:** Smart-contract escrow, proof-of-storage verification, IPFS/Filecoin pinning, wallet deposits/withdrawals, and Jupyter notebook session URLs (`198.51.100.42:8888` with generated `ns_*` tokens) are simulated.
- **Mock Auth & Static Links:** `AuthPage.jsx` uses client-side state rather than a real identity provider, and `WalletPage.jsx` links to `https://etherscan.io` rather than live transaction hashes.

## Architecture

```text
Browser (http://localhost:3000)
   │
   ▼
Vite Dev Server + React SPA (frontend/)
   │  /api/* proxied via frontend/vite.config.js
   ▼
Express API Server (http://localhost:5000, backend/server.js)
   ├── In-memory state (nodes, storage providers, file records)
   └── Optional public HTTP fetches (Vast.ai & CoinGecko, with fallback data)
```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/marketplace` | List/filter compute nodes (`search`, `type`, `region`, `minPrice`, `maxPrice`, `sortBy`) |
| `GET` | `/api/marketplace/:id` | Get details for a single compute node |
| `POST` | `/api/marketplace/refresh` | Re-fetch live CoinGecko prices and Vast.ai offers |
| `GET` | `/api/crypto-prices` | Get cached USD prices and 24h changes |
| `GET` | `/api/stats` | Aggregated node count, TFLOPS, and network metrics |
| `POST` | `/api/provider/resources` | Register a new compute node in memory |
| `POST` | `/api/client/rent` | Simulate renting a node and generate a mock Jupyter URL |
| `GET` | `/api/storage/providers` | List simulated storage providers |
| `POST` | `/api/storage/providers/register` | Register a simulated storage provider |
| `GET` | `/api/storage/files` | List simulated stored files |
| `POST` | `/api/storage/upload` | Simulate uploading a file and generating a mock CID |
| `POST` | `/api/storage/verify-proof` | Simulate proof-of-storage verification for a file |
| `POST` | `/api/storage/permissions` | Update simulated file access permissions |
| `POST` | `/api/contact` | Handle contact form submission |

## Folder Structure

```text
.
├── .env.example          # Environment variable template
├── .gitignore            # Git ignore rules
├── LICENSE               # MIT License
├── README.md             # Project documentation
├── package.json          # Root scripts (concurrently)
├── backend/
│   ├── package.json      # Express backend dependencies
│   ├── package-lock.json
│   └── server.js         # Express API and in-memory state
└── frontend/
    ├── index.html
    ├── package.json      # React + Vite + Tailwind dependencies
    ├── package-lock.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vite.config.js    # Vite config and /api proxy
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── context/      # AppContext state management
        └── components/   # Pages, dashboards, and UI modals
```

## Getting Started

### Prerequisites

- **Node.js** (v18+ or v20 LTS recommended) and **npm**

### 1. Clone and Install Dependencies

```bash
git clone https://github.com/BHAVYA-VYAS/NodeShare---Blockchain-project.git
cd NodeShare---Blockchain-project

# Install root, backend, and frontend dependencies
npm install
npm install --prefix backend
npm install --prefix frontend
```

### 2. Environment Setup

Copy the example environment file if you want to customize the backend port:

```bash
cp .env.example backend/.env
```

- `PORT` (optional): Backend Express port, defaults to `5000`.
- `frontend/vite.config.js` proxies `/api` to `http://localhost:5000`. If you change `PORT`, update the proxy target in `frontend/vite.config.js` to match.

### 3. Run the Application

**Option A: Combined (root directory)**

```bash
npm run dev
```

*(Or run `npm start` from the root to start the backend without `--watch` alongside the Vite dev server.)*

**Option B: Separate Terminals**

```bash
# Terminal 1: Backend (http://localhost:5000)
cd backend
npm run dev

# Terminal 2: Frontend (http://localhost:3000)
cd frontend
npm run dev
```

Open **http://localhost:3000** in your browser.

## Roadmap / Next Steps

- Replace in-memory state with a persistent database (e.g., PostgreSQL or MongoDB).
- Deploy real escrow and payment smart contracts to an EVM testnet and connect via ethers.js/viem.
- Integrate a real IPFS pinning service (e.g., Pinata or a local Kubo node) for storage uploads.
- Replace simulated authentication and mock Jupyter session endpoints with real auth (SIWE / OAuth) and container orchestration.

## Author & License

- **Author:** Bhavya Vyas ([github.com/BHAVYA-VYAS](https://github.com/BHAVYA-VYAS))
- **License:** [MIT](LICENSE)
