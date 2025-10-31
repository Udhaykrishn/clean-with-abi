import { Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from '../../dtos/users/create-user.dto';
import { UserEntity } from 'src/domain/entity/user';
import { IExecutable } from '../../interface/executable.interface';
import type { IUserRepository } from 'src/application/repository/users/user-repository.interface';
import { CreateResponseUserDto } from 'src/application/dtos/users/res/response-user-dto.res';
import { USERS_TOKEN } from 'src/domain/enums/users/users-token.enum';
import { type IUserApplicationMappers } from 'src/application/interface/mappers/users/users-application.interface';
import { USER_MAPPER } from 'src/domain/enums/users';

@Injectable()
export class CreateUserUseCase
  implements IExecutable<CreateUserDto, CreateResponseUserDto> {
    constructor(
      @Inject(USER_MAPPER.USER_APPLICATION)
      private readonly _userMapper: IUserApplicationMappers,
      @Inject(USERS_TOKEN.USER_REPOSITORY)
      private readonly _userRepository: IUserRepository<UserEntity>,
    ) { }
  async execute(userDto: CreateUserDto): Promise<CreateResponseUserDto> {
      const user = await this._userMapper.toDomain({
        email:userDto.email,
        password:userDto.password,
        username:userDto.username
      })

      const saveduser = await this._userRepository.save(user);
      return this._userMapper.toResponse(saveduser);
    }
  }
