import { useState } from 'react';
import { Time } from '../types/TIme.types';

type PropsInputTime = {
  setTime: (time: Time) => void;
};

function InputTime({ setTime }: PropsInputTime) {
  const [formValue, setFormValue] = useState({
    hour: '00',
    minute: '00',
    second: '00',
  });

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    let value = event.target.value;

    if (/[^0-9]/.test(value)) {
      return; // Exit the function if the value contains non-numeric characters
    }

    if (value.length > 2) {
      value = value.slice(0, 2);
    }
    if (event.target.name === 'second' && parseInt(value) > 59) {
      value = '59';
    }
    if (event.target.name === 'minute' && parseInt(value) > 59) {
      value = '59';
    }

    setFormValue({
      ...formValue,
      [event.target.name]: value,
    });
  }
  function handleTimeSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (formValue.hour && formValue.minute && formValue.second) {
      console.log('formValue', formValue);

      setTime(formValue);
    }
  }

  return (
    <form
      className="flex flex-col item-center justify-center w-1/2"
      onSubmit={handleTimeSubmit}
    >
      <div className="flex gap-5">
        <div>
          <label>Hours</label>
          <input
            className="input input-bordered bg-yellow-100 rounded-sm min-w-12 w-full p-2 text-center mt-2"
            type="text"
            placeholder="00 hours"
            value={formValue.hour}
            name="hour"
            onChange={handleChange}
            maxLength={2}
          ></input>
        </div>
        <div>
          <label>Minutes</label>
          <input
            className="input input-bordered bg-yellow-100  rounded-sm min-w-12 w-full p-2  text-center mt-2"
            type="text"
            placeholder="00 minutes"
            value={formValue.minute}
            name="minute"
            onChange={handleChange}
            maxLength={2}
          ></input>
        </div>
        <div>
          <label>Seconds</label>
          <input
            className="input input-bordered bg-yellow-100  rounded-sm min-w-12 w-full p-2  text-center mt-2"
            type="text"
            placeholder="00 seconds"
            value={formValue.second}
            name="second"
            onChange={handleChange}
            maxLength={2}
          ></input>
        </div>
      </div>
      <button className="btn btn-info mt-8">Start</button>
    </form>
  );
}

export default InputTime;
