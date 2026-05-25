import About from "./components/About/About";
import Certificate from "./components/Certificate/Certificate";
import Experience from "./components/Experience/Experience";
import Footer from "./components/Footer/Footer";
import Home from "./components/Home/Home";
import Navbar from "./components/Navbar/Navbar";

function App() {
  return <div className= "bg-[#171d32] h-auto w-full overflow-hidden">
    <Navbar />
    <Home />
    <About />
    <Experience />
    <Certificate />
    <Footer />
  </div>;
}

export default App;
