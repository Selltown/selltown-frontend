import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";

export function ProtectedRoute() {
    const { user, isAuthenticated, loading, logout } = useAuth();
    const location = useLocation();

    const mustVerify = isAuthenticated && user.is_phone_verified === false && location.pathname !== "/verify-otp";

    useEffect(() => {
        if(mustVerify) logout();
    }, [mustVerify])

    if(loading) {
    // Still checking localStorage for an existing session (see AuthContext's
    // startup useEffect) — render nothing/a spinner rather than deciding yet.
        return <div>Loading</div>
    }

    if(mustVerify) {
        return null // logout is running, then the redirect below takes over        
    }

    if(!isAuthenticated) {
        return <Navigate to='/login' state={{from : location}} replace/>
    }

    return <Outlet />
}