import { Inject, NotFoundException } from '@nestjs/common';
import { IExecutable } from 'src/application/interface/executable.interface';
import { UserEntity } from 'src/domain/entity/user';
import { USER_MESSAGES } from 'src/domain/enums/messages/users.message';
import { USERS_TOKEN } from 'src/domain/enums/users/users-token.enum';
import { type IUserRepository } from 'src/application/repository/users/user-repository.interface';

export class DeleteUserUseCase
  implements IExecutable<{ userId: string }, boolean>
{
  @Inject(USERS_TOKEN.USER_REPOSITORY)
  private readonly _userRepository: IUserRepository<UserEntity>;

  async execute({ userId }: { userId: string }): Promise<boolean> {
    const user = await this._userRepository.findById(userId);

    if (!user) {
      throw new NotFoundException(USER_MESSAGES.USER_NOT_FOUND);
    }

    const deletedUser = await this._userRepository.deleteById(userId);

    if (!deletedUser) {
      throw new Error(USER_MESSAGES.USER_DELETE_FAILED);
    }

    return deletedUser;
  }
}
