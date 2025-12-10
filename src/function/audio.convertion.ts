import * as ffmpeg from 'fluent-ffmpeg';
import * as ffmpegPath from 'ffmpeg-static';
import * as ffprobePath from 'ffprobe-static';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { Injectable } from '@nestjs/common'; 

ffmpeg.setFfmpegPath(ffmpegPath);
ffmpeg.setFfprobePath(ffprobePath.path);

@Injectable()
export class AudioConversionService {
  async checkFormat(inputBuffer: Buffer): Promise<string> {
    const inputPath = path.join(os.tmpdir(), `inputFile-${Date.now()}`);

    // Fazendo cast para Uint8Array para resolver o erro TS2345
    fs.writeFileSync(inputPath, inputBuffer as Uint8Array);

    const format = await new Promise<string>((resolve, reject) => {
      ffmpeg.ffprobe(inputPath, function(err, metadata) {
        if (err) {
          fs.unlinkSync(inputPath);
          return reject(new Error(`Falha ao ler o formato: ${err.message}`));
        } else {
          resolve(metadata.format.format_name);
        }
      });
    });

    fs.unlinkSync(inputPath);

    return format;
  }

  async convert(inputBuffer: Buffer, outputFormat: string): Promise<Buffer> {
    let inputFormat = await this.checkFormat(inputBuffer)
    console.log(`Convertendo de ${inputFormat} para ${outputFormat}`);
    
    const inputPath = path.join(os.tmpdir(), `inputFile-${Date.now()}.${inputFormat.split(',')[0]}`);
    const outputPath = path.join(os.tmpdir(), `outputFile-${Date.now()}.${outputFormat}`);
  
    // ////
    fs.writeFileSync(inputPath, inputBuffer as Uint8Array);
  
    await new Promise<void>((resolve, reject) => {
      ffmpeg(inputPath)
      .toFormat(outputFormat) 
      .outputOptions('-vn', '-ab', '128k', '-ar', '44100') 
      .save(outputPath)
      .on('end', () => {
        console.log('Conversão concluída.');
        resolve();
      })
      .on('error', (err) => {
        fs.unlinkSync(inputPath);
        fs.unlinkSync(outputPath); 
        reject(new Error(`Falha na conversão de áudio para ${outputFormat}: ${err.message}`));
      });
    });
  
    const outputBuffer = fs.readFileSync(outputPath);
  
    fs.unlinkSync(inputPath);
    fs.unlinkSync(outputPath);
  
    return outputBuffer;
  }
}