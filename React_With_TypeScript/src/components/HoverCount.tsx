type PropsCounter = {
  count: number;
  increment: (count: number) => void;
};

function HoverCounter({ count, increment }: PropsCounter) {
  return (
    <div className="flex flex-col gap-2 items-center justify-center text-center py-10">
      <button className="btn btn-info" onMouseOver={() => increment(count)}>
        Hovered {count} times
      </button>
    </div>
  );
}

export default HoverCounter;
