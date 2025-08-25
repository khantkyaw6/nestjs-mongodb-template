import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Admin } from 'src/admins/schemas/admin.schema';

@Schema({
  timestamps: true,
  collection: 'categories',
})
export class Category {
  @Prop({ required: true, unique: true })
  title: string;

  @Prop({ required: false, trim: true })
  description: string;

  @Prop({ default: false })
  isDeleteRequest: boolean;

  @Prop({
    type: Types.ObjectId,
    ref: Admin.name,
    default: null,
  })
  admin: Types.ObjectId;
}

export const CategorySchema = SchemaFactory.createForClass(Category);
