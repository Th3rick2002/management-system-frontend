# Management System Frontend

Este es el frontend para el sistema de gestión de proveedores y productos, desarrollado con un enfoque moderno, modular y eficiente.

## 🚀 Tecnologías Usadas

- **React 19**: Biblioteca principal para la interfaz de usuario.
- **TypeScript**: Para un desarrollo con tipado estático y mayor robustez.
- **Vite 8**: Herramienta de construcción (build tool) ultra rápida.
- **Tailwind CSS 4**: Framework de utilidades CSS para un diseño moderno y ágil.
- **DaisyUI 5**: Componentes de UI basados en Tailwind para acelerar el desarrollo.
- **React Router 7**: Para el manejo de navegación y rutas.
- **Axios**: Cliente HTTP para realizar peticiones al backend.

## 📋 Requisitos Previos

- **Node.js**: Versión LTS (se recomienda 20+)
- **Bun** o **npm**: Gestor de paquetes.

## ⚙️ Configuración del Entorno (.env)

Crea un archivo `.env` en la raíz del proyecto para configurar la conexión con la API del backend.

```env
VITE_API_URL=http://localhost:8080/api/v1
```

*Nota: Asegúrate de que el backend esté en ejecución para que el frontend pueda consumir los datos.*

## 🛠️ Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd management-system-frontend
   ```

2. Instala las dependencias:
   ```bash
   # Usando Bun (Recomendado)
   bun install

   # O usando npm
   npm install
   ```

## 🏃 Ejecución del Proyecto

Para iniciar el servidor de desarrollo:

```bash
# Usando Bun
bun run dev

# O usando npm
npm run dev
```

El proyecto estará disponible en `http://localhost:5173`.

## 📂 Estructura del Proyecto

- `src/api`: Configuración de Axios y servicios de comunicación con la API.
- `src/components`: Componentes reutilizables divididos por (layout, section, shared, ui).
- `src/hooks`: Hooks personalizados para la lógica de negocio (UseProviders, UseProducts).
- `src/interface`: Definiciones de interfaces TypeScript.
- `src/pages`: Componentes de página de nivel superior.

---
© 2026 Management System Frontend.
