import { Inject, Injectable } from '@nestjs/common';
import { CreateResponseUserDto } from 'src/application/dtos/users/res/response-user-dto.res';
import { IExecutable } from 'src/application/interface/executable.interface';
import { type IUserApplicationMappers } from 'src/application/interface/mappers/users/users-application.interface';
import { UserEntity } from 'src/domain/entity/user';
import { PaginationEnum } from 'src/domain/enums/pagination.enums';
import { USER_MAPPER } from 'src/domain/enums/users';
import { USERS_TOKEN } from 'src/domain/enums/users/users-token.enum';
import { type IUserRepository } from 'src/application/repository/users/user-repository.interface';
import { PaginationInputType } from 'src/domain/types/pagination-input.type';
import { PaginationResponse } from 'src/domain/types/pagination-response.type';

@Injectable()
export class GetUsersUseCase
  implements
    IExecutable<
      Omit<PaginationInputType, PaginationEnum.PAGE | PaginationEnum.TOTAL>,
      any
    >
{
  constructor(
    @Inject(USERS_TOKEN.USER_REPOSITORY)
    private readonly _userRepository: IUserRepository<UserEntity>,
    @Inject(USER_MAPPER.USER_APPLICATION)
    private readonly _userMapper: IUserApplicationMappers,
  ) {}
  async execute(
    data: Omit<PaginationInputType, PaginationEnum.PAGE | PaginationEnum.TOTAL>,
  ): Promise<PaginationResponse<CreateResponseUserDto> | null> {
    const skip = (data.page - 1) * data.limit;

    data.skip = skip;

    const users = await this._userRepository.findAllUsers(data);

    if (!users || users.data.length === 0) {
      return {
        data: [],
        page: 0,
        total: 0,
      };
    }

    const result = users.data.map((data) => this._userMapper.toResponse(data));
    return {
      data: result,
      total: users.total,
      page: users.page,
    };
  }
}
