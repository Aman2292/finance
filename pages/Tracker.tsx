import React from 'react';

const Tracker: React.FC = () => {
  return (
    <div className="px-6 py-8 sm:px-10 lg:px-20 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap justify-between gap-3">
          <h1 className="min-w-72 text-4xl font-black leading-tight tracking-[-0.033em] text-[#123456] dark:text-gray-100">Your Path to Ownership</h1>
        </div>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-8 lg:col-span-2">
            
            {/* Timeline */}
            <div className="flex flex-col gap-3 rounded-lg bg-white p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:bg-gray-800 dark:shadow-none">
              <div className="flex flex-col justify-between gap-2 text-xs font-medium text-gray-500 sm:flex-row dark:text-gray-400">
                <p className="flex items-center gap-1.5 text-green-600 dark:text-green-400"><span className="material-symbols-outlined text-base" style={{fontVariationSettings: "'FILL' 1"}}>check_circle</span>Bank Approval</p>
                <p className="font-bold text-primary dark:text-blue-300">Notary Draft Review</p>
                <p>Notary Appointment</p>
                <p>Purchase Price Payout</p>
                <p>Keys Handover</p>
              </div>
              <div className="mt-2 rounded-full bg-gray-200 dark:bg-gray-700">
                <div className="h-2 rounded-full bg-primary" style={{width: '30%'}}></div>
              </div>
            </div>

            {/* Document Upload Area */}
            <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:bg-gray-800 dark:shadow-none">
              <div className="p-6">
                <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] text-[#123456] dark:text-gray-100">Review Your Purchase Contract</h2>
                <p className="mt-2 text-base font-normal leading-normal text-gray-600 dark:text-gray-300">Upload the notary draft to get an AI-powered audit of the key clauses and potential risks.</p>
              </div>
              <div className="px-6 pb-6">
                <div className="flex w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-background-light p-6 text-center dark:border-gray-600 dark:bg-gray-900/50">
                  <span className="material-symbols-outlined text-4xl text-primary">upload_file</span>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300"><span className="font-semibold text-primary">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">PDF (MAX. 10MB)</p>
                </div>
              </div>
              
              {/* Audit Results */}
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 border-t border-[#E0E0E0] p-6 md:grid-cols-[25%_1fr] dark:border-gray-700">
                <div className="col-span-1 grid grid-cols-subgrid md:col-span-2">
                  <p className="text-sm font-normal text-gray-500 dark:text-gray-400">AI Audit Result:</p>
                  <p className="text-sm font-normal text-[#333333] dark:text-gray-200">Here is a summary of the key contract points:</p>
                </div>
                <div className="col-span-1 grid grid-cols-subgrid border-t border-[#E0E0E0] pt-5 md:col-span-2 dark:border-gray-700">
                  <p className="text-sm font-normal text-gray-500 dark:text-gray-400">Purchase Price:</p>
                  <p className="text-sm font-normal text-[#333333] dark:text-gray-200">€485,000</p>
                </div>
                <div className="col-span-1 grid grid-cols-subgrid border-t border-[#E0E0E0] pt-5 md:col-span-2 dark:border-gray-700">
                  <p className="text-sm font-normal text-gray-500 dark:text-gray-400">Possession Date:</p>
                  <p className="text-sm font-normal text-[#333333] dark:text-gray-200">01.01.2025</p>
                </div>
              </div>

              {/* Warning */}
              <div className="m-6 mt-0 flex items-start gap-3 rounded-lg border border-yellow-300 bg-yellow-50 p-4 dark:border-yellow-700/50 dark:bg-yellow-900/30">
                <span className="material-symbols-outlined mt-0.5 text-yellow-600 dark:text-yellow-400">warning</span>
                <div>
                  <p className="text-sm font-bold text-yellow-800 dark:text-yellow-200">AI Detected:</p>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">Ensure "Belastungsvollmacht" is present for mortgage registration.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="flex flex-col gap-8">
            <div className="rounded-lg bg-white p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:bg-gray-800 dark:shadow-none">
              <h3 className="text-lg font-bold text-[#123456] dark:text-gray-100">Next Up</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">Your broker is reviewing the notary draft. We will notify you for next steps.</p>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:bg-gray-800 dark:shadow-none">
              <h3 className="text-lg font-bold text-[#123456] dark:text-gray-100">Key Contacts</h3>
              <div className="mt-4 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDy5D2sotKe2rQziq1irxb3Ovtk3hYCPHYy8sK9kbQg_tWDMuMzyOjzeEICCfeAPZ_jM_3i21bG2t03vUSro-MqFz8D8LTwtiW9hK8YncwlmTi3cfCeiJd6VX1_Y0eiLnv2IYALYTMSjQth94WUyqxCRbSGU_OYWSmDhRcqyx01H65FY-wNohg6C_9DoLn9D2GCDB9lc4W3HmgOFk_pdNtzuRWnk9kFAySBhJ3uF7D1BjQRMTNFgg4HdBP3MY5M6_Ur9GlcI45DkTI")'}}></div>
                  <div>
                    <p className="text-sm font-semibold text-[#333333] dark:text-gray-200">Anna Müller</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Mortgage Broker</p>
                    <div className="mt-1 flex items-center gap-1 text-sm text-primary dark:text-blue-300">
                      <span className="material-symbols-outlined text-base">call</span>
                      <span>+49 123 456789</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuArJe31rmTh22bwvNLQMTW7-7sQmaouUhUL_uorlL-nD9BiTxFIlfJOYAxk-BOngJtP97SCwkX9JYV-h_GnoZeHpy8rE0E1ZiYzDU0XtIrYrHpgVTQywEBv9EnRUd-i-Z9AZDko-nBZwuOkNRMcUPjMSRQqSt3n93OU9SNbIvYbAZ5BKpC5w1HUbPwQZnfsX29UHRdE0sNLMG2OAGDWZjOv5V79SYRLRNkQVb8vCUURdiv_mhjDzJd959koBdLVlpPi7EkjO1EcG2w")'}}></div>
                  <div>
                    <p className="text-sm font-semibold text-[#333333] dark:text-gray-200">Dr. Klaus Richter</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Notary</p>
                    <div className="mt-1 flex items-center gap-1 text-sm text-primary dark:text-blue-300">
                      <span className="material-symbols-outlined text-base">call</span>
                      <span>+49 987 654321</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-white p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)] dark:bg-gray-800 dark:shadow-none">
              <h3 className="text-lg font-bold text-[#123456] dark:text-gray-100">Important Dates</h3>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined mt-0.5 text-lg text-primary dark:text-blue-300">calendar_month</span>
                  <div>
                    <p className="text-sm font-semibold text-[#333333] dark:text-gray-200">Notary Appointment:</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">15.12.2025</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined mt-0.5 text-lg text-primary dark:text-blue-300">payments</span>
                  <div>
                    <p className="text-sm font-semibold text-[#333333] dark:text-gray-200">Purchase Price Due:</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">YY.YY.YYYY</p>
                  </div>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Tracker;