# BarberHouse

Proyecto web de práctica orientado a una barbería, desarrollado con React + Vite. La aplicación explora una experiencia de reserva de turnos con servicios, barberos, horarios disponibles, perfiles de cliente y una vista administrativa simulada.

> **Estado:** en desarrollo. La demo funciona como prototipo de portfolio y utiliza datos mock en memoria; no debe interpretarse como un sistema productivo con persistencia o autenticación real.

## Demo

https://barber-house-pi.vercel.app

## Problema que explora

Una barbería necesita mostrar servicios y precios, organizar disponibilidad y permitir que un cliente seleccione barbero, día, horario y servicio sin depender exclusivamente de mensajes manuales.

## Qué está implementado actualmente

- Catálogo de servicios con nombre, descripción y precio.
- Selección entre distintos barberos y especialidades.
- Disponibilidad de días y horarios con turnos ocupados simulados.
- Flujo de reserva y cancelación de turnos.
- Registro e inicio de sesión simulados para clientes y administración.
- Datos de clientes y turnos almacenados en memoria durante la sesión.
- Integración visual de canales sociales, incluyendo Instagram y WhatsApp.
- Interfaz responsive desarrollada en React.

## Stack

- React
- Vite
- JavaScript
- CSS
- ESLint
- Vercel

## Arquitectura actual

El proyecto todavía concentra una parte importante de la UI, datos mock y lógica en `src/App.jsx`. Al estar marcado como proyecto en desarrollo, una de las mejoras previstas es separar responsabilidades en componentes, features y servicios antes de incorporar persistencia real.

```text
src/
  App.jsx
  App.css
  index.css
  main.jsx
  assets/
```

## Limitaciones conocidas

- La autenticación actual es de demostración y no usa un proveedor real.
- Usuarios, passwords, turnos y disponibilidad están mockeados para probar el flujo visual.
- No existe persistencia de base de datos.
- Algunos canales sociales todavía no tienen URL definitiva.
- Antes de utilizarlo en producción deben reemplazarse los datos demo, validarse seguridad y persistir reservas del lado servidor.

## Próximos pasos

1. Separar `App.jsx` en componentes y módulos por dominio.
2. Implementar backend/base de datos para usuarios, turnos, servicios y disponibilidad.
3. Reemplazar autenticación mock por autenticación segura.
4. Validar disponibilidad y creación de turnos desde servidor.
5. Completar validaciones, estados de error y accesibilidad.
6. Revisar UX mobile y agregar pruebas del flujo de reservas.

## Desarrollo local

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Objetivo dentro del portfolio

BarberHouse se muestra como **proyecto en desarrollo**. Su propósito es demostrar evolución de interfaz y modelado de un flujo de reservas; el repositorio mantiene visibles las limitaciones actuales para no presentar funcionalidades mock como si fueran productivas.
