# Pragadeesh Muthukumar - Portfolio Website

A professional portfolio website designed for PhD applications in Robotics, Autonomous Systems, and Cyber-Physical Systems.

## 🎯 Design Features

- **Dark Futuristic Research-Lab Aesthetic**: Professional, academic-focused design
- **Cyan/Electric Blue Accents**: Modern tech color scheme
- **Responsive Design**: Optimized for all devices
- **Smooth Animations**: Subtle, professional micro-interactions
- **Clean Typography**: Inter font for maximum readability

## 📋 Sections

1. **Hero**: Name, title, tagline with prominent CTAs
2. **About**: Technical journey and core strengths
3. **Featured Projects**: MedGuide ROS, FirmHub, Armor One
4. **Skills**: Organized capability clusters
5. **Research Interests**: PhD-focused research areas
6. **Experience**: Independent R&D timeline
7. **Contact**: mailto link with social connections

## 🚀 Local Development

The frontend is already running at http://localhost:3000

To restart the frontend:
```bash
sudo supervisorctl restart frontend
```

## 📦 Deployment to Vercel

### Prerequisites
1. Install Vercel CLI: `npm install -g vercel`
2. Navigate to frontend directory: `cd /app/frontend`

### Deploy Steps
```bash
cd /app/frontend
vercel --prod
```

Follow the prompts to complete deployment.

### Environment Setup
No environment variables needed for this static portfolio.

## 📄 Resume/CV Setup

**Important**: The portfolio includes a "Download Resume/CV" button that currently points to `/public/resume.pdf`.

To add your resume:
1. Place your resume PDF in `/app/frontend/public/resume.pdf`
2. Or update the `resumeUrl` in `/app/frontend/src/data/mock.js`

## 🎨 Customization

### Update Content
Edit `/app/frontend/src/data/mock.js` to update:
- Personal information
- Projects
- Skills
- Research interests
- Experience details

### Update Design
- Colors: Modify `/app/frontend/src/index.css` CSS variables
- Layout: Edit component files in `/app/frontend/src/components/`

## 📸 Placeholder Images

Current project images are high-quality placeholders. Replace them with:
- Real project screenshots
- Demo videos
- System diagrams
- RViz visualizations (for MedGuide ROS)
- Hardware photos (for Armor One)
- Dashboard screenshots (for FirmHub)

Update image URLs in `/app/frontend/src/data/mock.js`

## 🔗 Contact Integration

The contact section uses a simple `mailto:` link:
- **Email**: pragadeshms@gmail.com
- **GitHub**: https://github.com/Sentrix-wiz
- **LinkedIn**: https://www.linkedin.com/in/pragadeesh-muthukumar

No backend or API needed - all links open in user's default applications.

## 🛠️ Tech Stack

- **Frontend**: React 19
- **Styling**: Tailwind CSS + shadcn/ui components
- **Icons**: lucide-react
- **Routing**: Single-page application (no routing needed)
- **Deployment**: Vercel-ready static site

## 📝 Notes

- All data is currently in mock.js - no backend required
- Portfolio is optimized for PhD supervisor viewing
- Research-focused, professional tone throughout
- No flashy animations - subtle, academic aesthetic
- Static site - perfect for Vercel/Netlify/GitHub Pages

## 🎓 Target Audience

This portfolio is specifically designed for:
- Robotics PhD supervisors
- Autonomous systems research labs
- Deep-tech engineering startups
- Cyber-physical systems research teams

## 📧 Support

For questions or customization needs, contact: pragadeshms@gmail.com
