import React from 'react';
import { Navigate } from 'react-router-dom';

// Lazy load components for better performance
const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Projects = React.lazy(() => import('./pages/Projects'));
const Skills = React.lazy(() => import('./pages/Skills'));
const Contact = React.lazy(() => import('./pages/Contact'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

export const routes = [
  {
    path: '/',
    element: <Home />,
    title: 'Home'
  },
  {
    path: '/about',
    element: <About />,
    title: 'About'
  },
  {
    path: '/projects',
    element: <Projects />,
    title: 'Projects'
  },
  {
    path: '/skills',
    element: <Skills />,
    title: 'Skills'
  },
  {
    path: '/contact',
    element: <Contact />,
    title: 'Contact'
  },
  {
    path: '/404',
    element: <NotFound />,
    title: 'Not Found'
  },
  {
    path: '*',
    element: <Navigate to="/404" replace />,
  },
];