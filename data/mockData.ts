import { Opportunity, Campaign, OpportunityType } from '../types';

export const mockOpportunities: Opportunity[] = [
    {
        id: '1',
        title: 'Future Leaders Scholarship',
        organization: 'Global Tech Foundation',
        description: 'A scholarship for students from developing countries pursuing a degree in computer science or a related field. We are looking for the next generation of tech leaders.',
        deadline: '2024-12-31',
        type: OpportunityType.Scholarship,
        eligibility: ['Undergraduate', 'Developing Countries'],
        link: '#',
        region: 'Global',
    },
    {
        id: '2',
        title: 'AI for Good Hackathon',
        organization: 'Innovate Social',
        description: 'Join our virtual hackathon to build AI-powered solutions for social challenges. Prizes include cash, mentorship, and cloud credits.',
        deadline: '2024-11-15',
        type: OpportunityType.Hackathon,
        eligibility: ['All Levels', 'Remote'],
        link: '#',
        region: 'Remote',
    },
    {
        id: '3',
        title: 'Data Science Internship',
        organization: 'Data Insights Corp',
        description: 'A 3-month paid internship for aspiring data scientists. Work on real-world projects and learn from industry experts. Based in our London office.',
        deadline: '2024-10-20',
        type: OpportunityType.Internship,
        eligibility: ['Students', 'Graduates'],
        link: '#',
        region: 'Europe',
    },
     {
        id: '4',
        title: 'Community Project Grant',
        organization: 'Local Action Fund',
        description: 'Funding available for community-led projects that address local environmental issues. Grants up to $5,000.',
        deadline: '2024-11-30',
        type: OpportunityType.Grant,
        eligibility: ['Non-profits', 'Community Groups'],
        link: '#',
        region: 'Varies',
    }
];

export const mockCourses: Opportunity[] = [
    {
        id: 'c1',
        title: 'Introduction to Python Programming',
        organization: 'Code University',
        description: 'A free, self-paced introductory course on Python. No prior programming experience needed. Perfect for beginners.',
        deadline: 'Ongoing',
        type: OpportunityType.Course,
        eligibility: ['Beginners', 'All Ages'],
        link: '#',
        region: 'Global',
    },
    {
        id: 'c2',
        title: 'Advanced Web Development Bootcamp',
        organization: 'Dev Masters',
        description: 'An intensive 12-week bootcamp covering React, Node.js, and more. Scholarships available for underrepresented groups.',
        deadline: 'Apply by 2024-10-31',
        type: OpportunityType.Course,
        eligibility: ['Intermediate', 'Scholarship Available'],
        link: '#',
        region: 'Remote',
    },
     {
        id: 'c3',
        title: 'Digital Marketing Essentials',
        organization: 'Market Pro Academy',
        description: 'Learn the fundamentals of digital marketing, including SEO, social media, and email marketing. Free certification upon completion.',
        deadline: 'Ongoing',
        type: OpportunityType.Course,
        eligibility: ['All Levels'],
        link: '#',
        region: 'Global',
    }
];

export const mockCampaigns: Campaign[] = [
    {
        id: 'camp1',
        title: 'Laptops for Students in Rural Kenya',
        creator: 'Maria K.',
        creatorImage: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
        description: 'Help us provide refurbished laptops to 100 students in rural Kenya, giving them access to digital learning resources.',
        goal: 15000,
        raised: 8500,
    },
    {
        id: 'camp2',
        title: 'Support a Community Coding Bootcamp',
        creator: 'David L.',
        creatorImage: 'https://i.pravatar.cc/150?u=a042581f4e29026705d',
        description: 'We are running a free coding bootcamp for unemployed youth. Your donation will cover stipends and internet access for participants.',
        goal: 25000,
        raised: 24100,
    },
    {
        id: 'camp3',
        title: 'First-Generation College Student Fund',
        creator: 'The Hope Foundation',
        creatorImage: 'https://i.pravatar.cc/150?u=a042581f4e29026706d',
        description: 'Contribute to our scholarship fund that provides financial aid for first-generation students to cover tuition and books.',
        goal: 50000,
        raised: 12345,
    }
];
