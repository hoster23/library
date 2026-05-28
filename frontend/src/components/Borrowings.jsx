import React, { useState, useEffect } from 'react';

export default function Borrowings({ selectedBookId, clearSelection }) {
    const [borrowings, setBorrowings] = useState([]);
    const [members, setMembers] = useState([]);
    const [formData, setFormData] = useState({ member_id: '', book_id: selectedBookId || '', duration_days: 14 });
    const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchTransactions();
        fetchMembers();
    }, []);

    useEffect(() => {
        if (selectedBookId) setFormData(prev => ({ ...prev, book_id: selectedBookId }));
    }, [selectedBookId]);

    const fetchTransactions = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/borrowings');
            const data = await res.json();
            setBorrowings(Array.isArray(data) ? data : []);
        } catch { setBorrowings([]); }
    };

    const fetchMembers = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/members');
            const data = await res.json();
            setMembers(Array.isArray(data) ? data : []);
        } catch { setMembers([]); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/borrowings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            
            if (res.ok) {
                setStatusMessage({ type: 'success', text: data.message });
                setFormData({ member_id: '', book_id: '', duration_days: 14 });
                clearSelection();
                fetchTransactions();
            } else {
                setStatusMessage({ type: 'error', text: data.error });
            }
        } catch {
            setStatusMessage({ type: 'error', text: "Failed to connect to backend server." });
        }
    };

    const handleReturn = async (id) => {
        const res = await fetch(`http://localhost:5000/api/borrowings/${id}/return`, { method: 'PUT' });
        const data = await res.json();
        alert(`${data.message} Fine Calculated: $${data.fine_amount || '0.00'}`);
        fetchTransactions();
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm h-fit">
                <h2 className="text-xl font-bold mb-4">Issue Book Loan</h2>
                {statusMessage.text && (
                    <div className={`p-3 rounded mb-3 text-sm font-semibold ${statusMessage.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {statusMessage.text}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Select Member</label>
                        <select 
                            className="mt-1 block w-full rounded border p-2 bg-gray-50"
                            value={formData.member_id}
                            onChange={e => setFormData({...formData, member_id: e.target.value})}
                            required
                        >
                            <option value="">-- Choose Member --</option>
                            {members.map(m => <option key={m.member_id} value={m.member_id}>{m.name} (ID: {m.member_id})</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Book ID Reference</label>
                        <input 
                            type="number" 
                            className="mt-1 block w-full rounded p-2 border bg-gray-50"
                            value={formData.book_id}
                            onChange={e => setFormData({...formData, book_id: e.target.value})}
                            required
                        />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded font-bold hover:bg-blue-700">
                        Confirm & Issue
                    </button>
                </form>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm md:col-span-2">
                <h2 className="text-xl font-bold mb-4">Active Operations Log</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b bg-gray-50 text-xs font-bold uppercase text-gray-500">
                                <th className="p-3">Book Name</th>
                                <th className="p-3">Member</th>
                                <th className="p-3">Due Date</th>
                                <th className="p-3">Status</th>
                                <th className="p-3 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {borrowings.map((b) => (
                                <tr key={b.borrowing_id} className="border-b text-sm hover:bg-gray-50">
                                    <td className="p-3 font-semibold">{b.book_title}</td>
                                    <td className="p-3">{b.member_name}</td>
                                    <td className="p-3 text-gray-600">{new Date(b.due_date).toLocaleDateString()}</td>
                                    <td className="p-3">
                                        {b.return_date 
                                            ? <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Returned</span>
                                            : <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded">Out on Loan</span>
                                        }
                                    </td>
                                    <td className="p-3 text-center">
                                        {!b.return_date && (
                                            <button 
                                                onClick={() => handleReturn(b.borrowing_id)}
                                                className="bg-gray-800 text-white text-xs px-3 py-1 rounded hover:bg-gray-700"
                                            >
                                                Process Return
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}