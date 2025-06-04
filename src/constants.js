// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import flyerinn from './assets/company_logo/flyerinn.png';
import sdtech from './assets/company_logo/sdtech.png';
// import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import aktu from './assets/education_logo/aktu.png';
import sbte from './assets/education_logo/sbte.png';
import cbse from './assets/education_logo/cbse.webp';
import ducat from './assets/education_logo/duccat.png';

// Project Section Logo's
import sportify from './assets/work_logo/sportify.jpg';
import realestate from './assets/work_logo/realestate.jpg';
import school from './assets/work_logo/school.jpg';
import TShirt from './assets/work_logo/TShirt.jpg';
import Resturent from './assets/work_logo/Resturent.jpg';
import Makeup from './assets/work_logo/Makeup.jpg';



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: flyerinn,
      role: "Frontend Developer",
      company: "Flyer-Inn",
      date: "jan 2024 - jan 2025",
      desc: "Developed dynamic and scalable web applications using the React js , handling both frontend  development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "TypeScript",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        "Redux",
        " Next Js",
      ],
    },
    {
      id: 1,
      img: sdtech,
      role: "Frontend Engineer (Intern)",
      company: "Sd tech solution",
      date: "July 2023 - Dec 2023",
      desc: "Contributed to innovative projects as a Fullstack Engineer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
    // {
    //   id: 2,
    //   img: newtonschoolLogo,
    //   role: "Frontend Intern",
    //   company: "Newton School",
    //   date: "September 2021 - August 2022",
    //   desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
    //   skills: [
    //     "HTML",
    //     "CSS",
    //     "Javascript",
    //     "Bootstrap",
    //     "Figma",
    //     "Material UI",
    //   ],
    // },
  ];
  
  export const education = [
    {
      id: 0,
      img: aktu,
      school: "Dr. A. P. J. Abdul Kalam Technical University",
      date: "Sept 2022 - May-2025",
      grade: "7.81 CGPA",
      desc: "I have completed my Master's degree (B.tech) in Computer Applications from Dr. A. P. J. Abdul Kalam Technical University. During my time at AKTU, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at GLA University has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Bachelor of Technology - B.Tech",
    },
    {
      id: 1,
      img: sbte,
      school: "State Board of Technical Education, Bihar",
      date: "Aug 2018 - Feb 2022",
      grade: "73.33%",
      desc: "I completed my Diploma  in Computer Science from SBTE. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development.",
      degree: "Diploma in  (Computer Science)",
    },
    {
      id: 2,
      img: cbse,
      school: " Central Board of Secondary Education",
      date: "Apr 2017 - Aug 2018",
      grade: "52%",
      desc: "I completed my class 10 education from Lakshya Raj Public School , Motihari, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) .",
      degree: "CBSE(X) - PCM with Computer Science",
    },
    {
      id: 3,
      img: ducat,
      school: "DUCAT:Institute for IT Training ",
      date: "june 2023 - jan  2024",
      grade: "87.5%",
      desc: "I completed my Full stack web development course in DUCAT:Institute for IT Training , where I studied full-stack web development (MERN).",
      degree: "Full-Stak web development (MERN)",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Sportify-clone",
      description:
        "A powerful and user-friendly React.js application designed to Ads-free Music., The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
      image: sportify,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/Ashishraj007/sportify-clone",
      webapp: "https://sportify-clone-xi.vercel.app/",
    },
    {
      id: 1,
      title: "Realestate",
      description:
        "A full-stack Real-E-State platform designed for booked your falt via fii the form.",
      image:realestate ,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript","Tailwind-css"],
      github: "https://github.com/Ashishraj007/real-state",
      webapp: "https://real-state-new-alpha.vercel.app/",
    },
    {
      id: 2,
      title: "T-Shirt Selling ",
      description:
        "A React-based web application that provides T-shirts based on different criteria, such as genres, user preferences, and popular trends. The intuitive design and smooth experience make it a go-to app for cloth's enthusiasts.",
      image: TShirt,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      // github: "https://github.com/codingmastr/Movie-Recommendation-App",
      webapp: "https://monkster.in/",
    },
    {
      id: 3,
      title: "School Showcase",
      description:
        "An efficient and customizable showcase of school. Built using React.js and Node.js, it provides robust validation features to help developers ensure that email inputs meet required formats and standards.",
      image: school,
      tags: ["React JS", "Node.js", "NPM", "Validation"],
      // github: "https://github.com/codingmastr/cmtk-email-validator",
      webapp: "https://spmemorialpublicschool.in/",
    },
    {
      id: 4,
      title: "Resturent",
      description:
        "A Resturent productivity designed to help users manage and remember their daily tasks. Built using JavaScript, it offers a simple interface with reminders and task notifications to keep users on track.",
      image: Resturent,
      tags: ["JavaScript", "Chrome Extension", "HTML", "CSS"],
      // github: "https://github.com/codingmastr/Task-Reminder-Tool",
      webapp: "https://dashmeshfoods.com/",
    },
    {
      id: 5,
      title: "Makeup - Digital",
      description:
        "The official website for Makeup-website. Built using HTML, CSS, and JavaScript, it features visually appealing animations and a clean design to showcase the agency's services.",
      image: Makeup,
      tags: ["HTML", "CSS", "JavaScript", "Framer Motion"],
      github: "https://github.com/Ashishraj007/Makeup-website-design",
      webapp: "https://ashishraj007.github.io/Makeup-website-design/",
    },
    // {
    //   id: 6,
    //   title: "Coding Master",
    //   description:
    //     "An ed-tech platform where users can access tech and coding-related blogs, notes, interview questions, e-books, and premium content with payment integration. Built with full-stack technologies for a seamless learning experience.",
    //   image: cmLogo,
    //   tags: ["React JS", "Node.js", "MongoDB", "Express", "Payment Integration"],
    //   github: "https://codingmasterweb.in/",
    //   webapp: "https://codingmasterweb.in/",
    // },
    // {
    //   id: 7,
    //   title: "Image Search App",
    //   description:
    //     "A React.js-based image search application that allows users to search and download high-quality images from the web. Built using external APIs to ensure a vast library of results for various queries.",
    //   image: imagesearchLogo,
    //   tags: ["React JS", "API", "Search Feature", "CSS", "Javascript"],
    //   github: "https://github.com/codingmastr/Image-Search-App",
    //   webapp: "https://imagsearch.netlify.app/",
    // },
    // {
    //   id: 8,
    //   title: "Image Background Remover",
    //   description:
    //     "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
    //   image: removebgLogo,
    //   tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
    //   github: "https://github.com/codingmastr/Image-Background-Remover",
    //   webapp: "https://removeyourbg.netlify.app/",
    // },
  ];  