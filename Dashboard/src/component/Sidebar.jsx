import { RxSlider } from "react-icons/rx";
import { BsBarChartSteps } from "react-icons/bs";
import { IoMdSettings } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { FaDiagramProject } from "react-icons/fa6";
import { FaGraduationCap } from "react-icons/fa6";
import { LuFileSpreadsheet } from "react-icons/lu";
import { FaRegCreditCard } from "react-icons/fa";
import { MdPersonOutline } from "react-icons/md";
import { useState } from "react";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:m-3 z-2">
      {/* Sidebar Mobile Button */}
      <button
        className="md:hidden fixed top-4 left-3 z-50 bg-white w-8 h-8 rounded text-xl "
        onClick={() => setIsOpen(true)}
      >
        ☰
      </button>

      {/* Sidebar */}
      <div
        className={`
          space-y-2 mt-15 md:mt-2 z-1
          fixed top-0 left-0 h-full w-64 md:w-35 lg:w-55 bg-white
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0 ml-2" : "-translate-x-full"}
          md:translate-x-0 md:static
        `}
      >
        {/* Closing Button*/}

        <div className="">
          <button className="md:hidden p-4 font-semibold" onClick={() => setIsOpen(false)}>
            ✕
          </button>

          <h1 className="pl-12 md:pl-13 lg:pl-20 pt-1 font-bold">Mazen</h1>

          {/* slider circle */}
          <div className="mt-4">
            <RxSlider className="text-xl ml-15 md:ml-16 lg:ml-23" />
          </div>
        </div>
        {/* menu */}
        <div className="mt-5 z-1 ml-5 md:ml-2 lg:ml-5">
          <div className="flex items-center p-3 lg:pr-10 hover:bg-gray-200 rounded-md cursor-pointer">
            <BsBarChartSteps className="text-lg"/>
            <h1 className="ml-3">Dashboard</h1>
          </div>

          <div className="flex items-center p-3 hover:bg-gray-200 rounded-md cursor-pointer">
            <IoMdSettings className="text-xl" />
            <h1 className="ml-3">Setting</h1>
          </div>

          <div className="flex items-center p-3 hover:bg-gray-200 rounded-md cursor-pointer">
            <MdPersonOutline className="text-xl" />
            <h1 className="ml-3">Profile</h1>
          </div>

          <div className="flex items-center p-3 hover:bg-gray-200 rounded-md cursor-pointer">
            <FaDiagramProject className="text-xl" />
            <h1 className="ml-3 ">Projects</h1>
          </div>

          <div className="flex items-center p-3 hover:bg-gray-200 rounded-md cursor-pointer">
            <FaGraduationCap className="text-xl" />
            <h1 className="ml-3">Courses</h1>
          </div>

          <div className="flex items-center p-3 hover:bg-gray-200 rounded-md cursor-pointer">
            <CgProfile className="text-xl" />
            <h1 className="ml-3">Friends</h1>
          </div>

          <div className="flex items-center p-3 hover:bg-gray-200 rounded-md cursor-pointer">
            <LuFileSpreadsheet className="text-xl" />
            <h1 className="ml-3">Files</h1>
          </div>

          <div className="flex items-center p-3 hover:bg-gray-200 rounded-md cursor-pointer">
            <FaRegCreditCard className="text-xl" />
            <h1 className="ml-3">Plans</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
