import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import UpdateProfileDialog from '../components/UpdateProfileDialog'
import useUserProfile from '../hooks/useUserProfile'
import { updateMyProfile } from '../services/authApi'
import { setUser } from '../features/auth/authSlice'

function UserProfilePage() {
  const dispatch = useDispatch()
  const token = useSelector((state) => state.auth.token)

  const {
    profile,
    isLoading,
    errorMessage,
    reloadProfile,
  } = useUserProfile(token)

  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [infoMessage, setInfoMessage] = useState('')

  async function handleSave(formValues) {
    setIsSaving(true)
    setInfoMessage('')

    try {
      const data = await updateMyProfile(formValues, token)

      dispatch(setUser(data.user))
      await reloadProfile()

      setInfoMessage(
        data.message || 'Profile updated successfully.'
      )

      setIsDialogOpen(false)
    } catch (error) {
      setInfoMessage(
        error?.response?.data?.message ||
          'Profile update failed.'
      )
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-lg font-medium text-gray-600">
          Loading Profile...
        </p>
      </div>
    )
  }

  if (errorMessage) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-red-600 font-medium">
          {errorMessage}
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 rounded-t-2xl px-4">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Header */}
        <div className="h-32 bg-green-500"></div>

        {/* Profile Section */}
        <div className="px-8 pb-8">

          {/* Image + Basic Info */}
          <div className="flex flex-col md:flex-row md:items-center gap-6 -mt-16">

            {/* Profile Image */}
            <div>
              {profile?.profilePhoto ? (
                <img
                  src={`http://localhost:5024${profile.profilePhoto}`}
                  alt="Profile"
                  className="w-32 h-32 rounded-full border-4 border-white object-cover shadow-md"
                  onError={(e) => {
                    e.target.src =
                      'https://via.placeholder.com/150'
                  }}
                />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gray-200 border-4 border-white flex items-center justify-center text-5xl shadow-md">
                  👤
                </div>
              )}
            </div>

            {/* User Info */}
            <div className="mt-4 md:mt-10">
              <h1 className="text-3xl font-bold text-gray-800">
                {/* {profile?.fullName || 'User'} */}
                {profile?.fullName
                ? profile.fullName.charAt(0).toUpperCase() + profile.fullName.slice(1)
                : "profile"}
              </h1>

              <p className="text-gray-600 mt-1">
                {profile?.email}
              </p>

              <p className="text-gray-600">
                {profile?.phoneNumber}
              </p>

              <span className="inline-block m-3 px-4 p-2 bg-green-400 text-white-700 rounded-xl  text-sm font-medium">
                {profile?.role || 'Student'}
              </span>
            </div>
          </div>

          {/* Profile Details */}
          <div className="mt-10 grid md:grid-cols-2 gap-6">

            <div className="bg-gray-50 p-5 rounded-xl border">
              <h3 className="font-semibold text-gray-700 mb-2">
                Full Name
              </h3>
              {/* <p>{profile?.fullName || '-'}</p> */}
               {profile?.fullName
                ? profile.fullName.charAt(0).toUpperCase() + profile.fullName.slice(1)
                : "profile"}
            </div>

            <div className="bg-gray-50 p-5 rounded-xl border">
              <h3 className="font-semibold text-gray-700 mb-2">
                Email Address
              </h3>
              <p>{profile?.email || '-'}</p>
            </div>

            <div className="bg-gray-50 p-5 rounded-xl border">
              <h3 className="font-semibold text-gray-700 mb-2">
                Phone Number
              </h3>
              <p>{profile?.phoneNumber || '-'}</p>
            </div>

            <div className="bg-gray-50 p-5 rounded-xl border">
              <h3 className="font-semibold text-gray-700 mb-2">
                Role
              </h3>
              <p>{profile?.role || '-'}</p>
            </div>
          </div>

          {/* Bio */}
          <div className="mt-8 bg-gray-50 p-5 rounded-xl border">
            <h3 className="font-semibold text-gray-700 mb-3">
              About Me
            </h3>

            <p className="text-gray-700">
              {profile?.bio || 'No bio added yet'}
            </p>
          </div>

          {/* Skills */}
          <div className="mt-8 bg-gray-50 p-5 rounded-xl border">
            <h3 className="font-semibold text-gray-700 mb-3">
              Skills
            </h3>

            <div className="flex flex-wrap gap-2">
              {profile?.skills ? (
                profile.skills
                  .split(',')
                  .map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm"
                    >
                      {skill.trim()}
                    </span>
                  ))
              ) : (
                <p>No skills added</p>
              )}
            </div>
          </div>

          {/* Resume */}
          <div className="mt-8 bg-gray-50 p-5 rounded-xl border">
            <h3 className="font-semibold text-gray-700 mb-3">
              Resume
            </h3>

            {profile?.resume ? (
              <a
                href={`http://localhost:5024${profile.resume}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
              >
                📄 {profile.resumeOriginalName}
              </a>
            ) : (
              <p>No resume uploaded</p>
            )}
          </div>

          {/* Update Button */}
          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => setIsDialogOpen(true)}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-xl font-medium transition"
            >
              Update Profile
            </button>
          </div>

          {/* Success/Error Message */}
          {infoMessage && (
            <div className="mt-4">
              <p className="text-center text-green-600 font-medium">
                {infoMessage}
              </p>
            </div>
          )}
        </div>
      </div>

      {isDialogOpen && (
        <UpdateProfileDialog
          profile={profile}
          isSaving={isSaving}
          onClose={() => setIsDialogOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  )
}

export default UserProfilePage