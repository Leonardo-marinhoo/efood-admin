import React, { useState } from "react";
import * as S from "./styles";
import {
  useGetTenantInfoQuery,
  useUpdateTenantInfoMutation,
  useUpdateTenantStatusMutation,
} from "../../services/api/tenantApi";

const initialState = {
  name: "",
  domain: "",
  street: "",
  number: "",
  neighborhood: "",
  city: "",
  state: "",
  zip_code: "",
  country: "",
  logo: undefined as File | undefined,
  banner: undefined as File | undefined,
};

export default function EstablishmentInfoEdit() {
  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(initialState);
  const [logoPreview, setLogoPreview] = useState<string | undefined>();
  const [bannerPreview, setBannerPreview] = useState<string | undefined>();

  const { data: tenantInfo, isLoading, error } = useGetTenantInfoQuery();
  const [updateTenantInfo, { isLoading: isUpdating }] =
    useUpdateTenantInfoMutation();
  const [updateTenantStatus, { isLoading: isUpdatingStatus }] =
    useUpdateTenantStatusMutation();

  // Determinar se está recebendo pedidos baseado no status do tenant
  const isReceivingOrders = tenantInfo?.status === "online";

  const handleToggleReceivingOrders = async () => {
    try {
      const newStatus = isReceivingOrders ? "offline" : "online";
      await updateTenantStatus({ status: newStatus }).unwrap();
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
    }
  };

  // Carregar dados do tenant quando disponíveis
  React.useEffect(() => {
    if (tenantInfo && !isEditing) {
      const updatedForm = {
        name: tenantInfo.name || "",
        domain: tenantInfo.domain || "",
        street: tenantInfo.street || "",
        number: tenantInfo.number || "",
        neighborhood: tenantInfo.neighborhood || "",
        city: tenantInfo.city || "",
        state: tenantInfo.state || "",
        zip_code: tenantInfo.zip_code || "",
        country: tenantInfo.country || "",
        logo: undefined,
        banner: undefined,
      };
      setForm(updatedForm);
      setLogoPreview(tenantInfo.logo);
      setBannerPreview(tenantInfo.banner);
    }
  }, [tenantInfo, isEditing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;
    if (files && files.length > 0) {
      setForm((prev) => ({ ...prev, [name]: files[0] }));
      if (name === "logo") setLogoPreview(URL.createObjectURL(files[0]));
      if (name === "banner") setBannerPreview(URL.createObjectURL(files[0]));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    if (tenantInfo) {
      setForm({
        name: tenantInfo.name || "",
        domain: tenantInfo.domain || "",
        street: tenantInfo.street || "",
        number: tenantInfo.number || "",
        neighborhood: tenantInfo.neighborhood || "",
        city: tenantInfo.city || "",
        state: tenantInfo.state || "",
        zip_code: tenantInfo.zip_code || "",
        country: tenantInfo.country || "",
        logo: undefined,
        banner: undefined,
      });
      setLogoPreview(tenantInfo.logo);
      setBannerPreview(tenantInfo.banner);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Validação básica
    if (
      !form.name.trim() ||
      !form.street.trim() ||
      !form.number.trim() ||
      !form.neighborhood.trim() ||
      !form.city.trim() ||
      !form.state.trim()
    ) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }
    try {
      await updateTenantInfo({
        name: form.name,
        domain: form.domain,
        street: form.street,
        number: form.number,
        neighborhood: form.neighborhood,
        city: form.city,
        state: form.state,
        zip_code: form.zip_code,
        country: form.country,
        logo: form.logo,
        banner: form.banner,
      }).unwrap();
      setIsEditing(false);
    } catch (error) {
      console.error("Erro ao atualizar informações:", error);
      alert(
        "Erro ao salvar as informações. Verifique os dados e tente novamente."
      );
    }
  };

  if (isLoading) {
    return (
      <S.Container>
        <S.StyledCard>
          <S.Flex direction="column" align="center" gap="16px">
            <S.Text size="4">Carregando informações...</S.Text>
          </S.Flex>
        </S.StyledCard>
      </S.Container>
    );
  }

  if (error) {
    return (
      <S.Container>
        <S.StyledCard>
          <S.Flex direction="column" align="center" gap="16px">
            <S.Text size="4" style={{ color: "red" }}>
              Erro ao carregar informações do estabelecimento
            </S.Text>
          </S.Flex>
        </S.StyledCard>
      </S.Container>
    );
  }

  return (
    <S.Container>
      <S.StyledCard $isEditing={isEditing}>
        <S.Flex direction="column" gap="24px">
          <S.Flex direction="column" gap="8px">
            <S.Flex direction="row" justify="between" align="start">
              <S.Heading size="6" weight="bold">
                Configurações do Estabelecimento
              </S.Heading>
              <S.Flex align="center" gap="16px">
                <S.Text weight="medium" size="2">
                  Aceitando Pedidos
                </S.Text>
                <S.SwitchContainer>
                  <S.SwitchInput
                    type="checkbox"
                    checked={isReceivingOrders}
                    onChange={handleToggleReceivingOrders}
                    disabled={isUpdatingStatus}
                  />
                  <S.SwitchSlider />
                </S.SwitchContainer>
                {!isEditing && (
                  <S.Button onClick={handleEdit} size="3">
                    Editar
                  </S.Button>
                )}
              </S.Flex>
            </S.Flex>
            <S.Text color="gray" size="3">
              {isEditing
                ? "Edite as informações do seu estabelecimento"
                : "Visualize as informações do seu estabelecimento"}
            </S.Text>
          </S.Flex>

          <S.Separator />

          <form onSubmit={handleSubmit}>
            <S.Flex direction="column" gap="20px">
              {/* Informações Básicas */}
              <S.Flex direction="column" gap="16px">
                <S.Heading size="4" weight="medium">
                  Informações Básicas
                </S.Heading>

                <S.Flex direction="column" gap="8px">
                  <S.Label htmlFor="name">
                    <S.Text weight="medium" size="2">
                      Nome do Estabelecimento *
                    </S.Text>
                  </S.Label>
                  <S.TextField
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    maxLength={255}
                    placeholder="Digite o nome do seu estabelecimento"
                    disabled={!isEditing}
                  />
                </S.Flex>

                <S.Flex direction="column" gap="8px">
                  <S.Label htmlFor="domain">
                    <S.Text weight="medium" size="2">
                      Domínio
                    </S.Text>
                  </S.Label>
                  <S.TextField
                    id="domain"
                    name="domain"
                    value={form.domain}
                    onChange={handleChange}
                    maxLength={255}
                    placeholder="exemplo.com.br"
                    disabled={!isEditing}
                  />
                </S.Flex>

                <S.Flex direction="row" gap="12px">
                  <S.Flex direction="column" gap="8px" flex={2}>
                    <S.Label htmlFor="street">
                      <S.Text weight="medium" size="2">
                        Rua *
                      </S.Text>
                    </S.Label>
                    <S.TextField
                      id="street"
                      name="street"
                      value={form.street}
                      onChange={handleChange}
                      required
                      placeholder="Rua"
                      disabled={!isEditing}
                    />
                  </S.Flex>
                  <S.Flex direction="column" gap="8px" flex={1}>
                    <S.Label htmlFor="number">
                      <S.Text weight="medium" size="2">
                        Número *
                      </S.Text>
                    </S.Label>
                    <S.TextField
                      id="number"
                      name="number"
                      value={form.number}
                      onChange={handleChange}
                      required
                      placeholder="N°"
                      disabled={!isEditing}
                    />
                  </S.Flex>
                  <S.Flex direction="column" gap="8px" flex={2}>
                    <S.Label htmlFor="neighborhood">
                      <S.Text weight="medium" size="2">
                        Bairro *
                      </S.Text>
                    </S.Label>
                    <S.TextField
                      id="neighborhood"
                      name="neighborhood"
                      value={form.neighborhood}
                      onChange={handleChange}
                      required
                      placeholder="Bairro"
                      disabled={!isEditing}
                    />
                  </S.Flex>
                </S.Flex>

                <S.Flex direction="row" gap="12px">
                  <S.Flex direction="column" gap="8px" flex={2}>
                    <S.Label htmlFor="city">
                      <S.Text weight="medium" size="2">
                        Cidade *
                      </S.Text>
                    </S.Label>
                    <S.TextField
                      id="city"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      required
                      placeholder="Cidade"
                      disabled={!isEditing}
                    />
                  </S.Flex>
                  <S.Flex direction="column" gap="8px" flex={2}>
                    <S.Label htmlFor="state">
                      <S.Text weight="medium" size="2">
                        Estado *
                      </S.Text>
                    </S.Label>
                    <S.TextField
                      id="state"
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      required
                      placeholder="Estado"
                      disabled={!isEditing}
                    />
                  </S.Flex>
                </S.Flex>

                <S.Flex direction="row" gap="12px">
                  <S.Flex direction="column" gap="8px" flex={2}>
                    <S.Label htmlFor="zip_code">
                      <S.Text weight="medium" size="2">
                        CEP
                      </S.Text>
                    </S.Label>
                    <S.TextField
                      id="zip_code"
                      name="zip_code"
                      value={form.zip_code}
                      onChange={handleChange}
                      placeholder="CEP"
                      disabled={!isEditing}
                    />
                  </S.Flex>
                  <S.Flex direction="column" gap="8px" flex={2}>
                    <S.Label htmlFor="country">
                      <S.Text weight="medium" size="2">
                        País
                      </S.Text>
                    </S.Label>
                    <S.TextField
                      id="country"
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      placeholder="País"
                      disabled={!isEditing}
                    />
                  </S.Flex>
                </S.Flex>
              </S.Flex>

              <S.Separator />

              {/* Imagens */}
              <S.Flex direction="column" gap="16px">
                <S.Heading size="4" weight="medium">
                  Imagens
                </S.Heading>

                <S.Flex direction="column" gap="12px">
                  <S.Label htmlFor="logo">
                    <S.Text weight="medium" size="2">
                      Logo do Estabelecimento
                    </S.Text>
                  </S.Label>
                  <S.Flex gap="12px" align="center">
                    <S.FileInput
                      id="logo"
                      name="logo"
                      accept="image/*"
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                    {logoPreview && (
                      <S.Avatar src={logoPreview} alt="Logo preview" />
                    )}
                  </S.Flex>
                </S.Flex>

                <S.Flex direction="column" gap="12px">
                  <S.Label htmlFor="banner">
                    <S.Text weight="medium" size="2">
                      Banner do Estabelecimento
                    </S.Text>
                  </S.Label>
                  <S.Flex gap="12px" align="center">
                    <S.FileInput
                      id="banner"
                      name="banner"
                      accept="image/*"
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                    {bannerPreview && (
                      <S.BannerPreview
                        src={bannerPreview}
                        alt="Banner preview"
                      />
                    )}
                  </S.Flex>
                </S.Flex>
              </S.Flex>

              <S.Separator />

              {/* Botões */}
              {isEditing && (
                <S.Flex gap="12px" justify="end">
                  <S.Button
                    type="button"
                    variant="soft"
                    onClick={handleCancel}
                    disabled={isUpdating}
                  >
                    Cancelar
                  </S.Button>
                  <S.Button type="submit" disabled={isUpdating}>
                    {isUpdating ? "Salvando..." : "Salvar Alterações"}
                  </S.Button>
                </S.Flex>
              )}
            </S.Flex>
          </form>
        </S.Flex>
      </S.StyledCard>
    </S.Container>
  );
}
