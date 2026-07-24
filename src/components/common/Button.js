import React from "react";
import { motion } from "framer-motion";

export default function Button({
  variant = "primary",
  className = "",
  children,
  disabled,
  ...rest
}) {
  const variantClass = variant === "primary" ? "" : `btn--${variant}`;
  const classes = ["btn", variantClass, className].filter(Boolean).join(" ");
  return (
    <motion.button
      className={classes}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.05 }}
      whileTap={disabled ? undefined : { scale: 0.95 }}
      transition={{ duration: 0.15 }}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
