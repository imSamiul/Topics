import { useState } from 'react';
import HoverCounter from '../components/HoverCount';

function EventProps() {
  const [hoverCount, setHoverCount] = useState(0);
  function increment(count: number) {
    console.log('hover count', count);

    setHoverCount(hoverCount + 1);
  }

  // function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
  //   console.log('hello', event);
  // }
  return (
    <div>
      <HoverCounter increment={increment} count={hoverCount} />,
    </div>
  );
}

export default EventProps;
