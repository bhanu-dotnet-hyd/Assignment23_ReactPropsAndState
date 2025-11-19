import { useState, useEffect } from "react";

function LoginForm({ onLogin }) {
    const [form, setForm] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({});
    const [isValid, setIsValid] = useState(false);

    useEffect(() => {
        console.log("Login form changed:", form);
        validate();
    }, [form]);

    const validate = () => {
        let err = {};

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!form.email.trim()) err.email = "Email required";
        else if (!emailRegex.test(form.email)) err.email = "Invalid email";

        if (!form.password.trim()) err.password = "Password required";

        setErrors(err);
        setIsValid(Object.keys(err).length === 0);
    };

    const submitHandler = (e) => {
        e.preventDefault();

        if (isValid) {
            onLogin(form.email, form.password);
        }
    };

    return (
        <form className="form" onSubmit={submitHandler}>
            <h2>Login</h2>

            <input
                type="text"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <small>{errors.email}</small>

            <input
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <small>{errors.password}</small>

            <button disabled={!isValid}>Login</button>
        </form>
    );
}

export default LoginForm;
