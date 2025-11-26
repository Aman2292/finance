
import React, { useMemo } from 'react';
import { useLocation } from 'react-router-dom';

// Base templates for properties without specific price/location
const BASE_PROPERTIES = [
  {
    id: 1,
    title: 'Modern Family Home',
    details: '120 m² • 4 Rooms',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBeqp_OclHsiubWZ8u3GJ6V5NHLY3omQGX6gs83EEb5GasPKlOD1EbGrRUt-WSnxj1A1R5DOoEzZ6JOGza04Yrkf6TzRjAFNZQEu_YFK0M15NN7EqL8BAO3sjpXBu51rMJziY348xGhVXWKiTtLY22WWTj_rRxyoTWtDS5sFQ1PcktKnYx3Dl_errqNzGMlbMcW_gqo8V4Z5miVm4DNSSr398-rO4_eufxmXn9lXJ5nfyyzy3kZo6LquPZnxPNc06BVY3YGSKMFYLA'
  },
  {
    id: 2,
    title: 'Bright & Spacious Apartment',
    details: '95 m² • 3 Rooms',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrVWRvjhTMp1RQxuU86zw4jhpN5rTMFgynIh5OaR8oBchABKEcanrR-iYUMuY2lgoedNWKkI11ZNhmUUDvkrt81qyB2MC2jg1Q2hC1Drai2At8-YQLNlf5Qq2DuCpLtnHKhMLymwIpKKf3OXY35aagSr2tD52Q70ttvrrqIt8kuTARkJs_GwfCo6XjR-ZnXb3UJhGz0Rpa3OAh_2btdvRpmqeTN3MR5cBazkpJwGh4L3zHCSQyBDgTh9ICwrgsK72PgWY6TYlORzA'
  },
  {
    id: 3,
    title: 'Penthouse with Terrace',
    details: '150 m² • 5 Rooms',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAokSHUd9RqY2m5iEtH_lbIKP5VSgNqX2oIOOqruo_-aXEQxEEwAJdux3RF3TVYf295eW2tMqBh51uFNS4MDlfqn1zSAGsIqkUGOoHQ9XrTulYgwV8VeirVbDe2LCgafSYNU5oTcvOTyn0Y1OUPgywhO_pt4xthc9ZihbAAHe9c5qWSrhucyKaiytOOzhC4y7lEt2eh3szUp6-GPT-Q9pVzxjc1Yx9VUv-2OMLMouMIyoamEr2kpx6n7LnjPu9pqRE4UFofY1ZKeoA'
  },
  {
    id: 4,
    title: 'Luxury City Apartment',
    details: '110 m² • 3 Rooms',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSS0Yb74w84APmiu9tkM8XdLYwn70NdsdRjGIYB8sW0U9Dhfa2Yi-w1CMoVmckSjd4hkVgqGWzLp-DtRDvKtlv6_8fmUF4bcA-nwdvbgukQkNcskP7WZqLOOnrf_9jRa8jVm21wt3q52MMonbBha0zWZ9TYD9gF06sgF3ieAxS1G3LceOyqM3Aahzt9vyTkQZ7YeP7Hfp-tpcX79GrI5TNqgWYtCmkz5hR7JUjp4aOkCyUu7bFsgXtBr4pnxRL6iOOLJvgqrUL2lU'
  },
  {
    id: 5,
    title: 'Historic Altbau',
    details: '100 m² • 3.5 Rooms',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCrVWRvjhTMp1RQxuU86zw4jhpN5rTMFgynIh5OaR8oBchABKEcanrR-iYUMuY2lgoedNWKkI11ZNhmUUDvkrt81qyB2MC2jg1Q2hC1Drai2At8-YQLNlf5Qq2DuCpLtnHKhMLymwIpKKf3OXY35aagSr2tD52Q70ttvrrqIt8kuTARkJs_GwfCo6XjR-ZnXb3UJhGz0Rpa3OAh_2btdvRpmqeTN3MR5cBazkpJwGh4L3zHCSQyBDgTh9ICwrgsK72PgWY6TYlORzA'
  }
];

