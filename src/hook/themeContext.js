import { createContext } from "react";

const theme= createContext({
    theme:"light",
    darkTheme:()=>{}
});

export default theme;