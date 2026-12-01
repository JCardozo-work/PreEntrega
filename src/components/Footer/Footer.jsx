import { Col, Container, Row } from "react-bootstrap";
import styled from "styled-components";
import { FaClock, FaInstagram, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

const TEAM = [
  { name: "Rubén Ocampo", role: "Fundador", bio: "30 años pescando en el Delta. Elige cada producto del catálogo." },
  { name: "Marta Ibáñez", role: "Atención al cliente", bio: "Te ayuda a armar el equipo según dónde y qué vas a pescar." },
  { name: "Lucas Ferreyra", role: "Guía de pesca", bio: "Organiza las salidas y prueba los señuelos antes de venderlos." },
];

const getInitials = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("");

const StyledFooter = styled.footer`
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.bg};
  padding: 2.5rem 0 1.5rem;

  h2 {
    font-size: 1.6rem;
  }

  .company-data li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    opacity: 0.85;
  }
`;

const PersonCard = styled.article`
  height: 100%;
  display: flex;
  gap: 0.8rem;
  padding: 1rem;
  border: 1px solid rgba(243, 239, 228, 0.2);
  border-radius: 12px;

  .avatar {
    flex-shrink: 0;
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
  }

  h3 {
    margin: 0;
    font-size: 1rem;
  }

  .role {
    margin-bottom: 0.3rem;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.primary};
  }

  p {
    margin: 0;
    font-size: 0.88rem;
    opacity: 0.85;
  }
`;

const Copy = styled.p`
  margin: 2rem 0 0;
  padding-top: 1rem;
  border-top: 1px solid rgba(243, 239, 228, 0.2);
  font-size: 0.85rem;
  opacity: 0.7;
`;

export const Footer = () => {
  return (
    <StyledFooter>
      <Container>
        <Row className="g-4">
          <Col lg={3}>
            <h2>El Pique</h2>
            <p className="opacity-75">Artículos de pesca para río, laguna y mar.</p>
            <ul className="company-data list-unstyled d-grid gap-1 mb-0">
              <li><FaMapMarkerAlt aria-hidden="true" /> Tigre, Buenos Aires</li>
              <li><FaClock aria-hidden="true" /> Lunes a sábado de 8 a 19 h</li>
              <li><FaWhatsapp aria-hidden="true" /> Whatsapp</li>
              <li><FaInstagram aria-hidden="true" /> Instagram</li>
            </ul>
          </Col>

          {TEAM.map((person) => (
            <Col md={4} lg={3} key={person.name}>
              <PersonCard>
                <span className="avatar" aria-hidden="true">
                  {getInitials(person.name)}
                </span>
                <div>
                  <h3>{person.name}</h3>
                  <p className="role">{person.role}</p>
                  <p>{person.bio}</p>
                </div>
              </PersonCard>
            </Col>
          ))}
        </Row>
        <Copy>© {new Date().getFullYear()} El Pique · Que no se te escape.</Copy>
      </Container>
    </StyledFooter>
  );
};
