import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { AudioConversionService } from './function/audio.convertion'; // Certifique-se de importar o AudioConversionService

@Module({
  controllers: [AppController],
  providers: [AppService, AudioConversionService], // Adicione o AudioConversionService à lista de provedores
})
export class AppModule {}

