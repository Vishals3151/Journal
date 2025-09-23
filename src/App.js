import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./componenets/Navbar";
import Hero from "./pages/landing/Hero";
import EngineeringJournal from "./pages/landing/EngineeringJournal";
import AboutUs from "./pages/landing/AboutUs";
import Footer from "./componenets/Footer";
import Contact from "./pages/Contact/Contact";
import Career from "./pages/Career/Career";
import PublicationEthics from './pages/PublicationEthics/PublicationEthics';
import IndexingPage from './pages/IndexingPage/IndexingPage';
import JournalsPage from './pages/Journal/JournalsPage';
import JournalDetailPage from './pages/Journal/JournalDetailPage';  // ✅ Import detail page

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <EngineeringJournal />
              <AboutUs />
            </>
          }
        />

        {/* Journals Listing */}
        <Route path="/national" element={<JournalsPage />} />
        <Route path="/international" element={<JournalsPage />} />

        {/* ✅ Journal Detail Page */}
        <Route path="/journals/:id" element={<JournalDetailPage />} />

        {/* Other Pages */}
        <Route path="/subscriber" element={<Contact />} />
        <Route path="/indexing" element={<IndexingPage />} />
        <Route path="/doi" element={<Contact />} />
        <Route path="/career" element={<Career />} />
        <Route path="/PublicationEthics" element={<PublicationEthics />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
