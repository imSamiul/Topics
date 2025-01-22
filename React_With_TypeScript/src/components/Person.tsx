type PersonType = {
  name: {
    first: string;
    last: string;
  };
};

function Person(props: PersonType) {
  return (
    <div>
      Hello {props.name.first} {props.name.last}
    </div>
  );
}

export default Person;
