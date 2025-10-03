import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MessageService } from './service/MessageService';
import { MessageController } from './controller/MessageController';
import { Message } from './entity/Message';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'postgres',
            host: 'localhost',
            port: 5432,
            username: 'postgres',
            password: 'password',
            database: 'anotheraichat',
            entities: [__dirname + '/entity/*.{ts,js}'],
            synchronize: true,
            autoLoadEntities: true,
        }),
        TypeOrmModule.forFeature([Message]),
    ],
    controllers: [MessageController],
    providers: [MessageService],
})
export class AppModule {}