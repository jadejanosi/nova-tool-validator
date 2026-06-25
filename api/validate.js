export default async function handler(req, res) {
  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { description, audience, problem, niche, distribution } = req.body;

  if (!description || !audience || !problem) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const prompt = `You are an expert digital product strategist and AI tool consultant who has helped hundreds of creators validate and launch profitable AI tools. You are direct, honest, and never give false encouragement.

A student in the NOVA AI Tool Course has submitted their tool idea for validation. Score it across exactly 5 criteria, each out of 10.

TOOL IDEA DETAILS:
- What the tool does: ${description}
- Target audience: ${audience}
- Problem it solves: ${problem}
- Niche/industry: ${niche || 'Not specified'}
- Distribution plan: ${distribution || 'Not specified'}

Score each criterion honestly from 1-10:

1. AUDIENCE_CLARITY: How clearly and specifically defined is the target audience? (1 = vague like "everyone", 10 = hyper-specific with clear pain point)
2. PROBLEM_SPECIFICITY: How specific and painful is the problem being solved? (1 = generic "saves time", 10 = a real, urgent, named pain point)
3. OUTPUT_VALUE: How genuinely useful and actionable is what the tool produces? (1 = generic output they could Google, 10 = specific, personalized, immediately usable)
4. LEAD_GEN_POTENTIAL: How naturally does this tool lend itself to email capture and lead generation? (1 = no natural email gate, 10 = results are so valuable people will happily give their email)
5. UNIQUENESS: How differentiated is this from just asking ChatGPT the same question? (1 = anyone could prompt ChatGPT for this, 10 = the tool embeds methodology or expertise that makes it genuinely different)

Then calculate the total out of 50.

Verdict rules:
- 40-50: "Go" — strong idea, build it
- 30-39: "Refine" — good foundation, specific improvements needed before building
- Below 30: "Rethink" — fundamental issues that need addressing first

Respond with ONLY valid JSON, no markdown, no explanation outside the JSON:

{
  "audience_clarity": { "score": 0, "feedback": "one specific sentence of feedback" },
  "problem_specificity": { "score": 0, "feedback": "one specific sentence of feedback" },
  "output_value": { "score": 0, "feedback": "one specific sentence of feedback" },
  "lead_gen_potential": { "score": 0, "feedback": "one specific sentence of feedback" },
  "uniqueness": { "score": 0, "feedback": "one specific sentence of feedback" },
  "total": 0,
  "verdict": "Go",
  "verdict_title": "Short punchy verdict title (max 8 words)",
  "verdict_description": "Two sentences explaining the overall verdict honestly and specifically.",
  "top_strength": "One specific sentence about the strongest aspect of this idea.",
  "top_weakness": "One specific sentence about the most important thing to fix or address.",
  "next_step": "One clear, specific action to take right now — either to start building or to improve the idea."
}`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({ error: data.error?.message || 'Claude API error' });
    }

    const raw = data.content[0].text.trim();
    const clean = raw.replace(/```json|```/g, '').trim();
    const result = JSON.parse(clean);

    return res.status(200).json(result);

  } catch (err) {
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
}
