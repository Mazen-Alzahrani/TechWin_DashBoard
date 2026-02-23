import { FiSearch } from "react-icons/fi";
import { IoMdNotificationsOutline } from "react-icons/io";
import Avatar from "../assets/avatar.png";
function Navbar() {
  return (
    <div className="flex z-51">
      <div className="flex my-2 ml-15 md:ml-4 w-full justify-between items-center">
        <div className="flex items-center gap-2 border border-stone-400 rounded-lg px-3 py-2.75 mt-2 w-45">
          <FiSearch className="text-gray-400" />
          <input
            type="text"
            placeholder="Type A Keyword"
            className="outline-none w-full"
          />
        </div>
        {/* tow icons */}
        <div className="flex md:gap-2 mr-4 mt-2 items-center">
          <IoMdNotificationsOutline className="m-1 w-7 h-7" />
          <img src={Avatar} className="flex w-9 h-9" />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
