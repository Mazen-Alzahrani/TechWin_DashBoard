import WelcomeImg from "../assets/welcomeimg.png";
import Avatar from "../assets/Avatar.png";

function Welcome() {
  return (
    <div className="bg-white h-80 rounded-lg">
      <div className="">
        <div>

          <div className="flex justify-between bg-stone-200  h-25 p-4">
            <div className="w-10 h-10">
              <h2 className="font-bold text-lg">Welcome</h2>
              <h2 className="text-gray-400 font-semibold text-[12px]">Mazen</h2>
            </div>
            <img
              src={WelcomeImg}
              alt="Welcome image"
              className="w-20 h-15 md:w-40 md:h-20"
            />
          </div>
          <img
            src={Avatar}
            alt="avatar"
            className="absolute top-49 w-13 h-13 ml-5 box-border border-4 rounded-4xl border-white"
          />
          <div className="mt-10 h-[1px] rounded-4xl w-full bg-stone-200"></div>

          <div className="grid grid-cols-3 pl-8 pt-5">
            <div>
              <h3 className="text-[11px] font-semibold">Mazen Elzero</h3>
              <h3 className="text-[10px] ml-3">Developer</h3>
            </div>
            <div className="pl-3">
              <h3 className="pl-8 text-[11px] font-semibold">80</h3>
              <h3 className="text-[10px] ml-5">Projects</h3>
            </div>
            <div className="pl-5">
              <h3 className="text-[11px] font-semibold">$8500</h3>
              <h3 className="text-[10px] ml-1">Earned</h3>
            </div>
          </div>

          <div className="mt-5 h-[1px] rounded-4xl w-full bg-stone-200"></div>
          <div className="grid pt-5 pr-5">
            <button className="bg-blue-500 w-13 h-5 rounded-sm grid place-self-end">
              <h1 className="text-[11px] text-white pt-px">Profile</h1>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
