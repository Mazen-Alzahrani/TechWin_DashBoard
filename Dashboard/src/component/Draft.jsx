function Draft() {
  return (
    <div className="bg-white h-80 rounded-lg">
      <div className="">
        <div className="p-3">
          <h2 className="font-bold text-lg">Quick Draft</h2>
          <h2 className="text-gray-400 font-semibold text-[10px]">
            Write a Draft For Your Ideas
          </h2>
          <div className="w-full h-7 mt-5 bg-stone-200 rounded-sm">
            <h1 className="ml-2 pt-1 text-[11px] text-gray-400 ">Title</h1>
          </div>
          <div className="w-full h-25 mt-5 bg-stone-200 rounded-sm">
            <h1 className="ml-2 pt-1 text-[11px] text-gray-400 ">
              Your Thought
            </h1>
          </div>
          <div className="flex justify-end">
            <button className="bg-blue-500 w-10 h-5 rounded-sm mt-5">
              <h1 className="text-[11px] text-white">Save</h1>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Draft;
