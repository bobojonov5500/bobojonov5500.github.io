import {
    RiCodeFill,
    RiDatabase2Line,
    RiDownloadLine,
    RiEyeLine,
    RiGithubFill,
    RiGlobalLine,
    RiLinkedinBoxFill,
    RiMailLine,
    RiMailFill,
    RiTelegramFill
} from "@remixicon/react";
import type { ComponentType } from "react";

type IconComponent = ComponentType;
import icon1 from '../assets/images/icon-1.svg'
import icon2 from '../assets/images/icon-2.svg'
import icon3 from '../assets/images/icon-3.svg'
import icon4 from '../assets/images/icon-4.svg'
import icon5 from '../assets/images/icon-5.svg'
import icon6 from '../assets/images/icon-6.svg'
import icon7 from '../assets/images/icon-7.svg'
import icon8 from '../assets/images/icon-8.svg'
import icon9 from '../assets/images/icon-9.svg'
import icon10 from '../assets/images/icon-10.svg'
import icon11 from '../assets/images/icon-11.png'
import icon12 from '../assets/images/icon-12.svg'
import icon13 from '../assets/images/icon-13.svg'
import icon14 from '../assets/images/icon-14.svg'
import icon15 from '../assets/images/icon-15.svg'
import icon16 from '../assets/images/icon-16.svg'
import icon17 from '../assets/images/icon-17.svg'

type socialLink = {
    id: number
    icon: IconComponent
    link: string
}

export const socialLink: socialLink[] = [
    {
        id: 1,
        icon: RiGithubFill,
        link: 'https://github.com/bobojonov5500'
    },
    {
        id: 2,
        icon: RiLinkedinBoxFill,
        link: "https://www.linkedin.com/in/asad-bobojonov-3686a0365/"
    },
    {
        id: 3,
        icon: RiTelegramFill,
        link: "https://t.me/bobojonov_5500_1"

    },
    {
        id: 4,
        icon: RiMailFill,
        link: "mailto:bobojonov4664304@gmail.com?subject=Hello&body=How%20are%20you?"

    },
];

export const navItems = [
    {
        id: 1,
        label: "Home",
        href: "#",
    },
    {
        id: 2,
        label: "About Me",
        href: "#about",
    },
    {
        id: 3,
        label: "Projects",
        href: "#projects",
    },
    {
        id: 4,
        label: "Contact Me",
        href: "#contact",
    },
];

type HeroItem = {
    id: number
    subtitle: string
    text: string
    icon: IconComponent
}
export const heroItems: HeroItem[] = [
    {
        id: 1,
        icon: RiCodeFill,
        subtitle: "Frontend",
        text: "React, TypeScript",
    },
    {
        id: 2,
        icon: RiDatabase2Line,
        subtitle: "Backend",
        text: "Node.js, Python, APIs",
    },
    {
        id: 3,
        icon: RiGlobalLine,
        subtitle: "DevOps",
        text: "AWS, Docker, CI/CD",
    },
];


type HeroBtn = {
    id: number
    icon: IconComponent
    label: string
    link: string
}

export const heroBtns: HeroBtn[] = [
    {
        id: 1,
        icon: RiEyeLine,
        label: "View My Work",
        link: "#projects"
    },
    {
        id: 2,
        icon: RiMailLine,
        label: "Get In Touch",
        link: "#contact"
    },
    {
        id: 3,
        icon: RiDownloadLine,
        label: "See Resume",
        link: "https://drive.google.com/file/d/1yJbTAIdo8zAFyVWGnENH8Gf2WPjwMxVU/view"
    },
];

type AboutItem = {
    id: number
    icon: string
    label: string
}
export const aboutItems: AboutItem[] = [
    {
        id: 1,
        icon: icon1,
        label: "React",
    },
    {
        id: 2,
        icon: icon2,
        label: "Next.js",
    },
    {
        id: 3,
        icon: icon3,
        label: "JavaScript",
    },
    {
        id: 4,
        icon: icon4,
        label: "TypeScript",
    },
    {
        id: 5,
        icon: icon5,
        label: "Redux",
    },
    {
        id: 6,
        icon: icon6,
        label: "Tailwind",
    },
    {
        id: 7,
        icon: icon7,
        label: "Vue",
    },
    {
        id: 8,
        icon: icon8,
        label: "Astro",
    },
    {
        id: 9,
        icon: icon9,
        label: "Nuxt",
    },
    {
        id: 10,
        icon: icon10,
        label: "Node",
    },
    {
        id: 11,
        icon: icon11,
        label: "Supabase",
    },
    {
        id: 12,
        icon: icon12,
        label: "Vite",
    },

    {
        id: 13,
        icon: icon13,
        label: "Docker",
    },
    {
        id: 14,
        icon: icon14,
        label: "Github",
    },

    {
        id: 15,
        icon: icon15,
        label: "Sanity",
    },
    {
        id: 16,
        icon: icon16,
        label: "Python",
    },
    {
        id: 17,
        icon: icon17,
        label: "Figma",
    },
];

