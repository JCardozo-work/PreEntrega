import { createGlobalStyle } from "styled-components";

//Estilos globales y ajustes de Bootstrap para que use la paleta de la tienda
export const GlobalStyle = createGlobalStyle`
  :root {
    --bs-body-bg: ${({ theme }) => theme.colors.bg};
    --bs-body-color: ${({ theme }) => theme.colors.text};
    --bs-body-font-family: ${({ theme }) => theme.fonts.body};
    --bs-border-color: ${({ theme }) => theme.colors.border};
    --bs-link-color-rgb: 31, 92, 83;
    --bs-link-hover-color-rgb: 228, 87, 46;
  }

  body {
    min-height: 100vh;
    line-height: 1.5;
  }

  #root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  h1, h2, h3, h4 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 800;
    line-height: 1.15;
    text-wrap: balance;
  }

  a {
    text-decoration: none;
  }

  img {
    max-width: 100%;
  }

  .btn {
    --bs-btn-border-radius: 999px;
    --bs-btn-padding-x: 1.3rem;
    --bs-btn-font-weight: 600;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }

  .btn-primary {
    --bs-btn-bg: ${({ theme }) => theme.colors.primary};
    --bs-btn-border-color: ${({ theme }) => theme.colors.primary};
    --bs-btn-hover-bg: ${({ theme }) => theme.colors.primaryHover};
    --bs-btn-hover-border-color: ${({ theme }) => theme.colors.primaryHover};
    --bs-btn-active-bg: ${({ theme }) => theme.colors.primaryHover};
    --bs-btn-active-border-color: ${({ theme }) => theme.colors.primaryHover};
    --bs-btn-disabled-bg: ${({ theme }) => theme.colors.primary};
    --bs-btn-disabled-border-color: ${({ theme }) => theme.colors.primary};
  }

  .btn-success {
    --bs-btn-bg: ${({ theme }) => theme.colors.river};
    --bs-btn-border-color: ${({ theme }) => theme.colors.river};
    --bs-btn-hover-bg: ${({ theme }) => theme.colors.ink};
    --bs-btn-hover-border-color: ${({ theme }) => theme.colors.ink};
    --bs-btn-active-bg: ${({ theme }) => theme.colors.ink};
    --bs-btn-disabled-bg: ${({ theme }) => theme.colors.river};
    --bs-btn-disabled-border-color: ${({ theme }) => theme.colors.river};
  }

  .btn-outline-danger {
    --bs-btn-color: ${({ theme }) => theme.colors.danger};
    --bs-btn-border-color: ${({ theme }) => theme.colors.danger};
    --bs-btn-hover-bg: ${({ theme }) => theme.colors.danger};
    --bs-btn-hover-border-color: ${({ theme }) => theme.colors.danger};
  }

  .btn-danger {
    --bs-btn-bg: ${({ theme }) => theme.colors.danger};
    --bs-btn-border-color: ${({ theme }) => theme.colors.danger};
  }

  .nav-pills {
    --bs-nav-pills-link-active-bg: ${({ theme }) => theme.colors.river};
    --bs-nav-link-color: ${({ theme }) => theme.colors.river};
    --bs-nav-link-hover-color: ${({ theme }) => theme.colors.primary};
    --bs-nav-pills-border-radius: 999px;
  }

  .nav-pills .nav-link {
    border: 1px solid ${({ theme }) => theme.colors.border};
    font-weight: 500;
  }

  .form-control:focus,
  .form-select:focus {
    border-color: ${({ theme }) => theme.colors.river};
    box-shadow: 0 0 0 0.2rem rgba(31, 92, 83, 0.2);
  }

  a:focus-visible,
  button:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 3px;
  }

  .eyebrow {
    margin-bottom: 0.4rem;
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.primary};
  }
`;
