import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Simplified mapping for major German cities
const CITY_DATA: Record<string, { state: string; tax: number }> = {
  'berlin': { state: 'Berlin', tax: 6.0 },
  'munich': { state: 'Bavaria', tax: 3.5 },
  'münchen': { state: 'Bavaria', tax: 3.5 },
  'hamburg': { state: 'Hamburg', tax: 5.5 },
  'frankfurt': { state: 'Hesse', tax: 6.0 },
  'frankfurt am main': { state: 'Hesse', tax: 6.0 },
  'cologne': { state: 'North Rhine-Westphalia', tax: 6.5 },
  'köln': { state: 'North Rhine-Westphalia', tax: 6.5 },
  'stuttgart': { state: 'Baden-Württemberg', tax: 5.0 },
  'leipzig': { state: 'Saxony', tax: 5.5 },
  'dresden': { state: 'Saxony', tax: 5.5 },
  'dusseldorf': { state: 'North Rhine-Westphalia', tax: 6.5 },
  'düsseldorf': { state: 'North Rhine-Westphalia', tax: 6.5 },
  'bremen': { state: 'Bremen', tax: 5.0 },
  'hannover': { state: 'Lower Saxony', tax: 5.0 },
  'nuremberg': { state: 'Bavaria', tax: 3.5 },
  'nürnberg': { state: 'Bavaria', tax: 3.5 },
};

