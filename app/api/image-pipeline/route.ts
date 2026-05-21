import { NextResponse } from "next/server";
import sharp from "sharp";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );
export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "File tidak ditemukan" },
        { status: 400 }
      );
    }

    // =========================
    // ORIGINAL BUFFER
    // =========================

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    console.log("========== SERVER ==========");
    console.log(
      "RECEIVED FROM CLIENT:",
      (buffer.length / 1024).toFixed(2),
      "KB"
    );

    // =========================
    // SHARP PROCESS
    // =========================

    const processedBuffer = await sharp(buffer)
      .resize(400, 400, {
        fit: "cover",
        position: "center",
      })
      .webp({ quality: 80 })
      .toBuffer();

    console.log(
      "AFTER SHARP + WEBP:",
      (processedBuffer.length / 1024).toFixed(2),
      "KB"
    );

    // =========================
    // UPLOAD TO SUPABASE
    // =========================

    const fileName = `${Date.now()}.webp`;

    const { error: uploadError } = await supabase.storage
      .from("violation-images")
      .upload(fileName, processedBuffer, {
        contentType: "image/webp",
        upsert: false,
      });

    if (uploadError) {
      console.error("SUPABASE UPLOAD ERROR:", uploadError);

      return NextResponse.json(
        { error: "Gagal upload ke storage" },
        { status: 500 }
      );
    }

    // =========================
    // GET PUBLIC URL
    // =========================

    const { data: publicUrlData } = supabase.storage
      .from("violation-images")
      .getPublicUrl(fileName);

    // =========================
    // RESPONSE
    // =========================

    return NextResponse.json({
      success: true,
      message: "Gambar berhasil diproses!",
      imageUrl: publicUrlData.publicUrl,
      finalSizeKB: (processedBuffer.length / 1024).toFixed(2),
    });

  } catch (error) {
    console.error("SERVER PIPELINE ERROR:", error);

    return NextResponse.json(
      { error: "Gagal memproses gambar di server" },
      { status: 500 }
    );
  }
}