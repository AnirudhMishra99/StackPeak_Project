import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  setUser,
  setToken,
} from "../features/auth/authSlice";

function OAuthSuccess() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const params = new URLSearchParams(
      window.location.search
    );

    const token = params.get("token");

    if (token) {
      localStorage.setItem("token", token);

      dispatch(setToken(token));

      dispatch(
        setUser({
          oauth: true,
        })
      );

      // Redux ko update hone ka time do
      setTimeout(() => {
        navigate("/", { replace: true });
      }, 500);
    } else {
      navigate("/login");
    }
  }, [dispatch, navigate]);

  return <h2>Logging you in...</h2>;
}

export default OAuthSuccess;