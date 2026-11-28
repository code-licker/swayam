# Journaling Module — Pure FOSS On-Device AI Pipeline

## 1. Design Constraints
- **100% Offline & Open Source:** Zero cloud APIs and zero proprietary Google Play Services / ML Kit binaries.
- **Fast on Mid-Range Phones:** Default extraction must run comfortably on 4 GB RAM Android phones without requiring a multi-gigabyte download.

---

## 2. Default Pipeline (MVP): OpenCV + Fixed-Layout Cropping + ONNX PaddleOCR

Because the `jagruk-journal-27` Daily Page has a deterministic physical layout, accuracy increases dramatically by isolating each region before OCR:

```text
[Raw Photo / Gallery Image]
        │
        ▼  (1) Perspective Deskew & Contrast Normalization (OpenCV - Apache-2.0)
[Aligned A5 Portrait Page]
        │
        ├──► Region A: Postmark (x: 0.62, y: 0.06, w: 0.30, h: 0.12)
        │      ├─► ONNX PaddleOCR ──► parsePostmarkDate() (DD/MM/YY → YYYY-MM-DD)
        │      └─► Star Box Pixel Density Classifier ──► starRating (1..5)
        │
        ├──► Region B: Reflection Canvas (x: 0.08, y: 0.14, w: 0.84, h: 0.48)
        │      └─► ONNX PaddleOCR (English + Devanagari mobile weights) ──► reflectionText
        │
        ├──► Region C: Perforated Stamp Strip (x: 0.08, y: 0.64, w: 0.24, h: 0.30)
        │      └─► ONNX PaddleOCR line split ──► stampNotes[]
        │
        └──► Region D: Airmail Postcard (x: 0.34, y: 0.62, w: 0.58, h: 0.32)
               └─► ONNX PaddleOCR top-vs-body split ──► triviaQuestion + triviaAnswer
```

### Open-Source Model Stack
- **Perspective & Image Cleanup:** OpenCV (`4.x`, Apache-2.0) via lightweight native C++/JSI wrapper (grayscale adaptive thresholding to remove pink/blue paper tint and shadow gradients before OCR!).
- **Text Detection & Recognition:** **PaddleOCR v4 mobile** converted to ONNX running via **`onnxruntime-react-native`** (MIT) — supports printed English, handwritten English, and Hindi/Devanagari models cleanly, with **Tesseract** (`Apache-2.0`) as a pluggable fallback adapter.
- **Star Rating Detection:** Detect the 5 star slots inside the postmark region and measure ink pixel fill ratio inside each contour—no LLM needed, instant and deterministic.

---

## 3. Optional Phase 4 Upgrade: Local Multimodal VLM (`llama.cpp`)
- For users on 6–8 GB+ RAM devices who write heavily cursive script or mix sketches with handwriting, Settings will allow an opt-in download of an open-weight quantized VLM (e.g., SmolVLM / Qwen2.5-VL GGUF) executed locally via **`llama.rn`** (`llama.cpp`, MIT).
- Both engines output the exact same `ExtractedJournalDraft` interface so the Review & Edit UI remains unchanged.
