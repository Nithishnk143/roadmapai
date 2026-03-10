import { useCallback, useMemo } from 'react';
import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    addEdge,
    MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import TopicNode from './TopicNode';
import { getLayoutedElements } from '../utils/layoutUtils';

const nodeTypes = { topic: TopicNode };

const edgeDefaults = {
    type: 'smoothstep',
    animated: false,
    markerEnd: { type: MarkerType.ArrowClosed, color: 'rgba(139,92,246,0.7)', width: 18, height: 18 },
    style: { stroke: 'rgba(139,92,246,0.5)', strokeWidth: 2 },
};

export default function RoadmapFlow({ roadmapData, completed, onToggleNode }) {
    const { nodes: layoutedNodes, edges: layoutedEdges } = useMemo(() => {
        const rfNodes = roadmapData.nodes.map((n) => ({
            id: n.id,
            type: 'topic',
            data: {
                ...n,
                completed: completed.has(n.id),
                onToggle: onToggleNode,
            },
            position: { x: 0, y: 0 },
        }));

        const rfEdges = roadmapData.edges.map((e, i) => ({
            id: `e${i}-${e.source}-${e.target}`,
            source: e.source,
            target: e.target,
            ...edgeDefaults,
        }));

        return getLayoutedElements(rfNodes, rfEdges);
    }, [roadmapData, completed, onToggleNode]);

    const [nodes, , onNodesChange] = useNodesState(layoutedNodes);
    const [edges, , onEdgesChange] = useEdgesState(layoutedEdges);

    return (
        <div style={{ width: '100%', height: '100%' }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                nodeTypes={nodeTypes}
                fitView
                fitViewOptions={{ padding: 0.15, maxZoom: 1.2 }}
                minZoom={0.3}
                maxZoom={2}
                proOptions={{ hideAttribution: true }}
            >
                <Background color="rgba(139,92,246,0.08)" gap={24} size={1} />
                <Controls
                    style={{
                        background: 'rgba(15,10,30,0.85)',
                        border: '1px solid rgba(139,92,246,0.3)',
                        borderRadius: '10px',
                    }}
                />
                <MiniMap
                    style={{
                        background: 'rgba(15,10,30,0.85)',
                        border: '1px solid rgba(139,92,246,0.3)',
                        borderRadius: '10px',
                    }}
                    nodeColor={(n) => {
                        if (n.data?.completed) return '#10b981';
                        const lvl = n.data?.level;
                        const map = { beginner: '#10b981', intermediate: '#3b82f6', advanced: '#f59e0b', expert: '#ec4899' };
                        return map[lvl] || '#8b5cf6';
                    }}
                    maskColor="rgba(10,5,25,0.7)"
                />
            </ReactFlow>
        </div>
    );
}
