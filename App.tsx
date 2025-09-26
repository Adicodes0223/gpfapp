import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { CoursesPage } from './pages/CoursesPage';
import { CrowdfundingPage } from './pages/CrowdfundingPage';
import { ChatbotPage } from './pages/ChatbotPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { ProfilePage } from './pages/ProfilePage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Filters } from './types';
import { MyCampaignsPage } from './pages/MyCampaignsPage';
import { CreateCampaignPage } from './pages/CreateCampaignPage';

const App: React.FC = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [filters, setFilters] = useState<Filters>({
        region: 'Global',
        type: 'All',
    });
    
    const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
        `flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
            isActive
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        }`;

    return (
        <AuthProvider>
            <Router>
                <div className="flex h-screen bg-gray-100">
                    <Sidebar 
                        isSidebarOpen={isSidebarOpen} 
                        setIsSidebarOpen={setIsSidebarOpen} 
                        navLinkClasses={navLinkClasses}
                        filters={filters}
                        setFilters={setFilters}
                    />
                    <div className="flex-1 flex flex-col overflow-hidden">
                        <Header setIsSidebarOpen={setIsSidebarOpen} />
                        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 sm:p-6 lg:p-8">
                            <Routes>
                                <Route path="/" element={<OpportunitiesPage filters={filters} />} />
                                <Route path="/opportunities" element={<OpportunitiesPage filters={filters} />} />
                                <Route path="/courses" element={<CoursesPage filters={filters} />} />
                                <Route path="/crowdfunding" element={<CrowdfundingPage />} />
                                <Route path="/my-campaigns" element={<ProtectedRoute><MyCampaignsPage /></ProtectedRoute>} />
                                <Route path="/create-campaign" element={<ProtectedRoute><CreateCampaignPage /></ProtectedRoute>} />
                                <Route path="/chatbot" element={
                                    <ProtectedRoute>
                                        <ChatbotPage />
                                    </ProtectedRoute>
                                } />
                                <Route path="/profile" element={
                                    <ProtectedRoute>
                                        <ProfilePage />
                                    </ProtectedRoute>
                                } />
                                <Route path="/login" element={<LoginPage />} />
                                <Route path="/signup" element={<SignupPage />} />
                            </Routes>
                        </main>
                    </div>
                </div>
            </Router>
        </AuthProvider>
    );
};

export default App;