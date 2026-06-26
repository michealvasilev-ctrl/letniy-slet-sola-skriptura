import { MapPin, Calendar, ArrowDown } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden gradient-hero-forest">
        <div className="absolute inset-0 pattern-leaves opacity-20" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center text-primary-foreground space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="text-sm font-medium tracking-[0.2em] uppercase opacity-80">
            Летний слёт библейских христиан
          </p>
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl leading-tight">
            Сола Скриптура
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/80 max-w-xl mx-auto">
            Время единения с природой, духовного роста и братского общения
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm sm:text-base text-primary-foreground/70">
            <span className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              6–12 июля 2026
            </span>
            <span className="hidden sm:block">•</span>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              ст-ца Даховская, Майкоп
            </span>
          </div>
          <div className="pt-4 animate-bounce">
            <ArrowDown className="h-6 w-6 mx-auto opacity-60" />
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Добро пожаловать на слёт
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Каждый год мы собираемся в живописном уголке Адыгеи, чтобы вместе
            изучать Библию, молиться, прославлять Бога и укреплять братские
            отношения. Природа гор, чистый воздух и тёплая семейная атмосфера
            делают этот слёт особенным временем.
          </p>
        </div>
      </section>
    </>
  );
}
