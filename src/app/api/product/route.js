import { NextResponse } from 'next/server';
import path, { resolve } from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

const filePath = path.join(process.cwd(), 'data', 'ProductData.json');


export async function GET(request) {

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  try {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(fileContent);
    const products = data.products || [];

    if (id) {

      const product = products.find(p => p.id === id);
      if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
      }
      return NextResponse.json({ product });
    }


    await new Promise(resolve=>setTimeout(resolve,2000))
    return NextResponse.json({ products });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read product data' }, { status: 500 });
  }
}


export async function POST(request) {
  try {
    const body = await request.json();
    const { name, description, image, deliveryType, quantity } = body;


    if (!name || !description || !image || !deliveryType || !quantity) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const fileContents = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(fileContents);
    const products = data.products || [];


    const newProduct = {
      id: uuidv4(),
      name: name.trim(),
      description: description.trim(),
      image: image.trim(),
      deliveryType: Array.isArray(deliveryType) ? deliveryType : [deliveryType],
      quantity: quantity.toString(),
      createdAt: new Date().toISOString()
    };

    products.push(newProduct);

    fs.writeFileSync(filePath, JSON.stringify({ products }, null, 2));

    return NextResponse.json({ 
      message: 'Product added successfully', 
      product: newProduct 
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ error: 'Failed to add product' }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const body = await request.json();
    const { id, name, description, image, deliveryType, quantity } = body;

    if (!id || !name || !description || !image || !deliveryType || !quantity) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const fileContents = fs.readFileSync(filePath, 'utf8');
    const data = JSON.parse(fileContents);
    const products = data.products || [];

    const productIndex = products.findIndex(p => p.id === id);
    if (productIndex === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    products[productIndex] = {
      ...products[productIndex],
      name: name.trim(),
      description: description.trim(),
      image: image.trim(),
      deliveryType: Array.isArray(deliveryType) ? deliveryType : [deliveryType],
      quantity: quantity.toString(),
      updatedAt: new Date().toISOString()
    };

    fs.writeFileSync(filePath, JSON.stringify({ products }, null, 2));

    return NextResponse.json({
      message: 'Product updated successfully',
      product: products[productIndex]
    });

  } catch (error) {
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}
