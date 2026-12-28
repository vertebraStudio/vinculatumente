// Aligera las fotos del blog justo antes de compilar. Lo lanza Vercel (vercel.json).
//
// Las fotos se suben desde el CMS con su peso original (3-6 MB) y Vercel guarda
// 30 días cada versión publicada con todas ellas. Aquí se reducen solo en la copia
// que se publica: el repo y el CMS conservan la original.
//
// Una foto que no se pueda tratar se publica como está. Esto no debe impedir nunca
// una publicación: por eso vercel.json encadena con ";" y no con "&&".
import { readdir, rename, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const CARPETA = 'public/media/blog'; // la misma que en keystatic.config.jsx
const PESO_MAXIMO = 500_000;
const ANCHO_HORIZONTAL = 2000;
const ANCHO_VERTICAL = 1600;
const CALIDAD = 82;
const AHORRO_MINIMO = 0.15; // si baja menos, ya venía comprimida y no compensa

const mb = (bytes) => (bytes / 1e6).toFixed(2).replace('.', ',');

async function aligerar(foto) {
  const antes = (await stat(foto)).size;
  if (antes <= PESO_MAXIMO) return null;

  const nombre = path.relative(CARPETA, foto);
  try {
    const imagen = sharp(foto).autoOrient();
    const { format, autoOrient } = await imagen.metadata();
    if (format !== 'jpeg') {
      console.log(`  ${nombre}: se queda en ${mb(antes)} MB (es ${format}, solo se tratan los JPEG)`);
      return null;
    }

    const ligera = await imagen
      .resize({
        width: autoOrient.width >= autoOrient.height ? ANCHO_HORIZONTAL : ANCHO_VERTICAL,
        withoutEnlargement: true,
      })
      .jpeg({ quality: CALIDAD, mozjpeg: true })
      .toBuffer();
    if (ligera.length > antes * (1 - AHORRO_MINIMO)) return null;

    // Se escribe aparte y se cambia de golpe: si algo se corta, queda la original entera.
    await writeFile(`${foto}.tmp`, ligera);
    await rename(`${foto}.tmp`, foto);
    console.log(`  ${nombre}: ${mb(antes)} → ${mb(ligera.length)} MB`);
    return { antes, despues: ligera.length };
  } catch (error) {
    console.warn(`  ${nombre}: se queda en ${mb(antes)} MB (${error.message})`);
    return null;
  }
}

const inicio = Date.now();
const archivos = (await readdir(CARPETA, { recursive: true, withFileTypes: true }))
  .filter((entrada) => entrada.isFile())
  .map((entrada) => path.join(entrada.parentPath, entrada.name));

const aligeradas = (await Promise.all(archivos.map(aligerar))).filter(Boolean);
const suma = (campo) => mb(aligeradas.reduce((total, foto) => total + foto[campo], 0));
console.log(
  aligeradas.length
    ? `Fotos del blog aligeradas: ${aligeradas.length} de ${archivos.length}, ${suma('antes')} → ${suma('despues')} MB en ${((Date.now() - inicio) / 1000).toFixed(1)} s`
    : `Fotos del blog: ${archivos.length}, ninguna que aligerar`,
);
