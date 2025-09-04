import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [filled, setfilled] = useState(false);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    setfilled(email.trim() !== "" && password.trim() !== "");
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setfilled(email.trim() !== "" && password.trim() !== "");
  };

  return (
    <div className="px-6 py-10 flex-col">
      <h2 className="text-2xl font-bold mb-2 text-gray-900">
        Signin to your<br />PopX account
      </h2>
      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <label className="block text-purple-700 text-base font-medium mb-1">
        Email Address
      </label>
      <input
        type="email"
        className="w-full border border-gray-200 rounded-lg py-3 px-4 mb-4 bg-white focus:border-[#6A38CB] outline-none"
        placeholder="Enter email address"
        value={email}
        onChange={handleEmailChange}
      />
      <label className="block text-purple-700 text-base font-medium mb-1">
        Password
      </label>
      <input
        type="password"
        className="w-full border border-gray-200 rounded-lg py-3 px-4 mb-6 bg-white focus:border-[#6A38CB] outline-none"
        placeholder="Enter password"
        value={password}
        onChange={handlePasswordChange}
      />
      <button {...(!filled && { disabled: true })}
        className={
          filled
            ? "w-full bg-[#6A38CB] text-white font-semibold rounded-lg py-3.5 text-base"
            : "w-full bg-gray-300 text-gray-700 font-semibold rounded-lg py-3.5 text-base cursor-not-allowed"
        }
        onClick={() => navigate("/settings")}
      >
        Login
      </button>
    </div>
  );
};

export default Login;

