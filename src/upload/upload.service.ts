import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  DeleteObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';

@Injectable()
export class UploadService {
  private readonly s3Client: S3Client;

  constructor(private readonly configService: ConfigService) {
    this.s3Client = new S3Client({
      region: this.configService.getOrThrow<string>('aws_s3.region'),
      credentials: {
        accessKeyId: this.configService.getOrThrow<string>(
          'aws_s3.access_key_id',
        ),
        secretAccessKey:
          this.configService.getOrThrow<string>('aws_s3.secret_key'),
      },
    });
  }

  async upload(folderName: string, fileName: string, file: Buffer) {
    const key = `${folderName}/${fileName}`;
    await this.s3Client.send(
      new PutObjectCommand({
        Bucket: this.configService.getOrThrow<string>('aws_s3.bucket_name'),
        Key: key,
        Body: file,
      }),
    );

    return key;
  }

  async delete(key: string): Promise<{ deleted: boolean; existed: boolean }> {
    // Check if file exists

    console.log('in above checkResult');

    try {
      await this.s3Client.send(
        new HeadObjectCommand({
          Bucket: this.configService.getOrThrow<string>('aws_s3.bucket_name'),
          Key: key,
        }),
      );

      await this.s3Client.send(
        new DeleteObjectCommand({
          Bucket: this.configService.getOrThrow<string>('aws_s3.bucket_name'),
          Key: key,
        }),
      );
    } catch (error) {
      console.log({ error, name: error.name });
      if (error.name === 'NotFound') return { deleted: false, existed: false };
    }

    return { deleted: true, existed: true };
  }
}
