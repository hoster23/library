import React from 'react';

export default function StaffList() {
    // Standard mock roster layout matching the staff schema parameters
    const staffMembers = [
        { staff_id: 1, name: "Tumukunde Ange", position: "Head Librarian", department: "Administration", email: "ange@library.gov" },
        { staff_id: 2, name: "Jean Luc", position: "Archivist Specialist", department: "Records", email: "luc@library.gov" }
    ];

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-bold mb-4">Library Operations Personnel</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {staffMembers.map(staff => (
                    <div key={staff.staff_id} className="border p-4 rounded-lg bg-gray-50 flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-gray-900">{staff.name}</h3>
                            <p className="text-sm text-blue-600">{staff.position}</p>
                            <p className="text-xs text-gray-500 mt-1">{staff.email}</p>
                        </div>
                        <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">{staff.department}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}