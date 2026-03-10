const OLLAMA_BASE_URL = import.meta.env.VITE_OLLAMA_URL || 'http://localhost:11434';
const OLLAMA_MODEL = import.meta.env.VITE_OLLAMA_MODEL || 'llama3.2';

const ROADMAP_PROMPT = (skill) => `You are a learning roadmap generator. Generate a skill roadmap for "${skill}" from beginner to expert.

Return ONLY valid JSON, no markdown, no explanation:
{
  "title": "Learning ${skill}: Complete Roadmap",
  "description": "One sentence about what mastering ${skill} enables.",
  "steps": [
    {
      "id": "step_1",
      "stepNumber": 1,
      "label": "Topic Name",
      "level": "beginner",
      "description": "2 sentences about this topic.",
      "whatYoullLearn": ["Concept one", "Concept two", "Concept three"],
      "tools": ["Tool1", "Tool2"],
      "youtubeSearchQuery": "${skill} topic name tutorial for beginners",
      "docUrl": "https://docs.example.com/topic"
    }
  ]
}

Rules:
- Exactly 8 steps, beginner to expert order
- level: beginner | intermediate | advanced | expert (2 each)
- whatYoullLearn: exactly 3 items
- tools: 1-2 items
- youtubeSearchQuery: a YouTube search string for the best tutorial on this step
- docUrl: real official docs URL for this topic
- Output ONLY the JSON object`;

export async function generateRoadmap(skill) {
    let fullText = '';

    try {
        const response = await fetch(`${OLLAMA_BASE_URL}/api/generate`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: OLLAMA_MODEL,
                prompt: ROADMAP_PROMPT(skill),
                stream: true,
                options: {
                    temperature: 0.4,
                    num_predict: 3000,
                },
            }),
        });

        if (!response.ok) {
            const errorText = await response.text().catch(() => '');
            if (response.status === 404) {
                throw new Error(`Model "${OLLAMA_MODEL}" not found. Run: ollama pull ${OLLAMA_MODEL}`);
            }
            throw new Error(`Ollama error (${response.status}): ${errorText}`);
        }

        // Read streaming NDJSON lines
        const reader = response.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            const chunk = decoder.decode(value, { stream: true });
            for (const line of chunk.split('\n')) {
                if (!line.trim()) continue;
                try {
                    const parsed = JSON.parse(line);
                    if (parsed.response) fullText += parsed.response;
                    if (parsed.done) break;
                } catch {
                    // skip malformed lines
                }
            }
        }
    } catch (err) {
        if (err.message.includes('Ollama') || err.message.includes('Model')) throw err;
        throw new Error(
            `Cannot connect to Ollama at ${OLLAMA_BASE_URL}. Make sure Ollama is running (run: ollama serve) and "${OLLAMA_MODEL}" is pulled.`
        );
    }

    // Strip markdown code fences if present
    const cleaned = fullText.replace(/```json\n?/gi, '').replace(/```\n?/gi, '').trim();

    // Extract JSON object
    const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
        console.error('Raw model response:', fullText);
        throw new Error('Model did not return valid JSON. Please try again.');
    }

    try {
        const roadmap = JSON.parse(jsonMatch[0]);
        if (!roadmap.steps || !roadmap.title) {
            throw new Error('Invalid roadmap structure from model. Try again.');
        }
        return roadmap;
    } catch {
        console.error('Failed to parse model response:', fullText);
        throw new Error('Failed to parse roadmap. Please try again.');
    }
}

