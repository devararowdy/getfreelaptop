# Project Title: Get Laptop

## Overview
This project is a responsive clone of a promotional webpage for free government laptops. It is built using HTML, CSS, and JavaScript, ensuring compatibility across all devices while maintaining the original design and functionality.

## Project Structure
```
getlaptop
├── src
│   ├── index.html          # Main HTML document
│   ├── main.js             # Main JavaScript logic
│   ├── styles              # CSS styles directory
│   │   └── main.css        # Main CSS file
│   ├── components          # JavaScript components directory
│   │   ├── post.js         # Handles individual post rendering
│   │   └── modal.js        # Manages modal functionality
│   └── data                # Sample data directory
│       └── sample.json     # Sample data for posts
├── package.json            # NPM configuration file
├── vite.config.js          # Vite configuration settings
├── .gitignore              # Git ignore file
└── README.md               # Project documentation
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd getlaptop
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Development
To start the development server, run:
```
npm run dev
```
This will launch the application in your default web browser.

## Build
To create a production build of the project, run:
```
npm run build
```
The built files will be located in the `dist` directory.

## Deployment
To deploy the project on Cloudflare Pages:
1. Create a Cloudflare account and log in.
2. Create a new project in the Cloudflare Pages dashboard.
3. Connect your GitHub repository.
4. Set the build command to `npm run build` and the output directory to `dist`.
5. Click "Deploy" to publish your site.

## Accessing the Site
Once deployed, your site will be accessible at `getlaptop.pages.dev`.

## License
This project is licensed under the MIT License.