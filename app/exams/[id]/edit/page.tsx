import Link from "next/link";
import { notFound } from "next/navigation";
import ExamForm from "@/components/ExamForm";
import { prisma } from "@/lib/prisma";

type EditExamPageProps = {
    params: Promise<{
        id: string;
    }>;
};

function formatDateForInput(date: Date) {
    return date.toISOString().split("T")[0];
}

export default async function EditExamPage({ params }: EditExamPageProps) {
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
                    <p className="eyebrow">Редагування запису</p>
                    <h1>Редагувати екзамен</h1>
                </div>

                <Link className="secondaryButton" href={`/exams/${exam.id}`}>
                    Назад до запису
                </Link>
            </div>

            <section className="card">
                <ExamForm
                    mode="edit"
                    examId={exam.id}
                    initialData={{
                        subject: exam.subject,
                        teacher: exam.teacher,
                        examDate: formatDateForInput(exam.examDate),
                        groupCode: exam.groupCode,
                    }}
                />
            </section>
        </main>
    );
}