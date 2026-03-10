import { memo, useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import { CheckCircle, Circle, Clock, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { LEVEL_CONFIG } from '../utils/layoutUtils';

const TopicNode = memo(({ data }) => {
    const { label, level, description, estimatedTime, resources, completed, onToggle } = data;
    const [expanded, setExpanded] = useState(false);
    const config = LEVEL_CONFIG[level] || LEVEL_CONFIG.beginner;

    return (
        <>
            <Handle type="target" position={Position.Top} style={{ opacity: 0 }} />
            <div
                className={`topic-node ${completed ? 'completed' : ''}`}
                style={{
                    background: completed ? 'rgba(16, 185, 129, 0.15)' : config.bg,
                    borderColor: completed ? '#10b981' : config.border,
                    boxShadow: completed ? '0 0 20px rgba(16,185,129,0.4)' : config.glow,
                }}
            >
                {/* Header row */}
                <div className="node-header">
                    <button
                        className="node-check"
                        onClick={(e) => { e.stopPropagation(); onToggle(data.id); }}
                        title={completed ? 'Mark incomplete' : 'Mark complete'}
                    >
                        {completed
                            ? <CheckCircle size={20} color="#10b981" />
                            : <Circle size={20} color={config.color} />
                        }
                    </button>

                    <span className="node-title" title={label}>{label}</span>

                    <button
                        className="node-expand"
                        onClick={() => setExpanded((v) => !v)}
                    >
                        {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                </div>

                {/* Level badge */}
                <div className="node-badge" style={{ color: config.color, borderColor: config.border }}>
                    {config.label}
                    {estimatedTime && (
                        <span className="node-time">
                            <Clock size={10} /> {estimatedTime}
                        </span>
                    )}
                </div>

                {/* Expanded details */}
                {expanded && (
                    <div className="node-details">
                        {description && <p className="node-description">{description}</p>}
                        {resources?.length > 0 && (
                            <div className="node-resources">
                                <span className="resources-title">Resources</span>
                                <ul>
                                    {resources.map((r, i) => (
                                        <li key={i}>
                                            <ExternalLink size={10} />
                                            {r}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </div>
            <Handle type="source" position={Position.Bottom} style={{ opacity: 0 }} />
        </>
    );
});

TopicNode.displayName = 'TopicNode';
export default TopicNode;
