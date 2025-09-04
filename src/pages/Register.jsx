import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [agency, setAgency] = useState("yes");
  return (
    <div className="px-6 pt-0.5 max-h-[97vh] flex flex-col gap-1">
      <h2 className="text-2xl font-bold mb-1 text-gray-900">
        Create your<br />PopX account
      </h2>
      <label className="block text-sm font-medium mb-1 mt-4">
        Full Name<span className="text-[#A166FF]">*</span>
      </label>
      <input
        type="text"
        className="w-full border border-gray-200 rounded-lg py-2 px-3 mb-2 bg-white focus:border-[#6A38CB] outline-none"
        placeholder="Full Name"
      />
      <label className="block text-sm font-medium mb-1">
        Phone number<span className="text-[#A166FF]">*</span>
      </label>
      <input
        type="tel"
        className="w-full border border-gray-200 rounded-lg py-2 px-3 mb-2 bg-white focus:border-[#6A38CB] outline-none"
        placeholder="Phone number"
      />
      <label className="block text-sm font-medium mb-1">
        Email address<span className="text-[#A166FF]">*</span>
      </label>
      <input
        type="email"
        className="w-full border border-gray-200 rounded-lg py-2 px-3 mb-2 bg-white focus:border-[#6A38CB] outline-none"
        placeholder="Email address"
      />
      <label className="block text-sm font-medium mb-1">
        Password <span className="text-[#A166FF]">*</span>
      </label>
      <input
        type="password"
        className="w-full border border-gray-200 rounded-lg py-2 px-3 mb-2 bg-white focus:border-[#6A38CB] outline-none"
        placeholder="Password"
      />
      <label className="block text-sm font-medium mb-1">
        Company name
      </label>
      <input
        type="text"
        className="w-full border border-gray-200 rounded-lg py-2 px-3 mb-2 bg-white focus:border-[#6A38CB] outline-none"
        placeholder="Company name"
      />
      <div className="my-2">
        <span className="block text-sm font-medium text-gray-800 mb-1">
          Are you an Agency?<span className="text-[#A166FF]">*</span>
        </span>
        <label className="mr-8 inline-flex items-center">
          <input
            type="radio"
            value="yes"
            checked={agency === "yes"}
            onChange={() => setAgency("yes")}
            className="accent-[#6A38CB] mr-1"
            name="agency"
          />
          Yes
        </label>
        <label className="inline-flex items-center">
          <input
            type="radio"
            value="no"
            checked={agency === "no"}
            onChange={() => setAgency("no")}
            className="accent-[#6A38CB] mr-1"
            name="agency"
          />
          No
        </label>
      </div>
      <button
        className=" w-full bg-[#6A38CB] text-white font-semibold rounded-lg mt-16 py-3  text-sm self-end"
        onClick={() => navigate("/settings")}
      >
        Create Account
      </button>
    </div>
  );
};

export default Register;

