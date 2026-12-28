"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FaCss3, FaReact, FaLaravel, FaJs, FaHtml5, FaGitAlt,
} from "react-icons/fa";
import {
  SiTailwindcss, SiMysql, SiDotnet, SiOdoo, SiSupabase, SiNextdotjs, SiDocker, SiPhp,
  SiPython, SiR, SiNumpy, SiPandas, SiScikitlearn, SiJupyter,
} from "react-icons/si";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

// Newest first; positions and durations are in translations/*.js (same order).
const expCompanies = [
  "YOMAX (LCD Innovation)",
  "Freelance - Bricollano",
  "Freelance - Naqiago",
  "Association Des Diabétiques Du Haouz",
  "Mandi Tech Info",
  "Smart Influencer",
  "Solution Dev",
];

const educationInstitutions = [
  "FST Marrakech",
  "Certiport (Pearson VUE) - code w948m-H9sk",
  "Certiport (Pearson VUE) - code MQ4y-s4NX",
  "FST Beni Mellal",
  "OFPPT",
  "Sahnone High School",
];

const skillList = [
  { icon: <FaHtml5 />, name: "HTML5", color: "#e44d26" },
  { icon: <FaCss3 />, name: "CSS3", color: "#5b8cff" },
  { icon: <FaJs />, name: "JavaScript", color: "#f7df1e" },
  { icon: <FaReact />, name: "React.js", color: "#61dafb" },
  { icon: <SiNextdotjs />, name: "Next.js", color: "#a3a3a3" },
  { icon: <FaLaravel />, name: "Laravel", color: "#ff2d20" },
  { icon: <SiPhp />, name: "PHP", color: "#777BB4" },
  { icon: <SiDocker />, name: "Docker", color: "#2496ED" },
  { icon: <SiMysql />, name: "MySQL", color: "#4db6e8" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS", color: "#43a8b2" },
  { icon: <SiDotnet />, name: "C#", color: "#9b7ef0" },
  { icon: <FaReact />, name: "React Native", color: "#61dafb" },
  { icon: <SiOdoo />, name: "Odoo", color: "#c08bb3" },
  { icon: <SiSupabase />, name: "Supabase", color: "#3ECF8E" },
  { icon: <FaGitAlt />, name: "Git", color: "#F05032" },
  { icon: <SiPython />, name: "Python", color: "#5a9fd4" },
  { icon: <SiR />, name: "R", color: "#5b9bea" },
  { icon: <SiNumpy />, name: "NumPy", color: "#4DABCF" },
  { icon: <SiPandas />, name: "Pandas", color: "#e70488" },
  { icon: <SiScikitlearn />, name: "scikit-learn", color: "#F7931E" },
  { icon: <SiJupyter />, name: "Jupyter", color: "#F37626" },
];

const Resume = () => {
  const { t, tr } = useLanguage();

  const aboutInfo = [
    { fieldName: t("resume.about.nameLabel"), fieldValue: "Ismail Bouaichi" },
    { fieldName: t("resume.about.nationalityLabel"), fieldValue: t("resume.about.nationalityValue") },
    { fieldName: t("resume.about.emailLabel"), fieldValue: "ismailbouaichi10@gmail.com" },
    { fieldName: t("resume.about.phoneLabel"), fieldValue: "(+212)-631-19-23-23" },
  ];

  const expItems = expCompanies.map((company, i) => ({
    company,
    position: tr.resume.experience.items[i].position,
    duration: tr.resume.experience.items[i].duration,
  }));

  const educationItems = educationInstitutions.map((institution, i) => ({
    isntitution: institution,
    degree: tr.resume.education.items[i].degree,
    duration: tr.resume.education.items[i].duration,
  }));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.4, duration: 0.3, ease: "easeIn" } }}
      className="min-h-[80vh] flex items-center justify-center py-12 xl:py-12"
    >
      <div className="container mx-auto">
        <h1 className="sr-only">{t("headings.resume")}</h1>
        <Tabs defaultValue="experience" className="flex flex-col xl:flex-row gap-[60px]">
          <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6">
            <TabsTrigger value="experience">{t("resume.tabs.experience")}</TabsTrigger>
            <TabsTrigger value="education">{t("resume.tabs.education")}</TabsTrigger>
            <TabsTrigger value="skills">{t("resume.tabs.skills")}</TabsTrigger>
            <TabsTrigger value="about">{t("resume.tabs.about")}</TabsTrigger>
          </TabsList>

          <div className="min-h-[70vh] w-full">
            {/* Experience */}
            <TabsContent forceMount value="experience" className="data-[state=inactive]:hidden w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <h2 className="text-4xl font-bold text-accent">{t("resume.experience.title")}</h2>
                <p className="max-w-[600px] text-accent mx-auto xl:mx-0">{t("resume.experience.description")}</p>
                <ScrollArea className="h-[440px] pr-5">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                    {expItems.map((item, index) => (
                      <li
                        key={index}
                        className="bg-[#232329] min-h-[184px] p-6 xl:px-8 rounded-xl flex flex-col justify-center items-center lg:items-start gap-2"
                      >
                        <span className="text-white/90">{item.duration}</span>
                        <h3 className="text-lg leading-snug text-white text-center lg:text-left">
                          {item.position}
                        </h3>
                        <div className="flex items-center gap-3">
                          <span className="w-[6px] h-[6px] shrink-0 rounded-full bg-white/60"></span>
                          <p className="text-white/60 leading-snug">{item.company}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>

            {/* Education */}
            <TabsContent forceMount value="education" className="data-[state=inactive]:hidden w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <h2 className="text-4xl font-bold text-accent">{t("resume.education.title")}</h2>
                <p className="max-w-[600px] mx-auto xl:mx-0 text-accent">{t("resume.education.description")}</p>
                <ScrollArea className="h-[440px] pr-5">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                    {educationItems.map((item, index) => (
                      <li
                        key={index}
                        className="bg-[#232329] min-h-[184px] p-6 xl:px-8 rounded-xl flex flex-col justify-center items-center lg:items-start gap-2"
                      >
                        <span className="text-white/90">{item.duration}</span>
                        <h3 className="text-lg leading-snug text-white text-center lg:text-left">
                          {item.degree}
                        </h3>
                        <div className="flex items-center gap-3">
                          <span className="w-[6px] h-[6px] shrink-0 rounded-full bg-white/60"></span>
                          <p className="text-white/60 leading-snug">{item.isntitution}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>

            {/* Skills */}
            <TabsContent forceMount value="skills" className="data-[state=inactive]:hidden w-full h-full">
              <div className="flex flex-col gap-[30px]">
                <div>
                  <h2 className="text-4xl font-bold text-accent">{t("resume.skills.title")}</h2>
                  <p className="max-w-[600px] mx-auto xl:mx-0 text-accent">{t("resume.skills.description")}</p>
                </div>
                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-[30px]">
                  {skillList.map((skill, index) => (
                    <li key={index}>
                      <div
                        className="w-full h-[150px] bg-[#232329] rounded-xl flex flex-col justify-center items-center gap-3 text-white group"
                        style={{ "--hover-color": skill.color }}
                      >
                        <div className="text-5xl duration-300 group-hover:text-[var(--hover-color)]">
                          {skill.icon}
                        </div>
                        <span className="text-sm leading-none">{skill.name}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>

            {/* About */}
            <TabsContent forceMount value="about" className="data-[state=inactive]:hidden w-full text-center xl:text-left">
              <div className="flex flex-col gap-[30px]">
                <h2 className="text-4xl font-bold text-accent">{t("resume.about.title")}</h2>
                <p className="max-w-[600px] mx-auto xl:mx-0 text-accent">{t("resume.about.description")}</p>
                <ul className="grid grid-cols-1 xl:grid-cols-2 gap-y-6 gap-x-10 max-w-[720px] mx-auto xl:mx-0">
                  {aboutInfo.map((item, index) => (
                    <li key={index} className="flex items-center justify-center xl:justify-start gap-4">
                      <span className="text-accent">{item.fieldName}</span>
                      <span className="text-sm text-accent">{item.fieldValue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </motion.div>
  );
};

export default Resume;
