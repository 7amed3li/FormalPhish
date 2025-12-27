import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
    return (
        <div className="text-center py-20">
            <h1 className="text-6xl font-bold text-slate-800 mb-4">404</h1>
            <p className="text-xl text-slate-400 mb-8">Page not found</p>
            <Link to="/" className="text-cyan-500 hover:text-cyan-400">
                Return Home
            </Link>
        </div>
    );
};

export default NotFound;
