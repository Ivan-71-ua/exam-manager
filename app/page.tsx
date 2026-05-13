import Link from "next/link";
import ExamList from "@/components/ExamList";
import { prisma } from "@/lib/prisma";

export default async function Home() {
    const exams = await prisma.exam.findMany({
        orderBy: {
            examDate: "asc",
        },
    });

    const preparedExams = exams.map((exam) => ({
        id: exam.id,
        subject: exam.subject,
        teacher: exam.teacher,
        examDate: exam.examDate.toISOString(),
        groupCode: exam.groupCode,
    }));

    return (
        <main className="container">
            <section className="hero">
                <div>
                    <p className="eyebrow">Exam Manager</p>
                    <h1>Облік складання екзаменів</h1>
                    <p>
                        Зручний веб-додаток для організації інформації про екзамени:
                        предмети, викладачів, дати складання та навчальні групи.
                    </p>
                </div>

                <Link className="button heroButton" href="/exams/new">
                    Додати екзамен
                </Link>
            </section>

            <section className="sectionHeader">
                <div>
                    <h2>Список екзаменів</h2>
                    <p>Переглядайте, знаходьте та впорядковуйте записи про заплановані екзамени.</p>
                </div>
            </section>

            <ExamList exams={preparedExams} />
        </main>
    );
}