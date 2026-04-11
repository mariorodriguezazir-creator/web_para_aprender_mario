import { ExerciseType } from "@prisma/client";

import { prisma } from "../../lib/prisma";

interface ExerciseSeed {
  type: ExerciseType;
  order: number;
  title: string;
  description: string;
  starterCode: string;
  evaluationRubric: string;
}

interface LessonSeed {
  slug: string;
  title: string;
  order: number;
  theory: string;
  exercises: ExerciseSeed[];
}

function rubric(checks: string[], hints: string[]): string {
  return JSON.stringify({ checks, hints });
}

const lessons: LessonSeed[] = [
  {
    slug: "intro-react",
    title: "Introducción a React y JSX",
    order: 1,
    theory: `<h2>Por qué React cambia la forma de pensar la interfaz</h2>
<p>React es una librería para construir interfaces a partir de componentes. En lugar de manipular el DOM a mano, describís cómo debería verse la UI para un estado dado y React se encarga de sincronizar los cambios. Esa idea reduce muchísimo el código repetitivo y hace más fácil razonar la pantalla como una función del estado.</p>
<p>JSX es la sintaxis que mezcla JavaScript con una forma declarativa de escribir la interfaz. Aunque se parece a HTML, en realidad termina convirtiéndose en llamadas de JavaScript. Por eso en JSX hay reglas propias: usás <code>className</code> en vez de <code>class</code>, cerrás todas las etiquetas y cuando querés interpolar valores usás llaves. React además compara árboles de elementos para actualizar solo lo necesario en el DOM real.</p>
<pre><code>function App() {
  const name = 'Mario';

  return (
    &lt;main&gt;
      &lt;h1&gt;Hola {name}&lt;/h1&gt;
      &lt;p&gt;Bienvenido a React&lt;/p&gt;
    &lt;/main&gt;
  );
}</code></pre>
<p>La clave no es memorizar JSX como si fuera HTML raro, sino entender que estás describiendo UI con JavaScript.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el código JSX",
        description:
          "Completá el retorno del componente para mostrar un título y un párrafo dentro de un contenedor válido.",
        starterCode: `function App() {
  return (
    <main>
      ___
    </main>
  );
}`,
        evaluationRubric: rubric(
          [
            "Completa con JSX válido dentro de un contenedor",
            "Incluye un título y un párrafo",
            "Respeta la sintaxis de etiquetas cerradas de React",
          ],
          [
            "Pensá en dos elementos hijos dentro de main",
            "En JSX todas las etiquetas deben estar bien cerradas",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Encuentra el error en el JSX",
        description:
          "Corregí el componente para que el JSX sea válido y use la prop correcta para clases CSS.",
        starterCode: `function Welcome() {
  return (
    <section class="hero">
      <h1>Hola React</h1>
      <p>Aprendiendo JSX</p>
    </section>
  );
}`,
        evaluationRubric: rubric(
          [
            "Reemplaza class por className",
            "Mantiene la estructura JSX válida",
            "No cambia el contenido semántico del componente",
          ],
          [
            "React no usa el atributo class en JSX",
            "El error está en una diferencia entre HTML y JSX",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Escribe JSX desde cero",
        description:
          "Escribí un componente App que renderice un encabezado con tu nombre y un texto corto explicando qué estás estudiando.",
        starterCode: `function App() {
  return (
    <main>
      <h1>Mario</h1>
      <p>Estoy estudiando React.</p>
    </main>
  );
}`,
        evaluationRubric: rubric(
          [
            "Crea un componente funcional válido",
            "Renderiza al menos un encabezado y un párrafo",
            "Usa JSX con una estructura clara y correcta",
          ],
          [
            "Arrancá con function App() y un return",
            "Necesitás un único nodo raíz o un fragmento",
          ]
        ),
      },
    ],
  },
  {
    slug: "componentes-funcionales",
    title: "Componentes Funcionales y Props",
    order: 2,
    theory: `<h2>Componentes chicos, responsabilidad clara</h2>
<p>Un componente funcional es simplemente una función que recibe props y devuelve JSX. Su poder está en que podés dividir la interfaz en piezas pequeñas y reutilizables. En vez de una pantalla gigante con todo mezclado, tenés componentes específicos como <code>Button</code>, <code>Card</code> o <code>UserBadge</code>, cada uno con una responsabilidad concreta.</p>
<p>Las props son la forma en la que un componente padre le pasa datos a un hijo. Pensalo como parámetros de una función: describen qué necesita esa pieza para renderizarse. Cuando diseñás bien un componente, sus props comunican intención y limitan acoplamiento. Si la UI se arma como un conjunto de bloques bien definidos, mantenerla se vuelve muchísimo más fácil.</p>
<pre><code>type GreetingProps = {
  name: string;
};

function Greeting({ name }: GreetingProps) {
  return &lt;h2&gt;Hola {name}&lt;/h2&gt;;
}</code></pre>
<p>Componentizar no es cortar por cortar. Es separar responsabilidades con un contrato claro entre piezas.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa las props básicas",
        description:
          "Completá el tipo de props y mostrálas dentro del componente funcional.",
        starterCode: `type WelcomeProps = {
  name: string;
};

function Welcome({ name }: WelcomeProps) {
  return <h2>Hola ___</h2>;
}`,
        evaluationRubric: rubric(
          [
            "Usa la prop name dentro del JSX",
            "Mantiene el componente funcional tipado",
            "El resultado renderiza un saludo dinámico",
          ],
          [
            "La variable ya viene desestructurada en los parámetros",
            "En JSX los valores dinámicos van entre llaves",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un error de props",
        description:
          "Repará el componente para que use el nombre correcto de la prop recibida.",
        starterCode: `type ProfileProps = {
  name: string;
};

function Profile(props: ProfileProps) {
  return <p>{props.title}</p>;
}`,
        evaluationRubric: rubric(
          [
            "Reemplaza la propiedad inexistente por name",
            "Mantiene el acceso mediante props o desestructuración coherente",
            "El componente respeta el contrato declarado",
          ],
          [
            "Mirá el tipo ProfileProps antes de tocar el JSX",
            "El bug está en leer una prop que nunca fue declarada",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un componente desde cero",
        description:
          "Escribí un componente Badge que reciba una prop label y la muestre dentro de un span.",
        starterCode: `type BadgeProps = {
  label: string;
};

function Badge({ label }: BadgeProps) {
  return <span>{label}</span>;
}`,
        evaluationRubric: rubric(
          [
            "Define un tipo de props con label: string",
            "Crea un componente funcional que use esa prop",
            "Renderiza la prop dentro de un elemento JSX",
          ],
          [
            "Pensá en BadgeProps como el contrato del componente",
            "No hace falta lógica compleja: foco en props y composición",
          ]
        ),
      },
    ],
  },
  {
    slug: "estado-usestate",
    title: "Estado con useState",
    order: 3,
    theory: `<h2>Cuando la UI necesita recordar algo</h2>
<p>Hasta ahora los componentes que viste son estáticos: reciben datos y renderizan. Pero muchas interfaces necesitan recordar información que cambia con la interacción, como un contador, un input o un modal abierto. Para eso aparece <code>useState</code>. Este hook le da memoria al componente y además provee la función necesaria para actualizar ese estado sin manipular el DOM manualmente.</p>
<p>La idea central es que el estado actual y la UI se mantienen sincronizados. Cuando llamás al setter, React vuelve a renderizar el componente con el nuevo valor. Ese ciclo de renderizar a partir del estado es FUNDAMENTAL. Si lo entendés, dejás de pensar en "cambiar la pantalla" y pasás a pensar en "cambiar los datos que describen la pantalla".</p>
<pre><code>import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    &lt;button onClick={() =&gt; setCount(count + 1)}&gt;
      {count}
    &lt;/button&gt;
  );
}</code></pre>
<p>Estado no es magia. Es una variable persistida entre renders y actualizada a través de la API de React.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el uso de useState",
        description:
          "Completá el estado inicial y el incremento para que el contador funcione correctamente.",
        starterCode: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(___);

  return <button onClick={() => setCount(count + ___)}>{count}</button>;
}`,
        evaluationRubric: rubric(
          [
            "Inicializa el estado con un número válido",
            "Incrementa el valor actual al hacer click",
            "Mantiene la relación correcta entre estado y setter",
          ],
          [
            "Pensá cuál debería ser el valor inicial de un contador simple",
            "Para sumar uno necesitás partir del valor actual",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un error de actualización de estado",
        description:
          "Repará el evento para que onClick reciba una función en lugar del resultado inmediato.",
        starterCode: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return <button onClick={setCount(count + 1)}>{count}</button>;
}`,
        evaluationRubric: rubric(
          [
            "Envuelve la actualización dentro de una función",
            "Evita ejecutar setCount durante el render",
            "Mantiene el incremento de uno por click",
          ],
          [
            "onClick espera una referencia a función",
            "Si llamás setCount directo, el cambio ocurre antes del click",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye un toggle con estado",
        description:
          "Escribí un componente que mantenga un booleano con useState y alterne entre 'Abierto' y 'Cerrado' al hacer click.",
        starterCode: `import { useState } from 'react';

function TogglePanel() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <button onClick={() => setIsOpen(!isOpen)}>
      {isOpen ? 'Abierto' : 'Cerrado'}
    </button>
  );
}`,
        evaluationRubric: rubric(
          [
            "Usa useState con un booleano",
            "Actualiza el estado al interactuar",
            "La interfaz refleja el valor actual del estado",
          ],
          [
            "Pensá en un estado true o false",
            "La UI debe cambiar según el valor guardado",
          ]
        ),
      },
    ],
  },
  {
    slug: "efectos-useeffect",
    title: "Efectos con useEffect",
    order: 4,
    theory: `<h2>Sincronizarse con el mundo externo</h2>
<p><code>useEffect</code> se usa cuando un componente necesita hacer algo después del render que no es simplemente devolver JSX. Por ejemplo: actualizar el título del documento, suscribirse a eventos, consultar una API o iniciar un temporizador. Dicho simple, un efecto sirve para sincronizar el componente con algo externo al cálculo puro de la interfaz.</p>
<p>También es importante entender la limpieza. Si abrís una suscripción o registrás un listener, normalmente necesitás deshacerlo cuando el componente se desmonta o antes de volver a ejecutar el efecto. Para eso el callback puede devolver una función de cleanup. Además, el array de dependencias define cuándo React debe reejecutar el efecto. Si lo usás sin criterio, generás renders innecesarios o bugs sutiles.</p>
<pre><code>import { useEffect, useState } from 'react';

function TitleSync() {
  const [count, setCount] = useState(0);

  useEffect(() =&gt; {
    document.title = 'Clicks: ' + count;
  }, [count]);

  return &lt;button onClick={() =&gt; setCount(count + 1)}&gt;{count}&lt;/button&gt;;
}</code></pre>
<p>Un efecto bien usado sincroniza. Un efecto mal entendido mete lógica caótica donde no corresponde.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el array de dependencias",
        description:
          "Completá el efecto para que actualice el título cada vez que cambie count.",
        starterCode: `import { useEffect, useState } from 'react';

function PageTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = 'Clicks: ' + count;
  }, ___);

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`,
        evaluationRubric: rubric(
          [
            "Incluye un array de dependencias válido",
            "Agrega count como dependencia del efecto",
            "El efecto queda sincronizado con el estado usado dentro del callback",
          ],
          [
            "Mirá qué variable externa se usa dentro de useEffect",
            "Si el efecto depende de count, ese valor debe declararse",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Agrega la limpieza faltante",
        description:
          "Corregí el efecto para remover el listener cuando el componente se desmonte.",
        starterCode: `import { useEffect } from 'react';

function ResizeLogger() {
  useEffect(() => {
    function handleResize() {
      console.log(window.innerWidth);
    }

    window.addEventListener('resize', handleResize);
  }, []);

  return <p>Escuchando cambios de tamaño</p>;
}`,
        evaluationRubric: rubric(
          [
            "Devuelve una función de cleanup desde useEffect",
            "Remueve el mismo listener que fue agregado",
            "Mantiene el array de dependencias coherente",
          ],
          [
            "Si agregás un listener, también deberías removerlo",
            "La cleanup function se retorna desde el callback del efecto",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un efecto desde cero",
        description:
          "Implementá un componente que use useEffect para sincronizar document.title con el nombre escrito por el usuario.",
        starterCode: `import { useEffect, useState } from 'react';

function TitlePreview() {
  const [name, setName] = useState('Mario');

  useEffect(() => {
    document.title = 'Hola ' + name;
  }, [name]);

  return <input value={name} onChange={(event) => setName(event.target.value)} />;
}`,
        evaluationRubric: rubric(
          [
            "Usa useState para capturar el valor del input",
            "Usa useEffect para actualizar document.title",
            "Declara correctamente la dependencia name",
          ],
          [
            "Pensá primero qué dato cambia y cuál es el efecto externo",
            "El título del documento depende del estado actual",
          ]
        ),
      },
    ],
  },
  {
    slug: "listas-keys",
    title: "Listas y Keys en React",
    order: 5,
    theory: `<h2>Renderizar colecciones sin perder identidad</h2>
<p>En React es muy común transformar arrays en listas de elementos usando <code>map</code>. Esa operación parece simple, pero hay un detalle CLAVE: cada elemento necesita una <code>key</code> estable. La key no es para mostrar en pantalla; es para que React identifique qué elemento cambió, cuál se movió y cuál sigue siendo el mismo entre renders.</p>
<p>Si usás keys inestables o repetidas, React puede reutilizar nodos incorrectos y generar comportamientos raros. Por eso la mejor práctica es usar un id propio del dato. El índice del array puede servir en casos muy controlados, pero cuando la lista cambia de orden o se filtra, se vuelve una mala idea. Acá no estás solo "iterando": estás modelando identidad en una UI dinámica.</p>
<pre><code>const technologies = [
  { id: 1, name: 'React' },
  { id: 2, name: 'TypeScript' },
];

function TechList() {
  return (
    &lt;ul&gt;
      {technologies.map((tech) =&gt; (
        &lt;li key={tech.id}&gt;{tech.name}&lt;/li&gt;
      ))}
    &lt;/ul&gt;
  );
}</code></pre>
<p>Cuando React pide keys, en realidad te está pidiendo que pienses la identidad de tus datos.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el map con key",
        description:
          "Completá el valor de key para que cada elemento de la lista tenga identidad estable.",
        starterCode: `const items = [
  { id: 1, label: 'React' },
  { id: 2, label: 'Hooks' },
];

function ItemList() {
  return (
    <ul>
      {items.map((item) => (
        <li key={___}>{item.label}</li>
      ))}
    </ul>
  );
}`,
        evaluationRubric: rubric(
          [
            "Usa una key derivada del id del elemento",
            "Mantiene el renderizado con map",
            "Cada li queda asociado a una identidad estable",
          ],
          [
            "La key debería salir del dato, no del azar",
            "Mirá qué propiedad ya existe en cada objeto",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige el uso incorrecto de key",
        description:
          "Repará la lista para que la key esté en el elemento repetido correcto.",
        starterCode: `const users = [
  { id: 1, name: 'Mario' },
  { id: 2, name: 'Ana' },
];

function UserList() {
  return (
    <ul>
      {users.map((user) => (
        <li>
          <span key={user.id}>{user.name}</span>
        </li>
      ))}
    </ul>
  );
}`,
        evaluationRubric: rubric(
          [
            "Mueve la key al elemento li generado por map",
            "Mantiene una key única por elemento repetido",
            "No cambia la estructura general de la lista",
          ],
          [
            "La key debe vivir en el nodo raíz que devuelve cada iteración",
            "Preguntate cuál es el elemento que realmente se repite",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Renderiza una lista desde cero",
        description:
          "Escribí un componente que recorra un array de tareas y renderice un ul con li y keys válidas.",
        starterCode: `const tasks = [
  { id: 1, text: 'Estudiar JSX' },
  { id: 2, text: 'Practicar hooks' },
];

function TaskList() {
  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id}>{task.text}</li>
      ))}
    </ul>
  );
}`,
        evaluationRubric: rubric(
          [
            "Usa map para transformar el array en JSX",
            "Asigna una key estable a cada tarea",
            "Renderiza el texto de cada elemento dentro de li",
          ],
          [
            "Necesitás un array con ids y texto",
            "La key no reemplaza el contenido visible de la lista",
          ]
        ),
      },
    ],
  },
  {
    slug: "eventos-react",
    title: "Manejo de Eventos",
    order: 6,
    theory: `<h2>Eventos declarativos en vez de listeners manuales</h2>
