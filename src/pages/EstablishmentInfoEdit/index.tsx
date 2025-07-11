import React, { useState } from "react";
import * as S from "./styles";
import {
  useGetTenantInfoQuery,
  useUpdateTenantInfoMutation,
  useUpdateTenantStatusMutation,
  useCreateCheckoutSessionMutation,
  useCancelSubscriptionMutation,
  useReactivateSubscriptionMutation,
  useUpdateDeliveryTaxMutation,
} from "../../services/api/tenantApi";
import { useAuth } from "../../contexts/AuthContext";
import planBanner from "../../assets/planbanner.jpg";
import chipImg from "../../assets/chip.png";

/** Função utilitária para formatar datas timestamp para dd/mm/yyyy */
function formatDate(dateStr?: string | null) {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("pt-BR");
}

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
  const [deliveryTax, setDeliveryTax] = useState<string>("");
  const { user } = useAuth();

  const { data: tenantInfo, isLoading, error } = useGetTenantInfoQuery();
  const [updateTenantInfo, { isLoading: isUpdating }] =
    useUpdateTenantInfoMutation();
  const [updateTenantStatus, { isLoading: isUpdatingStatus }] =
    useUpdateTenantStatusMutation();
  const [createCheckoutSession, { isLoading: isCreatingCheckout }] =
    useCreateCheckoutSessionMutation();
  const [cancelSubscription, { isLoading: isCancelling }] =
    useCancelSubscriptionMutation();
  const [reactivateSubscription, { isLoading: isReactivating }] =
    useReactivateSubscriptionMutation();
  const [updateDeliveryTax, { isLoading: isUpdatingDeliveryTax }] =
    useUpdateDeliveryTaxMutation();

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

  const handleActivatePlan = async () => {
    try {
      const response = await createCheckoutSession().unwrap();
      if (response.url) {
        window.location.href = response.url;
      }
    } catch (err) {
      alert("Erro ao ativar plano. Tente novamente.");
    }
  };

  const handleReactivatePlan = async () => {
    try {
      const response = await reactivateSubscription().unwrap();
      if (response.requires_payment && response.url) {
        window.location.href = response.url;
      } else {
        alert(response.message || "Plano reativado com sucesso!");
      }
    } catch (err) {
      alert("Erro ao reativar plano. Tente novamente.");
    }
  };

  const handleUpdateDeliveryTax = async () => {
    if (!deliveryTax.trim()) {
      alert("Por favor, insira um valor para a taxa de delivery.");
      return;
    }

    const taxValue = parseFloat(deliveryTax.replace(",", "."));
    if (isNaN(taxValue) || taxValue < 0) {
      alert("Por favor, insira um valor válido para a taxa de delivery.");
      return;
    }

    try {
      await updateDeliveryTax({ delivery_tax: taxValue.toString() }).unwrap();
      alert("Taxa de delivery atualizada com sucesso!");
    } catch (error) {
      console.error("Erro ao atualizar taxa de delivery:", error);
      alert("Erro ao atualizar taxa de delivery. Tente novamente.");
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
      setDeliveryTax(tenantInfo.delivery_tax || "0.00");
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
    <S.GlobalStyles>
      <S.Container>
        {/* Sessão do Plano/Assinatura */}
        {tenantInfo?.subscription && (
          <S.PlanSection bg={planBanner}>
            <S.CreditCard>
              <S.CardContent>
                <S.CardHeader>
                  <S.CardLogoRow>
                    {tenantInfo.logo && (
                      <S.CardLogo
                        src={tenantInfo.logo}
                        alt="Logo do estabelecimento"
                      />
                    )}
                    <S.CardTitle>{tenantInfo.name}</S.CardTitle>
                  </S.CardLogoRow>
                  <S.CardChip src={chipImg} alt="Chip" />
                </S.CardHeader>
                <S.CardDetails>
                  <S.CardMainInfo>
                    <S.CardNumberLabel>Plano</S.CardNumberLabel>
                    <S.CardNumber>Menu Flow Premium</S.CardNumber>
                    <S.CardName>{tenantInfo.subscription.status}</S.CardName>
                  </S.CardMainInfo>
                  <S.CardValidBlock>
                    <S.CardValidLabel>Próxima Cobrança</S.CardValidLabel>
                    <S.CardValidThru>
                      {formatDate(tenantInfo.subscription.next_billing_date)}
                    </S.CardValidThru>
                  </S.CardValidBlock>
                </S.CardDetails>
              </S.CardContent>
            </S.CreditCard>
            <S.PlanSidePanel>
              {/* Avisos importantes */}
              <S.Flex direction="column" gap="4px">
                <S.PlanNotice>
                  <strong>Aviso de Segurança:</strong> Não armazenamos dados de
                  pagamento.
                </S.PlanNotice>
                <S.PlanNotice>
                  Você pode cancelar seu plano a qualquer momento usando o botão
                  abaixo, sem burocracia.
                </S.PlanNotice>
                <S.PlanNotice>
                  O acesso ao sistema será mantido até o fim do período já pago,
                  mesmo após o cancelamento.
                </S.PlanNotice>
                {/* <S.PlanNotice>
                Em caso de dúvidas, entre em contato com nosso suporte.
              </S.PlanNotice> */}
              </S.Flex>
              {/* Mensagens de status */}
              {(!tenantInfo.subscription ||
                tenantInfo.subscription.type === "trial") && (
                <S.Text size="3">
                  Você está em período de avaliação gratuita.
                </S.Text>
              )}
              {tenantInfo.subscription?.type === "free" && (
                <S.Text size="3">Você está usando o plano gratuito.</S.Text>
              )}
              {tenantInfo.subscription?.status === "active" &&
                tenantInfo.subscription.type !== "trial" &&
                tenantInfo.subscription.type !== "free" && (
                  <S.Text size="3">Seu plano está ativo.</S.Text>
                )}
              {tenantInfo.subscription?.status === "cancelled" && (
                <S.Text size="3" style={{ color: "orange" }}>
                  Plano cancelado. Reative para continuar usando.
                </S.Text>
              )}
              {tenantInfo.subscription?.status === "past_due" && (
                <S.Text size="3" style={{ color: "red" }}>
                  Pagamento em atraso! Regularize para não perder acesso.
                </S.Text>
              )}
              {/* Seção de ações em destaque */}
              <S.Flex direction="column" gap="12px">
                {/* Ativar Plano */}
                {(tenantInfo.subscription?.type === "free" ||
                  tenantInfo.subscription?.status === "trial") && (
                  <S.Button
                    onClick={handleActivatePlan}
                    disabled={isCreatingCheckout}
                  >
                    {isCreatingCheckout ? "Ativando..." : "Ativar Plano"}
                  </S.Button>
                )}
                {/* Cancelar Plano */}
                {tenantInfo.subscription?.status === "active" &&
                  tenantInfo.subscription.type !== "trial" &&
                  tenantInfo.subscription.type !== "free" && (
                    <S.Button
                      onClick={() => cancelSubscription()}
                      disabled={isCancelling}
                      variant="soft"
                      data-cancel="true"
                    >
                      {isCancelling ? "Cancelando..." : "Cancelar Plano"}
                    </S.Button>
                  )}
                {/* Reativar Plano */}
                {tenantInfo.subscription?.type === "paid" &&
                  (tenantInfo.subscription?.status === "cancelled" ||
                    tenantInfo.subscription?.status === "past_due") && (
                    <S.Button
                      onClick={handleReactivatePlan}
                      disabled={isReactivating}
                    >
                      {isReactivating ? "Reativando..." : "Reativar Plano"}
                    </S.Button>
                  )}
              </S.Flex>
            </S.PlanSidePanel>
          </S.PlanSection>
        )}
        {/* Fim Sessão do Plano */}

        {/* Seção Taxa de Delivery */}
        <S.DeliveryTaxSection>
          <S.Flex direction="column" gap="16px">
            <S.Flex direction="column" gap="8px">
              <S.Heading size="4" weight="medium">
                Taxa de Delivery
              </S.Heading>
              <S.Text color="gray" size="3">
                Configure o valor da taxa de delivery por quilômetro rodado
              </S.Text>
            </S.Flex>

            <S.Flex direction="row" gap="16px" align="end">
              <S.Flex direction="column" gap="4px">
                <S.Text weight="medium" size="2">
                  Taxa por KM (R$)
                </S.Text>
                <S.DeliveryTaxInput
                  type="text"
                  value={deliveryTax}
                  onChange={(e) => setDeliveryTax(e.target.value)}
                  placeholder="0.00"
                  maxLength={10}
                />
              </S.Flex>
              <S.UpdateButton
                onClick={handleUpdateDeliveryTax}
                disabled={isUpdatingDeliveryTax}
              >
                {isUpdatingDeliveryTax ? (
                  "Atualizando..."
                ) : (
                  <>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 2v6h-6" />
                      <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
                      <path d="M3 22v-6h6" />
                      <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
                    </svg>
                    Atualizar
                  </>
                )}
              </S.UpdateButton>
            </S.Flex>
          </S.Flex>
        </S.DeliveryTaxSection>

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

                  <S.Flex direction="row" gap="12px" className="address-row">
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

                  <S.Flex direction="row" gap="12px" className="city-state-row">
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

                  <S.Flex
                    direction="row"
                    gap="12px"
                    className="zip-country-row"
                  >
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
    </S.GlobalStyles>
  );
}
