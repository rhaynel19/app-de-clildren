# Arquitectura de Software — Trin∆lize Pequeños

**Empresa:** Trin∆lize SRL  
**Producto:** Trin∆lize Pequeños (*Aprender, hablar y descubrir jugando*)  
**Público objetivo:** Niños de 1 a 5 años (República Dominicana y expansión LATAM)  
**Naturaleza:** Plataforma EdTech de estimulación temprana (no diagnóstica ni terapéutica).

---

## 1. Justificación Tecnológica del Entorno

El documento de referencia contempla Flutter o React Native para móvil, Python + FastAPI para backend, PostgreSQL para base de datos, Cloud Storage para multimedia y React/Next.js para panel administrativo.

En este entorno de desarrollo local no se dispone de SDK de Flutter ni emuladores Android/iOS configurados, pero sí de **Node.js v26**, **npm** y **Python 3.14**. Para entregar un **prototipo comercial 100% funcional, navegable e inmediato** sin sacrificar la arquitectura objetivo:

1. **Frontend unificado (`React 19 + TypeScript + Vite + Tailwind CSS`)**:
   - Implementa tanto la **Interfaz Infantil (Mobile-First PWA)** como el **Panel Parental** bajo rutas y contextos estrictamente separados, protegidos por una **Puerta Parental (Parental Gate)**.
   - Incluye un selector de vista de demostración (*Modo Móvil / Modo Tablet / Pantalla Completa*) para presentar el producto ante familias, colegios e inversionistas como aplicación móvil o tablet.
   - Su estructura de componentes y clientes API está diseñada para migrarse directamente a **React Native (Expo)** o **Next.js** reutilizando el 100% de la lógica de negocio y tipos TypeScript.
2. **Backend (`Python + FastAPI + SQLAlchemy`)**:
   - Implementado exactamente con **FastAPI**, arquitectura modular por dominios (`auth`, `profiles`, `content`, `progress`, `subscriptions`).
3. **Persistencia (`SQLAlchemy` compatible con PostgreSQL y SQLite)**:
   - Listo para **PostgreSQL** mediante `DATABASE_URL` y `docker-compose.yml`.
   - Utiliza **SQLite** por defecto en desarrollo local para garantizar ejecución instantánea sin requerir instalación previa de servidor PostgreSQL.
4. **Audio y Multimedia en el MVP**:
   - Ilustraciones vectoriales originales en **SVG** renderizadas dinámicamente (peso mínimo, nitidez infinita, cero dependencias de licencias externas).
   - Narración en español mediante **Web Speech API (`es-DO` / `es-ES`)** con fallback acústico suave vía **Web Audio API** y apoyo visual de texto corto/sílabas. En producción se conectará a Cloud Storage (S3/GCS) con locuciones humanas profesionales grabadas en español neutro/dominicano.

---

## 2. Arquitectura Modular (Separación de Dominios)

```text
+-------------------------------------------------------------------+
|                   CAPA DE PRESENTACIÓN (React TS)                 |
|  +-----------------------------+  +----------------------------+  |
|  |   Experiencia Infantil      |  |     Experiencia Parental   |  |
|  |  - Bienvenida / Perfil      |  |  - Puerta Parental (PIN)   |  |
|  |  - Home con Trina Exploradora |  |  - Dashboard Analítico     |  |
|  |  - Vocabulario (100)        |  |  - Seguimiento Detallado   |  |
|  |  - Hablo y me expreso (30)  |  |  - Seguridad y Perfiles    |  |
|  |  - Pienso y descubro (14)   |  |  - Suscripciones (RD$)     |  |
|  |  - Mis emociones (12)       |  |                            |  |
|  |  - Recompensas sin presión  |  |                            |  |
|  +--------------+--------------+  +-------------+--------------+  |
+-----------------|-------------------------------|-----------------+
                  |         HTTPS / JSON          |
                  v                               v
+-------------------------------------------------------------------+
|                     API REST (FastAPI Modular)                    |
|  [auth]   [profiles]   [content]   [progress]   [subscriptions]   |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|         PERSISTENCIA (SQLAlchemy -> PostgreSQL / SQLite)          |
|  ParentUser | ChildProfile | ActivityLog | WordMastery | Plan     |
+-------------------------------------------------------------------+
```

---

## 3. Modelo de Datos

- **`parent_users`**: `id`, `full_name`, `email`, `password_hash` (PBKDF2-HMAC-SHA256), `parental_pin_hash`, `plan_code` (`free`, `plus`, `family`), `created_at`.
- **`child_profiles`**: `id`, `parent_id` (FK), `nickname`, `age_years` (`1 | 2 | 3 | 4 | 5`), `level` (`1 | 2 | 3`), `avatar_id`, `favorite_color`, `stars_count`, `created_at`.
- **`activity_logs`**: `id`, `child_id` (FK), `module` (`vocabulary | language | logic | emotions`), `activity_id`, `activity_title`, `category`, `level`, `stars_earned`, `duration_seconds`, `completed_at`.
- **`word_progress`**: `id`, `child_id` (FK), `word_id`, `word_text`, `category`, `times_practiced`, `last_practiced_at`.
- **`badge_unlocks`**: `id`, `child_id` (FK), `badge_code`, `title`, `description`, `unlocked_at`.
- **`subscription_events`**: `id`, `parent_id` (FK), `plan_code`, `price_dop`, `status`, `provider_reference`, `created_at`.

---

## 4. Diseño de Seguridad, Privacidad y Ética Infantil

1. **Cero publicidad** y cero enlaces externos dentro del modo infantil.
2. **Cero chats** entre usuarios y cero IA generativa conversacional libre con menores.
3. **Cero captura de ubicación** y **cero almacenamiento de grabaciones de voz** en el MVP.
4. **Puerta Parental (Parental Gate)** obligatoria para acceder al Panel de Padres, editar configuraciones, eliminar perfiles/datos o gestionar planes.
5. **Derecho al olvido / Eliminación inmediata**: Endpoint `DELETE /api/profiles/{id}` elimina en cascada el perfil infantil, sus registros de actividad, progreso de palabras e insignias.
6. **Comunicación ética no diagnóstica**: El panel parental muestra progreso de estimulación y actividades sugeridas en familia, aclarando explícitamente que la app no diagnostica ni sustituye especialistas.

---

## 5. Estado de Preparación Comercial (MVP Cerrado)

### Implementado y probado
- Registro e inicio de sesión de tutores con JWT y secretos PBKDF2-HMAC-SHA256.
- Validación de contraseñas y PINs numéricos en la API.
- Perfiles infantiles separados por cuenta propietaria.
- Registro de progreso, estrellas, insignias y panel parental.
- Eliminación en cascada protegida por PIN.
- Planes gratuitos y simulados sin cobro ni solicitud de datos bancarios.
- Prueba automatizada del acceso a perfiles ajenos, PIN incorrecto y eliminación de datos.

### Pendiente para producción
- Sustituir el secreto JWT por un gestor de secretos y agregar autenticación resistente a intentos fallidos.
- Migrar a PostgreSQL gestionado, ejecutar migraciones Alembic y configurar respaldos.
- Conectar la pasarela de pagos autorizada para República Dominicana y procesar webhooks.
- Reemplazar síntesis de voz por locuciones profesionales almacenadas en Cloud Storage/CDN.
- Incorporar consentimiento verificable, política de privacidad, registro de auditoría y borrado de la cuenta completa.
- Empaquetar en una app móvil instalable y someterla al proceso de revisión infantil de las tiendas.
