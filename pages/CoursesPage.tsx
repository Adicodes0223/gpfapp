
import React, { useMemo } from 'react';
import { OpportunityCard } from '../components/OpportunityCard';
import { mockCourses } from '../data/mockData';
// Corrected import: Fetched Filters from types.ts
import { Opportunity, Filters } from '../types';

interface CoursesPageProps {
    filters: Filters;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ filters }) => {
    const filteredCourses = useMemo(() => {
        return mockCourses.filter((course: Opportunity) => {
            const regionMatch = filters.region === 'Global' || course.region === filters.region;
            const typeMatch = filters.type === 'All' || course.type === filters.type;
            return regionMatch && typeMatch;
        });
    }, [filters]);

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Free & Low-Cost Courses</h2>
            {filteredCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCourses.map(course => (
                        <OpportunityCard key={course.id} opportunity={course} />
                    ))}
                </div>
            ) : (
                 <div className="text-center py-10 px-6 bg-white rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold text-gray-700">No courses match your filters.</h3>
                    <p className="text-gray-500 mt-2">Try adjusting your region or type filters to find more results.</p>
                </div>
            )}
        </div>
    );
};
