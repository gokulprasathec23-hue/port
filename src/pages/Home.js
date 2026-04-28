import { motion } from 'framer-motion';

function Home() {
  return (
    <div className="container text-center mt-5 pt-5">
      
      <motion.h1 initial={{opacity:0}} animate={{opacity:1}}>
        GOKUL PRASATH S
      </motion.h1>

      <h4>Full Stack Developer | Java + MERN Stack</h4>

      <p className="mt-3">
        Passionate developer with ECE background building scalable web apps.
      </p>

      <div className="mt-4">
        <a href="/projects" className="btn btn-primary me-3">View Projects</a>
        <a href="/contact" className="btn btn-outline-dark">Contact Me</a>
      </div>

    </div>
  );
}

export default Home;