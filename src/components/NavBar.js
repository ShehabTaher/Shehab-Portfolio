import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import Logo from "./Logo";
import {
  FacebookIcon,
  GithubIcon,
  LinkedInIcon,
  MoonIcon,
  SunIcon,
  TwitterIcon,
} from "./Icon";
import useThemeSwitcher from "./hooks/useThemeSwitcher";
import { EXTERNAL_LINK_PROPS, SITE } from "@/lib/site";

const CustomLink = ({ href, title, className = "" }) => {
  const router = useRouter();
  return (
    <Link href={href} className={`${className} relative group`}>
      {title}
      <span
        className={`h-[1px] inline-block bg-dark absolute left-0 -bottom-0.5
      group-hover:w-full transition-[width] ease duration-300 dark:bg-light
      ${router.asPath === href ? "w-full" : "w-0"}
      `}
      >
        &nbsp;
      </span>
    </Link>
  );
};

const CustomMobileLink = ({ href, title, className = "", toggle }) => {
  const router = useRouter();
  const handleClick = () => {
    toggle();
    router.push(href);
  };
  return (
    <button
      type="button"
      className={`${className} relative group text-light dark:text-dark my-2`}
      onClick={handleClick}
    >
      {title}
      <span
        className={`h-[1px] inline-block bg-light absolute left-0 -bottom-0.5
      group-hover:w-full transition-[width] ease duration-300 dark:bg-dark
      ${router.asPath === href ? "w-full" : "w-0"}
      `}
      >
        &nbsp;
      </span>
    </button>
  );
};

const SocialLink = ({ href, label, className = "", children }) => (
  <motion.a
    href={href}
    {...EXTERNAL_LINK_PROPS}
    aria-label={label}
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.9 }}
    className={className}
  >
    {children}
  </motion.a>
);

const ThemeToggle = ({ mode, setMode }) => (
  <button
    type="button"
    aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    onClick={() => setMode(mode === "light" ? "dark" : "light")}
    className={`ml-3 flex items-center justify-center rounded-full p-1
      ${mode === "light" ? "bg-dark text-light" : "bg-light text-dark"}`}
  >
    {mode === "dark" ? (
      <SunIcon className="fill-dark" />
    ) : (
      <MoonIcon className="fill-dark" />
    )}
  </button>
);

const NavBar = () => {
  const [mode, setMode] = useThemeSwitcher();
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen((open) => !open);
  };

  return (
    <header className="w-full px-32 py-8 font-medium flex items-center justify-between dark:text-light relative z-10 lg:px-16 md:px-12 sm:px-8">
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="flex-col justify-center items-center hidden lg:flex"
        onClick={handleClick}
      >
        <span
          className={`bg-dark dark:bg-light block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
            isOpen ? "rotate-45 translate-y-1" : "-translate-y-0.5"
          }`}
        />
        <span
          className={`bg-dark dark:bg-light block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${
            isOpen ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`bg-dark dark:bg-light block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
            isOpen ? "-rotate-45 -translate-y-1" : "translate-y-0.5"
          }`}
        />
      </button>

      <div className="w-full flex justify-between items-center lg:hidden">
        <nav aria-label="Primary">
          <CustomLink href="/" title="Home" className="mr-4" />
          <CustomLink href="/about" title="About" className="mx-4" />
          <CustomLink href="/projects" title="Projects" className="mx-4" />
          <CustomLink href="/articles" title="Mini Apps" className="ml-4" />
        </nav>
        <nav className="flex items-center justify-center flex-wrap" aria-label="Social">
          <SocialLink
            href={SITE.social.twitter}
            label="Twitter"
            className="w-6 mx-3"
          >
            <TwitterIcon />
          </SocialLink>
          <SocialLink
            href={SITE.social.github}
            label="GitHub"
            className="w-6 mx-3"
          >
            <GithubIcon />
          </SocialLink>
          <SocialLink
            href={SITE.social.linkedin}
            label="LinkedIn"
            className="w-6 mx-3"
          >
            <LinkedInIcon />
          </SocialLink>
          <SocialLink
            href={SITE.social.facebook}
            label="Facebook"
            className="w-6 ml-3"
          >
            <FacebookIcon />
          </SocialLink>
          <ThemeToggle mode={mode} setMode={setMode} />
        </nav>
      </div>

      {isOpen ? (
        <motion.div
          initial={{ scale: 0, opacity: 0, x: "-50%", y: "-50%" }}
          animate={{ scale: 1, opacity: 1 }}
          className="min-w-[70vw] flex flex-col z-30 justify-between items-center fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-dark/90 dark:bg-light/90 rounded-lg backdrop-blur-md py-32"
        >
          <nav className="flex items-center flex-col justify-center" aria-label="Mobile">
            <CustomMobileLink href="/" title="Home" toggle={handleClick} />
            <CustomMobileLink href="/about" title="About" toggle={handleClick} />
            <CustomMobileLink
              href="/projects"
              title="Projects"
              toggle={handleClick}
            />
            <CustomMobileLink
              href="/articles"
              title="Mini Apps"
              toggle={handleClick}
            />
          </nav>
          <nav
            className="flex items-center justify-center flex-wrap mt-2"
            aria-label="Social mobile"
          >
            <SocialLink
              href={SITE.social.twitter}
              label="Twitter"
              className="w-6 mx-3 sm:mx-1"
            >
              <TwitterIcon />
            </SocialLink>
            <SocialLink
              href={SITE.social.github}
              label="GitHub"
              className="w-6 mx-3 bg-light rounded-full dark:bg-dark sm:mx-1"
            >
              <GithubIcon />
            </SocialLink>
            <SocialLink
              href={SITE.social.linkedin}
              label="LinkedIn"
              className="w-6 mx-3 sm:mx-1"
            >
              <LinkedInIcon />
            </SocialLink>
            <SocialLink
              href={SITE.social.facebook}
              label="Facebook"
              className="w-6 ml-3 bg-light rounded-full dark:bg-dark sm:mx-1"
            >
              <FacebookIcon />
            </SocialLink>
            <ThemeToggle mode={mode} setMode={setMode} />
          </nav>
        </motion.div>
      ) : null}

      <div className="absolute left-[50%] top-2 translate-x-[-50%]">
        <Logo />
      </div>
    </header>
  );
};

export default NavBar;
