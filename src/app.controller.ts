import { 
  Controller, 
  Post, 
  Get, 
  UseInterceptors, 
  UploadedFiles, 
  HttpException, 
  HttpStatus 
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { AppService } from './app.service';
import { AudioConversionService } from './function/audio.convertion'
import { Express } from 'express'; // Importa a tipagem do Express

@Controller()
export class AppController {
  constructor(private readonly audioConversionService: AudioConversionService) {}

  @Post('convert')
  @UseInterceptors(FilesInterceptor('audio')) 
  async convert(@UploadedFiles() files: Express.Multer.File[]) { // Tipagem Multer
    
    if (!files || files.length === 0) {
      throw new HttpException('Nenhum arquivo de áudio foi enviado', HttpStatus.BAD_REQUEST);
    }

    const inputBuffer = files[0].buffer;
    const outputFormat = 'mp3'; // Você pode fazer isso ser dinâmico

    try {
      const outputBuffer = await this.audioConversionService.convert(inputBuffer, outputFormat);

      // retorno do buffer em base64 para o front
      return { 
        success: true, 
        message: `Conversão para ${outputFormat} bem-sucedida!`,
        data: outputBuffer.toString('base64') 
      };

    } catch (error) {
      console.error(error.message);
      throw new HttpException(
        'Erro interno na conversão de áudio.', 
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}
