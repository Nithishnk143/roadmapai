import dagre from 'dagre';

const NODE_WIDTH = 220;
const NODE_HEIGHT = 80;

/**
 * Takes ReactFlow nodes and edges (without positions) and returns
 * nodes with computed x/y positions using dagre's layout engine.
 */
export function getLayoutedElements(nodes, edges, direction = 'TB') {
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));
    dagreGraph.setGraph({
        rankdir: direction,
        ranksep: 80,
        nodesep: 40,
        edgesep: 20,
    });

    nodes.forEach((node) => {
        dagreGraph.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
    });

    edges.forEach((edge) => {
        dagreGraph.setEdge(edge.source, edge.target);
    });

    dagre.layout(dagreGraph);

    const layoutedNodes = nodes.map((node) => {
        const { x, y } = dagreGraph.node(node.id);
        return {
            ...node,
            position: {
                x: x - NODE_WIDTH / 2,
                y: y - NODE_HEIGHT / 2,
            },
        };
    });

    return { nodes: layoutedNodes, edges };
}

export const LEVEL_CONFIG = {
    beginner: {
        label: 'Beginner',
        color: '#10b981',
        bg: 'rgba(16, 185, 129, 0.12)',
        border: 'rgba(16, 185, 129, 0.5)',
        glow: '0 0 16px rgba(16, 185, 129, 0.3)',
    },
    intermediate: {
        label: 'Intermediate',
        color: '#3b82f6',
        bg: 'rgba(59, 130, 246, 0.12)',
        border: 'rgba(59, 130, 246, 0.5)',
        glow: '0 0 16px rgba(59, 130, 246, 0.3)',
    },
    advanced: {
        label: 'Advanced',
        color: '#f59e0b',
        bg: 'rgba(245, 158, 11, 0.12)',
        border: 'rgba(245, 158, 11, 0.5)',
        glow: '0 0 16px rgba(245, 158, 11, 0.3)',
    },
    expert: {
        label: 'Expert',
        color: '#ec4899',
        bg: 'rgba(236, 72, 153, 0.12)',
        border: 'rgba(236, 72, 153, 0.5)',
        glow: '0 0 16px rgba(236, 72, 153, 0.3)',
    },
};
