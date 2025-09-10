# 📊 CME StretchAI - Sample Data

Esta documentación describe los datos de ejemplo que se han insertado en la base de datos para testing y demostración.

## 👥 Usuarios de Ejemplo

Se han creado **3 usuarios** con las siguientes credenciales:

| ID | Email | Password | Descripción |
|----|-------|----------|-------------|
| 1 | `john.doe@cme-stretchai.com` | `password123` | Usuario principal de prueba |
| 2 | `jane.smith@cme-stretchai.com` | `demo456` | Usuario secundario |
| 3 | `mike.wilson@cme-stretchai.com` | `test789` | Usuario terciario |

## 🛒 Grocery Items de Ejemplo

Se han creado **15 items** distribuidos entre los 3 usuarios:

### 📈 Distribución por Usuario:
- **John Doe**: 5 items
- **Jane Smith**: 5 items  
- **Mike Wilson**: 5 items

### 🏪 Distribución por Tienda:
- **Woolworths**: 8 items
- **Coles**: 7 items

### 🍎 Items Más Frecuentes (para análisis):
1. **Apples** - 3 veces (diferentes usuarios)
2. **Milk** - 2 veces
3. **Bananas** - 2 veces

## 🧪 Datos para Testing

### Login de Prueba:
```bash
# Usuario 1
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@cme-stretchai.com",
    "password": "password123"
  }'

# Usuario 2
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jane.smith@cme-stretchai.com",
    "password": "demo456"
  }'

# Usuario 3
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "mike.wilson@cme-stretchai.com",
    "password": "test789"
  }'
```

### Items de Ejemplo por Usuario:

#### John Doe (ID: 1):
- Apples (5) - Woolworths
- Milk (2) - Coles
- Bread (3) - Woolworths
- Bananas (8) - Coles
- Eggs (12) - Woolworths

#### Jane Smith (ID: 2):
- Apples (3) - Coles
- Chicken (2) - Woolworths
- Rice (1) - Coles
- Tomatoes (6) - Woolworths
- Milk (1) - Coles

#### Mike Wilson (ID: 3):
- Apples (4) - Woolworths
- Beef (1) - Coles
- Pasta (2) - Woolworths
- Cheese (1) - Coles
- Bananas (5) - Woolworths

## 📊 Análisis de Datos

### Para el Script de Python:
Los datos están diseñados para mostrar análisis interesantes:

- **Apples** aparece 3 veces (más frecuente)
- **Milk** y **Bananas** aparecen 2 veces cada uno
- Distribución equilibrada entre **Woolworths** y **Coles**
- Cantidades variadas para mostrar diferentes patrones de compra

### Consultas Útiles:

```sql
-- Items más frecuentes
SELECT name, COUNT(*) as frequency 
FROM grocery_items 
GROUP BY name 
ORDER BY frequency DESC;

-- Distribución por tienda
SELECT store, COUNT(*) as items_count 
FROM grocery_items 
GROUP BY store;

-- Items por usuario
SELECT u.email, COUNT(gi.id) as items_count 
FROM users u 
LEFT JOIN grocery_items gi ON u.id = gi.user_id 
GROUP BY u.id, u.email;
```

## 🔄 Reiniciar Datos

Para limpiar y repoblar la base de datos:

```bash
# Limpiar datos existentes
npm run migrate:rollback
npm run migrate

# Repoblar con datos de ejemplo
npm run seed
```

## 🎯 Próximos Pasos

Con estos datos puedes:

1. **Probar la API** con usuarios reales
2. **Ejecutar el análisis de Python** para ver gráficos
3. **Demostrar funcionalidades** con datos realistas
4. **Probar autenticación** con múltiples usuarios
5. **Verificar permisos** (cada usuario solo ve sus items)

---

**¡Datos listos para CME StretchAI! 🎉**
