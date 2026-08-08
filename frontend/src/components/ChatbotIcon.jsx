import React from 'react';

const ChatbotIcon = () => {
  const handleIconClick = () => {
    // If your chatbot runs on a separate port locally (e.g., 5000)
    const chatbotUrl = 'http://localhost:8501'; 

    // Opens it in a perfectly sized popup on the right side of the screen
    const width = 550;
    const height = 750;
    const left = window.screen.width - width - 40;
    const top = 20;

    window.open(
      chatbotUrl,
      'ChatbotWindow',
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
  };

 return (
  <div 
    onClick={handleIconClick}
    className="flex items-center justify-center w-20 h-10 bg-blue-900 text-white rounded-full shadow-md cursor-pointer hover:bg-blue-900 hover:scale-110 transition-all duration-200 ml-4"
    title="Chatbot"
  >
    {/* Sleek Chat Icon */}
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a.598.598 0 0 1-.655-.705l.408-1.531C3.446 17.39 2.25 14.839 2.25 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
    </svg>
  </div>
);
};

export default ChatbotIcon;