type ListProps<T> = {
  items: T[];
  onClick: (item: T) => void;
};

function List<T extends string | { name: string } | boolean | number>({
  // you can write {name: string} as object
  items,
  onClick,
}: ListProps<T>) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index} onClick={() => onClick(item)}>
          {typeof item === 'object' ? JSON.stringify(item) : item}
        </li>
      ))}
    </ul>
  );
}
export default List;
