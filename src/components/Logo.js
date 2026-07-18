import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SITE } from "@/lib/site";

const MotionLink = motion(Link);

const Logo = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex items-center justify-center mt-2">
      <MotionLink
        href="/"
        aria-label={`${SITE.name} home`}
        className="w-16 h-16 bg-dark text-light flex items-center justify-center rounded-full text-2xl font-bold border border-solid border-transparent dark:border-light"
        whileHover={
          prefersReducedMotion
            ? { scale: 1.05 }
            : {
                backgroundColor: [
                  "#121212",
                  "rgba(131,58,180,1)",
                  "rgba(253,29,29,1)",
                  "rgba(252,176,69,1)",
                  "rgba(131,58,180,1)",
                  "#121212",
                ],
                transition: { duration: 1, repeat: Infinity },
              }
        }
      >
        ST
      </MotionLink>
    </div>
  );
};

export default Logo;
