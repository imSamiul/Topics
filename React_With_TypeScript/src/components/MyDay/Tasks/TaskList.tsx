import { useContext } from 'react';
import { MyDayContext } from '../../../context/MyDayContext';
import ShowMyDay from './ShowMyDay';

const TaskList = () => {
  const { myDay } = useContext(MyDayContext);
  return (
    <div className="w-3/5 pt-2 pb-10 max-md:w-11/12  ">
      {myDay.length ? (
        myDay.map((singleMyDay) => {
          return (
            <ShowMyDay
              myDay={singleMyDay.myDay}
              id={singleMyDay.id}
              key={singleMyDay.id}
            ></ShowMyDay>
          );
        })
      ) : (
        <p className="text-xl">You have no task today. Have a chill..!!</p>
      )}
    </div>
  );
};
export default TaskList;
