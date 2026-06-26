import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const handleVerify = async () => {
    try {

      const response = await axios.post(
        "http://localhost:5024/api/v1/user/verify-otp",
        {
          email,
          otp,
        }
      );

      console.log(response.data);

      if (response.data.valid === true) {

        alert("OTP Verified Successfully");

        navigate("/reset-password", {
          state: {
            email,
            otp,
          },
        });

      } else {

        alert("Invalid OTP");
      }

    } catch (error) {

      console.error(error);
      alert("Invalid OTP");
    }
  };

  return (
    <div className="p-6 text-center">
      <h2 className="text-xl font-bold mb-4">
        Verify OTP
      </h2>

      <p className="text-sm mb-2">
        OTP sent to: {email}
      </p>

      <input
        type="text"
        placeholder="Enter OTP"
        className="border px-4 py-2 rounded"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <button
        onClick={handleVerify}
        className="bg-green-600 text-white px-4 py-2 ml-2 rounded"
      >
        Verify
      </button>
    </div>
  );
}

export default VerifyOtp;