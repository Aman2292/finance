import React from 'react';

const PayoutTracker: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 px-6 py-8 md:px-10 lg:flex-row lg:px-20">
      <div className="flex w-full flex-col gap-6 lg:w-2/3">
        <h1 className="text-[32px] font-bold leading-tight tracking-light text-gray-900 dark:text-white">Your Loan Payout Progress</h1>
        <div className="w-full">
          <div className="flex items-start justify-between">
            <div className="relative flex flex-col items-center">
              <div className="mb-2 flex size-8 items-center justify-center rounded-full bg-primary text-white">
                <span className="material-symbols-outlined text-base">check</span>
              </div>
              <p className="text-center text-xs font-semibold text-gray-800 dark:text-gray-200">Bank Approval</p>
            </div>
            <div className="mt-3.5 h-1 flex-1 bg-primary"></div>
            <div className="relative flex flex-col items-center">
              <div className="mb-2 flex size-8 items-center justify-center rounded-full bg-primary text-white">
                <span className="material-symbols-outlined text-base">check</span>
              </div>
              <p className="text-center text-xs font-semibold text-gray-800 dark:text-gray-200">Notary Appointment</p>
            </div>
            <div className="mt-3.5 h-1 flex-1 bg-primary"></div>
            <div className="relative flex flex-col items-center">
              <div className="mb-2 flex size-8 items-center justify-center rounded-full bg-primary text-white ring-4 ring-primary/30" style={{fontVariationSettings: "'FILL' 1"}}>
                <span className="material-symbols-outlined text-base">edit_document</span>
              </div>
              <p className="text-center text-xs font-bold text-primary">Payment Triggers</p>
            </div>
            <div className="mt-3.5 h-1 flex-1 bg-gray-200 dark:bg-gray-700"></div>
            <div className="relative flex flex-col items-center">
              <div className="mb-2 flex size-8 items-center justify-center rounded-full bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400">
                <span className="material-symbols-outlined text-base">payments</span>
              </div>
              <p className="text-center text-xs font-medium text-gray-500 dark:text-gray-400">Fund Disbursement</p>
            </div>
            <div className="mt-3.5 h-1 flex-1 bg-gray-200 dark:bg-gray-700"></div>
            <div className="relative flex flex-col items-center">
              <div className="mb-2 flex size-8 items-center justify-center rounded-full bg-gray-200 text-gray-500 dark:bg-gray-700 dark:text-gray-400">
                <span className="material-symbols-outlined text-base">key</span>
              </div>
              <p className="text-center text-xs font-medium text-gray-500 dark:text-gray-400">Keys Handover</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-[0_2px_4px_rgba(0,0,0,0.05)] dark:bg-background-dark/80 dark:shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
          <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-1">
            <p className="text-lg font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-white">Action Required: Final Documents</p>
            <p className="text-base font-normal leading-normal text-gray-600 dark:text-gray-400">
                We need confirmation documents from the Notary and Tax Office to trigger the transfer of funds.
            </p>
          </div>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-[0_2px_4px_rgba(0,0,0,0.05)] dark:bg-background-dark/80 dark:shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
          <p className="mb-4 text-lg font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-white">Document Upload Checklist</p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4 dark:bg-gray-800/50">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-green-500">check_circle</span>
                <div>
                  <p className="font-medium text-gray-800 dark:text-gray-200">Fälligkeitsmitteilung (Payment Due Notice)</p>
                  <p className="text-xs text-green-600 dark:text-green-400">Approved</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4 dark:bg-gray-800/50">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-yellow-500">schedule</span>
                <div>
                  <p className="font-medium text-gray-800 dark:text-gray-200">Proof of Own Equity Payment</p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-400">Uploaded - Pending Review</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4 dark:bg-gray-800/50">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gray-400 dark:text-gray-500">upload_file</span>
                <p className="font-medium text-gray-800 dark:text-gray-200">Broker Invoice + Proof of Payment</p>
              </div>
              <button className="flex h-9 items-center justify-center gap-2 rounded-lg bg-primary/20 px-4 text-sm font-bold leading-normal tracking-[0.015em] text-primary dark:bg-primary/30 dark:text-white">
                <span>Upload</span>
              </button>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4 dark:bg-gray-800/50">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gray-400 dark:text-gray-500">upload_file</span>
                <p className="font-medium text-gray-800 dark:text-gray-200">Land Transfer Tax Invoice + Proof of Payment</p>
              </div>
              <button className="flex h-9 items-center justify-center gap-2 rounded-lg bg-primary/20 px-4 text-sm font-bold leading-normal tracking-[0.015em] text-primary dark:bg-primary/30 dark:text-white">
                <span>Upload</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <aside className="flex w-full flex-col gap-6 lg:w-1/3">
        <div className="rounded-lg bg-white p-6 shadow-[0_2px_4px_rgba(0,0,0,0.05)] dark:bg-background-dark/80 dark:shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
          <p className="mb-4 text-lg font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-white">Payout Details</p>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Approved Loan Amount:</span>
              <span className="font-semibold text-gray-800 dark:text-gray-200">€485,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Remaining Equity Required:</span>
              <span className="font-semibold text-gray-800 dark:text-gray-200">€15,000</span>
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3 rounded-lg bg-yellow-100/60 p-3 dark:bg-yellow-500/20">
            <span className="material-symbols-outlined mt-0.5 text-yellow-600 dark:text-yellow-400">warning</span>
            <p className="text-sm text-yellow-800 dark:text-yellow-300">The bank transfers the funds only AFTER ALL 4 DOCUMENTS above are Approved.</p>
          </div>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-[0_2px_4px_rgba(0,0,0,0.05)] dark:bg-background-dark/80 dark:shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
          <p className="mb-4 text-lg font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-white">Key Contacts</p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDPN2W04a3OjY8dV22F3SrZpEk3jkAkBOf6pIQLLC7OGCzt2rntD7MbT5c3GaP_adZD9pgRiPxJbc5L1v1UWGJdr1L92mFX8l7T50NUJtjyjINqDNnVefXWiPtFkDnT4ui3CRk7MsgVnFoINqw4GAA0TuBup61dPDG2Yud-eqVt1kN3SfkGTRWBNMEsEyAhM0ywYluEqwz5HUzzb196rD3HJJzXfClfEqVC-yg4NCa4XIscs89pUbewiOhCzJ3uKV2xRK2tKs58MNo")'}}></div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-gray-200">Nicole Teßmann</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Loan Support Specialist</p>
                <p className="text-sm text-primary dark:text-primary/80">+49 123 456789</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full bg-cover bg-center bg-no-repeat" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuApZq2s0OqG-3wu6Eu4emtxT4BCTPu69csVwkIs7fFR4_umx-FqsXU9n5o57mKegfWyyM2n_ZdHfCOCGoLMe19_WUb7u21v6jNckqbOzrAYiI8CNJu-LCtvQ1RopS_Eaeer0uOCPa_BK2H7aS7SbE8ZggURiRyHik57lPe4WJsojq-yskTKQA4qZFFPL12GjcSVtRVpfnnIsJcuiRJGcsZJz79wJjorya0P4Pnoqtn--jvlzEIyLtvjCARABPMExGRj5xUWeKGXNp0")'}}></div>
              <div>
                <p className="font-semibold text-gray-800 dark:text-gray-200">Dr. Klaus Richter</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Notary</p>
                <p className="text-sm text-primary dark:text-primary/80">+49 987 654321</p>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-[0_2px_4px_rgba(0,0,0,0.05)] dark:bg-background-dark/80 dark:shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
          <p className="mb-4 text-lg font-bold leading-tight tracking-[-0.015em] text-gray-900 dark:text-white">Important Dates</p>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600 dark:text-gray-400">Notary Appointment:</span>
              <span className="font-semibold text-gray-800 dark:text-gray-200">15. August 2024</span>
            </div>
            <div className="flex items-start justify-between">
              <span className="text-gray-600 dark:text-gray-400">Expected Payout Date:</span>
              <span className="text-right font-semibold text-gray-800 dark:text-gray-200">Within 3 days of document approval</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default PayoutTracker;