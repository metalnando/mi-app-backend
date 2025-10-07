import { MongooseModule } from '@nestjs/mongoose';
import { Schema } from 'mongoose';

export const ProductsSchema = new Schema({
  name: String,
  description: String,
  price: Number,
  stock: Number,
  category: String,
});

export interface IProducts extends MongooseModule {
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
}
