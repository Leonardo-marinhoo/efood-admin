import styled from 'styled-components';
import { theme } from '../../styles/theme';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.spacing.lg};

  @media (max-width: 600px) {
    padding: ${theme.spacing.sm};
    max-width: 100vw;
  }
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

  @media (max-width: 600px) {
    display: block;
    overflow-x: auto;
    white-space: nowrap;
    th, td {
      padding: ${theme.spacing.sm};
      font-size: 0.95rem;
    }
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

  @media (max-width: 600px) {
    width: 100%;
    margin: ${theme.spacing.xs} 0;
    font-size: 1.1rem;
    padding: ${theme.spacing.md};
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

export {
  Container,
  Table,
  Button,
  Modal,
  ModalContent,
  Form,
  Input,
  Select,
  TextArea,
  ErrorMessage,
  ImagePreview,
  ImageContainer,
  ImageCheckbox,
  DeleteButton,
  ProductImage,
  LoadingOverlay,
  Thumbnail,
  Label,
}; 