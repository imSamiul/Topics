import { useContext } from 'react';
import { MyDayContext } from '../../../context/MyDayContext';
import Input from '../../UI/Input';

type ShowMyDayProps = {
  myDay: string;
  id: string;
};

const ShowMyDay = (props: ShowMyDayProps) => {
  const { removeMyDay } = useContext(MyDayContext);

  const checked = () => {
    removeMyDay(props.id);
  };
  return (
    <div className="bg-white shadow-md my-1 rounded p-1  ">
      <Input
        type="checkbox"
        className="w-8 h-4 rounded"
        onInputChange={checked}
      />
      <label className="text-xl w-2 break-words md:text-2xl" onClick={checked}>
        {props.myDay}
      </label>
    </div>
  );
};
export default ShowMyDay;
