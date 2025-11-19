import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LoginForm from "./components/LoginForm";
import RegistrationForm from "./components/RegistrationForm";
import UserProfileCard from "./components/UserProfileCard";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [users, setUsers] = useState([]);
  const [loggedUser, setLoggedUser] = useState(null);

  const registerUser = (newUser) => {
    setUsers((prev) => [...prev, newUser]);
    setLoggedUser(newUser); // auto login after registration
  };

  const loginUser = (email, password) => {
    const userByEmail = users.find((u) => u.email === email);

    if (!userByEmail) {
      alert("No account found with that email.");
      return;
    }

    if (userByEmail.password !== password) {
      alert("Incorrect password for this email.");
      return;
    }

    alert(`Login Successful!\nWelcome ${userByEmail.name}`);
    setLoggedUser(userByEmail);
  };

  const logout = () => {
    setLoggedUser(null);
  };

  return (
    <>
      <Header />

      <div className="center-container">
        {!loggedUser ? (
          <>
            <div className="toggle-buttons">
              <button
                className={isLogin ? "active" : ""}
                onClick={() => setIsLogin(true)}
              >
                Login
              </button>
              <button
                className={!isLogin ? "active" : ""}
                onClick={() => setIsLogin(false)}
              >
                Register
              </button>
            </div>

            {isLogin ? (
              <LoginForm onLogin={loginUser} />
            ) : (
              <RegistrationForm onRegister={registerUser} />
            )}
          </>
        ) : (
          <UserProfileCard user={loggedUser} onLogout={logout} />
        )}
      </div>

      <Footer />
    </>
  );
}

export default App;