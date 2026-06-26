import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { clearAuthError, login } from "../features/auth/authSlice";
import Google from "../assets/Google.png";

function validateLogin(values) {
  const errors = {};

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
    errors.email = "Please enter a valid email.";
  }

  if (!values.password.trim()) {
    errors.password = "Password is required.";
  }

  if (!["student", "admin"].includes(values.role)) {
    errors.role = "Role must be student or admin.";
  }

  return errors;
}

export default function LoginPage() {
  const [values, setValues] = useState({
    email: "",
    password: "",
    role: "student",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, token } = useSelector((state) => state.auth);

  const from = location.state?.from?.pathname || "/";

  useEffect(() => {
    if (token) navigate(from, { replace: true });
  }, [token]);

  useEffect(() => {
    return () => dispatch(clearAuthError());
  }, []);

  function onChange(e) {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    const errors = validateLogin(values);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;
    await dispatch(login(values));
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 rounded-t-2xl">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg space-y-6 mb-30"
      >
        <div className="text-center">
          <h1 className="text-2xl font-bold">Login</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to continue..</p>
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

        {/* Password */}

        <div className="mb-2">
          <label className="block text-sm font-medium mb-0">Password</label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter password"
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

          {/* Forgot Password */}
          <div className="flex justify-end mt-1">
            <Link
              to="/forgot-password"
              className="text-sm text-red-500 font-medium hover:underline hover:text-red-700"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Error */}
          {fieldErrors.password && (
            <p className="text-red-500 text-xs mt-1">{fieldErrors.password}</p>
          )}
        </div>
        {/* Role */}
        <div>
          <label className="block text-sm font-medium ">Role</label>
          <select
            name="role"
            value={values.role}
            onChange={onChange}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
          {fieldErrors.role && (
            <p className="text-red-500 text-xs mt-1">{fieldErrors.role}</p>
          )}
        </div>

        {/* Server Error */}
        {error && (
          <div className="bg-red-100 text-red-600 text-sm p-2 rounded">
            {error}
          </div>
        )}

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-red-500 text-white py-2 rounded-lg font-semibold hover:bg-red-600 transition cursor-pointer"
        >
          {loading ? "Signing in..." : "Login"}
        </button>
        {/* google button */}

        <button
          onClick={() => {
            window.location.href = window.location.href =
              "http://localhost:5024/oauth2/authorization/google";
          }}
          className="w-full flex items-center justify-center gap-2 border py-2 rounded mt-3 hover:bg-gray-100"
        >
          <img src={Google} alt="google" className="w-5 h-5" />
          Continue with Google
        </button>
        {/* Footer */}
        <p className="text-sm text-center">
          New user?{" "}
          <Link
            to="/signup"
            className="text-red-500 font-medium hover:underline"
          >
            Create account
          </Link>
        </p>
      </form>
    </div>
  );
}
