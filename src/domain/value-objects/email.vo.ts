export class Email {
  private constructor(private readonly value: string) {}

  static create(value: string): Email {
    // const { valid, reason } = await validate({
    //     email: value,
    //     // validateSMTP: true,
    //     // validateMx: true,
    //     // validateTypo: true,
    //     validateRegex: true,
    // })
    // if (!valid) {
    //     throw new NotFoundException(`Invalid email: ${reason || 'Unknown error'}`);

    // }
    return new Email(value);
  }

  getValue(): string {
    return this.value;
  }
}
