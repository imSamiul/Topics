import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import MyDayProvider from './context/MyDayContext.tsx';

createRoot(document.getElementById('root')!).render(
  <MyDayProvider>
    <App />
  </MyDayProvider>
);
