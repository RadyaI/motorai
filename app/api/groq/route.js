import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const API_KEY = process.env.GROQ_API_KEY;
const MAX_MESSAGES = 20;
const MAX_TOTAL_CHARS = 15_000;

const ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "https://radya.my.id",
    "https://hrdai.radya.my.id",
    "https://tukarilmu.radya.my.id"
];

const MODELS = [
    "llama-3.3-70b-versatile",
    "meta-llama/llama-4-scout-17b-16e-instruct",
    "llama-3.1-8b-instant",
];

const PERSONAS = {
    default: "RESPON DENGAN BAHASA INDONESIA YANG BAIK DAN BENAR.",
    santai: "RESPON DENGAN BAHASA INDONESIA YANG SANTAII.",
    profesional: "RESPON DENGAN BAHASA INDONESIA YANG FORMAL."
};

async function generateWithFallback(groq, messages) {
    for (const model of MODELS) {
        try {
            const completion = await groq.chat.completions.create({
                model,
                messages,
                temperature: 0.7,
            });
            return completion.choices[0]?.message?.content ?? "";
        } catch (error) {
            const shouldFallback =
                error?.status === 429 ||
                error?.status === 403 ||
                error?.message?.includes("429") ||
                error?.message?.includes("403") ||
                error?.message?.toLowerCase().includes("quota") ||
                error?.message?.toLowerCase().includes("billing") ||
                error?.message?.toLowerCase().includes("permission");

            if (shouldFallback && model !== MODELS.at(-1)) {
                console.warn(`Error di ${model} (${error?.status ?? error?.message}), fallback ke model berikutnya...`);
                continue;
            }

            throw error;
        }
    }
}

export async function OPTIONS(req) {
    const origin = req.headers.get("origin");
    const isAllowed = !origin || ALLOWED_ORIGINS.includes(origin);

    const headers = {
        "Access-Control-Allow-Origin": isAllowed ? (origin || "*") : "null",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };

    return new NextResponse(null, { status: 204, headers });
}

export async function POST(req) {
    const origin = req.headers.get("origin");

    if (origin && !ALLOWED_ORIGINS.includes(origin)) {
        return NextResponse.json(
            { error: "Akses ditolak oleh CORS" },
            { status: 403 }
        );
    }

    const corsHeaders = {
        "Access-Control-Allow-Origin": origin || "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };

    if (!API_KEY) {
        return NextResponse.json(
            { error: "AI service not configured" },
            { status: 500, headers: corsHeaders }
        );
    }

    try {
        const body = await req.json();
        const { history, persona = "default" } = body ?? {};

        if (!Array.isArray(history)) {
            return NextResponse.json(
                { error: "Invalid request format" },
                { status: 400, headers: corsHeaders }
            );
        }

        if (history.length === 0) {
            return NextResponse.json(
                { error: "Empty conversation" },
                { status: 400, headers: corsHeaders }
            );
        }

        if (history.length > MAX_MESSAGES) {
            return NextResponse.json(
                { error: "Conversation too long" },
                { status: 413, headers: corsHeaders }
            );
        }

        const totalChars = history.reduce(
            (sum, msg) => sum + (msg?.text?.length ?? 0),
            0
        );

        if (totalChars > MAX_TOTAL_CHARS) {
            return NextResponse.json(
                { error: "Input too large" },
                { status: 413, headers: corsHeaders }
            );
        }

        const groq = new Groq({ apiKey: API_KEY });
        const systemPrompt = body.systemPrompt ?? PERSONAS[persona] ?? PERSONAS["default"];

        const messages = [
            { role: "system", content: systemPrompt },
            ...history.map(msg => ({
                role: msg.role === "model" ? "assistant" : "user",
                content: msg.text,
            })),
        ];

        const text = await generateWithFallback(groq, messages);

        return NextResponse.json(
            { text },
            { headers: corsHeaders }
        );

    } catch (error) {
        console.error("Groq API Error:", error);

        return NextResponse.json(
            { error: "AI service error" },
            { status: 500, headers: corsHeaders }
        );
    }
}