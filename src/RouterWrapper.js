import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

const RouterWrapper = () => {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  );
};

export default RouterWrapper; 