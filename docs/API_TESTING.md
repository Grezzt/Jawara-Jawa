# Certificate API Testing Guide

## Prerequisites
Pastikan server Next.js sudah berjalan:
```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

---

## 1. POST - Create Certificate

### Menggunakan cURL
```bash
curl -X POST http://localhost:3000/api/certificate \
  -H "Content-Type: application/json" \
  -d '{"nama": "Ahmad Wijaya"}'
```

### Menggunakan Postman
1. Method: **POST**
2. URL: `http://localhost:3000/api/certificate`
3. Headers:
   - `Content-Type`: `application/json`
4. Body (raw JSON):
```json
{
  "nama": "Ahmad Wijaya"
}
```

### Menggunakan Thunder Client (VS Code Extension)
1. Method: **POST**
2. URL: `http://localhost:3000/api/certificate`
3. Body → JSON:
```json
{
  "nama": "Ahmad Wijaya"
}
```

### Menggunakan JavaScript/Fetch
```javascript
fetch('http://localhost:3000/api/certificate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    nama: 'Ahmad Wijaya'
  })
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('Error:', error));
```

### Expected Response (201 Created)
```json
{
  "success": true,
  "message": "Certificate created successfully",
  "data": {
    "_id": "676d1234567890abcdef1234",
    "nama": "Ahmad Wijaya",
    "gambarSertifikasi": {
      "url": "https://res.cloudinary.com/dy4hqxkv1/image/upload/v1234567890/isojowo/certificates/abc123.png",
      "public_id": "isojowo/certificates/abc123"
    },
    "createdAt": "2025-12-14T13:54:52.000Z",
    "updatedAt": "2025-12-14T13:54:52.000Z"
  }
}
```

### Error Response (400 Bad Request)
```json
{
  "error": "Nama is required and must be a non-empty string"
}
```

---

## 2. GET - Get All Certificates

### Menggunakan cURL
```bash
curl http://localhost:3000/api/certificate
```

### Menggunakan Postman
1. Method: **GET**
2. URL: `http://localhost:3000/api/certificate`

### Menggunakan Thunder Client
1. Method: **GET**
2. URL: `http://localhost:3000/api/certificate`

### Menggunakan JavaScript/Fetch
```javascript
fetch('http://localhost:3000/api/certificate')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

### Menggunakan Browser
Buka URL di browser:
```
http://localhost:3000/api/certificate
```

### Expected Response (200 OK)
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "676d1234567890abcdef1234",
      "nama": "Ahmad Wijaya",
      "gambarSertifikasi": {
        "url": "https://res.cloudinary.com/dy4hqxkv1/image/upload/v1234567890/isojowo/certificates/abc123.png",
        "public_id": "isojowo/certificates/abc123"
      },
      "createdAt": "2025-12-14T13:54:52.000Z",
      "updatedAt": "2025-12-14T13:54:52.000Z"
    },
    {
      "_id": "676d1234567890abcdef5678",
      "nama": "Budi Santoso",
      "gambarSertifikasi": {
        "url": "https://res.cloudinary.com/dy4hqxkv1/image/upload/v1234567890/isojowo/certificates/def456.png",
        "public_id": "isojowo/certificates/def456"
      },
      "createdAt": "2025-12-14T13:50:00.000Z",
      "updatedAt": "2025-12-14T13:50:00.000Z"
    }
  ]
}
```

---

## 3. GET by ID - Get Single Certificate

### Menggunakan cURL
```bash
curl http://localhost:3000/api/certificate/676d1234567890abcdef1234
```

### Menggunakan Postman
1. Method: **GET**
2. URL: `http://localhost:3000/api/certificate/676d1234567890abcdef1234`
   *(Ganti dengan ID certificate yang valid)*

### Menggunakan Thunder Client
1. Method: **GET**
2. URL: `http://localhost:3000/api/certificate/676d1234567890abcdef1234`

### Menggunakan JavaScript/Fetch
```javascript
const certificateId = '676d1234567890abcdef1234';
fetch(`http://localhost:3000/api/certificate/${certificateId}`)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

### Menggunakan Browser
Buka URL di browser:
```
http://localhost:3000/api/certificate/676d1234567890abcdef1234
```

### Expected Response (200 OK)
```json
{
  "success": true,
  "data": {
    "_id": "676d1234567890abcdef1234",
    "nama": "Ahmad Wijaya",
    "gambarSertifikasi": {
      "url": "https://res.cloudinary.com/dy4hqxkv1/image/upload/v1234567890/isojowo/certificates/abc123.png",
      "public_id": "isojowo/certificates/abc123"
    },
    "createdAt": "2025-12-14T13:54:52.000Z",
    "updatedAt": "2025-12-14T13:54:52.000Z"
  }
}
```

### Error Response (400 Bad Request - Invalid ID)
```json
{
  "error": "Invalid ID format"
}
```

### Error Response (404 Not Found)
```json
{
  "error": "Certificate not found"
}
```

---

## Testing Workflow

### 1. Buat Certificate Baru
```bash
curl -X POST http://localhost:3000/api/certificate \
  -H "Content-Type: application/json" \
  -d '{"nama": "Test User"}'
```

Simpan `_id` dari response.

### 2. Lihat Semua Certificates
```bash
curl http://localhost:3000/api/certificate
```

### 3. Lihat Certificate Spesifik
```bash
curl http://localhost:3000/api/certificate/[ID_DARI_STEP_1]
```

### 4. Buka Gambar Certificate
Buka URL dari field `gambarSertifikasi.url` di browser untuk melihat gambar certificate yang sudah di-generate.

---

## Testing dengan Node.js Script

Buat file `test-certificate-api.js`:

```javascript
const BASE_URL = 'http://localhost:3000/api/certificate';

// Test 1: Create Certificate
async function createCertificate(nama) {
  console.log('🔵 Creating certificate for:', nama);
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nama })
  });
  const data = await response.json();
  console.log('✅ Created:', data);
  return data.data._id;
}

// Test 2: Get All Certificates
async function getAllCertificates() {
  console.log('\n🔵 Getting all certificates...');
  const response = await fetch(BASE_URL);
  const data = await response.json();
  console.log('✅ Total certificates:', data.count);
  console.log('Certificates:', data.data);
}

// Test 3: Get Certificate by ID
async function getCertificateById(id) {
  console.log('\n🔵 Getting certificate by ID:', id);
  const response = await fetch(`${BASE_URL}/${id}`);
  const data = await response.json();
  console.log('✅ Certificate:', data);
}

// Run all tests
async function runTests() {
  try {
    const id = await createCertificate('John Doe');
    await getAllCertificates();
    await getCertificateById(id);
  } catch (error) {
    console.error('❌ Error:', error);
  }
}

runTests();
```

Jalankan:
```bash
node test-certificate-api.js
```

---

## Tips Testing

1. **Gunakan Postman Collections** - Simpan semua request dalam collection untuk testing berulang
2. **Environment Variables** - Gunakan variables untuk BASE_URL dan IDs
3. **Test Invalid Data** - Coba kirim data kosong atau invalid untuk test error handling
4. **Check Cloudinary** - Verifikasi gambar benar-benar ter-upload ke Cloudinary
5. **MongoDB Compass** - Gunakan MongoDB Compass untuk verify data tersimpan di database

---

## Common Issues

### Error: "Cannot connect to MongoDB"
- Pastikan MONGODB_URI di `.env.local` sudah benar
- Check koneksi internet

### Error: "Cloudinary upload failed"
- Pastikan CLOUDINARY credentials di `.env.local` sudah benar
- Check CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET

### Error: "Canvas module not found"
- Install canvas: `npm install canvas`
