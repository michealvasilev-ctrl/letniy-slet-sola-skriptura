import { ProgrammaDnya } from "@/components/programma-dnya";
import { Speakers } from "@/components/speakers";
import { Conditions } from "@/components/conditions";
import { Registration } from "@/components/registration";
import { Blessing } from "@/components/blessing";
import {
  MapPin,
  Calendar,
  ArrowDown,
  ExternalLink,
  BookOpen,
  Users,
  HeartHandshake,
  Mountain,
  HeartPulse,
  Music,
  Heart,
  Sunrise,
} from "lucide-react";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/assets/mountain-hero-lg.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-8 lg:px-16 py-20 w-full">
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-white/70">
            Летний слёт библейских христиан
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white mt-4 leading-tight">
            Летний слёт
            <br />
            <span className="text-white">&laquo;Сола Скриптура&raquo;</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 mt-6 max-w-xl leading-relaxed">
            Приглашаем провести незабываемую неделю в горах Адыгеи &mdash; время
            единения с природой, духовного роста и братского общения
          </p>
          <div className="mt-10 space-y-3 text-white/70 text-sm sm:text-base">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 shrink-0 text-white/50" />
              <span>6&ndash;12 июля 2026</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-white/50" />
              <span>ст-ца Даховская, Майкоп</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-white/50" />
              <span>44.214304, 40.250455</span>
            </div>
          </div>
          <a
            href="https://yandex.ru/maps/?pt=40.250455,44.214304&z=15&l=map"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 text-white/60 hover:text-white transition-colors text-sm underline underline-offset-4 decoration-white/20 hover:decoration-white/60"
          >
            Открыть на Яндекс.Картах
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <div className="mt-12 animate-bounce">
            <ArrowDown className="h-6 w-6 text-white/40 mx-auto" />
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

      <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-center">
            Что вас ждёт
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-center mt-4 leading-relaxed">
            Каждый день слёта наполнен событиями, которые помогают укрепить
            веру, найти друзей и отдохнуть душой
          </p>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="card-hover group rounded-xl border bg-card p-6 flex flex-col items-start gap-4"
              >
                <div className="rounded-lg bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <benefit.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProgrammaDnya />

      <Speakers />

      <Conditions />

      <Registration />

      <Blessing />
    </>
  );
}

const benefits = [
  {
    icon: BookOpen,
    title: "Библейские уроки",
    description:
      "Ежедневные занятия с преподавателями из разных городов — глубокое изучение Писания в формате лекций и обсуждений.",
  },
  {
    icon: Users,
    title: "Общение и знакомства",
    description:
      "Тёплая атмосфера братского общения, новые друзья из разных городов и церквей, настольные игры и вечерние беседы у костра.",
  },
  {
    icon: HeartHandshake,
    title: "Молитвенное единство",
    description:
      "Совместные молитвы, молитвенные группы и личное время перед Богом — возможность поддержать друг друга в вере.",
  },
  {
    icon: Mountain,
    title: "Природа и активный отдых",
    description:
      "Восхождение на Лаго-Наки, прогулки по горам, водопады Руфабго и горячие источники — для любителей активного отдыха.",
  },
  {
    icon: HeartPulse,
    title: "Служение здоровья",
    description:
      "Медицинская помощь и консультации, забота о физическом благополучии участников на протяжении всего слёта.",
  },
  {
    icon: Music,
    title: "Прославление",
    description:
      "Живое музыкальное прославление под гитару, пение а капелла и общие вечера хвалы — душевное и радостное время.",
  },
  {
    icon: Heart,
    title: "Семейная атмосфера",
    description:
      "Слёт проходит как одна большая семья — здесь рады и взрослым, и детям. Для детей до 7 лет участие бесплатно.",
  },
  {
    icon: Sunrise,
    title: "Тихое время с Богом",
    description:
      "Утренние и вечерние часы для личной молитвы, размышлений над Библией и единения с Богом на лоне природы.",
  },
];
