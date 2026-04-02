import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Award, BookOpen, Globe, Users, DollarSign, CheckCircle2, ChevronRight } from 'lucide-react';
import { universities, courses } from '../data/mockData';

export default function UniversityDetail() {
  const { id } = useParams();
  const uni = universities.find(u => u.id === Number(id)) || universities[0];
  const uniCourses = courses.filter(c => c.universityId === uni.id);
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header Banner */}
      <div className="h-64 md:h-80 relative">
        <img src={uni.image} alt={uni.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply"></div>
        <div className="absolute inset-x-0 bottom-0 max-w-7xl mx-auto px-4 pb-8 text-white">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <span className="bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm flex items-center">
                  <Award className="w-3 h-3 mr-1" /> Rank #{uni.ranking}
                </span>
                <span className="bg-white/20 backdrop-blur-md text-white border border-white/30 text-xs font-medium px-2 py-1 rounded flex items-center">
                  <MapPin className="w-3 h-3 mr-1" /> {uni.location}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-2 tracking-tight">{uni.name}</h1>
            </div>
            <div className="shrink-0 flex gap-3">
              <button className="bg-primary-600 hover:bg-primary-500 px-6 py-3 rounded-lg font-bold transition-colors">
                Apply Now
              </button>
              <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 px-6 py-3 rounded-lg font-bold transition-colors">
                Save
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 flex flex-col lg:flex-row gap-8">
        {/* Main Content Area */}
        <div className="flex-1">
          {/* Tabs */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden mb-6 flex overflow-x-auto shadow-sm">
            {['overview', 'courses', 'admission', 'requirements'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 px-6 text-sm font-semibold capitalize whitespace-nowrap transition-colors border-b-2
                  ${activeTab === tab 
                    ? 'text-primary-600 border-primary-600 bg-primary-50/50' 
                    : 'text-slate-500 border-transparent hover:text-slate-900 hover:bg-slate-50'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
            {activeTab === 'overview' && (
              <div className="space-y-8">
                <section>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">About the University</h2>
                  <p className="text-slate-600 leading-relaxed text-lg">
                    {uni.description} This world-renowned institution offers a diverse range of undergraduate and postgraduate programs. With state-of-the-art facilities and a commitment to academic excellence, students are prepared to become global leaders in their respective fields.
                  </p>
                </section>
                
                <hr className="border-slate-100" />
                
                <section>
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Key Highlights</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {uni.keyHighlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start">
                        <CheckCircle2 className="w-5 h-5 text-secondary-500 mr-3 shrink-0 mt-0.5" />
                        <span className="text-slate-700 font-medium">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {activeTab === 'courses' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-slate-900">Available Courses</h2>
                  <span className="text-sm text-slate-500">{uniCourses.length} programs found</span>
                </div>
                
                <div className="space-y-4">
                  {uniCourses.length > 0 ? uniCourses.map(course => (
                    <Link to={`/course/${course.id}`} key={course.id} className="block border border-slate-100 rounded-xl p-5 hover:border-primary-300 hover:bg-primary-50/30 transition-colors group">
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-bold text-lg text-slate-900 mb-1 group-hover:text-primary-600">{course.name}</h3>
                          <p className="text-sm text-slate-500 flex space-x-4">
                            <span>{course.duration}</span>
                            <span>•</span>
                            <span>{course.tuitionFee}</span>
                          </p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary-600" />
                      </div>
                    </Link>
                  )) : (
                    <div className="text-center py-10 border border-dashed border-slate-200 rounded-xl">
                      <BookOpen className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                      <p className="text-slate-500">More courses to be added soon.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {(activeTab === 'admission' || activeTab === 'requirements') && (
              <div className="text-center py-16">
                <BookOpen className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-900 mb-1">Detailed Info Coming Soon</h3>
                <p className="text-slate-500">We are updating the requirements for this term.</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Info Card */}
        <aside className="w-full lg:w-80 shrink-0">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm sticky top-24">
            <h3 className="font-bold text-lg text-slate-900 mb-6 pb-4 border-b border-slate-100">Quick Facts</h3>
            
            <div className="space-y-5">
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mr-4 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Location</p>
                  <p className="font-medium text-slate-900 text-sm leading-tight">{uni.location}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mr-4 shrink-0">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Tuition Range</p>
                  <p className="font-medium text-slate-900 text-sm">{uni.tuitionRange}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 mr-4 shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Student Body</p>
                  <p className="font-medium text-slate-900 text-sm">~ 20,000 students</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-600 mr-4 shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">International %</p>
                  <p className="font-medium text-slate-900 text-sm">30% International</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3 rounded-xl transition-colors mb-3 flex items-center justify-center">
                Download Brochure
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
