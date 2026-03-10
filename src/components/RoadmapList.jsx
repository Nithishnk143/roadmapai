import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Check, BookOpen, ExternalLink, Youtube, FileText, Wrench } from 'lucide-react';

const LEVEL_CONFIG = {
    beginner: { label: 'Beginner', color: '#10b981', bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.35)' },
    intermediate: { label: 'Intermediate', color: '#6366f1', bg: 'rgba(99,102,241,0.12)', border: 'rgba(99,102,241,0.35)' },
    advanced: { label: 'Advanced', color: '#a855f7', bg: 'rgba(168,85,247,0.12)', border: 'rgba(168,85,247,0.35)' },
    expert: { label: 'Expert', color: '#ec4899', bg: 'rgba(236,72,153,0.12)', border: 'rgba(236,72,153,0.35)' },
};

function buildYouTubeLink(query) {
    if (!query) return null;
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

function StepCard({ step, index, isCompleted, onToggle }) {
    const [expanded, setExpanded] = useState(index === 0);
    const lvl = LEVEL_CONFIG[step.level] || LEVEL_CONFIG.beginner;

    const ytLink = buildYouTubeLink(step.youtubeSearchQuery);
    const docLink = step.docUrl && step.docUrl !== 'https://official-documentation-url.com/topic'
        ? step.docUrl
        : null;

    return (
        <motion.div
            className={`step-card ${isCompleted ? 'step-card--done' : ''}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04, duration: 0.3 }}
        >
            {/* ── Header row ── */}
            <div className="step-card-header" onClick={() => setExpanded((v) => !v)}>
                {/* Step number / check circle */}
                <button
                    className={`step-number ${isCompleted ? 'step-number--done' : ''}`}
                    onClick={(e) => { e.stopPropagation(); onToggle(step.id); }}
                    title={isCompleted ? 'Mark incomplete' : 'Mark complete'}
                >
                    {isCompleted ? <Check size={16} strokeWidth={3} /> : step.stepNumber}
                </button>

                {/* Title area */}
                <div className="step-header-content">
                    <div className="step-meta">
                        <span
                            className="level-badge"
                            style={{ color: lvl.color, background: lvl.bg, borderColor: lvl.border }}
                        >
                            {lvl.label}
                        </span>
                        <span className="step-label-num">Step {step.stepNumber}</span>
                    </div>
                    <h3 className="step-title">{step.label}</h3>
                    {!expanded && (
                        <p className="step-desc-preview">{step.description}</p>
                    )}
                </div>

                <div className="step-chevron">
                    {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
            </div>

            {/* ── Expandable body ── */}
            <AnimatePresence initial={false}>
                {expanded && (
                    <motion.div
                        className="step-body"
                        key="body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        style={{ overflow: 'hidden' }}
                    >
                        <div className="step-body-inner">

                            {/* Description */}
                            <p className="step-description">{step.description}</p>

                            {/* ── Resource Buttons (YouTube + Docs) ── */}
                            {(ytLink || docLink) && (
                                <div className="resource-buttons">
                                    {ytLink && (
                                        <a
                                            href={ytLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="resource-btn resource-btn--yt"
                                        >
                                            <Youtube size={16} />
                                            <span>Watch on YouTube</span>
                                            <ExternalLink size={12} className="resource-btn-ext" />
                                        </a>
                                    )}
                                    {docLink && (
                                        <a
                                            href={docLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="resource-btn resource-btn--doc"
                                        >
                                            <BookOpen size={16} />
                                            <span>Official Docs</span>
                                            <ExternalLink size={12} className="resource-btn-ext" />
                                        </a>
                                    )}
                                </div>
                            )}

                            {/* ── What You'll Learn ── */}
                            {step.whatYoullLearn?.length > 0 && (
                                <div className="step-section">
                                    <h4 className="step-section-title">
                                        <span className="section-dot" style={{ background: lvl.color }} />
                                        What You'll Learn
                                    </h4>
                                    <ul className="learn-list">
                                        {step.whatYoullLearn.map((item, i) => (
                                            <li key={i} className="learn-item">
                                                <span className="learn-dot" style={{ background: lvl.color }} />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* ── Technical Stack & Tools ── */}
                            {step.tools?.length > 0 && (
                                <div className="step-section">
                                    <h4 className="step-section-title">
                                        <Wrench size={13} style={{ color: lvl.color }} />
                                        Tech Stack &amp; Tools
                                    </h4>
                                    <div className="tools-list">
                                        {step.tools.map((tool, i) => (
                                            <span
                                                key={i}
                                                className="tool-tag"
                                                style={{ borderColor: lvl.border, color: lvl.color, background: lvl.bg }}
                                            >
                                                {tool}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ── Extra Resources (if AI returned urls) ── */}
                            {step.resources?.some(r => r.url) && (
                                <div className="step-section">
                                    <h4 className="step-section-title">
                                        <FileText size={13} style={{ color: lvl.color }} />
                                        More Resources
                                    </h4>
                                    <div className="extra-resources">
                                        {step.resources.filter(r => r.url).map((res, i) => (
                                            <a
                                                key={i}
                                                href={res.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="extra-resource-link"
                                            >
                                                <span className="extra-resource-type">{res.type}</span>
                                                <span className="extra-resource-title">{res.title}</span>
                                                <ExternalLink size={12} />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default function RoadmapList({ roadmapData, completed, onToggleStep }) {
    const steps = roadmapData?.steps || [];
    return (
        <div className="step-list">
            {steps.map((step, index) => (
                <StepCard
                    key={step.id}
                    step={step}
                    index={index}
                    isCompleted={completed.has(step.id)}
                    onToggle={onToggleStep}
                />
            ))}
        </div>
    );
}
