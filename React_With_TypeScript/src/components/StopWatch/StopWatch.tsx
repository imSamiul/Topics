import { useState } from 'react';
import InputTime from './InputTime';
import { Time } from '../types/TIme.types';
import ShowTime from './ShowTime';

function StopWatch() {
  const [timer, setTimer] = useState({} as Time);
  function handleSetTime(time: Time) {
    setTimer(time);
  }
  return (
    <div className="pt-5 flex justify-center items-center flex-col gap-5">
      <InputTime setTime={handleSetTime} />
      <ShowTime time={timer} />
    </div>
  );
}

export default StopWatch;
