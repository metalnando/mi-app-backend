import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductsDto } from './ProductsDto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  async create(@Body() createProductDto: ProductsDto) {
    try {
      const product = await this.productService.createProduct(createProductDto);
      return {
        message: 'Producto creado exitosamente',
        data: product,
      };
    } catch {
      throw new HttpException(
        'Error al crear el producto',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  // Obtener todos los productos
  @Get()
  async findAll() {
    const products = await this.productService.FindAll();
    return {
      message: 'Lista de productos',
      data: products,
    };
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateProductDto: ProductsDto) {
    const product = await this.productService.EditProduct(id, updateProductDto);
    if (!product) {
      throw new HttpException('Producto no encontrado', HttpStatus.NOT_FOUND);
    }
    return {
      message: 'Producto actualizado correctamente',
      data: product,
    };
  }

  // Eliminar producto por ID
  @Delete(':id')
  async remove(@Param('id') id: string) {
    const deleted = await this.productService.DeleteProduct(id);
    if (!deleted) {
      throw new HttpException('Producto no encontrado', HttpStatus.NOT_FOUND);
    }
    return {
      message: 'Producto eliminado correctamente',
      data: deleted,
    };
  }
}
