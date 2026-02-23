import PDF from "../assets/pdf.svg";
import PNG from "../assets/png.svg";
import PSD from "../assets/psd.svg";
import SQL from "../assets/sql.svg";
import TXT from "../assets/txt.svg";
import ZIP from "../assets/zip.svg";
import AVI from "../assets/avi.svg";
import DLL from "../assets/dll.svg";
import EPS from "../assets/eps.svg";


function Uploads() {
  return (
    <div className="bg-white h-85 rounded-lg">
      <div className="">
        <div className="p-4">
          <h2 className="font-bold text-lg">Latest Uploads</h2>

          <div className="grid grid-cols-[auto_1fr_auto] gap-2 mt-3.5">
            <img src={PDF} alt="pdf" className="w-7 h-9 rounded-md" />
            <div className="">
              <h1 className="text-[11.5px] font-semibold pt-px">my-file.pdf</h1>
              <h1 className="text-[10px] text-stone-500 font-semibold pt-px">
                Elzero
              </h1>
            </div>
            <div>
              <div className="bg-stone-200 w-9.25 h-4 mt-3 rounded-sm">
                <h1 className="text-[9px] font-semibold pl-1.5 pt-px text-gray-700">
                  3.5mb
                </h1>
              </div>
            </div>
          </div>

          <div className="w-full h-px mt-1.5 bg-gray-200"></div>

          <div className="grid grid-cols-[auto_1fr_auto] gap-2 mt-1">
            <img src={AVI} alt="pdf" className="w-7 h-9 rounded-md" />
            <div className="">
              <h1 className="text-[11.5px] font-semibold pt-px">My-Video-file.pdf</h1>
              <h1 className="text-[10px] text-stone-500 font-semibold pt-px">
                Admin
              </h1>
            </div>
            <div>
              <div className="bg-stone-200 w-9.25 h-4 mt-3 rounded-sm">
                <h1 className="text-[9px] font-semibold pl-1.5 pt-px text-gray-700">
                  4.9mb
                </h1>
              </div>
            </div>
          </div>

          <div className="w-full h-px mt-1.5 bg-gray-200"></div>

          <div className="grid grid-cols-[auto_1fr_auto] gap-2 mt-1">
            <img src={PSD} alt="pdf" className="w-7 h-9 rounded-md" />
            <div className="">
              <h1 className="text-[11.5px] font-semibold pt-px">My-Psd-file.pdf</h1>
              <h1 className="text-[10px] text-stone-500 font-semibold pt-px">
                Osama
              </h1>
            </div>
            <div>
              <div className="bg-stone-200 w-9.25 h-4 mt-3 rounded-sm">
                <h1 className="text-[9px] font-semibold pl-1.5 pt-px text-gray-700">
                  4.5mb
                </h1>
              </div>
            </div>
          </div>

          <div className="w-full h-px mt-1.5 bg-gray-200"></div>

          <div className="grid grid-cols-[auto_1fr_auto] gap-2 mt-1">
            <img src={ZIP} alt="pdf" className="w-7 h-9 rounded-md" />
            <div className="">
              <h1 className="text-[11.5px] font-semibold pt-px">My-Zip-file.pdf</h1>
              <h1 className="text-[10px] text-stone-500 font-semibold pt-px">
                User
              </h1>
            </div>
            <div>
              <div className="bg-stone-200 w-9.25 h-4 mt-3 rounded-sm">
                <h1 className="text-[9px] font-semibold pl-1.5 pt-px text-gray-700">
                  8.9mb
                </h1>
              </div>
            </div>
          </div>

          <div className="w-full h-px mt-1.5 bg-gray-200"></div>

          <div className="grid grid-cols-[auto_1fr_auto] gap-2 mt-1">
            <img src={DLL} alt="pdf" className="w-7 h-9 rounded-md" />
            <div className="">
              <h1 className="text-[11.5px] font-semibold pt-px">My-Dll-file.pdf</h1>
              <h1 className="text-[10px] text-stone-500 font-semibold pt-px">
                Admin
              </h1>
            </div>
            <div>
              <div className="bg-stone-200 w-9.25 h-4 mt-3 rounded-sm">
                <h1 className="text-[9px] font-semibold pl-1.5 pt-px text-gray-700">
                  4.9mb
                </h1>
              </div>
            </div>
          </div>

          <div className="w-full h-px mt-1.5 bg-gray-200"></div>

          <div className="grid grid-cols-[auto_1fr_auto] gap-2 mt-1">
            <img src={EPS} alt="pdf" className="w-7 h-9 rounded-md" />
            <div className="">
              <h1 className="text-[11.5px] font-semibold pt-px">My-Eps-file.pdf</h1>
              <h1 className="text-[10px] text-stone-500 font-semibold pt-px">
                Designer
              </h1>
            </div>
            <div>
              <div className="bg-stone-200 w-9.25 h-4 mt-3 rounded-sm">
                <h1 className="text-[9px] font-semibold pl-1.5 pt-px text-gray-700">
                  8.9mb
                </h1>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Uploads;
