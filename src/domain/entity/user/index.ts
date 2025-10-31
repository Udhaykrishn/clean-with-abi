import { UpdateUserDto } from 'src/application/dtos/users/update-user.dto';
import { Email, Password } from 'src/domain/value-objects';

export class UserEntity {
  private readonly _id?: string;
  private _email: Email;
  private _password: Password;
  private _username: string;

  private constructor(
    email: Email,
    password: Password,
    username: string,
    id?: string,
  ) {
    this._email = email;
    this._password = password;
    this._username = username;
    this._id = id;
  }

  async updateDetails(updateDto: UpdateUserDto) {
    if (updateDto.email) await this.changeEmail(updateDto.email);
    if (updateDto.password) await this.changePassowrd(updateDto.password);
    if (updateDto.username) this.changeUsername(updateDto.username);
  }

  static async create(data: {
    email: string;
    password: string;
    username: string;
    id?: string;
  }): Promise<UserEntity> {
    const email = Email.create(data.email);
    const hashedPassword = await Password.create(data.password);
    return new UserEntity(email, hashedPassword, data.username, data.id);
  }

  get id(): string | undefined {
    return this._id;
  }

  get email(): string {
    return this._email.getValue();
  }

  get username(): string {
    return this._username;
  }

  get password(): string {
    return this._password.getValue();
  }

   async  verifyPassword(plainPassword: string): Promise<boolean> {
    return this._password.verify(plainPassword);
  }

  async changeEmail(email: string): Promise<void> {
    this._email = Email.create(email);
  }

  async changePassowrd(plainPassword: string): Promise<void> {
    this._password = await Password.create(plainPassword);
  }

  changeUsername(username: string): void {
    this._username = username;
  }
}
