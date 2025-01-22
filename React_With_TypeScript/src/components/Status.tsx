type PropsStatus = {
  status: 'loading' | 'success' | 'error';
};

function Status(props: PropsStatus) {
  let message;

  if (props.status === 'loading') {
    message = 'Loading ...';
  }
  if (props.status === 'success') {
    message = 'Data fetched successfully !';
  }
  if (props.status === 'error') {
    message = 'Error fetching data';
  }

  return (
    <div>
      <h2>Status - {message}</h2>
    </div>
  );
}
export default Status;
