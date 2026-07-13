import Header from "./components/Header";
import Navbar from "./components/Navbar"
import Home from "./components/Home"
import Gallery from "./components/Gallery"
import Publications from "./components/publications"
import StatsSection from "./components/StatsSection"
import Footer from "./components/Footer"
function App() {
  return (
    <div className="min-h-screen bg-[#f9f8f4]">
      <Header />
      <Navbar/>
      <Home/>
      <Gallery/>
      <Publications/>
      <StatsSection/>
      <Footer/>
      {/* baaki page content yahan aayega */}

    </div>
  );
}

export default App;