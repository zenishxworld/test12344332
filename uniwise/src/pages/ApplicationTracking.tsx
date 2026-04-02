import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, FileText, UploadCloud, Plane, ChevronRight } from 'lucide-react';
import { applications } from '../data/mockData';

export default function ApplicationTracking() {
  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <Link to="/dashboard" className="text-sm font-medium text-slate-500 hover:text-slate-900 mb-4 inline-block">&larr; Back to Dashboard</Link>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Track Applications</h1>
          <p className="text-slate-500">Monitor your University application status and required actions.</p>
        </div>

        <div className="space-y-6">
          {applications.map(app => (
            <div key={app.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="p-6 md:p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                      app.status === 'Offer Received' ? 'bg-emerald-100 text-emerald-800' :
                      app.status === 'In Review' ? 'bg-amber-100 text-amber-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {app.status}
                    </span>
                    <span className="text-sm text-slate-400 font-medium">Applied: {app.dateApplied}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-1">{app.courseName}</h2>
                  <p className="text-slate-600 font-medium">{app.universityName}</p>
                </div>
                
                <div className="shrink-0 flex gap-3">
                  {app.status === 'Offer Received' ? (
                    <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg font-bold transition-colors">
                      Accept Offer
                    </button>
                  ) : (
                    <button className="bg-slate-100 hover:bg-slate-200 text-slate-800 px-6 py-2.5 rounded-lg font-bold transition-colors">
                      Withdraw
                    </button>
                  )}
                  <button className="border border-slate-200 hover:bg-slate-50 text-slate-700 px-6 py-2.5 rounded-lg font-bold transition-colors">
                    Upload Docs
                  </button>
                </div>
              </div>

              <div className="p-6 md:p-8 bg-slate-50/50">
                <h3 className="font-semibold text-slate-900 mb-6 uppercase text-sm tracking-wider">Progress</h3>
                
                {/* Horizontal Stepper */}
                <div className="relative">
                  <div className="hidden sm:block absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2 rounded-full"></div>
                  
                  {/* Active Progress Bar */}
                  <div className="hidden sm:block absolute top-1/2 left-0 h-1 bg-primary-600 -translate-y-1/2 rounded-full transition-all duration-500" 
                       style={{ width: `${(app.steps.findIndex(s => !s.completed) === -1 ? 100 : (app.steps.findIndex(s => !s.completed)) / (app.steps.length - 1)) * 100}%` }}>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:justify-between space-y-6 sm:space-y-0 relative z-10">
                    {app.steps.map((step, idx) => (
                      <div key={idx} className="flex sm:flex-col items-center sm:items-center relative">
                        {/* Mobile connection line */}
                        {idx !== app.steps.length - 1 && (
                          <div className="sm:hidden absolute top-10 left-5 w-0.5 h-10 bg-slate-200"></div>
                        )}
                        
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mb-0 sm:mb-3 
                          ${step.completed ? 'bg-primary-600 text-white ring-4 ring-white' : 'bg-white border-2 border-slate-300 text-slate-400'}`}>
                          {step.completed ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                        </div>
                        <div className="ml-4 sm:ml-0 text-left sm:text-center w-32">
                          <p className={`text-sm font-bold ${step.completed ? 'text-slate-900' : 'text-slate-500'}`}>{step.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* AI Visa placeholder section */}
          <div className="mt-12 bg-white rounded-2xl border border-dashed border-slate-300 p-8 text-center flex flex-col items-center justify-center">
            <Plane className="w-12 h-12 text-slate-300 mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Visa & Pre-Departure Tracker</h3>
            <p className="text-slate-500 max-w-md mx-auto mb-6">
              Track your visa process, flight bookings, and accommodation once you accept an offer.
            </p>
            <span className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full">Available after offer acceptance</span>
          </div>

        </div>
      </div>
    </div>
  );
}
