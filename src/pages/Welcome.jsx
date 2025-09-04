import React from "react";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col mt-auto px-6 pb-10">
      <h2 className="text-2xl font-bold mb-2 text-gray-900">Welcome to PopX</h2>
      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <button
        className="w-full bg-[#6A38CB] text-white font-semibold rounded-lg py-3.5 mb-3 text-base"
        onClick={() => navigate("/register")}
      >
        Create Account
      </button>
      <button
        className="w-full bg-[#ECE2FC] text-[#3E1E66] font-semibold rounded-lg py-3.5 text-base hover:bg-[#b9a0eb]"
        onClick={() => navigate("/login")}
      >
        Already Registered? Login
      </button>
    </div>
  );
};

export default Welcome;
