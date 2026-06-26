"use client";

import { useState } from "react";
import {
  Sun,
  SunDim,
  Coffee,
  BookOpen,
  UtensilsCrossed,
  Footprints,
  Music,
  Tent,
  Flame,
  Moon,
  Mountain,
  MapPin,
  CalendarCheck,
  Heart,
  Salad,
  Church,
} from "lucide-react";
import { cn } from "@/lib/utils";

type DayId =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

interface ScheduleItem {
  time: string;
  label: string;
  icon: typeof Sun;
}

interface DaySchedule {
  id: DayId;
  label: string;
  shortLabel: string;
  special?: string;
  items: ScheduleItem[];
}

const days: DaySchedule[] = [
  {
    id: "monday",
    label: "Понедельник",
    shortLabel: "Пн",
    special: "Заезд с 12:00",
    items: [
      { time: "12:00", label: "Заезд, расселение", icon: Tent },
      { time: "13:00", label: "Обед", icon: UtensilsCrossed },
      {
        time: "14:00",
        label: "Знакомство, экскурсия по территории",
        icon: Footprints,
      },
      { time: "16:00", label: "Открытие слёта", icon: CalendarCheck },
      { time: "17:30", label: "Ужин", icon: UtensilsCrossed },
      { time: "19:00", label: "Вечернее прославление", icon: Music },
      { time: "20:30", label: "Свободное общение, костёр", icon: Flame },
      { time: "22:00", label: "Отбой", icon: Moon },
    ],
  },
  {
    id: "tuesday",
    label: "Вторник",
    shortLabel: "Вт",
    items: [
      { time: "6:30", label: "Подъём", icon: Sun },
      { time: "7:00", label: "Зарядка", icon: SunDim },
      { time: "7:30", label: "Тихое время / Утренняя молитва", icon: Coffee },
      { time: "8:00", label: "Завтрак", icon: Coffee },
      { time: "9:00", label: "Библейский урок (часть 1)", icon: BookOpen },
      { time: "10:30", label: "Перерыв", icon: Coffee },
      { time: "11:00", label: "Библейский урок (часть 2)", icon: BookOpen },
      { time: "12:30", label: "Обед", icon: UtensilsCrossed },
      {
        time: "14:00",
        label: "Свободное время, общение, спорт",
        icon: Footprints,
      },
      { time: "16:00", label: "Мастер-классы / Семинары", icon: BookOpen },
      { time: "17:30", label: "Ужин", icon: UtensilsCrossed },
      { time: "19:00", label: "Вечернее прославление", icon: Music },
      { time: "20:30", label: "Свободное общение, костёр", icon: Flame },
      { time: "22:00", label: "Отбой", icon: Moon },
    ],
  },
  {
    id: "wednesday",
    label: "Среда",
    shortLabel: "Ср",
    items: [
      { time: "6:30", label: "Подъём", icon: Sun },
      { time: "7:00", label: "Зарядка", icon: SunDim },
      { time: "7:30", label: "Тихое время / Утренняя молитва", icon: Coffee },
      { time: "8:00", label: "Завтрак", icon: Coffee },
      { time: "9:00", label: "Библейский урок (часть 1)", icon: BookOpen },
      { time: "10:30", label: "Перерыв", icon: Coffee },
      { time: "11:00", label: "Библейский урок (часть 2)", icon: BookOpen },
      { time: "12:30", label: "Обед", icon: UtensilsCrossed },
      {
        time: "14:00",
        label: "Свободное время, общение, спорт",
        icon: Footprints,
      },
      { time: "16:00", label: "Мастер-классы / Семинары", icon: BookOpen },
      { time: "17:30", label: "Ужин", icon: UtensilsCrossed },
      { time: "19:00", label: "Вечернее прославление", icon: Music },
      { time: "20:30", label: "Свободное общение, костёр", icon: Flame },
      { time: "22:00", label: "Отбой", icon: Moon },
    ],
  },
  {
    id: "thursday",
    label: "Четверг",
    shortLabel: "Чт",
    special: "Восхождение на Лаго-Наки",
    items: [
      { time: "5:30", label: "Подъём", icon: Sun },
      { time: "6:00", label: "Завтрак (ранний)", icon: Coffee },
      { time: "6:30", label: "Выезд на Лаго-Наки", icon: Mountain },
      { time: "10:00", label: "Восхождение", icon: Mountain },
      { time: "12:30", label: "Обед (на природе)", icon: Salad },
      { time: "14:00", label: "Свободное время, прогулка", icon: Footprints },
      { time: "16:00", label: "Возвращение", icon: MapPin },
      { time: "17:30", label: "Ужин", icon: UtensilsCrossed },
      { time: "19:00", label: "Вечернее прославление", icon: Music },
      { time: "20:30", label: "Свободное общение, костёр", icon: Flame },
      { time: "22:00", label: "Отбой", icon: Moon },
    ],
  },
  {
    id: "friday",
    label: "Пятница",
    shortLabel: "Пт",
    items: [
      { time: "6:30", label: "Подъём", icon: Sun },
      { time: "7:00", label: "Зарядка", icon: SunDim },
      { time: "7:30", label: "Тихое время / Утренняя молитва", icon: Coffee },
      { time: "8:00", label: "Завтрак", icon: Coffee },
      { time: "9:00", label: "Библейский урок (часть 1)", icon: BookOpen },
      { time: "10:30", label: "Перерыв", icon: Coffee },
      { time: "11:00", label: "Библейский урок (часть 2)", icon: BookOpen },
      { time: "12:30", label: "Обед", icon: UtensilsCrossed },
      {
        time: "14:00",
        label: "Свободное время, общение, спорт",
        icon: Footprints,
      },
      { time: "16:00", label: "Мастер-классы / Семинары", icon: BookOpen },
      { time: "17:30", label: "Ужин", icon: UtensilsCrossed },
      { time: "19:00", label: "Вечернее прославление", icon: Music },
      { time: "20:30", label: "Свободное общение, костёр", icon: Flame },
      { time: "22:00", label: "Отбой", icon: Moon },
    ],
  },
  {
    id: "saturday",
    label: "Суббота",
    shortLabel: "Сб",
    special: "Крещение и Вечеря",
    items: [
      { time: "6:30", label: "Подъём", icon: Sun },
      { time: "7:00", label: "Зарядка", icon: SunDim },
      { time: "7:30", label: "Утренняя молитва", icon: Coffee },
      { time: "8:00", label: "Завтрак", icon: Coffee },
      { time: "9:00", label: "Подготовка к крещению", icon: Heart },
      { time: "10:30", label: "Крещение", icon: Church },
      { time: "12:30", label: "Обед", icon: UtensilsCrossed },
      { time: "14:00", label: "Свободное время", icon: Footprints },
      { time: "16:00", label: "Вечеря Господня", icon: Church },
      { time: "17:30", label: "Ужин", icon: UtensilsCrossed },
      { time: "19:00", label: "Прощальное прославление", icon: Music },
      { time: "20:30", label: "Свободное общение, костёр", icon: Flame },
      { time: "22:00", label: "Отбой", icon: Moon },
    ],
  },
  {
    id: "sunday",
    label: "Воскресенье",
    shortLabel: "Вс",
    special: "Выезд до 9:00 — Водопады Руфабго, Горячие источники",
    items: [
      { time: "7:00", label: "Подъём, сборы", icon: Sun },
      { time: "8:00", label: "Завтрак", icon: Coffee },
      { time: "9:00", label: "Выезд", icon: MapPin },
      { time: "10:00", label: "Водопады Руфабго", icon: Mountain },
      { time: "13:00", label: "Горячие источники", icon: SunDim },
      { time: "16:00", label: "Отъезд", icon: Tent },
    ],
  },
];

