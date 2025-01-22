type PropsPersonList = {
  names: {
    first: string;
    last: string;
  }[];
};

function PersonList(props: PropsPersonList) {
  return (
    <div>
      <p>Your messenger friends are:</p>
      {props.names.map((name) => (
        <div key={name.first}>
          <p>
            {name.first} {name.last}
          </p>
        </div>
      ))}
    </div>
  );
}

export default PersonList;
