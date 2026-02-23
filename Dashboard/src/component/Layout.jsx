import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div>
      <div className="flex">
        <div className="flex md:w-45 lg:w-60 shadow-xl shadow-stone-300 z-2">
          <Sidebar />
        </div>
        <div className="flex-1">
          <div className="h-20 z-1">
            <Navbar />
          </div>
          <div className="bg-gray-100 min-h-screen">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default Layout;
