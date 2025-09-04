import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AccountSettings from "./pages/AccountSettings";

// Main mobile shell for centering
const MobileShell = ({ children }) => (
  <div className="w-screen h-screen flex items-center justify-center bg-gray-100">
    <div className="w-[375px] min-h-[667px] max-h-[97vh] bg-gray-50 rounded-xl shadow flex flex-col">
      {children}
    </div>
  </div>
);

const App = () => (
  <Router>
    <MobileShell>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/settings" element={<AccountSettings />} />
      </Routes>
    </MobileShell>
  </Router>
);

export default App;
