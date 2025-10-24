import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white text-center">
      <header className="mb-8">
        {/* العنوان العلوي */}
        <h1 className="text-2xl font-bold leading-[1.2]">
          مشروع <span className="text-cyan-400">العقل القوي</span> للذكاء الاصطناعي
        </h1>
        <p className="text-slate-400 mt-2">
          منصة لعرض التقنيات والابتكارات في عالم الذكاء الاصطناعي.
        </p>
      </header>

      <main className="flex flex-col items-center justify-center flex-grow">
        {/* العنوان الكبير (Hero Title) */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.18] pb-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-600 mb-12 drop-shadow-lg">
          العقل القوي للذكاء الاصطناعي
        </h1>

        <p className="max-w-xl text-lg text-slate-300 mb-8">
          نحن نبني مستقبل الذكاء الاصطناعي بخطوات واثقة وابتكار لا يتوقف.
        </p>

        <button
          onClick={() => setCount((count) => count + 1)}
          className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition-all shadow-md shadow-cyan-800/40"
        >
          جرب الآن ({count})
        </button>
      </main>

      <footer className="mt-12 text-sm text-slate-500">
        © 2025 مشروع العقل القوي للذكاء الاصطناعي. جميع الحقوق محفوظة.
      </footer>
    </div>
  );
}
