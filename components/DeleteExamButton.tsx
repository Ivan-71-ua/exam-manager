"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type DeleteExamButtonProps = {
    examId: number;
    redirectToHome?: boolean;
};

export default function DeleteExamButton({
                                             examId,
                                             redirectToHome = false,
                                         }: DeleteExamButtonProps) {
    const router = useRouter();
    const [isDeleting, setIsDeleting] = useState(false);

    async function handleDelete() {
        const confirmed = window.confirm(
            "Ви дійсно хочете видалити цей запис?"
        );

        if (!confirmed) {
            return;
        }

        setIsDeleting(true);

        const response = await fetch(`/api/exams/${examId}`, {
            method: "DELETE",
        });

        setIsDeleting(false);

        if (!response.ok) {
            alert("Не вдалося видалити запис.");
            return;
        }

        if (redirectToHome) {
            router.push("/");
        }

        router.refresh();
    }

    return (
        <button
            className="dangerButton"
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
        >
            {isDeleting ? "Видалення..." : "Видалити"}
        </button>
    );
}