import {
  SiC,
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiArduino,
  SiRaspberrypi,
  SiGit,
  SiGithub,
  SiDocker,
} from "react-icons/si";
import { SiCisco } from "react-icons/si";
import { SiMqtt } from "react-icons/si";
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from "react-icons/fi";
import type { IconType } from "react-icons";

/**
 * Edit this file to personalize the template.
 * No other files need to change for basic content updates.
 */

export const site = {
  name: "Yasmine Ayed",
  role: "Computer Science Student | IoT Developer",
  bio: "",
  location: "Tunisia",
  cvUrl: "/cv.pdf",
  // Replace with your Formspree endpoint: https://formspree.io
  formspreeEndpoint: "https://formspree.io/f/your-id",
};

export const about = {
  paragraphs: [
    "Hi, I'm Yasmine, a Computer Science student specializing in IoT. I'm passionate about software development, connected systems, and emerging technologies. I enjoy creating practical solutions that combine hardware and software.",

"Beyond coding, I enjoy learning new technologies, exploring innovative ideas, and working on personal projects. I'm always looking for opportunities to develop my skills and gain experience in the tech industry.",
  ],
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  demo: string;
  github: string;
};

export const projects: Project[] = [
  {
    title: "IoT Temperature Monitoring Dashboard",
    description:
      "Development of a web-based monitoring dashboard displaying simulated temperature measurements and their timestamped history through a REST API.",
    tags: ["Next.js", "React", "TypeScript", "REST API", "Render"],
    image: "/projects/iot-dashboard.png",
    demo: "https://dashbord-iot.onrender.com",
    github: "https://github.com/yasmineayed96/dashbord-iot",
  },
  {
    title: "Hotel Network Infrastructure",
    description:
      "Design and configuration of a multi-floor hotel network using VLAN segmentation, DHCP, SSH, IPv4, routing and switching.",
    tags: [
      "Cisco Packet Tracer",
      "VLAN",
      "DHCP",
      "SSH",
      "IPv4",
    ],
    image: "/projects/hotel-network.png",
    demo: "",
    github: "https://github.com/yasmineayed96/Hotel-Managment-Network",
  },
  {
    title: "Pottery E-commerce Platform",
    description:
      "Academic team project involving front-end development with HTML, CSS and JavaScript, requirements analysis using an Agile approach, and full-stack integration with PHP and MySQL, including web security aspects.",
    tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Agile"],
    image: "/projects/potter.png",
    demo: "https://blissful-shop-api.lovable.app/#collections",
    github: "https://blissful-shop-api.lovable.app/#collections",
  },
];
export type Skill = { name: string; Icon: IconType };

export const skills: Skill[] = [
  { name: "C", Icon: SiC },
  { name: "C++", Icon: SiCplusplus },
  { name: "Python", Icon: SiPython },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "HTML5", Icon: SiHtml5 },
  { name: "CSS3", Icon: SiCss },
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "Arduino", Icon: SiArduino },
  { name: "Raspberry Pi", Icon: SiRaspberrypi },
  { name: "MQTT", Icon: SiMqtt },
 { name: "Cisco", Icon: SiCisco },
  { name: "GitHub", Icon: SiGithub },
  { name: "Docker", Icon: SiDocker },
];

export const socials = [
  { name: "GitHub", href: "https://github.com/yasmineayed96", Icon: FiGithub },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/yasmine-ayed-987a5732a/", Icon: FiLinkedin },
  { name: "Twitter", href: "https://twitter.com/your-username", Icon: FiTwitter },
  { name: "Email", href: "mailto:ayedyasmine158@gmail.com", Icon: FiMail },
];

export const nav = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
