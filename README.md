# Virtual Assistant Portfolio - Admin CMS

A modern, professional portfolio website for Virtual Assistants with a complete no-code Admin CMS.

## 🚀 Live Demo

**Website**: [https://iva75kfvcg666.ok.kimi.link](https://iva75kfvcg666.ok.kimi.link)

## ✨ Features

### 🎨 Portfolio Sections
- **Hero Section** - Eye-catching introduction with CTA buttons
- **About Me** - Professional summary, skills, and traits
- **Services** - Editable service cards with icons
- **Why Hire Me** - Benefits with numbered cards
- **Tools & Platforms** - Tech stack showcase
- **Portfolio** - Multi-image gallery with thumbnails
- **Certifications** - Professional credentials
- **Hire Platforms** - Upwork, LinkedIn, Fiverr links
- **Contact** - Contact form and information

### 🔐 Admin CMS Features
- **Username/Password Authentication** - Secure login system
- **No-Code Editing** - Edit all content without coding
- **Image Upload** - Drag & drop image uploads
- **Multi-Image Gallery** - Portfolio items support multiple images
- **Theme Customization** - Colors, fonts, spacing, button styles
- **Background Images** - Custom backgrounds per section
- **Export/Import** - Backup and restore data
- **Password Management** - Change admin password

### 🛠️ Technical Features
- **React + TypeScript + Vite** - Modern tech stack
- **Tailwind CSS** - Responsive design
- **shadcn/ui** - Beautiful UI components
- **Local Storage** - Data persistence
- **GitHub Pages Ready** - Includes `.nojekyll` file
- **Static Hosting Compatible** - No server required

## 📋 Default Admin Credentials

```
Username: admin
Password: admin
```

> ⚠️ **Important**: Change the default password after first login!

## 🚀 Getting Started

### Option 1: Direct Upload to GitHub Pages

1. Download the `dist` folder contents
2. Create a new GitHub repository
3. Upload all files to the repository root
4. Enable GitHub Pages in repository settings
5. Your site is live!

### Option 2: Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
├── dist/                 # Production build (deploy this)
│   ├── index.html
│   ├── assets/
│   └── .nojekyll        # GitHub Pages compatibility
├── src/
│   ├── components/       # React components
│   │   ├── admin/        # Admin panel components
│   │   └── ui/           # UI components
│   ├── sections/         # Portfolio sections
│   ├── context/          # React context
│   ├── hooks/            # Custom hooks
│   ├── data/             # Data storage
│   └── types/            # TypeScript types
└── public/               # Static assets
```

## 🎨 Customization Guide

### Changing Colors
1. Click the settings icon (bottom right)
2. Login with admin credentials
3. Go to "Theme" tab
4. Update Primary and Accent colors
5. Save changes

### Adding Portfolio Items
1. Login to admin panel
2. Go to "Portfolio" tab
3. Click "Add Project"
4. Fill in title, category, description
5. Upload images (first becomes thumbnail)
6. Save changes

### Changing Background Images
1. Login to admin panel
2. Go to "Backgrounds" tab
3. Upload images for desired sections
4. Save changes

### Managing Services
1. Login to admin panel
2. Go to "Services" tab
3. Add, edit, reorder, or remove services
4. Choose from available icons
5. Save changes

## 🔒 Security

- Default credentials: `admin` / `admin`
- Session expires after 24 hours
- Passwords are stored locally (not on servers)
- All data stays in browser localStorage

## 📦 Data Export/Import

### Export Data
1. Login to admin panel
2. Click "Export" button
3. Save the JSON file

### Import Data
1. Login to admin panel
2. Click "Import" button
3. Select your exported JSON file
4. Data will be restored

## 🌐 Deployment Options

- ✅ GitHub Pages
- ✅ Vercel
- ✅ Netlify
- ✅ Any static hosting

## 📝 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🐛 Troubleshooting

### Admin panel not opening?
- Clear browser localStorage
- Refresh the page
- Use default credentials

### Images not showing?
- Check file size (max 5MB)
- Use supported formats (JPEG, PNG, WebP)
- Clear browser cache

### Changes not saving?
- Check browser localStorage is enabled
- Ensure you're logged in as admin
- Try exporting data as backup

## 📄 License

MIT License - Free for personal and commercial use.

## 🤝 Support

For issues or questions, please refer to the documentation or create an issue.

---

**Built with ❤️ for Virtual Assistants worldwide**
