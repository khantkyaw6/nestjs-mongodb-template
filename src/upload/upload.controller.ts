import {
  Controller,
  Post,
  Body,
  UseInterceptors,
  UploadedFile,
  Delete,
} from '@nestjs/common';
import { UploadService } from './upload.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { imageFileValidationPipe } from 'src/common/pipes/file-validation.pipe';
import { generateFileName } from 'src/common/helpers/filename.builder';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile(imageFileValidationPipe())
    file: Express.Multer.File,
  ): Promise<{
    message: string;
    data: {
      key: string;
    };
  }> {
    console.log({ file });

    const key = await this.uploadService.upload(
      'posts',
      generateFileName(file.mimetype),
      file.buffer,
    );

    console.log({ key });

    return {
      message: 'File uploaded successfully.',
      data: { key },
    };
  }

  @Delete()
  async deleteFile(
    @Body('key') key: string,
  ): Promise<{ message: string; key?: string | null }> {
    console.log('in controller');
    if (!key) {
      return { message: 'Key is required', key: null };
    }

    const result = await this.uploadService.delete(key);

    if (result.existed && result.deleted) {
      return { message: 'File deleted successfully', key };
    } else if (!result.existed) {
      return { message: 'File not found', key };
    }

    return { message: 'Unknown Error.', key };
  }
}
