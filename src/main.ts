import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

// 👇 prueba para saber si este archivo se está ejecutando
console.log("🔥 MAIN SI CARGA 🔥");

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));