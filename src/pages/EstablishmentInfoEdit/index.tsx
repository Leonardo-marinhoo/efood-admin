import React, { useState } from "react";
import {
  Flex,
  Text,
  Button,
  TextField,
  Avatar,
  Card,
  Heading,
  Separator,
  Box,
} from "@radix-ui/themes";
import * as Label from "@radix-ui/react-label";
import {
  useGetTenantInfoQuery,
  useUpdateTenantInfoMutation,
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
      <Box
        style={{
          padding: "24px",
          maxWidth: "800px",
          margin: "0 auto",
          marginTop: "80px",
        }}
      >
        <Card size="3" style={{ padding: "32px" }}>
          <Flex direction="column" align="center" gap="4">
            <Text size="4">Carregando informações...</Text>
          </Flex>
        </Card>
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        style={{
          padding: "24px",
          maxWidth: "800px",
          margin: "0 auto",
          marginTop: "80px",
        }}
      >
        <Card size="3" style={{ padding: "32px" }}>
          <Flex direction="column" align="center" gap="4">
            <Text size="4" color="red">
              Erro ao carregar informações do estabelecimento
            </Text>
          </Flex>
        </Card>
      </Box>
    );
  }

  return (
    <Box
      style={{
        padding: "24px",
        maxWidth: "800px",
        margin: "0 auto",
        marginTop: "80px",
      }}
    >
      <Card size="3" style={{ padding: "32px", opacity: isEditing ? 1 : 0.8 }}>
        <Flex direction="column" gap="6">
          <Flex direction="row" justify="between" align="center">
            <Flex direction="column" gap="2">
              <Heading size="6" weight="bold">
                Configurações do Estabelecimento
              </Heading>
              <Text color="gray" size="3">
                {isEditing
                  ? "Edite as informações do seu estabelecimento"
                  : "Visualize as informações do seu estabelecimento"}
              </Text>
            </Flex>
            {!isEditing && (
              <Button onClick={handleEdit} size="3">
                Editar
              </Button>
            )}
          </Flex>

          <Separator size="4" />

          <form onSubmit={handleSubmit}>
            <Flex direction="column" gap="5">
              {/* Informações Básicas */}
              <Flex direction="column" gap="4">
                <Heading size="4" weight="medium">
                  Informações Básicas
                </Heading>

                <Flex direction="column" gap="2">
                  <Label.Root htmlFor="name">
                    <Text weight="medium" size="2">
                      Nome do Estabelecimento *
                    </Text>
                  </Label.Root>
                  <TextField.Root
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    maxLength={255}
                    placeholder="Digite o nome do seu estabelecimento"
                    size="3"
                    disabled={!isEditing}
                  />
                </Flex>

                <Flex direction="column" gap="2">
                  <Label.Root htmlFor="domain">
                    <Text weight="medium" size="2">
                      Domínio
                    </Text>
                  </Label.Root>
                  <TextField.Root
                    id="domain"
                    name="domain"
                    value={form.domain}
                    onChange={handleChange}
                    maxLength={255}
                    placeholder="exemplo.com.br"
                    size="3"
                    disabled={!isEditing}
                  />
                </Flex>

                <Flex direction="row" gap="3">
                  <Flex direction="column" gap="2" style={{ flex: 2 }}>
                    <Label.Root htmlFor="street">
                      <Text weight="medium" size="2">
                        Rua *
                      </Text>
                    </Label.Root>
                    <TextField.Root
                      id="street"
                      name="street"
                      value={form.street}
                      onChange={handleChange}
                      required
                      placeholder="Rua"
                      size="3"
                      disabled={!isEditing}
                    />
                  </Flex>
                  <Flex direction="column" gap="2" style={{ flex: 1 }}>
                    <Label.Root htmlFor="number">
                      <Text weight="medium" size="2">
                        Número *
                      </Text>
                    </Label.Root>
                    <TextField.Root
                      id="number"
                      name="number"
                      value={form.number}
                      onChange={handleChange}
                      required
                      placeholder="N°"
                      size="3"
                      disabled={!isEditing}
                    />
                  </Flex>
                  <Flex direction="column" gap="2" style={{ flex: 2 }}>
                    <Label.Root htmlFor="neighborhood">
                      <Text weight="medium" size="2">
                        Bairro *
                      </Text>
                    </Label.Root>
                    <TextField.Root
                      id="neighborhood"
                      name="neighborhood"
                      value={form.neighborhood}
                      onChange={handleChange}
                      required
                      placeholder="Bairro"
                      size="3"
                      disabled={!isEditing}
                    />
                  </Flex>
                </Flex>

                <Flex direction="row" gap="3">
                  <Flex direction="column" gap="2" style={{ flex: 2 }}>
                    <Label.Root htmlFor="city">
                      <Text weight="medium" size="2">
                        Cidade *
                      </Text>
                    </Label.Root>
                    <TextField.Root
                      id="city"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      required
                      placeholder="Cidade"
                      size="3"
                      disabled={!isEditing}
                    />
                  </Flex>
                  <Flex direction="column" gap="2" style={{ flex: 2 }}>
                    <Label.Root htmlFor="state">
                      <Text weight="medium" size="2">
                        Estado *
                      </Text>
                    </Label.Root>
                    <TextField.Root
                      id="state"
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      required
                      placeholder="Estado"
                      size="3"
                      disabled={!isEditing}
                    />
                  </Flex>
                </Flex>

                <Flex direction="row" gap="3">
                  <Flex direction="column" gap="2" style={{ flex: 2 }}>
                    <Label.Root htmlFor="zip_code">
                      <Text weight="medium" size="2">
                        CEP
                      </Text>
                    </Label.Root>
                    <TextField.Root
                      id="zip_code"
                      name="zip_code"
                      value={form.zip_code}
                      onChange={handleChange}
                      placeholder="CEP"
                      size="3"
                      disabled={!isEditing}
                    />
                  </Flex>
                  <Flex direction="column" gap="2" style={{ flex: 2 }}>
                    <Label.Root htmlFor="country">
                      <Text weight="medium" size="2">
                        País
                      </Text>
                    </Label.Root>
                    <TextField.Root
                      id="country"
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      placeholder="País"
                      size="3"
                      disabled={!isEditing}
                    />
                  </Flex>
                </Flex>
              </Flex>

              <Separator size="4" />

              {/* Imagens */}
              <Flex direction="column" gap="4">
                <Heading size="4" weight="medium">
                  Imagens
                </Heading>

                <Flex direction="column" gap="3">
                  <Label.Root htmlFor="logo">
                    <Text weight="medium" size="2">
                      Logo do Estabelecimento
                    </Text>
                  </Label.Root>
                  <Flex gap="3" align="center">
                    <input
                      id="logo"
                      name="logo"
                      type="file"
                      accept="image/*"
                      onChange={handleChange}
                      disabled={!isEditing}
                      style={{
                        padding: "8px 12px",
                        border: "1px solid var(--gray-7)",
                        borderRadius: "6px",
                        fontSize: "14px",
                        opacity: isEditing ? 1 : 0.5,
                        cursor: isEditing ? "pointer" : "not-allowed",
                      }}
                    />
                    {logoPreview && (
                      <Avatar
                        src={logoPreview}
                        fallback="Logo"
                        size="4"
                        style={{ border: "2px solid var(--gray-6)" }}
                      />
                    )}
                  </Flex>
                </Flex>

                <Flex direction="column" gap="3">
                  <Label.Root htmlFor="banner">
                    <Text weight="medium" size="2">
                      Banner do Estabelecimento
                    </Text>
                  </Label.Root>
                  <Flex gap="3" align="center">
                    <input
                      id="banner"
                      name="banner"
                      type="file"
                      accept="image/*"
                      onChange={handleChange}
                      disabled={!isEditing}
                      style={{
                        padding: "8px 12px",
                        border: "1px solid var(--gray-7)",
                        borderRadius: "6px",
                        fontSize: "14px",
                        opacity: isEditing ? 1 : 0.5,
                        cursor: isEditing ? "pointer" : "not-allowed",
                      }}
                    />
                    {bannerPreview && (
                      <img
                        src={bannerPreview}
                        alt="Banner preview"
                        style={{
                          width: "120px",
                          height: "60px",
                          objectFit: "cover",
                          borderRadius: "6px",
                          border: "2px solid var(--gray-6)",
                        }}
                      />
                    )}
                  </Flex>
                </Flex>
              </Flex>

              <Separator size="4" />

              {/* Botões */}
              {isEditing && (
                <Flex gap="3" justify="end">
                  <Button
                    type="button"
                    variant="soft"
                    size="3"
                    onClick={handleCancel}
                    disabled={isUpdating}
                  >
                    Cancelar
                  </Button>
                  <Button type="submit" size="3" disabled={isUpdating}>
                    {isUpdating ? "Salvando..." : "Salvar Alterações"}
                  </Button>
                </Flex>
              )}
            </Flex>
          </form>
        </Flex>
      </Card>
    </Box>
  );
}
