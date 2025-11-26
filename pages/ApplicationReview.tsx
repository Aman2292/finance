import React from 'react';

const ApplicationReview: React.FC = () => {
  return (
    <div className="flex flex-1 justify-center py-5 sm:px-4 md:px-10 lg:px-20 xl:px-40">
      <div className="flex max-w-[960px] flex-1 flex-col">
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <div className="flex min-w-72 flex-col gap-3">
            <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] text-gray-900 dark:text-gray-100">Review Your Application Details</h1>
            <p className="text-base font-normal leading-normal text-gray-600 dark:text-gray-400">All data is AI-extracted and verified.</p>
          </div>
        </div>
        <div className="mt-8 space-y-8">
          <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-background-dark">
            <h2 className="pb-3 text-[22px] font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-gray-100">Personal Information</h2>
            <div className="grid grid-cols-[30%_1fr] gap-x-6">
              <div className="col-span-2 grid grid-cols-subgrid border-t border-t-gray-200 py-5 dark:border-t-gray-700">
                <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">Name</p>
                <p className="text-sm font-normal leading-normal text-gray-800 dark:text-gray-200">Rakesh Sharma</p>
              </div>
              <div className="col-span-2 grid grid-cols-subgrid border-t border-t-gray-200 py-5 dark:border-t-gray-700">
                <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">Address</p>
                <p className="text-sm font-normal leading-normal text-gray-800 dark:text-gray-200">123 Main St, Berlin, Germany 10115</p>
              </div>
              <div className="col-span-2 grid grid-cols-subgrid border-t border-t-gray-200 py-5 dark:border-t-gray-700">
                <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">Residency Status</p>
                <p className="text-sm font-normal leading-normal text-gray-800 dark:text-gray-200">Permanent Resident</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-background-dark">
            <h2 className="pb-3 text-[22px] font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-gray-100">Financial Information</h2>
            <div className="grid grid-cols-[30%_1fr] gap-x-6">
              <div className="col-span-2 grid grid-cols-subgrid border-t border-t-gray-200 py-5 dark:border-t-gray-700">
                <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">Net Income</p>
                <p className="text-sm font-normal leading-normal text-gray-800 dark:text-gray-200">€ 5,500 / month</p>
              </div>
              <div className="col-span-2 grid grid-cols-subgrid border-t border-t-gray-200 py-5 dark:border-t-gray-700">
                <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">Available Equity</p>
                <p className="text-sm font-normal leading-normal text-gray-800 dark:text-gray-200">€ 85,000</p>
              </div>
              <div className="col-span-2 grid grid-cols-subgrid border-t border-t-gray-200 py-5 dark:border-t-gray-700">
                <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">Existing Loan Payments</p>
                <p className="text-sm font-normal leading-normal text-gray-800 dark:text-gray-200">€ 350 / month</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-background-dark">
            <h2 className="pb-3 text-[22px] font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-gray-100">Property Details</h2>
            <div className="grid grid-cols-[30%_1fr] gap-x-6">
              <div className="col-span-2 grid grid-cols-subgrid border-t border-t-gray-200 py-5 dark:border-t-gray-700">
                <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">Property Address</p>
                <p className="text-sm font-normal leading-normal text-gray-800 dark:text-gray-200">456 Oak Avenue, Hamburg, Germany 20095</p>
              </div>
              <div className="col-span-2 grid grid-cols-subgrid border-t border-t-gray-200 py-5 dark:border-t-gray-700">
                <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">Purchase Price</p>
                <p className="text-sm font-normal leading-normal text-gray-800 dark:text-gray-200">€ 450,000</p>
              </div>
              <div className="col-span-2 grid grid-cols-subgrid border-t border-t-gray-200 py-5 dark:border-t-gray-700">
                <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">Property Type</p>
                <p className="text-sm font-normal leading-normal text-gray-800 dark:text-gray-200">Apartment</p>
              </div>
            </div>
          </div>
          <div className="mt-10 border-t border-gray-200 pt-6 dark:border-gray-700">
            <div className="text-center">
              <p className="mb-6 mx-auto max-w-lg text-sm text-gray-600 dark:text-gray-400">By clicking 'Submit to Broker', you confirm all information is correct and agree to our terms of service.</p>
              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <button className="flex h-12 w-full min-w-[160px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-gray-200 px-6 text-base font-bold leading-normal tracking-[0.015em] text-gray-800 transition-colors hover:bg-gray-300 sm:w-auto dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600">
                  <span className="truncate">Go Back and Edit</span>
                </button>
                <button className="flex h-12 w-full min-w-[160px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-6 text-base font-bold leading-normal tracking-[0.015em] text-white transition-colors hover:bg-primary/90 sm:w-auto">
                  <span className="truncate">Submit to Broker</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationReview;