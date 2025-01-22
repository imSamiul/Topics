import { useContext } from 'react';
import { MyDayContext } from '../../../context/MyDayContext';

const TaskHeading = () => {
  const { myDay } = useContext(MyDayContext);
  return (
    <div className=" bg-yellow-300  text-center py-10 ">
      <h1 className="text-3xl font-bold ">Welcome to My Day</h1>
      <p className="text-2xl mt-2">You have {myDay.length} tasks</p>
    </div>
  );
};
export default TaskHeading;
