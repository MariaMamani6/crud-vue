# 🧑‍💼 Sistema CRUD de Usuarios - Vue.js 3

Sistema completo de gestión de usuarios (CRUD) desarrollado con Vue.js 3, TypeScript y Tailwind CSS.

![Vue.js](https://img.shields.io/badge/Vue.js-3.4-4FC08D?logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwind-css&logoColor=white)

## 🚀 Características

- ✅ **Crear** nuevos usuarios con validación de formularios
- ✅ **Leer** lista de usuarios desde API pública
- ✅ **Actualizar** información de usuarios existentes
- ✅ **Eliminar** usuarios con confirmación
- ✅ **Búsqueda** en tiempo real por nombre, username o email
- ✅ **Validación** de email con expresiones regulares
- ✅ **Skeleton loading** para mejor UX
- ✅ **Estado local** - No envía datos a la API
- ✅ **ID autogenerado** siguiendo secuencia

## 🛠️ Tecnologías

- **Vue.js 3** - Framework progresivo con Composition API
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de utilidades CSS
- **Vite** - Build tool ultrarrápido
- **API:** [JSONPlaceholder](https://jsonplaceholder.typicode.com/users)

## 📂 Estructura del Proyecto
```
src/
├── composables/
│   └── useUsers.ts          # Lógica CRUD reutilizable
├── components/
│   ├── ui/
│   │   ├── BaseButton.vue   # Botón reutilizable
│   │   ├── BaseInput.vue    # Input reutilizable
│   │   └── SkeletonTable.vue # Loading skeleton
│   ├── SearchBar.vue        # Búsqueda
│   ├── UserTable.vue        # Tabla de usuarios
│   ├── UserFormModal.vue    # Modal crear/editar
│   └── ConfirmModal.vue     # Modal confirmación
├── types/
│   └── User.ts              # Interfaces TypeScript
└── App.vue                  # Componente principal
```


## 🎨 Funcionalidades Implementadas

### 1. Listado de Usuarios
- Tabla con 6 columnas: ID, Name, Username, Email, Phone, Acciones
- Skeleton loading durante carga inicial
- Datos almacenados localmente en array

### 2. Agregar Usuario
- Modal con formulario validado
- Validación de email con regex
- ID generado automáticamente
- No envía a la API (solo local)

### 3. Editar Usuario
- Modal pre-cargado con datos actuales
- Actualiza array local por ID

### 4. Eliminar Usuario
- Modal de confirmación
- Elimina del array local

### 5. Búsqueda
- Filtrado en tiempo real
- Busca en: name, username, email
