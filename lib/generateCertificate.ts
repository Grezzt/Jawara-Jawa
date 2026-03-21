// @/lib/generateCertificate.ts
import { createCanvas, registerFont } from 'canvas';

export interface CertificateData {
    nama: string;
    score?: number;
    totalQuestions?: number;
}

/**
 * Generate a certificate image as base64 (Server-side with node-canvas)
 * @param data - Certificate data containing the recipient's name
 * @returns Base64 encoded PNG image
 */
export async function generateCertificate(data: CertificateData): Promise<string> {
    // Create canvas with certificate dimensions (A4 landscape: 1754x1240 at 150 DPI)
    const width = 1754;
    const height = 1240;
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');

    // Background - elegant cream color
    ctx.fillStyle = '#FFF5E4';
    ctx.fillRect(0, 0, width, height);

    // Decorative border - double border effect
    ctx.strokeStyle = '#2D1E12';
    ctx.lineWidth = 20;
    ctx.strokeRect(40, 40, width - 80, height - 80);

    // Inner golden border
    ctx.strokeStyle = '#FFC857';
    ctx.lineWidth = 8;
    ctx.strokeRect(60, 60, width - 120, height - 120);

    // Innermost border
    ctx.strokeStyle = '#2D1E12';
    ctx.lineWidth = 2;
    ctx.strokeRect(80, 80, width - 160, height - 160);

    // Badge placeholder (circle with text since we can't easily load external images in node-canvas)
    ctx.fillStyle = '#FFC857';
    ctx.beginPath();
    ctx.arc(width / 2, 180, 60, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#2D1E12';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Badge icon (star shape)
    ctx.fillStyle = '#2D1E12';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', width / 2, 180);

    // Title: "CERTIFICATE OF JAVANESE PROFICIENCY"
    ctx.fillStyle = '#2D1E12';
    ctx.font = 'bold 56px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('CERTIFICATE OF JAVANESE PROFICIENCY', width / 2, 280);

    // Subtitle in Javanese
    ctx.fillStyle = '#FF7F3F';
    ctx.font = 'bold 32px Arial';
    ctx.fillText('Sertifikat Kompetensi Basa Jawi', width / 2, 325);

    // Decorative line
    ctx.strokeStyle = '#FFC857';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 350, 350);
    ctx.lineTo(width / 2 + 350, 350);
    ctx.stroke();

    // "Sertifikat ini diberikan kepada"
    ctx.fillStyle = '#2D1E12';
    ctx.font = '28px Arial';
    ctx.fillText('Sertifikat ini diberikan kepada', width / 2, 420);

    // Recipient name (main focus)
    ctx.fillStyle = '#FF7F3F';
    ctx.font = 'bold 64px Arial';
    ctx.fillText(data.nama, width / 2, 500);

    // Name underline
    const nameWidth = ctx.measureText(data.nama).width;
    ctx.strokeStyle = '#FFC857';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(width / 2 - nameWidth / 2, 520);
    ctx.lineTo(width / 2 + nameWidth / 2, 520);
    ctx.stroke();

    // Achievement text
    ctx.fillStyle = '#2D1E12';
    ctx.font = '26px Arial';
    ctx.fillText('atas keberhasilan menyelesaikan', width / 2, 580);

    ctx.font = 'bold 28px Arial';
    ctx.fillText('Mode Pertempuran Pepak (Pepak Battle Mode)', width / 2, 615);

    // Score Details Box (if score data is provided)
    if (data.score !== undefined && data.totalQuestions !== undefined) {
        const boxY = 670;
        const boxHeight = 180;

        // Background box
        ctx.fillStyle = '#FFF5E4';
        ctx.fillRect(width / 2 - 400, boxY, 800, boxHeight);
        ctx.strokeStyle = '#2D1E12';
        ctx.lineWidth = 3;
        ctx.strokeRect(width / 2 - 400, boxY, 800, boxHeight);

        // Score details title
        ctx.fillStyle = '#2D1E12';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Detail Pencapaian', width / 2, boxY + 35);

        // Divider line
        ctx.strokeStyle = '#FFC857';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(width / 2 - 350, boxY + 50);
        ctx.lineTo(width / 2 + 350, boxY + 50);
        ctx.stroke();

        // Three columns for details
        const col1X = width / 2 - 250;
        const col2X = width / 2;
        const col3X = width / 2 + 250;
        const detailY = boxY + 90;

        // Column 1: Vocabulary Score
        ctx.fillStyle = '#2D1E12';
        ctx.font = '18px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Vocabulary', col1X, detailY);
        ctx.fillText('(Kawruh Basa)', col1X, detailY + 22);

        ctx.fillStyle = '#FF7F3F';
        ctx.font = 'bold 36px Arial';
        ctx.fillText(`${data.score}/${data.totalQuestions}`, col1X, detailY + 65);

        // Column 2: Duration
        ctx.fillStyle = '#2D1E12';
        ctx.font = '18px Arial';
        ctx.fillText('Durasi Ujian', col2X, detailY);
        ctx.fillText('(Duration)', col2X, detailY + 22);

        ctx.fillStyle = '#FF7F3F';
        ctx.font = 'bold 36px Arial';
        ctx.fillText('-', col2X, detailY + 65);

        // Column 3: Predicate
        const percentage = Math.round((data.score / data.totalQuestions) * 100);
        const predicate = percentage >= 90 ? "Kulo Jowo" :
            percentage >= 80 ? "Lumayan Jowo" :
                percentage >= 70 ? "Cukup Jowo" : "Semangat Belajar";

        ctx.fillStyle = '#2D1E12';
        ctx.font = '18px Arial';
        ctx.fillText('Predikat', col3X, detailY);
        ctx.fillText(`(${percentage}%)`, col3X, detailY + 22);

        ctx.fillStyle = '#FFC857';
        ctx.font = 'bold 32px Arial';
        ctx.fillText(predicate, col3X, detailY + 65);
    }

    // Date section
    const currentDate = new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    ctx.fillStyle = '#2D1E12';
    ctx.font = '20px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(`Diterbitkan pada: ${currentDate}`, width / 2, 920);

    // Participant Signature (Center)
    ctx.fillStyle = '#2D1E12';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Peserta', width / 2, 980);

    // Participant signature line with name
    ctx.font = 'italic 20px Arial';
    ctx.fillStyle = '#FF7F3F';
    ctx.fillText(data.nama, width / 2, 1020);

    ctx.strokeStyle = '#2D1E12';
    ctx.lineWidth = 1;
    ctx.beginPath();
    const participantNameWidth = ctx.measureText(data.nama).width;
    ctx.moveTo(width / 2 - participantNameWidth / 2 - 20, 1025);
    ctx.lineTo(width / 2 + participantNameWidth / 2 + 20, 1025);
    ctx.stroke();

    // Signature section (Left and Right)
    ctx.fillStyle = '#2D1E12';
    ctx.font = '24px Arial';

    // Left signature
    ctx.textAlign = 'center';
    ctx.fillText('_________________', width / 2 - 300, 1050);
    ctx.font = '18px Arial';
    ctx.fillText('JawaraJawa Platform', width / 2 - 300, 1080);
    ctx.font = '14px Arial';
    ctx.fillText('Platform Belajar Bahasa Jawa', width / 2 - 300, 1100);

    // Right signature
    ctx.font = '24px Arial';
    ctx.fillText('_________________', width / 2 + 300, 1050);
    ctx.font = '18px Arial';
    ctx.fillText('Certification Board', width / 2 + 300, 1080);
    ctx.font = '14px Arial';
    ctx.fillText('Dewan Sertifikasi', width / 2 + 300, 1100);

    // Decorative corner elements
    drawCornerDecoration(ctx, 100, 100, 60, '#FFC857');
    drawCornerDecoration(ctx, width - 100, 100, 60, '#FFC857', true);
    drawCornerDecoration(ctx, 100, height - 100, 60, '#FFC857', false, true);
    drawCornerDecoration(ctx, width - 100, height - 100, 60, '#FFC857', true, true);

    // Convert to base64
    const buffer = canvas.toBuffer('image/png');
    return buffer.toString('base64');
}

/**
 * Draw decorative corner elements
 */
function drawCornerDecoration(
    ctx: any,
    x: number,
    y: number,
    size: number,
    color: string,
    flipX = false,
    flipY = false
) {
    ctx.save();
    ctx.translate(x, y);
    if (flipX) ctx.scale(-1, 1);
    if (flipY) ctx.scale(1, -1);

    ctx.strokeStyle = color;
    ctx.lineWidth = 4;

    // Draw decorative corner lines
    ctx.beginPath();
    ctx.moveTo(-size, 0);
    ctx.lineTo(0, 0);
    ctx.lineTo(0, -size);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, size / 2, Math.PI, 1.5 * Math.PI);
    ctx.stroke();

    ctx.restore();
}