export function ProgrammaDnya() {
  const [activeDay, setActiveDay] = useState<DayId>("tuesday");

  const active = days.find((d) => d.id === activeDay)!;
  const isSpecial = !!active.special;

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-center">
          Программа дня
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-center mt-4 leading-relaxed">
          Расписание слёта — от утреннего пробуждения до вечернего общения у
          костра
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {days.map((day) => {
            const isActive = day.id === activeDay;
            const isDaySpecial = !!day.special;
            return (
              <button
                key={day.id}
                onClick={() => setActiveDay(day.id)}
                className={cn(
                  "px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive
                    ? isDaySpecial
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-foreground text-background shadow-md"
                    : isDaySpecial
                      ? "bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20"
                      : "bg-card text-muted-foreground hover:bg-muted border border-border/50"
                )}
              >
                {day.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-10">
          <div
            className={cn(
              "rounded-xl border p-6 sm:p-8",
              isSpecial
                ? "border-primary/30 bg-primary/5"
                : "border-border/50 bg-card"
            )}
          >
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-xl font-semibold text-foreground">
                {active.label}
              </h3>
              {isSpecial && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 text-primary text-xs font-semibold px-3 py-1 border border-primary/20">
                  <CalendarCheck className="h-3.5 w-3.5" />
                  {active.special}
                </span>
              )}
            </div>

            <div className="relative">
              {active.items.map((item, idx) => {
                const Icon = item.icon;
                const isLast = idx === active.items.length - 1;
                const isKeyActivity =
                  item.label.includes("Библейский") ||
                  item.label.includes("Крещение") ||
                  item.label.includes("Вечеря") ||
                  item.label.includes("Восхождение") ||
                  item.label.includes("Прославление") ||
                  item.label.includes("Открытие");

                return (
                  <div key={idx} className="relative flex gap-4 pb-6 last:pb-0">
                    <div className="flex flex-col items-center">
                      <div
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2",
                          isSpecial && isKeyActivity
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card text-muted-foreground"
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      {!isLast && (
                        <div
                          className={cn(
                            "mt-1 w-0.5 flex-1",
                            isSpecial && isKeyActivity
                              ? "bg-primary/20"
                              : "bg-border"
                          )}
                        />
                      )}
                    </div>
                    <div className="min-w-0 pt-1.5">
                      <span
                        className={cn(
                          "inline-block text-xs font-semibold tracking-wider uppercase",
                          isSpecial ? "text-primary" : "text-muted-foreground"
                        )}
                      >
                        {item.time}
                      </span>
                      <p
                        className={cn(
                          "text-sm sm:text-base mt-0.5",
                          isSpecial && isKeyActivity
                            ? "font-semibold text-foreground"
                            : "text-foreground/80"
                        )}
                      >
                        {item.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
