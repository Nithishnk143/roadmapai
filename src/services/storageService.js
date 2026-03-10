const ROADMAPS_KEY = 'roadmapai_roadmaps';
const PROGRESS_KEY = 'roadmapai_progress';

function slugify(skill) {
    return skill.toLowerCase().trim().replace(/\s+/g, '_');
}

// ─── Roadmap CRUD ──────────────────────────────────────────────

export function saveRoadmap(skill, roadmapData) {
    const all = getAllRoadmaps();
    const slug = slugify(skill);
    all[slug] = {
        skill,
        slug,
        roadmap: roadmapData,
        savedAt: new Date().toISOString(),
    };
    localStorage.setItem(ROADMAPS_KEY, JSON.stringify(all));
}

export function loadRoadmap(skill) {
    const all = getAllRoadmaps();
    return all[slugify(skill)] || null;
}

export function listSavedRoadmaps() {
    const all = getAllRoadmaps();
    const progress = getAllProgress();
    return Object.values(all)
        .map((entry) => {
            const completed = (progress[entry.slug] || []).length;
            const total = entry.roadmap.steps
                ? entry.roadmap.steps.length
                : (entry.roadmap.nodes ? entry.roadmap.nodes.length : 0);
            return {
                ...entry,
                completed,
                total,
                percent: total > 0 ? Math.round((completed / total) * 100) : 0,
            };
        })
        .sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));
}

export function deleteRoadmap(skill) {
    const allRoadmaps = getAllRoadmaps();
    const allProgress = getAllProgress();
    const slug = slugify(skill);
    delete allRoadmaps[slug];
    delete allProgress[slug];
    localStorage.setItem(ROADMAPS_KEY, JSON.stringify(allRoadmaps));
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(allProgress));
}

function getAllRoadmaps() {
    try {
        return JSON.parse(localStorage.getItem(ROADMAPS_KEY) || '{}');
    } catch {
        return {};
    }
}

// ─── Progress CRUD ────────────────────────────────────────────

export function saveProgress(skill, completedNodeIds) {
    const all = getAllProgress();
    all[slugify(skill)] = Array.from(completedNodeIds);
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
}

export function loadProgress(skill) {
    const all = getAllProgress();
    return new Set(all[slugify(skill)] || []);
}

function getAllProgress() {
    try {
        return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
    } catch {
        return {};
    }
}
