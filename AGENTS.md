# Spend It Right: agent instructions

Upgrade this repository into a solution for the EnCode x Live2.ai "Spend It Right"
problem statement. If docs/problem-statement.pdf or .md exists, it overrides this file.

## Current state (verify before changing)
- Next.js + TypeScript + Tailwind + Prisma.
- `src/lib/decision-engine.ts` is a fixed scoring formula on 4 demo creators.
- No trained model. The campaign brief does not affect the plan.
- `page.tsx` uses a budget slider; the challenge asks for plain language, no forms.

## Goal
A manager types a goal and budget (example: ₹10,00,000), gets a plan at once,
questions it, changes it and approves it. One screen: chat + living plan.

## Build in this order
1. **Health:** `npm install`, `npm test`, `npm run build`. Fix what fails.
2. **Data (`ml/`, Python):** YouNiverse dataset (Zenodo 4650046). Check license
   and schema first; stream it and sample a manageable subset.
3. **Influencer Intel:** LightGBM quantile model for views relative to the
   creator's recent median, with a calibrated 80% range. Only pre-upload
   features. Time-based train/calibration/test split. Export predictions to
   JSON that the Next.js app reads. The plan must change when they change.
4. **Proof:** compare with the creator's recent average and an LLM guess. Report
   error, range coverage, and the plan vs most-followed creators at the same
   budget. Report failures honestly.
5. **Trend Scout:** 4-week topic forecast.
6. **Campaign Auditor:** unusual patterns and brand fit. "Needs checking",
   never an accusation.
7. **Planner:** replace the old formula with a budget optimiser that penalises
   uncertainty and caps spend per creator. Severe audit flag = exclude;
   mild = cap and explain; a trend never overrides a severe flag.
8. **Conversation:** LLM (server-side key) parses goals and explains. Handle
   "Why not this creator?", "Cut budget to ₹6,00,000", "No comedy". Show a
   before/after diff and an Approve step.
9. **Finish:** deploy steps, README with system design, PDF report draft (max 5
   pages), 2-minute demo script.

## Rules
- Every number comes from data, models or the manager. Validate LLM output.
- Label simulated prices "SIMULATED". Hide creator names (Creator_001).
- State limits: English data, ends 2019, view counts recorded at crawl time.
- Never invent metrics, fake results, or weaken a test to make it pass.
- Never commit secrets, `.env` or raw datasets.
- Work on a branch `feature/ai-copilot`. Never force-push or push to `main`.
- Do not delete `index.html` or rewrite git history.
- After each step run tests and build, commit, and note progress in `PROGRESS.md`.
- If blocked (API key, download, license), stop that step and say what is needed.
