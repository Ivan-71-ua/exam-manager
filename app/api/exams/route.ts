import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function validateExamData(data: {
    subject?: string;
    teacher?: string;
    examDate?: string;
    groupCode?: string;
}) {
    const errors: string[] = [];

    if (!data.subject || data.subject.trim().length < 2) {
        errors.push("Назва предмета має містити мінімум 2 символи.");
    }

    if (!data.teacher || data.teacher.trim().length < 2) {
        errors.push("Ім’я викладача має містити мінімум 2 символи.");
    }

    if (!data.examDate) {
        errors.push("Потрібно вказати дату складання екзамену.");
    }

    if (!data.groupCode || data.groupCode.trim().length < 2) {
        errors.push("Шифр групи має містити мінімум 2 символи.");
    }

    return errors;
}

export async function GET() {
    try {
        const exams = await prisma.exam.findMany({
            orderBy: {
                examDate: "asc",
            },
        });

        return NextResponse.json(exams);
    } catch (error) {
        return NextResponse.json(
            { message: "Не вдалося отримати список екзаменів." },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();

        const errors = validateExamData(data);

        if (errors.length > 0) {
            return NextResponse.json(
                { message: "Дані заповнено некоректно.", errors },
                { status: 400 }
            );
        }

        const exam = await prisma.exam.create({
            data: {
                subject: data.subject.trim(),
                teacher: data.teacher.trim(),
                examDate: new Date(data.examDate),
                groupCode: data.groupCode.trim(),
            },
        });

        return NextResponse.json(exam, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { message: "Не вдалося створити запис про екзамен." },
            { status: 500 }
        );
    }
}