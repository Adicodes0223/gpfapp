import React, { useState } from 'react';
import { Campaign } from '../types';
import { XIcon } from '../constants';

interface DonationModalProps {
    campaign: Campaign;
    onClose: () => void;
    onSuccess: (campaignId: string, amount: number) => void;
}

type View = 'form' | 'processing' | 'success' | 'failure';

export const DonationModal: React.FC<DonationModalProps> = ({ campaign, onClose, onSuccess }) => {
    const [amount, setAmount] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [view, setView] = useState<View>('form');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const donationAmount = parseFloat(amount);
        if (isNaN(donationAmount) || donationAmount <= 0) {
            setError('Please enter a valid amount.');
            return;
        }
        setError('');
        setView('processing');
        
        // Simulate API call to payment gateway
        setTimeout(() => {
            // Simulate a 90% success rate
            if (Math.random() < 0.9) {
                onSuccess(campaign.id, donationAmount);
                setView('success');
            } else {
                setView('failure');
            }
        }, 1500);
    };
    
    const renderContent = () => {
        switch (view) {
            case 'processing':
                return (
                    <div className="text-center p-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Processing your donation...</p>
                    </div>
                );
            case 'success':
                return (
                     <div className="text-center p-8">
                        <svg className="w-16 h-16 text-green-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h3 className="text-xl font-bold text-gray-800">Thank you!</h3>
                        <p className="mt-2 text-gray-600">Your donation of ${parseFloat(amount).toLocaleString()} to "{campaign.title}" was successful.</p>
                        <button onClick={onClose} className="mt-6 w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
                            Done
                        </button>
                    </div>
                );
            case 'failure':
                return (
                    <div className="text-center p-8">
                         <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h3 className="text-xl font-bold text-gray-800">Donation Failed</h3>
                        <p className="mt-2 text-gray-600">Something went wrong. Please try again.</p>
                        <button onClick={() => setView('form')} className="mt-6 w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
                            Try Again
                        </button>
                    </div>
                );
            case 'form':
            default:
                return (
                    <form onSubmit={handleSubmit}>
                        <div className="p-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-1">Donate to</h3>
                            <p className="text-blue-600 font-bold text-xl mb-6">{campaign.title}</p>

                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="amount" className="block text-sm font-medium text-gray-700">Amount (USD)</label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <span className="text-gray-500 sm:text-sm">$</span>
                                        </div>
                                        <input
                                            type="number"
                                            name="amount"
                                            id="amount"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                                            placeholder="50.00"
                                            required
                                        />
                                    </div>
                                    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                                </div>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name (Optional)</label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                                    />
                                </div>
                                 <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email (for receipt)</label>
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                                        placeholder="you@example.com"
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="bg-gray-50 px-6 py-4">
                            <button
                                type="submit"
                                className="w-full px-4 py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 shadow-sm"
                            >
                                Pay Securely
                            </button>
                        </div>
                    </form>
                );
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md transform transition-all">
                <div className="absolute top-0 right-0 pt-4 pr-4">
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <XIcon />
                    </button>
                </div>
                {renderContent()}
            </div>
        </div>
    );
};
