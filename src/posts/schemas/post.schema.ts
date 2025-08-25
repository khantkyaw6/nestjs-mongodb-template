import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Admin } from 'src/admins/schemas/admin.schema';
import { Category } from 'src/category/schemas/category.schema';
import { User } from 'src/users/schemas/user.schema';

export enum PostStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

@Schema({
  timestamps: true,
  collection: 'posts',
})
export class Post {
  @Prop({ required: true })
  content: string;

  @Prop({
    required: true,
    enum: PostStatus,
    default: PostStatus.PENDING,
  })
  status: string;

  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  user: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: Category.name, required: true })
  category: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: Admin.name,
    default: null,
  })
  admin?: Types.ObjectId;

  @Prop()
  rejectedReason?: string;
}

export const PostSchema = SchemaFactory.createForClass(Post);