<p>React maneja eventos con una sintaxis muy parecida al DOM, pero declarada directamente en el JSX. En lugar de buscar un botón y agregarle un listener con JavaScript imperativo, escribís <code>onClick</code>, <code>onChange</code> o <code>onSubmit</code> en el lugar donde definís la UI. Eso hace que la intención quede pegada al componente y reduce muchísimo el código disperso.</p>
<p>También es importante diferenciar pasar una función de ejecutarla. Si escribís <code>onClick={handleClick}</code>, React va a llamar esa función cuando ocurra el evento. Si escribís <code>onClick={handleClick()}</code>, la función se ejecuta durante el render y rompe el flujo esperado. Este detalle parece menor, pero es uno de los errores más comunes cuando alguien recién arranca con React.</p>
<pre><code>function ActionButton() {
  function handleClick() {
    console.log('click');
  }

  return &lt;button onClick={handleClick}&gt;Guardar&lt;/button&gt;;
}</code></pre>
<p>Eventos en React no son listeners mágicos: son funciones conectadas declarativamente al render.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el event handler",
        description:
          "Completá la prop del botón para que use el handler ya definido.",
        starterCode: `function SaveButton() {
  function handleSave() {
    console.log('Guardado');
  }

  return <button ___>Guardar</button>;
}`,
        evaluationRubric: rubric(
          [
            "Usa onClick con la función handleSave",
            "Pasa una referencia de función válida",
            "Mantiene la lógica declarativa del evento",
          ],
          [
            "El nombre de la prop empieza con on",
            "No hace falta ejecutar la función manualmente en el JSX",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un binding de evento",
        description:
          "Repará el botón para que el handler se ejecute al click y no durante el render.",
        starterCode: `function AlertButton() {
  function handleAlert() {
    alert('Hola');
  }

  return <button onClick={handleAlert()}>Mostrar alerta</button>;
}`,
        evaluationRubric: rubric(
          [
            "Pasa handleAlert como referencia y no como invocación inmediata",
            "Mantiene el mismo comportamiento esperado al click",
            "Evita efectos secundarios durante el render",
          ],
          [
            "El problema está en los paréntesis",
            "Pensá qué quiere React recibir en onClick",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Construye handlers desde cero",
        description:
          "Creá un componente con un botón y un input. El botón debe contar clicks y el input debe guardar texto en estado con onChange.",
        starterCode: `import { useState } from 'react';

function InteractionDemo() {
  const [clicks, setClicks] = useState(0);
  const [text, setText] = useState('');

  return (
    <section>
      <button onClick={() => setClicks(clicks + 1)}>Clicks: {clicks}</button>
      <input value={text} onChange={(event) => setText(event.target.value)} />
    </section>
  );
}`,
        evaluationRubric: rubric(
          [
            "Usa al menos dos eventos distintos de React",
            "Conecta eventos con estado local usando useState",
            "La UI refleja los cambios generados por la interacción",
          ],
          [
            "Pensá en onClick para el botón y onChange para el input",
            "Cada evento debería actualizar una parte del estado",
          ]
        ),
      },
    ],
  },
  {
    slug: "formularios-controlados",
    title: "Formularios Controlados",
    order: 7,
    theory: `<h2>Cuando el input responde al estado y no al azar</h2>
<p>Un formulario controlado es aquel en el que el valor visible del campo depende del estado de React. Eso significa que el input toma su <code>value</code> desde una variable y actualiza ese estado con <code>onChange</code>. Aunque parece más trabajo al principio, te da control total sobre validación, transformación y sincronización de datos.</p>
<p>La ventaja práctica es enorme: podés mostrar errores, deshabilitar botones, resetear formularios o enviar datos sabiendo exactamente qué hay en cada campo. Si dejás que el DOM maneje el valor por su cuenta, React pierde la fuente única de verdad. En formularios reales eso termina trayendo bugs. La lección acá es simple: el estado manda, el input refleja.</p>
<pre><code>import { useState } from 'react';

function NameForm() {
  const [name, setName] = useState('');

  return (
    &lt;form&gt;
      &lt;input
        value={name}
        onChange={(event) =&gt; setName(event.target.value)}
      /&gt;
    &lt;/form&gt;
  );
}</code></pre>
<p>Controlado significa que el estado es la fuente de verdad de la interfaz.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un input controlado",
        description:
          "Completá las props necesarias para enlazar el input con el estado name.",
        starterCode: `import { useState } from 'react';

function NameInput() {
  const [name, setName] = useState('');

  return (
    <input
      value={___}
      onChange={(event) => setName(___)}
    />
  );
}`,
        evaluationRubric: rubric(
          [
            "Usa el estado actual como value del input",
            "Actualiza el estado con event.target.value",
            "Mantiene el patrón de formulario controlado",
          ],
          [
            "El valor mostrado y el valor guardado deberían ser el mismo dato",
            "Mirá qué propiedad del evento contiene el texto escrito",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un error de estado en formulario",
        description:
          "Repará el onChange para guardar el texto ingresado y no el objeto equivocado.",
        starterCode: `import { useState } from 'react';

function EmailField() {
  const [email, setEmail] = useState('');

  return <input value={email} onChange={(event) => setEmail(event.target)} />;
}`,
        evaluationRubric: rubric(
          [
            "Reemplaza event.target por event.target.value",
            "Mantiene email como string dentro del estado",
            "Conserva el componente como formulario controlado",
          ],
          [
            "El estado espera texto, no el elemento HTML completo",
            "La propiedad value del target contiene el dato del input",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un formulario controlado",
        description:
          "Implementá un formulario con nombre y mensaje, ambos controlados por estado, y un submit que evite el comportamiento por defecto.",
        starterCode: `import { useState } from 'react';

function ContactForm() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log(name, message);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={(event) => setName(event.target.value)} />
      <textarea value={message} onChange={(event) => setMessage(event.target.value)} />
      <button type="submit">Enviar</button>
    </form>
  );
}`,
        evaluationRubric: rubric(
          [
            "Usa estado para controlar múltiples campos",
            "Evita el submit nativo con preventDefault",
            "Mantiene sincronizados los valores visibles con React",
          ],
          [
            "Cada campo necesita su value y su onChange",
            "El submit del formulario se maneja con onSubmit",
          ]
        ),
      },
    ],
  },
  {
    slug: "contexto-usecontext",
    title: "Context API y useContext",
    order: 8,
    theory: `<h2>Compartir datos sin prop drilling eterno</h2>
