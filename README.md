# CV React (cv-react-v08)

Proyecto: CV dinámico e interactivo en React (Vite).  
Esta versión añade manejo de eventos y estado local para: mostrar/ocultar la sección de habilidades y agregar tecnologías al stack desde un formulario controlado.

## Objetivos específicos
- Aplicar useState para almacenar y actualizar valores de forma reactiva.
- Responder a eventos del usuario (onClick, onChange, onSubmit).
- Pasar funciones y valores entre componentes mediante props.
- Crear componentes reutilizables con lógica propia de interacción.

## Funcionalidades nuevas
- ToggleHabilidades.jsx — botón para mostrar u ocultar la sección Habilidades (useState + renderizado condicional).
- FormularioTecnologia.jsx — formulario controlado para agregar tecnologías al stack (useState, onChange, onSubmit).
- App.jsx centraliza el estado de tecnologías y la función agregarTecnologia(), y controla la visibilidad de Habilidades.
- Datos iniciales en `src/data/cvData.js` mantenidos, pero la gestión dinámica ocurre en App.jsx.

## Estructura del proyecto
mi-app-react/  
├── public/  
│   └── vite.svg  
├── src/  
│   ├── components/  
│   │   ├── CabeceraCV.jsx  
│   │   ├── Perfil.jsx  
│   │   ├── Educacion.jsx  
│   │   ├── Experiencia.jsx  
│   │   ├── StackTecnologias.jsx  
│   │   ├── Proyectos.jsx        
│   │   ├── Habilidades.jsx  
│   │   ├── ToggleHabilidades.jsx   ← Nuevo  
│   │   └── FormularioTecnologia.jsx ← Nuevo  
│   ├── data/  
│   │   └── cvData.js  
│   ├── App.jsx  
│   ├── index.css  
│   └── main.jsx  
├── .gitignore  
├── package.json  
├── README.md  
└── vite.config.js

## Resumen técnico
- App.jsx:
  - Mantiene `const [tecnologias, setTecnologias] = useState(tecnologiasIniciales)`.
  - `agregarTecnologia(nueva)` hace `setTecnologias(prev => [...prev, nueva])`.
  - Pasa `agregarTecnologia` como prop a `FormularioTecnologia`.
  - Pasa `habilidades` a `ToggleHabilidades`.

- FormularioTecnologia.jsx:
  - Inputs controlados con useState.
  - onSubmit previene la recarga con `e.preventDefault()`.
  - Llama a la prop `onAgregar(nuevaTecnologia)`.

- ToggleHabilidades.jsx:
  - useState para visibilidad.
  - Botón con onClick que alterna el estado.
  - Renderiza `<Habilidades />` condicionalmente.

## Cómo ejecutar (Windows)
1. Abrir terminal en la raíz del proyecto:
   - code .
2. Instalar dependencias:
   - npm install
3. Ejecutar servidor de desarrollo:
   - npm run dev
4. Abrir la URL que indique Vite (por defecto http://localhost:5173).

## Commits sugeridos (historial esperado)
1. chore: organización inicial del proyecto para integración de eventos  
2. feat: creación de componente ToggleHabilidades con renderizado condicional  
3. feat: implementación de useState para mostrar/ocultar habilidades  
4. feat: creación de componente FormularioTecnologia con inputs controlados  
5. feat: función agregarTecnologia en App.jsx y paso como prop  
6. feat: renderizado dinámico de tecnologías desde estado  
7. docs: actualización del README con descripción de eventos y estados

## Autoevaluación sugerida
1. ¿Qué ventaja ofrece mantener el estado en App.jsx al manejar datos globales del CV?  
2. ¿Cómo evitaste que el formulario recargara la página?  
3. ¿Qué función cumple setTecnologias([...prev, nueva]) frente a push()?  
4. ¿Cómo podrías adaptar FormularioTecnologia para otros datos como idiomas o proyectos?  
5. ¿Cómo se vería afectado tu código si manejaras el estado directamente en el componente hijo?

## capturas de pantalla
![imagen de formularios y habilidades](image.png)
![habilidades mostradas](image-1.png)
![habilidades ocultas](image-2.png)
## Entrega esperada
- Repositorio en GitHub: `cv-react-nombre-aprendiz` (continuación del proyecto anterior).  
- Inclusión de los componentes `ToggleHabilidades.jsx` y `FormularioTecnologia.jsx`.  
- Uso correcto de `useState`, `onClick`, `onChange`, `onSubmit`.  
- Datos iniciales en `src/data/cvData.js`, gestión dinámica en `App.jsx`.  
- Al menos 7 commits organizados que evidencien el progreso.  
- README actualizado con:
  - Descripción de funcionalidades añadidas.
  - Capturas de pantalla (formulario y habilidades funcionando).
  - Instrucciones para ejecutar el proyecto (npm install + npm run dev).

## Buenas prácticas
- Mantener inmutabilidad del estado (usar spread o funciones de actualización).
- Limpiar inputs después de agregar una tecnología.
- Validar entrada mínima antes de agregar (evitar objetos vacíos).
- Documentar cambios con commits claros.

## Licencia
MIT — libre uso y modificación.

---
Personaliza `src/data/cvData.js` con tus datos y verifica en el navegador. Si quieres, puedo generar los commits sugeridos a partir de los cambios realizados.