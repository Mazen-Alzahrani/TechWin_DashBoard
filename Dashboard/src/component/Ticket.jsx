import { FaRegListAlt } from "react-icons/fa";
import { FaRegCheckCircle } from "react-icons/fa";
import { FaRegRectangleXmark } from "react-icons/fa6";
import { BiLoaderCircle } from "react-icons/bi";

function Ticket() {
  return (
    <div className="bg-white h-85 rounded-lg">
      <div className="">
        <div className="p-3">
          <h2 className="font-bold text-lg">Tickets Statistics</h2>
          <h2 className="text-gray-400 font-semibold text-[10px]">
            Everything About Support Tickets
          </h2>

          <div className="grid grid-cols-2 gap-2">
            <div className="grid justify-items-center mt-3 border-1 rounded-lg border-gray-300">
              <FaRegListAlt className="text-orange-300 text-xl mt-5 mb-2" />
              <h1 className="mb-1">2500</h1>
              <h1 className="text-[11px] mb-5">Total</h1>
            </div>

            <div className="grid justify-items-center mt-3 border-1 rounded-lg border-gray-300">
              <BiLoaderCircle className="text-blue-500 text-xl mt-5 mb-2" />
              <h1 className="mb-1">2500</h1>
              <h1 className="text-[11px] mb-5">Total</h1>
            </div>

            <div className="grid justify-items-center border-1 rounded-lg border-gray-300">
              <FaRegCheckCircle className="text-green-500 text-xl mt-5 mb-2" />
              <h1 className="mb-1">2500</h1>
              <h1 className="text-[11px] mb-5">Total</h1>
            </div>

            <div className="grid justify-items-center border-1 rounded-lg border-gray-300">
              <FaRegRectangleXmark className="text-red-500 text-xl mt-5 mb-2" />
              <h1 className="mb-1">2500</h1>
              <h1 className="text-[11px] mb-5">Total</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ticket;
