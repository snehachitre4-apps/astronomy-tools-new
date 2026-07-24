import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import NavBar from './components/layout/NavBar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ApodPage from './pages/ApodPage';
import MarsPage from './pages/MarsPage';
import PlanetariumFinderPage from './pages/PlanetariumFinderPage';
import LocalResourcesPage from './pages/LocalResourcesPage';
import TriviaPage from './pages/TriviaPage';
import IssTrackerPage from './pages/IssTrackerPage';
import NeoTrackerPage from './pages/NeoTrackerPage';
import EarthViewPage from './pages/EarthViewPage';
import MoonPhasePage from './pages/MoonPhasePage';
import SkyEventsPage from './pages/SkyEventsPage';
import NotFoundPage from './pages/NotFoundPage';
import './components/styling.css';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/apod" element={<ApodPage />} />
          <Route path="/mars-rovers" element={<MarsPage />} />
          <Route path="/planetariums" element={<PlanetariumFinderPage />} />
          <Route path="/local-resources" element={<LocalResourcesPage />} />
          <Route path="/trivia" element={<TriviaPage />} />
          <Route path="/iss-tracker" element={<IssTrackerPage />} />
          <Route path="/near-earth-objects" element={<NeoTrackerPage />} />
          <Route path="/earth-view" element={<EarthViewPage />} />
          <Route path="/moon-phase" element={<MoonPhasePage />} />
          <Route path="/sky-events" element={<SkyEventsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <HashRouter>
      <div className="App">
        <NavBar />

        <main className="app-content">
          <AnimatedRoutes />
        </main>

        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;
