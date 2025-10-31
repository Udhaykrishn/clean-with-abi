import { UserEntity } from 'src/domain/entity/user';
import { CreateUserDto } from '../dtos/users/create-user.dto';
import { CreateResponseUserDto } from '../dtos/users/res/response-user-dto.res';
import { IUserApplicationMappers } from '../interface/mappers/users/users-application.interface';

export class UserApplicationMapper implements IUserApplicationMappers {
  async toDomain(dto: CreateUserDto): Promise<UserEntity> {
    return UserEntity.create({
      email: dto.email,
      password: dto.password,
      username: dto.username,
    });
  }

  toResponse(user: UserEntity):CreateResponseUserDto {
    return {
      id: user.id!,
      email: user.email,
      username: user.username,
    };
  }

}
