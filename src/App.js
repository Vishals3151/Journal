import Navbar from "./componenets/Navbar";
import Hero from "./pages/landing/Hero";
import EngineeringJournal from "./pages/landing/EngineeringJournal"
import AboutUs from "./pages/landing/AboutUs";
import Footer from "./componenets/Footer";
function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <EngineeringJournal />
      <AboutUs />
      <Footer />
    </div>
  );
}

export default App;
