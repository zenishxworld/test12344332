import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Award, BookOpen, ArrowRight, CheckCircle2 } from 'lucide-react';
import { universities, courses } from '../data/mockData';

export default function Homepage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2000&auto=format&fit=crop')] opacity-20 bg-cover bg-center" />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            Find the Right University<br/><span className="text-primary-400">Based on Your Profile</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Discover global universities, compare courses, and track your applications all in one smart platform.
          </p>

          {/* Search/Filter Bar */}
          <div className="bg-white p-4 rounded-2xl shadow-xl flex flex-col md:flex-row gap-4 max-w-5xl mx-auto text-left">
            <div className="flex-1">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">CGPA</label>
              <input type="text" placeholder="e.g. 3.5" className="w-full text-slate-900 border-none outline-none text-lg font-medium bg-transparent" />
            </div>
            <div className="hidden md:block w-px bg-slate-200"></div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">IELTS Score</label>
              <input type="text" placeholder="e.g. 7.0" className="w-full text-slate-900 border-none outline-none text-lg font-medium bg-transparent" />
            </div>
            <div className="hidden md:block w-px bg-slate-200"></div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Budget</label>
              <select className="w-full text-slate-900 border-none outline-none text-lg font-medium bg-transparent cursor-pointer">
                <option>Any Budget</option>
                <option>&lt; $20,000</option>
                <option>$20k - $50k</option>
                <option>&gt; $50,000</option>
              </select>
            </div>
            <div className="hidden md:block w-px bg-slate-200"></div>
            <div className="flex-1">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Country</label>
              <select className="w-full text-slate-900 border-none outline-none text-lg font-medium bg-transparent cursor-pointer">
                <option>Global</option>
                <option>USA</option>
                <option>UK</option>
                <option>Australia</option>
                <option>Canada</option>
              </select>
            </div>
            <Link to="/universities" className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center transition-colors shadow-lg shadow-primary-600/30 whitespace-nowrap">
              <Search className="w-5 h-5 mr-2" />
              Match Me
            </Link>
          </div>
        </div>
      </section>

      {/* Top Universities Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Top Universities</h2>
              <p className="text-slate-500">Explore highly ranked institutions globally.</p>
            </div>
            <Link to="/universities" className="text-primary-600 font-medium hover:text-primary-700 flex items-center group">
              View all <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {universities.slice(0, 4).map(uni => (
              <Link to={`/university/${uni.id}`} key={uni.id} className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-primary-200 transition-all cursor-pointer">
                <div className="h-48 overflow-hidden relative">
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-slate-800 flex items-center shadow-sm">
                    <Award className="w-3 h-3 mr-1 text-amber-500" /> Rank #{uni.ranking}
                  </div>
                  <img src={uni.image} alt={uni.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg text-slate-900 leading-tight mb-2 group-hover:text-primary-600 transition-colors">{uni.name}</h3>
                  <p className="text-sm text-slate-500 flex items-start mt-auto">
                    <MapPin className="w-4 h-4 mr-1 shrink-0 mt-0.5" />
                    {uni.location}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="py-20 px-4 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Popular Courses</h2>
              <p className="text-slate-500">In-demand programs based on your profile.</p>
            </div>
            <Link to="/courses" className="text-primary-600 font-medium hover:text-primary-700 flex items-center group">
              View all <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map(course => (
              <Link to={`/course/${course.id}`} key={course.id} className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg hover:border-primary-200 transition-all cursor-pointer group flex flex-col">
                <div className="mb-4">
                  <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">{course.duration}</span>
                </div>
                <h3 className="font-bold text-xl text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">{course.name}</h3>
                <p className="text-sm text-slate-600 mb-6 flex items-center">
                  <BookOpen className="w-4 h-4 mr-2" />
                  {course.universityName}
                </p>
                
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 mt-auto">
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-semibold">Tuition</p>
                    <p className="font-medium text-slate-900">{course.tuitionFee}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase font-semibold">IELTS Req.</p>
                    <p className="font-medium text-slate-900">{course.eligibility.ielts}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">How it Works</h2>
          <p className="text-slate-500 max-w-2xl mx-auto mb-16">Your journey to a top global university simplified into four easy steps.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: "Complete Profile", desc: "Enter your scores, budget, and preferences.", icon: "1" },
              { title: "Get Matched", desc: "Our algorithm finds the best fit universities for you.", icon: "2" },
              { title: "Apply Fast", desc: "Prepare documents and submit applications easily.", icon: "3" },
              { title: "Track Status", desc: "Monitor your application progress in real-time.", icon: "4" }
            ].map((step, idx) => (
              <div key={idx} className="relative flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-2xl font-bold mb-6 relative z-10 box-border border-4 border-white shadow-sm">
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm">{step.desc}</p>
                {idx !== 3 && <div className="hidden md:block absolute top-8 left-1/2 w-full h-0.5 bg-slate-100 -z-0"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-primary-600 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to find your dream university?</h2>
          <p className="text-primary-100 text-lg mb-10">Join thousands of students who found their perfect academic fit using Uniwise.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/universities" className="bg-white text-primary-600 font-bold px-8 py-4 rounded-xl hover:bg-slate-50 transition-colors shadow-lg">
              Start Exploring
            </Link>
            <Link to="/dashboard" className="bg-primary-700 text-white font-bold px-8 py-4 rounded-xl hover:bg-primary-800 transition-colors shadow-lg border border-primary-500">
              Go to Dashboard
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
