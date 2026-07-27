import { motion } from "framer-motion";
import { useTheme } from "../ThemeContext";
import { MONO } from "../themes";
import { Accent, spring } from "../primitives";
import { config } from "../config";

/**
 * Opening slide, driven entirely by presentation.config.json — edit the config,
 * not this file. `titleAccent` is the trailing part of the title that gets the
 * accent colour.
 */
export function TitleSlide() {
  const { T } = useTheme();
  const { title, titleAccent, subtitle, authors, handle, venue, date } = config;
  const head = titleAccent && title.endsWith(titleAccent)
    ? title.slice(0, -titleAccent.length)
    : title;
  const fade = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.16, delayChildren: 0.15 } } }}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 80px",
      }}
    >
      {venue && (
        <motion.div
          variants={fade}
          transition={spring}
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: T.accent,
            letterSpacing: 8,
            textTransform: "uppercase",
            fontFamily: MONO,
            marginBottom: 30,
          }}
        >
          {venue}
        </motion.div>
      )}

      <motion.h1
        variants={fade}
        transition={spring}
        style={{
          margin: 0,
          fontSize: 88,
          fontWeight: 800,
          color: T.white,
          letterSpacing: -3,
          lineHeight: 1.02,
          maxWidth: 1120,
        }}
      >
        {head}
        {titleAccent && (
          <Accent color="accent2" glow>
            {titleAccent}
          </Accent>
        )}
      </motion.h1>

      <motion.div
        variants={fade}
        transition={spring}
        style={{
          marginTop: 28,
          fontSize: 34,
          fontWeight: 500,
          color: T.textMuted,
          letterSpacing: -0.3,
          maxWidth: 980,
          lineHeight: 1.25,
        }}
      >
        {subtitle}
      </motion.div>

      <motion.div
        variants={fade}
        transition={spring}
        style={{
          marginTop: 54,
          display: "flex",
          alignItems: "center",
          gap: 14,
          fontFamily: MONO,
          fontSize: 24,
          color: T.textDim,
          letterSpacing: 1,
        }}
      >
        <span>{authors.join(" · ")}</span>
        {handle && <span style={{ opacity: 0.5 }}>·</span>}
        {handle && <span>{handle}</span>}
        {date && <span style={{ opacity: 0.5 }}>·</span>}
        {date && <span>{date}</span>}
      </motion.div>
    </motion.div>
  );
}
