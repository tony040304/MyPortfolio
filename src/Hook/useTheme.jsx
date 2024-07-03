import { useState, useEffect } from 'react';

const useTheme = (initialTheme = 'light') => {
    const [theme, setTheme] = useState(() => {
        // Obtener el tema almacenado en localStorage
        const savedTheme = localStorage.getItem('theme');
        return savedTheme ? savedTheme : initialTheme;
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme); // Guardar el tema en localStorage
    }, [theme]);

    const handleChange = (newTheme) => {
        setTheme(newTheme);
    };

    return [theme, handleChange];
}

export default useTheme;
