import List from '../components/generics/List';

function Generics() {
  return (
    <div>
      <List
        items={['Samiul', 'Karim', 'Prodhan']}
        onClick={(item) => console.log(item)}
      />
      <List items={[1, 2, 3]} onClick={(item) => console.log(item)} />
      <List items={[true, false]} onClick={(item) => console.log(item)} />
      <List items={['Samiul', 1, true]} onClick={(item) => console.log(item)} />
      <List
        items={[
          { name: 'Samiul', age: '25' },
          { name: 'Karim', age: '18' },
        ]}
        onClick={(item) => console.log(item)}
      />
    </div>
  );
}

export default Generics;
