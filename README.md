# 📦 Proyecto – Levantamiento con Docker

Este documento explica cómo ejecutar el proyecto utilizando **Docker** y **Docker Compose**, desde los requisitos hasta los comandos principales.

---

## 🚀 Requisitos previos

Antes de iniciar, asegúrate de tener instalado:

- **Docker**  
  https://www.docker.com/get-started

- **Docker Compose**  
  (Incluido en Docker Desktop. En Linux instalar con:)  
  ```bash
  sudo apt install docker-compose


▶️ Cómo levantar el proyecto
1️⃣ Construir las imágenes
docker compose build

2️⃣ Levantar los contenedores
docker compose up -d

3️⃣ Ver estado de los contenedores
docker compose ps

4️⃣ Ver logs
docker compose logs -f

🛑 Detener el proyecto
docker compose down


Con volúmenes:

docker compose down -v

🔄 Reconstruir con cambios
docker compose up --build -d

🧹 Limpiar contenedores e imágenes innecesarias
docker system prune -a