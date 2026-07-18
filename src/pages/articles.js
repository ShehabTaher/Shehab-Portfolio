import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue } from "framer-motion";
import AnimatedText from "@/components/AnimatedText";
import Layout from "@/components/Layout";
import Seo from "@/components/Seo";
import TransitionEffect from "@/components/TransitionEffect";
import { EXTERNAL_LINK_PROPS } from "@/lib/site";
import dynamicCalendar from "../../public/images/articles/dynamicCalender.jpeg";
import TodoListJs from "../../public/images/articles/todo-list-js.jpeg";
import passGenerator from "../../public/images/articles/passGenerator.jpeg";
import qrGenerator from "../../public/images/articles/qrGenerator.jpeg";
import Calculator from "../../public/images/articles/calculator.jpeg";

const FramerImage = motion(Image);

const MovingImg = ({ title, img, link }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const imgRef = useRef(null);

  function handleMouse(event) {
    if (!imgRef.current) return;
    imgRef.current.style.display = "inline-block";
    x.set(event.pageX);
    y.set(-10);
  }

  function handleMouseLeave() {
    if (!imgRef.current) return;
    imgRef.current.style.display = "none";
    x.set(0);
    y.set(0);
  }

  return (
    <Link
      href={link}
      {...EXTERNAL_LINK_PROPS}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
    >
      <h2 className="capitalize text-xl font-semibold hover:underline">
        {title}
      </h2>
      <FramerImage
        style={{ x, y }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, transition: { duration: 0.2 } }}
        ref={imgRef}
        src={img}
        alt={`${title} preview`}
        className="z-10 w-96 h-auto hidden absolute rounded-lg md:!hidden"
      />
    </Link>
  );
};

const Article = ({ img, title, date, link }) => {
  return (
    <motion.li
      initial={{ y: 200 }}
      whileInView={{ y: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
      viewport={{ once: true }}
      className="relative w-full p-4 my-4 rounded-xl flex items-center justify-between bg-light text-dark first:mt-0 border border-solid border-dark border-r-4 border-b-4 dark:border-light dark:bg-dark dark:text-light sm:flex-col"
    >
      <MovingImg title={title} img={img} link={link} />
      <span className="text-primary dark:text-primaryDark font-semibold pl-4 sm:self-start sm:pl-0 xs:text-sm">
        {date}
      </span>
    </motion.li>
  );
};

const FeaturedArticle = ({ img, title, time, summary, link }) => {
  return (
    <li className="relative col-span-1 w-full p-4 bg-light border border-solid border-dark rounded-2xl dark:bg-dark dark:border-light">
      <div className="absolute top-0 -right-3 -z-10 w-[101%] h-[103%] rounded-[2rem] bg-dark rounded-br-3xl" />
      <Link
        href={link}
        {...EXTERNAL_LINK_PROPS}
        className="w-full cursor-pointer overflow-hidden rounded-lg inline-block"
      >
        <FramerImage
          src={img}
          alt={`${title} preview`}
          className="w-full h-auto"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
        />
      </Link>

      <Link href={link} {...EXTERNAL_LINK_PROPS}>
        <h2 className="capitalize text-2xl font-bold my-2 mt-4 hover:underline dark:text-light xs:text-lg">
          {title}
        </h2>
      </Link>
      <p className="text-sm mb-2 dark:text-light">{summary}</p>
      <span className="text-primary dark:text-primaryDark font-semibold">
        {time}
      </span>
    </li>
  );
};

const Articles = () => {
  return (
    <>
      <Seo
        title="Mini Apps"
        path="/articles"
        description="JavaScript mini apps by Shehab Taher — calendar, todo list, password generator, QR codes, and a calculator."
      />
      <TransitionEffect />
      <main className="w-full mb-16 flex flex-col items-center justify-center overflow-hidden dark:text-light">
        <Layout className="pt-16">
          <AnimatedText
            text="Small Apps, Big Practice"
            className="mb-16 lg:!text-7xl sm:mb-8 sm:!text-6xl xs:!text-4xl"
          />
          <ul className="grid grid-cols-2 gap-16 lg:gap-8 md:grid-cols-1 md:gap-y-16">
            <FeaturedArticle
              img={dynamicCalendar}
              title="Dynamic Calendar"
              summary="A dynamic JavaScript calendar built from scratch with interactive date navigation."
              time="Vanilla JS"
              link="https://shehab-dynamic-calender.netlify.app/"
            />
            <FeaturedArticle
              img={TodoListJs}
              title="To Do List In JavaScript"
              summary="A todo list app built with vanilla JavaScript for managing daily tasks."
              time="Vanilla JS"
              link="https://shehab-todo-list-js.netlify.app/"
            />
          </ul>
          <h2 className="font-bold text-4xl w-full text-center my-16 mt-32 dark:text-light">
            More Mini Apps
          </h2>
          <ul>
            <Article
              title="Random Password Generator"
              date="May 24, 2023"
              img={passGenerator}
              link="https://shehab-random-password-generator.netlify.app/"
            />
            <Article
              title="QR Code Generator"
              date="May 24, 2023"
              img={qrGenerator}
              link="https://shehab-qr-code-generator.netlify.app/"
            />
            <Article
              title="Calculator App"
              date="May 24, 2023"
              img={Calculator}
              link="https://shehab-calculator.netlify.app/"
            />
          </ul>
        </Layout>
      </main>
    </>
  );
};

export default Articles;
