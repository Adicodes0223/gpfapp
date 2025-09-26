import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export const SignupPage: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    
    const { signup } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            return setError('Passwords do not match.');
        }

        setError('');
        setLoading(true);

        setTimeout(() => {
            if (name === '' || email === '' || password === '') {
                setError('Please fill in all fields.');
                setLoading(false);
            } else {
                signup(name, email);
                navigate('/');
            }
        }, 1000);
    };

    return (
        <div className={`min-h-full flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 transition-opacity duration-700 ease-in-out ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
            <div className="max-w-md w-full space-y-8">
                <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-lg transition-shadow hover:shadow-2xl">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-gray-800">
                            Create an Account
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                           Join GPF to find your next opportunity
                        </p>
                    </div>
                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="name" className="text-sm font-medium text-gray-600">Full Name</label>
                                <input
                                    id="name" name="name" type="text" required value={name} onChange={(e) => setName(e.target.value)}
                                    className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label htmlFor="email-address" className="text-sm font-medium text-gray-600">Email address</label>
                                <input
                                    id="email-address" name="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                                    className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm"
                                    placeholder="you@example.com"
                                />
                            </div>
                            <div>
                                <label htmlFor="password" className="text-sm font-medium text-gray-600">Password</label>
                                <input
                                    id="password" name="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
                                    className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm"
                                    placeholder="••••••••"
                                />
                            </div>
                            <div>
                                <label htmlFor="confirm-password" className="text-sm font-medium text-gray-600">Confirm Password</label>
                                <input
                                    id="confirm-password" name="confirm-password" type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="mt-1 block w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        {error && <p className="text-red-500 text-xs text-center pt-2">{error}</p>}

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-xl text-white bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transform hover:scale-105 hover:shadow-xl transition-all duration-300"
                            >
                                {loading ? 'Creating Account...' : 'Sign Up'}
                            </button>
                        </div>
                    </form>
                    <p className="mt-6 text-center text-xs text-gray-400">
                        By signing up, you agree to our{' '}
                        <a href="#" className="font-medium text-blue-600 hover:underline">Terms of Service</a>.
                    </p>
                </div>
                 <p className="text-center text-sm text-gray-500">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">
                        Log In
                    </Link>
                </p>
            </div>
        </div>
    );
};