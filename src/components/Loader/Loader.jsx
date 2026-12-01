import { Spinner } from "react-bootstrap";
import styled from "styled-components";

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 4rem 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export const Loader = ({ text = "Tirando la línea..." }) => {
  return (
    <Wrapper role="status">
      <Spinner animation="border" style={{ color: "#1f5c53" }} />
      <span>{text}</span>
    </Wrapper>
  );
};
