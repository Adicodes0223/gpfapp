import React from 'react';
import { Link } from 'react-router-dom';

export const MyCampaignsPage: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">My Campaigns</h2>
            <p className="text-gray-600 mb-6">You haven't created any campaigns yet.</p>
            <Link 
                to="/create-campaign"
                className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
                Create Your First Campaign
            </Link>
        </div>
    );
};
