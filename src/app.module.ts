import { Module } from '@nestjs/common';
import { EnvConfigModule } from './shared/infrastructure/env-config/env-config.module';
import { UsersModule } from './users/infrastructure/users.module';
import { AuthModule } from './auth/infrastructure/auth.module';
import { DatabaseModule } from './shared/infrastructure/database/database.module';
import { CategoriesModule } from './categories/infrastructure/categories.module';

@Module({
  imports: [
    EnvConfigModule,
    UsersModule,
    CategoriesModule,
    DatabaseModule,
    AuthModule,
  ],
})
export class AppModule { }
