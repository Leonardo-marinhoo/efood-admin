import { useState, useEffect } from 'react';
import * as S from './styles';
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

const Container = S.Container;

const Table = S.Table;

const Button = S.Button;

const Modal = S.Modal;

const ModalContent = S.ModalContent;

const Form = S.Form;

const Input = S.Input;

const Select = S.Select;

const TextArea = S.TextArea;

const ErrorMessage = S.ErrorMessage;

const ImagePreview = S.ImagePreview;

const ImageContainer = S.ImageContainer;

const ImageCheckbox = S.ImageCheckbox;

const DeleteButton = S.DeleteButton;

const ProductImage = S.ProductImage;

const LoadingOverlay = S.LoadingOverlay;

const Thumbnail = S.Thumbnail;

const Label = S.Label;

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
    if (!e.target.files || !e.target.files.length) return;

    const files = Array.from(e.target.files);
    setFormData(prev => ({ ...prev, images: files }));

    // Create previews
    const previews = await Promise.all(
      files.map(file => {
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      })
    );
    setImagePreviews(previews);

    // If editing a product, upload images immediately
    if (editingProduct) {
      try {
        const result = await addProductImages({
          productId: editingProduct.id,
          images: files
        }).unwrap();

        setExistingImages(result.images || []);
        setImagePreviews([]);
      } catch (error) {
        setError('Failed to upload images');
      }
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