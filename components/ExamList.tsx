"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import DeleteExamButton from "@/components/DeleteExamButton";

type Exam = {
    id: number;
    subject: string;
    teacher: string;
    examDate: string;
    groupCode: string;
};

type ExamListProps = {
    exams: Exam[];
};

type SortOption = "dateAsc" | "dateDesc" | "subjectAsc" | "teacherAsc";

function formatDate(date: string) {
    return new Intl.DateTimeFormat("uk-UA", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    }).format(new Date(date));
}

export default function ExamList({ exams }: ExamListProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [sortOption, setSortOption] = useState<SortOption>("dateAsc");

    const filteredAndSortedExams = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        const filteredExams = exams.filter((exam) => {
            const subject = exam.subject.toLowerCase();
            const teacher = exam.teacher.toLowerCase();
            const groupCode = exam.groupCode.toLowerCase();

            return (
                subject.includes(query) ||
                teacher.includes(query) ||
                groupCode.includes(query)
            );
        });

        return [...filteredExams].sort((firstExam, secondExam) => {
            if (sortOption === "dateAsc") {
                return (
                    new Date(firstExam.examDate).getTime() -
                    new Date(secondExam.examDate).getTime()
                );
            }

            if (sortOption === "dateDesc") {
                return (
                    new Date(secondExam.examDate).getTime() -
                    new Date(firstExam.examDate).getTime()
                );
            }

            if (sortOption === "subjectAsc") {
                return firstExam.subject.localeCompare(secondExam.subject, "uk");
            }

            return firstExam.teacher.localeCompare(secondExam.teacher, "uk");
        });
    }, [exams, searchQuery, sortOption]);

    if (exams.length === 0) {
        return (
            <section className="emptyState">
                <h2>Поки що немає записів</h2>
                <p>Додайте перший екзамен, щоб почати вести облік складання екзаменів.</p>

                <Link className="button" href="/exams/new">
                    Додати перший екзамен
                </Link>
            </section>
        );
    }

    return (
        <>
            <section className="toolbar">
                <label className="searchField">
                    <span>Пошук</span>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        placeholder="Предмет, викладач або група"
                    />
                </label>

                <label className="sortField">
                    <span>Сортування</span>
                    <select
                        value={sortOption}
                        onChange={(event) => setSortOption(event.target.value as SortOption)}
                    >
                        <option value="dateAsc">Дата: спочатку найближчі</option>
                        <option value="dateDesc">Дата: спочатку пізніші</option>
                        <option value="subjectAsc">Предмет: за алфавітом</option>
                        <option value="teacherAsc">Викладач: за алфавітом</option>
                    </select>
                </label>
            </section>

            {filteredAndSortedExams.length === 0 ? (
                <section className="emptyState">
                    <h2>Нічого не знайдено</h2>
                    <p>Спробуйте змінити текст пошуку.</p>
                </section>
            ) : (
                <section className="examGrid">
                    {filteredAndSortedExams.map((exam) => (
                        <article className="examCard" key={exam.id}>
                            <div>
                                <p className="examDate">{formatDate(exam.examDate)}</p>
                                <h2>{exam.subject}</h2>
                            </div>

                            <div className="examInfo">
                                <p>
                                    <strong>Викладач:</strong> {exam.teacher}
                                </p>
                                <p>
                                    <strong>Група:</strong> {exam.groupCode}
                                </p>
                            </div>

                            <div className="cardActions">
                                <Link className="secondaryButton" href={`/exams/${exam.id}`}>
                                    Переглянути
                                </Link>

                                <Link className="secondaryButton" href={`/exams/${exam.id}/edit`}>
                                    Редагувати
                                </Link>

                                <DeleteExamButton examId={exam.id} />
                            </div>
                        </article>
                    ))}
                </section>
            )}
        </>
    );
}