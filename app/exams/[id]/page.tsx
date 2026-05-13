import Link from "next/link";
import { notFound } from "next/navigation";
import DeleteExamButton from "@/components/DeleteExamButton";
import { prisma } from "@/lib/prisma";

type ExamDetailsPageProps = {
    params: Promise<{
        id: string;
    }>;
};

function formatDate(date: Date) {
    return new Intl.DateTimeFormat("uk-UA", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    }).format(date);
}

export default async function ExamDetailsPage({
                                                  params,
                                              }: ExamDetailsPageProps) {
    const { id } = await params;
    const examId = Number(id);

    if (Number.isNaN(examId)) {
        notFound();
    }

    const exam = await prisma.exam.findUnique({
        where: {
            id: examId,
        },
    });

    if (!exam) {
        notFound();
    }

    return (
        <main className="container">
            <div className="pageHeader">
                <div>
                    <p className="eyebrow">Перегляд запису</p>
                    <h1>{exam.subject}</h1>
                </div>

                <Link className="secondaryButton" href="/">
                    Назад до списку
                </Link>
            </div>

            <section className="card detailsCard">
                <div className="detailsRow">
                    <span>Предмет</span>
                    <strong>{exam.subject}</strong>
                </div>

                <div className="detailsRow">
                    <span>Викладач</span>
                    <strong>{exam.teacher}</strong>
                </div>

                <div className="detailsRow">
                    <span>Дата складання</span>
                    <strong>{formatDate(exam.examDate)}</strong>
                </div>

                <div className="detailsRow">
                    <span>Шифр групи</span>
                    <strong>{exam.groupCode}</strong>
                </div>

                <div className="detailsActions">
                    <Link className="button" href={`/exams/${exam.id}/edit`}>
                        Редагувати
                    </Link>

                    <DeleteExamButton examId={exam.id} redirectToHome />

                    <Link className="secondaryButton" href="/">
                        Повернутися
                    </Link>
                </div>
            </section>
        </main>
    );
}