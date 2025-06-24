import { useState } from "react";
import * as S from "./styles";
import type { CreateTenantType } from "../../../types";

interface CreateTenantFormProps {
  onSubmit: (data: FormData) => Promise<void>;
  onCancel: () => void;
}

export function CreateTenantForm({
  onSubmit,
  onCancel,
}: CreateTenantFormProps) {
  const [formData, setFormData] = useState<CreateTenantType>({
    name: "",
    domain: "",
    owner_name: "",
    owner_email: "",
    owner_password: "",
    street: "",
    number: "",
    neighborhood: "",
    city: "",
    state: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("domain", formData.domain);
      formDataToSend.append("owner_name", formData.owner_name);
      formDataToSend.append("owner_email", formData.owner_email);
      formDataToSend.append("owner_password", formData.owner_password);
      formDataToSend.append("street", formData.street);
      formDataToSend.append("number", formData.number);
      formDataToSend.append("neighborhood", formData.neighborhood);
      formDataToSend.append("city", formData.city);
      formDataToSend.append("state", formData.state);

      if (formData.logo) {
        formDataToSend.append("logo", formData.logo);
      }
      if (formData.banner) {
        formDataToSend.append("banner", formData.banner);
      }

      await onSubmit(formDataToSend);
      onCancel();
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Erro ao criar cliente. Tente novamente.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;

    if (files && files[0]) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  return (
    <S.Form onSubmit={handleSubmit}>
      <S.FormGroup>
        <S.Label htmlFor="name">Nome do Cliente *</S.Label>
        <S.Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Digite o nome do cliente"
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.Label htmlFor="domain">Domínio</S.Label>
        <S.Input
          id="domain"
          name="domain"
          value={formData.domain}
          onChange={handleChange}
          placeholder="Digite o domínio (opcional)"
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.Label htmlFor="owner_name">Nome do Proprietário *</S.Label>
        <S.Input
          id="owner_name"
          name="owner_name"
          value={formData.owner_name}
          onChange={handleChange}
          required
          placeholder="Digite o nome do proprietário"
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.Label htmlFor="owner_email">Email do Proprietário *</S.Label>
        <S.Input
          id="owner_email"
          name="owner_email"
          type="email"
          value={formData.owner_email}
          onChange={handleChange}
          required
          placeholder="Digite o email do proprietário"
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.Label htmlFor="owner_password">Senha do Proprietário *</S.Label>
        <S.Input
          id="owner_password"
          name="owner_password"
          type="password"
          value={formData.owner_password}
          onChange={handleChange}
          required
          minLength={6}
          placeholder="Digite a senha do proprietário"
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.Label htmlFor="street">Rua *</S.Label>
        <S.Input
          id="street"
          name="street"
          value={formData.street}
          onChange={handleChange}
          required
          placeholder="Digite a rua"
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.Label htmlFor="number">Número *</S.Label>
        <S.Input
          id="number"
          name="number"
          value={formData.number}
          onChange={handleChange}
          required
          placeholder="Digite o número"
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.Label htmlFor="neighborhood">Bairro *</S.Label>
        <S.Input
          id="neighborhood"
          name="neighborhood"
          value={formData.neighborhood}
          onChange={handleChange}
          required
          placeholder="Digite o bairro"
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.Label htmlFor="city">Cidade *</S.Label>
        <S.Input
          id="city"
          name="city"
          value={formData.city}
          onChange={handleChange}
          required
          placeholder="Digite a cidade"
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.Label htmlFor="state">Estado *</S.Label>
        <S.Input
          id="state"
          name="state"
          value={formData.state}
          onChange={handleChange}
          required
          placeholder="Digite o estado"
        />
      </S.FormGroup>

      <S.FormGroup>
        <S.Label htmlFor="logo">Logo (opcional)</S.Label>
        <S.FileInputLabel htmlFor="logo">
          {formData.logo ? "Alterar logo" : "Selecionar logo"}
          <S.FileInput
            id="logo"
            name="logo"
            type="file"
            accept="image/*"
            onChange={handleChange}
          />
        </S.FileInputLabel>
        {formData.logo && <S.FileName>{formData.logo.name}</S.FileName>}
      </S.FormGroup>

      <S.FormGroup>
        <S.Label htmlFor="banner">Banner (opcional)</S.Label>
        <S.FileInputLabel htmlFor="banner">
          {formData.banner ? "Alterar banner" : "Selecionar banner"}
          <S.FileInput
            id="banner"
            name="banner"
            type="file"
            accept="image/*"
            onChange={handleChange}
          />
        </S.FileInputLabel>
        {formData.banner && <S.FileName>{formData.banner.name}</S.FileName>}
      </S.FormGroup>

      {error && <S.ErrorMessage>{error}</S.ErrorMessage>}

      <S.ButtonGroup>
        <S.Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </S.Button>
        <S.Button type="submit" disabled={isLoading}>
          {isLoading ? "Criando..." : "Criar Cliente"}
        </S.Button>
      </S.ButtonGroup>
    </S.Form>
  );
}
