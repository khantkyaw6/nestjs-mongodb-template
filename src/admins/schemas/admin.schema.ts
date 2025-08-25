import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export enum AdminRole {
  ADMIN = 'admin',
  SUPERADMIN = 'superadmin',
  STAFF = 'staff',
}
@Schema({
  timestamps: true,
  collection: 'admins',
})
export class Admin {
  @Prop({ required: true })
  name: string;

  @Prop({ unique: true, required: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({
    required: true,
    enum: AdminRole,
    default: AdminRole.ADMIN,
  })
  role: AdminRole;
}

export const AdminSchema = SchemaFactory.createForClass(Admin);
