import React from 'react';
import { Link } from 'react-router-dom';
import { User, Settings, Bookmark, FileText, Bell, Award, MapPin } from 'lucide-react';
import { userProfile, universities, courses, applications } from '../data/mockData';

export default function StudentDashboard() {
  const savedUnis = universities.filter(u => userProfile.savedUniversities.includes(u.id));
  const savedCourseObjs = courses.filter(c => userProfile.savedCourses.includes(c.id));

  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-1">Welcome back, {userProfile.name.split(' ')[0]}</h1>
            <p className="text-slate-500">Here's what's happening with your study abroad journey.</p>
          </div>
          <button className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-lg font-medium transition-colors flex items-center">
            <Settings className="w-4 h-4 mr-2" /> Settings
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Profile & Navigation */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <button className="text-primary-600 font-medium text-sm hover:underline">Edit</button>
              </div>
              <div className="flex items-center space-x-4 mb-6 relative z-10">
                <div className="w-16 h-16 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center">
                  <User className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{userProfile.name}</h2>
                  <p className="text-sm text-slate-500">Future Innovator</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1">CGPA</p>
                  <p className="font-bold text-lg text-slate-900">{userProfile.cgpa}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1">IELTS</p>
                  <p className="font-bold text-lg text-slate-900">{userProfile.ielts}</p>
                </div>
                <div className="col-span-2 bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <p className="text-xs text-slate-500 font-semibold uppercase mb-1">Preferences</p>
                  <p className="font-medium text-sm text-slate-900">
                    Budget: {userProfile.budget} <br/>
                    Countries: {userProfile.preferredCountries.join(', ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
              <nav className="space-y-1">
                <Link to="/dashboard" className="flex items-center space-x-3 bg-primary-50 text-primary-700 px-4 py-3 rounded-xl font-medium">
                  <Bookmark className="w-5 h-5" />
                  <span>Saved Items</span>
                </Link>
                <Link to="/applications" className="flex items-center space-x-3 text-slate-600 hover:bg-slate-50 px-4 py-3 rounded-xl font-medium transition-colors">
                  <FileText className="w-5 h-5" />
                  <span>Applications</span>
                </Link>
                <Link to="#" className="flex items-center space-x-3 text-slate-600 hover:bg-slate-50 px-4 py-3 rounded-xl font-medium transition-colors">
                  <Bell className="w-5 h-5" />
                  <span>Notifications</span>
                  <span className="ml-auto bg-primary-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">3</span>
                </Link>
              </nav>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Quick Application Status */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-slate-900">Active Applications</h2>
                <Link to="/applications" className="text-sm text-primary-600 font-medium hover:underline">View All</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {applications.slice(0, 2).map((app) => (
                  <Link to="/applications" key={app.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all flex flex-col h-full">
                    <div className="mb-3">
                      <span className={`text-xs font-bold px-2 py-1 rounded ${
                        app.status === 'Offer Received' ? 'bg-emerald-100 text-emerald-800' :
                        app.status === 'In Review' ? 'bg-amber-100 text-amber-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 mb-1">{app.courseName}</h3>
                    <p className="text-sm text-slate-500 mb-4">{app.universityName}</p>
                    
                    <div className="mt-auto">
                      <div className="w-full bg-slate-100 rounded-full h-1.5 mb-2">
                        <div className="bg-primary-600 h-1.5 rounded-full" style={{ width: `${(app.steps.filter(s => s.completed).length / app.steps.length) * 100}%` }}></div>
                      </div>
                      <p className="text-xs text-slate-400 text-right">{app.steps.filter(s => s.completed).length} of {app.steps.length} steps</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Saved Universities */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Saved Universities</h2>
              <div className="space-y-4">
                {savedUnis.map(uni => (
                  <Link to={`/university/${uni.id}`} key={uni.id} className="bg-white rounded-xl border border-slate-200 p-4 flex items-center shadow-sm hover:border-primary-300 transition-colors group">
                    <img src={uni.image} alt={uni.name} className="w-16 h-16 rounded-lg object-cover mr-4" />
                    <div className="flex-1">
                      <h3 className="font-bold text-slate-900 group-hover:text-primary-600">{uni.name}</h3>
                      <p className="text-sm text-slate-500 flex items-center">
                        <MapPin className="w-3 h-3 mr-1" /> {uni.location}
                      </p>
                    </div>
                    <div className="bg-slate-50 px-3 py-1 rounded text-sm font-semibold text-slate-700">
                      Rank #{uni.ranking}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recommended AI Placeholder */}
            <div className="bg-gradient-to-r from-primary-900 to-slate-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-primary-500/30 rounded-full blur-2xl"></div>
              <h2 className="text-2xl font-bold mb-2 relative z-10">AI Smart Recommendations</h2>
              <p className="text-primary-100 mb-6 max-w-md relative z-10">
                Unlock personalized university matching based on deep outcome data, ROI, and visa insights.
              </p>
              <button className="bg-white text-slate-900 hover:bg-slate-100 px-6 py-2.5 rounded-lg font-bold transition-colors text-sm shadow-lg relative z-10">
                Coming Soon
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
