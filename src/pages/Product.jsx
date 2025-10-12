import React, { useState } from "react";

const Product = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [editedProduct, setEditedProduct] = useState({
    name: "",
    description: "",
    price: "",
  });

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1599,
      image:
        "https://images.unsplash.com/photo-1585386959984-a41552231693?auto=format&fit=crop&w=800&q=80",
      description:
        "Noise-cancelling wireless headphones with deep bass and long battery life.",
    },
    {
      id: 2,
      name: "Smartwatch",
      price: 2599,
      image:
        "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=800&q=80",
      description:
        "Track your fitness, heart rate, and notifications on the go.",
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      price: 899,
      image:
        "https://images.unsplash.com/photo-1581276879432-15a19d654956?auto=format&fit=crop&w=800&q=80",
      description:
        "Portable speaker with clear sound and 12 hours of playtime.",
    },
    {
      id: 4,
      name: "Gaming Mouse",
      price: 1299,
      image:
        "https://images.unsplash.com/photo-1610312279862-13d0f2d9e4c2?auto=format&fit=crop&w=800&q=80",
      description:
        "High precision gaming mouse with RGB lighting and programmable buttons.",
    },
  ]);

  // Filter products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Open modal and prefill product details
  const handleEdit = (product) => {
    setSelectedProduct(product);
    setEditedProduct({
      name: product.name,
      description: product.description,
      price: product.price,
    });
  };

  // Close modal
  const closeModal = () => {
    setSelectedProduct(null);
  };

  // Save updated product
  const handleSave = () => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === selectedProduct.id ? { ...p, ...editedProduct } : p
      )
    );
    closeModal();
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 sm:mb-0">
          Product Management
        </h1>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search product..."
          className="w-full sm:w-72 px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-500 focus:outline-none transition"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-gradient-to-b from-white to-gray-50 shadow-md hover:shadow-2xl rounded-2xl overflow-hidden transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 flex flex-col border border-gray-100"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col flex-grow">
                <h2 className="text-lg font-semibold text-gray-800 mb-1">
                  {product.name}
                </h2>
                <p className="text-gray-500 text-sm mb-3 flex-grow">
                  {product.description}
                </p>
                <div className="flex justify-between items-center mt-auto">
                  <p className="text-purple-600 font-bold text-xl">
                    ₱{product.price.toLocaleString()}
                  </p>
                  <button
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2 rounded-lg shadow hover:from-purple-700 hover:to-indigo-600 transition-all"
                    onClick={() => handleEdit(product)}
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center mt-10 text-lg">
          No products found for "<span className="font-semibold">{searchTerm}</span>"
        </p>
      )}

      {/* Enhanced Edit Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-md bg-black/40">
          <div className="relative bg-gradient-to-b from-white/90 to-gray-100/90 border border-gray-200 shadow-2xl rounded-2xl w-11/12 sm:w-96 p-6 animate-fadeIn scale-95 hover:scale-100 transition-all duration-300">
            {/* Close Button */}
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-2xl font-bold transition"
              onClick={closeModal}
            >
              ×
            </button>

            {/* Header */}
            <h2 className="text-2xl font-bold text-center mb-5 bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              ✏️ Edit Product
            </h2>

            {/* Product Image */}
            <div className="w-full h-40 rounded-xl overflow-hidden mb-4">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover hover:scale-105 transition-all duration-300"
              />
            </div>

            {/* Inputs */}
            <div className="space-y-3">
              <div>
                <label className="block text-gray-700 font-semibold text-sm mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  value={editedProduct.name}
                  onChange={(e) =>
                    setEditedProduct({ ...editedProduct, name: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold text-sm mb-1">
                  Description
                </label>
                <textarea
                  rows="3"
                  value={editedProduct.description}
                  onChange={(e) =>
                    setEditedProduct({
                      ...editedProduct,
                      description: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 resize-none focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                ></textarea>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold text-sm mb-1">
                  Price (₱)
                </label>
                <input
                  type="number"
                  value={editedProduct.price}
                  onChange={(e) =>
                    setEditedProduct({
                      ...editedProduct,
                      price: Number(e.target.value),
                    })
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-between mt-6">
              <button
                className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold transition-all"
                onClick={closeModal}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-md hover:shadow-xl hover:from-purple-700 hover:to-indigo-700 transition-all"
                onClick={handleSave}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;
