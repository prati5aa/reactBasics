import react from 'react'
import ThemeContext from '../hook/themeContext'

const ThemeContextProvider=({children})=>{
    const [theme,setTheme]=react.useState("light");
    return(
        <ThemeContext.Provider value={{theme,setTheme}}>
        {children}
        </ThemeContext.Provider>
    )
}

export default ThemeContextProvider;