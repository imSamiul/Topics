import { useContext } from "react";
import { MyDayContext } from "../../context/MyDayContext";
const Heading = () => {
  const { myDay } = useContext(MyDayContext);
  return (
    <div className="w-8/12 bg-rose-800 mt-14 grid justify-items-center py-10 max-md:w-11/12 border-hidden rounded-t">
      <h1 className="text-5xl font-bold max-md:text-3xl">Welcome to My Day</h1>
      <p className="text-3xl py-6 max-md:text-2xl">
        You have {myDay.length} tasks
      </p>
    </div>
  );
};
export default Heading;
