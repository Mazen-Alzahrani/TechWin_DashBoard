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
import { MdPersonOutline } from "react-icons/md";
import CoursePage_Card from "../jsons/CoursePage_Card.json";
function Course() {
  return (
    <div>
      <Layout>
        <div className="p-5">
          <h1 className="font-bold text-4xl">Courses</h1>
          <div className="flex mt-2">
            <div className="w-11 h-0.75 bg-black"></div>
            <div className="w-21 h-0.75 bg-white"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-2 md:gap-3 lg:gap-4 pt-3">
            {CoursePage_Card.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={course.bg_img}
                    alt={course.header}
                    className="w-full object-cover"
                  />

                  <img
                    src={course.person_img}
                    alt="person"
                    className="w-16 h-16 rounded-full absolute top-5 left-4 border-2 border-white"
                  />
                </div>

                <div className="p-4 mt-2">
                  <h2 className="font-bold text-md">{course.header}</h2>

                  <p className="text-gray-400 text-sm font-semibold mt-2 line-clamp-3">
                    {course.des}
                  </p>

                  <div className="flex items-center mt-5">
                    <span className="h-px flex-1 bg-stone-200"></span>
                    <div className=" bg-blue-500 text-white rounded-md p-1 px-3 justify-self-center">
                      <h1 className="text-[12.5px]">Course Info</h1>
                    </div>
                    <span className="h-px flex-1 bg-stone-200"></span>
                  </div>

                  <div className="flex justify-between items-center mt-1 text-sm">
                    <span className="flex text-gray-500">
                      <MdPersonOutline className="text-lg mt-px font-bold" />
                      {course.Subscribers}
                    </span>

                    <span className="flex text-stone-500 px-3 py-1 rounded-md">
                      <h1 className="font-semibold mr-0.5">$</h1>
                      {course.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Layout>
    </div>
  );
}

export default Course;
