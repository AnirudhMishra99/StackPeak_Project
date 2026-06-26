import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { clearAuthError, signup } from '../features/auth/authSlice'

const initialValues = {
  fullName: '',
  email: '',
  phoneNumber: '',
  password: '',
  confirmPassword: '',
  role: 'student',
  file: null,
}

function validateSignup(values) {
  const errors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Full name is required.'
  }

  if (!values.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = 'Please enter a valid email.'
  }

  if (!values.phoneNumber.trim()) {
    errors.phoneNumber = 'Phone number is required.'
  } else if (!/^\d{10,15}$/.test(values.phoneNumber)) {
    errors.phoneNumber = 'Phone number must be 10-15 digits.'
  }

  if (!values.password.trim()) {
    errors.password = 'Password is required.'
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.'
  }

  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  if (!['student', 'admin'].includes(values.role)) {
    errors.role = 'Role must be student or admin.'
  }

  return errors
}

export default function SignupPage() {
  const [values, setValues] = useState(initialValues)
  const [fieldErrors, setFieldErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')
  const [showPassword, setShowPassword] = useState(false);
  const [showconfirmPassword, setShowconfirmPassword] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)

  useEffect(() => {
    return () => dispatch(clearAuthError())
  }, [])

  function onChange(e) {
    const { name, value, files } = e.target
    if (name === 'file') {
      setValues((prev) => ({ ...prev, file: files?.[0] || null }))
      return
    }
    setValues((prev) => ({ ...prev, [name]: value }))
    setFieldErrors((prev) => ({ ...prev, [name]: '' }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setSuccessMessage('')

    const errors = validateSignup(values)
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return

    const resultAction = await dispatch(signup(values))
    if (signup.fulfilled.match(resultAction)) {
      setSuccessMessage('Signup successful. Please login to continue.')
      setValues(initialValues)
      setTimeout(() => navigate('/login'), 800)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 rounded-t-2xl">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg space-y-5 mt-5 mb-5"
      >
        <div className="text-center">
          <h1 className="text-2xl font-bold">Signup</h1>
          <p className="text-gray-500 text-sm mt-1">Create your account</p>
        </div>

        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Rahul Sharma"
            value={values.fullName}
            onChange={onChange}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
          />
          {fieldErrors.fullName && (
            <p className="text-red-500 text-xs mt-1">{fieldErrors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            placeholder="rahul@test.com"
            value={values.email}
            onChange={onChange}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
          />
          {fieldErrors.email && (
            <p className="text-red-500 text-xs mt-1">{fieldErrors.email}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium mb-1">Phone Number</label>
          <input
            type="text"
            name="phoneNumber"
            placeholder="9876543210"
            value={values.phoneNumber}
            onChange={onChange}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
          />
          {fieldErrors.phoneNumber && (
            <p className="text-red-500 text-xs mt-1">{fieldErrors.phoneNumber}</p>
          )}
        </div>

        {/* Password */}
        <div>
  <label className="block text-sm font-medium mb-1">Password</label>

  <div className="relative">
    <input
      type={showPassword ? "text" : "password"}
      name="password"
      placeholder="Minimum 6 characters"
      value={values.password}
      onChange={onChange}
      className="w-full border rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-red-400"
    />

    {/* 👁 Eye Icon */}
    <span
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
    >
      {showPassword ? "🙈" : "👁️"}
    </span>
  </div>

  {/* Error */}
  {fieldErrors.password && (
    <p className="text-red-500 text-xs mt-1">
      {fieldErrors.password}
    </p>
  )}
</div>

  {/* conform password */}
        <div>
  <label className="block text-sm font-medium mb-1">Confirm Password</label>

  <div className="relative">
    <input
      type={showconfirmPassword ? "text" : "password"}
      name="confirmPassword"
      placeholder="Re-enter password "
      value={values.confirmPassword}
      onChange={onChange}
      className="w-full border rounded-lg px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-red-400"
    />

    {/* 👁 Eye Icon */}
    <span
      onClick={() => setShowconfirmPassword(!showconfirmPassword)}
      className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
    >
      {showconfirmPassword ? "🙈" : "👁️"}
    </span>
  </div>

  {/* Error */}
  {fieldErrors.confirmPassword && (
    <p className="text-red-500 text-xs mt-1">
      {fieldErrors.confirmPassword}
    </p>
  )}
</div>

        {/* Role */}
        <div>
          <label className="block text-sm font-medium mb-1">Role</label>
          <select
            name="role"
            value={values.role}
            onChange={onChange}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400 cursor-pointer"
          >
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
          {fieldErrors.role && (
            <p className="text-red-500 text-xs mt-1">{fieldErrors.role}</p>
          )}
        </div>

        {/* File */}
        <div>
          <label className="block text-sm font-medium mb-1">Profile Photo (optional)</label>
          <input
            type="file"
            name="file"
            accept="image/*"
            onChange={onChange}
            className="w-full text-sm  cursor-pointer"
          />
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-100 text-red-600 text-sm p-2 rounded">{error}</div>
        )}

        {/* Success */}
        {successMessage && (
          <div className="bg-green-100 text-green-600 text-sm p-2 rounded">
            {successMessage}
          </div>
        )}

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition cursor-pointer"
        >
          {loading ? 'Creating account...' : 'Signup'}
        </button>

        {/* Footer */}
        <p className="text-sm text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-red-500 font-medium hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}
