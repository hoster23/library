import React, { useState, useEffect } from 'react';

export default function Dashboard() {
    const [metrics, setMetrics] = useState({ totalBooks: 0, activeLoans: 0, totalMembers: 0 });

    useEffect(() => {
        const structuralTelemetry = async () => {
            const [bRes, mRes, tRes] = await Promise.all([
                fetch('http://localhost:5000/api/books'),
                fetch('http://localhost:5000/api/members'),
                fetch('http://localhost:5000/api/borrowings')
            ]);
            const [books, m_list, loans] = await Promise.all([bRes.json(), mRes.json(), tRes.json()]);
            
            setMetrics({
                totalBooks: books.reduce((acc, curr) => acc + curr.total_copies, 0),
                totalMembers: m_list.length,
                activeLoans: loans.filter(l => l.return_date === null).length
            });
        };
        structuralTelemetry();
    }, []);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-600">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Total Book Volumes</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{metrics.totalBooks}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-amber-500">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Active Book Loans</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{metrics.activeLoans}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">Registered Readers</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{metrics.totalMembers}</p>
            </div>
        </div>
    );
}