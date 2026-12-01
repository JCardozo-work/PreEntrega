import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Alert, Container } from "react-bootstrap";
import styled from "styled-components";
import { Header } from "../Header/Header";
import { Footer } from "../Footer/Footer";
import { Loader } from "../Loader/Loader";
import { isFirebaseConfigured } from "../../firebase/config";

const Main = styled.main`
  flex: 1;
  padding: 2.5rem 0;
`;

//Estructura común a todas las vistas: Header (con NavBar), contenido y Footer
export const Layout = () => {
  return (
    <>
      <Header />
      <Main>
        <Container>
          {!isFirebaseConfigured && (
            <Alert variant="warning">
              Falta configurar Firebase: completá <code>src/firebase/config.js</code>.
            </Alert>
          )}
          <Suspense fallback={<Loader />}>
            <Outlet />
          </Suspense>
        </Container>
      </Main>
      <Footer />
    </>
  );
};
