import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth"
import type { JSX } from "react";

const ProtectedRoute = ({children}:{ children: JSX.Element })=> {
    const {user, loading} = useAuth();
    console.log(loading, "loading");
    if (loading) {
        // while restoring from localStorage, show nothing or a loader
        return null;
    }
    if(!user){
        return <Navigate to="/login" replace/>
    }
    return children
}
export default ProtectedRoute;  