<p>Hay datos que muchos componentes necesitan y que no tiene sentido pasar manualmente por cada nivel del árbol. Tema visual, usuario autenticado, idioma, configuración global. Para esos casos React ofrece Context. La idea es declarar un contexto, proveer un valor en alguna parte alta del árbol y consumirlo en componentes descendientes con <code>useContext</code>.</p>
<p>OJO: Context no reemplaza todo el manejo de estado. Si lo usás para cada dato mínimo, convertís tu app en una malla difícil de seguir. Context sirve para información transversal que muchos nodos necesitan. Bien usado evita prop drilling; mal usado mete acoplamiento global. El criterio importa tanto como la API.</p>
<pre><code>import { createContext, useContext } from 'react';

const ThemeContext = createContext('light');

function ThemeLabel() {
  const theme = useContext(ThemeContext);
  return &lt;span&gt;Tema: {theme}&lt;/span&gt;;
}</code></pre>
<p>Context te ayuda a compartir datos. No te exime de diseñar bien qué datos merecen ser globales.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un provider de contexto",
        description:
          "Completá el valor del provider para compartir el tema actual con los componentes hijos.",
        starterCode: `import { createContext } from 'react';

const ThemeContext = createContext('light');

function App() {
  return (
    <ThemeContext.Provider value={___}>
      <p>Contenido</p>
    </ThemeContext.Provider>
  );
}`,
        evaluationRubric: rubric(
          [
            "Pasa un valor coherente al provider",
            "Mantiene la API correcta de ThemeContext.Provider",
            "El valor representa el tema compartido en el árbol",
          ],
          [
            "El provider necesita exponer el dato que querés compartir",
            "Podés usar un string simple como en el contexto inicial",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige un consumo de contexto",
        description:
          "Repará el hook usado para leer el contexto dentro del componente.",
        starterCode: `import { createContext, useState } from 'react';

const LanguageContext = createContext('es');

function LanguageLabel() {
  const language = useState(LanguageContext);
  return <span>{language}</span>;
}`,
        evaluationRubric: rubric(
          [
            "Reemplaza useState por useContext",
            "Pasa LanguageContext al hook correcto",
            "Mantiene el componente como consumidor de contexto",
          ],
          [
            "Acá no querés crear estado nuevo, querés leer un valor compartido",
            "El hook correcto recibe el contexto como argumento",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea contexto desde cero",
        description:
          "Implementá un contexto de usuario con provider y un componente hijo que consuma el nombre usando useContext.",
        starterCode: `import { createContext, useContext } from 'react';

const UserContext = createContext('Invitado');

function UserName() {
  const userName = useContext(UserContext);
  return <strong>{userName}</strong>;
}

function App() {
  return (
    <UserContext.Provider value="Mario">
      <UserName />
    </UserContext.Provider>
  );
}`,
        evaluationRubric: rubric(
          [
            "Declara un contexto con createContext",
            "Usa un provider para compartir el valor",
            "Consume ese valor con useContext en un hijo",
          ],
          [
            "Pensá en dos capas: quién provee y quién consume",
            "El hook useContext necesita el objeto contexto, no un string",
          ]
        ),
      },
    ],
  },
  {
    slug: "custom-hooks",
    title: "Custom Hooks",
    order: 9,
    theory: `<h2>Reutilizar lógica, no copiar pegotes</h2>
<p>Un custom hook es una función que encapsula lógica reutilizable basada en hooks de React. Sirve cuando varios componentes comparten comportamiento, por ejemplo leer el tamaño de la ventana, manejar un toggle o centralizar una consulta. En lugar de duplicar <code>useState</code> y <code>useEffect</code> en todos lados, movés esa lógica a una función propia que empieza con <code>use</code>.</p>
<p>El nombre importa porque React usa esa convención para aplicar las reglas de hooks. Pero lo más importante es el concepto: un custom hook no renderiza UI, encapsula comportamiento y devuelve datos o funciones para que otro componente los use. Es una herramienta de composición. Si un componente mezcla demasiada lógica repetida, probablemente te está pidiendo un hook propio.</p>
<pre><code>import { useState } from 'react';

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  function toggle() {
    setValue((current) =&gt; !current);
  }

  return { value, toggle };
}</code></pre>
<p>Los custom hooks son una forma elegante de extraer comportamiento sin dejar de pensar en composición.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa un custom hook",
        description:
          "Completá el retorno del hook para exponer el valor actual y la función toggle.",
        starterCode: `import { useState } from 'react';

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  function toggle() {
    setValue((current) => !current);
  }

  return ___;
}`,
        evaluationRubric: rubric(
          [
            "Devuelve el estado y la función toggle",
            "Mantiene una API clara para quien consuma el hook",
            "El hook sigue empezando con use y encapsulando lógica reutilizable",
          ],
          [
            "Pensá qué necesitaría un componente consumidor",
            "Podés devolver un objeto o una tupla, pero debe incluir value y toggle",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige la lógica del hook",
        description:
          "Repará la actualización para que el custom hook alterne correctamente el booleano actual.",
        starterCode: `import { useState } from 'react';

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  function toggle() {
    setValue(true);
  }

  return { value, toggle };
}`,
        evaluationRubric: rubric(
          [
            "Reemplaza la asignación fija por una inversión del valor actual",
            "Mantiene el hook reusable y coherente con su nombre",
            "La actualización funciona en llamadas repetidas",
          ],
          [
            "Toggle implica alternar, no fijar siempre el mismo valor",
            "La forma con callback evita depender de un valor viejo",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea un custom hook desde cero",
        description:
          "Implementá un hook useCounter que exponga count, increment y reset para reutilizar lógica de contador.",
        starterCode: `import { useState } from 'react';

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  function increment() {
    setCount((current) => current + 1);
  }

  function reset() {
    setCount(initialValue);
  }

  return { count, increment, reset };
}`,
        evaluationRubric: rubric(
          [
            "Usa useState dentro de un custom hook",
            "Expone datos y funciones reutilizables",
            "Mantiene una API simple para componentes consumidores",
          ],
          [
            "No renderices JSX dentro del hook",
            "Pensá en qué comportamientos querrías reutilizar en varios componentes",
          ]
        ),
      },
    ],
  },
  {
    slug: "usereducer",
    title: "useReducer para Estado Complejo",
    order: 10,
    theory: `<h2>Cuando un estado ya no entra cómodo en useState</h2>
