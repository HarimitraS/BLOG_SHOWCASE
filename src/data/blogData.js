export const blogPosts = [
  {
    id: 1,
    title: "Getting Started with React",
    excerpt: "Learn the basics of React and build your first application",
    content: "React is a popular JavaScript library for building user interfaces. It allows you to create reusable UI components and efficiently update and render them when your data changes. In this post, we'll explore the fundamentals of React and build a simple application.",
    author: "John Doe",
    date: "2024-01-15",
    image: "/images/coding pic.jpg",
    tags: ["React", "JavaScript", "Frontend"]
  },
  {
    id: 2,
    title: "Mastering Tailwind CSS",
    excerpt: "Discover the power of utility-first CSS framework",
    content: "Tailwind CSS is a utility-first CSS framework that provides low-level utility classes to build custom designs without ever leaving your HTML. It's highly customizable and allows you to build complex designs quickly.",
    author: "Jane Smith",
    date: "2024-01-20",
    image: "/images/css.jpg",
    tags: ["CSS", "Tailwind", "Design"]
  },
  {
    id: 3,
    title: "React Router Best Practices",
    excerpt: "Learn how to implement routing in your React applications",
    content: "React Router is the standard routing library for React. It enables navigation between views of different components in a React application, allows changing the browser URL, and keeps the UI in sync with the URL.",
    author: "Mike Johnson",
    date: "2024-01-25",
    image: "/images/dash and ana.jpg",
    tags: ["React", "Routing", "SPA"]
  },
  {
    id: 4,
    title: "State Management in React",
    excerpt: "Exploring different state management solutions",
    content: "State management is crucial for React applications. From useState and useContext to Redux and Zustand, there are many ways to manage state. This post compares different approaches and helps you choose the right one.",
    author: "Sarah Wilson",
    date: "2024-02-01",
    image: "/images/weather.jpg",
    tags: ["React", "State", "Redux"]
  },
  {
    id: 5,
    title: "Building Responsive UIs",
    excerpt: "Create beautiful responsive designs with modern CSS",
    content: "Responsive design ensures that your web applications look great on all devices. Learn how to use modern CSS features like Flexbox, Grid, and media queries to create responsive layouts that adapt to different screen sizes.",
    author: "David Brown",
    date: "2024-02-10",
    image: "/images/css.jpg",
    tags: ["CSS", "Responsive", "Design"]
  }
];

export const getBlogPostById = (id) => {
  return blogPosts.find(post => post.id === parseInt(id));
};

export const getBlogPostsByTag = (tag) => {
  return blogPosts.filter(post => post.tags.includes(tag));
};
