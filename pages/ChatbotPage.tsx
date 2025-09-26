
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, ChatRole } from '../types';
import { getChatResponse } from '../services/geminiService';

export const ChatbotPage: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { role: ChatRole.Model, text: "Hello! I'm the GPF assistant. How can I help you find an opportunity today? Try asking something like 'Show me scholarships for students in Asia'." }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (input.trim() === '' || isLoading) return;

        const userMessage: ChatMessage = { role: ChatRole.User, text: input };
        setMessages(prev => [...prev, userMessage, { role: ChatRole.Model, text: '', isLoading: true }]);
        setInput('');
        setIsLoading(true);

        const response = await getChatResponse(messages, input);

        setMessages(prev => {
            const newMessages = [...prev];
            const lastMessage = newMessages[newMessages.length - 1];
            if (lastMessage && lastMessage.isLoading) {
                lastMessage.text = response;
                lastMessage.isLoading = false;
            }
            return newMessages;
        });
        setIsLoading(false);
    };
    
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-120px)] max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl border">
            <div className="p-4 border-b">
                <h2 className="text-xl font-bold text-gray-800 text-center">AI Opportunity Finder</h2>
            </div>
            <div className="flex-1 p-6 overflow-y-auto space-y-6">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex gap-3 ${msg.role === ChatRole.User ? 'justify-end' : 'justify-start'}`}>
                        {msg.role === ChatRole.Model && (
                             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex-shrink-0 flex items-center justify-center text-white font-bold text-lg">
                                A
                             </div>
                        )}
                        <div className={`max-w-md lg:max-w-lg px-4 py-3 rounded-2xl ${msg.role === ChatRole.User ? 'bg-blue-600 text-white rounded-br-lg' : 'bg-gray-100 text-gray-800 rounded-bl-lg'}`}>
                            {msg.isLoading ? (
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
                                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-75"></div>
                                    <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150"></div>
                                </div>
                            ) : (
                                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                            )}
                        </div>
                         {msg.role === ChatRole.User && (
                             <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0 flex items-center justify-center text-gray-600 font-bold text-lg">
                                U
                             </div>
                        )}
                    </div>
                ))}
                <div ref={chatEndRef} />
            </div>
            <div className="p-4 border-t bg-white rounded-b-2xl">
                <div className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask about opportunities..."
                        className="w-full pl-4 pr-12 py-3 border rounded-full text-sm text-gray-700 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                        disabled={isLoading}
                    />
                    <button onClick={handleSend} disabled={isLoading} className="absolute inset-y-0 right-0 flex items-center justify-center w-12 h-full text-blue-600 hover:text-blue-800 disabled:text-gray-400 disabled:cursor-not-allowed">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};
