import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark">
      <div className="flex flex-1 items-center justify-center p-4">
        <div className="flex w-full max-w-5xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg dark:border-gray-700 dark:bg-[#211d26]">
          <div className="hidden w-1/2 lg:block">
            <img 
              alt="Expat family" 
              className="h-full w-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsLbKD70CZ9LO7zRSUO9WmtaZuVora6e_vvkHXa4R7CloqleLV_J7FteNWufcYlc6fJXJUO8rcr9ha5jJ_dgk347MTBtxfyzSdb3X3kMBrcOv3AJG7s3f70IzfZA9UPJSXHrN97A7WxDQbSO3XxmuUjAfDPqNhlXcgJhmrD_TWgjUNRLr32gnQ03RIHUUl1-O08l3poNwVmL04KuKALADIPmxnwb1z8-IezUfRaku7WCuqwWJowiJ81W2KwEY0jWLqtQgeXMUtnyg" 
            />
          </div>
          <div className="flex w-full flex-col justify-center p-8 lg:w-1/2 md:p-10">
            <div className="mb-6 flex justify-center">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                  <span className="material-symbols-outlined text-[20px]">account_balance</span>
                </div>
                <span className="text-xl font-bold text-gray-800 dark:text-gray-100">Finance for Expats</span>
              </div>
            </div>
            <h1 className="pb-8 text-center text-3xl font-bold leading-tight tracking-tight text-gray-800 dark:text-gray-100">Welcome Back</h1>
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
              <label className="flex w-full flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-gray-800 dark:text-gray-100">Email Address</p>
                <input 
                  className="h-12 w-full rounded-lg border border-gray-300 bg-transparent px-4 text-base text-gray-800 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400" 
                  placeholder="Enter your email" 
                  type="email"
                  defaultValue="rakesh.sharma@example.com"
                />
              </label>
              <label className="flex w-full flex-col">
                <p className="pb-2 text-base font-medium leading-normal text-gray-800 dark:text-gray-100">Password</p>
                <div className="relative flex w-full items-center">
                  <input 
                    className="h-12 w-full rounded-lg border border-gray-300 bg-transparent pl-4 pr-10 text-base text-gray-800 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400" 
                    placeholder="Enter your password" 
                    type="password" 
                    defaultValue="password"
                  />
                  <div className="absolute right-3 cursor-pointer text-gray-500 dark:text-gray-400">
                    <span className="material-symbols-outlined">visibility</span>
                  </div>
                </div>
              </label>
              <div className="mt-2 flex justify-end">
                <p className="cursor-pointer text-sm font-medium text-primary underline hover:text-primary/80">Forgot Password?</p>
              </div>
              <button type="submit" className="mt-6 flex h-12 w-full items-center justify-center rounded-lg bg-primary text-base font-semibold text-white transition-colors duration-200 hover:bg-primary/90">
                Login
              </button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-sm font-normal text-gray-600 dark:text-gray-400">
                Don't have an account? <a className="font-medium text-primary underline hover:text-primary/80" href="#">Sign up here</a>
              </p>
            </div>
            <div className="mt-10 border-t border-gray-200 pt-6 text-center dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400">Your data is protected under DSGVO. Read our <a className="underline" href="#">Privacy Policy</a>.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;