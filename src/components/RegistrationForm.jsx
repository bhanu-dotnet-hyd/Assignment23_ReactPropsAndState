import { useState, useEffect } from "react";

function RegistrationForm({ onRegister }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [isValid, setIsValid] = useState(false);

    useEffect(() => {
        console.log("Registration form updated:", form);
        validate();
    }, [form]);

    const validate = () => {
        let err = {};

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!form.name.trim()) err.name = "Name is required";
        if (!emailRegex.test(form.email)) err.email = "Invalid email";
        if (!form.password) err.password = "Password required";
        if (form.password !== form.confirmPassword)
            err.confirmPassword = "Passwords do not match";

        setErrors(err);
        setIsValid(Object.keys(err).length === 0);
    };

    const submitHandler = (e) => {
        e.preventDefault();
        if (!isValid) return;

        const newUser = {
            id: Date.now(),
            name: form.name,
            email: form.email,
            password: form.password,
        };

        onRegister(newUser);
        setSuccess("Registration Successful!");
        setForm({ name: "", email: "", password: "", confirmPassword: "" });
    };

    return (
        <form className="form" onSubmit={submitHandler}>
            <h2>Register</h2>

            <input
                type="text"
                placeholder="Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <small>{errors.name}</small>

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

            <input
                type="password"
                placeholder="Confirm Password"
                value={form.confirmPassword}
                onChange={(e) =>
                    setForm({ ...form, confirmPassword: e.target.value })
                }
            />
            <small>{errors.confirmPassword}</small>

            <button disabled={!isValid}>Register</button>

            {success && <p className="success">{success}</p>}
        </form>
    );
}

export default RegistrationForm;
