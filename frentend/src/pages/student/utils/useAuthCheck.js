import { useEffect } from "react";
import { isAuthenticated } from "../../../utils/checkAuth";
import { CONFIG } from "../constants/studentFees";

const useAuthCheck = (navigate, location) => {
  useEffect(() => {
    if (!isAuthenticated()) navigate("/");
  }, [location, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAuthenticated()) navigate("/");
    }, CONFIG.SESSION_CHECK_INTERVAL);
    return () => clearInterval(interval);
  }, [navigate]);
};

export default useAuthCheck;