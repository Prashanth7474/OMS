// src/products/product.service.ts
import { Injectable } from '@nestjs/common';
import { CreateProductDto } from '../dto/create-product.dto';
import { UpdateProductDto } from '../dto/update-product.dto';
import { eq } from 'drizzle-orm';
import { db } from 'src/database/db.connection';
import { products } from 'src/database/schemas/product manager/products';

@Injectable()
export class ProductService {
  async create(createProductDto: CreateProductDto) {
    const result = await db.insert(products).values(createProductDto).returning();
    return result[0];
  }

  async findAll() {
    return await db.select().from(products);
  }

  async findOne(id: number) {
    const result = await db.select().from(products).where(eq(products.id, id));
    return result[0];
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const result = await db
      .update(products)
      .set(updateProductDto)
      .where(eq(products.id, id))
      .returning();
    return result[0];
  }

  async remove(id: number) {
    return await db.delete(products).where(eq(products.id, id));
  }
}
