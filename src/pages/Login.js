import { Navigate } from "react-router-dom";

import LoginForm from "../components/LoginPage/LoginForm";
import { useAuth } from "../context/AuthContext";

// Login page
const Login = () => {
    const { isAuthenticated, dashboardPath } = useAuth();

    // Logged-in employees go directly to their dashboard
    if (isAuthenticated) {
        return <Navigate to={dashboardPath} replace />;
    }

    return <LoginForm />;
};

export default Login;
