import { Module } from '@nestjs/common';
import { UserModule } from '../presenation/controller/user/user.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      useFactory: () => ({
        uri: 'mongodb://localhost:27017/myProejct',
      }),
    }),
    UserModule,
  ],
})
export class AppModule {}
