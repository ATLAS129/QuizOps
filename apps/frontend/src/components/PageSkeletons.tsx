import { Skeleton } from "./Skeleton";

export const ExplorePageSkeleton = () => (
  <main
    aria-busy="true"
    aria-label="Loading quizzes"
    className="mx-auto w-full max-w-5xl space-y-6 py-6 text-left"
  >
    <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Skeleton className="h-9 w-52 sm:h-10" />
      <Skeleton className="h-11 w-full sm:w-28" />
    </header>

    <section className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <Skeleton className="h-11 w-full flex-1" />
      <Skeleton className="h-11 w-full sm:w-44" />
    </section>

    <section>
      <div className="mb-3 flex min-h-11 items-center">
        <Skeleton className="h-4 w-20" />
      </div>
      <ul className="overflow-hidden rounded-md border border-bg-surface-hover bg-bg-surface">
        {Array.from({ length: 5 }).map((_, index) => (
          <li
            key={index}
            className="flex flex-col gap-3 border-b border-bg-surface-hover px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5"
          >
            <div className="min-w-0 flex-1 space-y-2.5">
              <Skeleton className="h-5 w-3/4 max-w-md" />
              <div className="flex items-center gap-2">
                <Skeleton className="size-6 shrink-0 rounded-full" />
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-3.5 w-20" />
              </div>
            </div>
            <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end sm:gap-5">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-11 w-24" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  </main>
);

export const MyDecksPageSkeleton = () => (
  <div
    aria-busy="true"
    aria-label="Loading decks"
    className="flex flex-col gap-4"
  >
    <div className="rounded-3xl border border-border-color bg-bg-surface p-5 sm:p-8">
      <div className="flex flex-col items-center justify-center gap-2">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-11 w-48 rounded-xl sm:h-12 sm:w-64" />
      </div>
    </div>

    <div className="flex flex-col gap-3">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="rounded-3xl border border-border-color bg-bg-surface p-4 sm:p-6"
        >
          <div className="mb-4 flex flex-col items-center gap-2 sm:items-start">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-6 w-2/3 max-w-sm" />
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <Skeleton className="h-8 w-20 rounded-full" />
              <Skeleton className="h-8 w-28 rounded-full" />
            </div>
            <div className="grid grid-cols-[1fr_auto_auto] gap-2 sm:flex">
              <Skeleton className="h-11 w-full sm:w-28" />
              <Skeleton className="h-11 w-24 sm:w-28" />
              <Skeleton className="size-11" />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const ProfilePageSkeleton = () => (
  <div
    aria-busy="true"
    aria-label="Loading profile"
    className="mx-auto flex w-full max-w-6xl flex-col gap-5"
  >
    <section className="relative overflow-hidden rounded-lg border border-border-color bg-bg-surface">
      <div className="flex flex-col items-center gap-5 rounded-md bg-bg-surface p-5 md:p-8">
        <div className="flex min-w-0 flex-col items-center gap-4 text-center md:flex-row md:justify-center">
          <Skeleton className="size-16 shrink-0 rounded-full sm:size-20" />
          <div className="flex flex-col items-center gap-2 md:items-start">
            <Skeleton className="h-3.5 w-16" />
            <Skeleton className="h-7 w-44" />
            <Skeleton className="h-4 w-52" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Skeleton className="h-9 w-28 rounded-full" />
          <Skeleton className="h-11 w-28 rounded-full" />
        </div>
      </div>
    </section>

    <section className="rounded-lg border border-border-color bg-bg-surface p-4 sm:p-6">
      <div className="mb-5 flex flex-col gap-3 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <div className="flex flex-1 flex-col items-center gap-2 md:items-start">
          <Skeleton className="h-6 w-36" />
          <Skeleton className="h-4 w-28" />
        </div>
        <Skeleton className="h-11 w-28 self-center rounded-full md:self-auto" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="flex min-w-0 flex-col items-center justify-center gap-3 rounded-3xl border border-border-color bg-bg-background/80 p-4 sm:p-5"
          >
            <div className="flex w-full items-center justify-between gap-2">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-4 w-14" />
            </div>

            <div className="flex w-full flex-col items-center gap-2 py-2">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-28" />
            </div>

            <Skeleton className="mt-auto h-11 w-full" />
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const DeckPageSkeleton = () => (
  <div
    aria-busy="true"
    aria-label="Loading deck"
    className="flex flex-col gap-5 pb-8 text-left"
  >
    <section className="relative overflow-hidden rounded-3xl border border-border-color bg-bg-surface p-5 sm:p-8">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 flex-1">
          <Skeleton className="mb-4 h-3.5 w-24" />
          <Skeleton className="h-9 w-3/4 max-w-xl sm:h-10" />
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Skeleton className="h-8 w-20 rounded-full" />
            <Skeleton className="h-8 w-32 rounded-full" />
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Skeleton className="h-12 w-full rounded-xl sm:w-36" />
          <Skeleton className="h-12 w-full rounded-xl sm:w-52" />
        </div>
      </div>
    </section>

    <section className="rounded-3xl border border-border-color bg-bg-surface p-5 sm:p-7">
      <div className="flex flex-col gap-2 border-b border-border-color pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-24" />
          <Skeleton className="h-7 w-48" />
        </div>
        <Skeleton className="h-4 w-20" />
      </div>

      <div className="grid gap-3 py-5 sm:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="rounded-2xl bg-bg-background p-4">
            <div className="mb-4 flex items-center justify-between">
              <Skeleton className="size-9 rounded-xl" />
              <Skeleton className="h-7 w-14" />
            </div>
            <Skeleton className="h-3.5 w-20" />
            <Skeleton className="mt-2 h-5 w-16" />
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border-color bg-bg-background/60 p-4">
        <div className="mb-2 flex items-center justify-between">
          <Skeleton className="h-3.5 w-24" />
          <Skeleton className="h-3.5 w-10" />
        </div>
        <Skeleton className="h-2 w-full rounded-full" />
      </div>
    </section>

    <section className="rounded-3xl border border-border-color bg-bg-surface p-5 sm:p-7">
      <div className="mb-5 flex items-end justify-between border-b border-border-color pb-5">
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-16" />
          <Skeleton className="h-7 w-40" />
        </div>
        <Skeleton className="h-4 w-20" />
      </div>

      <div className="flex flex-col gap-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 rounded-2xl border border-border-color bg-bg-background/60 p-4 sm:flex-row sm:items-center"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <Skeleton className="size-10 shrink-0 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3.5 w-28" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-5 border-t border-border-color pt-3 sm:min-w-72 sm:border-t-0 sm:pt-0">
              <div className="space-y-1.5">
                <Skeleton className="h-3 w-10" />
                <Skeleton className="h-4 w-12" />
              </div>
              <div className="space-y-1.5">
                <Skeleton className="h-3 w-12" />
                <Skeleton className="h-4 w-10" />
              </div>
              <div className="space-y-1.5">
                <Skeleton className="h-3 w-12" />
                <Skeleton className="h-4 w-12" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const QuizPageSkeleton = () => (
  <main
    aria-busy="true"
    aria-label="Loading quiz"
    className="mx-auto flex min-h-[calc(100svh-3.5rem)] w-full max-w-3xl flex-col gap-4 px-4 pb-8 pt-2 text-left sm:px-0 sm:pt-0"
  >
    <header className="flex items-center justify-between gap-4 px-1 py-1">
      <Skeleton className="h-11 w-24" />
      <Skeleton className="h-11 w-20" />
    </header>

    <section className="rounded-3xl border border-border-color bg-bg-surface p-4 sm:p-8">
      <div className="flex items-center justify-between gap-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-28" />
      </div>
      <Skeleton className="mt-3 h-1.5 w-full rounded-full" />
      <div className="mt-6 space-y-3 sm:mt-8">
        <Skeleton className="h-8 w-5/6 sm:h-10" />
        <Skeleton className="h-8 w-2/3 sm:h-10" />
      </div>
    </section>

    <section className="grid gap-3 sm:grid-cols-2">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="flex min-h-20 items-center gap-3 rounded-2xl border border-border-color bg-bg-surface p-4 sm:min-h-24 sm:gap-4 sm:p-5"
        >
          <Skeleton className="size-9 shrink-0 rounded-xl" />
          <Skeleton className="h-5 w-3/4" />
        </div>
      ))}
    </section>
  </main>
);
