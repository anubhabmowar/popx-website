import React from "react";
import profilepic from "../assets/profilepic.png";
import camera from "../assets/camera.svg";
const AccountSettings = () => (
  <div className=" pb-10 bg-gray-50 h-screen">
    <div className="text-xl font-medium mb-5 text-gray-900 w-full bg-white p-4 mx-0">Account Settings</div>
   <div className="px-6 py-10 flex-col">
     <div className="flex items-center mb-4">
      <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center relative mr-4">
        <img
          src={profilepic}
          alt="Profile"
          className="w-full h-full rounded-full"
        />
        <span className="absolute bottom-1 right-1 bg-[#6A38CB] w-6 h-6 rounded-full flex items-center justify-center text-white text-xs">
          <img src={camera} alt="Camera" />
        </span>
      </div>
      <div>
        <div className="font-semibold text-lg">Marry Doe</div>
        <div className="text-gray-500 text-base">Marry@Gmail.Com</div>
      </div>
    </div>
    <div className="text-gray-500 text-base leading-7">
      Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
    </div>
   </div>
  </div>
);

export default AccountSettings;
