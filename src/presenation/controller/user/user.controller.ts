import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Inject,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { CreateUserDto } from 'src/application/dtos/users/create-user.dto';
import { CreateResponseUserDto } from 'src/application/dtos/users/res/response-user-dto.res';
import { UpdateUserDto } from 'src/application/dtos/users/update-user.dto';
import { type IExecutable } from 'src/application/interface/executable.interface';
import { PaginationEnum } from 'src/domain/enums/pagination.enums';
import { USERS_TOKEN } from 'src/domain/enums/users/users-token.enum';
import { PaginationInputType } from 'src/domain/types/pagination-input.type';
import { USER_ROUTERS } from 'src/domain/enums/routes';
import { USER_MESSAGES } from 'src/domain/enums/messages/users.message';

@Controller(USER_ROUTERS.ROUTER)
export class UserController {
  constructor(
    @Inject(USERS_TOKEN.USER_CREATE_USE_CASE)
    private readonly _userCreateUseCase: IExecutable<
      CreateUserDto,
      CreateResponseUserDto
    >,
    @Inject(USERS_TOKEN.USER_GET_USE_CASE)
    private readonly _getUsersUseCase: IExecutable<
      Omit<PaginationInputType, PaginationEnum.PAGE | PaginationEnum.TOTAL>,
      any
    >,
    @Inject(USERS_TOKEN.USER_UPDATE_USE_CASE)
    private readonly _updateUsersUseCase: IExecutable<
      { userId: string; updateDto: UpdateUserDto },
      CreateResponseUserDto
    >,
    @Inject(USERS_TOKEN.USER_DELETE_USE_CASE)
    private readonly _deleteUserUseCase: IExecutable<
      { userId: string },
      boolean
    >,
  ) {}

  @Post(USER_ROUTERS.DEFAULT)
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() userDto: CreateUserDto): Promise<CreateResponseUserDto> {
    return this._userCreateUseCase.execute(userDto);
  }

  @Get(USER_ROUTERS.DEFAULT)
  @HttpCode(HttpStatus.OK)
  async getAllUsers(
    @Query(PaginationEnum.PAGE) page: number,
    @Query(PaginationEnum.LIMIT) limit: number,
  ) {
    return this._getUsersUseCase.execute({ page, limit, skip: 0 });
  }

  @Patch(`:${USER_ROUTERS.ID_PARAM}`)
  @HttpCode(HttpStatus.OK)
  updateUser(
    @Param(USER_ROUTERS.ID_PARAM) userId: string,
    @Body() updateDto: UpdateUserDto,
  ) {
    return this._updateUsersUseCase.execute({ userId, updateDto });
  }

  @Delete(`:${USER_ROUTERS.ID_PARAM}`)
  @HttpCode(HttpStatus.OK)
  async deleteUser(@Param(USER_ROUTERS.ID_PARAM) userId: string) {
    const user = await this._deleteUserUseCase.execute({ userId });
    if (user) {
      return {
        success: true,
        message: USER_MESSAGES.USER_DELETE,
      };
    }
  }
}
