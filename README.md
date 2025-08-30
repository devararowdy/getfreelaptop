# Government Free Laptop Program - Website Clone

This is a responsive clone of the government free laptop program website. The design mimics a Facebook post format to create an engaging user experience.

## Features

- 🎨 **Pixel-perfect Facebook-style design**
- 📱 **Fully responsive** - works on all devices (mobile, tablet, desktop)
- ⚡ **Interactive elements** - buttons, reactions, and form submissions
- 🎯 **Smooth animations** - hover effects and transitions
- 🔗 **Social media integration** - like, comment, and share functionality
- 📝 **Application form** - modal popup for laptop applications

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Interactive functionality
- **Vite** - Build tool and development server
- **Google Fonts** - Roboto font family

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd cone
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Project Structure

```
cone/
├── public/
│   └── favicon.ico
├── src/
│   ├── main.js       # Main JavaScript file
│   └── style.css     # Styles
├── index.html        # Main HTML file
├── package.json      # Dependencies and scripts
└── README.md         # This file
```

## Features Breakdown

### Responsive Design
- Mobile-first approach
- Breakpoints for tablets and desktops
- Flexible layouts using CSS Grid and Flexbox

### Interactive Elements
- **Continue Button**: Opens application form modal
- **Like Button**: Toggle like state with visual feedback
- **Comment Actions**: Interactive comment engagement
- **Share Button**: Social sharing functionality

### Animations
- Smooth transitions on hover
- Fade-in animations for comments
- Pulse animation for the continue button
- Scale animations for button interactions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized images and assets
- Minimal JavaScript bundle
- Efficient CSS with no unused styles
- Fast loading times

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test on multiple devices
5. Submit a pull request

## License

This project is for educational purposes only.

## Deployment

To deploy the website:

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to your hosting service

## Notes

- This is a clone for demonstration purposes
- Images are referenced from external sources
- In production, replace placeholder favicon with actual icon
- Consider implementing proper backend for form submissions
