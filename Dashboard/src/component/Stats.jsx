import { FaTwitter } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function Stats() {
  return (
    <div className="bg-white h-75 rounded-lg">
      <div className="p-3">
        <h1 className="text-lg font-bold">Social Media Stats</h1>
        <div className="grid gap-y-1 mt-5">
          <div className="flex">
            <div className="relative h-12">
                <div className="absolute bg-blue-400 w-12 h-12"></div>
              <FaTwitter className="absolute text-white top-2.5 left-2.5 text-3xl" />
            </div>
            <div className="flex justify-between ml-12 p-3 w-full h-12 bg-blue-200 ">
                <h1 className="text-blue-400 text-sm">90K Followers</h1>
                <button className="w-15 h-6 bg-blue-400 rounded-sm"><h1 className="text-xs text-white">Follow</h1></button>
            </div>
          </div>

          <div className="flex">
            <div className="relative h-12">
                <div className="absolute bg-blue-600 w-12 h-12"></div>
              <FaFacebookF className="absolute text-white top-2.5 left-2.5 text-3xl" />
            </div>
            <div className="flex justify-between ml-12 p-3 w-full h-12 bg-blue-200 ">
                <h1 className="text-blue-400 text-sm">2M Like</h1>
                <button className="w-15 h-6 bg-blue-600 rounded-sm"><h1 className="text-xs text-white">Like</h1></button>
            </div>
          </div>

          <div className="flex">
            <div className="relative h-12">
                <div className="absolute bg-red-600 w-12 h-12"></div>
              <FaYoutube className="absolute text-white top-2.5 left-2.5 text-3xl" />
            </div>
            <div className="flex justify-between ml-12 p-3 w-full h-12 bg-red-200 ">
                <h1 className="text-red-400 text-sm">1M subs</h1>
                <button className="w-15 h-6 bg-red-600 rounded-sm"><h1 className="text-xs text-white">Subscribe</h1></button>
            </div>
          </div>

          <div className="flex">
            <div className="relative h-12">
                <div className="absolute bg-sky-800 w-12 h-12"></div>
              <FaLinkedin className="absolute text-white top-2.5 left-2.5 text-3xl" />
            </div>
            <div className="flex justify-between ml-12 p-3 w-full h-12 bg-blue-200 ">
                <h1 className="text-sky-600 text-sm">70K Followers</h1>
                <button className="w-15 h-6 bg-sky-800 rounded-sm"><h1 className="text-xs text-white">Follow</h1></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
