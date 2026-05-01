import React, {useState, createContext} from "react";

interface AppContextProps {
    language: string;
    setLanguage: () => void;
    theme: string;
    setTheme: () => void;
    handleLanguageChange: (language: string) => void;
}

export const AppContext = createContext<AppContextProps>({} as AppContextProps);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({children}) => {
    const [language, setLanguage]: any = useState("en");
    const [theme, setTheme]: any = useState("light");

    const handleLanguageChange = (language: string) => {
        setLanguage(language);
    }

    return (
        <AppContext.Provider value={{
            language,
            setLanguage,
            theme,
            setTheme,
            handleLanguageChange,
        }}>
            <div className={theme}>
                {language && children}
            </div>
        </AppContext.Provider>
    )
}