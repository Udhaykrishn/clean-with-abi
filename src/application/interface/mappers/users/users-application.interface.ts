import { CreateUserDto } from "src/application/dtos/users/create-user.dto";
import { CreateResponseUserDto } from "src/application/dtos/users/res/response-user-dto.res";
import { UserEntity } from "src/domain/entity/user";

export interface IUserApplicationMappers{
    toDomain(data:CreateUserDto):Promise<UserEntity>
    toResponse(user:UserEntity):CreateResponseUserDto
}