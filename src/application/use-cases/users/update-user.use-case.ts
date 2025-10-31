import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateResponseUserDto } from 'src/application/dtos/users/res/response-user-dto.res';
import { UpdateUserDto } from 'src/application/dtos/users/update-user.dto';
import { type IExecutable } from 'src/application/interface/executable.interface';
import { type IUserApplicationMappers } from 'src/application/interface/mappers/users/users-application.interface';
import { UserEntity } from 'src/domain/entity/user';
import { USER_MESSAGES } from 'src/domain/enums/messages/users.message';
import { USER_MAPPER } from 'src/domain/enums/users';
import { USERS_TOKEN } from 'src/domain/enums/users/users-token.enum';
import { type IUserRepository } from 'src/application/repository/users/user-repository.interface';

@Injectable()
export class UpdateUserUseCase
  implements
    IExecutable<
      { userId: string; updateDto: UpdateUserDto },
      CreateResponseUserDto
    >
{
  constructor(
    @Inject(USERS_TOKEN.USER_REPOSITORY)
    private readonly _userRepository: IUserRepository<UserEntity>,
    @Inject(USER_MAPPER.USER_APPLICATION)
    private readonly _userMapper: IUserApplicationMappers,
  ) {}
  async execute(dto: {
    userId: string;
    updateDto: UpdateUserDto;
  }): Promise<CreateResponseUserDto> {
    const { updateDto, userId } = dto;

    const user = await this._userRepository.findById(userId);

    if (!user) {
      throw new NotFoundException(USER_MESSAGES.USER_NOT_FOUND);
    }

    await user.updateDetails(updateDto);

    const saveUser = await this._userRepository.findByIdAndUpdate(userId, user);


    if (!saveUser) {
      throw new NotFoundException(USER_MESSAGES.USER_UPDATE_FAILED);
    }

    return this._userMapper.toResponse(saveUser);
  }
}
