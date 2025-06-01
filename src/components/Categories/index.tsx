import { useState } from 'react';
import styled from 'styled-components';
import { theme } from '../../styles/theme';
import {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} from '../../services/api/productCategoriesApi';
import type { Category, UpdateCategoryRequest } from '../../services/api/productCategoriesApi';

const Container = styled.div`
  max-width: 1600px;
  margin: 0 auto;
  padding: ${theme.spacing.lg};
  padding-top: calc(80px + ${theme.spacing.lg});
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.lg};
`;

const Title = styled.h1`
  font-size: ${theme.typography.fontSize['2xl']};
  font-weight: ${theme.typography.fontWeight.bold};
  color: ${theme.colors.text};
`;

const AddButton = styled.button`
  background: ${theme.colors.primary};
  color: white;
  border: none;
  border-radius: ${theme.borderRadius.md};
  padding: ${theme.spacing.sm} ${theme.spacing.lg};
  font-size: ${theme.typography.fontSize.md};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.transitions.default};

  &:hover {
    background: ${theme.colors.primaryDark};
    transform: translateY(-1px);
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${theme.spacing.lg};
`;

const Card = styled.div`
  background: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.lg};
  overflow: hidden;
  box-shadow: ${theme.shadows.sm};
  transition: all ${theme.transitions.default};

  &:hover {
    box-shadow: ${theme.shadows.md};
    transform: translateY(-2px);
  }
`;

const CardBanner = styled.div`
  height: 150px;
  position: relative;
  background: ${theme.colors.background};
  overflow: hidden;
`;

const BannerImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`;

const CardContent = styled.div`
  padding: ${theme.spacing.lg};
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: ${theme.spacing.md};
`;

const CardTitle = styled.h3`
  font-size: ${theme.typography.fontSize.lg};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text};
  margin: 0;
`;

const CardDescription = styled.p`
  color: ${theme.colors.textSecondary};
  font-size: ${theme.typography.fontSize.sm};
  margin: ${theme.spacing.sm} 0;
  line-height: 1.5;
`;

const CardIcon = styled.div`
  width: 50px;
  height: 50px;
  border-radius: ${theme.borderRadius.md};
  border: 2px solid ${theme.colors.surface};
  position: absolute;
  bottom: -25px;
  left: ${theme.spacing.lg};
  box-shadow: ${theme.shadows.sm};
  overflow: hidden;
  background: ${theme.colors.background};
`;

const IconImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
`;

const CardActions = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  color: ${theme.colors.textSecondary};
  cursor: pointer;
  padding: ${theme.spacing.xs};
  border-radius: ${theme.borderRadius.sm};
  transition: all ${theme.transitions.default};

  &:hover {
    background: ${theme.colors.background};
    color: ${theme.colors.primary};
  }

  &.delete:hover {
    color: ${theme.colors.error};
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: ${theme.colors.surface};
  border-radius: ${theme.borderRadius.lg};
  padding: ${theme.spacing.xl};
  width: 100%;
  max-width: 500px;
  box-shadow: ${theme.shadows.lg};
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.lg};
`;

const ModalTitle = styled.h2`
  font-size: ${theme.typography.fontSize.xl};
  font-weight: ${theme.typography.fontWeight.semibold};
  color: ${theme.colors.text};
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  color: ${theme.colors.textSecondary};
  cursor: pointer;
  padding: ${theme.spacing.xs};
  border-radius: ${theme.borderRadius.sm};
  transition: all ${theme.transitions.default};

  &:hover {
    color: ${theme.colors.text};
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

const Label = styled.label`
  font-size: ${theme.typography.fontSize.sm};
  font-weight: ${theme.typography.fontWeight.medium};
  color: ${theme.colors.text};
`;

const Input = styled.input`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.sm};
  font-size: ${theme.typography.fontSize.md};
  transition: all ${theme.transitions.default};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 2px ${theme.colors.primaryLight}20;
  }
`;

const TextArea = styled.textarea`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius.sm};
  font-size: ${theme.typography.fontSize.md};
  transition: all ${theme.transitions.default};
  min-height: 100px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 2px ${theme.colors.primaryLight}20;
  }
`;

const ImagePreview = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.sm};
  
  img {
    width: 100px;
    height: 100px;
    object-fit: cover;
    border-radius: ${theme.borderRadius.sm};
    border: 1px solid ${theme.colors.border};
  }
`;

const ImageLabel = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  margin-top: ${theme.spacing.sm};
`;

const ImageInput = styled.input`
  display: none;
`;

const ImageButton = styled.label`
  background: ${theme.colors.background};
  border: 1px dashed ${theme.colors.border};
  border-radius: ${theme.borderRadius.sm};
  padding: ${theme.spacing.sm};
  text-align: center;
  cursor: pointer;
  transition: all ${theme.transitions.default};

  &:hover {
    border-color: ${theme.colors.primary};
    color: ${theme.colors.primary};
  }
`;

const SubmitButton = styled.button`
  background: ${theme.colors.primary};
  color: white;
  border: none;
  border-radius: ${theme.borderRadius.md};
  padding: ${theme.spacing.md};
  font-size: ${theme.typography.fontSize.md};
  font-weight: ${theme.typography.fontWeight.medium};
  cursor: pointer;
  transition: all ${theme.transitions.default};
  margin-top: ${theme.spacing.md};

  &:hover {
    background: ${theme.colors.primaryDark};
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
  }
`;

const ErrorMessage = styled.div`
  color: ${theme.colors.error};
  font-size: ${theme.typography.fontSize.sm};
  text-align: center;
  margin-top: ${theme.spacing.sm};
  padding: ${theme.spacing.sm};
  background: ${theme.colors.error}10;
  border-radius: ${theme.borderRadius.sm};
`;

