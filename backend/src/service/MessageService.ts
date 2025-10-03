import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Message } from '../entity/Message';
import { Repository } from 'typeorm';
import axios from 'axios';

@Injectable()
export class MessageService {
    constructor(
        @InjectRepository(Message)
        private readonly messageRepository: Repository<Message>,
    ) { }

    async sendMessage(userMessage: string): Promise<Message> {
        const message = new Message();
        message.user_message = userMessage;

        try {
            // Call the Ollama API to get an AI response
            const response = await axios.post(process.env.OLLAMA_API_URL || 'http://localhost:11434/api/chat', {
                messages: [
                    { role: 'user', content: userMessage },
                ],
                model: process.env.OLLAMA_MODEL || 'llama3',
                stream: false,
            }, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            message.ai_response = response?.data?.message?.content;
        } catch (error) {
            console.error('Error calling Ollama API:', error);
            throw new Error('Failed to get AI response');
        }

        return await this.messageRepository.save(message);
    }

    async getMessages(): Promise<Message[]> {
        return await this.messageRepository.find({ order: { created_at: 'ASC' } });
    }
}