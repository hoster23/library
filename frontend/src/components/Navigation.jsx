import React from 'react';

export default function Navigation({ activeTab, setActiveTab, onLogout }) {
    const links = ['dashboard', 'books', 'members', 'staff', 'transactions'];
    return (
        <nav className="bg-slate-900 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <span className="text-xl font-black tracking-wider text-blue-400 uppercase"> Library Engine</span>
                <div className="flex space-x-2">
                    {links.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 rounded text-sm font-semibold capitalize transition ${
                                activeTab === tab ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-slate-800'
                            }`}
                        >
                            {tab === 'transactions' ? 'Borrowings' : tab}
                        </button>
                    ))}
                    <button onClick={onLogout} className="bg-red-600 hover:bg-red-700 px-3 py-2 rounded text-sm font-bold ml-4">
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}