import {
  FileTypeValidator,
  MaxFileSizeValidator,
  ParseFilePipe,
} from '@nestjs/common';

export function imageFileValidationPipe() {
  return new ParseFilePipe({
    validators: [
      new MaxFileSizeValidator({ maxSize: 600 * 1024 }), // 600 KB
      new FileTypeValidator({ fileType: /(jpeg|jpg|png|webp)$/i }), // allow jpg, jpeg, png, webp
    ],
  });
}
