import Introduction from './pages/Introduction';
import About from './pages/About';
import WorkExperience from './pages/WorkExperience';
import Education from './pages/Education';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Certificates from './pages/Certificates';

function App() {

  return (
    <>
      <div className='mx-auto box-border w-full max-w-[700px] px-4 py-8 sm:px-6 sm:py-10'>
        <Introduction />
        <About />
        <WorkExperience />
        <Education />
        <Skills />
        <Projects />
        <Certificates />
      </div>
    </>
  )
}

export default App