export default function Categories() {
  const { data: categories = [], isLoading } = useGetCategoriesQuery();
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    bannerFile: null as File | null,
    iconFile: null as File | null,
  });
  const [error, setError] = useState('');
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const [iconPreview, setIconPreview] = useState<string | null>(null);

  const handleOpenModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name,
        description: category.description || '',
        bannerFile: null,
        iconFile: null,
      });
      setBannerPreview(category.banner_image);
      setIconPreview(category.icon_image);
    } else {
      setEditingCategory(null);
      setFormData({
        name: '',
        description: '',
        bannerFile: null,
        iconFile: null,
      });
      setBannerPreview(null);
      setIconPreview(null);
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCategory(null);
    setFormData({
      name: '',
      description: '',
      bannerFile: null,
      iconFile: null,
    });
    setBannerPreview(null);
    setIconPreview(null);
    setError('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'bannerFile' | 'iconFile') => {
    if (!e.target.files || !e.target.files[0]) return;

    const file = e.target.files[0];
    setFormData(prev => ({ ...prev, [type]: file }));

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      if (type === 'bannerFile') {
        setBannerPreview(reader.result as string);
      } else {
        setIconPreview(reader.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (editingCategory) {
        // Para atualização, só enviamos os arquivos se eles foram alterados
        const updateData: UpdateCategoryRequest = {
          name: formData.name,
          description: formData.description || undefined,
        };

        // Só adiciona os arquivos se eles foram alterados (não são null)
        if (formData.bannerFile) {
          updateData.bannerFile = formData.bannerFile;
        }
        if (formData.iconFile) {
          updateData.iconFile = formData.iconFile;
        }

        await updateCategory({
          id: editingCategory.id,
          data: updateData,
        }).unwrap();
      } else {
        // Para criação, enviamos todos os dados
        await createCategory({
          name: formData.name,
          description: formData.description || undefined,
          bannerFile: formData.bannerFile || undefined,
          iconFile: formData.iconFile || undefined,
        }).unwrap();
      }
      handleCloseModal();
    } catch (error) {
      setError('Erro ao salvar categoria. Tente novamente.');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir esta categoria?')) {
      try {
        await deleteCategory(id).unwrap();
      } catch {
        setError('Erro ao excluir categoria. Tente novamente.');
      }
    }
  };

  if (isLoading) return <div>Carregando categorias...</div>;

  return (
    <Container>
      <Header>
        <Title>Categorias</Title>
        <AddButton onClick={() => handleOpenModal()}>Nova Categoria</AddButton>
      </Header>

      <Grid>
        {categories.map(category => (
          <Card key={category.id}>
            <CardBanner>
              {category.banner_image && (
                <BannerImage 
                  src={category.banner_image} 
                  alt={`${category.name} banner`}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              )}
              {category.icon_image && (
                <CardIcon>
                  <IconImage 
                    src={category.icon_image} 
                    alt={`${category.name} icon`}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                </CardIcon>
              )}
            </CardBanner>
            <CardContent>
              <CardHeader>
                <CardTitle>{category.name}</CardTitle>
                <CardActions>
                  <ActionButton onClick={() => handleOpenModal(category)}>
                    Editar
                  </ActionButton>
                  <ActionButton className="delete" onClick={() => handleDelete(category.id)}>
                    Excluir
                  </ActionButton>
                </CardActions>
              </CardHeader>
              {category.description && (
                <CardDescription>{category.description}</CardDescription>
              )}
            </CardContent>
          </Card>
        ))}
      </Grid>

      {isModalOpen && (
        <Modal>
          <ModalContent>
            <ModalHeader>
              <ModalTitle>
                {editingCategory ? 'Editar Categoria' : 'Nova Categoria'}
              </ModalTitle>
              <CloseButton onClick={handleCloseModal}>×</CloseButton>
            </ModalHeader>

            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label htmlFor="name">Nome da Categoria</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Digite o nome da categoria"
                  required
                />
              </FormGroup>

              <FormGroup>
                <Label htmlFor="description">Descrição</Label>
                <TextArea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Digite a descrição da categoria"
                />
              </FormGroup>

              <FormGroup>
                <Label>Imagem Banner</Label>
                <ImageLabel>
                  <ImageButton>
                    Escolher Imagem Banner
                    <ImageInput
                      type="file"
                      accept="image/jpeg,image/png,image/jpg"
                      onChange={(e) => handleImageChange(e, 'bannerFile')}
                    />
                  </ImageButton>
                  {bannerPreview && (
                    <ImagePreview>
                      <img src={bannerPreview} alt="Banner preview" />
                    </ImagePreview>
                  )}
                </ImageLabel>
              </FormGroup>

              <FormGroup>
                <Label>Imagem Ícone</Label>
                <ImageLabel>
                  <ImageButton>
                    Escolher Imagem Ícone
                    <ImageInput
                      type="file"
                      accept="image/jpeg,image/png,image/jpg"
                      onChange={(e) => handleImageChange(e, 'iconFile')}
                    />
                  </ImageButton>
                  {iconPreview && (
                    <ImagePreview>
                      <img src={iconPreview} alt="Icon preview" />
                    </ImagePreview>
                  )}
                </ImageLabel>
              </FormGroup>

              {error && <ErrorMessage>{error}</ErrorMessage>}

              <SubmitButton type="submit">
                {editingCategory ? 'Salvar' : 'Criar'}
              </SubmitButton>
            </Form>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
} 