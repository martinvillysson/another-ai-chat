import { Controller, Post, Get, Body } from '@nestjs/common';
import { MessageService } from '../service/MessageService';

@Controller('messages')
export class MessageController {
    constructor(private readonly messageService: MessageService) { }

    @Post()
    async sendMessage(@Body() body: { user_message: string }): Promise<{ ai_response: string, user_message: string }> {
        const userMessage = body.user_message;
        const response = await this.messageService.sendMessage(userMessage);
        return { ai_response: response.ai_response, user_message: body.user_message };
    }

    @Get()
    async getMessages(): Promise<{ messages: { id: number; user_message: string; ai_response: string; created_at: Date }[] }> {
        const messages = await this.messageService.getMessages();
        return { messages };
    }
}