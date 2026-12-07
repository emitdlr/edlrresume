import Header from './components/header/Header';
import About from './components/about/About';
import Globebug from './components/globebug/Globebug';
import Resume from './components/resume/Resume';
import Footer from './components/footer/Footer';
import resumeData from './resumeData';

export default function App() {
  return (
    <div className="App">
      <Header resumeData={resumeData} />
      <About resumeData={resumeData} />
      <Globebug resumeData={resumeData} />
      <Resume resumeData={resumeData} />
      <Footer resumeData={resumeData} />
    </div>
  );
}
