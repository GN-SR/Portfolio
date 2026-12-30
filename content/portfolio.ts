export const hero = {
 name: "Guna Swaroop", greeting: "Hi, I'm Guna", title: "A Software Developer,",
 description: "I develop user interfaces and web applications.",
 role: "Associate Analyst (Salesforce Developer) at Deloitte",
}
export const navigation = [["About","about"],["Experience","experience"],["Work","work"],["Contact","contact"]] as const
export const employment = [
 {title:"Associate Analyst (Salesforce Developer)",date:"January 2026 – Present",detail:"Full-time",
  points: [
    "Continued contributing to the Salesforce Health Cloud project following my internship.",
    "Developed and maintained Apex classes and corresponding test classes.",
    "Worked with Lightning Web Components (LWC), Salesforce Flows and OmniStudio.",
    "Addressed code-quality issues and contributed to ongoing application enhancements.",
  ]},
 {title:"Intern",date:"June 2025 – January 2026",detail:"7 months",
  points: [
    "Completed a Salesforce development bootcamp.",
    "Implemented an Employee Leave Management System using Salesforce.",
    "Gained hands-on project experience with OmniStudio DataRaptors and OmniScripts.",
  ]},
]
export const pharmacy = {
 name:"SJ Medicals — Pharmacy Inventory Management",
 status:"In development",
 description:"A personal application designed to simplify inventory management for my father's pharmacy.",
 scope:["Inventory quantity tracking","Low-stock and out-of-stock tracking","Wholesaler management","Replenishment order lists","Multi-device data synchronization"],
 tags: ["InventoryManagement", "StockTracking", "WholesalerManagement", "OrderManagement"],
 rows:[["Sample item A",42,"In stock"],["Sample item B",6,"Low stock"],["Sample item C",0,"Out of stock"]]
} as const
export const socialSubtitle = "Click on social media icons to check out.."
export const email = "gnsr1607@gmail.com"
export const basal = [
	{
		title: "Full Stack Developer Intern",
		company_name: "Basal Analytics",
		icon: "/company/Basal.webp",
		iconBg: "#FFFFFF",
		date: "Sep 2024 -  Dec 2024",
		points: [
			"Real-Time Development: Built a product classification and inventory management system using Flask and SQLite3.",
			"Seamless Integration: Ensured smooth frontend-backend interaction for an intuitive user experience.",
			"Efficient Database Management: Implemented real-time inventory tracking and updates to enhance operational efficiency.",
			"Hands-on Experience: Strengthened full-stack development skills by working on a practical, real-world project."
		],
	},
] as const
export const profiles = [
	{
		id: 1,
		testimonial:
			"Check out my LinkedIn profile for more information about my experience and skills.",
		name: "Guna Swaroop",
		image: "/socialmedia/linkedin.svg",
		link: "https://www.linkedin.com/in/guna-swaroop/",
	},
	{
		id: 2,
		testimonial:
			"Also do check out my Github Profile where I have shared all my Projects.",
		name: "Guna Swaroop ",
		image: "/tech/github.webp",
		link: "https://github.com/GN-SR",
	},
] as const
export const overview = "I currently work as an Associate Analyst (Salesforce Developer) at Deloitte. Java Developer with a passion for building efficient and interactive applications. Proficient in Java, Python, Flask, and SQL, with experience in full-stack development and object-oriented programming. Skilled in developing real-time systems and intuitive user interfaces. Eager to contribute to innovative projects and enhance software solutions."
export const roles = [
  [
    "Java Developer",
    "/java.webp"
  ],
  [
    "Full Stack Web Developer",
    "/web.webp"
  ],
  [
    "Software Engineer",
    "/creator.webp"
  ],
  [
    "Cybersecurity Enthusiast",
    "/cyber.webp"
  ]
] as const
export const skills = [
  {
    "label": "Salesforce",
    "items": [
      {
        "name": "Salesforce",
        "icon": "/tech/salesforce.svg"
      },
      {
        "name": "Apex",
        "icon": "/tech/apex.svg"
      },
      {
        "name": "SOQL",
        "icon": "/tech/soql.svg"
      },
      {
        "name": "OmniStudio",
        "icon": "/tech/omnistudio.svg"
      }
    ]
  },
  {
    "label": "Languages",
    "items": [
      {
        "name": "Java",
        "icon": "/tech/java.webp"
      },
      {
        "name": "Python",
        "icon": "/tech/python.webp"
      },
      {
        "name": "JavaScript",
        "icon": "/tech/javascript.webp"
      },
      {
        "name": "SQL",
        "icon": "/tech/sql.webp"
      },
      {
        "name": "HTML",
        "icon": "/tech/html.webp"
      },
      {
        "name": "CSS",
        "icon": "/tech/css.webp"
      }
    ]
  },
  {
    "label": "Frameworks",
    "items": [
      {
        "name": "React",
        "icon": "/tech/reactjs.webp"
      },
      {
        "name": "Next JS",
        "icon": "/tech/nextjs.svg"
      },
      {
        "name": "Tailwind",
        "icon": "/tech/tailwind.webp"
      },
      {
        "name": "Flask",
        "icon": "/tech/flask.webp"
      }
    ]
  },
  {
    "label": "Tools and platforms",
    "items": [
      {
        "name": "Git",
        "icon": "/tech/git.webp"
      },
      {
        "name": "Docker",
        "icon": "/tech/docker.webp"
      },
      {
        "name": "Android",
        "icon": "/tech/android.webp"
      }
    ]
  }
] as const
export const intro = "The following projects highlight my skills and experience through real-world applications. Each project includes a brief description, with links to the code repositories where available. These projects demonstrate my ability to solve complex problems, work with various technologies, and build efficient software solutions."
export const projects = [
  {
    "name": "Iris Virtual Assistant",
    "description": "A voice-activated virtual assistant built with Python, capable of recognizing commands, responding via text-to-speech, and automating tasks. Utilizes SpeechRecognition and pyttsx3 for seamless interaction.",
    "tags": [
      "Python",
      "Java Script"
    ],
    "image": "/projectimg/Iris.webp",
    "url": "https://github.com/GN-SR/Iris"
  },
  {
    "name": "Java Chess Game",
    "description": "A functional chess game built in Java with core mechanics like piece movement and checkmate detection. Designed using Java Swing for an interactive and smooth user experience.",
    "tags": [
      "Java",
      "Swing",
      "OOP"
    ],
    "image": "/projectimg/Chess.webp",
    "url": "https://github.com/GN-SR/JavaChessGame"
  },
  {
    "name": "Flappy Bird Game",
    "description": "A Java-based Flappy Bird game where players navigate a bird through pipes to achieve the highest score. Showcases real-time rendering, user input handling, and collision detection.",
    "tags": [
      "Java",
      "Game-development"
    ],
    "image": "/projectimg/Flappybird.webp",
    "url": "https://github.com/GN-SR/FlappyBird"
  },
  {
    "name": "Computer Vision",
    "description": "A project utilizing OpenCV and deep learning for image processing, object detection, and real-time analysis. Designed to solve automation challenges and enhance visual data interpretation.",
    "tags": [
      "Python",
      "SQL",
      "Open-CV",
      "HTML"
    ],
    "image": "/projectimg/ComputerVision.webp",
    "url": "https://github.com/Dhanush0000/Computer_vision"
  },
  {
    "name": "Weather App",
    "description": "A Java-based application that fetches real-time weather data using the OpenWeatherMap API. Features a Swing-based GUI for an interactive and user-friendly experience.",
    "tags": [
      "Java",
      "API",
      "GUI"
    ],
    "image": "/projectimg/weather.webp",
    "url": "https://github.com/GN-SR/WeatherApp"
  },
  {
    "name": "Note Pad",
    "description": "Text editor built with Java, with essential functions like opening, editing, saving, and formatting text. Designed with a simple and user-friendly interface. Demonstrates GUI development and file handling.",
    "tags": [
      "Java",
      "Swing",
      "GUI",
      "File-handling"
    ],
    "image": "/projectimg/Notepad.webp",
    "url": null
  }
] as const
