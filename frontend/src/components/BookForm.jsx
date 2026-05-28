import React, { useState } from 'react';

export default function BookForm({ onBookAdded }) {
    const [formData, setFormData] = useState({
        title: '', author: '', publisher: '', 
        publication_year: '', isbn: '', total_copies: 1, category_id: 1
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch('http://localhost:5000/api/books', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        if (res.ok) {
            setFormData({ title: '', author: '', publisher: '', publication_year: '', isbn: '', total_copies: 1, category_id: 1 });
            onBookAdded();
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-gray-800 mb-2">Add New Book Asset</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Book Title" className="p-2 border rounded bg-gray-50" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} required />
                <input type="text" placeholder="Author Name" className="p-2 border rounded bg-gray-50" value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} required />
                <input type="text" placeholder="Publisher" className="p-2 border rounded bg-gray-50" value={formData.publisher} onChange={e => setFormData({...formData, publisher: e.target.value})} />
                <input type="number" placeholder="Year" className="p-2 border rounded bg-gray-50" value={formData.publication_year} onChange={e => setFormData({...formData, publication_year: e.target.value})} />
                <input type="text" placeholder="ISBN Barcode" className="p-2 border rounded bg-gray-50" value={formData.isbn} onChange={e => setFormData({...formData, isbn: e.target.value})} />
                <input type="number" placeholder="Total Copies" className="p-2 border rounded bg-gray-50" min="1" value={formData.total_copies} onChange={e => setFormData({...formData, total_copies: e.target.value})} required />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded font-semibold hover:bg-blue-700 transition">Save Book Entry</button>
        </form>
    );
}