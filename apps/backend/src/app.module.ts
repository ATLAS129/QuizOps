import { Module } from '@nestjs/common';
import { PrismaModule } from './modules/prisma/prisma.module.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AiModule } from './modules/ai/ai.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { DeckModule } from './modules/decks/deck.module.js';
import { CardModule } from './modules/cards/card.module.js';
import { UserModule } from './modules/users/user.module.js';
import {
  ThrottlerGuard,
  ThrottlerModule,
  ThrottlerModuleOptions,
} from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PrismaModule,
    AiModule,
    AuthModule,
    DeckModule,
    CardModule,
    UserModule,
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService): ThrottlerModuleOptions => [
        {
          name: 'default',
          ttl: config.get('THROTTLE_TTL') as number,
          limit: config.get('THROTTLE_LIMIT') as number,
        },
        {
          name: 'strict',
          ttl: config.get('THROTTLE_TTL_AUTH') as number,
          limit: config.get('THROTTLE_LIMIT_AUTH') as number,
          skipIf: () => true, // Disabled globally by default
        },
      ],
    }),
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
