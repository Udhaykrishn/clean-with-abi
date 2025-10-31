import { CreateUserDto } from "src/application/dtos/users/create-user.dto";
import { UserEntity } from "src/domain/entity/user";

export interface IUserPresitanceMapper{
    toMongo(data:CreateUserDto):any
    fromMongo(user:any):Promise<UserEntity>
}