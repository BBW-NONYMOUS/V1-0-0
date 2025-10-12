import React, { useState } from "react";

const ActiveUsersTable = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      role: "Admin",
      status: "Active",
      lastActive: "2 mins ago",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      role: "Buyer",
      status: "Offline",
      lastActive: "3 hours ago",
    },
    {
      id: 3,
      name: "Carlos Reyes",
      email: "carlos.reyes@example.com",
      role: "Seller",
      status: "Active",
      lastActive: "5 mins ago",
    },
    {
      id: 4,
      name: "Sophia Cruz",
      email: "sophia.cruz@example.com",
      role: "Buyer",
      status: "Offline",
      lastActive: "1 day ago",
    },
    {
      id: 5,
      name: "Michael Tan",
      email: "michael.tan@example.com",
      role: "Seller",
      status: "Active",
      lastActive: "Just now",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Handle delete click
  const handleDeleteClick = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  // Confirm delete
  const confirmDelete = () => {
    setUsers(users.filter((u) => u.id !== selectedUser.id));
    setShowModal(false);
    setSelectedUser(null);
  };

  // Cancel delete
  const cancelDelete = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">
        Active & Offline User Monitoring
      </h1>

      <div className="overflow-x-auto bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200">
        <table className="min-w-full text-sm text-gray-700 border-collapse">
          <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-4 text-left border-b border-gray-300">#</th>
              <th className="px-6 py-4 text-left border-b border-gray-300">Name</th>
              <th className="px-6 py-4 text-left border-b border-gray-300">Email</th>
              <th className="px-6 py-4 text-left border-b border-gray-300">Role</th>
              <th className="px-6 py-4 text-left border-b border-gray-300">Status</th>
              <th className="px-6 py-4 text-left border-b border-gray-300">Last Active</th>
              <th className="px-6 py-4 text-center border-b border-gray-300">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr
                key={user.id}
                className={`hover:bg-gray-50 transition-all duration-200 ${
                  index % 2 === 0 ? "bg-gray-50/70" : "bg-white"
                }`}
              >
                <td className="px-6 py-4 border-b border-gray-200">{index + 1}</td>
                <td className="px-6 py-4 border-b border-gray-200 font-semibold">
                  {user.name}
                </td>
                <td className="px-6 py-4 border-b border-gray-200">{user.email}</td>
                <td className="px-6 py-4 border-b border-gray-200">{user.role}</td>
                <td className="px-6 py-4 border-b border-gray-200">
                  {user.status === "Active" ? (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700 border border-green-300">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                      Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 border border-red-300">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                      Offline
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 border-b border-gray-200">{user.lastActive}</td>
                <td className="px-6 py-4 border-b border-gray-200 text-center">
                  <button
                    className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-3 py-1 rounded-lg shadow-md hover:from-pink-700 hover:to-red-700 transition-all text-xs font-semibold"
                    onClick={() => handleDeleteClick(user)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      {showModal && selectedUser && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-white/95 border border-red-300 shadow-2xl rounded-2xl p-6 sm:p-8 w-11/12 sm:w-96 relative">
            {/* Close button */}
            <button
              onClick={cancelDelete}
              className="absolute top-3 right-3 text-gray-400 hover:text-red-600 text-2xl font-bold"
            >
              ×
            </button>

            {/* Header */}
            <div className="flex flex-col items-center text-center">
              <div className="w-14 h-14 flex items-center justify-center bg-red-100 text-red-600 rounded-full mb-4">
                ⚠️
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                Confirm Deletion
              </h2>
              <p className="text-gray-500 text-sm">
                Are you sure you want to remove{" "}
                <span className="font-semibold text-red-600">
                  {selectedUser.name}
                </span>{" "}
                from the system? This action cannot be undone.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex justify-center space-x-4 mt-6">
              <button
                onClick={cancelDelete}
                className="px-5 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold transition-all"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-red-600 to-pink-600 text-white font-semibold shadow-md hover:from-pink-700 hover:to-red-700 transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveUsersTable;
