import React, { useState, useEffect } from 'react';

export default function Members() {
    const [members, setMembers] = useState([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const fetchMembers = async () => {
        const res = await fetch('http://localhost:5000/api/members');
        const data = await res.json();
        setMembers(data);
    };

    useEffect(() => { fetchMembers(); }, []);

    const handleAddMember = async (e) => {
        e.preventDefault();
        await fetch('http://localhost:5000/api/members', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email })
        });
        setName('');
        setEmail('');
        fetchMembers();
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm h-fit">
                <h2 className="text-xl font-bold mb-4">Register Member</h2>
                <form onSubmit={handleAddMember} className="space-y-4">
                    <input type="text" placeholder="Full Name" className="w-full p-2 border rounded" value={name} onChange={e => setName(e.target.value)} required />
                    <input type="email" placeholder="Email Address" className="w-full p-2 border rounded" value={email} onChange={e => setEmail(e.target.value)} required />
                    <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded font-bold hover:bg-blue-700">Add Member</button>
                </form>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm md:col-span-2">
                <h2 className="text-xl font-bold mb-4">Active System Members</h2>
                <ul className="divide-y">
                    {members.map(m => (
                        <li key={m.member_id} className="py-3 flex justify-between items-center">
                            <div>
                                <p className="font-semibold text-gray-900">{m.name}</p>
                                <p className="text-sm text-gray-500">{m.email}</p>
                            </div>
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">ID: {m.member_id}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}