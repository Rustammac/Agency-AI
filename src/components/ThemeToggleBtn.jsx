import React, { useEffect } from "react";
import assets from "../assets/assets";

const ThemeToggleBtn = ({theme, setTheme}) => {
    useEffect(() => {
        if (theme) return;
        
        const preferDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const defaultTheme = preferDarkMode ? 'dark' : 'light';
        setTheme(defaultTheme);
    }, [theme, setTheme]);

    useEffect(() => {
        if(theme === 'dark'){
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        
        if (theme) {
            localStorage.setItem('theme', theme);
        }
    }, [theme]);

    return (
        <button>
            {theme === 'dark' ? (
                <img 
                    onClick={() => setTheme('light')} 
                    src={assets.sun_icon} 
                    className="size-8.5 p-1.5 border border-gray-500 rounded-full" 
                    alt="Switch to light mode" 
                />
            ) : (
                <img 
                    onClick={() => setTheme('dark')} 
                    src={assets.moon_icon} 
                    className="size-8.5 p-1.5 border border-gray-500 rounded-full"
                    alt="Switch to dark mode" 
                />
            )}
        </button>
    );
};

export default ThemeToggleBtn;