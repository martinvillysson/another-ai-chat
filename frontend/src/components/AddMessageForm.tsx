import axios from 'axios';
import React, { useState } from 'react';

const AddMessageForm: React.FC<{ onMessageSent: () => void }> = ({ onMessageSent }) => {
  const [loading, setLoading] = useState(false);
  const [userMessage, setUserMessage] = useState('');

  const sendMessage = async () => {
    const messageToSend = userMessage?.trim();
    setUserMessage('');
    setLoading(true);

    try {
      await axios.post('http://localhost:3000/messages', { user_message: messageToSend });
      setUserMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      onMessageSent();
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center space-x-2 p-2">
      <input
        type="text"
        value={userMessage}
        onChange={(e) => setUserMessage(e.target.value)}
        placeholder="Type a message..."
        className="border px-3 py-2 rounded-l focus:outline-none flex-grow"
      />
      <button onClick={() => sendMessage()} className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600" disabled={loading}>
        {loading ? (<svg className="mr-3 -ml-1 size-5 animate-spin text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>) : (<></>)}
        Send
      </button>
    </div>
  );
};

export default AddMessageForm;