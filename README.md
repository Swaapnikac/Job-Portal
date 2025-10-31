# React Job Portal – Material UI | Axios | Node Integration

A dynamic and responsive job portal built with **React**, **Material UI**, and **Axios**, integrated with a **Node.js backend** for authentication and data management. The application enables job seekers to explore listings, view company profiles, and manage sessions securely with a polished, modern UI.

---

##  Project Overview

This project demonstrates full-stack integration between a React frontend and a Node.js backend, focusing on RESTful design, user session management, and responsive UI development. It simulates a professional job platform with interactive pages, dynamic rendering, and secure authentication.

### **Key Highlights**
- Login authentication using stored credentials (no sign-up)
- Multi-page navigation using `react-router-dom`
- Dynamic rendering of job listings using frontend data
- Company showcase fetching images from the backend
- Consistent Material UI design across all pages

---

##  Tech Stack

**Frontend:** React.js, Axios, React Router, Material UI (or Bootstrap/CSS)  
**Backend:** Node.js (REST API hierarchy – server.js, router.js, controller.js, service.js, model.js)  
**Version Control:** Git + GitHub

---

##  Features

###  Login & Session Management
- Simple login page connected to backend via Axios.
- Validates stored usernames and passwords.
- Implements session handling with secure logout.
- Manual credential verification (no sign-up required).

###  Job Portal Pages
The portal includes **five main pages**, each built as a separate React component:
1. **Home** – Landing page with an overview of the portal.
2. **About** – Highlights the purpose and structure of the project.
3. **Job Listings** – Displays jobs dynamically from a `jobPosts` array using React’s `map()` function.
4. **Company Showcase** – Displays a gallery of company images fetched from the backend.
5. **Contact** – Provides static or optional form-based contact details.

###  Material UI Integration
- Consistent, responsive design using Material UI components such as AppBar, Button, Card, and Typography.
- Cards dynamically generated using `map()` to list jobs and company details.
- Ensures a professional and accessible user experience.

---

##  Functionality Summary

| **Feature** | **Description** |
|--------------|----------------|
| **Login Page** | Authenticates users using stored credentials via Axios and backend APIs. |
| **Session Management** | Maintains user sessions and provides secure logout functionality. |
| **Routing** | Enables smooth navigation between pages using React Router. |
| **Dynamic Rendering** | Job listings dynamically rendered using React’s `map()` from `jobPosts` array. |
| **Material UI Design** | Uniform design with responsive components like Cards, AppBar, and Typography. |
| **Backend Integration** | Fetches company images and validates credentials via REST APIs. |
| **Data Handling** | Frontend job data maintained as objects; backend manages image and user data. |
| **Error Handling** | Axios integrated with error management for failed requests. |
| **Scalability** | REST architecture and modular file structure for future expansion. |
| **Version Control** | Clean GitHub repo with `.gitignore` excluding node_modules, build files, and logs. |

---

##  Future Enhancements

- Add **Sign-Up** and **Profile Management** modules  
- Fetch **user-specific company images** from backend  
- Integrate with **real databases** (MongoDB/MySQL)  
- Add **job search, filter, and sort** functionalities  
- Implement **role-based dashboards** for admin and job seekers  

---

##  Version Control

All code maintained under version control with `.gitignore` excluding:
- `node_modules`
- `build/`
- `.env`
- Temporary log/cache files

---

## Author

**Cherukuru Swaapnika Chowdary**
https://www.linkedin.com/in/swaapnika-cherukuru-926990228/

##  Sample Job Data

```javascript
const jobPosts = [
  {
    id: 1,
    title: 'Full Stack Developer',
    description: 'Join our dynamic team to work on cutting-edge technologies. Develop and maintain sophisticated web applications for our diverse client base.',
    lastUpdated: 'Last updated 2 days ago',
    applyLink: 'https://example.com/apply/full-stack-developer',
  },
  {
    id: 2,
    title: 'Digital Marketing Specialist',
    description: 'Elevate our digital marketing strategies to promote our innovative products. Proficiency in SEO, SEM, and social media marketing is highly valued.',
    lastUpdated: 'Last updated 1 day ago',
    applyLink: 'https://example.com/apply/digital-marketing-specialist',
  },
  {
    id: 3,
    title: 'UX/UI Designer',
    description: 'Shape engaging user experiences and create visually captivating designs. Work alongside cross-functional teams to turn ideas into reality.',
    lastUpdated: 'Last updated 4 hours ago',
    applyLink: 'https://example.com/apply/ux-ui-designer',
  },
  {
    id: 4,
    title: 'Data Scientist',
    description: 'Leverage advanced analytics and machine learning to uncover insights from vast data sets. Proficiency with Python and R is a must.',
    lastUpdated: 'Last updated 3 days ago',
    applyLink: 'https://example.com/apply/data-scientist',
  },
  {
    id: 5,
    title: 'Customer Support Representative',
    description: 'Deliver unparalleled customer service and support. Exceptional communication skills and a knack for solving problems are key.',
    lastUpdated: 'Last updated 6 hours ago',
    applyLink: 'https://example.com/apply/customer-support-representative',
  },
  {
    id: 6,
    title: 'Project Manager',
    description: 'Guide and coordinate project teams to ensure timely delivery of milestones and goals.',
    lastUpdated: 'Last updated 1 day ago',
    applyLink: 'https://example.com/apply/project-manager',
  },
];
