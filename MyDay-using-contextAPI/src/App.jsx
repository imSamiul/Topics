import { Fragment } from "react";
import MyDayProvider from "./context/MyDayContext";
import Navbar from "./components/Tasks/Navbar";
import Tasks from "./components/Tasks/Tasks";

function App() {
  return (
    <Fragment>
      <MyDayProvider>
        <Navbar></Navbar>
        <Tasks />
      </MyDayProvider>
    </Fragment>
  );
}
export default App;
