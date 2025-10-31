import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { UserEntity } from 'src/domain/entity/user';
import { IUserRepository } from 'src/application/repository/users/user-repository.interface';
import { User, UserDocument } from '../models/user.shema';
import { Model } from 'mongoose';
import { BaseRepository } from './base.repository';
import { PaginationInputType } from 'src/domain/types/pagination-input.type';
import { PaginationResponse } from 'src/domain/types/pagination-response.type';
import { type IUserPresitanceMapper } from 'src/application/interface/mappers/users/user-presi.interface';
import { USER_MAPPER } from 'src/domain/enums/users';

@Injectable()
export class UserRepository
  extends BaseRepository<UserEntity>
  implements IUserRepository<UserEntity>
{
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @Inject(USER_MAPPER.USER_PRESISTANCE)
     userPresistance: IUserPresitanceMapper,
  ) {
    super(userModel, userPresistance);
  }

  async findAllUsers(
    pages: PaginationInputType,
  ): Promise<PaginationResponse<UserEntity> | null> {
    const docs = await this.userModel
      .find()
      .skip(pages.skip)
      .limit(pages.limit)
      .exec();
    const total = await this.userModel.countDocuments();
    const page = Math.ceil(total / pages.limit);
    const data = await Promise.all(
      docs.map((doc) => this.mapper.fromMongo(doc)),
    );

    return {
      data,
      page:page ?? 0,
      total,
    };
  }
}
