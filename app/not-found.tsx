import Link from "next/link";

export default function NotFound() {
    return (
        <main className="container">
            <section className="notFoundCard">
                <p className="eyebrow">Сторінку не знайдено</p>

                <h1>Такого запису не існує</h1>

                <p>
                    Можливо, запис було видалено або в адресі сторінки вказано неправильний
                    ідентифікатор.
                </p>

                <Link className="button" href="/">
                    Повернутися до списку
                </Link>
            </section>
        </main>
    );
}