import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, MapPin, ArrowRight, Filter, Clock } from 'lucide-react';
import { courses } from '../data/mockData';

export default function CourseListing() {
  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Find Your Course</h1>
          <p className="text-slate-500">Search thousands of programs matching your career goals.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 sticky top-24">
              <div className="flex items-center space-x-2 mb-6 pb-4 border-b border-slate-100">
                <Filter className="w-5 h-5 text-slate-400" />
                <h2 className="font-bold text-slate-900">Course Filters</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Course Type</h3>
                  <select className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-lg p-2.5 text-sm outline-none focus:border-primary-500">
                    <option>All Degrees</option>
                    <option>Bachelors</option>
                    <option>Masters</option>
                    <option>PhD</option>
                    <option>Diploma</option>
                  </select>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Country</h3>
                  <select className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-lg p-2.5 text-sm outline-none focus:border-primary-500">
                    <option>Global</option>
                    <option>USA</option>
                    <option>UK</option>
                    <option>Australia</option>
                  </select>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">IELTS Requirement</h3>
                  <select className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-lg p-2.5 text-sm outline-none focus:border-primary-500">
                    <option>Any Score</option>
                    <option>&le; 6.0</option>
                    <option>6.5</option>
                    <option>&ge; 7.0</option>
                  </select>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Budget Range</h3>
                  <select className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-lg p-2.5 text-sm outline-none focus:border-primary-500">
                    <option>Any Budget</option>
                    <option>&lt; $20,000</option>
                    <option>$20,000 - $40,000</option>
                    <option>&gt; $40,000</option>
                  </select>
                </div>

                <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 rounded-lg transition-colors text-sm">
                  Apply Filters
                </button>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="space-y-4">
              {courses.map(course => (
                <Link to={`/course/${course.id}`} key={course.id} className="block bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-md hover:border-primary-200 transition-all cursor-pointer group">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="bg-primary-50 text-primary-700 text-xs font-bold px-2.5 py-1 rounded-md">{course.intake}</span>
                        <span className="text-slate-400 text-sm hidden md:inline">•</span>
                        <span className="text-slate-500 text-sm flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {course.duration}
                        </span>
                      </div>
                      
                      <h3 className="font-bold text-xl text-slate-900 mb-1 group-hover:text-primary-600 transition-colors">{course.name}</h3>
                      <p className="text-slate-600 flex items-center mb-4">
                        <GraduationCap className="w-4 h-4 mr-2 text-slate-400" />
                        {course.universityName}
                      </p>
                      
                      <div className="flex flex-wrap gap-4 text-sm">
                        <div className="flex flex-col">
                          <span className="text-slate-400 text-xs font-medium uppercase tracking-wide">Tuition Fee</span>
                          <span className="font-semibold text-slate-900">{course.tuitionFee}</span>
                        </div>
                        <div className="w-px bg-slate-200 hidden sm:block"></div>
                        <div className="flex flex-col">
                          <span className="text-slate-400 text-xs font-medium uppercase tracking-wide">IELTS Req</span>
                          <span className="font-semibold text-slate-900">{course.eligibility.ielts}</span>
                        </div>
                        <div className="w-px bg-slate-200 hidden sm:block"></div>
                        <div className="flex flex-col">
                          <span className="text-slate-400 text-xs font-medium uppercase tracking-wide">CGPA Req</span>
                          <span className="font-semibold text-slate-900">{course.eligibility.cgpa}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 md:mt-0 flex items-center shrink-0">
                      <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-slate-50 group-hover:bg-primary-50 text-slate-400 group-hover:text-primary-600 transition-colors">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                      <span className="md:hidden text-primary-600 font-medium flex items-center text-sm">
                        View Details <ArrowRight className="w-4 h-4 ml-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination Placeholder */}
            <div className="mt-10 flex justify-center">
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-slate-100 text-slate-400 rounded-lg text-sm font-medium cursor-not-allowed">Prevent</button>
                <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium">1</button>
                <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium">2</button>
                <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg text-sm font-medium">Next</button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
