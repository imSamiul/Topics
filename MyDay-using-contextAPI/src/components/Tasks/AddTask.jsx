import { Fragment, useContext, useRef, useState } from "react";
import Button from "../UI/Button";
import Input from "../UI/Input";
import { MyDayContext } from "../../context/MyDayContext";

const AddTask = () => {
  const taskRef = useRef();
  const [emptyOrNot, setEmptyStatus] = useState(true);
  const { addMyDay } = useContext(MyDayContext);
  const onSubmitHandler = (event) => {
    event.preventDefault();
    const myDayTask = taskRef.current.value;
    if (myDayTask !== "") {
      addMyDay(taskRef.current.value);
    }

    taskRef.current.value = "";
    setEmptyStatus(true);
  };
  const onInputChangeHandler = (event) => {
    if (event.target.value === "") {
      setEmptyStatus(true);
    } else {
      setEmptyStatus(false);
    }
  };
  return (
    <Fragment>
      <form
        className="w-4/5 flex flex-col items-center "
        onSubmit={onSubmitHandler}
      >
        <Input
          ref={taskRef}
          type="text"
          id="task"
          className="font-medium text-lg bg-rose-700 w-4/5 h-11 rounded focus:outline-none"
          onInputChange={onInputChangeHandler}
        ></Input>
        <Button
          className="bg-rose-400 mt-8 p-2 rounded text-lg"
          type="submit"
          isDisabled={emptyOrNot}
        >
          Add Task
        </Button>
      </form>
    </Fragment>
  );
};
export default AddTask;
