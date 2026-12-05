# Mis Destinos - NativeScript Modulo 2

Continuacion del proyecto del Modulo 1 (plantilla `@nativescript/template-drawer-navigation-ng`).

## Que se agrego en este modulo (`src/app/buscar/`)
- **Pagina de busqueda** (`BuscarComponent`, ruta `/buscar`, opcion "Buscar" en el side drawer).
- **ListView con plantilla anidada con FlexboxLayout** (`buscar.component.html`).
- **Navegacion de listado a detalle**: `onItemTap` usa `RouterExtensions.navigate(['/destinos/detalle', id])`.
- **Pull to refresh** con el plugin `@nativescript-community/ui-pulltorefresh`: al jalar la lista se agrega un destino aleatorio de un servicio (`DestinosService.agregarAleatorio`).
- **Dialogo tipo action** (`Dialogs.action`) con el boton "Categoria": modifica el atributo `categoria` del objeto.
- **Toast** (`ToastService`, `android.widget.Toast`) para avisar de altas, cambios de categoria, favoritos y refresh. En iOS se usa un aviso simple.
- **Two way binding** `[(ngModel)]` en el filtro de busqueda y en el formulario de alta.
- **Validador personalizado** con directiva (`MinLongitudDirective`, `[minLongitud]="3"`).
- **Deteccion de gestos**: `(longPress)` sobre el boton de estrella para marcar favorito.
- **Animacion**: el boton de estrella rota 360 grados con `view.animate({ rotate: 360 })`.
- **Splash screen personalizado para Android**: `App_Resources/Android/src/main/res/drawable-nodpi/splash_screen.xml` + `splash_logo.png` (fondo verde y logo propio).

## Ejecutar
```
npm install
ns run android
```