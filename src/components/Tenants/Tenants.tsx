import { useState } from 'react';
import { useGetTenantsQuery } from '../../services/api/tenantsApi';
import { Container, Title, Table, TableHeader, TableRow, TableCell, AddButton } from './styles';
import { Modal } from '../Modal';
import { CreateTenantForm } from '../Forms/CreateTenant';

export function Tenants() {
  const { data: tenants, isLoading, error, refetch } = useGetTenantsQuery();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCreateTenant = async (formData: FormData) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/tenants`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Erro ao criar cliente');
      }

      await refetch();
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(error.message);
      }
      throw new Error('Erro ao criar cliente');
    }
  };

  if (isLoading) {
    return <div>Carregando...</div>;
  }

  if (error) {
    return <div>Erro ao carregar os clientes</div>;
  }

  return (
    <Container>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <Title>Clientes</Title>
        <AddButton onClick={() => setIsModalOpen(true)}>
          Adicionar Cliente
        </AddButton>
      </div>

      <Table>
        <thead>
          <TableRow>
            <TableHeader>ID</TableHeader>
            <TableHeader>Logo</TableHeader>
            <TableHeader>Nome</TableHeader>
            <TableHeader>Token</TableHeader>
            <TableHeader>Domínio</TableHeader>
            <TableHeader>Data de Criação</TableHeader>
          </TableRow>
        </thead>
        <tbody>
          {tenants?.map((tenant) => (
            <TableRow key={tenant.id}>
              <TableCell>{tenant.id}</TableCell>
              <TableCell><img src={tenant.logo} alt="" /></TableCell>
              <TableCell>{tenant.name}</TableCell>
              <TableCell>{tenant.client_token}</TableCell>
              <TableCell>{tenant.domain || '-'}</TableCell>
              <TableCell>{new Date(tenant.created_at).toLocaleDateString()}</TableCell>
            </TableRow>
          ))}
        </tbody>
      </Table>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Adicionar Novo Cliente"
      >
        <CreateTenantForm
          onSubmit={handleCreateTenant}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </Container>
  );
} 