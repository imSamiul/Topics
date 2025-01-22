type GreetProps = {
  name: string;
  message?: number;
  loggedIn: boolean;
};
function Greet(props: GreetProps) {
  const { message = 0 } = props;
  return (
    <div>
      {props.loggedIn
        ? `Welcome ${props.name}.You are logged in. and you have ${message} unread message.`
        : `Please Login`}
    </div>
  );
}

export default Greet;
