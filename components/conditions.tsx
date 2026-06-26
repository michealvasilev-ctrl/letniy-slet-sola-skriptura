import {
  Tent,
  Home,
  Baby,
  Bath,
  Shirt,
  Backpack,
  FileText,
  HeartHandshake,
} from "lucide-react";

interface AccommodationOption {
  icon: typeof Tent;
  title: string;
  price: string;
  description: string;
  highlighted?: boolean;
}

const accommodations: AccommodationOption[] = [
  {
    icon: Tent,
    title: "Палатка",
    price: "6 000 ₽",
    description:
      "Размещение в собственной палатке на территории базы. Предусмотрены места для палаточного городка с доступом к инфраструктуре.",
  },
  {
    icon: Home,
    title: "Келья",
    price: "7 500 ₽",
    description:
      "Проживание в крытом помещении на территории базы. Удобства общего пользования, тёплое и комфортное размещение.",
    highlighted: true,
  },
  {
    icon: Baby,
    title: "Дети до 7 лет",
    price: "Бесплатно",
    description:
      "Дети до 7 лет проживают бесплатно без предоставления отдельного спального места.",
  },
];

const clothingRules = [
  "Скромная и опрятная одежда, прикрывающая плечи и колени",
  "Удобная обувь для прогулок по пересечённой местности",
  "Тёплая одежда на вечер (в горах температура может опускаться до +10°C)",
  "Головной убор от солнца",
  "Купальный костюм для сауны и водных процедур",
];

const packingList = [
  "Библия, тетрадь, ручка",
  "Палатка, спальник, пенка (для проживания в палатке)",
  "Тёплая одежда и непромокаемая куртка",
  "Удобная походная обувь",
  "Средства личной гигиены и полотенце",
  "Кружка, ложка, тарелка, нож (личный набор)",
  "Фонарик",
  "Реппелент от насекомых",
  "Аптечка (личные лекарства)",
  "Купальные принадлежности",
];

export function Conditions() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-center">
          Условия пребывания и стоимость
        </h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-center mt-4 leading-relaxed">
          Подробная информация о размещении, питании и необходимых вещах для
          комфортного пребывания на слёте
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {accommodations.map((option) => {
            const Icon = option.icon;
            return (
              <div
                key={option.title}
                className={`card-hover rounded-xl border p-6 flex flex-col items-center text-center gap-4 ${
                  option.highlighted
                    ? "border-primary/30 bg-primary/5"
                    : "bg-card border-border/50"
                }`}
              >
                <div
                  className={`rounded-full p-4 ${
                    option.highlighted
                      ? "bg-primary text-primary-foreground"
                      : "bg-primary/10 text-primary"
                  }`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {option.title}
                </h3>
                <p
                  className={`text-2xl font-bold ${
                    option.highlighted ? "text-primary" : "text-foreground"
                  }`}
                >
                  {option.price}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {option.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16">
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <Bath className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Сауна и купание
              </h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              На территории базы работает сауна. Посещение сауны организовано по
              графику:{" "}
              <span className="font-semibold text-foreground">
                чётные дни — мужчины, нечётные дни — женщины
              </span>
              . При себе необходимо иметь купальный костюм и полотенце.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-xl border border-border/50 bg-card p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <Shirt className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Правила одежды
              </h3>
            </div>
            <ul className="space-y-3">
              {clothingRules.map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-3 text-sm text-muted-foreground"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                  <span className="leading-relaxed">{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border/50 bg-card p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                <Backpack className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Что взять с собой
              </h3>
            </div>
            <ul className="space-y-3">
              {packingList.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-muted-foreground"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/50" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-border/50 bg-card p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">
              Доверенность для несовершеннолетних
            </h3>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Для несовершеннолетних участников, прибывающих без родителей,
            необходимо оформить нотариально заверенную доверенность от родителей
            (или законных представителей) на сопровождающего. Доверенность
            должна содержать: ФИО сопровождающего, срок действия и право
            принимать решения о медицинском вмешательстве в экстренных случаях.
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-primary/20 bg-primary/5 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">
              Финансовая помощь
            </h3>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Если у вас сложная финансовая ситуация, вы можете обратиться к
            организаторам для получения финансовой помощи. Мы не хотим, чтобы
            финансовые трудности стали препятствием для вашего участия в слёте.
            Обращайтесь к организаторам — вопрос будет решён конфиденциально.
          </p>
        </div>
      </div>
    </section>
  );
}
