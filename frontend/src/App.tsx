import React from 'react';
import MessageList from './components/MessageList';
import AddMessageForm from './components/AddMessageForm';
import { useMessages } from './hooks/useMessages';

const App: React.FC = () => {
  const { messages, fetchMessages } = useMessages('http://localhost:3000');
  return (
    <div className="flex flex-col h-screen">
      <h1 className="text-2xl font-bold text-center p-4">AI Chat</h1>
      <MessageList messages={messages} />
      <AddMessageForm onMessageSent={() => {
        fetchMessages();
      }} />
    </div>
  );
};

export default App;