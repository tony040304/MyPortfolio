import { useState, useEffect } from 'react';

const useTheme = (initialTheme = 'light') => {
    const [theme, setTheme] = useState(initialTheme);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const handleChange = (newTheme) => {
        setTheme(newTheme);
    };

    return [theme, handleChange];
}

export default useTheme;
