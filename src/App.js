import { Navigate, Route, Routes } from 'react-router-dom';
import './App.css';
import Register from './Components/Register';
import Login from './Components/Login';
import axios from 'axios';
import { BASE_URL } from './congi';
import { useContext, useEffect } from 'react';
import { LoginContext } from './Components/ContextProvider/Context';
import Dashboard from './Components/Dashboard';
import ProtectedRoute from './Components/utills/ProtectedRoute';

function App() {
  let token = localStorage.getItem("usersdatatoken");
  const { logindata, setLoginData } = useContext(LoginContext);

  const loggedInUser = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/validuser`, {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });
      setLoginData(res.data.user);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (token) {
      loggedInUser();
    }
  }, [token]);

  return (
    <>
      <Routes>
        <Route path="/" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        {!logindata && <Route path="/login" element={<Login />} />}
        {!logindata && <Route path="/register" element={<Register />} />}

        <Route path="*" element={<Navigate to={logindata ? "/" : "/login"} />} />
      </Routes>
    </>
  );
}

export default App;
