export interface AnalysisResult {
    score: number;
    level: 'Low' | 'Medium' | 'High';
    details: {
        dfa: {
            score: number;
            details: string[];
            meta: Record<string, any>;
        };
        two_dfa: {
            score: number;
            details: string[];
            meta: Record<string, any>;
        };
        cfg: {
            score: number;
            details: string[];
            meta: Record<string, any>;
        };
    };
    timestamp?: string;
}

export interface HistoryItem {
    id: number;
    text: string;
    score: number;
    level: string;
    timestamp: string;
}

export interface Stats {
    total_scans: number;
    high_risk_count: number;
    medium_risk_count: number;
    low_risk_count: number;
}
