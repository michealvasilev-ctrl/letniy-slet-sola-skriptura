import { Heart, Users } from "lucide-react";

export function Blessing() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 gradient-hero-warm pattern-leaves" />
      <div className="relative z-10 max-w-4xl mx-auto text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="inline-flex rounded-full bg-primary/10 p-4 text-primary mb-8">
          <Heart className="h-8 w-8" />
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Благословение
        </h2>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-6 leading-relaxed">
          Пусть Господь благословит вас и сохранит вас в этом летнем слёте. Да
          наполнит Он ваши сердца радостью общения, миром и любовью. Пусть
          каждый день, проведённый в горах Адыгеи, станет временем особой
          близости с Богом и братьями во Христе.
        </p>

        <div className="mt-12 mx-auto max-w-2xl rounded-xl border bg-card/80 backdrop-blur-sm p-8">
          <p className="text-lg italic text-foreground/90 leading-relaxed">
            &laquo;Да благословит тебя Господь и сохранит тебя! Да призрит на
            тебя Господь светлым лицом Своим и помилует тебя! Да обратит Господь
            лицо Своё на тебя и даст тебе мир!&raquo;
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            &mdash; Числа 6:24&ndash;26
          </p>
        </div>

        <div className="mt-12 space-y-4">
          <div className="inline-flex items-center gap-2 text-primary">
            <Users className="h-5 w-5" />
          </div>
          <p className="text-lg text-foreground font-medium">
            Приглашайте своих близких и друзей!
          </p>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Поделитесь этой страницей с теми, кому может быть близка атмосфера
            братского общения, изучения Библии и единения с природой. Вместе
            &mdash; теплее и радостнее!
          </p>
        </div>

        <div className="mt-16 flex items-center justify-center gap-3">
          <div className="h-px w-12 bg-primary/20" />
          <div className="h-2 w-2 rounded-full bg-primary/40" />
          <div className="h-px w-12 bg-primary/20" />
        </div>

        <p className="mt-6 text-sm text-muted-foreground/60">
          Летний слёт &laquo;Сола Скриптура&raquo; &bull; 6&ndash;12 июля 2026
        </p>
      </div>
    </section>
  );
}
