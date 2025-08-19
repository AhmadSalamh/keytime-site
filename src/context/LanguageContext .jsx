import i18next from "i18next";
import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState("ar");

    const toggleDirection = (lng) => {
        setLanguage((currentLanguage) => {
            if (currentLanguage !== lng) {
                localStorage.clear();
                localStorage.setItem("language", lng);
                i18next.changeLanguage(lng);
                return lng;
            }
            return currentLanguage;
        });
    };

    useEffect(() => {
        const storedLanguage = localStorage.getItem("language");
        if (storedLanguage) {
            setLanguage(storedLanguage);
            i18next.changeLanguage(storedLanguage);
        }
    }, []);

    useEffect(() => {
        document.documentElement.lang = language;
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    }, [language]);

    return (
        <LanguageContext.Provider value={{ language, toggleDirection }}>
            {children}
        </LanguageContext.Provider>
    );
};