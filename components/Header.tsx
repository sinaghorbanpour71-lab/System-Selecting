
import React from 'react';

export function Header(): React.ReactNode {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 inline-block me-3 text-cyan-600" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z" />
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93s3.05-7.44 7-7.93v15.86zm2-15.86c1.03.13 2 .45 2.87.93H13V4.07zM13 10h7.45c-.23.64-.52 1.25-.88 1.82L13 11.82V10zm0 3.82l6.57-1.82c.36.57.65 1.18.88 1.82H13v-1.82zM15.87 19.07c-.87.48-1.84.8-2.87.93V13.82l6.57 1.82c-.52.9-1.22 1.68-2.06 2.43z" />
          </svg>
          راهنمای هوشمند انتخاب سیستم
        </h1>
        <p className="mt-2 text-md text-slate-600">
          بهترین کانفیگ لپ‌تاپ یا کامپیوتر را بر اساس نیازهایتان پیدا کنید
        </p>
      </div>
    </header>
  );
}
