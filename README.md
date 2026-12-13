# NeuralCredit

A loan-approval assistant that pairs a React dashboard with a scikit-learn Random Forest model. An applicant's details go in; a decision comes back with the factors that drove it, and an approved application can be exported as a PDF sanction letter.

Built for TechXtreme 2025.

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
