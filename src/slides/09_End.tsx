import { motion } from "framer-motion";
import { useTheme } from "../ThemeContext";
import { MONO } from "../themes";
import { spring } from "../primitives";
import { config } from "../config";

/**
 * Closing slide: the one thing to remember, then where to find you. Leave this
 * up during questions — it's the slide the audience stares at longest, so make
 * the links readable from the back row.
 */
export function EndSlide() {
  const { T, glow } = useTheme();
  const links = Object.entries(config.links).filter(([, v]) => v);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 30,
        padding: "0 96px",
        textAlign: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring}
        style={{
          fontSize: 66,
          fontWeight: 800,
          color: T.white,
          letterSpacing: -2,
          lineHeight: 1.1,
          textShadow: glow.accent2Text,
        }}
      >
        The one thing to remember
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ ...spring, delay: 0.2 }}
        style={{ fontSize: 28, color: T.textMuted, maxWidth: 900, lineHeight: 1.4 }}
      >
        {config.subtitle}
      </motion.div>

      {links.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring, delay: 0.35 }}
          style={{
            marginTop: 20,
            display: "flex",
            gap: 34,
            fontFamily: MONO,
            fontSize: 22,
            color: T.textDim,
          }}
        >
          {links.map(([k, v]) => (
            <span key={k}>
              <span style={{ color: T.accent }}>{k}</span> {String(v).replace(/^https?:\/\//, "")}
            </span>
          ))}
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        style={{ marginTop: 26, fontFamily: MONO, fontSize: 22, color: T.textDim, letterSpacing: 1 }}
      >
        {config.authors.join(" · ")}
        {config.handle ? `  ·  ${config.handle}` : ""}
      </motion.div>
    </div>
  );
}
