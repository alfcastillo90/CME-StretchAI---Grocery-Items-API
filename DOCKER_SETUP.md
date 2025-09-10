# 🐳 CME StretchAI - Docker Setup Guide

Esta guía te ayudará a configurar PostgreSQL usando Docker para el proyecto CME StretchAI Grocery API.

## 📋 Prerrequisitos

- Docker instalado en tu sistema
- Docker Compose instalado
- pgAdmin (ya lo tienes instalado)

## 🚀 Inicio Rápido

### 1. Iniciar PostgreSQL con Docker

```bash
# Iniciar el contenedor de PostgreSQL
./docker-scripts.sh start
```

Esto iniciará PostgreSQL en el puerto **5435** con la siguiente configuración:
- **Host**: localhost
- **Puerto**: 5435
- **Base de datos**: cme_stretchai_grocery
- **Usuario**: postgres
- **Contraseña**: password

### 2. Verificar que PostgreSQL esté funcionando

```bash
# Ver el estado del contenedor
./docker-scripts.sh status

# Ver los logs
./docker-scripts.sh logs
```

### 3. Conectar con pgAdmin

En tu pgAdmin existente, agrega un nuevo servidor con estos datos:

- **Nombre**: CME StretchAI
- **Host**: localhost
- **Puerto**: 5435
- **Base de datos**: cme_stretchai_grocery
- **Usuario**: postgres
- **Contraseña**: password

## 🛠️ Comandos Disponibles

```bash
# Iniciar PostgreSQL
./docker-scripts.sh start

# Detener PostgreSQL
./docker-scripts.sh stop

# Reiniciar PostgreSQL
./docker-scripts.sh restart

# Ver logs en tiempo real
./docker-scripts.sh logs

# Ver estado del contenedor
./docker-scripts.sh status

# Limpiar recursos Docker
./docker-scripts.sh clean

# Ejecutar migraciones (después de instalar dependencias)
./docker-scripts.sh migrate

# Poblar base de datos con datos de ejemplo
./docker-scripts.sh seed
```

## 📊 Configuración de la Base de Datos

### Estructura del Contenedor

- **Imagen**: postgres:15-alpine (ligera y eficiente)
- **Nombre del contenedor**: cme-stretchai-postgres
- **Volumen persistente**: Los datos se mantienen entre reinicios
- **Health check**: Verificación automática de salud del servicio

### Scripts de Inicialización

El directorio `init-scripts/` contiene scripts SQL que se ejecutan automáticamente cuando el contenedor se inicia por primera vez.

## 🔧 Configuración del Proyecto

### Variables de Entorno

Copia el archivo de configuración para Docker:

```bash
cp env.docker .env
```

### Instalar Dependencias

```bash
npm install
```

### Ejecutar Migraciones

```bash
# Usar el script de Docker
./docker-scripts.sh migrate

# O manualmente
npm run migrate
```

## 🧪 Probar la Configuración

### 1. Verificar Conexión

```bash
# Verificar que el contenedor esté corriendo
docker ps

# Deberías ver algo como:
# CONTAINER ID   IMAGE              COMMAND                  CREATED         STATUS         PORTS                    NAMES
# abc123def456   postgres:15-alpine "docker-entrypoint.s…"   2 minutes ago   Up 2 minutes   0.0.0.0:5435->5432/tcp   cme-stretchai-postgres
```

### 2. Probar Conexión desde la Aplicación

```bash
# Iniciar la API
npm run dev
```

La API debería conectarse exitosamente a PostgreSQL.

### 3. Probar desde pgAdmin

- Abre pgAdmin
- Agrega el servidor con los datos mencionados arriba
- Deberías poder ver la base de datos `cme_stretchai_grocery`

## 🚨 Solución de Problemas

### Puerto 5435 ya está en uso

```bash
# Ver qué está usando el puerto
sudo lsof -i :5435

# Cambiar el puerto en docker-compose.yml si es necesario
# Cambiar "5435:5432" por "5436:5432" (o el puerto que prefieras)
```

### Contenedor no inicia

```bash
# Ver logs detallados
docker-compose logs postgres

# Limpiar y reiniciar
./docker-scripts.sh clean
./docker-scripts.sh start
```

### No se puede conectar desde la aplicación

1. Verifica que el contenedor esté corriendo: `./docker-scripts.sh status`
2. Verifica las variables de entorno en `.env`
3. Asegúrate de que el puerto 5435 esté disponible

## 📁 Estructura de Archivos Docker

```
cme-stretchai-grocery-api/
├── docker-compose.yml          # Configuración de Docker Compose
├── docker-scripts.sh           # Scripts de gestión de Docker
├── env.docker                  # Variables de entorno para Docker
├── init-scripts/               # Scripts de inicialización SQL
│   └── 01-init-db.sql         # Script de inicialización
└── DOCKER_SETUP.md            # Esta guía
```

## 🎯 Próximos Pasos

Una vez que PostgreSQL esté funcionando:

1. ✅ **Base de datos lista** - PostgreSQL corriendo en Docker
2. 🔄 **Ejecutar migraciones** - `./docker-scripts.sh migrate`
3. 🚀 **Iniciar la API** - `npm run dev`
4. 🧪 **Probar endpoints** - Usar Postman o curl
5. 📊 **Ejecutar análisis** - `python analyze_data.py`

---

**¡PostgreSQL está listo para CME StretchAI! 🎉**
