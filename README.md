# BlogShowcase

A modern React blog showcase application built with Tailwind CSS and React Router.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Search Functionality**: Search through blog posts by title, excerpt, or content
- **Tag Filtering**: Filter blog posts by tags
- **Blog Post Details**: Detailed view for each blog post
- **Modern UI**: Clean and modern design using Tailwind CSS
- **Routing**: Client-side routing with React Router

## Technologies Used

- **React**: Frontend framework
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing tool
- **Autoprefixer**: CSS vendor prefixing

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/blog-showcase.git
   cd blog-showcase
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
blog-showcase/
├── public/
│   ├── favicon.ico
│   └── images/
├── src/
│   ├── components/
│   │   ├── Card.js
│   │   ├── Footer.js
│   │   ├── Layout.js
│   │   ├── Navbar.js
│   │   └── SearchFilter.js
│   ├── data/
│   │   └── blogData.js
│   ├── pages/
│   │   ├── Details.js
│   │   ├── Home.js
│   │   └── NotFound.js
│   ├── App.js
│   ├── index.css
│   └── index.js
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Ejects from Create React App (irreversible)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
