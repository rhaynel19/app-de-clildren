# Trin∆lize Pequeños

**Eslogan:** *Aprender, hablar y descubrir jugando*  
**Empresa:** Trin∆lize SRL  
**Público objetivo:** Niños de 1 a 5 años · Familias, centros infantiles y colegios (República Dominicana y Latinoamérica)

> **Aviso Ético:** Trin∆lize Pequeños es una plataforma educativa de estimulación temprana. No constituye instrumento de diagnóstico, terapia ni sustituto de profesionales especializados.

---

## 1. Contenido Incluido en el Prototipo Funcional (MVP)

- **15 pantallas completas y navegables**, con separación estricta entre **Modo Niño** y **Panel Parental** protegido por PIN:
  1. Bienvenida y presentación (`/`)
  2. Registro e inicio de sesión de padres (`/auth`)
  3. Creación del perfil infantil (`/onboarding/profile`)
  4. Selección de edad — Rango flexible de 1 a 5 años (`/onboarding/age`)
  5. Pantalla principal del niño con Trina (`/kid`)
  6. Biblioteca de actividades filtrable (`/kid/library`)
  7. Mi primer vocabulario — **100 palabras ilustradas (SVG original) y narradas en 9 categorías** + juego de asociación (`/kid/vocabulary`)
  8. Hablo y me expreso — **30 actividades interactivas de lenguaje** en 8 categorías, sin grabación obligatoria de voz (`/kid/language`)
  9. Pienso y descubro — **14 juegos interactivos** (5 de memoria, 5 de asociación, clasificación, rompecabezas, secuencia lógica y diferencias) (`/kid/logic`)
  10. Mis emociones — 5 emociones base, respiración guiada y 7 escenarios de empatía/necesidades (`/kid/emotions`)
  11. Pantalla de recompensas — Estrellas e insignias sin presión ni castigos (`/kid/rewards`)
  12. Panel de padres — Indicadores, gráficos, habilidades y actividades familiares fuera de pantalla (`/parent`)
  13. Seguimiento de actividades — Historial detallado y resumen imprimible (`/parent/progress`)
  14. Configuración y seguridad — Gestión de perfiles, cambio de PIN, velocidad de voz y eliminación de datos (`/parent/settings`)
  15. Suscripción — Planes **Gratuito (RD$0)**, **Pequeños Plus (RD$249/mes)** y **Familiar (RD$399/mes)** (`/parent/subscription`)

---

## 2. Cómo Ejecutar el Proyecto Localmente

### Requisitos previos
- Python 3.12+ (probado en Python 3.14)
- Node.js 20+ y npm (probado en Node.js 26)

### Paso 1: Backend (FastAPI)
```powershell
cd backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```
*(La base de datos SQLite `trinalize_pequenos.db` y la familia de demostración se crean automáticamente al iniciar.)*

### Paso 2: Frontend (React + Vite + TypeScript)
En otra terminal:
```powershell
cd frontend
npm run dev
```
Abrir en el navegador: **http://localhost:5173**

### Ejecución completa con Docker
Para levantar frontend, API y PostgreSQL juntos:
```powershell
docker compose up --build
```
Abrir: **http://localhost:5173**

### Publicar una demo para compartir (Render)

El repositorio incluye un Blueprint de Render que configura el frontend, la API y PostgreSQL:

También puedes [iniciar el despliegue en Render](https://render.com/deploy?repo=https://github.com/rhaynel19/app-de-clildren).

1. Abrir [Render](https://render.com/) e iniciar sesión con GitHub.
2. Elegir **New + → Blueprint**, conectar `rhaynel19/app-de-clildren` y seleccionar `main`.
3. Revisar los servicios `trinalize-pequenos-demo`, `trinalize-pequenos-api` y `trinalize-pequenos-db`, y pulsar **Apply**.
4. Cuando el despliegue termine, compartir la URL pública del servicio `trinalize-pequenos-demo`.

El plan gratuito puede tardar en responder cuando el servicio despierta. Revisa los límites vigentes de Render antes de usarlo con datos reales o como servicio de producción.

### Preparación para App Store y Google Play

El frontend se encuentra empaquetado con Capacitor y contiene proyectos nativos Android e iOS preparados en `frontend/android` y `frontend/ios`.

Consulte [MOBILE_PUBLISHING.md](./MOBILE_PUBLISHING.md) para requisitos de cuentas, firmas, privacidad, APK/AAB, archivo iOS y envío a revisión.

### Credenciales de Demostración
- **Botón directo:** *"Explorar Demo Interactiva"* en la pantalla inicial.
- **Correo demo:** `familia.demo@trinalize.do`
- **Contraseña demo:** `TrinalizeDemo2026`
- **PIN Parental (Puerta Parental):** `1234`

---

## 3. Pruebas Automatizadas

```powershell
cd backend
.\.venv\Scripts\python.exe -m pytest -v
```

---

## 4. Lista de Funcionalidades Pendientes para Producción (Post-MVP)

1. **Locuciones humanas profesionales:** Reemplazar la síntesis Web Speech API por archivos MP3/AAC grabados por locutores dominicanos/latinoamericanos alojados en Cloud Storage + CDN.
2. **Pasarela de pagos real:** Integrar **Azul / CardNet** (República Dominicana) o **Stripe** para suscripciones recurrentes, webhooks y facturación fiscal (NCF).
3. **App móvil nativa (iOS / Android):** Empaquetar la UI actual en **React Native (Expo)** o **Capacitor** para publicación en App Store y Google Play (categoría *Kids / Made for Families*).
4. **Licencias institucionales B2B:** Panel multi-aula para colegios y centros infantiles, gestión masiva de estudiantes y reportes docentes grupales.
5. **Base de datos PostgreSQL gestionada:** Activar `DATABASE_URL=postgresql+psycopg://...` con migraciones Alembic y respaldos automatizados.

---

## 5. Recomendaciones para Pasar del Prototipo al Producto Comercial

1. **Validación pedagógica y piloto local:** Ejecutar pruebas de usabilidad con 15–20 familias y 2 centros infantiles en Santo Domingo/Santiago observando tiempos de atención en niños de 1 a 5 años.
2. **Producción de audio e ilustraciones finales:** Priorizar voces cálidas en español cercano al niño dominicano y mantener el principio de baja sobreestimulación visual.
3. **Cumplimiento legal:** Redactar Política de Privacidad Infantil y Términos de Uso revisados legalmente bajo la Ley 172-13 de Protección de Datos Personales de República Dominicana y estándares internacionales (COPPA).
4. **Estrategia Go-To-Market:** Lanzamiento freemium B2C para familias + alianzas con colegios preescolares ofreciendo 30 días piloto con licencias institucionales.
