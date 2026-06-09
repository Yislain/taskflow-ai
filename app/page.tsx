import TaskCard from '../components/TaskCard';

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

async function getTasks(): Promise<Task[]> {
  const res = await fetch('/api/tasks', { cache: 'no-store' });

  if (!res.ok) {
    throw new Error('Failed to load tasks');
  }

  return res.json();
}

export default async function Home() {
  const tasks = await getTasks();

  return (
    <div className="min-h-screen bg-zinc-50 py-12 px-4 sm:px-6 lg:px-8">
      <main className="mx-auto max-w-6xl">
        <section className="mb-10 rounded-3xl bg-white p-10 shadow-sm shadow-zinc-200 dark:bg-zinc-950 dark:shadow-none">
          <div className="mb-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
              API de tareas
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Tareas pendientes
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Esta página consume la API interna y renderiza cada tarea con un componente
              <span className="font-semibold"> TaskCard</span>.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                title={task.title}
                description={task.completed ? 'Completada' : 'Pendiente'}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
