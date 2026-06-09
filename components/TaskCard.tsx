/** const variableInutil = "no me uso"; **/
type TaskCardProps = {
  title: string;
  description?: string;
  onComplete?: () => void;
};

export default function TaskCard({ title, description, onComplete }: TaskCardProps) {
  return (
    <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-100 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">{title}</h2>
          {description ? (
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{description}</p>
          ) : null}
        </div>
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="inline-flex items-center justify-center rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2"
      >
        Completar
      </button>
    </article>
  );
}
