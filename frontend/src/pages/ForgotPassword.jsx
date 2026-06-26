import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

const handleSendOtp = async () => {
  setLoading(true);

//   try {
//     await axios.post(...);
//   } finally {
//     setLoading(false);
//   }
// };

  // const handleSendOtp = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5024/api/v1/user/send-otp",
        {
          email: email,
        }
      );

      console.log(res.data);

      alert("OTP Sent Successfully");

      navigate("/verify-otp", {
        state: { email },
      });
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Failed to send OTP"
      );
    }
  };

  return (
    <div className="p-6 text-center mt-10">
      <h2 className="text-xl font-bold mb-4 mt-5">
        Forgot Password
      </h2>

      <input
        type="email"
        placeholder="Enter your email"
        className="border px-4 py-2 rounded"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* <button
        onClick={handleSendOtp}
        className="bg-blue-600 text-white px-4 py-2 ml-2 rounded"
      >
        Send OTP
      </button>
      <button disabled={loading}>
  {loading ? "Sending OTP..." : "Send OTP"}
</button> */}

<button
  onClick={handleSendOtp}
  disabled={loading}
  className="bg-blue-600 text-white px-4 py-2 ml-2 rounded"
>
  {loading ? "Sending OTP..." : "Send OTP"}
</button>

    </div>
  );
}

export default ForgotPassword;