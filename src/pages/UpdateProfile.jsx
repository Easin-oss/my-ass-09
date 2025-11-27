import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { validateName } from '../../utils/validation'
import toast from 'react-hot-toast'

const UpdateProfile = () => {
  const { user, updateUserProfile } = useAuth()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    photoURL: user?.photoURL || ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateName(formData.displayName)) {
      toast.error('Name must be at least 2 characters long')
      return
    }

    // Check if there are any changes
    if (formData.displayName === user?.displayName && formData.photoURL === user?.photoURL) {
      toast.error('No changes made to profile')
      return
    }

    setLoading(true)
    try {
      await updateUserProfile({
        displayName: formData.displayName,
        photoURL: formData.photoURL || ''
      })
      toast.success('Profile updated successfully!')
      navigate('/profile')
    } catch (error) {
      console.error('Profile update error:', error)
      toast.error('Failed to update profile: ' + error.message)
    }
    setLoading(false)
  }

  const handleCancel = () => {
    navigate('/profile')
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8" data-aos="fade-up">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Update Profile
          </h1>
          <p className="text-lg text-gray-600">
            Update your personal information and profile picture
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8" data-aos="fade-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Current Profile Preview */}
            <div className="text-center mb-8">
              <div className="inline-block relative">
                <img
                  src={formData.photoURL || user?.photoURL || '/default-avatar.png'}
                  alt="Profile preview"
                  className="w-24 h-24 rounded-full border-4 border-blue-500 object-cover mx-auto"
                />
                <div className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-1">
                  <span className="text-white text-xs">📷</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Profile picture preview
              </p>
            </div>

            {/* Display Name */}
            <div>
              <label htmlFor="displayName" className="block text-sm font-medium text-gray-700 mb-2">
                Display Name *
              </label>
              <input
                id="displayName"
                name="displayName"
                type="text"
                required
                value={formData.displayName}
                onChange={handleChange}
                className="input-field"
                placeholder="Enter your display name"
              />
              {formData.displayName && !validateName(formData.displayName) && (
                <p className="text-red-500 text-sm mt-2">
                  Name must be at least 2 characters long
                </p>
              )}
            </div>

            {/* Photo URL */}
            <div>
              <label htmlFor="photoURL" className="block text-sm font-medium text-gray-700 mb-2">
                Photo URL
              </label>
              <input
                id="photoURL"
                name="photoURL"
                type="url"
                value={formData.photoURL}
                onChange={handleChange}
                className="input-field"
                placeholder="https://example.com/your-photo.jpg"
              />
              <p className="text-sm text-gray-500 mt-2">
                Enter a direct link to your profile picture. Leave empty to use default avatar.
              </p>
            </div>

            {/* Current Email (Read-only) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="input-field bg-gray-100 cursor-not-allowed"
              />
              <p className="text-sm text-gray-500 mt-2">
                Email address cannot be changed from this page.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={loading || !validateName(formData.displayName)}
                className="flex-1 bg-blue-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-colors duration-200"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Updating...
                  </span>
                ) : (
                  'Update Profile'
                )}
              </button>
              
              <button
                type="button"
                onClick={handleCancel}
                className="flex-1 bg-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-400 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>

        {/* Help Section */}
        <div className="bg-blue-50 rounded-2xl p-6 mt-8" data-aos="fade-up">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Profile Tips
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
              Use a clear, recent photo for better recognition
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
              Your display name will be visible to service providers
            </li>
            <li className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
              You can always come back and update your information later
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default UpdateProfile