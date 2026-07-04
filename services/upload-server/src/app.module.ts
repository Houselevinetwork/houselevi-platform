import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

// TODO(wire-up): import this service's feature modules from ./<module>/
// TODO(wire-up): import shared providers from @houselevi/shared

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGODB_URI as string),
    // ...feature modules here
  ],
})
export class AppModule {}