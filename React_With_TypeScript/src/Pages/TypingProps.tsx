import Greet from '../components/Greet';
import Heading from '../components/Heading';
import Oscar from '../components/Oscar';
import Person from '../components/Person';
import PersonList from '../components/PersonList';
import Status from '../components/Status';
const nameList = [
  { first: 'Samiul', last: 'Karim' },
  { first: 'Rafiul', last: 'Borshon' },
  { first: 'Anamul', last: 'Islam' },
];
function TypingProps() {
  return (
    <div className="flex flex-col gap-2 items-center justify-center text-center pt-10">
      <h1 className="text-lg font-bold"> Basic Props:</h1>
      <Greet name="Samiul" message={20} loggedIn={true} />
      <h1 className="text-lg font-bold"> Object Props:</h1>
      <Person name={{ first: 'Samiul', last: 'Karim' }} />
      <h1 className="text-lg font-bold"> Array Props: </h1>
      <PersonList names={nameList} />
      <h1 className="text-lg font-bold"> Union Props: </h1>
      {/* Union Props only success, error, loading will works other than that will no work*/}
      {/* <Status status="vxvzxcvcvcxv" /> will not work */}
      <Status status="success" />
      <h1 className="text-lg font-bold"> Children Props: </h1>
      <Heading>My messenger app</Heading>
      <h1 className="text-lg font-bold"> Passing component as children: </h1>
      <Oscar>
        <Heading>Oscar Goes to Will Smith</Heading>
      </Oscar>
      <h1 className="text-lg font-bold"> Optional Props: </h1>

      <Greet name="Borshon" loggedIn={true} />
    </div>
  );
}

export default TypingProps;
