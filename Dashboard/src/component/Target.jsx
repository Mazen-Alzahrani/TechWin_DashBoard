import { CgProfile } from "react-icons/cg";
import { CiChat2 } from "react-icons/ci";
import { IoPerson } from "react-icons/io5";
import { MdPersonOutline } from "react-icons/md";
import { BsFillPersonFill } from "react-icons/bs";
import { BsChatSquareFill } from "react-icons/bs";

function Target() {
  return (
    <div className="bg-white h-80 rounded-lg">
      <div className="">
        <div className="p-5">
          <h2 className="font-bold text-lg">Yearly Targets</h2>
          <h2 className="text-gray-400 font-semibold text-[10px]">
            Targets Of The Year
          </h2>

          <div className="grid grid-cols-[auto_1fr] gap-5 pt-5">
            <div className="w-15 h-15 bg-blue-200 grid place-items-center text-blue-600 font-semibold">
              $
            </div>

            <div className="">
              <h1 className="text-[10px] text-gray-400">Team</h1>
              <div className="flex justify-between w-46 md:w-32.5 lg:w-54.5">
                <h1 className="text-[10px] font-semibold">12</h1>
                <div className="flex relative">
                  <BsChatSquareFill className="text-blue-600 text-[26px]" />
                  <span className="absolute ml-1 mt-0.5 text-[10px] text-white font-semibold">
                    80%
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-[1fr_auto] items-center mt-1">
                <div className="h-1 bg-blue-200 rounded">
                  <div className="h-1 bg-blue-600 w-[80%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-[auto_1fr] gap-5 pt-5">
            <div className="w-15 h-15 bg-orange-200">
              <h1 className="pl-4 pt-4  text-orange-500 font-bold ">{"</>"}</h1>
            </div>
            <div className="">
              <h1 className="text-[10px] text-gray-400">Team</h1>
              <div className="flex justify-between w-32.5 md:w-23.5 lg:w-38">
                <h1 className="text-[10px] font-semibold">12</h1>
                <div className="flex relative">
                  <BsChatSquareFill className="text-orange-600 text-[26px]" />
                  <span className="absolute ml-1 mt-0.5 text-[10px] text-white font-semibold">
                    55%
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-[1fr_auto] items-center mt-1">
                <div className="h-1 bg-orange-200 rounded">
                  <div className="h-1 bg-orange-600 w-[55%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-[auto_1fr] gap-5 pt-5">
            <div className="w-15 h-15 bg-green-200">
              <h1 className="pl-5.5 pt-5.5 text-green-600">
                <BsFillPersonFill />
              </h1>
            </div>
            <div className="">
              <h1 className="text-[10px] text-gray-400">Team</h1>
              <div className="flex justify-between w-43 md:w-31 lg:w-51">
                <h1 className="text-[10px] font-semibold">12</h1>
                <div className="flex relative">
                  <BsChatSquareFill className="text-green-600 text-[26px]" />
                  <span className="absolute ml-1 mt-0.5 text-[10px] text-white font-semibold">
                    75%
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-[1fr_auto] items-center mt-1">
                <div className="h-1 bg-green-200 rounded">
                  <div className="h-1 bg-green-600 w-[75%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Target;
