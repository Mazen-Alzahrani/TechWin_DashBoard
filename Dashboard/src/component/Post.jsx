import Avatar from "../assets/avatar.png";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import { IoChatbubblesOutline } from "react-icons/io5";

function Post() {
  return (
    <div className="bg-white h-75 rounded-lg">
      <div className="p-3">
        <h1 className="text-lg font-bold">Latest Post</h1>

        <div className="flex mt-5">
          <img src={Avatar} alt="Avatar" className="w-10 h-10" />
          <div className="grid gap-y-0.5 ml-3">
            <h1 className="text-sm font-semibold">Osama Elzero</h1>
            <h1 className="text-sm font-semibold text-stone-400">
              About 3 Hours Ago
            </h1>
          </div>
        </div>

        <div className="w-full h-px mt-2 bg-stone-200"></div>

        <p className="mt-3 text-sm text-stone-700">
          You Can Fool All Of The People Some Of The Time, And Some Of The
          People All OF The Time, But You Can't Fool All Of The People All Of
          The Time.
        </p>

        <div className="w-full h-px mt-5 bg-stone-200"></div>

        <div className="flex justify-between mt-4">
          <div className="flex gap-x-0.5 text-stone-400">
            <MdOutlineFavoriteBorder className="mt-0.75"/>
            <h1 className="text-sm">1.8K</h1>
          </div>
          <div className="flex gap-x-0.5 text-stone-400">
            <IoChatbubblesOutline className="mt-1"/>
            <h1 className="text-sm mt-0.25">500</h1>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Post;
