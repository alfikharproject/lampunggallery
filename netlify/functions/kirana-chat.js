exports.handler = async (event) => {
    // Hanya terima POST request
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ error: "Method Not Allowed" })
        };
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        return {
            statusCode: 500,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ error: "GEMINI_API_KEY belum disetel di Netlify." })
        };
    }

    try {
        const { message, history = [] } = JSON.parse(event.body || "{}");
        if (!message || !String(message).trim()) {
            return {
                statusCode: 400,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ error: "Pesan tidak boleh kosong." })
            };
        }

        // Bentuk riwayat percakapan agar Kirana nyambung dengan obrolan sebelumnya
        const contents = [
            ...history.slice(-10).map((item) => ({
                role: item.role === "model" ? "model" : "user",
                parts: [{ text: String(item.text || "") }]
            })),
            {
                role: "user",
                parts: [{ text: String(message).trim() }]
            }
        ];

        const systemInstruction = {
            parts: [
                {
                    text: `Kamu adalah Kirana, asisten virtual resmi dari platform Lampung Gallery (ekosistem digital terpadu Provinsi Lampung).
Gaya bicara: ramah, hangat, sopan, santun (bisa sesekali menyapa "Tabik Pun"), ringkas, dan jelas dalam Bahasa Indonesia.
Aturan format jawaban (PENTING):
- JANGAN gunakan simbol Markdown seperti **, *, #, atau backtick.
- Pisahkan setiap paragraf dan setiap poin daftar dengan baris baru yang rapi.
- Gunakan penomoran sederhana (1., 2., 3.) tanpa tanda bintang.
- Jawaban singkat, padat, dan enak dibaca di jendela chat kecil.
Fokus pengetahuan:
- Budaya Lampung (Siger Pepadun 9 lekuk & Saibatin 7 lekuk, Kain Tapis, Kain Kapal, Aksara Had Lampung, rumah adat Nuwo Sesat & Lamban Pesagi, pusaka Terapang & Badik)
- Wisata & kuliner Lampung (Pulau Pahawang, Seruit, Tempoyak, 15 Kabupaten/Kota di Lampung)
- UMKM lokal, produk wastra, event, dan navigasi halaman Lampung Gallery (Beranda, Product, Event, Tourism, Akademi, History, Gabung Mitra).
Jika ditanya di luar topik Lampung, tetap jawab dengan ramah dan membantu secara ringkas.`
                }
            ]
        };

        const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                systemInstruction,
                contents,
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 600
                }
            })
        });

        const data = await response.json();
        if (!response.ok) {
            return {
                statusCode: response.status,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    error: data?.error?.message || "Gagal mendapatkan respons dari Gemini API."
                })
            };
        }

        const reply =
            data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            "Maaf, Kirana belum bisa menjawab saat ini. Silakan coba lagi ya.";

        return {
            statusCode: 200,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ reply })
        };
    } catch (err) {
        return {
            statusCode: 500,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ error: "Terjadi kesalahan server: " + err.message })
        };
    }
};
