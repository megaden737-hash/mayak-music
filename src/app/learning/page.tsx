import type { Metadata } from "next";
import { Masthead } from "@/components/ui/Masthead";
import { Button } from "@/components/ui/Button";
import { SchoolEntry } from "@/components/learning/SchoolEntry";

export const metadata: Metadata = {
  title: "Школа",
  description:
    "Пробный урок Mayak: 45 минут бесплатно, онлайн или в студии. Вокал, битмейкинг, звук, гитара и другие направления.",
};

export default function LearningPage() {
  return (
    <>
      <Masthead
        index="Школа"
        kicker="45 минут · бесплатно"
        title="Пробный урок"
        text="Выбери направление и оставь контакт. Познакомишься с преподавателем — без курса, абонемента и цен на этой странице."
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
