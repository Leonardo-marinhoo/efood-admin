import React, { useEffect } from "react";
import type { ReactNode } from "react";
import styled from "styled-components";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  width?: string;
  fullscreen?: boolean;
}

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 16px;
`;

const ModalBox = styled.div<{ width?: string; fullscreen?: boolean }>`
  background: #fff;
  border-radius: ${({ fullscreen }) => (fullscreen ? "0" : "16px")};
  box-shadow: ${({ fullscreen }) =>
    fullscreen
      ? "none"
      : "0 10px 20px rgba(0, 0, 0, 0.15), 0 3px 6px rgba(0, 0, 0, 0.1)"};
  padding: ${({ fullscreen }) => (fullscreen ? "0" : "32px 24px 24px 24px")};
  min-width: ${({ fullscreen }) => (fullscreen ? "100vw" : "320px")};
  max-width: ${({ fullscreen }) => (fullscreen ? "100vw" : "600px")};
  width: 100%;
  height: ${({ fullscreen }) => (fullscreen ? "100vh" : "auto")};
  position: relative;
  display: flex;
  flex-direction: column;
  @media (max-width: 700px) {
    max-width: ${({ fullscreen }) => (fullscreen ? "100vw" : "98vw")};
    padding: ${({ fullscreen }) => (fullscreen ? "0" : "24px 16px")};
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 24px;
  right: 24px;
  background: none;
  border: none;
  font-size: 2rem;
  color: #999;
  cursor: pointer;
  transition: color 0.2s ease;
  &:hover {
    color: #ea1d2c;
  }
`;

const Title = styled.h2`
  margin: 0 0 24px 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: #ea1d2c;
  text-align: center;
`;

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  children,
  width,
  fullscreen = false,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <Overlay onClick={onClose}>
      <ModalBox
        width={width}
        fullscreen={fullscreen}
        onClick={(e) => e.stopPropagation()}
      >
        <CloseButton aria-label="Fechar" onClick={onClose}>
          &times;
        </CloseButton>
        {title && <Title>{title}</Title>}
        {children}
      </ModalBox>
    </Overlay>
  );
};

export default Modal;
