import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Profile = () => {
  const { user } = useAuth()

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A'
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            My Profile
          </h1>
          <p className="text-lg text-gray-600">
            Manage your account information and preferences
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-2" data-aos="fade-right">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  Profile Information
                </h2>
                <Link
                  to="/update-profile"
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200 font-medium"
                >
                  Update Profile
                </Link>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-6">
                  <img
                    src={user?.photoURL || '/default-avatar.png'}
                    alt={user?.displayName || 'User'}
                    className="w-20 h-20 rounded-full border-4 border-blue-500 object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {user?.displayName || 'No name set'}
                    </h3>
                    <p className="text-gray-600">{user?.email}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Member since {formatDate(user?.metadata?.creationTime)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Display Name</h4>
                    <p className="text-gray-800 font-medium">
                      {user?.displayName || 'Not set'}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Email Address</h4>
                    <p className="text-gray-800 font-medium">{user?.email}</p>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Email Verified</h4>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      user?.emailVerified 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {user?.emailVerified ? 'Verified' : 'Not Verified'}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Last Sign In</h4>
                    <p className="text-gray-800 font-medium">
                      {formatDate(user?.metadata?.lastSignInTime)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mt-8" data-aos="fade-up">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Recent Activity
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">📅</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Account Created</p>
                      <p className="text-sm text-gray-600">{formatDate(user?.metadata?.creationTime)}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">🔐</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Last Login</p>
                      <p className="text-sm text-gray-600">{formatDate(user?.metadata?.lastSignInTime)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6" data-aos="fade-left">
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Link
                  to="/services"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
                >
                  <span className="text-blue-500">🔍</span>
                  <span className="text-gray-700">Browse Services</span>
                </Link>
                
                <button className="flex items-center space-x-3 p-3 rounded-lg hover:bg-green-50 transition-colors duration-200 w-full text-left">
                  <span className="text-green-500">📚</span>
                  <span className="text-gray-700">Winter Care Guide</span>
                </button>
                
                <button className="flex items-center space-x-3 p-3 rounded-lg hover:bg-purple-50 transition-colors duration-200 w-full text-left">
                  <span className="text-purple-500">⭐</span>
                  <span className="text-gray-700">Favorite Services</span>
                </button>
              </div>
            </div>

            {/* Account Status */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Account Status
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Profile Complete</span>
                  <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                    {user?.displayName ? '100%' : '50%'}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Email Verified</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user?.emailVerified 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {user?.emailVerified ? 'Yes' : 'Pending'}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Member Since</span>
                  <span className="text-gray-800 font-medium text-sm">
                    {formatDate(user?.metadata?.creationTime)}
                  </span>
                </div>
              </div>
            </div>

            {/* Support Card */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">Need Help?</h3>
              <p className="text-blue-100 text-sm mb-4">
                Our support team is here to help you with any questions about winter pet care.
              </p>
              <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200 w-full">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile