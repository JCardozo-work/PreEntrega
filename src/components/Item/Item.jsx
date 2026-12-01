import styled from "styled-components";
import { formatPrice, getCategoryLabel } from "../../utils/categories";

const Card = styled.article`
  height: 100%;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  overflow: hidden;
  transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;

  a:hover > & {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.colors.ink};
    box-shadow: 6px 6px 0 ${({ theme }) => theme.colors.ink};
  }

  img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    background: ${({ theme }) => theme.colors.border};
  }
`;

const Body = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1rem 1.1rem 1.2rem;
  color: ${({ theme }) => theme.colors.text};

  .category {
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.river};
  }

  h3 {
    margin: 0;
    font-size: 1.15rem;
  }

  .description {
    margin: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.93rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .price {
    margin: auto 0 0;
    padding-top: 0.4rem;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.35rem;
    font-weight: 800;
  }
`;

//Componente presentacional reutilizable: listado, detalle y carrito
export const Item = ({ name, price, description, image, category, children, className }) => {
  return (
    <Card className={className}>
      <img src={image} alt={name} loading="lazy" />
      <Body>
        <span className="category">{getCategoryLabel(category)}</span>
        <h3>{name}</h3>
        <p className="description">{description}</p>
        <p className="price">{formatPrice(price)}</p>
        {children}
      </Body>
    </Card>
  );
};
