import styled from "styled-components";

//Tarjeta compartida por los formularios de login y registro
export const AuthCard = styled.section`
  max-width: 440px;
  margin: 0 auto;
  padding: clamp(1.5rem, 5vw, 2.5rem);
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};

  h1 {
    font-size: 2rem;
  }
`;