const PropertySearch: React.FC = () => {
  const location = useLocation();
  const state = location.state as { city?: string; maxPrice?: number } | null;
  
  const searchCity = state?.city || 'Berlin';
  const budget = state?.maxPrice || 0;

  // Generate properties based on budget
  // If a budget is provided, we scale the prices to be relevant (e.g., 85% - 100% of budget)
  // If no budget is provided, we use default market prices
  const displayProperties = useMemo(() => {
    return BASE_PROPERTIES.map((prop, index) => {
      let price;
      if (budget > 0) {
        // Generate a price between 85% and 100% of the budget
        // Use a consistent pseudo-random factor based on index to keep prices stable on re-renders
        const factor = 0.85 + ((index * 3 + 1) % 15) / 100;
        price = Math.floor(budget * factor / 1000) * 1000;
      } else {
        // Default prices if no budget passed
        const defaultPrices = [850000, 620000, 1200000, 950000, 780000];
        price = defaultPrices[index % defaultPrices.length];
      }

      // Generate a neighborhood based on index
      const neighborhoods = ['Mitte', 'Prenzlauer Berg', 'Charlottenburg', 'Kreuzberg', 'Friedrichshain'];
      const neighborhood = neighborhoods[index % neighborhoods.length];

      return {
        ...prop,
        price,
        location: `${neighborhood}, ${searchCity}`,
      };
    });
  }, [budget, searchCity]);

  return (
    <div className="px-6 py-8 md:px-10">
      <div className="flex flex-wrap justify-between gap-3 pb-6">
        <p className="min-w-72 text-4xl font-black leading-tight tracking-[-0.033em] text-[#0f141a] dark:text-white">Property Search</p>
      </div>
      
      {/* Search Context Info */}
      <div className="mb-6 flex flex-wrap gap-2">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800 dark:bg-blue-900 dark:text-blue-200">City: {searchCity}</span>
          {budget > 0 && <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800 dark:bg-green-900 dark:text-green-200">Budget: €{Math.round(budget).toLocaleString()}</span>}
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Main Content Area */}
        <div className="w-full lg:w-2/3">
          <div className="h-full rounded-xl bg-white p-4 shadow-sm dark:bg-background-dark">
            <div className="flex h-full flex-col gap-4 md:flex-row">
              <div className="h-64 w-full md:h-auto md:w-2/5">
                <div 
                  className="h-full w-full rounded-lg bg-cover bg-center bg-no-repeat object-cover" 
                  style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDSS0Yb74w84APmiu9tkM8XdLYwn70NdsdRjGIYB8sW0U9Dhfa2Yi-w1CMoVmckSjd4hkVgqGWzLp-DtRDvKtlv6_8fmUF4bcA-nwdvbgukQkNcskP7WZqLOOnrf_9jRa8jVm21wt3q52MMonbBha0zWZ9TYD9gF06sgF3ieAxS1G3LceOyqM3Aahzt9vyTkQZ7YeP7Hfp-tpcX79GrI5TNqgWYtCmkz5hR7JUjp4aOkCyUu7bFsgXtBr4pnxRL6iOOLJvgqrUL2lU")'}}
                ></div>
              </div>
              <div className="h-[70vh] w-full space-y-4 overflow-y-auto md:w-3/5">
                {displayProperties.map((property) => (
                  <div key={property.id} className="flex gap-4 rounded-lg border border-gray-200 bg-background-light p-3 dark:border-gray-700 dark:bg-gray-800/50">
                    <img className="h-28 w-28 shrink-0 rounded-md object-cover" src={property.image} alt={property.title} />
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{property.location}</p>
                      <h4 className="text-lg font-bold text-primary dark:text-blue-300">€ {property.price.toLocaleString()}</h4>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{property.title}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{property.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Sidebar */}
        <div className="w-full lg:w-1/3">
          <div className="space-y-6 rounded-xl bg-white p-6 shadow-sm dark:bg-background-dark">
            <h2 className="text-[22px] font-bold leading-tight tracking-[-0.015em] text-[#0f141a] dark:text-white">Property Analysis</h2>
            <div className="flex flex-col gap-4">
              <label className="flex w-full flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-[#0f141a] dark:text-gray-200">Property Link</p>
                <input className="h-14 flex-1 resize-none overflow-hidden rounded-lg border border-[#E0E0E0] bg-background-light p-[15px] text-base font-normal leading-normal text-[#0f141a] placeholder:text-gray-500 focus:border-primary/80 focus:outline-0 focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-400 dark:focus:border-blue-400" placeholder="Paste ImmoScout or ThinkImmo Link here" />
              </label>
              <button className="flex h-12 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-4 text-base font-bold leading-normal tracking-[0.015em] text-white">
                Analyze Property
              </button>
            </div>
            <div className="my-6 border-t border-[#E0E0E0] dark:border-gray-700"></div>
            <div>
              <h3 className="mb-4 text-lg font-bold leading-tight tracking-[-0.015em] text-[#0f141a] dark:text-white">
                AI Insights {searchCity ? `for ${searchCity}` : 'for Musterstraße 1, Berlin'}
              </h3>
              <div className="space-y-3">
                {/* AI Insight: Pros */}
                <div className="flex items-start gap-3 rounded-lg bg-green-50 p-3 dark:bg-green-900/30">
                  <span className="material-symbols-outlined mt-0.5 text-green-600 dark:text-green-400">thumb_up</span>
                  <div>
                    <p className="font-semibold text-green-800 dark:text-green-300">Pros</p>
                    <ul className="mt-1 list-inside list-disc space-y-1 text-sm text-gray-700 dark:text-gray-300">
                      <li>No Broker Commission</li>
                      <li>Good Energy Efficiency (B)</li>
                    </ul>
                  </div>
                </div>
                {/* AI Insight: Risks */}
                <div className="flex items-start gap-3 rounded-lg bg-red-50 p-3 dark:bg-red-900/30">
                  <span className="material-symbols-outlined mt-0.5 text-red-600 dark:text-red-400">warning</span>
                  <div>
                    <p className="font-semibold text-red-800 dark:text-red-300">Risks</p>
                    <ul className="mt-1 list-inside list-disc space-y-1 text-sm text-gray-700 dark:text-gray-300">
                      <li>Erbpacht Detected (Leasehold)</li>
                      <li>High Renovation Needed</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 pt-4 sm:flex-row">
              <button className="flex h-11 flex-1 min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary/20 px-4 text-sm font-bold leading-normal tracking-[0.015em] text-primary dark:bg-primary/40 dark:text-blue-200">
                <span className="truncate">Save Property</span>
              </button>
              <button className="flex h-11 flex-1 min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary/20 px-4 text-sm font-bold leading-normal tracking-[0.015em] text-primary dark:bg-primary/40 dark:text-blue-200">
                <span className="truncate">Contact Broker</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertySearch;
