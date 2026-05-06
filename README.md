## SDG 4 – AI Learning Gap Assistant

Modern demo project for an AI-powered Learning Gap Assistant aligned with **UN SDG 4: Quality Education**, suitable for an IBM SkillsBuild / AI internship capstone.

### Frontend (Next.js + Tailwind)

- **Tech**: Next.js (App Router), React, Tailwind CSS, Fetch API
- **Key features**:
  - Landing UI with SDG 4 and IBM-style branding
  - Student-friendly subject selector (Math, Science, English)
  - Text area for quiz answers / learning difficulties
  - “Analyze Learning Gap” button with loading animation
  - Results panel showing weak topics, explanations, and practice questions

### Backend (Node.js + Express)

- **Endpoint**: `POST /analyze-learning-gap`
- **Request body**:

```json
{
  "subject": "Math",
  "student_input": "I struggle with fractions and word problems"
}
```

- **Response body**:

```json
{
  "weak_topics": ["Fractions", "Word Problems"],
  "explanations": ["Explanation text"],
  "practice_questions": ["Question 1", "Question 2"]
}
```

Backend currently uses a **mock AI analysis function** so it can run locally without external API keys. You can replace this with a real AI provider using environment variables.

### Getting started

1. **Install dependencies (from project root)**:

```bash
npm install
cd frontend && npm install && cd ..
cd backend && npm install && cd ..
```

2. **Run backend (port 4000)**:

```bash
cd backend
npm run dev
```

3. **Run frontend (port 3000)**:

```bash
cd frontend
npm run dev
```

4. Open `http://localhost:3000` in your browser.

You can now type student difficulties or paste quiz answers, select a subject, and click **Analyze Learning Gap** to see the full experience.

