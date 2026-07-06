# Bantu Convert

A modern, fast, and privacy-focused online file converter built with **Next.js 15** and **TypeScript**.

Convert PDF, image, and document files directly in your browser with a clean, responsive interface—no account required.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4)

---

## Features

### Modern User Experience

- Clean and responsive interface
- Dark & Light mode
- English & Indonesian language support
- Drag & drop file upload
- Multi-file processing
- File preview
- Conversion progress indicator
- Download after conversion
- Smooth animations
- Mobile-first design

---

## Available Tools

### PDF

- Merge PDF
- Split PDF
- Compress PDF
- Rotate PDF
- Add Watermark
- Add Page Numbers
- Image to PDF
- PDF to Image

### Images

- JPG → PNG
- PNG → JPG
- JPG → WEBP
- WEBP → JPG
- Resize Image
- Compress Image
- Crop Image
- Rotate Image

### Documents

- Word → PDF
- Excel → PDF
- PowerPoint → PDF
- TXT → PDF

---

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- React Dropzone
- pdf-lib
- pdfjs-dist
- Sharp
- Lucide React
- next-themes
- sonner

---

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Build for production:

```bash
npm run build
npm start
```

---

## Project Structure

```text
app/
├── layout.tsx
├── page.tsx
├── tool/[slug]/page.tsx
├── tool/[slug]/tool-client.tsx
└── api/convert/image/route.ts

components/
├── hero.tsx
├── tools-grid.tsx
├── tool-card.tsx
├── file-dropzone.tsx
├── layout/
└── ui/

lib/
├── tools.ts
└── utils.ts
```

---

## Privacy

Bantu Convert is designed with privacy in mind.

- Most PDF and image conversions run entirely in the browser.
- No user accounts.
- No file storage.
- No unnecessary tracking.
- Server-side image processing is temporary and files are removed immediately after processing.

---

## Responsive Design

Optimized for:

- Mobile
- Tablet
- Laptop
- Desktop
- Ultrawide displays

---

## License

This project is available for educational and personal use. Please review the license before commercial distribution.

---

## Author

**Muhammad Rizky Fadillah**

GitHub: https://github.com/rizkyfhadill
