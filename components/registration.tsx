import { Phone, MessageCircle, Calendar, HeartHandshake } from "lucide-react";

const organizers = [
  { name: "Роман", phone: "+7 908 516 7225" },
  { name: "Павел", phone: "+7 918 011 1707" },
  { name: "Дмитрий", phone: "+7 978 717 4046" },
];

export function Registration() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-center">
          Регистрация и контакты
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-center mt-4 leading-relaxed">
          Успейте зарегистрироваться и забронировать место на слёте
        </p>

        <div className="mt-10 flex justify-center">
          <a
            href="https://wa.me/79085167225"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-xl bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl hover:scale-105 active:scale-100"
          >
            <MessageCircle className="h-6 w-6" />
            Зарегистрироваться
          </a>
        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-muted-foreground text-sm">
          <Calendar className="h-4 w-4" />
          <span>
            Срок уведомления — до <strong>1 июля 2026</strong>
          </span>
        </div>

        <div className="mt-12">
          <h3 className="text-xl font-semibold text-foreground text-center">
            Контакты организаторов
          </h3>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {organizers.map((organizer) => (
              <a
                key={organizer.name}
                href={`tel:${organizer.phone.replace(/\s/g, "")}`}
                className="card-hover group rounded-xl border bg-card p-5 flex flex-col items-center gap-3 text-center transition-all hover:border-primary/50"
              >
                <div className="rounded-full bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Phone className="h-5 w-5" />
                </div>
                <span className="text-lg font-semibold text-foreground">
                  {organizer.name}
                </span>
                <span className="text-base text-muted-foreground">
                  {organizer.phone}
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-xl border bg-card p-8 text-center space-y-4">
          <div className="inline-flex rounded-full bg-primary/10 p-3 text-primary">
            <HeartHandshake className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-semibold text-foreground">
            Помощь в служении
          </h3>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Если вы чувствуете желание помочь в организации слёта — будь то
            музыкальное служение, работа с детьми, помощь на кухне или
            административные вопросы — свяжитесь с организаторами. Любая помощь
            важна и ценна!
          </p>
        </div>
      </div>
    </section>
  );
}
