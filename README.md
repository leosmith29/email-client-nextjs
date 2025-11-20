# Email Client

This is a Next.js email client application that provides a rich text editing interface and a simple navigation structure.

## Features

- Rich text editor using Draft.js
- Responsive design
- API route for handling requests

## Project Structure

```
email-client
├── pages
│   ├── _app.js          # Custom App component for global styles
│   ├── _document.js     # Custom Document structure
│   ├── index.js         # Main entry point of the application
│   └── api
│       └── hello.js     # API route example
├── components
│   ├── Header.js        # Header component for navigation
│   └── Editor.js        # Rich text editor component
├── styles
│   ├── globals.css      # Global CSS styles
│   └── Home.module.css   # CSS module for Home component
├── public
│   ├── manifest.json    # Application metadata
│   └── robots.txt       # Instructions for web crawlers
├── package.json         # npm configuration file
├── next.config.js       # Next.js configuration settings
└── jsconfig.json        # JavaScript language features configuration
```

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd email-client
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Run the development server:
   ```
   npm run dev
   ```

5. Open your browser and go to `http://localhost:3000` to see the application in action.

## Deployment

To deploy the application, run:
```
npm run build
npm run start
```

## License

This project is licensed under the MIT License.