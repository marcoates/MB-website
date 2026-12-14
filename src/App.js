import { BrowserRouter } from "react-router-dom";
import { Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { AboutMe } from "./pages/AboutMe";
import { Project } from "./pages/Project";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageTransition from "./components/PageTransition";

function App() {
  return (
    <BrowserRouter>
      <Header />
      {/* Each page comes in with a light fade: see PageTransition */}
      <PageTransition>
        <Route path="/" element={<Home />} />
        <Route path="/about-me" element={<AboutMe />} />
        <Route path="/project/:name" element={<Project />} />
      </PageTransition>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
