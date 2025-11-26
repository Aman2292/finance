import React from 'react';

const Documents: React.FC = () => {
  return (
    <div className="px-6 py-8 sm:px-10 lg:px-20 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap justify-between gap-4">
          <h1 className="min-w-72 text-4xl font-black leading-tight tracking-[-0.033em] text-gray-900 dark:text-white">Your Document Checklist</h1>
        </div>
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="w-full space-y-8 lg:w-2/3">
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Personal Documents</h2>
              <div className="flex items-center gap-4 rounded-lg border border-transparent bg-white px-4 py-3 shadow-sm dark:bg-background-dark/80">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-500">
                  <span className="material-symbols-outlined text-2xl">check_circle</span>
                </div>
                <div className="flex-grow">
                  <p className="text-base font-medium leading-normal text-gray-900 dark:text-white">Personalausweis (ID Card)</p>
                  <p className="text-sm font-normal leading-normal text-green-600 dark:text-green-500">Approved</p>
                </div>
                <div className="shrink-0">
                  <button className="flex size-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
                    <span className="material-symbols-outlined text-xl">more_horiz</span>
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-lg border border-transparent bg-white px-4 py-3 shadow-sm dark:bg-background-dark/80">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-yellow-100 text-yellow-600 dark:bg-yellow-900/50 dark:text-yellow-500">
                  <span className="material-symbols-outlined text-2xl">hourglass_top</span>
                </div>
                <div className="flex-grow">
                  <p className="text-base font-medium leading-normal text-gray-900 dark:text-white">Lohnabrechnung (Payslip) - November 2023</p>
                  <p className="text-sm font-normal leading-normal text-yellow-600 dark:text-yellow-500">In Verification</p>
                </div>
                <div className="shrink-0">
                  <button className="flex size-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
                    <span className="material-symbols-outlined text-xl">more_horiz</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">Property Documents</h2>
              <div className="flex items-center gap-4 rounded-lg border border-transparent bg-white px-4 py-3 shadow-sm dark:bg-background-dark/80">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                  <span className="material-symbols-outlined text-2xl">cloud_done</span>
                </div>
                <div className="flex-grow">
                  <p className="text-base font-medium leading-normal text-gray-900 dark:text-white">Grundbuchauszug (Land Register)</p>
                  <p className="text-sm font-normal leading-normal text-gray-500 dark:text-gray-400">Uploaded</p>
                </div>
                <div className="shrink-0">
                  <button className="flex size-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
                    <span className="material-symbols-outlined text-xl">more_horiz</span>
                  </button>
                </div>
              </div>
              <div className="flex flex-col gap-3 rounded-lg border border-red-200 bg-white p-4 shadow-sm dark:border-red-900/50 dark:bg-background-dark/80">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-500">
                    <span className="material-symbols-outlined text-2xl">error</span>
                  </div>
                  <div className="flex-grow">
                    <p className="text-base font-medium leading-normal text-gray-900 dark:text-white">Energy Certificate</p>
                    <p className="text-sm font-normal leading-normal text-red-600 dark:text-red-500">Action Required</p>
                  </div>
                  <div className="shrink-0">
                    <button className="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white hover:bg-primary/90">Upload New</button>
                  </div>
                </div>
                <div className="pl-16">
                  <p className="text-sm text-red-700 dark:text-red-400">Expired (2018). Please upload a current one.</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 rounded-lg border border-primary/20 bg-white p-4 shadow-sm dark:border-primary/50 dark:bg-background-dark/80">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-300">
                    <span className="material-symbols-outlined text-2xl">upload_file</span>
                  </div>
                  <div className="flex-grow">
                    <p className="text-base font-medium leading-normal text-gray-900 dark:text-white">Teilungserklärung for Unit 2 (Garage)</p>
                    <p className="text-sm font-normal leading-normal text-primary dark:text-blue-300">Required (AI Detected)</p>
                  </div>
                  <div className="shrink-0">
                    <button className="rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white hover:bg-primary/90">Upload</button>
                  </div>
                </div>
                <div className="pl-16">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Based on Land Register analysis.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full self-start space-y-6 lg:sticky lg:top-24 lg:w-1/3">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-background-dark/80">
              <div className="flex h-48 flex-col items-center justify-center rounded-lg border-2 border-dashed border-primary/40 p-8 text-center dark:border-primary/60">
                <span className="material-symbols-outlined text-4xl text-primary dark:text-blue-300">cloud_upload</span>
                <p className="mt-2 font-semibold text-gray-800 dark:text-gray-200">Drag & Drop Files Here</p>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">or <a className="font-semibold text-primary hover:underline dark:text-blue-400" href="#">Browse Files</a></p>
              </div>
              <p className="mt-4 text-center text-xs text-gray-400 dark:text-gray-500">Accepted file types: PDF, JPG, PNG. Max size 10MB.</p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-background-dark/80">
              <h3 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">Upload History</h3>
              <div className="-mr-2 max-h-96 overflow-y-auto pr-2">
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-500">
                      <span className="material-symbols-outlined text-xl">check</span>
                    </div>
                    <div className="flex-grow">
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Payslip - December 2023.pdf</p>
                      <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">Today, 14:02</p>
                      <div className="mt-1 flex items-center gap-2">
                        <div className="size-1.5 rounded-full bg-green-500"></div>
                        <p className="text-xs font-medium text-green-600 dark:text-green-500">Uploaded</p>
                      </div>
                    </div>
                    <button className="flex size-8 shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
                      <span className="material-symbols-outlined text-lg">visibility</span>
                    </button>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-yellow-100 text-yellow-600 dark:bg-yellow-900/50 dark:text-yellow-500">
                      <span className="material-symbols-outlined text-xl">hourglass_top</span>
                    </div>
                    <div className="flex-grow">
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Grundbuchauszug_Update.pdf</p>
                      <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">Today, 13:58</p>
                      <div className="mt-1 flex items-center gap-2">
                        <div className="size-1.5 animate-pulse rounded-full bg-yellow-500"></div>
                        <p className="text-xs font-medium text-yellow-600 dark:text-yellow-500">Processing</p>
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-500">
                      <span className="material-symbols-outlined text-xl">error</span>
                    </div>
                    <div className="flex-grow">
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">Energy_Certificate_2024.jpg</p>
                      <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">Yesterday, 16:20</p>
                      <div className="mt-1 flex items-center gap-2">
                        <div className="size-1.5 rounded-full bg-red-500"></div>
                        <p className="text-xs font-medium text-red-600 dark:text-red-500">Failed</p>
                      </div>
                    </div>
                    <button className="flex size-8 shrink-0 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800">
                      <span className="material-symbols-outlined text-lg">replay</span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Documents;