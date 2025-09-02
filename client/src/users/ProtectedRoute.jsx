import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
    const token = localStorage.getItem("Usertoken");

    if (!token) {
        return <Navigate to="/user/login" replace />;
    }

    return children;
}
