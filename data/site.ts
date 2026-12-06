export const me = {
  name:"Kiran Yadav", role:"Associate Software Lead", sub:"Full Stack Developer | Creative Technologist",
  tagline:"I build scalable digital products, interactive web experiences and AI-powered solutions.",
  company:"Moshi Moshi", location:"Bengaluru, India", available:true,
  yearsExperience:5, // TODO: set your verified value
  linkedin:process.env.NEXT_PUBLIC_LINKEDIN||"#", github:process.env.NEXT_PUBLIC_GITHUB||"#", email:process.env.NEXT_PUBLIC_EMAIL||"hello@example.com",
  speech:["Hey! Welcome to Kiran's portfolio.","I'm a full-stack developer who loves building scalable products.","I've worked on automation platforms, e-commerce products, financial applications and large-scale news platforms.","I also work with AI, LLM integrations and AI agents.","Want to explore my projects?"],
  intro:["I'm Kiran Yadav, a software engineer and technology enthusiast passionate about building digital products from idea to production.","I enjoy working across frontend, backend, mobile applications, cloud infrastructure and AI integrations.","I believe in taking complete ownership of products, from architecture and development to deployment and optimization."],
  facts:{ "Current position":"Associate Software Lead — architecture, development, team coordination, client communication, reviews, testing and delivery.",
    "Education":"Bachelor of Engineering – Computer Science, BMS Institute of Technology and Management.",
    "Experience":"Full-stack development, technical leadership, product development and AI integration." } as Record<string,string>,
  badges:["React","Next.js","Node.js","React Native","AWS","LLMs"],
};
export const nav=["Home","About","Skills","Experience","Projects","AI & Innovation","Contact"];
export const navIds=["home","about","skills","journey","projects","ai","contact"];
export const cats:Record<string,{label:string;color:string;blurb:string}>={
  Frontend:{label:"Frontend",color:"#c6ff1a",blurb:"Used to build the interfaces of web products."},
  Backend:{label:"Backend",color:"#8b3dff",blurb:"Used for APIs, data and services behind products."},
  Mobile:{label:"Mobile",color:"#38e8ff",blurb:"Used for mobile apps shipped alongside web products."},
  Cloud:{label:"Cloud & DevOps",color:"#ff9d2e",blurb:"Used for hosting, delivery and deployment."},
  AI:{label:"AI & Automation",color:"#ff3d9a",blurb:"Used for AI features and workflow automation."},
  Integrations:{label:"Integrations",color:"#f5f5f5",blurb:"Used to connect payments and third-party services."},
};
const s=(c:string,l:string[])=>l.map(n=>({name:n,cat:c}));
export const skills=[
 ...s("Frontend",["React.js","Next.js","JavaScript","TypeScript","HTML5","CSS3","Tailwind CSS","Redux"]),
 ...s("Backend",["Node.js","Express.js","REST APIs","MongoDB","Firebase","Redis","RabbitMQ"]),
 ...s("Mobile",["React Native","Expo","Android","iOS"]),
 ...s("Cloud",["AWS","EC2","S3","CloudFront","Docker","CI/CD"]),
 ...s("AI",["LLMs","AI Agents","RAG","AI Chatbots","Sarvam AI","Workflow Automation","API Integrations"]),
 ...s("Integrations",["Razorpay","Stripe","Third-party APIs","Postman"]),
].map((x,i)=>({...x,n:i+1,sym:x.name.replace(/[^A-Za-z]/g,"").slice(0,2).replace(/^./,c=>c.toUpperCase())}));
export const journey=[
 {year:"2021",title:"Graduation",text:"Bachelor of Engineering in Computer Science, BMS Institute of Technology and Management."},
 {year:"2023",title:"Fincurious",text:"Senior Developer / full-stack development. Gamified financial learning platform, financial courses, admin portal and payment integrations."},
 {year:"2025",title:"Moshi Moshi",text:"Joined as Full Stack / Senior Developer. Client and internal products, mobile apps, web apps and backend systems."},
 {year:"2026",title:"Associate Software Lead",text:"Leadership role: architecture, development, team coordination, client communication, reviews, testing and delivery."},
]; // Replace years with exact verified dates from your resume.
export type P={name:string;cat:string;type:string;desc:string;role?:string;status?:string;url?:string;featured?:boolean};
export const filters=["All","Web Applications","Mobile Apps","E-commerce","Fintech","Corporate Websites","Automation"];
export const projects:P[]=[
 {name:"Vijayavani",cat:"Web Applications",type:"News / Media",featured:true,desc:"A Kannada digital news platform with more than 1 crore monthly views.",role:"End-to-end development and ownership across website, mobile app, backend, administration, integrations and performance improvements."},
 {name:"Wyzebulb",cat:"Automation",type:"Workflow Automation Platform",featured:true,desc:"Connects applications and automates repetitive business workflows, in the space of Zapier, Make and Pabbly.",role:"Full-stack development and automation integrations."},
 {name:"Finclab / Fincurious",cat:"Fintech",type:"Fintech / EdTech",featured:true,desc:"A gamified financial learning platform with structured courses and interactive learning.",role:"Application development, backend, Firebase, payment gateway and admin functionality."},
 {name:"ISMA",cat:"Corporate Websites",type:"Corporate Website",desc:"Website for the Indian Sugar Mills Association.",url:"https://ismaindia.org/"},
 {name:"Covalence Digital",cat:"Corporate Websites",type:"Corporate Website",desc:"Corporate website.",url:"https://covalensedigital.com/"},
 {name:"Constl",cat:"Corporate Websites",type:"Corporate / Creative Development",desc:"A website with GSAP-powered animations and interactive experiences.",url:"https://www.constl.com/"},
 {name:"LECS",cat:"Corporate Websites",type:"Corporate Website",desc:"Corporate website.",url:"https://www.lecsindia.com/"},
 {name:"CGL",cat:"Corporate Websites",type:"Shipping / Logistics",desc:"Shipping and logistics website.",url:"https://cglindia.net/"},
 {name:"Kuku",cat:"E-commerce",type:"E-commerce",desc:"Dubai-based e-commerce website and mobile application."},
 {name:"Vardhaman",cat:"Mobile Apps",type:"E-commerce",desc:"E-commerce mobile application."},
 {name:"ICCS",cat:"Corporate Websites",type:"Corporate / Digital Services",desc:"Digital services website.",url:"https://iccsdigx.com/"},
 {name:"Zaggle",cat:"Fintech",type:"Fintech",desc:"Fintech website.",url:"https://www.zaggle.in/"},
 {name:"Frozen Fun",cat:"E-commerce",type:"E-commerce",desc:"E-commerce platform with payment gateway and SMS integrations."},
 {name:"The Nirmal Collection",cat:"E-commerce",type:"E-commerce",desc:"E-commerce build.",status:"Ongoing"},
 {name:"Emmvee",cat:"Corporate Websites",type:"Solar Energy",desc:"Website for a solar products and energy solutions company.",url:"https://emmveepv.com/"},
 {name:"Tiare",cat:"Fintech",type:"Stock Market / Finance",desc:"Stock market and finance product.",status:"Ongoing"},
 {name:"Indiabulls Securities",cat:"Fintech",type:"Stock Market / Finance",desc:"Securities website.",url:"https://www.indiabullssecurities.com/"},
 {name:"Other projects",cat:"Web Applications",type:"Various",desc:"Aarde, Kanakapura and additional client projects."},
];
export const ai=[
 {t:"AI chatbot — Moshi Moshi",d:"Built an AI chatbot for the company website that answers visitor questions based on company services and information."},
 {t:"Sarvam AI — real estate",d:"Integrated Sarvam AI voice capabilities into real estate workflows."},
 {t:"LLM integration",d:"Working with large language models and integrating AI into real-world applications."},
 {t:"AI agents",d:"Exploring and implementing AI agents to automate tasks and workflows (ongoing)."},
 {t:"RAG",d:"Working with retrieval-augmented generation and knowledge-based AI systems (ongoing)."},
];
