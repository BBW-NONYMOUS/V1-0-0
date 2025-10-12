import React from "react";
import Sudo from "../assets/images/Sudo.png";

const Home = () => {
  return (
    <div className="container mx-auto p-4 sm:p-6 md:p-8">
      {/* Page Header */}
      <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-8">
         Sudo Owner Dashboard
      </h1>

      {/* Owner Information Card */}
      <div className="bg-white shadow-xl rounded-2xl p-6 sm:p-8 border border-gray-100 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 hover:shadow-2xl transition-all duration-300">
        {/* Owner Profile Image */}
        <img
          src= {Sudo}
          alt="Owner Profile"
          className="w-40 h-40 object-cover rounded-full shadow-md border-4 border-blue-500"
        />

        {/* Owner Details */}
        <div className="flex flex-col space-y-3">
          <h2 className="text-2xl font-bold text-gray-800">Joshua</h2>
          <p className="text-gray-500 italic">System Administrator / Developer</p>

          <p className="text-gray-700 leading-relaxed">
            Hello  I’m <span className="font-semibold text-blue-600">Joshua</span>, the Sudo Owner and lead developer of this system.
            My main goal is to ensure smooth management of products, user access, and business analytics across our platform.
          </p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl p-3 shadow-md">
              <h4 className="font-semibold text-sm">Email</h4>
              <p className="text-sm break-words">joshualegada14@gmail.com</p>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl p-3 shadow-md">
              <h4 className="font-semibold text-sm">Role</h4>
              <p className="text-sm">Developer</p>
            </div>

            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl p-3 shadow-md">
              <h4 className="font-semibold text-sm">Contact</h4>
              <p className="text-sm">09105881735</p>
            </div>

            <div className="bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-xl p-3 shadow-md">
              <h4 className="font-semibold text-sm">Location</h4>
              <p className="text-sm">Tacurong City, Sultan Kudarat</p>
            </div>
          </div>
        </div>
      </div>

      {/* System Summary Section */}
      <div className="mt-10 bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-gray-200 shadow-sm">
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">📊 System Overview</h2>
        <p className="text-gray-600 mb-4">
          This system allows efficient management of Products, Inventory, Users, and overall performance analytics.
          As the Sudo Owner, you have complete control over system operations and configurations.
        </p>

        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Manage and monitor all user accounts and permissions.</li>
          <li>Track product sales, purchases, and performance data.</li>
          <li>Update system configurations and backend logic securely.</li>
          <li>Analyze growth trends and generate insightful reports.</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;
