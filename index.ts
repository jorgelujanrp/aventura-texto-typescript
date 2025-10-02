type Lugar = {
  id: number;
  nombre: string;
  tipo: string;
  peligro: number;
};

type Personaje = {
  id: number;
  nombre: string;
  fuerza: number;
  aliado: boolean;
};

type Objeto = {
  id: number;
  nombre: string;
  poder: number;
  categoria: string;
};

const lugares: Lugar[] = [
  { id: 1, nombre: "Bosque Misterioso", tipo: "bosque", peligro: 2 },
  { id: 2, nombre: "Cueva Oscura", tipo: "cueva", peligro: 5 },
  { id: 3, nombre: "Castillo Abandonado", tipo: "castillo", peligro: 4 }
];

const personajes: Personaje[] = [
  { id: 1, nombre: "Guardián", fuerza: 8, aliado: false },
  { id: 2, nombre: "Sabio", fuerza: 2, aliado: true },
  { id: 3, nombre: "Bandido", fuerza: 6, aliado: false }
];

const objetos: Objeto[] = [
  { id: 1, nombre: "Espada", poder: 5, categoria: "arma" },
  { id: 2, nombre: "Antorcha", poder: 1, categoria: "herramienta" },
  { id: 3, nombre: "Amuleto", poder: 3, categoria: "mágico" },
  { id: 4, nombre: "Escudo", poder: 4, categoria: "arma" }
];

const listarLugares = (): void => {
  lugares.forEach((lugar: Lugar) => {
    console.log(`Lugar: ${lugar.nombre} (Peligro: ${lugar.peligro})`);
  });
};

const buscarPersonaje = (nombre: string): void => {
  const encontrados: Personaje[] = personajes.filter((p: Personaje) => p.nombre === nombre);

  if (encontrados.length > 0) {
    encontrados.forEach((p: Personaje) => {
      console.log(
        `Personaje: ${p.nombre} | Fuerza: ${p.fuerza} | ${p.aliado ? "Aliado" : "Enemigo"}`
      );
    });
  } else {
    console.log(`No se encontró al personaje con nombre "${nombre}".`);
  }
};

const inventarioConFrases = (): string[] => {
  return objetos.map((obj: Objeto) => {
    return `${obj.nombre} (+${obj.poder} poder, categoría: ${obj.categoria})`;
  });
};

const agruparObjetosPorCategoria = (): Record<string, number> => {
  return objetos.reduce((acumulador: Record<string, number>, obj: Objeto) => {
    if (acumulador[obj.categoria]) {
      acumulador[obj.categoria] += obj.poder;
    } else {
      acumulador[obj.categoria] = obj.poder;
    }
    return acumulador;
  }, {});
};

const poderTotalInventario = (): number => {
  return objetos.reduce((total: number, obj: Objeto) => total + obj.poder, 0);
};

const main = (): void => {
  const opcion: number = 3;

  switch (opcion) {
    case 1:
      listarLugares();
      break;
    case 2:
      const nombreBuscado: string = "Sabio";
      buscarPersonaje(nombreBuscado);
      break;
    case 3:
      console.log(inventarioConFrases());
      break;
    case 4:
      console.log(agruparObjetosPorCategoria());
      break;
    case 5:
      console.log("Poder total:", poderTotalInventario());
      break;
    default:
      console.log("Opción no válida.");
  }
};

main();
