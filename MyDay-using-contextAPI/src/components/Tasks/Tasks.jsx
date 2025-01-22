import AddTask from "./AddTask";
import TaskList from "./TaskList";

const Tasks = () => {
  return (
    <div className="grid justify-items-center  ">
      <div className="w-8/12 bg-rose-600 py-8 flex flex-col items-center max-md:w-11/12 max-md:mb-14 border-hidden rounded-b">
        <TaskList />
        <AddTask />
      </div>
    </div>
  );
};
export default Tasks;
