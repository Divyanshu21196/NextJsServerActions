'use server'

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

// Add product server action
export async function addProductAction(prevState, formData) {
  // Extract form data
  const productData = {
    name: formData.get('name'),
    description: formData.get('description'),
    image: formData.get('image'),
    deliveryType: formData.getAll('deliveryType'),
    quantity: formData.get('quantity')
  };

  // Simple validation
  const errors = {};
  
  if (!productData.name || productData.name.trim().length < 2) {
    errors.name = 'Product name must be at least 2 characters long';
  }
  
  if (!productData.description || productData.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters long';
  }
  
  if (!productData.image || productData.image.trim().length < 5) {
    errors.image = 'Please provide a valid image URL';
  }
  
  if (!productData.deliveryType || productData.deliveryType.length === 0) {
    errors.deliveryType = 'Please select at least one delivery type';
  }
  
  if (!productData.quantity) {
    errors.quantity = 'Please select a quantity';
  }

  // Return errors if validation fails
  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
      data: productData
    };
  }

  // Call API to save product
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/product`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    });

    if (!response.ok) {
      const result = await response.json();
      return {
        success: false,
        errors: { general: result.error || 'Failed to add product' },
        data: productData
      };
    }


    revalidatePath('/');
    revalidatePath('/add');
  
  } catch (error) {
    console.log(error)
    return {
      success: false,
      errors: { general: 'An unexpected error occurred' },
      data: productData
    };
  }
  redirect('/');
}

// Edit product server action
export async function editProductAction(prevState, formData) {
  // Extract form data
  const productData = {
    id: formData.get('id'),
    name: formData.get('name'),
    description: formData.get('description'),
    image: formData.get('image'),
    deliveryType: formData.getAll('deliveryType'),
    quantity: formData.get('quantity')
  };

  // Simple validation
  const errors = {};
  
  if (!productData.name || productData.name.trim().length < 2) {
    errors.name = 'Product name must be at least 2 characters long';
  }
  
  if (!productData.description || productData.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters long';
  }
  
  if (!productData.image || productData.image.trim().length < 5) {
    errors.image = 'Please provide a valid image URL';
  }
  
  if (!productData.deliveryType || productData.deliveryType.length === 0) {
    errors.deliveryType = 'Please select at least one delivery type';
  }
  
  if (!productData.quantity) {
    errors.quantity = 'Please select a quantity';
  }

  // Return errors if validation fails
  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
      data: productData
    };
  }

  // Call API to update product
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/product`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    });

    if (!response.ok) {
      const result = await response.json();
      return {
        success: false,
        errors: { general: result.error || 'Failed to update product' },
        data: productData
      };
    }

   revalidatePath('/');
    revalidatePath(`/edit/${productData.id}`);

  } catch (error) {
    return {
      success: false,
      errors: { general: 'An unexpected error occurred' },
      data: productData
    };
  }
  redirect('/');
}
