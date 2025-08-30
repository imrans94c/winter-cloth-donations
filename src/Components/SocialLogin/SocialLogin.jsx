import React from "react";
import UseAuth from "../../Hooks/UseAuth";
import { useLocation, useNavigate } from "react-router-dom";

const SocialLogin = () => {
  const { googleLogin } = UseAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location?.state || "/";

  const handleSocialLogin = (socialProvider) => {
    socialProvider().then((result) => {
      if (result.user) {
        navigate(from);
      }
    });
  };
  return (
    <>
      <div className="divider">continue with</div>
      <div className="flex justify-around p-5">
        <button
          className="btn btn-primary btn-sm btn-outline"
          onClick={() => handleSocialLogin(googleLogin)}
        >
          Google
        </button>
      </div>
    </>
  );
};

export default SocialLogin;
