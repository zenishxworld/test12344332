import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, DollarSign, CheckCircle2, Briefcase, GraduationCap, FileText } from 'lucide-react';
import { courses } from '../data/mockData';

export default function CourseDetail() {
  const { id } = useParams();
  const course = courses.find(c => c.id === Number(id)) || courses[0];

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <div className="bg-slate-900 text-white pt-10 pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Link to="/courses" className="inline-flex items-center text-slate-400 hover:text-white text-sm font-medium mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to courses
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <span className="bg-primary-500/20 text-primary-300 text-xs font-bold px-3 py-1 rounded-full border border-primary-500/30">
                  {course.intake}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">{course.name}</h1>
              <Link to={`/university/${course.universityId}`} className="text-xl text-slate-300 hover:text-white flex items-center transition-colors">
                <GraduationCap className="w-6 h-6 mr-2 opacity-80" />
                {course.universityName}
              </Link>
            </div>
            
            <div className="flex gap-3 shrink-0">
              <button className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-3.5 rounded-xl font-bold transition-colors shadow-lg">
                Start Application
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 -mt-10 relative z-10">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-10 shadow-xl mb-8">
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 pb-10 border-b border-slate-100">
            <div>
              <div className="text-slate-400 mb-2"><Clock className="w-6 h-6" /></div>
              <p className="text-sm text-slate-500 font-medium mb-1">Duration</p>
              <p className="font-bold text-slate-900">{course.duration}</p>
            </div>
            <div>
              <div className="text-slate-400 mb-2"><Calendar className="w-6 h-6" /></div>
              <p className="text-sm text-slate-500 font-medium mb-1">Intake</p>
              <p className="font-bold text-slate-900">{course.intake}</p>
            </div>
            <div>
              <div className="text-slate-400 mb-2"><DollarSign className="w-6 h-6" /></div>
              <p className="text-sm text-slate-500 font-medium mb-1">Annual Tuition</p>
              <p className="font-bold text-slate-900">{course.tuitionFee}</p>
            </div>
            <div>
              <div className="text-slate-400 mb-2"><FileText className="w-6 h-6" /></div>
              <p className="text-sm text-slate-500 font-medium mb-1">Study Mode</p>
              <p className="font-bold text-slate-900">On Campus</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-10">
              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Course Overview</h2>
                <p className="text-slate-600 leading-relaxed text-lg mb-4">
                  {course.overview}
                </p>
                <p className="text-slate-600 leading-relaxed text-lg">
                  This program is designed to equip students with hands-on experience and deep theoretical knowledge to thrive in modern global work environments.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  <Briefcase className="w-6 h-6 mr-3 text-secondary-500" /> Career Opportunities
                </h2>
                <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                  <ul className="space-y-3">
                    {course.careerOpportunities.map((career, idx) => (
                      <li key={idx} className="flex items-center text-slate-700 font-medium">
                        <div className="w-2 h-2 rounded-full bg-secondary-500 mr-3"></div>
                        {career}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>

            <div className="md:col-span-1">
              <section className="bg-primary-50 rounded-xl p-6 border border-primary-100">
                <h2 className="text-lg font-bold text-slate-900 mb-5">Eligibility</h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">English Proficiency</h3>
                    <div className="bg-white p-4 rounded-lg flex justify-between items-center shadow-sm">
                      <span className="font-medium text-slate-700">IELTS</span>
                      <span className="font-bold text-slate-900">{course.eligibility.ielts}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-2">Academic Score</h3>
                    <div className="bg-white p-4 rounded-lg flex justify-between items-center shadow-sm">
                      <span className="font-medium text-slate-700">CGPA</span>
                      <span className="font-bold text-slate-900">{course.eligibility.cgpa}</span>
                    </div>
                  </div>
                  
                  <div className="pt-2">
                    <button className="w-full text-center text-sm font-semibold text-primary-600 hover:text-primary-700">
                      View full requirements &rarr;
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
