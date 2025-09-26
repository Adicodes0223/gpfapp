
import React, { useMemo } from 'react';
import { OpportunityCard } from '../components/OpportunityCard';
import { mockOpportunities } from '../data/mockData';
// Corrected import: Fetched Filters from types.ts
import { Opportunity, Filters } from '../types';

interface OpportunitiesPageProps {
    filters: Filters;
}

export const OpportunitiesPage: React.FC<OpportunitiesPageProps> = ({ filters }) => {
    const filteredOpportunities = useMemo(() => {
        return mockOpportunities.filter((opp: Opportunity) => {
            const regionMatch = filters.region === 'Global' || opp.region === filters.region;
            const typeMatch = filters.type === 'All' || opp.type === filters.type;
            return regionMatch && typeMatch;
        });
    }, [filters]);

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Trending Opportunities</h2>
            {filteredOpportunities.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredOpportunities.map(opp => (
                        <OpportunityCard key={opp.id} opportunity={opp} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-10 px-6 bg-white rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-700">No opportunities match your filters.</h3>
                    <p className="text-gray-500 mt-2">Try adjusting your region or type filters to find more results.</p>
                </div>
            )}
        </div>
    );
};
