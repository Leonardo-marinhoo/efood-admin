import React from "react";
import { Container } from "../../components/ui/Container";
import { Card } from "../../components/ui/Card";
import { PageHeader } from "../../components/ui/PageHeader";
import {
  useGetTenantUsersQuery,
  useCreateTenantUserMutation,
} from "../../services/api/tenantApi";
import * as S from "./styles";
import { useState } from "react";

const Usuarios: React.FC = () => {
  const { data, isLoading, error, refetch } = useGetTenantUsersQuery();
  const [createUser] = useCreateTenantUserMutation();

  return (
    <Container>
      <PageHeader
        title="Usuários do Estabelecimento"
        actions={
          <S.AddButton type="button" onClick={() => {}}>
            + Adicionar Usuário
          </S.AddButton>
        }
        style={{ marginBottom: 24 }}
      />
      <Card>
        {isLoading && <S.Loading>Carregando...</S.Loading>}
        {error && <S.Error>Erro ao carregar usuários.</S.Error>}
        {data && (
          <S.UsersTable>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Função</th>
                <th>Criado em</th>
              </tr>
            </thead>
            <tbody>
              {data.users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role?.description || user.role?.name}</td>
                  <td>{new Date(user.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </S.UsersTable>
        )}
      </Card>
    </Container>
  );
};

export default Usuarios;
