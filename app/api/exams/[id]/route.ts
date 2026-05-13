import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteParams = {
    params: Promise<{
        id: string;
    }>;
};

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

export async function GET(_request: Request, { params }: RouteParams) {
    try {
        const { id } = await params;
        const examId = Number(id);

        if (Number.isNaN(examId)) {
            return NextResponse.json(
                { message: "Некоректний ID запису." },
                { status: 400 }
            );
        }

        const exam = await prisma.exam.findUnique({
            where: {
                id: examId,
            },
        });

        if (!exam) {
            return NextResponse.json(
                { message: "Запис не знайдено." },
                { status: 404 }
            );
        }

        return NextResponse.json(exam);
    } catch (error) {
        return NextResponse.json(
            { message: "Не вдалося отримати запис." },
            { status: 500 }
        );
    }
}

export async function PUT(request: Request, { params }: RouteParams) {
    try {
        const { id } = await params;
        const examId = Number(id);
        const data = await request.json();

        if (Number.isNaN(examId)) {
            return NextResponse.json(
                { message: "Некоректний ID запису." },
                { status: 400 }
            );
        }

        const errors = validateExamData(data);

        if (errors.length > 0) {
            return NextResponse.json(
                { message: "Дані заповнено некоректно.", errors },
                { status: 400 }
            );
        }

        const updatedExam = await prisma.exam.update({
            where: {
                id: examId,
            },
            data: {
                subject: data.subject.trim(),
                teacher: data.teacher.trim(),
                examDate: new Date(data.examDate),
                groupCode: data.groupCode.trim(),
            },
        });

        return NextResponse.json(updatedExam);
    } catch (error) {
        return NextResponse.json(
            { message: "Не вдалося оновити запис." },
            { status: 500 }
        );
    }
}

export async function DELETE(_request: Request, { params }: RouteParams) {
    try {
        const { id } = await params;
        const examId = Number(id);

        if (Number.isNaN(examId)) {
            return NextResponse.json(
                { message: "Некоректний ID запису." },
                { status: 400 }
            );
        }

        await prisma.exam.delete({
            where: {
                id: examId,
            },
        });

        return NextResponse.json({
            message: "Запис успішно видалено.",
        });
    } catch (error) {
        return NextResponse.json(
            { message: "Не вдалося видалити запис." },
            { status: 500 }
        );
    }
}