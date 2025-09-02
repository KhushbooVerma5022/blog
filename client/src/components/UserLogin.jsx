import React, { useState } from 'react'
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const UserLogin = () => {
    const [isSignup, setIsSignup] = useState(false);
    const [formData, setformData] = useState({
        name: '',
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleInputChange = (e) => {
        setformData((prevData) => ({
            ...prevData,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const dataToSend = isSignup
            ? {
                name: formData.name,
                username: formData.username,
                email: formData.email,
                password: formData.password,
                confirmPassword: formData.confirmPassword
            }
            : {
                username: formData.username,
                password: formData.password
            };

        try {
            const response = isSignup
                ? await api.post('/users/create', dataToSend)
                : await api.post('/users/login', dataToSend);

            const result = response.data;

            if (response.status === 200) {
                const token = result.token;

                if (isSignup) {
                    alert('Account created successfully! You can now log in.');
                    setIsSignup(false);
                } else {
                    localStorage.setItem('Usertoken', token);
                    localStorage.setItem('username', result.username);
                    localStorage.setItem('name', result.name);
                    navigate('/user/dashboard');
                }
            }
        } catch (err) {
            if (err.response) {
                if (err.response.status === 401) {
                    setError("Invalid username or password.");
                } else if (err.response.status === 400) {
                    setError(err.response.data.message || "Invalid input.");
                } else if (err.response.status === 500) {
                    setError("Server error. Please try again later.");
                } else {
                    setError(err.response.data.message || "Something went wrong.");
                }
            } else {
                setError("Network error. Please check your connection.");
            }
            console.error("Error:", err);
        }
    };


    const toggleForm = () => {
        setIsSignup(!isSignup);
        setError("");
    };

    return (
        <div className="relative">
            <div className="h-screen bg-cover bg-center relative">
                <div className="absolute inset-0 flex justify-center items-center text-white z-10">
                    <div className="w-full max-w-md p-8 bg-white bg-opacity-80 rounded-xl shadow-xl">
                        <h2 className="text-center text-3xl font-bold text-gray-800 mb-6">
                            {isSignup ? 'Create Account' : 'Log In'}
                        </h2>

                        {error && (
                            <div className="mb-4 text-red-600 font-semibold text-center">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            {isSignup && (
                                <div className="mb-4">
                                    <label htmlFor="name" className="block text-gray-700">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 mt-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
                                        placeholder="Enter your name"
                                    />
                                </div>
                            )}

                            <div className="mb-4">
                                <label htmlFor="username" className="block text-gray-700">Username</label>
                                <input
                                    type="text"
                                    id="username"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 mt-2 border text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
                                    placeholder="Choose a username"
                                />
                            </div>

                            {isSignup && (
                                <div className="mb-4">
                                    <label htmlFor="email" className="block text-gray-700">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 mt-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
                                        placeholder="Enter your email"
                                    />
                                </div>
                            )}

                            <div className="mb-4">
                                <label htmlFor="password" className="block text-gray-700">Password</label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 mt-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
                                    placeholder="Enter your password"
                                />
                            </div>

                            {isSignup && (
                                <div className="mb-4">
                                    <label htmlFor="confirmPassword" className="block text-gray-700">Confirm Password</label>
                                    <input
                                        type="password"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-2 mt-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
                                        placeholder="Confirm your password"
                                    />
                                </div>
                            )}

                            <div className="mb-4">
                                <button
                                    type="submit"
                                    className="w-full bg-violet-600 text-white py-2 px-4 rounded-md hover:bg-violet-700 transition duration-200"
                                >
                                    {isSignup ? 'Sign Up' : 'Log In'}
                                </button>
                            </div>

                            <div className="text-center">
                                <p className="text-sm text-gray-600">
                                    {isSignup ? 'Already have an account? ' : "Don't have an account? "}
                                    <button
                                        type="button"
                                        onClick={toggleForm}
                                        className="text-violet-600 hover:underline"
                                    >
                                        {isSignup ? 'Log In' : 'Sign Up'}
                                    </button>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default UserLogin;
