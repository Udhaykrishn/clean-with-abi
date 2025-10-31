import { PaginationResponse } from 'src/domain/types/pagination-response.type';
import { IBaseRepository } from '../base-repository.interface';
import { PaginationInputType } from 'src/domain/types/pagination-input.type';

export interface IUserRepository<T> extends IBaseRepository<T> {
  findAllUsers(
    pages: PaginationInputType,
  ): Promise<PaginationResponse<T> | null>;
}
