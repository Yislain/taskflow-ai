import { NextResponse } from 'next/server';

const tasks = [
  { id: 1, title: 'Aprender Next.js con IA', completed: false },
  { id: 2, title: 'Escribir pruebas unitarias con Vitest', completed: true },
  { id: 3, title: 'Construir UI con Tailwind CSS', completed: false },
];

export async function GET() {
  return NextResponse.json(tasks);
}
