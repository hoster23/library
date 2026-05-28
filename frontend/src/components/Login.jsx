import React, { useState } from 'react';

export default function Login({ onLoginSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const res = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (res.ok && data.success) {
                onLoginSuccess(data.staff);
            } else {
                setError(data.error || 'Invalid account details.');
            }
        } catch (err) {
            setError('Could not establish connection to the backend auth services.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-md border border-gray-200">
                <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-1"> Library management System</h2>
                <p className="text-sm text-gray-500 text-center mb-6">Staff authentication portal</p>
                
                {error && (
                    <div className="p-3 mb-4 text-sm text-red-800 bg-red-100 rounded-lg font-medium">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Account Email</label>
                        <input 
                            type="email" 
                            className="mt-1 block w-full p-2.5 border rounded-lg bg-gray-50 text-sm focus:ring-blue-500 focus:border-blue-500"
                            placeholder="admin@library.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">System Password</label>
                        <input 
                            type="password" 
                            className="mt-1 block w-full p-2.5 border rounded-lg bg-gray-50 text-sm focus:ring-blue-500 focus:border-blue-500"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                        />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white p-2.5 rounded-lg font-bold hover:bg-blue-700 transition">
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
}