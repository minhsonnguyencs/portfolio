"use client";

import React, { useEffect, useState } from "react";
import { InfiniteMovingCards } from "@/components/shadcn/ui/infinite-moving-cards";
import { IconContext } from "react-icons";
import { DiNodejs } from "react-icons/di";
import { RiReactjsFill, RiJavascriptFill, RiNextjsFill } from "react-icons/ri";
import { BiLogoTypescript, BiLogoPostgresql } from "react-icons/bi";
import { FaPython, FaHtml5, FaCss3Alt } from "react-icons/fa";
import { SiMysql, SiMongodb, SiGraphql, SiAmazon, SiDocker, SiKubernetes } from "react-icons/si";
import { AiOutlineGithub } from "react-icons/ai";

export default function Skills() {
  return (
    <div className="h-[30rem] rounded-md flex flex-col antialiased bg-white dark:bg-black dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
      <h1>Skills</h1>
      <IconContext.Provider
        value={{ color: "tear", size: "5em", className: "global-class-name" }}
      >
        <InfiniteMovingCards
          items={icons}
          direction="right"
          speed="slow"
        />
      </IconContext.Provider>
    </div>
  );
}

const icons = [
  {
    icon: <RiJavascriptFill />
  },
  {
    icon: <BiLogoTypescript />
  },
  {
    icon: <FaHtml5 />
  },
  {
    icon: <FaCss3Alt />
  },
  {
    icon: <DiNodejs />
  },
  {
    icon: <RiReactjsFill />
  },
  {
    icon: <RiNextjsFill />
  },
  {
    icon: <FaPython />
  },
  {
    icon: <SiMysql />
  },
  {
    icon: <SiMongodb />
  },
  {
    icon: <BiLogoPostgresql />
  },
  {
    icon: <SiGraphql />
  },
  {
    icon: <SiAmazon />
  },
  {
    icon: <SiDocker />
  },
  {
    icon: <SiKubernetes />
  },
  {
    icon: <AiOutlineGithub />
  },
];

const testimonials = [
  {
    quote:
      "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair.",
    name: "Charles Dickens",
    title: "A Tale of Two Cities",
  },
  {
    quote:
      "To be, or not to be, that is the question: Whether 'tis nobler in the mind to suffer The slings and arrows of outrageous fortune, Or to take Arms against a Sea of troubles, And by opposing end them: to die, to sleep.",
    name: "William Shakespeare",
    title: "Hamlet",
  },
  {
    quote: "All that we see or seem is but a dream within a dream.",
    name: "Edgar Allan Poe",
    title: "A Dream Within a Dream",
  },
  {
    quote:
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    name: "Jane Austen",
    title: "Pride and Prejudice",
  },
  {
    quote:
      "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world.",
    name: "Herman Melville",
    title: "Moby-Dick",
  },
];

