import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function Jobs_List() {
  const jobs = Array(16).fill({
    company: 'Netflix',
    title: 'AI/ML Engineer',
    location: 'Chennai'
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div 
          className="bg-white rounded-lg border border-gray-200 mb-8"
          style={{ width: '762px', height: '79px', padding: '24px' }}
        >
          <h1 className="text-3xl font-bold text-gray-900">Jobs</h1>
        </div>
        
        {/* Jobs Grid */}
        <div className="flex gap-6">
          {/* Column 1 */}
          <div className="flex flex-col gap-6">
            {jobs.slice(0, 8).map((job, index) => (
              <div
                key={index}
                className="bg-white rounded-[20px] border border-gray-200 py-5 px-6 hover:shadow-md transition-shadow cursor-pointer group"
                style={{ width: '341px', height: '189px' }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {/* Netflix Logo */}
                    <div className="mb-4">
                      <svg className="h-6" viewBox="0 0 111 30" fill="#E50914">
                        <path d="M105.062 14.28L111 30c-1.75-.25-3.499-.563-5.28-.845l-3.345-8.686-3.437 8.31c-1.812.282-3.656.532-5.5.78l5.687-14.844L94 0h5.781l3.062 7.874L106.219 0h5.781l-6.938 14.28zM90.47 0h-4.594v27.25c1.5.094 3.062.156 4.594.343V0zm-8.563 26.937c-4.187-.281-8.375-.53-12.656-.656V0h4.687v21.875c2.688.062 5.375.28 7.969.405v4.657zM64.25 10.657v4.687h-6.406V26H53.22V0h13.125v4.687h-8.407v5.97h6.407zm-18.906-5.97V26.25c-1.563 0-3.156 0-4.688.062V4.687h-4.844V0h14.406v4.687h-4.874zM30.75 15.593c-2.062-.812-3.5-1.656-3.5-3.343 0-1.375 1.125-2.125 3.031-2.125 1.656 0 3.469.469 5.125 1.344V4.687C33.656 3.906 31.688 3.5 29.781 3.5c-5.125 0-8.063 2.875-8.063 7.156 0 4.031 2.719 5.875 5.969 7.281 2.625.969 4.125 1.688 4.125 3.5 0 1.563-1.188 2.469-3.25 2.469-2.063 0-4.438-.656-6.375-1.719v6.844c2.062.844 4.25 1.344 6.406 1.344 5.375 0 8.531-2.688 8.531-7.281 0-4.344-3.125-6.156-6.344-7.5zM4.78 12.968v13.656c-1.656 0-3.219-.094-4.781-.25V0h4.469l6.093 17.032V0h4.688v26.531c-1.656.125-3.313.219-4.969.25l-5.5-13.813z"/>
                      </svg>
                    </div>
                    
                    {/* Job Title */}
                    <h2 className="text-xl font-semibold text-gray-900 mb-1">
                      {job.title}
                    </h2>
                    
                    {/* Company Name */}
                    <p className="text-gray-600 mb-3">{job.company}</p>
                    
                    {/* Location */}
                    <p className="text-gray-700">{job.location}</p>
                  </div>
                  
                  {/* Arrow Icon */}
                  <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-gray-600 transition-colors flex-shrink-0 mt-1" />
                </div>
              </div>
            ))}
          </div>
          
          {/* Column 2 */}
          <div className="flex flex-col gap-6">
            {jobs.slice(8, 16).map((job, index) => (
              <div
                key={index + 8}
                className="bg-white rounded-[20px] border border-gray-200 py-5 px-6 hover:shadow-md transition-shadow cursor-pointer group"
                style={{ width: '341px', height: '189px' }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    {/* Netflix Logo */}
                    <div className="mb-4">
                      <svg className="h-6" viewBox="0 0 111 30" fill="#E50914">
                        <path d="M105.062 14.28L111 30c-1.75-.25-3.499-.563-5.28-.845l-3.345-8.686-3.437 8.31c-1.812.282-3.656.532-5.5.78l5.687-14.844L94 0h5.781l3.062 7.874L106.219 0h5.781l-6.938 14.28zM90.47 0h-4.594v27.25c1.5.094 3.062.156 4.594.343V0zm-8.563 26.937c-4.187-.281-8.375-.53-12.656-.656V0h4.687v21.875c2.688.062 5.375.28 7.969.405v4.657zM64.25 10.657v4.687h-6.406V26H53.22V0h13.125v4.687h-8.407v5.97h6.407zm-18.906-5.97V26.25c-1.563 0-3.156 0-4.688.062V4.687h-4.844V0h14.406v4.687h-4.874zM30.75 15.593c-2.062-.812-3.5-1.656-3.5-3.343 0-1.375 1.125-2.125 3.031-2.125 1.656 0 3.469.469 5.125 1.344V4.687C33.656 3.906 31.688 3.5 29.781 3.5c-5.125 0-8.063 2.875-8.063 7.156 0 4.031 2.719 5.875 5.969 7.281 2.625.969 4.125 1.688 4.125 3.5 0 1.563-1.188 2.469-3.25 2.469-2.063 0-4.438-.656-6.375-1.719v6.844c2.062.844 4.25 1.344 6.406 1.344 5.375 0 8.531-2.688 8.531-7.281 0-4.344-3.125-6.156-6.344-7.5zM4.78 12.968v13.656c-1.656 0-3.219-.094-4.781-.25V0h4.469l6.093 17.032V0h4.688v26.531c-1.656.125-3.313.219-4.969.25l-5.5-13.813z"/>
                      </svg>
                    </div>
                    
                    {/* Job Title */}
                    <h2 className="text-xl font-semibold text-gray-900 mb-1">
                      {job.title}
                    </h2>
                    
                    {/* Company Name */}
                    <p className="text-gray-600 mb-3">{job.company}</p>
                    
                    {/* Location */}
                    <p className="text-gray-700">{job.location}</p>
                  </div>
                  
                  {/* Arrow Icon */}
                  <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-gray-600 transition-colors flex-shrink-0 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}