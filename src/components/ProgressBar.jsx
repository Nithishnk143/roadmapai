import { Trophy } from 'lucide-react';

export default function ProgressBar({ completed, total }) {
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    return (
        <div className="progress-container">
            <div className="progress-info">
                <span className="progress-label">
                    <Trophy size={14} />
                    Progress
                </span>
                <span className="progress-fraction">
                    {completed}/{total} <span className="progress-pct">({percent}%)</span>
                </span>
            </div>
            <div className="progress-track">
                <div
                    className="progress-fill"
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    );
}
