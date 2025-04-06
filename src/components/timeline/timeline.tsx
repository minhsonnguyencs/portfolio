import Image from "next/image";
import React from "react";
import {Timeline} from "@/components/shadcn/ui/timeline";

export default function TimeLine() {
    const data = [
        {
            title: "2025",
            content: (
                <div>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
                        I decided to further my study by starting a Master's degree in Data and Machine Learning at the
                        University of Trier, Germany.
                    </p>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
                        At the same time, I also started working as a freelancer. My first project was created a
                        ecommerce website for selling tools, which is used in the stock market. In this project, I used
                        NextJS, NodeJS, TailwindCSS, Prisma, Docker. I also used most of AWS services such as: AWS
                        Elastic
                        Beanstalk, AWS Aurora, AWS SES, etc to deploy the website.
                    </p>
                </div>
            ),
        },
        {
            title: "2024",
            content: (
                <div>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
                        I started working on IMT Solutions as a Full-stack developer. We did several projects using
                        ReactJS, NextJs, NodeJS, NestJS, Docker, Kubernities, and AWS.
                    </p>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
                        Code Practice: I worked as a Full-Stack developer in this project. This project is about
                        creating a Code Practice Platform for newly employees in our company. We used NextJS, NodeJS,
                        ExpressJS, MongoDB, Docker, Piston Code Execution,...
                    </p>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
                        Web Agility: I worked as a Frontend developer in this project. We worked with a team from
                        Switzerland to create this project. This project is about
                        creating an ecommerce website using NextJS, NestJS, PostgresQL,
                        Docker,...
                    </p>
                </div>
            ),
        },
        {
            title: "2023",
            content: (
                <div>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
                        I got my Bachelor's Degree in Computer Science. My Bachelor's Thesis was about creating a
                        website for managing students in the university through a Chatbot.
                    </p>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
                        In this project, I used ReactJS for the frontend and NodeJS for the backend, I deployed it into
                        AWS Elastic
                        Beanstalk with a Docker image. I also trained a model for my Chatbot so that he can answer
                        some common questions regarding the university, the timetable, and so on, the examinations...
                        Additionally, teachers and staff can send messages to students via email and social platforms
                        by
                        using my Chatbot.
                    </p>
                </div>
            ),
        },
        {
            title: "2022",
            content: (
                <div>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
                        I joined a team of developers and started working on a project for creating an online library
                        for
                        my university as well as a Windows application coded in C# for managing it.
                    </p>
                </div>
            ),
        },
        {
            title: "2020",
            content: (
                <div>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
                        I started my web programming journey in 2020.
                    </p>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
                        I learnt ReactJS, NodeJS, JavaScript, and many other skills as well as frameworks related to Web
                        Development
                        such as NextJS, ExpressJS, Amazon Web Services, Docker, Kubernetes, MySQL, MongoDB, GraphQL,
                        etc.
                    </p>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
                        I created several projects such as: Weather App, ChatApp App, and so on.
                    </p>
                </div>
            ),
        },
        {
            title: "2019",
            content: (
                <div>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
                        I began to study Data Analysis and Machine Learning through Cousera, DataCamp, and Udemy.
                    </p>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
                        I did several projects from Kaggle, such as: Sentiment Analysis, Wine Quality and so on. In
                        addition, I collect data myself to create a model that can predict the stock price in the stock
                        market.
                    </p>
                </div>
            ),
        },

        {
            title: "2018",
            content: (
                <div>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
                        I was one of 1000 students in the whole country got a scholarship to study in the Russian
                        Federation.
                    </p>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
                        I chose Kazan National Research Technological University as my destination and continued my
                        studies
                        there.
                    </p>
                </div>
            ),
        },
        {
            title: "2017",
            content: (
                <div>
                    <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-4">
                        I got into University of Information Technology, Viet Nam and started my journey as a fresher.
                    </p>
                </div>
            ),
        },
    ];
    return (
        <div id="timeline"
             className="mt-8 w-full ">
            <Timeline data={data}/>
        </div>
    );
}
