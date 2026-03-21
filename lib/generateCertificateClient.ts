// @/lib/generateCertificateClient.ts
/**
 * Client-side certificate generation using HTML Canvas
 * This generates a landscape certificate without needing server-side processing
 */

export interface CertificateClientData {
    nama: string;
    score: number;
    totalQuestions: number;
}

/**
 * Generate a certificate image as base64 on the client side
 * @param data - Certificate data
 * @returns Base64 encoded PNG image
 */
export async function generateCertificateClient(data: CertificateClientData): Promise<string> {
    return new Promise((resolve, reject) => {
        try {
            // Create canvas with landscape dimensions (A4 landscape: 1754x1240 at 150 DPI)
            const canvas = document.createElement('canvas');
            const width = 1754;
            const height = 1240;
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');

            if (!ctx) {
                reject(new Error('Failed to get canvas context'));
                return;
            }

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

            // Load and draw badge image
            const badgeImg = new Image();
            badgeImg.crossOrigin = 'anonymous';
            badgeImg.src = 'https://res.cloudinary.com/dy4hqxkv1/image/upload/v1765711246/Gemini_Generated_Image_86agt186agt186ag_1_swrkqt.png';

            badgeImg.onload = () => {
                // Draw badge at top center
                const badgeSize = 120;
                ctx.drawImage(badgeImg, (width / 2) - (badgeSize / 2), 120, badgeSize, badgeSize);

                // Title: "CERTIFICATE OF JAVANESE PROFICIENCY"
                ctx.fillStyle = '#2D1E12';
                ctx.font = 'bold 56px Arial, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('CERTIFICATE OF JAVANESE PROFICIENCY', width / 2, 280);

                // Subtitle in Javanese
                ctx.fillStyle = '#FF7F3F';
                ctx.font = 'bold 32px Arial, sans-serif';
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
                ctx.font = '28px Arial, sans-serif';
                ctx.fillText('Sertifikat ini diberikan kepada', width / 2, 420);

                // Recipient name (main focus)
                ctx.fillStyle = '#FF7F3F';
                ctx.font = 'bold 64px Arial, sans-serif';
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
                ctx.font = '26px Arial, sans-serif';
                ctx.fillText('atas keberhasilan menyelesaikan', width / 2, 580);

                ctx.font = 'bold 28px Arial, sans-serif';
                ctx.fillText('Mode Pertempuran Pepak (Pepak Battle Mode)', width / 2, 615);

                // Score Details Box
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
                ctx.font = 'bold 24px Arial, sans-serif';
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
                ctx.font = '18px Arial, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('Vocabulary', col1X, detailY);
                ctx.fillText('(Kawruh Basa)', col1X, detailY + 22);

                ctx.fillStyle = '#FF7F3F';
                ctx.font = 'bold 36px Arial, sans-serif';
                ctx.fillText(`${data.score}/${data.totalQuestions}`, col1X, detailY + 65);

                // Column 2: Duration
                ctx.fillStyle = '#2D1E12';
                ctx.font = '18px Arial, sans-serif';
                ctx.fillText('Durasi Ujian', col2X, detailY);
                ctx.fillText('(Duration)', col2X, detailY + 22);

                ctx.fillStyle = '#FF7F3F';
                ctx.font = 'bold 36px Arial, sans-serif';
                ctx.fillText('-', col2X, detailY + 65);

                // Column 3: Predicate
                const percentage = Math.round((data.score / data.totalQuestions) * 100);
                const predicate = percentage >= 90 ? "Kulo Jowo" :
                    percentage >= 80 ? "Lumayan Jowo" :
                        percentage >= 70 ? "Cukup Jowo" : "Semangat Belajar";

                ctx.fillStyle = '#2D1E12';
                ctx.font = '18px Arial, sans-serif';
                ctx.fillText('Predikat', col3X, detailY);
                ctx.fillText(`(${percentage}%)`, col3X, detailY + 22);

                ctx.fillStyle = '#FFC857';
                ctx.font = 'bold 32px Arial, sans-serif';
                ctx.fillText(predicate, col3X, detailY + 65);

                // Date section
                const currentDate = new Date().toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                });

                ctx.fillStyle = '#2D1E12';
                ctx.font = '20px Arial, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(`Diterbitkan pada: ${currentDate}`, width / 2, 920);

                // Participant Signature (Center)
                ctx.fillStyle = '#2D1E12';
                ctx.font = '16px Arial, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('Peserta', width / 2, 980);

                // Participant signature line with name
                ctx.font = 'italic 20px Arial, sans-serif';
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
                ctx.font = '24px Arial, sans-serif';

                // Left signature
                ctx.textAlign = 'center';
                ctx.fillText('_________________', width / 2 - 300, 1050);
                ctx.font = '18px Arial, sans-serif';
                ctx.fillText('JawaraJawa Platform', width / 2 - 300, 1080);
                ctx.font = '14px Arial, sans-serif';
                ctx.fillStyle = '#2D1E12';
                ctx.fillText('Platform Belajar Bahasa Jawa', width / 2 - 300, 1100);

                // Right signature
                ctx.font = '24px Arial, sans-serif';
                ctx.fillText('_________________', width / 2 + 300, 1050);
                ctx.font = '18px Arial, sans-serif';
                ctx.fillText('Certification Board', width / 2 + 300, 1080);
                ctx.font = '14px Arial, sans-serif';
                ctx.fillText('Dewan Sertifikasi', width / 2 + 300, 1100);

                // Decorative corner elements
                drawCornerDecoration(ctx, 100, 100, 60, '#FFC857');
                drawCornerDecoration(ctx, width - 100, 100, 60, '#FFC857', true);
                drawCornerDecoration(ctx, 100, height - 100, 60, '#FFC857', false, true);
                drawCornerDecoration(ctx, width - 100, height - 100, 60, '#FFC857', true, true);

                // Convert to base64
                const base64 = canvas.toDataURL('image/png').split(',')[1];
                resolve(base64);
            };

            badgeImg.onerror = () => {
                // If badge fails to load, generate without it
                console.warn('Failed to load badge image, generating certificate without badge');

                // Continue with certificate generation without badge
                // (Copy the same drawing code but skip the badge drawing)
                // For simplicity, we'll reject here and user can retry
                reject(new Error('Failed to load badge image'));
            };
        } catch (error) {
            reject(error);
        }
    });
}

/**
 * Draw decorative corner elements
 */
function drawCornerDecoration(
    ctx: CanvasRenderingContext2D,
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

/**
 * Download certificate as PNG file
 * @param base64Data - Base64 encoded image data
 * @param filename - Filename for download
 */
export function downloadCertificate(base64Data: string, filename: string = 'certificate.png') {
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${base64Data}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
