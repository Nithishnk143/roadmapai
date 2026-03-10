import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Trash2, ChevronRight, Clock } from 'lucide-react';

export default function SavedRoadmaps({ roadmaps, onSelect, onDelete }) {
    if (roadmaps.length === 0) return null;

    return (
        <section className="saved-section">
            <h2 className="saved-title">
                <BookOpen size={18} /> Saved Roadmaps
            </h2>
            <div className="saved-grid">
                <AnimatePresence>
                    {roadmaps.map((r, i) => (
                        <motion.div
                            key={r.slug}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ delay: i * 0.05 }}
                            className="saved-card"
                            onClick={() => onSelect(r.skill)}
                        >
                            <div className="saved-card-top">
                                <span className="saved-skill">{r.skill}</span>
                                <button
                                    className="saved-delete"
                                    onClick={(e) => { e.stopPropagation(); onDelete(r.skill); }}
                                    title="Delete roadmap"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>

                            <div className="saved-progress-track">
                                <div
                                    className="saved-progress-fill"
                                    style={{ width: `${r.percent}%` }}
                                />
                            </div>

                            <div className="saved-card-bottom">
                                <span className="saved-pct">{r.percent}% complete</span>
                                <span className="saved-meta">
                                    <Clock size={11} />
                                    {new Date(r.savedAt).toLocaleDateString()}
                                </span>
                                <ChevronRight size={14} className="saved-arrow" />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </section>
    );
}
