import React, { createContext, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

type MyDayContextProviderProps = {
  children: React.ReactNode;
};

type MyDayObj = {
  myDay: string;
  id: string;
};

type MyDayContextType = {
  myDay: MyDayObj[];
  addMyDay: (newMyDay: string) => void;
  removeMyDay: (id: string) => void;
};

export const MyDayContext = createContext<MyDayContextType>({
  myDay: [],
  addMyDay: () => {},
  removeMyDay: () => {},
});

const MyDayProvider = ({ children }: MyDayContextProviderProps) => {
  const [myDay, setMyDay] = useState<MyDayObj[]>([]);

  const addMyDay = (newMyDay: string) => {
    const newMyDayObj = {
      myDay: newMyDay,
      id: uuidv4(),
    };
    setMyDay((prev) => [...prev, newMyDayObj]);
  };
  const removeMyDay = (id: string) => {
    setMyDay(myDay.filter((myDay) => myDay.id !== id));
  };

  return (
    <MyDayContext.Provider value={{ myDay, addMyDay, removeMyDay }}>
      {children}
    </MyDayContext.Provider>
  );
};
export default MyDayProvider;
