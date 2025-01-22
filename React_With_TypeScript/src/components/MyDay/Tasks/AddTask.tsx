import { useContext, useRef } from 'react';
import { MyDayContext } from '../../../context/MyDayContext';
import Input from '../../UI/Input';
import Button from '../../UI/Button';

function AddTask() {
  const taskRef = useRef<HTMLInputElement>(null);

  const { addMyDay } = useContext(MyDayContext);

  const onSubmitHandler = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const myDayTask = taskRef.current?.value;
    if (myDayTask && myDayTask !== '') {
      addMyDay(myDayTask);
      taskRef.current.value = '';
      return;
    }
    alert('Please enter a task');
  };

  return (
    <form
      className="w-4/5 my-5 flex gap-5 justify-center items-center "
      onSubmit={onSubmitHandler}
    >
      <Input
        ref={taskRef}
        type="text"
        className="flex-[2] input bg-white shadow font-medium text-lg  h-11  "
      ></Input>
      <Button className="flex-1 btn btn-info p-2  text-lg">Add Task</Button>
    </form>
  );
}
export default AddTask;