const Calculator: React.FC = () => {
  const navigate = useNavigate();

  // --- Step 1: Location & Ancillary ---
  const [city, setCity] = useState('Berlin');
  const [federalState, setFederalState] = useState('Berlin');
  const [transferTax, setTransferTax] = useState(6.0);
  const [hasBroker, setHasBroker] = useState(false);
  const [brokerFee, setBrokerFee] = useState(3.57); // 3.57% including VAT is common
  
  // --- Step 2: Income & Max EMI ---
  const [netIncome, setNetIncome] = useState(4500);
  const [kids, setKids] = useState(0);
  const [existingEMI, setExistingEMI] = useState(0);
  const [equity, setEquity] = useState(100000);

  // --- Step 3: Loan Config ---
  const [interestRate, setInterestRate] = useState(4.0);
  const [repaymentRate, setRepaymentRate] = useState(2.0);

  // --- Computed Values ---
  const notaryFee = 2.0;
  const ancillaryPercent = transferTax + notaryFee + (hasBroker ? brokerFee : 0);
  
  // Calculation: (Net + Kids*255) * 45% - ExistingEMI
  const totalMonthlyIncome = netIncome -1250 + (kids * 255);
  const maxMonthlyRate = Math.max(0, (totalMonthlyIncome * 0.45) - existingEMI);
  
  // Calculation: MaxEMI * 12 / ((Interest + Repayment)/100)
  const emiPercent = interestRate + repaymentRate;
  const totalLoanAmount = emiPercent > 0 ? (maxMonthlyRate * 12) / (emiPercent / 100) : 0;
  
  // Max Purchase Price (derived): (Loan + Equity) / (1 + Ancillary%)
  // Logic: You pay Price + Price*Ancillary% = Loan + Equity
  // Price * (1 + Ancillary%) = Loan + Equity
  const maxPurchasePrice = (totalLoanAmount + equity) / (1 + (ancillaryPercent / 100));

  // --- Effects ---
  useEffect(() => {
    const lowerCity = city.toLowerCase().trim();
    const data = CITY_DATA[lowerCity];
    if (data) {
      setFederalState(data.state);
      setTransferTax(data.tax);
    } else {
      // Default fallback if unknown city (could be improved with API)
      if (city.length > 3) {
        setFederalState('Unknown (Defaulting)');
        setTransferTax(5.0);
      }
    }
  }, [city]);

  const handleSearchProperties = () => {
    navigate('/search', { 
      state: { 
        city: city, 
        maxPrice: maxPurchasePrice 
      } 
    });
  };

  return (
    <div className="flex-1 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-4xl font-black leading-tight tracking-[-0.033em] text-[#1A1A1A] dark:text-white">Eligibility Calculator</h1>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* LEFT COLUMN: INPUTS */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            
            {/* Screen 1: Location & Costs */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-2 dark:border-gray-700">
                <div className="flex size-8 items-center justify-center rounded-full bg-primary text-white">1</div>
                <h2 className="text-xl font-bold text-[#1A1A1A] dark:text-white">Location & Ancillary Costs</h2>
              </div>
              
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <label className="flex flex-col">
                  <span className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">City</span>
                  <input 
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-12 rounded-lg border border-gray-300 bg-white px-4 text-base focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    placeholder="e.g. Berlin"
                  />
                </label>
                
                <div className="flex flex-col rounded-lg bg-gray-50 p-3 dark:bg-gray-700/50">
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Federal State</span>
                  <span className="text-base font-bold text-gray-900 dark:text-white">{federalState}</span>
                  <div className="mt-1 flex justify-between text-xs">
                    <span className="text-gray-500 dark:text-gray-400">Transfer Tax:</span>
                    <span className="font-mono font-bold text-primary dark:text-blue-300">{transferTax}%</span>
                  </div>
                </div>

                <div className="col-span-1 md:col-span-2">
                  <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-600">
                    <span className="text-base font-medium text-gray-900 dark:text-gray-200">Is a Broker involved?</span>
                    <label className="relative inline-flex cursor-pointer items-center">
                      <input 
                        type="checkbox" 
                        className="peer sr-only"
                        checked={hasBroker}
                        onChange={(e) => setHasBroker(e.target.checked)}
                      />
                      <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white dark:bg-gray-700 dark:border-gray-600"></div>
                    </label>
                  </div>
                  
                  {hasBroker && (
                    <div className="mt-4 animate-in fade-in slide-in-from-top-2">
                      <label className="flex flex-col">
                        <span className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Broker Fee (%)</span>
                        <input 
                          type="number"
                          value={brokerFee}
                          onChange={(e) => setBrokerFee(Number(e.target.value))}
                          className="h-12 rounded-lg border border-gray-300 bg-white px-4 text-base focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                        />
                      </label>
                    </div>
                  )}
                  
                  <div className="mt-4 flex items-center justify-between rounded-md bg-blue-50 px-4 py-3 text-sm text-blue-900 dark:bg-blue-900/20 dark:text-blue-200">
                    <span>Total Ancillary Costs:</span>
                    <span className="font-bold">{ancillaryPercent.toFixed(2)}%</span>
                  </div>
                  <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">Includes {transferTax}% tax + 2% notary {hasBroker ? `+ ${brokerFee}% broker` : ''}</p>
                </div>
              </div>
            </div>

            {/* Screen 2: Income */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-2 dark:border-gray-700">
                <div className="flex size-8 items-center justify-center rounded-full bg-primary text-white">2</div>
                <h2 className="text-xl font-bold text-[#1A1A1A] dark:text-white">Financial Details</h2>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <label className="flex flex-col">
                  <span className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Net Monthly Income</span>
                  <div className="relative">
                    <input 
                      type="number"
                      value={netIncome}
                      onChange={(e) => setNetIncome(Number(e.target.value))}
                      className="h-12 w-full rounded-lg border border-gray-300 bg-white pl-4 pr-8 text-base focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                    <span className="absolute right-4 top-3 text-gray-500">€</span>
                  </div>
                </label>

                <label className="flex flex-col">
                  <span className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Number of Children</span>
                  <input 
                    type="number"
                    value={kids}
                    onChange={(e) => setKids(Number(e.target.value))}
                    className="h-12 rounded-lg border border-gray-300 bg-white px-4 text-base focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  />
                  <span className="mt-1 text-xs text-gray-500 dark:text-gray-400">+€255 allowance per child</span>
                </label>

                <label className="flex flex-col">
                  <span className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Existing Loan Payments (EMI)</span>
                  <div className="relative">
                    <input 
                      type="number"
                      value={existingEMI}
                      onChange={(e) => setExistingEMI(Number(e.target.value))}
                      className="h-12 w-full rounded-lg border border-gray-300 bg-white pl-4 pr-8 text-base focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                    <span className="absolute right-4 top-3 text-gray-500">€</span>
                  </div>
                </label>

                <label className="flex flex-col">
                  <span className="mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">Available Equity</span>
                  <div className="relative">
                    <input 
                      type="number"
                      value={equity}
                      onChange={(e) => setEquity(Number(e.target.value))}
                      className="h-12 w-full rounded-lg border border-gray-300 bg-white pl-4 pr-8 text-base focus:border-primary focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                    <span className="absolute right-4 top-3 text-gray-500">€</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Screen 3: Mortgage Params */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
              <div className="mb-4 flex items-center gap-2 border-b border-gray-100 pb-2 dark:border-gray-700">
                <div className="flex size-8 items-center justify-center rounded-full bg-primary text-white">3</div>
                <h2 className="text-xl font-bold text-[#1A1A1A] dark:text-white">Mortgage Settings</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="mb-2 flex justify-between">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Interest Rate</span>
                    <span className="text-sm font-bold text-primary dark:text-blue-300">{interestRate}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="2" 
                    max="8" 
                    step="0.05" 
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-primary dark:bg-gray-700"
                  />
                  <div className="mt-2 flex justify-between text-xs text-gray-400">
                    <span>2%</span>
                    <span>8%</span>
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex justify-between">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Repayment Rate (Tilgung)</span>
                    <span className="text-sm font-bold text-primary dark:text-blue-300">{repaymentRate}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="5" 
                    step="0.1" 
                    value={repaymentRate}
                    onChange={(e) => setRepaymentRate(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-primary dark:bg-gray-700"
                  />
                  <div className="mt-2 flex justify-between text-xs text-gray-400">
                    <span>1%</span>
                    <span>5%</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: RESULTS */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 flex flex-col gap-6 rounded-xl bg-blue-50 p-8 text-[#123456] shadow-xl dark:bg-blue-900/20 dark:text-white">
              <div>
                <h3 className="mb-1 text-sm font-medium text-gray-600 dark:text-blue-200">Max Monthly Rate (MaxEMI)</h3>
                <p className="text-5xl font-black tracking-tight text-[#123456] dark:text-white">€{Math.round(maxMonthlyRate).toLocaleString()}</p>
                <p className="mt-2 text-xs text-gray-500 opacity-80 dark:text-blue-200">
                   (Income + Kids) × 45% - Liabilities
                </p>
              </div>

              <div className="h-px bg-blue-200 dark:bg-blue-700"></div>

              <div>
                <h3 className="mb-1 text-sm font-medium text-gray-600 dark:text-blue-200">Total Loan Amount</h3>
                <p className="text-4xl font-bold text-[#123456] dark:text-white">€{Math.round(totalLoanAmount).toLocaleString()}</p>
                <div className="mt-2 flex items-center gap-2 text-sm text-gray-600 dark:text-blue-100">
                  <span className="material-symbols-outlined text-sm">info</span>
                  <span>Based on {emiPercent.toFixed(2)}% yearly annuity</span>
                </div>
              </div>

               <div className="h-px bg-blue-200 dark:bg-blue-700"></div>

              <div>
                <h3 className="mb-1 text-sm font-medium text-gray-600 dark:text-blue-200">Max Property Price</h3>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">€{Math.round(maxPurchasePrice).toLocaleString()}</p>
                 <p className="mt-1 text-xs text-gray-500 opacity-80 dark:text-blue-200">
                   Includes your €{equity.toLocaleString()} equity & covers {ancillaryPercent.toFixed(2)}% ancillary costs
                </p>
              </div>

              <div className="mt-4 flex flex-col gap-3">
                <button className="flex h-12 w-full items-center justify-center rounded-lg bg-white text-base font-bold text-primary shadow-sm transition-colors hover:bg-gray-50 dark:bg-blue-600 dark:text-white dark:hover:bg-blue-700">
                  Fetch Pre-Approval
                </button>
                <button 
                  onClick={handleSearchProperties}
                  className="flex h-12 w-full items-center justify-center rounded-lg bg-primary text-base font-bold text-white transition-colors hover:bg-primary/90"
                >
                  Search Properties
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Calculator;