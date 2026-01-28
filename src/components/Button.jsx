import "../App.css";
import * as motion from "motion/react-client";

function Button() {
  return (
    <>
      <motion.button
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.8 }}
      >Clique aqui</motion.button>
    </>
  );
}

export default Button;
