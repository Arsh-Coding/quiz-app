"use client";
import Quiz from "@/components/Quiz.js";

export default function Page() {
    const bgUrl = "/10740576.jpg";
    const containerStyle = {
        backgroundImage: `url(${bgUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
    };
    return (
        <main style={containerStyle} className="p-4 w-full">
            <Quiz />
        </main>
    );
}
