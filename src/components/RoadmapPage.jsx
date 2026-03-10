import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2 } from 'lucide-react';
import RoadmapList from './RoadmapList';
import ProgressBar from './ProgressBar';
import { loadProgress, saveProgress } from '../services/storageService';

export default function RoadmapPage({ roadmapData, skill, onBack }) {
    const [completed, setCompleted] = useState(() => loadProgress(skill));
    const [toast, setToast] = useState(null);

    // Persist progress whenever it changes
    useEffect(() => {
        saveProgress(skill, completed);
    }, [completed, skill]);

    const handleToggleStep = useCallback((stepId) => {
        setCompleted((prev) => {
            const next = new Set(prev);
            if (next.has(stepId)) {
                next.delete(stepId);
                showToast('Marked incomplete');
            } else {
                next.add(stepId);
                showToast('✓ Step completed!');
            }
            return next;
        });
    }, []);

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(null), 2000);
    };

    const handleShare = () => {
        const url = `${window.location.origin}${window.location.pathname}?skill=${encodeURIComponent(skill)}`;
        navigator.clipboard?.writeText(url);
        showToast('Link copied!');
    };

    const steps = roadmapData.steps || [];

    return (
        <div className="roadmap-page">
            {/* Top bar */}
            <div className="roadmap-topbar">
                <motion.button
                    className="back-btn"
                    onClick={onBack}
                    whileHover={{ x: -3 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <ArrowLeft size={18} /> Back
                </motion.button>

                <div className="roadmap-title-area">
                    <h1 className="roadmap-title">{roadmapData.title || skill}</h1>
                    {roadmapData.description && (
                        <p className="roadmap-desc">{roadmapData.description}</p>
                    )}
                </div>

                <div className="topbar-actions">
                    <ProgressBar
                        completed={completed.size}
                        total={steps.length}
                    />
                    <button className="icon-btn" onClick={handleShare} title="Copy link">
                        <Share2 size={16} />
                    </button>
                </div>
            </div>

            {/* Step accordion list */}
            <div className="roadmap-list-wrapper">
                <RoadmapList
                    roadmapData={roadmapData}
                    completed={completed}
                    onToggleStep={handleToggleStep}
                />
            </div>

            {/* Toast */}
            {toast && (
                <motion.div
                    className="toast"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                >
                    {toast}
                </motion.div>
            )}
        </div>
    );
}
