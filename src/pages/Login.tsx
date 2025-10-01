import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [ username, setUsername ] = useState("");
    const [ password, setPassword ] = useState("");
    const [ error, setError ] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (username === "user" && password === "demoUser123" ) {
            login(username);
            navigate("/dashboard")
        } else {
            setError("The username or password is invalid.");
        }
    };
    return (
        <div>
            <h2>Login Page</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="username"> Username: </label>
                        <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e)=>setUsername(e.target.value)}
                        />
                </div>
                <div>
                    <label>Password: </label>
                        <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        />
                </div>
                <button type="submit">Login</button>
            </form>
            {error && <p style={{color: "red"}}>{error}</p>}
        </div>
    );
};

export default Login;