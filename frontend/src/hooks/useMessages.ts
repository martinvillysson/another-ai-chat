import { useState, useEffect } from 'react';
import axios from 'axios';

export interface Message {
  id: number;
  user_message: string;
  ai_response: string;
  created_at: Date;
}

export const useMessages = (url: string) => {
  const [messages, setMessages] = useState([]);
  
  const fetchMessages = async () => {
    await axios.get(`${url}/messages`).then(response => {
      setMessages(response.data.messages)
    });
  };

  useEffect(() => {
    if (url) {
      let ignore = false;
      if(!ignore){
        fetchMessages();
      }
      return () => {
        ignore = true;
      }
    }
  }, [url]);

  return {messages, fetchMessages};
}