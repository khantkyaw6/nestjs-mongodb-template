import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({
  timestamps: true,
  collection: 'otps',
})
export class Otp {
  @Prop({ required: true })
  otp: string;

  @Prop({ required: true })
  email: string;

  @Prop({ default: false })
  verified: boolean;

  @Prop({ type: Date, default: Date.now, index: { expireAfterSeconds: 300 } }) // TTL
  expiredAt: Date;
}

export const OtpSchema = SchemaFactory.createForClass(Otp);
