import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class Message {
    @PrimaryGeneratedColumn()
    id: number;

    @Column('text')
    user_message: string;

    @Column('text')
    ai_response: string;

    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date;
}


