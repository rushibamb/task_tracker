import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { TaskProvider } from './context/TaskContext';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

const App = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('task-tracker-theme');
    if (stored) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('task-tracker-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('task-tracker-theme', 'light');
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <TaskProvider>
        <Routes>
          <Route path="/" element={<Home darkMode={darkMode} onToggleDarkMode={() => setDarkMode((p) => !p)} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Toaster
          position="top-right"
          gutter={12}
          toastOptions={{
            duration: 3000,
            className:
              '!rounded-xl !border !border-slate-200 !bg-white !text-slate-800 !shadow-lg !text-sm !font-medium dark:!border-slate-700 dark:!bg-slate-800 dark:!text-white',
            success: { iconTheme: { primary: '#6366f1', secondary: '#fff' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />
      </TaskProvider>
    </BrowserRouter>
  );
};

export default App;
