import styled from "styled-components";

export const Container = styled.div`
  padding: 24px;
  max-width: 1200px;
  margin: 0 auto 0;

  @media (max-width: ${(props) => props.theme.breakpoints.lg}) {
    max-width: 1000px;
    padding: 20px;
  }

  @media (max-width: ${(props) => props.theme.breakpoints.md}) {
    max-width: 100%;
    padding: 16px;
    margin: 60px auto 0;
  }
`;

export const StyledCard = styled.div<{ $isEditing?: boolean }>`
  padding: 40px;
  background-color: ${(props) => props.theme.colors.surface};
  border-radius: ${(props) => props.theme.borderRadius.lg};
  box-shadow: ${(props) => props.theme.shadows.md};
  opacity: ${(props) => (props.$isEditing ? 1 : 0.8)};
  transition: opacity ${(props) => props.theme.transitions.default};

  @media (max-width: ${(props) => props.theme.breakpoints.md}) {
    padding: 24px;
  }

  @media (max-width: ${(props) => props.theme.breakpoints.sm}) {
    padding: 20px;
  }
`;

export const Flex = styled.div<{
  direction?: "row" | "column";
  gap?: string;
  justify?:
    | "start"
    | "end"
    | "center"
    | "between"
    | "around"
    | "evenly"
    | "stretch";
  align?: "start" | "end" | "center" | "baseline" | "stretch";
  flex?: number;
}>`
  display: flex;
  flex-direction: ${(props) => props.direction || "row"};
  gap: ${(props) => props.gap || "0"};
  justify-content: ${(props) =>
    props.justify === "between" ? "space-between" : props.justify || "start"};
  align-items: ${(props) => props.align || "stretch"};
  flex: ${(props) => props.flex};
`;

export const Heading = styled.h1<{
  size?: "6" | "4";
  weight?: "bold" | "medium";
}>`
  font-family: ${(props) => props.theme.typography.fontFamily};
  font-weight: ${(props) =>
    props.weight === "bold"
      ? props.theme.typography.fontWeight.bold
      : props.theme.typography.fontWeight.medium};
  font-size: ${(props) =>
    props.size === "6"
      ? props.theme.typography.fontSize["3xl"]
      : props.theme.typography.fontSize.xl};
  color: ${(props) => props.theme.colors.text};
  margin: 0;
`;

export const Text = styled.p<{
  color?: "gray";
  size?: "2" | "3" | "4";
  weight?: "medium";
}>`
  font-family: ${(props) => props.theme.typography.fontFamily};
  font-size: ${(props) =>
    props.size === "2"
      ? props.theme.typography.fontSize.sm
      : props.size === "3"
      ? props.theme.typography.fontSize.md
      : props.size === "4"
      ? props.theme.typography.fontSize.lg
      : props.theme.typography.fontSize.md};
  color: ${(props) =>
    props.color === "gray"
      ? props.theme.colors.textSecondary
      : props.theme.colors.text};
  font-weight: ${(props) =>
    props.weight === "medium"
      ? props.theme.typography.fontWeight.medium
      : "normal"};
  margin: 0;
`;

export const Button = styled.button<{
  variant?: "soft";
  size?: "3";
}>`
  padding: 10px 20px;
  font-size: ${(props) => props.theme.typography.fontSize.md};
  border-radius: ${(props) => props.theme.borderRadius.md};
  border: 1px solid transparent;
  cursor: pointer;
  transition: all ${(props) => props.theme.transitions.default};
  font-weight: ${(props) => props.theme.typography.fontWeight.medium};

  background-color: ${(props) =>
    props.variant === "soft"
      ? props.theme.colors.background
      : props.theme.colors.primary};
  color: ${(props) =>
    props.variant === "soft"
      ? props.theme.colors.text
      : props.theme.colors.surface};

  &:hover {
    background-color: ${(props) =>
      props.variant === "soft"
        ? props.theme.colors.border
        : props.theme.colors.primaryDark};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Separator = styled.hr`
  border: none;
  border-top: 1px solid ${(props) => props.theme.colors.border};
  margin: ${(props) => props.theme.spacing.lg} 0;
