import Team_1 from "../assets/team-01.png";
import Team_2 from "../assets/team-02.png";
import Team_3 from "../assets/team-03.png";
import Team_4 from "../assets/team-04.png";
import Team_5 from "../assets/team-05.png";

function Table() {
  return (
    <div className="grid md:col-span-2 lg:col-span-3 bg-white rounded-xl shadow-sm overflow-auto">
      <div className="p-4">
        <h1 className="text-lg font-semibold mb-4">Projects</h1>
    
        <table className="w-full text-sm border overflow-auto">
          <thead className="border border-gray-200 bg-gray-100 text-left text-gray-700">
            <tr className="">
              <th className="p-4 w-60 border-r border-gray-200">Name</th>
              <th className="p-4 border-r border-gray-200">Finish Date</th>
              <th className="p-4 w-50 border-r border-gray-200">Client</th>
              <th className="p-4 w-30 border-r border-gray-200">Price</th>
              <th className="px-8 lg:p-4 border-r border-gray-200">Team</th>
              <th className="p-4 border-r border-gray-200">Status</th>
            </tr>
          </thead>

          <tbody className="border">
            {/* Row 1 */}
            <tr className="border font-semibold border-gray-200 hover:bg-gray-50">
              <td className="p-4 font-md border-r border-gray-200">
                Ministry Wikipedia
              </td>
              <td className="p-4 text-gray-600 border-r border-gray-200">
                10 May 2022
              </td>
              <td className="p-4 text-gray-600 border-r border-gray-200">
                Ministry
              </td>
              <td className="p-4 font-semibold border-r border-gray-200">
                $5300
              </td>
              <td className="p-4 border-r border-gray-200">
                <div className="flex -space-x-3">
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_1}
                  />
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_2}
                  />
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_3}
                  />
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_4}
                  />
                </div>
              </td>
              <td className="p-4">
                <span className="bg-orange-400 text-white px-2 py-1 rounded-md text-xs">
                  Pending
                </span>
              </td>
            </tr>

            {/* Row 2 */}
            <tr className="border font-semibold border-gray-200 hover:bg-gray-50">
              <td className="p-4 font-md border-r border-gray-200">
                Elzero Shop
              </td>
              <td className="p-4 text-gray-600 border-r border-gray-200">
                12 Oct 2021
              </td>
              <td className="p-4 text-gray-600 border-r border-gray-200">
                Elzero Company
              </td>
              <td className="p-4 font-semibold border-r border-gray-200">
                $1500
              </td>
              <td className="p-4 border-r border-gray-200">
                <div className="flex -space-x-3">
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_1}
                  />
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_2}
                  />
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_3}
                  />
                </div>
              </td>
              <td className="p-4">
                <span className="bg-blue-500 text-white px-2 py-1 rounded-md text-xs">
                  In Progress
                </span>
              </td>
            </tr>

            {/* Row 3 */}
            <tr className="border font-semibold border-gray-200 hover:bg-gray-50">
              <td className="p-4 font-md border-r border-gray-200">
                Bouba App
              </td>
              <td className="p-4 text-gray-600 border-r border-gray-200">
                05 Sep 2021
              </td>
              <td className="p-4 text-gray-600 border-r border-gray-200">
                Bouba
              </td>
              <td className="p-4 font-semibold border-r border-gray-200">
                $800
              </td>
              <td className="p-4 border-r border-gray-200">
                <div className="flex -space-x-3">
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_4}
                  />
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_3}
                  />
                </div>
              </td>
              <td className="p-4">
                <span className="bg-green-500 text-white px-3 py-1 rounded-md text-xs">
                  Completed
                </span>
              </td>
            </tr>

            {/* Row 4 */}
            <tr className="border font-semibold border-gray-200 hover:bg-gray-50">
              <td className="p-4 font-md border-r border-gray-200">
                Mahmoud Website
              </td>
              <td className="p-4 text-gray-600 border-r border-gray-200">
                22 May 2021
              </td>
              <td className="p-4 text-gray-600 border-r border-gray-200">
                Mahmoud
              </td>
              <td className="p-4 font-semibold border-r border-gray-200">
                $600
              </td>
              <td className="p-4 border-r border-gray-200">
                <div className="flex -space-x-3">
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_3}
                  />
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_3}
                  />
                </div>
              </td>
              <td className="p-4">
                <span className="bg-green-500 text-white px-3 py-1 rounded-md text-xs">
                  Completed
                </span>
              </td>
            </tr>

            {/* Row 5 */}
            <tr className="border font-semibold border-gray-200 hover:bg-gray-50">
              <td className="p-4 font-md border-r border-gray-200">
                Sayed Website
              </td>
              <td className="p-4 text-gray-600 border-r border-gray-200">
                24 May 2021
              </td>
              <td className="p-4 text-gray-600 border-r border-gray-200">
                Sayed
              </td>
              <td className="p-4 font-semibold border-r border-gray-200">
                $300
              </td>
              <td className="p-4 border-r border-gray-200">
                <div className="flex -space-x-3">
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_1}
                  />
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_4}
                  />
                </div>
              </td>
              <td className="p-4">
                <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs">
                  Rejected
                </span>
              </td>
            </tr>

            {/* Row 6 */}
            <tr className="border font-semibold border-gray-200 hover:bg-gray-50">
              <td className="p-4 font-md border-r border-gray-200">
                Arena Application
              </td>
              <td className="p-4 text-gray-600 border-r border-gray-200">
                01 Mar 2021
              </td>
              <td className="p-4 text-gray-600 border-r border-gray-200">
                Arena Company
              </td>
              <td className="p-4 font-semibold border-r border-gray-200">
                $2600
              </td>
              <td className="p-4 border-r border-gray-200">
                <div className="flex -space-x-3">
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_1}
                  />
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_2}
                  />
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_3}
                  />
                  <img
                    className="w-6 h-6 rounded-full border-2 border-white"
                    src={Team_5}
                  />
                </div>
              </td>
              <td className="p-4">
                <span className="bg-green-500 text-white px-3 py-1 rounded-md text-xs">
                  Completed
                </span>
              </td>
            </tr>
          </tbody>
        </table>
        
      </div>
    </div>
  );
}

export default Table;
