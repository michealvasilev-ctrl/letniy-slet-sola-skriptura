"use client";

import { User } from "lucide-react";

interface Speaker {
  name: string;
  city?: string;
  topic: string;
}

const speakers: Speaker[] = [
  {
    name: "Олег Гаврилов",
    city: "Салават",
    topic: "Пророк Исаия: видение Святого Бога",
  },
  {
    name: "Александр Булатов",
    city: "Златоуст",
    topic: "Послание к Римлянам: праведность по вере",
  },
  {
    name: "Альберт Шаяхмитов",
    city: "Челябинск",
    topic: "Евангелие от Иоанна: беседы Христа",
  },
  {
    name: "Олег Орлов",
    city: "Нижний Новгород",
    topic: "Книга Иова: путь сквозь страдания",
  },
  {
    name: "Дмитрий Хромов",
    city: "Евпатория",
    topic: "Деяния апостолов: сила Духа",
  },
  {
    name: "Олег Григорьев",
    topic: "Апокалипсис: надежда для церкви",
  },
  {
    name: "Анатолий Орлов",
    city: "Нижний Новгород",
    topic: "Псалмы: школа молитвы",
  },
];

export function Speakers() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-center">
          Спикеры и темы
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-center mt-4 leading-relaxed">
          Проповедники из разных городов поделятся словом на утренних и вечерних
          библейских уроках
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {speakers.map((speaker) => (
            <div
              key={speaker.name}
              className="card-hover group rounded-xl border bg-card p-6 flex flex-col items-center text-center gap-4"
            >
              <div className="rounded-full bg-primary/10 p-4 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <User className="h-7 w-7" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {speaker.name}
                </h3>
                {speaker.city && (
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {speaker.city}
                  </p>
                )}
              </div>
              <div className="w-full pt-2 border-t border-border/50">
                <p className="text-sm text-foreground/80 leading-relaxed italic">
                  &laquo;{speaker.topic}&raquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
