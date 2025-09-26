import React from 'react';
import { Campaign } from '../types';

interface CampaignCardProps {
    campaign: Campaign;
    onDonate: (campaign: Campaign) => void;
}

export const CampaignCard: React.FC<CampaignCardProps> = ({ campaign, onDonate }) => {
    const progressPercentage = (campaign.raised / campaign.goal) * 100;

    return (
        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
            <div className="p-6 flex-grow">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{campaign.title}</h3>
                <div className="flex items-center mb-4">
                    <img src={campaign.creatorImage} alt={campaign.creator} className="w-8 h-8 rounded-full mr-3" />
                    <span className="text-sm font-medium text-gray-600">by {campaign.creator}</span>
                </div>
                <p className="text-sm text-gray-700 mb-4">{campaign.description}</p>
                
                <div className="mb-2">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Raised: ${campaign.raised.toLocaleString()}</span>
                        <span>Goal: ${campaign.goal.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div 
                            className="bg-blue-600 h-2.5 rounded-full transition-all duration-500" 
                            style={{ width: `${progressPercentage > 100 ? 100 : progressPercentage}%` }}
                        ></div>
                    </div>
                </div>
            </div>
            <div className="bg-gray-50 px-6 py-4 flex items-center justify-end">
                <button 
                    onClick={() => onDonate(campaign)}
                    className="px-5 py-2 bg-green-500 text-white text-sm font-semibold rounded-lg hover:bg-green-600 transition-colors shadow-md hover:shadow-lg"
                >
                    Donate Now
                </button>
            </div>
        </div>
    );
};
