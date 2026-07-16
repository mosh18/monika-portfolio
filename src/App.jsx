import BackgroundBlobs from './components/BackgroundBlobs';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-[#030303] text-gray-300 font-sans selection:bg-blue-500/30 selection:text-white">
      {/* Background Floating Orbs */}
      <BackgroundBlobs />

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Layout */}
      <main className="relative z-10 px-4 md:px-0">
        {/* 1. Hero Section */}
        <Hero />

        <div className="max-w-7xl mx-auto">
          {/* Subtle separator */}
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4"></div>

          {/* 2. About Me Section */}
          <About />

          {/* Subtle separator */}
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4"></div>

          {/* 3. Skills Section */}
          <Skills />

          {/* Subtle separator */}
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4"></div>

          {/* 4. Projects Section */}
          <Projects />

          {/* Subtle separator */}
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4"></div>

          {/* 5. Experience Section */}
          <Experience />

          {/* Subtle separator */}
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4"></div>

          {/* 6. Education Section */}
          <Education />

          {/* Subtle separator */}
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4"></div>

          {/* 7. Achievements Section */}
          <Achievements />

          {/* Subtle separator */}
          <div className="h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent my-4"></div>

          {/* 8. Contact Section */}
          <Contact />
        </div>
      </main>

      {/* 9. Footer Section */}
      <Footer />
    </div>
  );
}

export default App;
