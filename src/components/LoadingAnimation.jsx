import { motion } from 'framer-motion';
import { Brain } from 'lucide-react';

const dots = [0, 0.2, 0.4];

export default function LoadingAnimation({ skill }) {
    return (
        <div className="loading-overlay">
            <div className="loading-card">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="loading-icon"
                >
                    <Brain size={48} />
                </motion.div>

                <h2 className="loading-title">Building Your Roadmap</h2>
                <p className="loading-skill">{skill}</p>
                <p className="loading-sub">AI is crafting a personalized learning path…</p>

                <div className="loading-dots">
                    {dots.map((delay, i) => (
                        <motion.span
                            key={i}
                            animate={{ opacity: [0.2, 1, 0.2] }}
                            transition={{ duration: 1.2, repeat: Infinity, delay }}
                            className="dot"
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
