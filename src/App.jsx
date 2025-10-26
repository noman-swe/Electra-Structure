import "./App.css";
import AboutUs from "./components/AboutUs";
import Blog from "./components/Blog";
import Donate from "./components/Donate";
import Events from "./components/Events";
import Footer from "./components/Footer";
import GetInvolved from "./components/GetInvolved";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import PrinciplesAndGoals from "./components/PrinciplesAndGoals";
import Index from "./pages/ContactUs/Index";

function App() {
  return (
    <>
      {/* <RawHero /> */}
      <Navbar />
      <main>
        <Hero />
        <GetInvolved />
        <AboutUs />
        <Donate />
        <PrinciplesAndGoals />
        <Events />
        <Blog />
      </main>
      <Footer />
      {/* <Index /> */}
    </>
  );
}

export default App;
