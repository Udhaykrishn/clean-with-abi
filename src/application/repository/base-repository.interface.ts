export interface IBaseRepository<T> {
  save(entity: T): Promise<T>;
  findById(id: string): Promise<T | null>;
  findAll(): Promise<T[]>;
  deleteById(id: string): Promise<boolean>;
  findByIdAndUpdate(id: string, update: T): Promise<T | null>;
}
