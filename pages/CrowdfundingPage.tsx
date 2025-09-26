import React, { useState } from 'react';
import { CampaignCard } from '../components/CampaignCard';
import { DonationModal } from '../components/DonationModal';
import { mockCampaigns } from '../data/mockData';
import { Campaign } from '../types';

export const CrowdfundingPage: React.FC = () => {
    const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
    const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);

    const handleDonate = (campaign: Campaign) => {
        setSelectedCampaign(campaign);
    };
    
    const handleCloseModal = () => {
        setSelectedCampaign(null);
    };
    
    const handleDonationSuccess = (campaignId: string, amount: number) => {
        setCampaigns(prevCampaigns =>
            prevCampaigns.map(c =>
                c.id === campaignId ? { ...c, raised: c.raised + amount } : c
            )
        );
    };

    return (
        <div>
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800">Support a Cause</h2>
                <p className="mt-2 text-gray-600">Help fund projects that empower communities around the world.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {campaigns.map(campaign => (
                    <CampaignCard key={campaign.id} campaign={campaign} onDonate={handleDonate} />
                ))}
            </div>

            {selectedCampaign && (
                <DonationModal
                    campaign={selectedCampaign}
                    onClose={handleCloseModal}
                    onSuccess={handleDonationSuccess}
                />
            )}
        </div>
    );
};
