import { MotionConfig } from "framer-motion";
import { BrowserRouter, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import PageTransition from "./components/PageTransition";
import AboutMe from "./pages/AboutMe";
import Home from "./pages/Home";
import Project from "./pages/Project";

function App() {
  return (
    // who has switched the animations off in their system finds no movement, only fades
    <MotionConfig reducedMotion="user">
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Header />
        <main>
          <PageTransition>
            <Route path="/" element={<Home />} />
            <Route path="/about-me" element={<AboutMe />} />
            <Route path="/project/:name" element={<Project />} />
          </PageTransition>
        </main>
        <Footer />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
