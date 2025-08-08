import * as S from "./styles";
import img from "../../assets/SectionBanner/entregador.png";
const PageHero = () => {
  return (
    <S.Hero>
      <S.HeroInfo>
        <S.HeroTitle>Produtos e Categorias</S.HeroTitle>
        <S.HeroDescription>
          Gerencie Categorias, preços, adicionais, opcionais e fotos de
          produtos.
        </S.HeroDescription>
        <S.HeroButton>Saiba Mais</S.HeroButton>
      </S.HeroInfo>
      <S.HeroIllustration src={img} />
    </S.Hero>
  );
};

export default PageHero;
