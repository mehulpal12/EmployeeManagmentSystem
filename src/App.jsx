import React, { useContext } from "react";
import Login from "./components/Auth/Login";

import EmployeeDashboard from "./components/dashboard/EmployeeDashboard";
import Admindashboard from "./components/dashboard/admindashboard";
import { getLocalStorage, setLocalStorage } from "./utils/localStorage";
import { useEffect, useState } from "react";
import { AuthContext } from "./context/AuthProvider";
function App() {

  const [User, setUser] = useState("");
  const [loggedInUser, setloggedInUser] = useState(null)
  const [UserData, setUserData] = useContext(AuthContext);
  const authData = useContext(AuthContext);
  // console.log(UserData);
  useEffect(() => {
    localStorage.clear();
  }, []); 

  useEffect(() => {
     const token = localStorage.getItem("token");
  // console.log(token);  
    setLocalStorage()
    getLocalStorage()
  },[])

  

  useEffect(() => {
    if (authData) {
      const loggedInUser = localStorage.getItem("loggedInUser");
      if (loggedInUser) {
        setUser(loggedInUser.role);
      }
    }
  }, [authData]);


  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      // console.log(userData);
      setUser(userData.role);
      setloggedInUser(userData);
    }
   
  }, [])
  
  

  const handleLogin = (email, password) => {
  if (email === "admin@me.com" && password === "123") {
    const admin = { role: "admin" };
    setUser(admin.role);
    localStorage.setItem("loggedInUser", JSON.stringify(admin));
    console.log("this is admin");
    return;
  }

  if (UserData && Array.isArray(UserData) && UserData.length > 0) {
    const employee = UserData.find(
      (e) => e.email === email && e.password === password
    );

    if (employee) {
      const empUser = { role: "employees", data: employee };
      setUser(empUser.role);
      setloggedInUser(empUser.data);
      localStorage.setItem("loggedInUser", JSON.stringify(empUser));
      console.log("this is employee");
      return;
    }
  }

  alert("User not found: Not admin or employee");
};

  

  return (
    <>
  
      {User === "" && <Login handleLogin={handleLogin} />}
      {User === "admin" && <Admindashboard changeUser={setUser} />}
      {User === "employees" && <EmployeeDashboard data={loggedInUser}  changeUser={setUser}/>}
   
    </>
  );
}

export default App;
