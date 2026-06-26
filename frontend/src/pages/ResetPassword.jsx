import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function ResetPassword() {
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;
  const otp = location.state?.otp;

  const handleReset = async () => {
    try {

      const response = await axios.post(
        "http://localhost:5024/api/v1/user/reset-password",
        {
          email,
          otp,
          newPassword: password,
        }
      );

      console.log(response.data);

      alert("Password Reset Successful");

      navigate("/login");

    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.message ||
        "Password Reset Failed"
      );
    }
  };

  return (
    <div className="p-6 text-center">
      <h2 className="text-xl font-bold mb-4">
        Reset Password
      </h2>

      <p>{email}</p>

      <input
        type="password"
        placeholder="New Password"
        className="border px-4 py-2 rounded"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={handleReset}
        className="bg-purple-600 text-white px-4 py-2 ml-2 rounded"
      >
        Reset
      </button>
    </div>
  );
}

export default ResetPassword;