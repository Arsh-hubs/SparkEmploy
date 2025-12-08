import React from 'react';
import { Link } from 'react-router-dom';

const AdminUsers = () => {
	// Minimal placeholder page for admin user management
	return (
		<div className="min-h-screen p-8 bg-gray-50">
			<div className="bg-white rounded-lg shadow-sm p-6">
				<h1 className="text-2xl font-bold">User Management</h1>
				<p className="text-gray-600">List and manage users (students & recruiters)</p>
				<div className="mt-6">
					<Link to="/admin/users/create" className="inline-block px-4 py-2 bg-red-600 text-white rounded">
						Create User
					</Link>
				</div>
			</div>
		</div>
		);
	};

export default AdminUsers;
