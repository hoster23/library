import React, { useState, useEffect } from 'react';
import BookForm from './BookForm';

export default function Books({ onBorrowClick }) {
    const [books, setBooks] = useState([]);

    const fetchBooks = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/books');
            const data = await res.json();
            setBooks(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Error loading catalogue:", err);
            setBooks([]);
        }
    };

    useEffect(() => { fetchBooks(); }, []);

    return (
        <div className="space-y-6">
            {/* Book Entry Creation Form */}
            <BookForm onBookAdded={fetchBooks} />
            
            {/* Table Inventory Report Component */}
            <div className="bg-white p-6 rounded-xl shadow-sm">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Library Catalogue Inventory Report</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b bg-gray-50 text-xs font-bold uppercase text-gray-500 tracking-wider">
                                <th className="p-3">Book ID</th>
                                <th className="p-3">Book Title</th>
                                <th className="p-3">Author</th>
                                <th className="p-3">ISBN Barcode</th>
                                <th className="p-3">Stock Levels</th>
                                <th className="p-3 text-center">Operation</th>
                            </tr>
                        </thead>
                        <tbody>
                            {books.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="text-center p-8 text-gray-400 text-sm">
                                        No book records found in the system catalog index.
                                    </td>
                                </tr>
                            ) : (
                                books.map(book => (
                                    <tr key={book.book_id} className="border-b text-sm hover:bg-gray-50 transition">
                                        <td className="p-3 text-gray-500 font-medium">#{book.book_id}</td>
                                        <td className="p-3 font-semibold text-gray-900">{book.title}</td>
                                        <td className="p-3 text-gray-600">{book.author}</td>
                                        <td className="p-3 text-gray-500 font-mono text-xs">{book.isbn || 'N/A'}</td>
                                        <td className="p-3">
                                            <span className={`inline-block text-xs px-2.5 py-1 rounded-full font-medium ${
                                                book.available_copies > 0 
                                                    ? 'bg-green-100 text-green-800' 
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                                                {book.available_copies} / {book.total_copies} Units Available
                                            </span>
                                        </td>
                                        <td className="p-3 text-center">
                                            <button 
                                                onClick={() => onBorrowClick(book.book_id)}
                                                disabled={book.available_copies === 0}
                                                className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded-lg hover:bg-blue-700 transition disabled:opacity-40 disabled:hover:bg-blue-600 font-medium shadow-sm"
                                            >
                                                Issue Loan
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}