import React from 'react';
import { type Message } from '../hooks/useMessages';

const MessageList: React.FC<{messages:Message[]}> = ({messages}) => {
  
  return (
    <>
      {messages?.map((message, index) => (
        <div key={index} className="flex flex-col space-y-3 p-4 bg-white rounded shadow">
          <div className="max-w-xs p-3 rounded-lg bg-blue-500 text-white self-end">
            <p>{message.user_message}</p>
          </div>
          <div className="max-w-xs p-3 rounded-lg bg-gray-200 text-gray-800 self-start">
            <p>{message.ai_response}</p>
          </div>
        </div>
      ))}
    </>
  );
};

export default MessageList;