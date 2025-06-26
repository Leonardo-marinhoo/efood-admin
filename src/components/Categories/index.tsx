import { useState, useEffect } from "react";
import * as S from "./styles";
import {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} from "../../services/api/productCategoriesApi";
import type {
  Category,
  UpdateCategoryRequest,
} from "../../services/api/productCategoriesApi";

const Container = S.Container;

const Header = S.Header;

const Title = S.Title;

const AddButton = S.AddButton;

const Grid = S.Grid;

const Card = S.Card;

const CardBanner = S.CardBanner;

const BannerImage = S.BannerImage;

const CardContent = S.CardContent;

const CardHeader = S.CardHeader;

const CardTitle = S.CardTitle;

const CardDescription = S.CardDescription;

const CardIcon = S.CardIcon;

const IconImage = S.IconImage;

const CardActions = S.CardActions;

const ActionButton = S.ActionButton;

const Modal = S.Modal;

const ModalContent = S.ModalContent;

const ModalHeader = S.ModalHeader;

const ModalTitle = S.ModalTitle;

const CloseButton = S.CloseButton;

const Form = S.Form;

const FormGroup = S.FormGroup;

const Label = S.Label;

const Input = S.Input;

const TextArea = S.TextArea;

const ImagePreview = S.ImagePreview;

const ImageLabel = S.ImageLabel;

const ImageInput = S.ImageInput;

const ImageButton = S.ImageButton;

const SubmitButton = S.SubmitButton;

const ErrorMessage = S.ErrorMessage;

export default function Categories() {
  const { data: categories = [], isLoading } = useGetCategoriesQuery();
  const [createCategory] = useCreateCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    bannerFile: null as File | null,
    iconFile: null as File | null,
  });
  const [error, setError] = useState("");
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);
  const [iconPreview, setIconPreview] = useState<string | null>(null);

  // Estados para controlar a visibilidade das imagens do card
  const [bannerLoadError, setBannerLoadError] = useState<{
    [key: number]: boolean;
  }>({});
  const [iconLoadError, setIconLoadError] = useState<{
    [key: number]: boolean;
  }>({});

  // Resetar os estados de erro quando as categorias mudarem
  useEffect(() => {
    setBannerLoadError({});
    setIconLoadError({});
  }, [categories]);

  const handleImageError = (categoryId: number, type: "banner" | "icon") => {
    if (type === "banner") {
      setBannerLoadError((prev) => ({ ...prev, [categoryId]: true }));
    } else {
      setIconLoadError((prev) => ({ ...prev, [categoryId]: true }));
    }
  };

  const handleOpenModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name,
        description: category.description || "",
        bannerFile: null,
        iconFile: null,
      });
      setBannerPreview(category.banner_image);
      setIconPreview(category.icon_image);
    } else {
      setEditingCategory(null);
      setFormData({
        name: "",
        description: "",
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
      name: "",
      description: "",
      bannerFile: null,
      iconFile: null,
    });
    setBannerPreview(null);
    setIconPreview(null);
    setError("");
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "bannerFile" | "iconFile"
  ) => {
    if (!e.target.files || !e.target.files[0]) return;

    const file = e.target.files[0];
    setFormData((prev) => ({ ...prev, [type]: file }));

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      if (type === "bannerFile") {
        setBannerPreview(reader.result as string);
      } else {
        setIconPreview(reader.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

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
      console.log(error);
      setError("Erro ao salvar categoria. Tente novamente.");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Tem certeza que deseja excluir esta categoria?")) {
      try {
        await deleteCategory(id).unwrap();
      } catch {
        setError("Erro ao excluir categoria. Tente novamente.");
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
        {categories.map((category) => (
          <Card key={category.id}>
            <CardBanner>
              {category.banner_image && !bannerLoadError[category.id] && (
                <BannerImage
                  src={category.banner_image}
                  alt={`${category.name} banner`}
                  onError={() => {
                    handleImageError(category.id, "banner");
                  }}
                />
              )}
            </CardBanner>
            <CardContent>
              {category.icon_image && !iconLoadError[category.id] && (
                <CardIcon>
                  <IconImage
                    src={category.icon_image}
                    alt={`${category.name} icon`}
                    onError={() => {
                      handleImageError(category.id, "icon");
                    }}
                  />
                </CardIcon>
              )}
              <CardHeader>
                <CardTitle>{category.name}</CardTitle>
                <CardActions>
                  <ActionButton onClick={() => handleOpenModal(category)}>
                    Editar
                  </ActionButton>
                  <ActionButton
                    className="delete"
                    onClick={() => handleDelete(category.id)}
                  >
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
                {editingCategory ? "Editar Categoria" : "Nova Categoria"}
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
                      onChange={(e) => handleImageChange(e, "bannerFile")}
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
                      onChange={(e) => handleImageChange(e, "iconFile")}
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
                {editingCategory ? "Salvar" : "Criar"}
              </SubmitButton>
            </Form>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
}
