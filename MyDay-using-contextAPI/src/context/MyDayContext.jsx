import { createContext, useState } from "react";
import { v4 as uuid } from "uuid";

export const MyDayContext = createContext();

// eslint-disable-next-line react/prop-types
const MyDayProvider = ({ children }) => {
  const [myDay, setMyDay] = useState([
    { myDay: "Buy Pen", id: "0010" },
    { myDay: "Clean Table", id: "0200" },
  ]);

  const addMyDay = (newMyDay) => {
    const newMyDayObj = {
      myDay: newMyDay,
      id: uuid(),
    };
    setMyDay([...myDay, newMyDayObj]);
  };
  const removeMyDay = (id) => {
    setMyDay(myDay.filter((myDay) => myDay.id !== id));
  };

  return (
    <MyDayContext.Provider value={{ myDay, addMyDay, removeMyDay }}>
      {children}
    </MyDayContext.Provider>
  );
};
export default MyDayProvider;
