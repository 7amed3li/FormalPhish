import React, { useEffect, useMemo } from 'react';
import ReactFlow, {
    useNodesState,
    useEdgesState,
    MarkerType,
    type Node,
    type Edge,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface AutomataVisualizerProps {
    input: string;
    isAnalyzing: boolean;
}

// Initial Edges (Transitions) - Static
const initialEdges: Edge[] = [
    { id: 'e0-1', source: 'q0', target: 'q1', label: 'h, u, l', markerEnd: { type: MarkerType.ArrowClosed }, animated: true },
    { id: 'e0-2', source: 'q0', target: 'q2', label: 'p, a, s', markerEnd: { type: MarkerType.ArrowClosed }, animated: true },
    { id: 'e1-3', source: 'q1', target: 'q3', label: 't, r, g', markerEnd: { type: MarkerType.ArrowClosed }, animated: true },
    { id: 'e2-3', source: 'q2', target: 'q3', label: 's, w, d', markerEnd: { type: MarkerType.ArrowClosed }, animated: true },
    { id: 'e3-3', source: 'q3', target: 'q3', label: '*', type: 'smoothstep', markerEnd: { type: MarkerType.ArrowClosed }, animated: true },
];

const AutomataVisualizer: React.FC<AutomataVisualizerProps> = ({ input, isAnalyzing }) => {
    const { t } = useTranslation();

    const initialNodes = useMemo<Node[]>(() => [
        {
            id: 'q0',
            type: 'input',
            data: { label: `q0 (${t('visualizer.start_node')})` },
            position: { x: 50, y: 100 },
            style: { background: '#1e293b', color: '#fff', border: '1px solid #94a3b8', borderRadius: '50%', width: 60, height: 60, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '10px' },
        },
        {
            id: 'q1',
            data: { label: 'q1' },
            position: { x: 200, y: 50 },
            style: { background: '#1e293b', color: '#fff', border: '1px solid #94a3b8', borderRadius: '50%', width: 60, height: 60, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '10px' },
        },
        {
            id: 'q2',
            data: { label: 'q2' },
            position: { x: 200, y: 150 },
            style: { background: '#1e293b', color: '#fff', border: '1px solid #94a3b8', borderRadius: '50%', width: 60, height: 60, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '10px' },
        },
        {
            id: 'q3',
            data: { label: `q3 (${t('visualizer.risk_node')})` },
            position: { x: 350, y: 100 },
            style: { background: '#1e293b', color: '#fff', border: '2px solid #ef4444', borderRadius: '50%', width: 60, height: 60, display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '10px' },
        },
    ], [t]);

    const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [edges, , onEdgesChange] = useEdgesState(initialEdges);

    // Update nodes when language changes
    useEffect(() => {
        setNodes(initialNodes);
    }, [initialNodes, setNodes]);

    // Simulate state transitions based on input length (Mock Logic for Visuals)
    useEffect(() => {
        if (!input) {
            // Reset
            setNodes((nds) =>
                nds.map((node) => ({
                    ...node,
                    style: { ...node.style, background: '#1e293b', boxShadow: 'none' },
                }))
            );
            return;
        }

        const lastChar = input[input.length - 1]?.toLowerCase();
        let activeNodeId = 'q0';

        // Simple mock logic to switch states for visual effect
        if (['h', 'u', 'l'].includes(lastChar)) activeNodeId = 'q1';
        else if (['p', 'a', 's'].includes(lastChar)) activeNodeId = 'q2';
        else if (input.length > 5) activeNodeId = 'q3'; // Simulate reaching final state

        setNodes((nds) =>
            nds.map((node) => {
                if (node.id === activeNodeId) {
                    return {
                        ...node,
                        style: {
                            ...node.style,
                            background: activeNodeId === 'q3' ? '#7f1d1d' : '#0f766e', // Red for risk, Teal for active
                            boxShadow: activeNodeId === 'q3' ? '0 0 20px #ef4444' : '0 0 15px #2dd4bf',
                            transition: 'all 0.3s ease',
                        },
                    };
                }
                return {
                    ...node,
                    style: { ...node.style, background: '#1e293b', boxShadow: 'none' },
                };
            })
        );
    }, [input, setNodes]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="h-[300px] w-full bg-slate-950 rounded-xl border border-slate-800 overflow-hidden relative"
        >
            <div className="absolute top-2 left-4 z-10">
                <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">{t('visualizer.title')}</h3>
                <div className="flex items-center space-x-2 mt-1">
                    <div className={`w-2 h-2 rounded-full ${isAnalyzing ? 'bg-neon-teal animate-pulse' : 'bg-slate-600'}`} />
                    <span className="text-[10px] text-slate-500">{isAnalyzing ? t('visualizer.processing') : t('visualizer.idle')}</span>
                </div>
            </div>

            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                fitView
                attributionPosition="bottom-right"
                nodesDraggable={false}
                zoomOnScroll={false}
                panOnScroll={false}
                preventScrolling={false}
            >
                {/* Background can be added here if needed */}
            </ReactFlow>
        </motion.div>
    );
};

export default AutomataVisualizer;
