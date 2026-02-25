# AI Company Website

A modern, futuristic company landing page for an AI-focused company built with React and Vite. Features a sleek dark theme with electric blue and purple gradients.

## Features

- **Hero Section**: Bold AI-themed headline with animated gradient orbs
- **Services**: 4 AI service cards (Machine Learning, Computer Vision, NLP, AI Consulting)
- **About**: Company mission with animated neural network visualization
- **Contact**: Simple contact form with company details
- **Footer**: Complete footer with links and copyright
- **Responsive Design**: Mobile-friendly layout
- **Dark Theme**: Modern dark theme with electric blue/purple gradients

## Tech Stack

- **React 18**: UI framework
- **Vite**: Build tool for fast development
- **CSS**: Plain CSS files for styling
- **Docker**: Multi-stage build with nginx
- **Nginx**: Production web server

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn
- Docker (optional, for containerized deployment)

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to `http://localhost:5173`

### Build for Production

Build the optimized production bundle:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

## Docker Deployment

### Build and Run with Docker

Build the Docker image:
```bash
docker build -t ai-company-website .
```

Run the container:
```bash
docker run -p 3000:80 ai-company-website
```

Visit `http://localhost:3000`

### Using Docker Compose

Build and start the container:
```bash
docker-compose up -d
```

Stop the container:
```bash
docker-compose down
```

## Project Structure

```
company-site2/
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── Hero.css
│   │   ├── Services.jsx
│   │   ├── Services.css
│   │   ├── About.jsx
│   │   ├── About.css
│   │   ├── Contact.jsx
│   │   ├── Contact.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── package.json
└── README.md
```

## Customization

### Colors

The gradient colors can be customized in each component's CSS file:
- Primary blue: `#00d4ff`
- Primary purple: `#7b2ff7`
- Accent pink: `#f107ff`

### Content

Update the content in each component:
- `Hero.jsx`: Main headline and CTA text
- `Services.jsx`: Service offerings and descriptions
- `About.jsx`: Company mission and statistics
- `Contact.jsx`: Contact information and form fields
- `Footer.jsx`: Footer links and company info

## Performance

- Multi-stage Docker build for optimized production image
- Nginx with gzip compression enabled
- Static asset caching
- CSS animations using GPU-accelerated transforms

## License

MIT License - feel free to use this template for your projects!

## Support

For issues or questions, please open an issue in the repository.
