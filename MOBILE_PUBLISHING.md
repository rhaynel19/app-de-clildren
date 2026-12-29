# Publicación móvil — Trin∆lize Pequeños

## Identidad creada

- **Nombre:** Trin∆lize Pequeños
- **Bundle ID iOS:** `com.trinalize.pequenos`
- **Application ID Android:** `com.trinalize.pequenos`
- **Versión inicial:** `1.0.0`
- **Frontend:** React 19 + Vite + Capacitor
- **API:** FastAPI + PostgreSQL

## Compilar Android

```powershell
cd frontend
npm run mobile:assets
npm run mobile:sync
.\android\gradlew.bat -p android assembleRelease
```

La APK/AAB requiere una clave de firma. Generarla desde Android Studio o con `keytool` y conservarla fuera del repositorio.

## Preparar iOS

La generación completa de Xcode requiere macOS con Xcode y una cuenta Apple Developer.

```powershell
cd frontend
npm run build
npx cap copy ios
```

En macOS:

```bash
npx cap sync ios
npx cap open ios
```

Configurar firma automática, capacidades, certificados y subir el archivo `.ipa` con Transporter o Xcode.

## Antes de enviar

1. Desplegar el backend sobre HTTPS con PostgreSQL.
2. Definir `VITE_API_URL=https://api.tudominio.com` antes de compilar.
3. Definir una `SECRET_KEY` larga por entorno y habilitar HTTPS/CORS únicamente para el dominio aprobado.
4. Publicar una política de privacidad pública en `https://.../privacy`.
5. Añadir soporte real y correo de contacto visible.
6. Completar eliminación de cuenta completa en backend y confirmar que no quedan datos asociados.
7. Contratar locuciones humanas si se reemplaza la voz del navegador.
8. Desactivar datos demo o protegerlos con usuarios claramente identificados.
9. Ejecutar pruebas con 15–20 familias y al menos dos centros infantiles.
10. Revisar legalmente Ley 172-13 de República Dominicana y obligaciones de privacidad infantil aplicables.

## App Store de Apple

- Categoría: Educación / Kids.
- Declarar que la app está dirigida a menores y que no contiene publicidad ni seguimiento.
- Configurar privacidad de datos acorde a la política real.
- Usar App Review Information con cuenta demo, `1234` como PIN solamente en entorno demo.
- Confirmar que no hay contenido de terceros sin licencia.
- Apple puede exigir revisión pedagógica adicional, controles parentales y verificaciones específicas para apps infantiles.

## Google Play

- Categoría: Educación.
- Completar audiencia dirigida a niños o familias.
- Declarar datos recopilados y compartir.
- Configurar la política de privacidad pública.
- Demostrar que no hay publicidad dirigida ni compras engañosas.
- Probar un paquete Android App Bundle firmado.

## Funciones externas pendientes

- Pasarela de pagos autorizada para suscripciones.
- Cloud Storage/CDN para audios profesionales.
- PostgreSQL gestionado y respaldos.
- Distribución de secreto JWT desde un gestor de secretos.
- Registro de auditoría y recuperación de cuenta.
- Notificaciones, analítica consentida y soporte institucional.
