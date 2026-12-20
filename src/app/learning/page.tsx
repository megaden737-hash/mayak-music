import type { Metadata } from "next";
import { Masthead } from "@/components/ui/Masthead";
import { Button } from "@/components/ui/Button";
import { SchoolEntry } from "@/components/learning/SchoolEntry";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Школа",
  description:
    "Школа Mayak: пробный урок 45 минут бесплатно, курсы вокала, битмейкинга, звука и разовые занятия.",
  path: "/learning",
});

export default function LearningPage() {
  return (
    <>
      <Masthead
        index="Школа"
        kicker="45 минут · бесплатно"
        title="Пробный урок"
        text="Выбери направление и оставь контакт. Познакомишься с преподавателем онлайн или в студии на Красном Октябре."
        image="/images/team/haaris.jpg"
        imageAlt="Харис, преподаватель Mayak"
        actions={
          <Button href="#trial" size="lg">
            Записаться на пробный
          </Button>
        }
      />
      <SchoolEntry />
    </>
  );
}
