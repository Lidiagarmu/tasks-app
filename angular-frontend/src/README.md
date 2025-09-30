
## 📂 Estructura del Frontend (angular-frontend)

angular-frontend/
└── src/
    └── app/
        ├── app.component.ts
        ├── app.component.html
        ├── app.component.css
        │
        ├── modules/                     ← Carpetas de vistas
        │   ├── landing/                 ← Vista Landing
        │   │   ├── landing.component.ts
        │   │   └── landing.component.html
        │   │   └── components/          ← (Si agregas subcomponentes específicos de landing)
        │   │       └── ...
        │   │
        │   ├── tasks/                   ← Vista Tasks
        │   │   ├── tasks.component.ts
        │   │   └── tasks.component.html
        │   │   └── components/          ← (Si agregas subcomponentes específicos de tasks)
        │   │       └── ...
        │   │
        │   └── onboarding/              ← Vista Onboarding
        │       ├── onboarding.component.ts
        │       └── onboarding.component.html
        │       └── components/          ← (Si agregas subcomponentes específicos de onboarding)
        │           └── ...
        │
        └── shared/                      ← Componentes, interfaces y servicios reutilizables
            ├── components/
            │   ├── header/
            │   │   ├── header.component.ts
            │   │   └── header.component.html
            │   ├── footer/
            │   │   ├── footer.component.ts
            │   │   └── footer.component.html
            │   ├── logo-button/
            │   │   ├── logo-button.component.ts
            │   │   └── logo-button.component.html
            │   └── toasts/
            │       ├── toasts.component.ts
            │       └── toasts.component.html
            │
            ├── interfaces/
            │   ├── toast.ts
            │   └── task.ts
            │
            └── services/
                ├── toast.service.ts
                └── tasks.service.ts
