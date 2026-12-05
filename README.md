# Mis Destinos - NativeScript Modulo 1

Proyecto basado en la plantilla `@nativescript/template-drawer-navigation-ng` (side drawer con routing modular).

## Que se agrego
- Modulo nuevo `src/app/destinos/` (`DestinosModule`) con su propio routing (`DestinosRoutingModule`), cargado de forma lazy desde `app-routing.module.ts`.
- Dos componentes nuevos: `DestinosComponent` (lista) y `DestinoDetalleComponent` (detalle).
- Servicio nuevo `DestinosService` (`providedIn: 'root'`) inyectado por DI global en ambos componentes.
- Lista con `*ngFor` en `destinos.component.html`.
- Opcion "Destinos" en el side drawer (`app.component.html`).
- Estilos sobrecargados por plataforma en `src/app.android.scss` y `src/app.ios.scss` (clase `.destino-card`, etc.).
- Icono propio `ic_destino.png` en `App_Resources/Android/.../drawable-xxhdpi` y `App_Resources/iOS/Assets.xcassets/ic_destino.imageset`, usado como `res://ic_destino`.
- En `destinos.component.ts`, la variable `plataforma` solo se reasigna cuando `isAndroid` es verdadero.

## Ejecutar
```
npm install
ns run android
```