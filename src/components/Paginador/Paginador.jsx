import { Pagination } from "react-bootstrap";
import styled from "styled-components";

const StyledPagination = styled(Pagination)`
  justify-content: center;
  margin-top: 2.5rem;

  .page-link {
    color: ${({ theme }) => theme.colors.river};
  }

  .active > .page-link {
    background: ${({ theme }) => theme.colors.river};
    border-color: ${({ theme }) => theme.colors.river};
    color: #fff;
  }
`;

export const Paginador = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="Páginas del catálogo">
      <StyledPagination>
        <Pagination.Prev
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Página anterior"
        />
        {pages.map((page) => (
          <Pagination.Item
            key={page}
            active={page === currentPage}
            onClick={() => onPageChange(page)}
          >
            {page}
          </Pagination.Item>
        ))}
        <Pagination.Next
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Página siguiente"
        />
      </StyledPagination>
    </nav>
  );
};
