import styled from "styled-components";
import bgImg from "../../assets/SectionBanner/background-gradient.svg";
import { theme } from "@/styles/theme";

export const Hero = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
  min-height: 32%;
  max-height: 32%;
  overflow: hidden;
  border-radius: 16px;
  background-color: #ff3f3f;
  padding: 2% 4%;
  margin-bottom: 4dvh;

  &:after {
    content: "";
    background-image: url("${bgImg}");
    position: absolute;
    top: 0;
    left: -20%;
    right: 0;
    bottom: 0;
    opacity: 0.55;
    z-index: 1;
    background-size: cover;
    background-position: bottom;
    background-repeat: no-repeat;
  }
`;

export const HeroInfo = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`;
export const HeroTitle = styled.h2`
  font-weight: 600;
  font-size: 2rem;
  color: white;

  @media (max-width: ${theme.breakpoints.md}) {
    padding: 0.5rem;
    font-size: 1.2rem;
  }
`;
export const HeroDescription = styled.p`
  font-family: "Poppins";
  font-weight: 400;
  color: #f4f4f4;
  max-width: 70%;
  margin-top: 0.5rem;
  font-size: 0.9rem;
  @media (max-width: ${theme.breakpoints.md}) {
    margin-top: 0;
    padding: 0 0.5rem;
    font-size: 0.8rem;
  }
`;

export const HeroButton = styled.button`
  display: flex;
  width: fit-content;
  border: none;
  outline: none;
  background: none;
  border: 2px solid white;
  border-radius: 16px;
  color: white;
  padding: 0.5rem 2rem;
  margin-top: 1rem;
  @media (max-width: ${theme.breakpoints.md}) {
    /* display: none; */
  }
`;
export const HeroIllustration = styled.img`
  height: 320%;
  width: auto;
  margin-left: auto;
  margin-right: 5%;
  margin-top: 25%;
  z-index: 2;

  @media (max-width: ${theme.breakpoints.md}) {
    position: absolute;
    left: 65%;
    height: 120%;
  }
`;
