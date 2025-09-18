import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { useContext } from "react";
import { LoginContext } from "../ContextProvider/Context";
import { BASE_URL } from "../../congi";

const ProtectedRoute = ({ children }) => {
    const { logindata, setLoginData } = useContext(LoginContext);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("usersdatatoken");
        if (!token) {
            setLoginData(null);
            setLoading(false);
            return;
        }

        const checkUser = async () => {
            try {
                const res = await axios.get(`${BASE_URL}/validuser`, {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                });
                setLoginData(res.data.user);
            } catch (err) {
                console.error("Auth check failed:", err);
                setLoginData(null);
            } finally {
                setLoading(false);
            }
        };

        checkUser();
    }, [setLoginData]);

    // ⏳ Wait until validation finishes
    if (loading) {
        return <h2>Loading...</h2>;
    }

    // 🔒 Redirect only after validation is done
    if (!logindata) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
