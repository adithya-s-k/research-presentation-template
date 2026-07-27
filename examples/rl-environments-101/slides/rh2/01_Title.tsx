import { motion } from "framer-motion";
import { useTheme } from "../../../../src/ThemeContext";
import { MONO } from "../../../../src/themes";
import { Accent } from "../../../../src/primitives";
import thumb from "../../assets/cheating-agents.jpeg";

export function RH2TitleSlide() {
  const { T } = useTheme();
  const fade = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } };
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.2, delayChildren: 0.15 } } }}
        style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 90px" }}
      >
        <motion.div variants={fade} transition={{ type: "spring", damping: 20 }} style={{ fontFamily: MONO, fontSize: 18, letterSpacing: 5, color: T.textDim, textTransform: "uppercase", marginBottom: 22 }}>
          Reward hacking · example 2
        </motion.div>

        <motion.div
          variants={fade}
          transition={{ type: "spring", damping: 20 }}
          style={{ borderRadius: 16, overflow: "hidden", border: `1.5px solid ${T.border}`, boxShadow: "0 20px 60px rgba(0,0,0,0.5)", marginBottom: 30 }}
        >
          <img src={thumb} alt="cheating agents" style={{ width: 620, display: "block" }} />
        </motion.div>

        <motion.div variants={fade} transition={{ type: "spring", damping: 20 }} style={{ fontSize: 54, fontWeight: 800, color: T.white, lineHeight: 1.12 }}>
          A perfect score for <Accent color="accent2">fixing nothing</Accent>
        </motion.div>
      </motion.div>
    </div>
  );
}
