import { spotify_logo } from "@/assets/export";
import { Button } from "@/components/Ui/button";
import { Link } from "react-router";

export default function ErrorPage() {
    return (
        <main className="grid min-h-full place-items-center bg-black px-6 py-24 sm:py-32 lg:px-8">
            <div className="text-center flex flex-col items-center">
                <img src={spotify_logo} alt="logo" className="w-40" />
                <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance text-white sm:text-7xl">
                    Page not found
                </h1>
                <p className="mt-6 text-lg font-medium text-pretty text-gray-400 sm:text-xl/8">
                    Sorry, we couldn’t find the page you’re looking for.
                </p>
                <div className="mt-10 flex flex-col gap-10 items-center justify-center gap-x-6">
                    <Link to={"/"}>
                        <Button
                            className={
                                "bg-green-600 text-black p-8 rounded-4xl hover:scale-110 hover:bg-green-500 text-2xl"
                            }
                        >
                            Home
                        </Button>
                    </Link>

                    <a
                        href="#"
                        className="text-sm font-semibold text-white hover:underline"
                    >
                        Contact support <span aria-hidden="true">→</span>
                    </a>
                </div>
            </div>
        </main>
    );
}
