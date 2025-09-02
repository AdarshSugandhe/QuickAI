import { Outlet, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { SignIn, useUser } from "@clerk/clerk-react";

import Sidebar from "../components/Sidebar";

const Layout = () => {
  const navigate = useNavigate();
  const [sidebar, setSidebar] = useState(false);
  const { user } = useUser();

  return user ? (
    <div className="flex flex-col items-start justify-start h-screen bg-black">
      <nav className="w-full backdrop-blur-2xl flex justify-between items-center py-3 px-4 sm:px-20 xl:px-32 cursor-pointer">
        <img
          src={assets.logo}
          alt=""
          onClick={() => navigate("/")}
          className="w-32 sm:w-44 cursor-pointer"
        />

        {sidebar ? (
          <X
            className="h-6 w-6 text-white sm:hidden"
            onClick={() => setSidebar(false)}
          />
        ) : (
          <Menu
            className="h-6 w-6 text-white sm:hidden"
            onClick={() => setSidebar(true)}
          />
        )}
      </nav>

      <div className="flex-1 w-full flex h-[calc(100vh-64px)]">
        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
        <div className="flex-1 bg-[#050505]">
          <Outlet />
        </div>
      </div>
    </div>
  ) : (
    <div className="flex items-center justify-center h-screen bg-black">
      <SignIn />
    </div>
  );
};

export default Layout;
