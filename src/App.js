import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { routes } from './routes';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ScrollToTop from './components/ScrollToTop';
import './App.css';
import './styles/global.css';
import './styles/background.css';

// Loading component for suspense fallback
const Loading = () => (
  <div className="loading">
    <div className="loading-spinner"></div>
  </div>
);

const App = () => {
  return (
    <ThemeProvider>
      <div className="app">
        <ScrollToTop />
        <Header />
        <main className="main-content">
          <Suspense fallback={<Loading />}>
            <Routes>
              {routes.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={route.element}
                />
              ))}
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;