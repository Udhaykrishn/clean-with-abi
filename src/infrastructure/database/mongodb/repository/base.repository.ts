import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { type IBaseMapper } from 'src/domain/interfaces/mapper/base-repository.mapper';
import { IBaseRepository } from 'src/application/repository/base-repository.interface';

@Injectable()
export abstract class BaseRepository<T> implements IBaseRepository<T> {
  constructor(
    protected readonly model: Model<any>,
    protected readonly mapper: IBaseMapper<T>,
  ) {}

  async save(entity: T): Promise<T> {
    const doc = await this.model.create(this.mapper.toMongo(entity));
    return this.mapper.fromMongo(doc);
  }

  async findById(id: string): Promise<T | null> {
    const doc = await this.model.findById(id).exec();
    if (!doc) return null;
    return this.mapper.fromMongo(doc);
  }

  async findAll(): Promise<T[]> {
    const docs = await this.model.find().exec();
    return Promise.all(docs.map((doc) => this.mapper.fromMongo(doc)));
  }

  async findByIdAndUpdate(id: string, updateDto: any): Promise<T | null> {
    const user = this.mapper.toMongo(updateDto);
    const doc = await this.model
      .findByIdAndUpdate(id, { $set: user }, { new: true })
      .exec();
    if (!doc) return null;
    return this.mapper.fromMongo(doc);
  }

  async deleteById(id: string): Promise<boolean> {
    const user = await this.model.findByIdAndDelete(id).exec();
    return !!user;
  }
}
