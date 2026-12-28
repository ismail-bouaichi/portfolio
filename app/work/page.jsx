"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { FaCarSide } from "react-icons/fa";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import Link from "next/link";
import Image from "next/image";
import { WorkSliderBtns } from "@/components/WorkSliderBtns";
import { useLanguage } from "@/context/LanguageContext";

const projectsBase = [
  {
    num: "01",
    category: "SaaS",
    tittle: "GT Management",
    stack: [{ name: "Laravel" }, { name: "Next.js" }, { name: "MySQL" }, { name: "Multi-tenant" }, { name: "Docker" }],
    image: "/assets/work/gt-management.png",
    live: "https://ismailbouaichi.com",
    github: "",
  },
  {
    num: "02",
    category: "frontend",
    tittle: "Fast Bridge Digital",
    stack: [{ name: "Next.js" }, { name: "TypeScript" }, { name: "Motion" }, { name: "SEO" }, { name: "RTL Arabic" }],
    image: "/assets/work/fast-bridge.png",
    live: "https://fast-bridge-digital.vercel.app",
    github: "https://github.com/ismail-bouaichi/fast_bridge_website",
  },
  {
    num: "03",
    category: "fullstack",
    tittle: "Bricollano",
    stack: [{ name: "React Native" }, { name: "Supabase" }, { name: "Next.js" }, { name: "Stripe" }, { name: "Cryptocurrency" }],
    image: "/assets/work/bricollano.png",
    live: "",
    github: "https://github.com/ismail-bouaichi/theApp",
  },
  {
    num: "04",
    category: "fullstack",
    tittle: "Naqiago",
    stack: [{ name: "React Native" }, { name: "Supabase" }, { name: "Real-time Updates" }, { name: "Maps Integration" }, { name: "Payment Gateway" }],
    image: "/assets/work/naqiago/main_pic.png",
    live: "https://play.google.com/store/apps/details?id=com.naqiago.app&hl=fr&pli=1",
    github: "",
  },
  {
    num: "05",
    category: "fullstack",
    tittle: "Car Rental",
    stack: [{ name: "Html5" }, { name: "Css3" }, { name: "Javascript" }, { name: "Laravel" }, { name: "Bootstrap" }],
    image: "", // TODO: add a real screenshot
    live: "",
    github: "https://github.com/ismail-bouaichi/location_voitures",
  },
  {
    num: "06",
    category: "fullstack",
    tittle: "E-commerce",
    stack: [{ name: "Laravel" }, { name: "LiveWire" }, { name: "Html5" }, { name: "Css3" }, { name: "ReactJs" }, { name: "Javascript" }, { name: "TailwindCss" }, { name: "Redux" }],
    image: "/assets/work/notch.png",
    live: "https://notch-tech.com",
    github: "",
  },
  {
    num: "07",
    category: "fullstack",
    tittle: "reliferesidences",
    stack: [{ name: "odoo" }, { name: "python" }, { name: "javascript" }, { name: "html5" }, { name: "css3" }],
    image: "/assets/work/relief.png",
    live: "",
    github: "",
  },
];

const Work = () => {
  const [projectIndex, setProjectIndex] = useState(0);
  const { lang, t, tr } = useLanguage();

  const project = {
    ...projectsBase[projectIndex],
    description: tr.work.projects[projectIndex].description,
  };

  const handleSlideChange = (swiper) => {
    setProjectIndex(swiper.activeIndex);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.4, duration: 0.3, ease: "easeIn" } }}
      className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0"
    >
      <div className="container mx-auto">
        <h1 className="sr-only">{t("headings.work")}</h1>
        <div className="flex flex-col xl:flex-row xl:gap-[30px]">
          <div className="w-full xl:w-[50%] xl:min-h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
            <div className="flex flex-col gap-[30px]">
              <div className="text-8xl leading-none font-extrabold text-transparent text-outline">
                {project.num}
              </div>
              <h2 className="text-[42px] font-bold leading-none text-accent group-hover:text-accent transition-all duration-500 capitalize">
                {project.tittle}
              </h2>
              <p className="text-xl font-semibold text-accent capitalize">
                {lang === "fr"
                  ? `${t("work.projectWord")} ${project.category}`
                  : `${project.category} ${t("work.projectWord")}`}
              </p>

              <p className="text-accent">{project.description}</p>

              <ul className="flex flex-wrap gap-4 overflow-x-auto">
                {project.stack.map((item, index) => (
                  <li key={index} className="text-xl text-accent whitespace-nowrap">
                    {item.name}
                    {index !== project.stack.length - 1 && ","}
                  </li>
                ))}
              </ul>
              <div className="border border-white/20"></div>
              <div className="flex items-center gap-4">
                {project.live && (
                <Link href={project.live} aria-label={`${project.tittle}: ${t("work.liveProject")}`} target="_blank" rel="noopener noreferrer">
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group">
                        <BsArrowUpRight className="text-accent text-3xl group-hover:text-accent" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{t("work.liveProject")}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
                )}

                {project.github && (
                <Link href={project.github} aria-label={`${project.tittle}: ${t("work.githubRepo")}`} target="_blank" rel="noopener noreferrer">
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="w-[70px] h-[70px] rounded-full bg-white/5 flex justify-center items-center group">
                        <BsGithub className="text-accent text-3xl group-hover:text-[#E6D2C0]" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{t("work.githubRepo")}</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
                )}
              </div>
            </div>
          </div>

          <div className="w-full xl:w-[50%]">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              className="xl:h-[520px] mb-12 select-none"
              rewind
              onSlideChange={handleSlideChange}
            >
              {projectsBase.map((p, index) => (
                <SwiperSlide key={index} className="w-full">
                  <div className="h-[300px] md:h-[460px] relative group flex justify-center items-center bg-[#f1f1f3] overflow-hidden">
                    <div className="relative w-full h-full">
                      {p.image ? (
                      <Image src={p.image} draggable={false} fill
                        sizes="(min-width: 1200px) 570px, 100vw"
                        alt={`${p.tittle}: ${p.stack.map((s) => s.name).join(", ")}`}
                        className="object-contain"
                      />
                      ) : (
                        <div className="w-full h-full flex flex-col justify-center items-center gap-4 bg-[#232329] text-white">
                          <FaCarSide className="text-8xl" aria-hidden="true" />
                          <span className="text-2xl font-bold">{p.tittle}</span>
                        </div>
                      )}
                    </div>
                    {index !== projectIndex && (
                      <div className="sr-only">
                        <h2>{p.tittle}</h2>
                        <p>{tr.work.projects[index].description}</p>
                      </div>
                    )}
                  </div>
                </SwiperSlide>
              ))}

              <WorkSliderBtns
                containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)] xl:bottom-0 z-20 w-full justify-between xl:w-max xl:justify-none"
                btnStyles="bg-accent hover:bg-accent-hover text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all"
              />
            </Swiper>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Work;
