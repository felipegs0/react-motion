import "../App.css";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

function Unmounting() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [isVisible]);


  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsVisible(!isVisible)}
      >
        {isVisible ? "Fechar modal" : "Abrir modal"}
      </motion.button>
      <AnimatePresence initial={false}>
        {isVisible ? (
          <motion.div
            className="modal"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            exit={{ opacity: 0, x: 50 }}
          >
            <p>Modal</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default Unmounting;
