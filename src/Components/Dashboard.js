import React, { useContext, useEffect } from 'react'
import { LoginContext } from './ContextProvider/Context';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const { logindata, setLoginData } = useContext(LoginContext);
    // console.log("Dashboard data:", logindata);
    const navigate = useNavigate();
    const logoutUser = () => {
        localStorage.removeItem("usersdatatoken");
        setLoginData(null);
        navigate("/login");
    }

    return (
        <div>

            {logindata ? <h1>Welcome {logindata.name} </h1> : <h1>Welcome Guest</h1>}
            <button onClick={logoutUser}>Logout</button>
        </div>
    )
}

export default Dashboard