type TimeLineItem = {
    id: number
    title: string
    list: string[]
    time: string
}
export const timelineItems: TimeLineItem[] = [
    {
        id: 1,
        title: "Lead Front-end Engineer",
        list: ["Nexus Digital", "Amsterdam, Netherlands", "Full-Time"],
        time: "Jan 2024 - Present",
    },
    {
        id: 2,
        title: "Senior Front-end Developer",
        list: ["WebCraft Studios", "Rotterdam, Netherlands", "Contract"],
        time: "Apr 2023 - Dec 2023",
    },
    {
        id: 3,
        title: "Front-end Developer",
        list: ["CodeBase Agency", "Utrecht, Netherlands", "Full-Time"],
        time: "Sep 2021 - Mar 2023",
    },
    {
        id: 4,
        title: "Junior Front-end Developer",
        list: ["StartUp Hub", "Remote", "Full-Time"],
        time: "Jan 2021 - Aug 2021",
    },
    {
        id: 5,
        title: "Freelance Web Developer",
        list: ["Various Clients", "Worldwide"],
        time: "Jun 2019 - Dec 2020",
    },
];


type ProjectsItem = {
    id: number
    img: string
    title: string
    text: string
    tags: string[]
    link: string
}
import portfolio1 from '../assets/images/portfolio-1.png'
import portfolio2 from '../assets/images/portfolio-2.png'
import portfolio3 from '../assets/images/portfolio-3.png'
import portfolio4 from '../assets/images/portfolio-4.png'
import portfolio5 from '../assets/images/portfolio-5.png'

export const projectsItems: ProjectsItem[] = [
    {
        id: 1,
        img: portfolio1,
        title: "E-Commerce Platform",
        text: "A full-featured online shopping platform with payment integration, inventory management, and real-time order tracking.",
        tags: ["React", "Node.js", "MongoDB"],
        link: "#",
    },
    {
        id: 2,
        img: portfolio2,
        title: "Glamping Destinations Finder",
        text: "Interactive travel platform for discovering unique glamping locations with booking system, reviews, and interactive maps.",
        tags: ["Next.js", "Mapbox", "Stripe"],
        link: "#",
    },
    {
        id: 3,
        img: portfolio3,
        title: "Creative Agency Website",
        text: "Modern agency portfolio with stunning animations, case studies showcase, and seamless contact integration.",
        tags: ["React", "Framer Motion", "Tailwind"],
        link: "#",
    },
    {
        id: 4,
        img: portfolio4,
        title: "Healthcare Management System",
        text: "Comprehensive medical platform for patient records, appointment scheduling, telemedicine, and health analytics.",
        tags: ["React", "TypeScript", "PostgreSQL"],
        link: "#",
    },
    {
        id: 5,
        img: portfolio5,
        title: "Restaurant Ordering Platform",
        text: "Full-service restaurant website with online ordering, table reservations, menu management, and delivery tracking.",
        tags: ["Vue.js", "Firebase", "Stripe"],
        link: "#",
    },
];


type testimonialsItem = {

    id: number,
    text: string
    name: string
}

export const testimonialsItems: testimonialsItem[] = [
    {
        id: 1,
        text: "amet consectetur orem ipsum dolor sit adipisicing elit. Quidem fugit facilis cum voluptates.",
        name: "Sarah Mitchell",
    },
    {
        id: 2,
        text: "Quidem fugit facilis amet consectetur orem ipsum dolor sit adipisicing elit.  cum voluptates.",
        name: "James Rodriguez",
    },
    {
        id: 3,
        text: "consectetur amet  orem ipsum dolor sit adipisicing elit. Quidem fugit facilis cum voluptates.",
        name: "Emily Chen",
    },
];

type statsItem = {
    id: number
    value: string
    text: string
}

export const statsItems: statsItem[] = [
    {
        id: 1,
        value: "300+",
        text: "Happy Clients",
    },
    {
        id: 2,
        value: "100%",
        text: "Satisfaction Rate",
    },
    {
        id: 3,
        value: "8+",
        text: "Years Experience",
    },
    {
        id: 4,
        value: "80+",
        text: "Projects Completed",
    },
];