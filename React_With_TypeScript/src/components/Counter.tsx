import { CSSProperties, useState } from 'react';

type PropsCounter = {
  style: CSSProperties;
};

function Counter(props: PropsCounter) {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div className="flex flex-col gap-2 items-center justify-center text-center py-10">
      <button className="btn" onClick={increment} style={props.style}>
        Clicked {count} times
      </button>
    </div>
  );
}

export default Counter;
