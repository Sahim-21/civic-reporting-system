# CivicReport - Community Issue Reporting System

A comprehensive civic engagement platform that bridges the gap between citizens and local government, enabling efficient issue reporting, tracking, and resolution through a modern, role-based web application.

## 🌟 Features

### **Multi-Role User System**
- **Citizens**: Report civic issues with photos and location tracking
- **Government Staff**: Manage reports, assign tasks, and track progress
- **Repair Workers**: Receive assignments, update progress, and verify completion
- **Administrators**: Oversee user management and system operations

### **Advanced Issue Management**
- **5 Department Categories**: Infrastructure, Public Health, Municipality, Safety & Security, Environment
- **Detailed Issue Types**: 20+ specific issue categories with proper classification
- **Location-Based Reporting**: GPS integration with Indian addresses (Jharkhand & Karnataka)
- **Photo Documentation**: Required verification photos for quality assurance

### **Smart Filtering & Analytics**
- **Government Dashboard**: Advanced filtering by location, department, status, and issue type
- **Real-time Analytics**: Status tracking, department distribution, and performance metrics
- **Geographic Focus**: Realistic Indian locations for better local government integration

### **Work Verification System**
- **Mandatory Photo Verification**: Minimum 2 photos required for job completion
- **Progress Documentation**: Photo updates throughout the repair process
- **Quality Assurance**: Supervisor review and verification requirements

## 🏗️ Project Structure

```
civic-reporting-system/
├── frontend/                 # Next.js Frontend Application
│   ├── app/                 # Next.js App Router
│   ├── components/          # Reusable UI Components
│   ├── contexts/            # React Context Providers
│   ├── hooks/               # Custom React Hooks
│   ├── lib/                 # Business Logic & Utilities
│   └── public/              # Static Assets
├── backend/                 # Backend API (Future Implementation)
└── README.md               # Project Documentation
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/civic-reporting-system.git
   cd civic-reporting-system
   ```

2. **Navigate to frontend**
   ```bash
   cd frontend
   ```

3. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

4. **Start development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## 👥 Demo Accounts

| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| **Admin** | `admin@city.gov` | `demo123` | Full system access, user management |
| **Government Staff** | `gov.staff@city.gov` | `demo123` | Report management, worker assignment |
| **Citizen** | `john.citizen@email.com` | `demo123` | Report issues, track submissions |
| **Repair Worker** | `repair.worker@city.gov` | `demo123` | View assignments, update progress |

## 🎯 Key Features

### **For Citizens**
- **Issue Reporting**: Report problems with photos and GPS location
- **Progress Tracking**: Monitor report status and resolution progress
- **Categorized Issues**: Structured reporting across 5 main departments
- **Location Services**: Automatic GPS detection for accurate reporting

### **For Government Staff**
- **Dashboard Analytics**: Comprehensive overview of all reports
- **Advanced Filtering**: Filter by location, department, status, and issue type
- **Assignment Management**: Assign reports to specialized repair workers
- **Status Management**: Update report status throughout the lifecycle

### **For Repair Workers**
- **Job Management**: View assigned tasks with priorities and deadlines
- **Progress Updates**: Submit work progress with photo documentation
- **Completion Verification**: Mandatory photo verification for job completion
- **Specialization Categories**: Register with specific skill categories

### **For Administrators**
- **User Approval**: Review and approve new government/worker accounts
- **User Management**: Manage all platform users and permissions
- **System Monitoring**: Track platform usage and performance metrics

## 🛠️ Technology Stack

### **Frontend**
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **UI Library**: Radix UI + Tailwind CSS
- **State Management**: React Context API
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation

### **Key Dependencies**
- `next`: 14.2.16
- `react`: ^18
- `typescript`: ^5
- `tailwindcss`: ^4.1.9
- `@radix-ui/*`: Latest components
- `lucide-react`: ^0.454.0
- `recharts`: Latest (for analytics)

## 📱 Responsive Design

- **Mobile-First**: Optimized for mobile devices
- **Progressive Web App**: Works offline with service workers
- **Cross-Platform**: Compatible with all modern browsers
- **Accessibility**: WCAG 2.1 compliant components

## 🌍 Geographic Focus

### **Indian Locations**
- **Jharkhand**: Ranchi, Jamshedpur with realistic addresses
- **Karnataka**: Bangalore, Mysore with proper coordinates
- **Local Integration**: Designed for Indian municipal workflows

### **Sample Issues**
- Infrastructure: Potholes, street lights, water leakage
- Municipality: Garbage, dead animals, public toilets
- Safety: Traffic signals, street harassment
- Environment: Pollution, illegal dumping

## 🔧 Development

### **Available Scripts**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### **Code Structure**
- **Components**: Modular, reusable UI components
- **Hooks**: Custom React hooks for common functionality
- **Context**: Global state management
- **Types**: Comprehensive TypeScript definitions
- **Utils**: Helper functions and utilities

## 🚀 Deployment

### **Frontend Deployment**
The frontend is ready for deployment on:
- **Vercel** (Recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Any Node.js hosting service**

### **Environment Variables**
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## 🔮 Future Backend Implementation

The `backend/` directory is prepared for future API development with:
- **RESTful API**: Node.js/Express or Python/FastAPI
- **Database**: PostgreSQL or MongoDB
- **Authentication**: JWT tokens with refresh mechanism
- **File Storage**: AWS S3 or Cloudinary for images
- **Real-time**: WebSocket connections for live updates

## 📊 Issue Categories

### **Infrastructure Issues**
- Potholes and road damage
- Street light malfunctions
- Water leakage
- Damaged footpaths and bus stands

### **Public Health**
- Vector breeding sites
- Improper hospital facilities

### **Municipality**
- Dead animals
- Overflowing trash
- Unsanitary public toilets

### **Safety & Security**
- Street harassment
- Traffic violations
- Fire hazards
- Theft-prone areas

### **Environment Issues**
- River and lake pollution
- Illegal waste dumping

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Radix UI** for accessible component primitives
- **Tailwind CSS** for utility-first styling
- **Next.js** team for the amazing React framework
- **Lucide** for beautiful icons
- **Vercel** for deployment platform

## 📞 Support

For support, email support@civicreport.com or join our Slack channel.

## 🔗 Links

- **Live Demo**: [https://civicreport.vercel.app](https://civicreport.vercel.app)
- **Documentation**: [https://docs.civicreport.com](https://docs.civicreport.com)
- **API Reference**: [https://api.civicreport.com/docs](https://api.civicreport.com/docs)

---

**Built with ❤️ for better civic engagement and community development**
