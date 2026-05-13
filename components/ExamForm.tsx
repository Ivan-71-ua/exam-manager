"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

type ExamFormProps = {
    mode: "create" | "edit";
    examId?: number;
    initialData?: {
        subject: string;
        teacher: string;
        examDate: string;
        groupCode: string;
    };
};

export default function ExamForm({ mode, examId, initialData }: ExamFormProps) {
    const router = useRouter();

    const [subject, setSubject] = useState(initialData?.subject ?? "");
    const [teacher, setTeacher] = useState(initialData?.teacher ?? "");
    const [examDate, setExamDate] = useState(initialData?.examDate ?? "");
    const [groupCode, setGroupCode] = useState(initialData?.groupCode ?? "");

    const [errors, setErrors] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    function validateForm() {
        const formErrors: string[] = [];

        if (subject.trim().length < 2) {
            formErrors.push("Назва предмета має містити мінімум 2 символи.");
        }

        if (teacher.trim().length < 2) {
            formErrors.push("Ім’я викладача має містити мінімум 2 символи.");
        }

        if (!examDate) {
            formErrors.push("Потрібно обрати дату складання екзамену.");
        }

        if (groupCode.trim().length < 2) {
            formErrors.push("Шифр групи має містити мінімум 2 символи.");
        }

        return formErrors;
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formErrors = validateForm();

        if (formErrors.length > 0) {
            setErrors(formErrors);
            return;
        }

        setErrors([]);
        setIsLoading(true);

        const url = mode === "create" ? "/api/exams" : `/api/exams/${examId}`;
        const method = mode === "create" ? "POST" : "PUT";

        const response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                subject,
                teacher,
                examDate,
                groupCode,
            }),
        });

        setIsLoading(false);

        if (!response.ok) {
            const data = await response.json();
            setErrors(data.errors ?? [data.message ?? "Сталася помилка."]);
            return;
        }

        router.push("/");
        router.refresh();
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            {errors.length > 0 && (
                <div className="errorBox">
                    <strong>Перевірте дані:</strong>
                    <ul>
                        {errors.map((error) => (
                            <li key={error}>{error}</li>
                        ))}
                    </ul>
                </div>
            )}

            <label className="field">
                <span>Предмет</span>
                <input
                    type="text"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    placeholder="Наприклад: Математика"
                />
            </label>

            <label className="field">
                <span>Викладач</span>
                <input
                    type="text"
                    value={teacher}
                    onChange={(event) => setTeacher(event.target.value)}
                    placeholder="Наприклад: Іваненко І. І."
                />
            </label>

            <label className="field">
                <span>Дата складання</span>
                <input
                    type="date"
                    value={examDate}
                    onChange={(event) => setExamDate(event.target.value)}
                />
            </label>

            <label className="field">
                <span>Шифр групи</span>
                <input
                    type="text"
                    value={groupCode}
                    onChange={(event) => setGroupCode(event.target.value)}
                    placeholder="Наприклад: КН-21"
                />
            </label>

            <button className="button" type="submit" disabled={isLoading}>
                {isLoading
                    ? "Збереження..."
                    : mode === "create"
                        ? "Додати екзамен"
                        : "Зберегти зміни"}
            </button>
        </form>
    );
}