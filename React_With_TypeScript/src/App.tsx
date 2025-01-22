// import './App.css';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import AppLayout from './components/UI/AppLayout';
import TypingProps from './Pages/TypingProps';
import StyleProps from './Pages/StyleProps';
import EventProps from './Pages/EventProps';
import UseStateProps from './Pages/UseStateProps';
import UseReducerProps from './Pages/UseReducerProps';
import MyDay from './components/MyDay/Tasks/MyDay';
import Private from './components/auth/Private';
import Profile from './components/auth/Profile';
import Generics from './Pages/Generics';

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      children: [
        {
          path: 'typing-props',
          element: <TypingProps />,
        },
        {
          path: 'style-props',
          element: <StyleProps />,
        },
        {
          path: 'event-props',
          element: <EventProps />,
        },
        {
          path: 'useState-props',
          element: <UseStateProps />,
        },
        {
          path: 'useReducer-props',
          element: <UseReducerProps />,
        },
        {
          path: 'my-day',
          element: <MyDay />,
        },
        {
          path: 'component-props',
          element: <Private isLoggedIn={true} component={Profile} />,
        },
        {
          path: 'Generics',
          element: <Generics />,
        },
      ],
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
