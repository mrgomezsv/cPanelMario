# 🎛️ cPanel Mario - Panel de Control de Sitios Web

Panel de control moderno desarrollado en Angular para gestionar y controlar el acceso a sitios web desplegados en VPS.

## 🚀 Características

- ✅ **Gestión de Sitios Web**: Lista todos los sitios desplegados
- ✅ **Toggle de Habilitación**: Activa/desactiva sitios web con un simple toggle
- ✅ **Estado en Tiempo Real**: Muestra el estado de cada sitio (online/offline/maintenance)
- ✅ **Interfaz Moderna**: Diseño limpio y responsivo
- ✅ **Información Detallada**: Muestra URL, servidor, último despliegue, etc.

## 📋 Requisitos

- Node.js v20.19+ o v22.12+
- npm 10.8+
- Angular CLI 18+

## 🛠️ Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start

# La aplicación estará disponible en http://localhost:4200
```

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── dashboard/          # Componente principal del dashboard
│   │   └── site-list/          # Lista de sitios web
│   ├── models/
│   │   └── site.ts             # Interfaz del modelo Site
│   ├── services/
│   │   └── site.service.ts     # Servicio para comunicación con backend
│   ├── app.component.ts
│   ├── app.routes.ts
│   └── app.config.ts
└── styles.css
```

## 🔌 Integración con Backend Django

El servicio `SiteService` está preparado para conectarse con tu backend Django. Actualmente usa datos de ejemplo.

### Configurar Backend

1. Actualiza la URL del API en `src/app/services/site.service.ts`:
```typescript
private apiUrl = 'https://tu-backend.com/api/sites';
```

2. Crea el endpoint en Django para:
   - `GET /api/sites/` - Obtener todos los sitios
   - `PATCH /api/sites/{id}/` - Actualizar estado (enabled)

## 📱 Uso

1. Inicia el servidor: `npm start`
2. Accede a `http://localhost:4200`
3. Verás la lista de sitios web desplegados
4. Usa el toggle para habilitar/deshabilitar cada sitio

## 🎨 Características de la UI

- **Cards Modernas**: Cada sitio se muestra en una tarjeta elegante
- **Toggle Switch**: Interfaz intuitiva para activar/desactivar
- **Estados Visuales**: Colores diferentes para online/offline/maintenance
- **Responsive**: Funciona perfectamente en móviles y tablets
- **Feedback Visual**: Muestra claramente cuando un sitio está deshabilitado

## 🔄 Próximos Pasos

- [ ] Conectar con backend Django real
- [ ] Agregar autenticación
- [ ] Agregar más sitios de ejemplo
- [ ] Agregar estadísticas y métricas
- [ ] Agregar logs de actividad
- [ ] Agregar notificaciones

---

**Desarrollado por**: Mario Roberto
**Fecha**: Noviembre 2025
