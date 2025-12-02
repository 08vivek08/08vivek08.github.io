export const portfolioData = {
  name: "Vivekanand",
  role: "Software Engineer",
  email: "08vivek08@gmail.com",
  phone: "+91 8383827036",
  location: "India",
  about: "Software engineer with 3+ years of experience in scalable system design, microservices, and cloud-native applications. Proficient in Spring Boot, Kafka, Redis, Docker, and AWS; strong emphasis on performance and fault tolerance. Solved 700+ LeetCode problems and interned at Amazon, demonstrating strong DSA and real-world engineering skills. Known for end-to-end ownership, self-driven execution, and the ability to contribute effectively in both startup and enterprise environments.",
  skills: {
    "Core Skills": ["Data Structures and Algorithms", "Database", "OOPs", "Design Patterns", "System Design"],
    "Back-end Development": ["Spring Framework", "Spring Boot", "Junit", "NodeJS", "ExpressJS", "Django", "Flask"],
    "Front-end Development": ["HTML", "CSS", "ReactJS"],
    "Tools": ["SQL", "NoSQL", "Docker", "Kafka", "Git", "Jenkins", "gRPC", "AWS"],
    "Languages": ["C", "C++", "Python", "Java", "JavaScript"]
  },
  experience: [
    {
      company: "Ciena",
      role: "Software Engineer 1B",
      duration: "Jul 2022 - Present",
      location: "Gurgaon, India",
      description: [
        "Pub-Sub architecture: Designed and implemented a pub-sub architecture to enable seamless data transfer from secondary (non-lead) to primary (lead) housing in the multi-housing WaveRouter, increasing data reliability by 25%.",
        "Finite State Machine with gRPC & Redis: Engineered a data-driven finite state machine for WaveRouter, utilizing gRPC for efficient communication and Redis for state management, reducing latency by 15%.",
        "GUI Simulator Development: Built a REST API-powered GUI simulator to test the data-driven finite state machine, accelerating testing processes by 30%.",
        "Alarm System for Fan modules: Developed an alarm system for fan modules in WaveRouter and Mini-WaveRouter, leading to a 20% reduction in fan-related incidents and improved system reliability.",
        "Tools and Technologies: C, C++, Python, Java, JavaScript, Spring-Boot, Redis, gRPC, Docker, jenkins, Linux."
      ]
    },
    {
      company: "Amazon",
      role: "Software Development Engineer Intern",
      duration: "Feb 2022 - Jun 2022",
      location: "Bengaluru, India",
      description: [
        "QR Ordering Service Development: Created a production-ready QR ordering system for Amazon Pay, streamlining merchant QR kit orders and reducing order processing time by 20%.",
        "Cloud Integration: Integrated AWS services (SQS, SNS, Lambda, Step Functions) to deliver scalable and efficient solutions, handling 50% more requests seamlessly.",
        "Design Adherence: Delivered intricate software features with exacting adherence to comprehensive design documentation, ensuring high-quality implementation while minimizing post-deployment issues through stringent quality control measures, resulting in over 30% fewer defects.",
        "Tools and Technologies: Java, Spring-Boot, TypeScript, JUnit, AWS."
      ]
    }
  ],
  education: [
    {
      institution: "Maharaja Agrasen Institute Of Technology",
      degree: "Bachelor of Technology - Information Technology",
      duration: "August 2018 - June 2022",
      score: "CGPA: 8.5"
    },
    {
      institution: "Jawahar Navodaya Vidyalaya, Mungeshpur",
      degree: "Senior Secondary Education",
      duration: "Apr 2016 - Mar 2017",
      score: "12th Percentage: 88.2%"
    }
  ],
  projects: [
    {
      title: "Ecommerce Website",
      description: [
        "Microservices Architecture: Implemented a scalable microservices architecture with dedicated services for Product, Order, Inventory, Notification, and API Gateway, enabling modular development, deployment, and maintenance.",
        "Synchronous Communication: Established synchronous communication between Order and Inventory services using OpenFeign, later migrated to HttpServiceProxyFactory and @GetExchange from Spring Boot 3 for enhanced performance and extensibility.",
        "API Gateway: Configured Spring Cloud Gateway to centralize routing, load balancing, and authentication processes. Enhanced security by integrating Keycloak for role-based access control.",
        "Fault Tolerance and Resilience: Utilized Resilience4j-based Circuit Breakers to safeguard services from cascading failures, ensuring high availability during partial outages.",
        "Event-Driven Architecture with Kafka: Used Apache Kafka with Spring-Kafka to handle asynchronous messaging for notifications. Leveraged Avro Schema for efficient serialization and schema evolution management, ensuring compatibility between producers and consumers."
      ],
      technologies: ["Spring-Boot-3", "Kafka", "MongoDB", "MySQL", "Docker", "Microservices"],
      link: "https://github.com/08vivek08/shopping-app"
    }
  ],
  social: {
    linkedin: "https://linkedin.com/in/08vivek08",
    github: "https://github.com/08vivek08",
    leetcode: "https://leetcode.com/u/08vivek08",
    codechef: "https://codechef.com/users/vivek0808",
    codeforces: "https://codeforces.com/profile/thinkinlog"
  }
};
