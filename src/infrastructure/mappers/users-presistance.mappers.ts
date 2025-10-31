import { IUserPresitanceMapper } from "src/application/interface/mappers/users/user-presi.interface";
import { UserEntity } from "src/domain/entity/user";

export class UserPresitanceMapper implements IUserPresitanceMapper {
    toMongo(user: UserEntity): any {
        return {
            email: user.email,
            username: user.username,
            password: user['password'],
        };
    }

    async fromMongo(doc: any): Promise<UserEntity> {
        return UserEntity.create({
            id: doc._id,
            email: doc.email,
            password: doc.password,
            username: doc.username,
        });
    }

}