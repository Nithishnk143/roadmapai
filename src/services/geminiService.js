import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

const ROADMAP_PROMPT = (skill) => `
You are an expert learning path designer. Generate a comprehensive skill roadmap for learning "${skill}" from absolute beginner to expert level.

Return ONLY a valid JSON object (no markdown, no code blocks, no explanation) with this exact structure:
{
  "title": "Full descriptive title for the skill",
  "description": "One sentence describing what mastering this skill enables",
  "nodes": [
    {
      "id": "unique_string_id",
      "label": "Topic Name",
      "level": "beginner|intermediate|advanced|expert",
      "description": "2-3 sentence description of what this topic covers",
      "estimatedTime": "e.g. 1-2 weeks",
      "resources": ["Resource 1", "Resource 2", "Resource 3"]
    }
  ],
  "edges": [
    { "source": "source_node_id", "target": "target_node_id" }
  ]
}

Rules:
- Create exactly 18-24 nodes total
- Level distribution: ~6 beginner, ~6 intermediate, ~5 advanced, ~3-4 expert
- The edges must form a valid DAG (directed acyclic graph) - no cycles
- Start with a single root node at beginner level
- Create meaningful branching paths (the graph should branch and merge like a real learning journey)
- Each node should have 1-3 incoming edges (prerequisites) where logical, except the root
- Expert nodes should be specialized topics at the end of advanced paths
- Return ONLY the JSON, nothing else
`;

export async function generateRoadmap(skill) {
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const result = await model.generateContent(ROADMAP_PROMPT(skill));
  const text = result.response.text();

  // Strip markdown code fences if present
  const cleaned = text.replace(/```json\n?/gi, '').replace(/```\n?/gi, '').trim();

  try {
    const data = JSON.parse(cleaned);
    // Validate required fields
    if (!data.nodes || !data.edges || !data.title) {
      throw new Error('Invalid roadmap structure returned by AI');
    }
    return data;
  } catch (e) {
    console.error('Failed to parse AI response:', text);
    throw new Error('AI returned invalid data. Please try again.');
  }
}
