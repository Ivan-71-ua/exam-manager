import Link from "next/link";
import ExamForm from "@/components/ExamForm";

export default function NewExamPage() {
    return (
        <main className="container">
            <div className="pageHeader">
                <div>
                    <p className="eyebrow">Новий запис</p>
                    <h1>Додати екзамен</h1>
                </div>

                <Link className="secondaryButton" href="/">
                    Назад до списку
                </Link>
            </div>

            <section className="card">
                <ExamForm mode="create" />
            </section>
        </main>
    );
}