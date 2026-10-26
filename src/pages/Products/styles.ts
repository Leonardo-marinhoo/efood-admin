import styled from "styled-components";
import { theme } from "@/styles/theme";

export const CategoriesContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const CategoryTab = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: auto;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0px 0px 4px 1px rgba(0, 0, 0, 0.1);
`;
export const TabHeader = styled.div`
  display: flex;
  align-items: center;
  border-bottom: 1px solid #efefef;
  padding: 1rem 2rem;
  width: 100%;
  height: 4rem;
`;
export const TabName = styled.span`
  color: #242424;
  font-weight: 500;
  text-transform: uppercase;
`;
export const TabQuantity = styled.span`
  color: #a6a6a6;
  font-size: 0.75rem;
  margin-left: 1rem;
`;

export const TabBody = styled.div`
  display: flex;
  height: auto;
  min-height: 10rem;
  background-color: white;
  padding: 2rem;
  gap: 1%;
  flex-wrap: wrap;
`;

export const ProductCard = styled.div`
  display: flex;
  flex-direction: column;
  height: 22rem;
  width: 19%;
  background: white;
  border-radius: 8px;
  overflow: hidden;

  cursor: pointer;
  transition: 150ms;

  &:hover {
    transform: scale(1.05);
  }
`;

export const ProductThumbnail = styled.div`
  height: 50%;
  width: 100%;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;
export const ProductBody = styled.div`
  display: flex;
  flex-direction: column;
  border: 1px solid #efefef;
  height: 50%;
  padding: 0.75rem 1rem;
  border-radius: 0 0 8px 8px;
`;

export const ProductName = styled.span`
  font-weight: 500;
  color: #1c1c1c;
  font-size: 1.1rem;
  font-family: inherit;
  margin-bottom: 0.25rem;
`;

export const ProductDescription = styled.p`
  font-family: inherit;
  font-weight: 400;
  font-size: 0.8rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: #777777;
  margin-bottom: 0.5rem;
`;

export const ProductPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #f3f3f3;
  color: #282828;

  svg {
    color: ${theme.colors.primary};
    padding: 1rem;
    height: fit-content;
    width: 50%;
  }
`;

export const ProductFooter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: auto;
  margin-bottom: 0.5rem;
  gap: 0.25rem;
`;
export const PriceBadge = styled.div`
  background: #d1ffd4;
  color: #29b306;
  border: 1px solid #3cb025;
  border-radius: 16px;
  padding: 0.25rem 0.5rem;
  font-size: 0.85rem;
  font-weight: 500;
`;
