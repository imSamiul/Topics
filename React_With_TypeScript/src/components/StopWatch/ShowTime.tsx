import React, { useReducer, useEffect } from 'react';
import { Time } from '../types/TIme.types';

type State = {
  remainingSeconds: number;
  totalInitialTime: number;
};

type Initialize = { type: 'INITIALIZE'; payload: number };
type Tick = { type: 'TICK' };

type Action = Initialize | Tick;

function timeReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'INITIALIZE':
      return {
        ...state,
        remainingSeconds: action.payload,
        totalInitialTime: action.payload,
      };
    case 'TICK':
      return {
        ...state,
        remainingSeconds:
          state.remainingSeconds > 0 ? state.remainingSeconds - 1 : 0,
      };

    default:
      return state;
  }
}

function ShowTime({ time }: { time: Time }) {
  // Convert time to seconds
  const hours = parseInt(time.hour) * 3600;
  const minutes = parseInt(time.minute) * 60;
  const initialSeconds = parseInt(time.second);

  // Total initial time in seconds
  const totalInitialTime = hours + minutes + initialSeconds;

  // Initial state
  const initialState: State = {
    remainingSeconds: totalInitialTime,
    totalInitialTime: totalInitialTime,
  };

  const [state, dispatch] = useReducer(timeReducer, initialState);

  useEffect(() => {
    // Initialize the timer with the totalInitialTime
    dispatch({ type: 'INITIALIZE', payload: totalInitialTime });

    const interval = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 1000);

    // Cleanup function to clear the interval
    return () => clearInterval(interval);
  }, [totalInitialTime]);

  const percentage =
    state.totalInitialTime > 0
      ? (state.remainingSeconds / state.totalInitialTime) * 100
      : 0;

  // convert remaining seconds to hours, minutes and seconds
  const rHours = Math.floor(state.remainingSeconds / 3600);
  const rMinutes = Math.floor((state.remainingSeconds % 3600) / 60);
  const rSeconds = state.remainingSeconds % 60;

  return (
    <div className="flex flex-col justify-center items-center mb-5">
      <div
        className="radial-progress"
        style={{ '--value': percentage } as React.CSSProperties}
        role="progressbar"
      >
        {percentage.toFixed(2)}%
      </div>
      <div className="mt-2">
        Time remaining: {rHours} hours {rMinutes} minutes {rSeconds} seconds
      </div>
    </div>
  );
}

export default ShowTime;
