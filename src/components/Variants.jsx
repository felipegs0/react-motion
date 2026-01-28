import "../App.css";
import * as motion from "motion/react-client";

const listVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.4,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

function Variants() {
  const contatos = [
    "71 99999-9999",
    "71 88888-8888",
    "71 77777-7777",
    "71 66666-6666",
    "71 55555-5555",
  ];

  return (
    <>
      <motion.ul variants={listVariants} initial="hidden" animate="show">
        {contatos.map((contato) => {
          return <motion.li variants={itemVariants}>{contato}</motion.li>;
        })}
      </motion.ul>
    </>
  );
}

export default Variants;
