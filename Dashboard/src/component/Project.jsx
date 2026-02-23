import { FaCircle } from "react-icons/fa";
import { FaRegCircle } from "react-icons/fa";
import ProjectImg from "../assets/Project.png";
function Project() {
  return (
    <div className="bg-white h-85 rounded-lg">
      <div className="p-3">
        <h1 className="font-bold text-lg">Last Project Progress</h1>
        <div className="pt-3">
          <div className="relative pb-4">
            <FaCircle className="absolute top-1 left-1 text-blue-500" />
            <FaRegCircle className="absolute top-0 left-0 text-blue-500 text-2xl" />
            <div className="absolute left-2.75 top-5.5 w-0.5 h-5 bg-blue-500"></div>
            <h1 className="ml-8 text-[13px] font-semibold pt-1">
              Get The Project
            </h1>
          </div>
          <div className="relative pb-4">
            <FaCircle className="absolute top-1 left-1 text-blue-500" />
            <FaRegCircle className="absolute top-0 left-0 text-blue-500 text-2xl" />
            <div className="absolute left-2.75 top-5.5 w-0.5 h-5 bg-blue-500"></div>
            <h1 className="ml-8 text-[13px] font-semibold pt-1">
              Start The Project
            </h1>
          </div>
          <div className="relative pb-4">
            <FaCircle className="absolute top-1 left-1 text-blue-500" />
            <FaRegCircle className="absolute top-0 left-0 text-blue-500 text-2xl" />
            <div className="absolute left-2.75 top-5.5 w-0.5 h-5 bg-blue-600"></div>
            <h1 className="ml-8 text-[13px] font-semibold pt-1">
              The Project About To Finish
            </h1>
          </div>
          <div className="relative pb-4">
            <FaCircle className="absolute top-1 left-1 text-blue-200" />
            <FaRegCircle className="absolute top-0 left-0 text-blue-500 text-2xl" />
            <div className="absolute left-2.75 top-5.5 w-0.5 h-5 bg-blue-600"></div>
            <h1 className="ml-8 text-[13px] font-semibold pt-1">
              Test The Project
            </h1>
          </div>
          <div className="relative pb-4">
            <FaRegCircle className="absolute top-0 left-0 text-blue-500 text-2xl" />
            <h1 className="ml-8 text-[13px] font-semibold pt-1">
              Finish The project & get money
            </h1>
          </div>
           <div className="grid place-items-end">
            <img
              src={ProjectImg}
              alt="Project Img"
              className="w-25 h-23 mt-0.5 opacity-15"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Project;
