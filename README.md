# Developer Portfolio

Zamonaviy va interaktiv dasturchi portfolio veb-sayti (React + TypeScript + Tailwind CSS + Vite).

---

## 🐳 Docker orqali ishga tushirish (Tavsiya etiladi)

Loyiha to'liq Docker containerlashtirilgan. Ishga tushirish uchun quyidagi komandalardan birini bajaring:

### 1-usul: Docker Compose orqali (Eng osoni)

```bash
docker compose up --build
```
> Brauzerda ochish: [http://localhost:3000](http://localhost:3000)

Konteynerni to'xtatish uchun:
```bash
docker compose down
```

---

### 2-usul: Docker CLI orqali

1. **Docker image yasash (build):**
```bash
docker build -t developer-portfolio .
```

2. **Konteynerni ishga tushirish:**
```bash
docker run -d -p 3000:80 --name developer-portfolio-container developer-portfolio
```
> Brauzerda ochish: [http://localhost:3000](http://localhost:3000)

Konteynerni to'xtatish uchun:
```bash
docker stop developer-portfolio-container
docker rm developer-portfolio-container
```

---

## 💻 Mahalliy (Local) muhitda ishga tushirish

Agar Docker ishlatmasdan ishga tushirmoqchi bo'lsangiz:

```bash
# 1. Bog'liqliklarni o'rnatish
npm install

# 2. Loyihani dev rejimida ishga tushirish
npm run dev
```
