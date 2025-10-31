import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import {
  CreateUserUseCase,
  DeleteUserUseCase,
  GetUsersUseCase,
  UpdateUserUseCase,
} from 'src/application/use-cases/users';
import { UserApplicationMapper } from 'src/application/mappers/users-application.mappers';
import { MongooseModule } from '@nestjs/mongoose';
import {
  User,
  UserSchema,
} from 'src/infrastructure/database/mongodb/models/user.shema';
import { UserRepository } from 'src/infrastructure/database/mongodb/repository/user.repository';
import { USERS_TOKEN } from 'src/domain/enums/users/users-token.enum';
import { USER_MAPPER } from 'src/domain/enums/users';
import { UserPresitanceMapper } from 'src/infrastructure/mappers/users-presistance.mappers';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [UserController],
  providers: [
    {
      provide:USER_MAPPER.USER_APPLICATION,
      useClass:UserApplicationMapper
    },
    {
      provide:USER_MAPPER.USER_PRESISTANCE,
      useClass:UserPresitanceMapper
    },
    {
      provide: USERS_TOKEN.USER_CREATE_USE_CASE,
      useClass: CreateUserUseCase,
    },
    {
      provide: USERS_TOKEN.USER_GET_USE_CASE,
      useClass: GetUsersUseCase,
    },
    {
      provide: USERS_TOKEN.USER_REPOSITORY,
      useClass: UserRepository,
    },
    {
      provide: USERS_TOKEN.USER_UPDATE_USE_CASE,
      useClass: UpdateUserUseCase,
    },
    {
      provide: USERS_TOKEN.USER_DELETE_USE_CASE,
      useClass: DeleteUserUseCase,
    },
  ],
  exports: [],
})
export class UserModule {}
