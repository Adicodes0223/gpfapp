import React, { useState } from 'react';
import { Opportunity } from '../types';
import { summarizeText } from '../services/geminiService';
import { SparklesIcon, BookmarkIcon } from '../constants';

interface OpportunityCardProps {
    opportunity: Opportunity;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({ opportunity }) => {
    const [summary, setSummary] = useState<string | null>(null);
    const [isSummarizing, setIsSummarizing] = useState(false);
    const [isSaved, setIsSaved] = useState(false);

    const handleSummarize = async () => {
        setIsSummarizing(true);
        const generatedSummary = await summarizeText(opportunity.description);
        setSummary(generatedSummary);
        setIsSummarizing(false);
    };

    const handleSave = () => {
        setIsSaved(!isSaved);
    };

    const getTagColor = (type: string) => {
        switch (type) {
            case 'Scholarship': return 'bg-green-100 text-green-800';
            case 'Hackathon': return 'bg-purple-100 text-purple-800';
            case 'Internship': return 'bg-blue-100 text-blue-800';
            case 'Grant': return 'bg-yellow-100 text-yellow-800';
            case 'Course': return 'bg-indigo-100 text-indigo-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
            <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${getTagColor(opportunity.type)}`}>
                        {opportunity.type}
                    </span>
                    <span className="text-xs text-gray-500">Deadline: {opportunity.deadline}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{opportunity.title}</h3>
                <p className="text-sm text-gray-600 mb-4 font-medium">{opportunity.organization}</p>
                
                <div className="text-sm text-gray-700 mb-4 min-h-[60px]">
                    {summary ? (
                        <>
                            <p className="font-semibold text-blue-600 mb-1">AI Summary:</p>
                            <p>{summary}</p>
                        </>
                    ) : (
                        <p>{opportunity.description.substring(0, 120)}...</p>
                    )}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                    {opportunity.eligibility.map(tag => (
                        <span key={tag} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-md">{tag}</span>
                    ))}
                </div>
            </div>

            <div className="bg-gray-50 px-6 py-4 flex flex-wrap gap-3 items-center justify-between">
                <button
                    onClick={handleSummarize}
                    disabled={isSummarizing}
                    className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 disabled:opacity-50 disabled:cursor-wait transition-colors"
                >
                    <SparklesIcon />
                    <span className="ml-1.5">{isSummarizing ? 'Summarizing...' : 'AI Summary'}</span>
                </button>
                <div className="flex gap-4 items-center">
                    <button 
                        onClick={handleSave}
                        className={`flex items-center text-sm font-medium transition-colors ${isSaved ? 'text-blue-600' : 'text-gray-500 hover:text-black'}`}
                        aria-label={isSaved ? 'Unsave opportunity' : 'Save opportunity'}
                    >
                       <BookmarkIcon filled={isSaved} />
                       <span className="ml-1.5">{isSaved ? 'Saved' : 'Save'}</span>
                    </button>
                    <a href={opportunity.link} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg">
                        View Details
                    </a>
                </div>
            </div>
        </div>
    );
};