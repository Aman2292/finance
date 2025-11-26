import React from 'react';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const Dashboard: React.FC = () => {
  const steps = [
    { label: "Eligibility", status: "completed", icon: "check" },
    { label: "Search", status: "current", icon: "2" },
    { label: "Application", status: "upcoming", icon: "3" },
    { label: "Approval", status: "upcoming", icon: "4" },
    { label: "Notary", status: "upcoming", icon: "5" },
    { label: "Payout", status: "upcoming", icon: "6" },
  ];

  const data = [
    { name: 'Completed', value: 33 },
    { name: 'Remaining', value: 67 },
  ];
  const COLORS = ['#123456', '#e5e7eb']; // Primary blue and Gray-200

  return (
    <div className="flex justify-center py-5">
      <div className="w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-6 p-4">
          <p className="text-4xl font-black leading-tight tracking-[-0.033em] text-[#0f141a] dark:text-white">Welcome back, Rakesh</p>
        </div>

        {/* Progress Timeline */}
        <div className="mb-6 flex flex-col gap-4 p-4">
          <div className="grid grid-cols-6 gap-2 text-center text-xs sm:text-sm font-medium">
            {steps.map((step, index) => (
              <div key={index} className={`flex flex-col items-center ${step.status === 'upcoming' ? 'opacity-50' : ''}`}>
                <div className={`mb-1 flex size-6 items-center justify-center rounded-full ${step.status === 'completed' ? 'bg-green-500 text-white' : step.status === 'current' ? 'bg-primary text-white' : 'bg-gray-300 text-gray-600 dark:bg-gray-600 dark:text-gray-300'}`}>
                   {step.status === 'completed' ? <span className="material-symbols-outlined !text-base">check</span> : step.icon}
                </div>
                <p className={`${step.status === 'completed' ? 'text-green-600 dark:text-green-400' : step.status === 'current' ? 'text-primary dark:text-blue-300' : ''} font-bold`}>{step.label}</p>
              </div>
            ))}
          </div>
          <div className="relative h-2 rounded-full bg-gray-200 dark:bg-gray-700">
            <div className="absolute h-2 rounded-full bg-primary" style={{ width: '25%' }}></div>
            <div className="absolute h-2 rounded-l-full bg-green-500" style={{ width: '16.66%' }}></div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-8 p-4 lg:grid-cols-3">
          {/* Progress Card */}
          <div className="lg:col-span-2">
            <div className="flex h-full flex-col items-stretch justify-start rounded-xl bg-white shadow-sm dark:bg-gray-800">
              <div className="p-6">
                <p className="mb-2 text-xl font-bold leading-tight tracking-[-0.015em] text-[#0f141a] dark:text-white">Your Progress</p>
              </div>
              <div className="flex flex-col items-center justify-start gap-6 p-6 pt-0 md:flex-row">
                <div className="relative h-40 w-40 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={75}
                        startAngle={90}
                        endAngle={-270}
                        paddingAngle={0}
                        dataKey="value"
                        stroke="none"
                      >
                        {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold text-primary dark:text-blue-300">33%</div>
                </div>
                <div className="flex w-full grow flex-col items-start justify-center gap-2">
                  <p className="text-lg font-bold leading-tight tracking-[-0.015em] text-[#0f141a] dark:text-white">Searching for a Property</p>
                  <p className="text-base font-normal leading-normal text-gray-600 dark:text-gray-400">
                    You are currently in the search phase. Analyze properties and upload your key documents to proceed.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps Card */}
          <div className="lg:col-span-1">
            <div className="flex h-full flex-col items-stretch justify-start rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
              <p className="mb-4 text-xl font-bold leading-tight tracking-[-0.015em] text-[#0f141a] dark:text-white">Next Steps</p>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2 rounded-lg border border-gray-200 bg-background-light p-4 dark:border-gray-700 dark:bg-gray-900/50">
                  <p className="font-semibold text-[#0f141a] dark:text-gray-200">Analyze Property Links</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Add property links to get instant feedback on their financing potential.</p>
                  <Link to="/search" className="mt-2 flex h-10 w-full items-center justify-center overflow-hidden rounded-lg bg-primary px-4 text-sm font-bold leading-normal tracking-[0.015em] text-white hover:bg-primary/90">
                    <span className="truncate">Go to Search</span>
                  </Link>
                </div>
                <div className="flex flex-col gap-2 rounded-lg border border-gray-200 bg-background-light p-4 dark:border-gray-700 dark:bg-gray-900/50">
                  <p className="font-semibold text-[#0f141a] dark:text-gray-200">Upload Payslips</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Complete your profile by uploading the required documents.</p>
                  <Link to="/documents" className="mt-2 flex h-10 w-full items-center justify-center overflow-hidden rounded-lg bg-primary/20 px-4 text-sm font-bold leading-normal tracking-[0.015em] text-primary hover:bg-primary/30 dark:bg-primary/30 dark:text-blue-200">
                    <span className="truncate">Upload</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-4 p-4">
          <h3 className="mb-4 text-xl font-bold leading-tight tracking-[-0.015em] text-[#0f141a] dark:text-white">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
            <Link to="/documents" className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:bg-gray-800">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-300">
                <span className="material-symbols-outlined">folder_open</span>
              </div>
              <div>
                <p className="font-bold text-[#0f141a] dark:text-white">Document Hub</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Manage your uploaded documents</p>
              </div>
              <span className="material-symbols-outlined ml-auto text-gray-400 dark:text-gray-500">arrow_forward_ios</span>
            </Link>
            <Link to="/chat" className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:bg-gray-800">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-300">
                <span className="material-symbols-outlined">chat</span>
              </div>
              <div>
                <p className="font-bold text-[#0f141a] dark:text-white">Chat with an Advisor</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Get help from our experts</p>
              </div>
              <span className="material-symbols-outlined ml-auto text-gray-400 dark:text-gray-500">arrow_forward_ios</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;