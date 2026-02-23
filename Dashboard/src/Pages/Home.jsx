import Layout from "../component/Layout";
import Welcome from "../component/Welcome";
import Draft from "../component/Draft";
import Target from "../component/Target";
import Ticket from "../component/Ticket";
import News from "../component/News";
import Tasks from "../component/Tasks";
import Search from "../component/Search";
import Uploads from "../component/Uploads";
import Project from "../component/Project";
import Reminders from "../component/Reminders";
import Post from "../component/Post";
import Stats from "../component/Stats";
import Table from "../component/Table";
function Home() {
  return (
    <div>
      <Layout>
        <div className="p-5">
          <h1 className="font-bold text-xl">Dashboard</h1>
          <div className="flex">
            <div className="w-7 h-0.5 bg-black"></div>
            <div className="w-14 h-0.5 bg-white"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3 lg:gap-4 pt-3">
            <Welcome />
            <Draft />
            <Target />
            <Ticket />
            <News />
            <Tasks />
            <Search />
            <Uploads />
            <Project />
            <Reminders />
            <Post />
            <Stats />
            <Table />
          </div>

        </div>
      </Layout>
    </div>
  );
}

export default Home;

