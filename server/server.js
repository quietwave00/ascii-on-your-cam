import express from "express";
import multer from "multer";
import ffmpeg from "fluent-ffmpeg";
import ffmpegPath from "ffmpeg-static";
import fs from "fs";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
ffmpeg.setFfmpegPath(ffmpegPath);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ React 빌드 결과
const clientBuildPath = path.join(__dirname, "../client/dist");

// ✅ ffmpeg-core 정적 파일 경로
//    (빌드 안 거치고 client/public/ffmpeg-core 그대로 사용)
const ffmpegCorePath = path.join(__dirname, "../client/public/ffmpeg-core");

// ✅ CORS
app.use(cors({
  origin: ["http://localhost:5173", "https://ascii-on-your-cam.fly.dev"],
}));

// ✅ ffmpeg-core 정적 파일 서빙 (이게 핵심!)
app.use("/ffmpeg-core", express.static(ffmpegCorePath));

// ✅ React 정적 파일 서빙
app.use(express.static(clientBuildPath));

const upload = multer({ dest: "uploads/" });

// ✅ API
app.post("/api/convert", upload.single("video"), (req, res) => {
  const inputPath = req.file.path;
  const outputPath = `uploads/${Date.now()}.mp4`;

  ffmpeg(inputPath)
    .outputOptions(["-c:v libx264", "-pix_fmt yuv420p", "-movflags faststart"])
    .on("end", () => {
      const fileStream = fs.createReadStream(outputPath);
      res.setHeader("Content-Type", "video/mp4");
      fileStream.pipe(res);
      setTimeout(() => {
        fs.unlinkSync(inputPath);
        fs.unlinkSync(outputPath);
      }, 10000);
    })
    .on("error", (err) => {
      console.error("❌ FFmpeg 변환 실패:", err);
      res.status(500).send("변환 실패");
    })
    .save(outputPath);
});

// ✅ React 라우팅 처리
app.get("*", (req, res) => {
  res.sendFile(path.join(clientBuildPath, "index.html"));
});

app.listen(8080, () => console.log("✅ Server running on port 8080"));
