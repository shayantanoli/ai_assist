# Ops Room — AI Automation Demo

A demo "control room" website with 5 live AI agents, one per department:

1. Finance & Accounting (`FIN-01`)
2. Sales & Marketing (`MKT-02`)
3. Administration (`ADM-03`)
4. HR (`HR-04`)
5. Leads & Sales Closing (`SLS-05`)

Frontend: **Next.js + TypeScript + Tailwind** (the "amazing UI" part).
Backend: **Python (Flask)** serverless function, deployed as a Vercel Function, calling the **Anthropic API**.
Deploys as one project on **Vercel**.

Every agent card is a real, working chat — not a screenshot — so your client can type real questions.

---

## 0. What you need before starting

- A computer with internet access
- A free [Anthropic Console](https://console.anthropic.com) account → this gives you an `ANTHROPIC_API_KEY`
- A free [Vercel](https://vercel.com) account (sign up with GitHub, it's free for demos)
- A free [GitHub](https://github.com) account

---

## 1. Install the tools (one-time)

### Node.js (needed for the Next.js frontend)
Download the **LTS** version from https://nodejs.org and install it normally (Next → Next → Install).
Check it worked:
```bash
node -v
npm -v
```

### Anaconda / conda (you already have this)
We'll use conda only to keep a clean local Python environment for testing the backend function on your machine before deploying. Vercel itself does **not** need conda — it installs `requirements.txt` automatically when you deploy.

Create the environment:
```bash
conda create -n ai-ops-demo python=3.11 -y
conda activate ai-ops-demo
```

### Vercel CLI (optional but easiest for deploying)
```bash
npm install -g vercel
```

---

## 2. Project folder structure

```
ai-ops-demo/
├─ app/                       # Next.js pages (the website)
│  ├─ layout.tsx
│  ├─ page.tsx                # landing page (the 5 agent cards)
│  ├─ globals.css
│  └─ agents/[slug]/page.tsx  # individual agent console page
├─ components/
│  ├─ Header.tsx
│  ├─ AgentCard.tsx
│  └─ ChatWidget.tsx          # the chat box, talks to /api/chat
├─ lib/
│  └─ agents.ts               # names/descriptions/prompts for all 5 agents (frontend copy)
├─ api/
│  └─ chat.py                 # Python backend — the actual AI logic (Vercel serverless function)
├─ requirements.txt           # Python dependencies
├─ package.json               # Node/Next.js dependencies
├─ vercel.json                # tells Vercel how to run the Python function
├─ .env.example                # copy this to .env.local and add your key
└─ README.md
```

**How it fits together:** the browser loads the Next.js pages. When someone types in a chat box, `ChatWidget.tsx` sends a `POST` request to `/api/chat`. Vercel routes that to `api/chat.py`, which calls Claude (Anthropic API) with the right system prompt for that department, and sends the reply back.

---

## 3. Run it on your own computer first

From inside the `ai-ops-demo` folder:

```bash
# 1. Install frontend dependencies
npm install

# 2. Add your API key
cp .env.example .env.local
# then open .env.local and paste your real key after ANTHROPIC_API_KEY=

# 3. Install backend (python) dependencies, inside your conda env
conda activate ai-ops-demo
pip install -r requirements.txt

# 4. Start the frontend
npm run dev
```

The site opens at **http://localhost:3000**. To test the chat locally, the easiest path is to deploy first (step 4) — `vercel dev` runs both the Next.js frontend and the Python function together correctly:

```bash
vercel dev
```
(first run will ask you to log in and link the project — just accept the defaults)

---

## 4. Deploy to Vercel (what you'll show the client)

**Option A — fastest, from your computer:**
```bash
vercel login
vercel
```
Answer the prompts (link to a new project, keep default settings). When it finishes it gives you a live `.vercel.app` URL.

Then add your API key so the *live* site works too:
```bash
vercel env add ANTHROPIC_API_KEY
```
Paste your key when 
, choose "Production" (and "Preview" too). Then redeploy so it picks up the key:
```bash
vercel --prod
```

**Option B — via GitHub (good if you and your friend are collaborating):**
1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new, import that repo.
3. Vercel auto-detects Next.js. Before deploying, open **Environment Variables** and add:
   - `ANTHROPIC_API_KEY` = your key
4. Click Deploy. Every future `git push` auto-redeploys.

---

## 5. Customize it for the real pitch

- Edit `lib/agents.ts` (frontend labels/descriptions) and the matching prompt in `api/chat.py` — keep both in sync when you change a department's behavior.
- Replace "Northline Retail Co" mock data with the actual client's business details once you know them, so answers feel tailored.
- Swap colors in `tailwind.config.ts` (`amber` / `teal`) for the client's brand colors if you want.
- The landing page copy is in `app/page.tsx`.

---

## 6. Troubleshooting

- **Chat says "Couldn't reach the agent backend"** → your `ANTHROPIC_API_KEY` isn't set (locally in `.env.local`, or on Vercel via `vercel env add`).
- **`vercel dev` asks to link a project** → just say yes and pick "create a new project."
- **Python errors on deploy** → double check `requirements.txt` versions and that `api/chat.py` is at the top-level `api/` folder (not inside `app/`).
