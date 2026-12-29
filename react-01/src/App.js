import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import Home from "./pages/home/Home";
import Photographs from "./pages/photographs/Photographs";
import Events from "./pages/events/Events";
import Articles from "./pages/articles/Articles";
import Contact from "./pages/contact/Contact";
import Churches from "./pages/churches/Churches";
import Education from "./pages/education/Education";
import Residents from "./pages/residents/Residents";
import WardOneToday from "./pages/ward-one-today/WardOneToday";

function App() {
  const { pathname } = useLocation();

  // Start each page at the top; the router otherwise keeps the old scroll position.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div id="content">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/photographs" element={<Photographs />} />
          <Route path="/events" element={<Events />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/churches" element={<Churches />} />
          <Route path="/education" element={<Education />} />
          <Route path="/residents" element={<Residents />} />
          <Route path="/ward-one-today" element={<WardOneToday />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
