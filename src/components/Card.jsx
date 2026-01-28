import "../App.css";
import * as motion from "motion/react-client";

function Card() {
  return (
    <>
      <motion.div 
      className="card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      >
        <h1>Seja bem vindo</h1>
      </motion.div>
      <motion.div
      style={{marginTop: "25px"}} 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      >
        <a href="/button">Parte 2</a> <br></br>
        <a href="/variants">Parte 3</a> <br></br>
        <a href="/unmounting">Parte 4</a>
      </motion.div>
    </>
  );
}

export default Card;
