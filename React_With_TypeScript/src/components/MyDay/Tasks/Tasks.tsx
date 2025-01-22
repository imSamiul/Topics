import AddTask from './AddTask';
import TaskList from './TaskList';

const Tasks = () => {
  return (
    <div className="grid justify-items-center  ">
      <div className="w-full bg-yellow-100  flex flex-col items-center   ">
        <AddTask />
        <TaskList />
      </div>
    </div>
  );
};
export default Tasks;
