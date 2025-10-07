import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IProducts } from './ProductsModel';
import { ProductsDto } from './ProductsDto';

@Injectable()
export class ProductService {
  constructor(@InjectModel('Product') private productModel: Model<IProducts>) {}

  async createProduct(createProductDto: ProductsDto) {
    const respuesta = await this.productModel.create(createProductDto);
    return respuesta;
  }

  async FindAll() {
    return await this.productModel.find();
  }

  async EditProduct(id: string, productDto: ProductsDto) {
    const respuesta = await this.productModel.findByIdAndUpdate(id, productDto);
    return respuesta;
  }

  async DeleteProduct(id: string) {
    const respuesta = await this.productModel.findByIdAndDelete(id);
    return respuesta;
  }
}
