import React from "react";

export function TeaCrestIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
      <path
        d="M11.5 19.5H25.5C25.5 24.4 22.3 27.8 18.5 27.8C14.7 27.8 11.5 24.4 11.5 19.5Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 20.5H27.3C28.8 20.5 29.8 21.5 29.8 22.8C29.8 24.1 28.8 25.1 27.3 25.1H24.6"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M9.5 30.2H27.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path
        d="M18.5 15.5C18.5 13.1 20.4 11.1 22.8 10.8C22.6 13.4 20.9 15.3 18.5 15.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M18.3 15.6C16.2 15.4 14.5 13.8 14.3 11.7C16.4 12 18.1 13.6 18.3 15.6Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TeaLeafDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-[#B59A68]/60" />
      <svg
        viewBox="0 0 36 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-4 text-[#B59A68]"
      >
        <path
          d="M18 15C18 15 18 7 18 3"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <path
          d="M18 11C14.5 11 11.8 8.7 11.2 5.4C14.6 5.6 17.4 7.8 18 11Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M18 11C21.5 11 24.2 8.7 24.8 5.4C21.4 5.6 18.6 7.8 18 11Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <circle cx="4" cy="9" r="1.1" fill="currentColor" />
        <circle cx="32" cy="9" r="1.1" fill="currentColor" />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-[#B59A68]/60" />
    </div>
  );
}

export function TeaPotEmblem({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 10H16C17.1 10 18 12.2 18 14.5C18 17.5 15.8 19.5 12.5 19.5H10.5C7.2 19.5 5 17.5 5 14.5C5 12.2 5.9 10 7 10Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M8.5 10C8.5 8.5 9.8 7.5 11.5 7.5C13.2 7.5 14.5 8.5 14.5 10" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="11.5" cy="6" r="1" stroke="currentColor" strokeWidth="1.2" />
      <path d="M17.8 11.5H19.5C20.6 11.5 21.3 12.4 21.3 13.7C21.3 15 20.5 16 19.2 16H17.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M5.2 13L2.5 10.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