`;

export const Label = styled.label`
  display: block;
`;

export const TextField = styled.input`
  width: 100%;
  padding: 16px;
  font-size: ${(props) => props.theme.typography.fontSize.md};
  border-radius: ${(props) => props.theme.borderRadius.md};
  border: 1px solid ${(props) => props.theme.colors.border};
  background-color: ${(props) => props.theme.colors.surface};
  color: ${(props) => props.theme.colors.text};
  box-sizing: border-box;
  transition: all ${(props) => props.theme.transitions.default};

  &:focus {
    outline: none;
    border-color: ${(props) => props.theme.colors.primary};
    box-shadow: 0 0 0 2px ${(props) => props.theme.colors.primary}20;
    transform: translateY(-1px);
  }

  &::placeholder {
    color: ${(props) => props.theme.colors.textLight};
  }

  &:disabled {
    background-color: ${(props) => props.theme.colors.background};
    cursor: not-allowed;
    opacity: 0.7;
  }

  @media (max-width: ${(props) => props.theme.breakpoints.sm}) {
    padding: 14px;
    font-size: ${(props) => props.theme.typography.fontSize.sm};
  }
`;

export const FileInput = styled.input.attrs({ type: "file" })`
  padding: 12px 16px;
  border: 1px solid ${(props) => props.theme.colors.border};
  border-radius: ${(props) => props.theme.borderRadius.md};
  font-size: ${(props) => props.theme.typography.fontSize.md};
  background-color: ${(props) => props.theme.colors.surface};
  cursor: pointer;
  transition: all ${(props) => props.theme.transitions.default};

  &:hover {
    border-color: ${(props) => props.theme.colors.primary};
    background-color: ${(props) => props.theme.colors.background};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @media (max-width: ${(props) => props.theme.breakpoints.sm}) {
    padding: 10px 14px;
    font-size: ${(props) => props.theme.typography.fontSize.sm};
  }
`;

export const Avatar = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid ${(props) => props.theme.colors.border};
  box-shadow: ${(props) => props.theme.shadows.sm};
  transition: all ${(props) => props.theme.transitions.default};

  &:hover {
    transform: scale(1.05);
    box-shadow: ${(props) => props.theme.shadows.md};
  }

  @media (max-width: ${(props) => props.theme.breakpoints.sm}) {
    width: 60px;
    height: 60px;
  }
`;

export const BannerPreview = styled.img`
  width: 200px;
  height: 100px;
  object-fit: cover;
  border-radius: ${(props) => props.theme.borderRadius.md};
  border: 2px solid ${(props) => props.theme.colors.border};
  box-shadow: ${(props) => props.theme.shadows.sm};
  transition: all ${(props) => props.theme.transitions.default};

  &:hover {
    transform: scale(1.02);
    box-shadow: ${(props) => props.theme.shadows.md};
  }

  @media (max-width: ${(props) => props.theme.breakpoints.sm}) {
    width: 150px;
    height: 75px;
  }
`;

export const SwitchContainer = styled.label`
  position: relative;
  display: inline-block;
  width: 48px;
  height: 28px;
`;

export const SwitchInput = styled.input.attrs({ type: "checkbox" })`
  opacity: 0;
  width: 0;
  height: 0;

  &:checked + span {
    background-color: ${(props) => props.theme.colors.success};
  }

  &:checked + span:before {
    transform: translateX(20px);
  }
`;

export const SwitchSlider = styled.span`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: 0.4s;
  border-radius: 28px;

  &:before {
    position: absolute;
    content: "";
    height: 20px;
    width: 20px;
    left: 4px;
    bottom: 4px;
    background-color: white;
    transition: 0.4s;
    border-radius: 50%;
  }
`;
