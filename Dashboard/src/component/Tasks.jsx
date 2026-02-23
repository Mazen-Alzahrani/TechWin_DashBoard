import { RiDeleteBin6Line } from "react-icons/ri";

function Tasks() {
  return (
    <div className="bg-white h-85 rounded-lg">
      <div className="">
        <div className="p-4">
          <h2 className="font-bold text-lg">Latest Tasks</h2>

          <div className="grid grid-cols-[1fr_auto] gap-4 mt-2">
            <div className="mt-1">
              <h1 className="text-[10px] font-bold">Record One New Video</h1>
              <h1 className="text-[11px] text-stone-500 font-semibold pt-1">
                Record Python Create Exe Project
              </h1>
            </div>
            <RiDeleteBin6Line className="mt-5" />
          </div>

          <div className="w-full h-px mt-2 bg-gray-200"></div>

          <div className="grid grid-cols-[1fr_auto] gap-4 mt-2">
            <div className="mt-1">
              <h1 className="text-[10px] font-bold">Write Article</h1>
              <h1 className="text-[11px] text-stone-500 font-semibold pt-1">
                Low Level vs High Level
              </h1>
            </div>
            <div>
              <RiDeleteBin6Line className="mt-5" />
            </div>
          </div>

          <div className="w-full h-px mt-2 bg-gray-200"></div>

          <div className="grid grid-cols-[1fr_auto] gap-4 mt-2">
            <div className="mt-1">
              <h1 className="text-[10px] font-bold">Finish Project</h1>
              <h1 className="text-[11px] text-stone-500 font-semibold pt-1">
                Publish Academy Project
              </h1>
            </div>
            <div>
              <RiDeleteBin6Line className=" mt-5" />
            </div>
          </div>

          <div className="w-full h-px mt-2 bg-gray-200"></div>

          <div className="grid grid-cols-[1fr_auto] gap-1 mt-2">
            <div className="mt-1">
              <h1 className="text-[10px] font-semibold line-through text-stone-300">
                Attend The Meeting
              </h1>
              <h1 className="text-[11px] text-stone-200 font-semibold line-through pt-1">
                Attend The Project Meeting
              </h1>
            </div>
            <div>
              <RiDeleteBin6Line className=" mt-5 text-stone-300" />
            </div>
          </div>

          <div className="w-full h-px mt-2 bg-gray-200"></div>

          <div className="grid grid-cols-[1fr_auto] gap-4 mt-2">
            <div className="mt-1">
              <h1 className="text-[10px] font-bold">Finish Lesson</h1>
              <h1 className="text-[11px] text-stone-500 font-semibold pt-1">
                Finish Teaching Flex Box
              </h1>
            </div>
            <div>
              <RiDeleteBin6Line className="mt-5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tasks;
