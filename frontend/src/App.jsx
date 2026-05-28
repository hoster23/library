import React, { useState } from 'react';
import BookList from './components/Books';
import MemberList from './components/Members';
import StaffList from './components/Staff';
import Borrowings from './components/Borrowings';
import Dashboard from './components/Dashboard';
import Login from './components/Login';

function App() {
    const [user, setUser] = useState(null); 
    const [activeTab, setActiveTab] = useState('dashboard');
    const [selectedBookId, setSelectedBookId] = useState(null);

    const handleBorrowClick = (id) => {
        setSelectedBookId(id);
        setActiveTab('transactions');
    };

    // Global Auth Shield
    if (!user) {
        return <Login onLoginSuccess={(staffData) => setUser(staffData)} />;
    }

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header Area */}
            <header className="max-w-6xl mx-auto py-6 px-4 flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-extrabold text-gray-900"> Library Management system</h1>
                    <p className="text-gray-600">
                        Librarian: <span className="font-semibold text-blue-600">{user.name} ({user.position})</span>
                    </p>
                </div>
                <button 
                    onClick={() => setUser(null)} 
                    className="bg-red-100 text-red-700 px-4 py-2 rounded-lg font-medium hover:bg-red-200 transition text-sm"
                >
                    Log Out
                </button>
            </header>

            {/* Navigation Tabs */}
            <nav className="max-w-6xl mx-auto mb-6 px-4 flex space-x-2">
                {['dashboard', 'books', 'members', 'staff', 'transactions'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => {
                            setActiveTab(tab);
                            if (tab !== 'transactions') setSelectedBookId(null);
                        }}
                        className={`px-4 py-2 rounded-lg font-medium capitalize transition ${
                            activeTab === tab
                                ? 'bg-blue-600 text-white shadow'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        {tab === 'transactions' ? 'Loans & Borrowing' : tab}
                    </button>
                ))}
            </nav>

            {/* Workspace Context Routers */}
            <main className="max-w-6xl mx-auto px-4 pb-12">
                {activeTab === 'dashboard' && <Dashboard />}
                {activeTab === 'books' && <BookList onBorrowClick={handleBorrowClick} />}
                {activeTab === 'members' && <MemberList />}
                {activeTab === 'staff' && <StaffList />}
                {activeTab === 'transactions' && (
                    <Borrowings 
                        selectedBookId={selectedBookId} 
                        clearSelection={() => setSelectedBookId(null)} 
                    />
                )}
            </main>
        </div>
    );
}

export default App;