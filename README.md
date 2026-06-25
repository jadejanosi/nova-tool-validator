# NOVA Tool Idea Validator

AI-powered tool validation for NOVA students. Scores a tool concept across 5 criteria using Claude.

## Project Structure

```
nova-tool-validator/
├── api/
│   └── validate.js        # Serverless function — calls Claude API
├── public/
│   └── index.html         # The tool UI
├── vercel.json            # Vercel routing config
└── README.md
```

## Deploy to Vercel

1. Push this folder to a new GitHub repo
2. Go to vercel.com → Add New Project → import the repo
3. Before deploying, add this environment variable in Vercel:
   - Name: `ANTHROPIC_API_KEY`
   - Value: your Anthropic API key (starts with sk-ant-)
4. Deploy

## Environment Variables

| Variable | Description |
|---|---|
| `ANTHROPIC_API_KEY` | Your Anthropic API key from console.anthropic.com |

## After Deployment

Your tool will be live at your Vercel URL (e.g. nova-tool-validator.vercel.app).

To embed in Masteriyo, link to the URL directly from the Module 0 lesson or iframe it.

## Module

Module 0 — Lesson 4 (Tool Idea Validator)
