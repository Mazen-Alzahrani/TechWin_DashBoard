import { FaCircle } from "react-icons/fa";

function Reminders() {
  return (
    <div className="bg-white h-75 rounded-lg overflow-auto">
      <div className="p-3">
        <h1 className="font-bold text-lg">Reminders</h1>
        <div className="grid gap-y-2">
        <div className="relative pt-8">
          <FaCircle className="text-blue-500" />
          <div className="absolute left-5 top-4.5 w-0.5 h-11 ml-2 bg-blue-500"></div>
          <h1 className="absolute left-11 top-4.75 text-xs font-semibold">Check My Tasks List</h1>
          <h1 className="absolute left-11 top-10.75 text-[9px] font-semibold text-stone-400">28/09/2022 - 12:00am</h1>
        </div>

        <div className="relative pt-8">
          <FaCircle className="text-green-500" />
          <div className="absolute left-5 top-4.5 w-0.5 h-11 ml-2 bg-green-500"></div>
          <h1 className="absolute left-11 top-4.75 text-xs font-semibold">Check My Projects</h1>
          <h1 className="absolute left-11 top-10.75 text-[9px] font-semibold text-stone-400">26/10/2022 - 12:00am</h1>
        </div>

        <div className="relative pt-8">
          <FaCircle className="text-orange-500" />
          <div className="absolute left-5 top-4.5 w-0.5 h-11 ml-2 bg-orange-500"></div>
          <h1 className="absolute left-11 top-4.75 text-xs font-semibold">Call All My Clients</h1>
          <h1 className="absolute left-11 top-10.75 text-[9px] font-semibold text-stone-400">05/11/2022 - 12:00am</h1>
        </div>

        <div className="relative pt-8">
          <FaCircle className="text-red-500" />
          <div className="absolute left-5 top-4.5 w-0.5 h-11 ml-2 bg-red-500"></div>
          <h1 className="absolute left-11 top-4.75 text-[11px] font-semibold">Finish The Development Workshop</h1>
          <h1 className="absolute left-11 top-10.75 text-[9px] font-semibold text-stone-400">20/12/2022 - 12:00am</h1>
        </div>
        </div>
      </div>
    </div>
  );
}

export default Reminders;
