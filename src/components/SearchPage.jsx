import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, ArrowRight } from 'lucide-react';
import SavedRoadmaps from './SavedRoadmaps';

const QUICK_SKILLS = [
    'Python', 'JavaScript', 'Machine Learning', 'React', 'Data Science',
    'Guitar', 'Digital Marketing', 'UI/UX Design', 'Cybersecurity', 'Go Language',
    'Photography', 'Video Editing', 'Public Speaking', 'Blockchain', 'Game Development',
];

export default function SearchPage({ onSearch, savedRoadmaps, onSelectSaved, onDeleteSaved }) {
    const [input, setInput] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const inputRef = useRef(null);

    const handleInput = (e) => {
        const val = e.target.value;
        setInput(val);
        if (val.length > 1) {
            setSuggestions(
                QUICK_SKILLS.filter((s) => s.toLowerCase().includes(val.toLowerCase())).slice(0, 5)
            );
        } else {
            setSuggestions([]);
        }
    };

    const handleSubmit = (skill) => {
        const s = (skill || input).trim();
        if (!s) return;
        setSuggestions([]);
        onSearch(s);
    };

    const handleKey = (e) => {
        if (e.key === 'Enter') handleSubmit();
    };

    return (
        <div className="search-page">
            {/* Hero */}
            <motion.div
                className="hero"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <div className="hero-badge">
                    <Sparkles size={14} /> AI-Powered Learning Paths
                </div>
                <h1 className="hero-title">
                    Learn <span className="gradient-text">Any Skill</span><br />With a Smart Roadmap
                </h1>
                <p className="hero-sub">
                    Enter any skill and get a comprehensive, AI-generated roadmap from basics to advanced.
                    Track your progress as you learn.
                </p>

                {/* Search box */}
                <div className="search-wrapper">
                    <div className="search-box">
                        <Search size={20} className="search-icon" />
                        <input
                            ref={inputRef}
                            className="search-input"
                            type="text"
                            placeholder="e.g. Python, Guitar, Digital Marketing…"
                            value={input}
                            onChange={handleInput}
                            onKeyDown={handleKey}
                            autoFocus
                        />
                        <motion.button
                            className="search-btn"
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleSubmit()}
                            disabled={!input.trim()}
                        >
                            Generate <ArrowRight size={16} />
                        </motion.button>
                    </div>

                    {/* Autocomplete dropdown */}
                    {suggestions.length > 0 && (
                        <motion.ul
                            className="suggestions"
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            {suggestions.map((s) => (
                                <li key={s} onClick={() => { setInput(s); setSuggestions([]); handleSubmit(s); }}>
                                    {s}
                                </li>
                            ))}
                        </motion.ul>
                    )}
                </div>

                {/* Quick chips */}
                <div className="chips">
                    {QUICK_SKILLS.slice(0, 10).map((s) => (
                        <motion.button
                            key={s}
                            className="chip"
                            whileHover={{ scale: 1.06 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleSubmit(s)}
                        >
                            {s}
                        </motion.button>
                    ))}
                </div>
            </motion.div>

            {/* Saved roadmaps */}
            <SavedRoadmaps
                roadmaps={savedRoadmaps}
                onSelect={onSelectSaved}
                onDelete={onDeleteSaved}
            />
        </div>
    );
}
