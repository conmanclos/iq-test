# MENTAL — Reasoning Assessment

A responsive, browser-based reasoning challenge with 25 original questions across five areas:

- Pattern recognition
- Numerical reasoning
- Verbal reasoning
- Spatial reasoning
- Logical reasoning

## Run locally

No build step or package installation is required. Serve this directory with any static file server, or open `index.html` directly in a modern browser.

For example:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Features

- Timed (20-minute) and untimed modes
- Progress indicator and category tracking
- Answer selection and navigation
- Domain-level performance breakdown
- Explanations and answer review
- Print-friendly results
- Responsive layout and keyboard-accessible native controls
- No account, analytics, backend, or personal data collection

## Measurement note

This is an original, informal reasoning exercise. It is **not** a validated IQ test and does not produce an IQ score, percentile, diagnosis, or comparison against an age-based norm group. A defensible IQ assessment requires validated test items, representative norming, reliability and validity research, and standardized administration by qualified professionals. The percentage shown is simply the number of correct answers on this question set.

The timed mode is optional and does not change the scoring weight of any question. Speed is not used to calculate the displayed score.

## Project structure

- `index.html` — application structure and screens
- `styles.css` — responsive visual design
- `app.js` — question bank, assessment flow, timer and scoring
