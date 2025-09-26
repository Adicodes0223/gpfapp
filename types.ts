export interface User {
    name: string;
    email: string;
}

export enum OpportunityType {
    Scholarship = 'Scholarship',
    Hackathon = 'Hackathon',
    Internship = 'Internship',
    Grant = 'Grant',
    Course = 'Course',
    Job = 'Job',
}

export interface Opportunity {
    id: string;
    title: string;
    organization: string;
    description: string;
    deadline: string;
    type: OpportunityType;
    eligibility: string[];
    link: string;
    region: string;
}

export interface Campaign {
    id: string;
    title: string;
    creator: string;
    creatorImage: string;
    description: string;
    goal: number;
    raised: number;
}

export enum ChatRole {
    User = 'user',
    Model = 'model',
}

export interface ChatMessage {
    role: ChatRole;
    text: string;
    isLoading?: boolean;
}

export interface Filters {
    region: string;
    type: 'All' | OpportunityType;
}
