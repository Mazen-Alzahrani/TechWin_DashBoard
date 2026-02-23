import { RiDeleteBin6Line } from "react-icons/ri";

function Search() {
  return (
    <div className="bg-white h-85 rounded-lg">
      <div className="p-3">
        <h1 className="text-lg font-bold">Top Search Items</h1>
        <div className="grid gap-y-3">

          <div className="flex justify-between text-xs text-stone-400 font-semibold pt-2.5">
            <h1>Keyword</h1>
            <h1>Search Count</h1>
          </div>

          <div className="flex justify-between text-xs font-semibold pt-2.5">
            <h1>Programming</h1>
            <div>
              <div className="w-7 h-5 rounded-sm bg-stone-200 text-[10px]">
                <h1 className="pl-1.5 pt-0.75">220</h1>
              </div>
            </div>
          </div>

          <div className="flex justify-between text-xs font-semibold pt-2.5">
            <h1>JavaScript</h1>
            <div>
              <div className="w-7 h-5 rounded-sm bg-stone-200 text-[10px]">
                <h1 className="pl-1.5 pt-0.75">180</h1>
              </div>
            </div>
          </div>

          <div className="flex justify-between text-xs font-semibold pt-2.5">
            <h1>PHP</h1>
            <div>
              <div className="w-7 h-5 rounded-sm bg-stone-200 text-[10px]">
                <h1 className="pl-1.5 pt-0.75">160</h1>
              </div>
            </div>
          </div>

          <div className="flex justify-between text-xs font-semibold pt-2.5">
            <h1>Code</h1>
            <div>
              <div className="w-7 h-5 rounded-sm bg-stone-200 text-[10px]">
                <h1 className="pl-1.5 pt-0.75">145</h1>
              </div>
            </div>
          </div>

          <div className="flex justify-between text-xs font-semibold pt-2.5">
            <h1>Design</h1>
            <div>
              <div className="w-7 h-5 rounded-sm bg-stone-200 text-[10px]">
                <h1 className="pl-1.5 pt-0.75">110</h1>
              </div>
            </div>
          </div>
          
          <div className="flex justify-between text-xs font-semibold pt-2.5">
            <h1>Logic</h1>
            <div>
              <div className="w-7 h-5 rounded-sm bg-stone-200 text-[10px]">
                <h1 className="pl-2 pt-0.75">95</h1>
              </div>
            </div>
          </div>
        </div>

        <div></div>
      </div>
    </div>
  );
}

export default Search;
