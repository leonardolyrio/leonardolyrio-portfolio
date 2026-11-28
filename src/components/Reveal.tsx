import { m, type HTMLMotionProps, type Variants } from "framer-motion";
import { useMemo, type ReactNode } from "react";

interface RevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  delay?: number;
  distance?: number;
}

const VIEWPORT_CONFIG = { once: true, margin: "-50px" } as const;
const EASE_CUBIC = [0.25, 0.1, 0.25, 1] as const;

export const Reveal = ({
  children,
  className,
  style,
  direction = "up",
  duration = 0.6,
  delay = 0,
  distance = 30,
  ...props
}: RevealProps) => {
  const variants: Variants = useMemo(
    () => ({
      hidden: {
        opacity: 0,
        x:
          direction === "left"
            ? distance
            : direction === "right"
              ? -distance
              : 0,
        y:
          direction === "up"
            ? distance
            : direction === "down"
              ? -distance
              : 0,
      },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          duration,
          delay,
          ease: EASE_CUBIC,
        },
      },
    }),
    [direction, distance, duration, delay],
  );

  return (
    <m.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={variants}
      {...props}
    >
      {children}
    </m.div>
  );
};
