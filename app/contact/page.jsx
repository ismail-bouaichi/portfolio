"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import React, { useState } from "react";
import { FaCheckCircle, FaEnvelope, FaMapMarkedAlt, FaPhoneAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const FORM_URL = "https://getform.io/f/c158a179-030a-4264-8097-aa9837417199";
const EMAIL = "ismailbouaichi10@gmail.com";

const contactInfo = [
  { icon: <FaPhoneAlt />, titleKey: "contact.phoneLabel", description: "(+212) 631 192 323", href: "tel:+212631192323" },
  { icon: <FaEnvelope />, titleKey: "contact.emailLabel", description: EMAIL, href: `mailto:${EMAIL}` },
  {
    icon: <FaMapMarkedAlt />,
    titleKey: "contact.addressLabel",
    description: "‏78 Avenue Ibn Sina شارع‏ ابن‏ سينا‏, Belbekkar, 40000 Marrakesh, Morocco",
  },
];

const Contact = () => {
  const { t } = useLanguage();
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch(FORM_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.4, duration: 0.3, ease: "easeIn" } }}
      className="py-6"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row gap-[30px]">
          <div className="xl:w-[54%] order-2 xl:order-none">
            {status === "sent" ? (
              <div role="status" className="flex flex-col items-start gap-6 rounded-xl p-10 border border-accent">
                <FaCheckCircle className="text-5xl text-green-600" aria-hidden="true" />
                <h1 className="text-4xl text-accent">{t("contact.sentTitle")}</h1>
                <p>{t("contact.sentText")}</p>
                <Button size="md" onClick={() => setStatus("idle")}>{t("contact.sendAnother")}</Button>
              </div>
            ) : (
            <form
              method="POST"
              action={FORM_URL}
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 bg-transparent rounded-xl p-10 border border-accent"
            >
              <h1 className="text-4xl text-accent">{t("contact.title")}</h1>
              <p className="text-accent">{t("contact.subtitle")}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input type="text" name="first_name" placeholder={t("contact.firstName")} aria-label={t("contact.firstName")} required />
                <Input type="text" name="last_name" placeholder={t("contact.lastName")} aria-label={t("contact.lastName")} />
                <Input type="email" name="email" placeholder={t("contact.email")} aria-label={t("contact.email")} required />
                <Input type="tel" name="phone" placeholder={t("contact.phone")} aria-label={t("contact.phone")} />
              </div>

              <Select name="service">
                <SelectTrigger className="w-full" aria-label={t("contact.selectService")}>
                  <SelectValue placeholder={t("contact.selectService")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>{t("contact.selectServiceLabel")}</SelectLabel>
                    <SelectItem value="Web Development">{t("contact.serviceWeb")}</SelectItem>
                    <SelectItem value="Frontend Development">{t("contact.serviceFrontend")}</SelectItem>
                    <SelectItem value="Backend Development">{t("contact.serviceBackend")}</SelectItem>
                    <SelectItem value="Full Stack Development">{t("contact.serviceFullstack")}</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>

              <Textarea
                className="h-[200px]"
                placeholder={t("contact.messagePlaceholder")}
                aria-label={t("contact.messagePlaceholder")}
                required
                name="message"
              />

              {status === "error" && (
                <p role="alert" className="text-red-700">
                  {t("contact.error")}{" "}
                  <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>
                </p>
              )}

              <Button
                type="submit"
                size="md"
                disabled={status === "sending"}
                className="self-start disabled:opacity-60 disabled:cursor-wait bg-transparent text-accent border border-accent hover:bg-[#E6D2C0] hover:text-accent hover:border-[#E6D2C0]"
              >
                {status === "sending" ? t("contact.sending") : t("contact.send")}
              </Button>
            </form>
            )}
          </div>

          <div className="flex-1 flex items-center xl:justify-end order-1 xl:order-none mb-8 xl:mb-0">
            <ul className="flex flex-col gap-10">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-center gap-6">
                  <div className="w-[52px] h-[52px] xl:w-[72px] xl:h-[72px] bg-accent rounded-md flex items-center justify-center">
                    <div className="text-[28px] text-white">{item.icon}</div>
                  </div>
                  <div className="flex-1">
                    <p>{t(item.titleKey)}</p>
                    {item.href ? (
                      <a href={item.href} className="break-all hover:underline">{item.description}</a>
                    ) : (
                      <p>{item.description}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
