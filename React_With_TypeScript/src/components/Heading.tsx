type PropsHeading = {
  children: string;
};

function Heading(props: PropsHeading) {
  return <div>{props.children}</div>;
}

export default Heading;
