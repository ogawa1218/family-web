"use client";

import { useAnimation, MotionProps } from "framer-motion";
import { useEffect } from "react";

// Antigravity Vibe: Floating Animation Hook
export const useFloatingAnimation = (
    duration: number = 6,
    yOffset: number = 15
) => {
    const controls = useAnimation();

    useEffect(() => {
        controls.start({
            y: [0, -yOffset, 0],
            rotate: [0, 1, -1, 0], // Subtle rotation for organic feel
            transition: {
                duration: duration,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.5, 1], // Smooth loop
            },
        });
    }, [controls, duration, yOffset]);

    return {
        animate: controls,
    };
};

// Component Wrapper for easier usage
import { motion } from "framer-motion";

export const FloatingWrapper = ({
    children,
    className,
    delay = 0,
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}) => {
    return (
        <motion.div
      className= { className }
    animate = {{
        y: [0, -10, 0],
      }
}
transition = {{
    duration: 4,
        repeat: Infinity,
            ease: "easeInOut",
                delay: delay,
      }}
    >
    { children }
    </motion.div>
  );
};
