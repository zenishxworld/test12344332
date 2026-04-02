import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { BookOpen, GraduationCap, LayoutDashboard, Search, FileText } from 'lucide-react';
import Homepage from './pages/Homepage';
import UniversityListing from './pages/UniversityListing';
import CourseListing from './pages/CourseListing';
import UniversityDetail from './pages/UniversityDetail';
import CourseDetail from './pages/CourseDetail';
import StudentDashboard from './pages/StudentDashboard';
import ApplicationTracking from './pages/ApplicationTracking';

function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <GraduationCap className="h-8 w-8 text-primary-600" />
              <span className="font-bold text-xl text-slate-900 tracking-tight">Uniwise</span>
            </Link>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <Link to="/universities" className="text-slate-500 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium transition-colors">Universities</Link>
              <Link to="/courses" className="text-slate-500 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium transition-colors">Courses</Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/applications" className="text-slate-500 hover:text-primary-600 p-2 rounded-full hover:bg-slate-50 transition-colors">
              <FileText className="h-5 w-5" />
            </Link>
            <Link to="/dashboard" className="flex items-center space-x-2 text-slate-500 hover:text-primary-600 bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-full transition-colors text-sm font-medium border border-slate-200">
              <LayoutDashboard className="h-4 w-4" />
              <span>Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow flex flex-col">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/universities" element={<UniversityListing />} />
            <Route path="/courses" element={<CourseListing />} />
            <Route path="/university/:id" element={<UniversityDetail />} />
            <Route path="/course/:id" element={<CourseDetail />} />
            <Route path="/dashboard" element={<StudentDashboard />} />
            <Route path="/applications" element={<ApplicationTracking />} />
          </Routes>
        </main>
        <footer className="bg-slate-900 py-12 text-center text-slate-400">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <GraduationCap className="h-6 w-6 text-primary-500" />
              <span className="font-bold text-lg text-white">Uniwise</span>
            </div>
            <p>© {new Date().getFullYear()} Uniwise. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
