# NeuralCredit

A loan-approval assistant that pairs a React dashboard with a scikit-learn Random Forest model. An applicant's details go in; a decision comes back with the factors that drove it, and an approved application can be exported as a PDF sanction letter.

Built for TechXtreme 2025. Live at [neuralcredit.onrender.com](https://neuralcredit.onrender.com).

## What it does

- **Credit decisions.** A Random Forest classifier, trained on a public loan-approval dataset (income, loan amount and term, CIBIL score, asset values, education, employment), predicts approve or reject.
- **Explanations.** Each decision shows the feature importances behind it, so the result is not a black box.
- **Warm model process.** The Express server starts the Python model once and talks to it over stdin/stdout, instead of launching Python on every request.
- **Model lifecycle.** Admins can retrain the model, list saved versions and choose which version is deployed.
- **History and review.** Every prediction is stored in SQLite; admins can review past decisions and see analytics.
- **PDF letters.** Approved applications can be exported as a sanction letter with jsPDF.
- **Accounts.** Registration and login with bcrypt-hashed passwords and server-side sessions.

## Stack

| Layer | Tools |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, Motion, Recharts |
| Backend | Node.js, Express, express-session, Zod, better-sqlite3 |
| Model | Python, scikit-learn, pandas, NumPy |

## Run locally

Needs Node.js 20+ and Python 3.

```bash
npm install
pip install -r backend/model/requirements.txt
cp .env.example .env          # fill in the values
npm run reset-db              # seed users and sample predictions
npm run dev                   # starts the API and serves the app
```

Retrain the model with `npm run retrain`.

## Deploy

The app has two parts: the React frontend and an Express API that runs the Python model. The API needs a long-running server, so it goes on Render and the frontend on Vercel.

1. **API on Render.** New → Blueprint → select this repo. Render reads `render.yaml`. `npm run build` also installs the Python model packages when it runs on Render, so the default build command works. Set `SESSION_SECRET` in the service's environment so logins survive restarts. Check `https://<your-service>.onrender.com/api/health`.
2. **Frontend on Vercel.** Import the repo. `vercel.json` builds the Vite app and forwards `/api/*` to Render, so cookies and sessions stay on one domain. If Render gave the service a different URL than `neuralcredit.onrender.com`, update the rewrite in `vercel.json`.

Notes: the free Render plan sleeps when idle, so the first request after a pause is slow. The SQLite database lives on the server's disk and is re-seeded with demo data after each deploy.

## Project layout

```
backend/server.ts        Express API, sessions, Python model bridge
backend/model/           training script, prediction worker, dataset, saved models
src/pages/               Landing, Login, Register, Dashboard, History, Admin
src/utils/pdfGenerator   sanction letter export
docs/                    architecture and model notes
```

## Note

This is a student project. The dataset is public and the model has not been validated for real lending decisions.
