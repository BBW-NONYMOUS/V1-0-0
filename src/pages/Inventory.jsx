import React, { useState } from "react";

const Inventory = () => {
  const [inventoryData, setInventoryData] = useState([
    { id: 1, name: "Wireless Mouse", category: "Electronics", stock: 42, price: 599, status: "In Stock" },
    { id: 2, name: "Mechanical Keyboard", category: "Electronics", stock: 12, price: 2499, status: "Low Stock" },
    { id: 3, name: "Office Chair", category: "Furniture", stock: 0, price: 4999, status: "Out of Stock" },
    { id: 4, name: "Notebook", category: "Stationery", stock: 120, price: 45, status: "In Stock" },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentItem, setCurrentItem] = useState({
    id: null,
    name: "",
    category: "",
    stock: "",
    price: "",
    status: "In Stock",
  });
  const [deleteItemId, setDeleteItemId] = useState(null);

  // 🔹 Open Add/Edit Modal
  const openModal = (item = null) => {
    if (item) {
      setCurrentItem(item);
      setIsEditing(true);
    } else {
      setCurrentItem({
        id: null,
        name: "",
        category: "",
        stock: "",
        price: "",
        status: "In Stock",
      });
      setIsEditing(false);
    }
    setShowModal(true);
  };

  // 🔹 Handle Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      setInventoryData((prev) =>
        prev.map((item) => (item.id === currentItem.id ? currentItem : item))
      );
    } else {
      setInventoryData((prev) => [
        ...prev,
        { ...currentItem, id: Date.now() },
      ]);
    }
    setShowModal(false);
  };

  // 🔹 Open Delete Confirmation Modal
  const confirmDelete = (id) => {
    setDeleteItemId(id);
    setShowDeleteModal(true);
  };

  // 🔹 Perform Delete
  const handleDelete = () => {
    setInventoryData((prev) => prev.filter((item) => item.id !== deleteItemId));
    setShowDeleteModal(false);
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">
          Inventory Overview
        </h1>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            placeholder="Search items..."
            className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={() => openModal()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            + Add Item
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white shadow-lg rounded-xl overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-gray-700 font-semibold">Item Name</th>
              <th className="p-3 text-gray-700 font-semibold">Category</th>
              <th className="p-3 text-gray-700 font-semibold">Stock</th>
              <th className="p-3 text-gray-700 font-semibold">Price (₱)</th>
              <th className="p-3 text-gray-700 font-semibold">Status</th>
              <th className="p-3 text-gray-700 font-semibold text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventoryData.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50 transition-colors">
                <td className="p-3">{item.name}</td>
                <td className="p-3">{item.category}</td>
                <td className="p-3">{item.stock}</td>
                <td className="p-3">₱{item.price.toLocaleString()}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      item.status === "In Stock"
                        ? "bg-green-100 text-green-700"
                        : item.status === "Low Stock"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="p-3 flex justify-center gap-2">
                  <button
                    onClick={() => openModal(item)}
                    className="px-3 py-1 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => confirmDelete(item.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 mx-4">
            <h2 className="text-2xl font-semibold mb-4">
              {isEditing ? "Edit Item" : "Add New Item"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Item Name"
                value={currentItem.name}
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, name: e.target.value })
                }
                required
                className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                placeholder="Category"
                value={currentItem.category}
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, category: e.target.value })
                }
                required
                className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                placeholder="Stock"
                value={currentItem.stock}
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, stock: e.target.value })
                }
                required
                className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                placeholder="Price (₱)"
                value={currentItem.price}
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, price: e.target.value })
                }
                required
                className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              />
              <select
                value={currentItem.status}
                onChange={(e) =>
                  setCurrentItem({ ...currentItem, status: e.target.value })
                }
                className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
              >
                <option>In Stock</option>
                <option>Low Stock</option>
                <option>Out of Stock</option>
              </select>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                >
                  {isEditing ? "Save Changes" : "Add Item"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm mx-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-red-100 p-2 rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-red-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M12 4.5a7.5 7.5 0 11-7.5 7.5A7.5 7.5 0 0112 4.5z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-gray-800">Delete Item</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this item? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
