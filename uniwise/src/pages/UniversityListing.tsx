import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Award, ArrowRight, Filter } from 'lucide-react';
import { universities } from '../data/mockData';

export default function UniversityListing() {
  return (
    <div className="bg-slate-50 min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Explore Universities</h1>
          <p className="text-slate-500">Discover top-ranked institutions matching your profile.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 sticky top-24">
              <div className="flex items-center space-x-2 mb-6 pb-4 border-b border-slate-100">
                <Filter className="w-5 h-5 text-slate-400" />
                <h2 className="font-bold text-slate-900">Filters</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Country</h3>
                  <div className="space-y-2">
                    {['USA', 'UK', 'Australia', 'Canada'].map(country => (
                      <label key={country} className="flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                        <span className="text-sm text-slate-600">{country}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Ranking</h3>
                  <select className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded-lg p-2.5 text-sm outline-none focus:border-primary-500">
                    <option>Any Rank</option>
                    <option>Top 50</option>
                    <option>Top 100</option>
                    <option>Top 500</option>
                  </select>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Tuition Budget</h3>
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
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {universities.map(uni => (
                <Link to={`/university/${uni.id}`} key={uni.id} className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-primary-200 transition-all cursor-pointer">
                  <div className="h-48 overflow-hidden relative">
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-slate-800 flex items-center shadow-sm">
                      <Award className="w-3 h-3 mr-1 text-amber-500" /> Rank #{uni.ranking}
                    </div>
                    <img src={uni.image} alt={uni.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-bold text-xl text-slate-900 leading-tight mb-2 group-hover:text-primary-600 transition-colors">{uni.name}</h3>
                    <p className="text-sm text-slate-500 flex items-start mb-4">
                      <MapPin className="w-4 h-4 mr-1 shrink-0 mt-0.5" />
                      {uni.location}
                    </p>
                    
                    <p className="text-sm text-slate-600 mb-6 line-clamp-2">
                      {uni.description}
                    </p>
                    
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <p className="text-xs text-slate-500 font-semibold uppercase">Tuition Range</p>
                        <p className="font-medium text-slate-900">{uni.tuitionRange}</p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination Placeholder */}
            <div className="mt-12 flex justify-center">
              <div className="flex space-x-2">
                <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 disabled:opacity-50">Previous</button>
                <button className="px-4 py-2 bg-primary-600 text-white rounded-lg">1</button>
                <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">2</button>
                <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">3</button>
                <button className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">Next</button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
