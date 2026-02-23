import News_1 from "../assets/news-01.png";
import News_2 from "../assets/news-02.png";
import News_3 from "../assets/news-03.png";
import News_4 from "../assets/news-04.png";

function News() {
  return (
    <div className="bg-white h-85 rounded-lg overflow-auto">
      <div className="">
        <div className="p-4">
          <h2 className="font-bold text-lg">Latest News</h2>

          {/* Task 1 */}
          <div className="grid grid-cols-[auto_1fr_auto] gap-4 mt-3.5">
            <img src={News_1} alt="news_1" className="w-17 rounded-md" />
            <div className="mt-1.5">
              <h1 className="text-[9px] font-bold">Created SASS Section</h1>
              <h1 className="text-[7px] text-stone-500 font-semibold pt-1">
                New SASS Examples & Tutorials
              </h1>
            </div>
            <div>
              <div className="bg-stone-300 w-15 h-4 mt-3.5 rounded-sm">
                <h1 className="text-[9px] font-semibold pl-1.5 pt-px text-gray-700">
                  3 Days ago
                </h1>
              </div>
            </div>
          </div>

          <div className="w-full h-px mt-3.5 bg-gray-200"></div>

          {/* Task 2 */}
          <div className="grid grid-cols-[auto_1fr_auto] gap-4 mt-3.5">
            <img src={News_2} alt="news_1" className="w-17 rounded-md" />
            <div className="mt-1.5">
              <h1 className="text-[9px] font-bold">Change The Design</h1>
              <h1 className="text-[7.5px] text-stone-500 font-semibold pt-1">
                A Brand New Website Design
              </h1>
            </div>
            <div>
              <div className="bg-stone-300 w-15 h-4 mt-3.5 rounded-sm">
                <h1 className="text-[9px] font-semibold pl-1.5 pt-px text-gray-700">
                  5 Days ago
                </h1>
              </div>
            </div>
          </div>

          <div className="w-full h-px mt-3.5 bg-gray-200"></div>

          {/* Task 3 */}
          <div className="grid grid-cols-[auto_1fr_auto] gap-4 mt-3.5">
            <img src={News_3} alt="news_1" className="w-17 rounded-md" />
            <div className="mt-1.5">
              <h1 className="text-[9px] font-bold">Team Increased</h1>
              <h1 className="text-[7px] text-stone-500 font-semibold pt-1">
                3 Developers Joined The Team
              </h1>
            </div>
            <div>
              <div className="bg-stone-300 w-15 h-4 mt-3.5 rounded-sm">
                <h1 className="text-[9px] font-semibold pl-1.5 pt-px text-gray-700">
                  7 Days ago
                </h1>
              </div>
            </div>
          </div>

          <div className="w-full h-px mt-3.5 bg-gray-200"></div>

          {/* Task 4 */}
          <div className="grid grid-cols-[auto_1fr_auto] gap-4 mt-3.5">
            <img src={News_4} alt="news_1" className="w-17 rounded-md" />
            <div className="mt-1.5">
              <h1 className="text-[9px] font-bold">Added Payment Gateway</h1>
              <h1 className="text-[7px] text-stone-500 font-semibold pt-1">
                Many New Payment Gateways Added
              </h1>
            </div>
            <div>
              <div className="bg-stone-300 w-15 h-4 mt-3.5 rounded-sm">
                <h1 className="text-[9px] font-semibold pl-1.5 pt-px text-gray-700">
                  9 Days ago
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default News;
