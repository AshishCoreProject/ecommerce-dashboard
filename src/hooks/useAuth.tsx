import { createContext, useContext, useEffect, useState } from "react";
interface AuthContextType {
    user :any,
    login : (userData: any, token : string) => void;
    logout: () => void
    loading: boolean
}
const AuthContext = createContext<AuthContextType | null >(null);

export const AuthProvider = ({ children }: { children: React.ReactNode })=> {
    const [user, setUser] = useState<any>();
    const [loading, setLoading] = useState(true);


    const login = (userData:any, token: string) => {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData))
        setUser(userData);
    }

    const logout = ()=> {
        localStorage.removeItem(("token"));
        localStorage.removeItem("user"); // remove user too!
        setUser(null);
    }
    useEffect(()=> {
        const token = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user")
        if(token && storedUser){
            setUser(JSON.parse(storedUser))
        }
        setLoading(false); // done restoring
    },[])

    return (
        <AuthContext.Provider value = {{user, login, logout, loading}}>
            {children}
        </AuthContext.Provider>
    )
  
}

// ✅ Custom hook to use anywhere in your app
export const useAuth = () => {
    const context  = useContext(AuthContext);
    if(!context){
        throw new Error("useAuth must be used within AuthProvider")
    }
    return context;
}