<p><code>useReducer</code> sirve cuando el estado tiene varias transiciones relacionadas o cuando querés centralizar la lógica de actualización en un solo lugar. En vez de llamar setters dispersos, definís un reducer que recibe el estado actual y una acción, y devuelve el nuevo estado. Es un patrón muy útil cuando hay múltiples eventos que transforman el mismo dato de formas distintas.</p>
<p>Conceptualmente, un reducer te obliga a pensar mejor las transiciones posibles. Eso mejora mantenibilidad y hace más predecible la lógica. No es que <code>useReducer</code> sea "más avanzado porque sí". Es útil cuando el modelo mental de acciones y cambios explícitos aporta claridad. Si solo tenés un booleano, probablemente useState alcanza. Si tenés varios caminos y reglas, el reducer empieza a brillar.</p>
<pre><code>import { useReducer } from 'react';

type CounterAction =
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'reset' };

function reducer(state: number, action: CounterAction): number {
  switch (action.type) {
    case 'increment':
      return state + 1;
    case 'decrement':
      return state - 1;
    case 'reset':
      return 0;
  }
}</code></pre>
<p>useReducer ordena el caos cuando el estado ya tiene demasiadas formas de cambiar.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa el reducer",
        description:
          "Completá el case faltante para que la acción increment sume uno al estado actual.",
        starterCode: `type CounterAction = { type: 'increment' } | { type: 'reset' };

function reducer(state: number, action: CounterAction): number {
  switch (action.type) {
    case 'increment':
      return ___;
    case 'reset':
      return 0;
    default:
      return state;
  }
}`,
        evaluationRubric: rubric(
          [
            "Incrementa el estado actual en uno",
            "Mantiene la firma pura del reducer",
            "Respeta la lógica declarada por la acción increment",
          ],
          [
            "El reducer recibe el estado actual como primer argumento",
            "La acción no muta nada: devuelve un nuevo valor",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige una acción del reducer",
        description:
          "Repará el dispatch para usar una acción que exista realmente en el reducer.",
        starterCode: `import { useReducer } from 'react';

function reducer(state: number, action: { type: 'increment' | 'reset' }) {
  switch (action.type) {
    case 'increment':
      return state + 1;
    case 'reset':
      return 0;
    default:
      return state;
  }
}

function Counter() {
  const [count, dispatch] = useReducer(reducer, 0);

  return <button onClick={() => dispatch({ type: 'increase' })}>{count}</button>;
}`,
        evaluationRubric: rubric(
          [
            "Reemplaza la acción inexistente por increment",
            "Mantiene coherencia entre dispatch y reducer",
            "El botón sigue incrementando el estado al hacer click",
          ],
          [
            "Compará el type usado en dispatch con los cases del reducer",
            "El error no está en useReducer sino en el nombre de la acción",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Implementa un reducer desde cero",
        description:
          "Escribí un reducer para manejar un contador con acciones increment, decrement y reset, y conectalo con useReducer en un componente.",
        starterCode: `import { useReducer } from 'react';

type CounterAction =
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'reset' };

function reducer(state: number, action: CounterAction): number {
  switch (action.type) {
    case 'increment':
      return state + 1;
    case 'decrement':
      return state - 1;
    case 'reset':
      return 0;
    default:
      return state;
  }
}

function Counter() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <section>
      <p>{count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </section>
  );
}`,
        evaluationRubric: rubric(
          [
            "Define acciones claras para cada transición",
            "Implementa un reducer puro compatible con esas acciones",
            "Conecta el reducer al componente mediante useReducer",
          ],
          [
            "Pensá primero el conjunto cerrado de acciones posibles",
            "El reducer decide el nuevo estado a partir de action.type",
          ]
        ),
      },
    ],
  },
  {
    slug: "memo-usecallback",
    title: "Optimización con React.memo y useCallback",
    order: 11,
    theory: `<h2>Optimizar con criterio, no por reflejo</h2>
<p><code>React.memo</code> evita rerenders de un componente cuando sus props no cambiaron. <code>useCallback</code> memoriza una función para conservar la misma referencia entre renders mientras sus dependencias sigan iguales. Juntas pueden ayudar en situaciones donde el costo de rerender o el cambio de referencias genera trabajo innecesario.</p>
<p>PERO OJO: no todo componente necesita memoización. Si memorizás todo por ansiedad, agregás complejidad sin resolver un problema real. La pregunta correcta es: ¿hay un cuello de botella, props estables y rerenders evitables que importen? Si la respuesta es no, probablemente no necesites optimizar nada todavía. Primero claridad, después performance medida.</p>
<pre><code>import { memo, useCallback, useState } from 'react';

const CounterButton = memo(function CounterButton({ onClick }: { onClick: () =&gt; void }) {
  return &lt;button onClick={onClick}&gt;Incrementar&lt;/button&gt;;
});

function CounterPage() {
  const [count, setCount] = useState(0);
  const handleIncrement = useCallback(() =&gt; {
    setCount((current) =&gt; current + 1);
  }, []);

  return &lt;CounterButton onClick={handleIncrement} /&gt;;
}</code></pre>
<p>Optimizar en React no es poner hooks caros por todos lados. Es entender cuándo una referencia estable realmente aporta valor.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa la memoización",
        description:
          "Completá el wrapper para exportar un componente memorizado con React.memo.",
        starterCode: `import { memo } from 'react';

const UserCard = ___(function UserCard({ name }: { name: string }) {
  return <p>{name}</p>;
});`,
        evaluationRubric: rubric(
          [
            "Usa memo para envolver el componente",
            "Mantiene la firma del componente funcional",
            "Aplica la optimización solo al componente presentado",
          ],
          [
            "La utilidad viene importada arriba",
            "El objetivo es evitar rerenders si las props siguen iguales",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige dependencias de useCallback",
        description:
          "Repará el callback para que use la versión más segura de actualización de estado y no dependa de count.",
        starterCode: `import { useCallback, useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrement = useCallback(() => {
    setCount(count + 1);
  }, []);

  return <button onClick={handleIncrement}>{count}</button>;
}`,
        evaluationRubric: rubric(
          [
            "Evita el cierre obsoleto usando el updater function de setCount",
            "Mantiene useCallback con dependencias coherentes",
            "El botón sigue incrementando correctamente el contador",
          ],
          [
            "Con array vacío, el callback no vuelve a capturar count",
            "La forma setCount((current) => current + 1) resuelve ese problema",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Optimiza un componente desde cero",
        description:
          "Implementá un botón hijo memorizado con React.memo y pasale un callback estable creado con useCallback desde el padre.",
        starterCode: `import { memo, useCallback, useState } from 'react';

const IncrementButton = memo(function IncrementButton({ onClick }: { onClick: () => void }) {
  return <button onClick={onClick}>Incrementar</button>;
});

function CounterPage() {
  const [count, setCount] = useState(0);

  const handleIncrement = useCallback(() => {
    setCount((current) => current + 1);
  }, []);

  return (
    <section>
      <p>{count}</p>
      <IncrementButton onClick={handleIncrement} />
    </section>
  );
}`,
        evaluationRubric: rubric(
          [
            "Usa React.memo en un componente hijo",
            "Crea un callback estable con useCallback en el padre",
            "Explica con el código una optimización razonable y no exagerada",
          ],
          [
            "La estabilidad de la referencia importa cuando el hijo memorizado recibe funciones",
            "No hace falta optimizar toda la pantalla: solo el ejemplo necesario",
          ]
        ),
      },
    ],
  },
  {
    slug: "react-router",
    title: "Navegación con React Router",
    order: 12,
    theory: `<h2>Pantallas distintas, una sola aplicación</h2>
<p>En una SPA, cambiar de pantalla no implica recargar todo el documento. React Router resuelve esa navegación del lado del cliente mediante rutas declarativas. Definís qué componente corresponde a cada path y la librería renderiza la coincidencia adecuada. Eso te permite tener navegación fluida, layouts compartidos y una experiencia más cercana a una aplicación nativa.</p>
<p>Además de rutas básicas, React Router permite leer parámetros dinámicos con <code>useParams</code>, navegar programáticamente con <code>useNavigate</code> y crear enlaces con <code>Link</code>. Conceptualmente, una ruta es otra forma de estado de la app: la URL también describe qué debería verse. Cuando entendés eso, la navegación deja de ser magia negra y pasa a ser arquitectura de interfaz.</p>
<pre><code>import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

function App() {
  return (
    &lt;BrowserRouter&gt;
      &lt;nav&gt;
        &lt;Link to='/'&gt;Inicio&lt;/Link&gt;
        &lt;Link to='/profile/1'&gt;Perfil&lt;/Link&gt;
      &lt;/nav&gt;
      &lt;Routes&gt;
        &lt;Route path='/' element={&lt;h1&gt;Home&lt;/h1&gt;} /&gt;
        &lt;Route path='/profile/:id' element={&lt;h1&gt;Profile&lt;/h1&gt;} /&gt;
      &lt;/Routes&gt;
    &lt;/BrowserRouter&gt;
  );
}</code></pre>
<p>La URL también cuenta una historia sobre el estado de la app. React Router te da herramientas para escribir esa historia con claridad.</p>`,
    exercises: [
      {
        type: "COMPLETE_PARTIAL",
        order: 1,
        title: "Completa las rutas",
        description:
          "Completá la definición de Route para renderizar el componente Profile en /profile.",
        starterCode: `import { BrowserRouter, Route, Routes } from 'react-router-dom';

function Home() {
  return <h1>Home</h1>;
}

function Profile() {
  return <h1>Profile</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        ___
      </Routes>
    </BrowserRouter>
  );
}`,
        evaluationRubric: rubric(
          [
            "Declara una Route válida para /profile",
            "Usa element con el componente Profile",
            "Mantiene la estructura general con BrowserRouter y Routes",
          ],
          [
            "Pensá en cómo se definió la ruta de Home",
            "La API de Route necesita path y element",
          ]
        ),
      },
      {
        type: "DEBUG_CODE",
        order: 2,
        title: "Corrige params y enlaces",
        description:
          "Repará el código para usar Link y useParams con la API correcta de React Router.",
        starterCode: `import { Link, useParams } from 'react-router-dom';

function ProfileLink() {
  return <Link href="/profile/42">Ir al perfil</Link>;
}

function ProfilePage() {
  const { userId } = useParams();
  return <p>{userId}</p>;
}`,
        evaluationRubric: rubric(
          [
            "Reemplaza href por to en Link",
            "Alinea el nombre del parámetro con una ruta tipo /profile/:id",
            "Mantiene el uso correcto de useParams para leer segmentos dinámicos",
          ],
          [
            "Link no usa la misma prop que un anchor HTML común",
            "Pensá cómo se llamaría el parámetro si la ruta fuera /profile/:id",
          ]
        ),
      },
      {
        type: "BUILD_FROM_SCRATCH",
        order: 3,
        title: "Crea navegación desde cero",
        description:
          "Implementá un ejemplo con BrowserRouter, Links para navegar, una ruta dinámica con params y un botón que use useNavigate para volver al inicio.",
        starterCode: `import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useNavigate,
  useParams,
} from 'react-router-dom';

function Home() {
  return <h1>Inicio</h1>;
}

function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <section>
      <h1>Perfil {id}</h1>
      <button onClick={() => navigate('/')}>Volver</button>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/profile/42">Perfil 42</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile/:id" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}`,
        evaluationRubric: rubric(
          [
            "Usa BrowserRouter para envolver la aplicación",
            "Declara rutas básicas y dinámicas con Route",
            "Incluye navegación declarativa con Link y programática con useNavigate",
          ],
          [
            "Necesitás una ruta con un segmento dinámico como :id",
            "useParams lee datos de la URL y useNavigate permite cambiarla por código",
          ]
        ),
      },
    ],
  },
];

export async function seedReact(): Promise<void> {
  await prisma.module.create({
    data: {
      slug: "react-fundamentals",
      title: "React Fundamentals",
      order: 8,
      color: "#61dafb",
      lessons: {
        create: lessons.map((lesson) => ({
          slug: lesson.slug,
          title: lesson.title,
          order: lesson.order,
          theory: lesson.theory,
          exercises: {
            create: lesson.exercises,
          },
        })),
      },
    },
  });
}
