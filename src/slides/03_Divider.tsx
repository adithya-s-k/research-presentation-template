import { motion } from "framer-motion";
import { useTheme } from "../ThemeContext";
import { MONO } from "../themes";
import { spring } from "../primitives";

/**
 * A section divider: one word, full stop. Use these to give the audience a beat
 * between acts. `bare: true` in the registry, so it doesn't take a section number.
 */
export function DividerSlide() {
  const { T, glow } = useTheme();
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 26,
      }}
    >
      <motion.div
        initial={{ opacity: 0, letterSpacing: 24 }}
        animate={{ opacity: 1, letterSpacing: 10 }}
        transition={{ ...spring, damping: 26 }}
        style={{
          fontFamily: MONO,
          fontSize: 20,
          fontWeight: 700,
          textTransform: "uppercase",
          color: T.textDim,
        }}
      >
        Part two
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.12 }}
        style={{
          fontSize: 92,
          fontWeight: 800,
          color: T.white,
          letterSpacing: -3,
          textShadow: glow.accentText,
        }}
      >
        How it works
      </motion.div>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 220 }}
        transition={{ ...spring, delay: 0.3 }}
        style={{ height: 3, background: T.accent, boxShadow: glow.accent }}
      />
    </div>
  );
}
