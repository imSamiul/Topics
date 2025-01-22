import { useContext } from "react";
import Input from "../UI/Input";
import { MyDayContext } from "../../context/MyDayContext";

const ShowMyDay = (props) => {
  const { removeMyDay } = useContext(MyDayContext);
  const checked = () => {
    removeMyDay(props.id);
  };
  return (
    <div className="bg-rose-700 my-1 rounded p-1 max-md:my-2 max-md:py-2 ">
      <Input
        type="checkbox"
        className="w-8 h-4 rounded bg-blue-400 accent-cyan-600 "
        onInputChange={checked}
      />
      <label
        className="text-xl w-2 break-words max-md:text-2xl"
        onClick={checked}
      >
        {props.myDay}
      </label>
    </div>
  );
};
export default ShowMyDay;
