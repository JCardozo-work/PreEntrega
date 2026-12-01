# El Pique 🎣

Tienda online de artículos de pesca hecha con **React + Vite**. Tiene catálogo con búsqueda y paginación, carrito de compras, registro e inicio de sesión con **Firebase Authentication** y un panel para administrar los productos guardados en **Firestore**.

## Tecnologías

- React 19 + Vite
- React Router (navegación)
- Context API (`CarritoContext` y `AuthContext`)
- Firebase Authentication y Cloud Firestore
- React-Bootstrap (grilla y componentes) + styled-components (estilos)
- React Icons
- React Helmet Async (título y etiquetas meta de cada página)

## Funcionalidades

- **Catálogo** con filtro por categoría, búsqueda en tiempo real y paginación (8 productos por página).
- **Detalle de producto** con botón para agregar al carrito.
- **Carrito**: agregar, sumar y restar unidades, eliminar productos, vaciar y finalizar la compra. El ícono del carrito muestra la cantidad total en tiempo real.
- **Registro e inicio de sesión** con email y contraseña.
- **Rutas protegidas**: `/perfil` y `/admin` solo se pueden ver con la sesión iniciada.
- **Gestión de productos (CRUD)**: crear, editar y eliminar productos con formulario validado y modal de confirmación antes de borrar.
- Indicadores de carga y mensajes de error si falla la comunicación con Firebase.
- Diseño adaptable a celular, tablet y escritorio.

## Rutas

| Ruta | Vista | Acceso |
|---|---|---|
| `/` | Bienvenida y productos destacados | Público |
| `/productos` | Catálogo completo | Público |
| `/productos/:category` | Catálogo filtrado por categoría | Público |
| `/producto/:id` | Detalle de producto | Público |
| `/carrito` | Carrito de compras | Público |
| `/login` y `/registro` | Inicio de sesión y registro | Público |
| `/perfil` | Datos del usuario | Privado |
| `/admin` | Panel de gestión de productos | Privado |
| `/admin/nuevo` y `/admin/editar/:id` | Formulario de producto | Privado |


Otros comandos:

| Comando | Qué hace |
|---|---|
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción para probarla |
| `npm run lint` | Revisa el código con ESLint |


## Estructura del proyecto

```
src/
├── components/
│   ├── Layout/               Header + contenido + Footer
│   ├── Header/  NavBar/  CartWidget/  Footer/
│   ├── Home/                 Página de bienvenida
│   ├── ItemListContainer/    Contenedor del catálogo (datos, búsqueda, paginación)
│   ├── ItemList/  Item/      Grilla y tarjeta de producto
│   ├── ItemDetailContainer/  ItemDetail/
│   ├── SearchBar/  Paginador/
│   ├── Cart/                 CartView, CartList, CartItem, CartSummary
│   ├── Auth/                 Login, Registro, ProtectedRoute
│   ├── Perfil/
│   ├── Admin/                AdminPanel, ProductoForm, ConfirmModal
│   ├── Loader/  Seo/  NotFound/
├── context/                  CarritoContext y AuthContext
├── firebase/config.js        Conexión con Firebase
├── services/productos.js     Operaciones CRUD sobre Firestore
├── styles/                   Tema y estilos globales (styled-components)
└── utils/                    Categorías, formato de precios y errores de login
```

## Deploy

El proyecto está listo para publicarse en Vercel o Netlify. El archivo `vercel.json` (y `public/_redirects` para Netlify) permite recargar cualquier ruta sin obtener un error 404.

## Usuario de prueba / Contraseña de prueba
"admin@admin.com / admin123".