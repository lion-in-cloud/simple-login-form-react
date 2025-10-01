import { useAuth } from "../context/AuthContext";
import { Navigate, useNavigate } from "react-router-dom";

const Dashboard = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    if (!isAuthenticated) {
        return <Navigate to = "/login" replace />;
    }

    const handleLogout = () => {
        logout();
        navigate("/");
    }

    return (
        <div>
            <h2>Dashboard</h2>
            <p>Hello, {user}！</p>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default Dashboard;