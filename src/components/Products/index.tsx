import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { theme } from '../../styles/theme';
import {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useSetPrimaryImageMutation,
  useDeleteProductMutation,
  useAddProductImagesMutation,
  useDeleteProductImageMutation,
} from '../../services/api/productsApi';
import type { Product, ProductImage } from '../../services/api/productsApi';
import { useGetCategoriesQuery } from '../../services/api/productCategoriesApi';

interface ApiError {
  data?: unknown;
  status?: string;
  originalStatus?: number;
  headers?: Record<string, string>;
  request?: Request;
}

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.lg};
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: ${theme.spacing.lg};
  background: ${theme.colors.background};
  border-radius: ${theme.borderRadius.md};
  box-shadow: ${theme.shadows.sm};
  
  th, td {
    padding: ${theme.spacing.md};
    text-align: left;
    border-bottom: 1px solid ${theme.colors.border};
  }
  
  th {
    background-color: ${theme.colors.surface};
    color: ${theme.colors.text};
    font-weight: 600;
  }

  td {
    color: ${theme.colors.text};
  }
`;

const Button = styled.button`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  margin: 0 ${theme.spacing.xs};
  border: none;
  border-radius: ${theme.borderRadius.sm};
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s ease;
  
  &.primary {
    background-color: ${theme.colors.primary};
    color: white;
    
    &:hover {
      background-color: ${theme.colors.primaryDark};
    }
  }
  
  &.danger {
    background-color: ${theme.colors.error};
    color: white;
    
    &:hover {
      background-color: #c82333;
    }
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: ${theme.colors.background};
  padding: ${theme.spacing.lg};
  border-radius: ${theme.borderRadius.lg};
  width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: ${theme.shadows.lg};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

const Input = styled.input`
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.sm};
  width: 100%;
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }
`;

const Select = styled.select`
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.sm};
  width: 100%;
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }
`;

const TextArea = styled.textarea`
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.sm};
  min-height: 100px;
  width: 100%;
  
  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
  }
`;

const ErrorMessage = styled.div`
  color: ${theme.colors.error};
  margin-top: ${theme.spacing.xs};
  font-size: 0.875rem;
`;

const ImagePreview = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  flex-wrap: wrap;
  margin-top: ${theme.spacing.sm};
  
  img {
    width: 100px;
    height: 100px;
    object-fit: cover;
    border-radius: ${theme.borderRadius.sm};
    border: 1px solid ${theme.colors.border};
  }
`;

const ImageContainer = styled.div`
  position: relative;
  display: inline-block;
`;

const ImageCheckbox = styled.input`
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 1;
  width: 20px;
  height: 20px;
  cursor: pointer;
`;

const DeleteButton = styled.button`
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 1;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: ${theme.colors.error};
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  padding: 0;
  
  &:hover {
    background-color: #c82333;
  }
`;

const ProductImage = styled.img<{ isPrimary: boolean }>`
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: ${theme.borderRadius.sm};
  border: 2px solid ${props => props.isPrimary ? theme.colors.primary : theme.colors.border};
  transition: all 0.2s ease;

  &:hover {
    border-color: ${props => props.isPrimary ? theme.colors.primary : theme.colors.primaryLight};
  }
`;

const LoadingOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${theme.borderRadius.sm};
`;

const Thumbnail = styled.img`
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: ${theme.borderRadius.sm};
  border: 1px solid ${theme.colors.border};
`;

const Label = styled.label`
  color: ${theme.colors.text};
  font-weight: 500;
  margin-bottom: ${theme.spacing.xs};
  display: block;
`;

export default function Products() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock_quantity: '',
    category_id: '',
    images: [] as File[],
  });
  const [error, setError] = useState('');
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [existingImages, setExistingImages] = useState<ProductImage[]>([]);
  const [updatingPrimaryImage, setUpdatingPrimaryImage] = useState<number | null>(null);
  const [uploadingImages, setUploadingImages] = useState(false);
  const [deletingImageId, setDeletingImageId] = useState<number | null>(null);

  const { data: products = [], isLoading: isLoadingProducts } = useGetProductsQuery();
  const { data: categories = [], isLoading: isLoadingCategories } = useGetCategoriesQuery();
  const { data: productDetails, isLoading: isLoadingProductDetails } = useGetProductQuery(
    editingProduct?.id || 0,
    { skip: !editingProduct }
  );
  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [setPrimaryImage] = useSetPrimaryImageMutation();
  const [addProductImages] = useAddProductImagesMutation();
  const [deleteProductImage] = useDeleteProductImageMutation();
  const [deleteProduct] = useDeleteProductMutation();

  // Atualizar as imagens quando os detalhes do produto forem carregados
  useEffect(() => {
    if (productDetails) {
      setExistingImages(productDetails.images || []);
    }
  }, [productDetails]);

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        description: editingProduct.description || '',
        price: editingProduct.price.toString(),
        stock_quantity: editingProduct.stock_quantity.toString(),
        category_id: editingProduct.category_id.toString(),
        images: [],
      });
      setImagePreviews([]);
    }
  }, [editingProduct]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    const files = Array.from(e.target.files);

    // Se estiver criando um novo produto, apenas armazene as imagens no estado
    if (!editingProduct) {
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...files]
      }));

      // Criar previews das imagens
      const newPreviews = files.map(file => URL.createObjectURL(file));
      setImagePreviews(prev => [...prev, ...newPreviews]);
      return;
    }

    // Se estiver editando um produto existente, faça o upload
    setUploadingImages(true);

    try {
      console.log('Starting image upload for product:', editingProduct.id);
      console.log('Files to upload:', files.map(f => ({ name: f.name, size: f.size, type: f.type })));
      console.log('Current auth token:', localStorage.getItem('token'));

      // Create FormData and append files
      const formData = new FormData();
      files.forEach(image => {
        formData.append('images[]', image);
      });

      // Log the FormData contents
      console.log('FormData contents:');
      for (const pair of formData.entries()) {
        console.log(pair[0], pair[1]);
      }

      // Make the request
      const result = await addProductImages({
        productId: editingProduct.id,
        images: files
      }).unwrap();

      console.log('Upload successful:', result);
      setExistingImages(result.images || []);
      setImagePreviews([]);
    } catch (error: unknown) {
      const apiError = error as ApiError;
      console.error('Error uploading images:', {
        error,
        message: error instanceof Error ? error.message : 'Unknown error',
        data: apiError.data,
        status: apiError.status,
        originalStatus: apiError.originalStatus,
        stack: error instanceof Error ? error.stack : undefined,
        headers: apiError.headers,
        request: apiError.request
      });
      
      // Try to parse the error response if it's HTML
      if (apiError.data && typeof apiError.data === 'string' && apiError.data.includes('<!DOCTYPE html>')) {
        console.error('Server returned HTML error page instead of JSON response');
        
        // Check if this might be an authentication issue
        if (apiError.originalStatus === 401 || apiError.originalStatus === 403) {
          console.error('This might be an authentication issue. Please check if you are logged in.');
          setError('Authentication error. Please try logging in again.');
          window.location.href = '/login';
          return;
        }

        // If it's a 500 error, it might be a server-side issue
        if (apiError.originalStatus === 500) {
          console.error('Server returned 500 error. This might be a server-side issue.');
          setError('Server error. Please try again later or contact support.');
          return;
        }
      }
      
      setError('Failed to upload images. Please check the console for more details.');
    } finally {
      setUploadingImages(false);
    }
  };

  // Limpar as previews quando o componente for desmontado
  useEffect(() => {
    return () => {
      imagePreviews.forEach(preview => URL.revokeObjectURL(preview));
    };
  }, [imagePreviews]);

  const handlePrimaryImageChange = async (imageId: number) => {
    if (!editingProduct) return;

    try {
      setUpdatingPrimaryImage(imageId);
      const result = await setPrimaryImage({
        productId: editingProduct.id,
        imageId: imageId
      }).unwrap();
      
      // Atualizar o estado com o produto atualizado
      setExistingImages(result.images || []);
    } catch (error) {
      console.error('Error updating primary image:', error);
      setError('Failed to update primary image');
    } finally {
      setUpdatingPrimaryImage(null);
    }
  };

  const handleDeleteImage = async (imageId: number) => {
    if (!editingProduct) return;

    if (!window.confirm('Are you sure you want to delete this image?')) {
      return;
    }

    setDeletingImageId(imageId);

    try {
      const result = await deleteProductImage({
        productId: editingProduct.id,
        imageId
      }).unwrap();

      setExistingImages(result.images || []);
    } catch (error) {
      console.error('Error deleting image:', error);
      setError('Failed to delete image');
    } finally {
      setDeletingImageId(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate required fields
    if (!formData.name || !formData.price || !formData.stock_quantity || !formData.category_id) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      const submitData = new FormData();
      submitData.append('name', formData.name);
      submitData.append('description', formData.description);
      submitData.append('price', formData.price);
      submitData.append('stock_quantity', formData.stock_quantity);
      submitData.append('category_id', formData.category_id);

      // Adicionar imagens ao FormData se estiver criando um novo produto
      if (!editingProduct && formData.images.length > 0) {
        formData.images.forEach(image => {
          submitData.append('images[]', image);
        });
      }

      if (editingProduct) {
        const result = await updateProduct({ 
          id: editingProduct.id, 
          data: submitData 
        }).unwrap();

        setExistingImages(result.images || []);
      } else {
        const result = await createProduct(submitData).unwrap();
        setExistingImages(result.images || []);
      }

      setIsModalOpen(false);
      setFormData({
        name: '',
        description: '',
        price: '',
        stock_quantity: '',
        category_id: '',
        images: [],
      });
      setImagePreviews([]);
      setExistingImages([]);
      setEditingProduct(null);
    } catch (error) {
      console.error('Error saving product:', error);
      setError('Failed to save product');
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id).unwrap();
      } catch {
        setError('Failed to delete product');
      }
    }
  };

  if (isLoadingProducts || isLoadingCategories) {
    return <div>Loading...</div>;
  }

  return (
    <Container>
      <h1>Products</h1>
      <Button className="primary" onClick={() => setIsModalOpen(true)}>
        Add Product
      </Button>

      <Table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                {product.thumbnail && (
                  <Thumbnail
                    src={product.thumbnail}
                    alt={product.name}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://via.placeholder.com/50?text=No+Image';
                    }}
                  />
                )}
              </td>
              <td>{product.name}</td>
              <td>{product.category_name}</td>
              <td>${product.price}</td>
              <td>{product.stock_quantity}</td>
              <td>
                <Button onClick={() => handleEdit(product)}>Edit</Button>
                <Button className="danger" onClick={() => handleDelete(product.id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {isModalOpen && (
        <Modal>
          <ModalContent>
            <h2>{editingProduct ? 'Edit Product' : 'Add Product'}</h2>
            {isLoadingProductDetails && editingProduct ? (
              <div>Loading product details...</div>
            ) : (
              <Form onSubmit={handleSubmit}>
                <div>
                  <Label>Name *</Label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Product name"
                  />
                </div>

                <div>
                  <Label>Description</Label>
                  <TextArea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Product description"
                  />
                </div>

                <div>
                  <Label>Price *</Label>
                  <Input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                  />
                </div>

                <div>
                  <Label>Stock Quantity *</Label>
                  <Input
                    type="number"
                    name="stock_quantity"
                    value={formData.stock_quantity}
                    onChange={handleInputChange}
                    placeholder="0"
                    min="0"
                  />
                </div>

                <div>
                  <Label>Category *</Label>
                  <Select
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleInputChange}
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </Select>
                </div>

                <div>
                  <Label>Images</Label>
                  <Input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageChange}
                    disabled={uploadingImages}
                  />
                  <ImagePreview>
                    {/* Mostrar imagens existentes quando estiver editando */}
                    {existingImages.map((image) => (
                      <ImageContainer key={`existing-${image.id}`}>
                        <ImageCheckbox
                          type="checkbox"
                          checked={image.is_primary === 1}
                          onChange={() => handlePrimaryImageChange(image.id)}
                          disabled={updatingPrimaryImage === image.id || deletingImageId === image.id}
                        />
                        <DeleteButton
                          onClick={() => handleDeleteImage(image.id)}
                          disabled={updatingPrimaryImage === image.id || deletingImageId === image.id}
                        >
                          ×
                        </DeleteButton>
                        <ProductImage
                          src={image.full_file_path}
                          alt={`Existing ${image.id}`}
                          isPrimary={image.is_primary === 1}
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://via.placeholder.com/100?text=Error';
                          }}
                        />
                        {(updatingPrimaryImage === image.id || deletingImageId === image.id) && (
                          <LoadingOverlay>
                            <div>Updating...</div>
                          </LoadingOverlay>
                        )}
                      </ImageContainer>
                    ))}
                    {uploadingImages && (
                      <LoadingOverlay>
                        <div>Uploading images...</div>
                      </LoadingOverlay>
                    )}
                  </ImagePreview>
                </div>

                {error && <ErrorMessage>{error}</ErrorMessage>}

                <div>
                  <Button type="submit" className="primary">
                    {editingProduct ? 'Update' : 'Create'}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => {
                      setIsModalOpen(false);
                      setFormData({
                        name: '',
                        description: '',
                        price: '',
                        stock_quantity: '',
                        category_id: '',
                        images: [],
                      });
                      setImagePreviews([]);
                      setExistingImages([]);
                      setEditingProduct(null);
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </Form>
            )}
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
} 