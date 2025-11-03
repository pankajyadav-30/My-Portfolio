import styles from "./App.module.css";
import {Navbar} from "./components/Navbar/Navbar";
import {Hero } from "./components/Hero/Hero";
import { About } from "./components/About/About"; 
import {Projects} from "./components/Projects/Projects";
import {Contact} from "./components/Contact/Contact";
import { Experience } from "./components/Experience/Experience.jsx";
import { Resume } from "./components/Resume/Resume";


function App() {
  
  return (
    <div className={styles.App}>
      <Navbar />
      <Hero />
      <About />
      <Experience />
       <Projects />
       <Resume />
      <Contact />
      </div>
  );
}

export default App;
