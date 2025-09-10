# 📓 CME StretchAI - Jupyter Notebook Guide

Guía para usar el notebook interactivo de análisis de datos.

## 🎯 **Notebook Creado: `CME_StretchAI_Data_Analysis.ipynb`**

Este notebook está diseñado específicamente para presentaciones ejecutivas con tu jefe. Incluye:

### ✨ **Características Profesionales:**

1. **🎛️ Controles Interactivos:**
   - Slider para seleccionar número de items (3-10)
   - Selector de colores para gráficos
   - Checkbox para mostrar/ocultar detalles estadísticos

2. **📊 Visualizaciones Profesionales:**
   - Gráficos de barras con estilo corporativo
   - Dos gráficos lado a lado (frecuencia y cantidad)
   - Colores y tipografías optimizadas para presentación
   - Valores mostrados en las barras

3. **📋 Resumen Ejecutivo Automático:**
   - Hallazgos principales
   - Insights de negocio
   - Recomendaciones estratégicas

4. **🔄 Actualización en Tiempo Real:**
   - Los gráficos se actualizan automáticamente al cambiar parámetros
   - Análisis dinámico sin necesidad de re-ejecutar celdas

## 🚀 **Cómo Usar el Notebook:**

### 1. **Instalar Dependencias:**
```bash
pip install -r requirements.txt
```

### 2. **Iniciar Jupyter:**
```bash
jupyter notebook
```

### 3. **Abrir el Notebook:**
- Navegar a `CME_StretchAI_Data_Analysis.ipynb`
- Hacer clic para abrir

### 4. **Ejecutar Celdas:**
- **Shift + Enter**: Ejecutar celda y avanzar
- **Ctrl + Enter**: Ejecutar celda sin avanzar
- **Cell → Run All**: Ejecutar todo el notebook

## 🎛️ **Controles Interactivos:**

### **Top N Items (Slider):**
- **Rango**: 3-10 items
- **Función**: Cambia cuántos items mostrar en el análisis
- **Actualización**: Automática al mover el slider

### **Color del Gráfico (Dropdown):**
- **Opciones**: skyblue, lightcoral, lightgreen, gold, plum, lightsteelblue
- **Función**: Personaliza el color de las barras
- **Actualización**: Automática al seleccionar

### **Mostrar Detalles (Checkbox):**
- **Función**: Muestra/oculta estadísticas detalladas
- **Incluye**: Total de items, usuarios únicos, cantidades, etc.

## 📊 **Resultados Generados:**

### **Gráficos:**
- **Archivo**: `cme_stretchai_analysis.png`
- **Formato**: PNG de alta resolución (300 DPI)
- **Tamaño**: 16x8 pulgadas (optimizado para presentación)

### **Datos:**
- **Tabla interactiva** con resultados de la consulta
- **Estadísticas detalladas** (si está habilitado)
- **Resumen ejecutivo** con insights de negocio

## 🎯 **Para Presentación con tu Jefe:**

### **Ventajas del Notebook:**
1. **Profesional**: Diseño corporativo con branding CME StretchAI
2. **Interactivo**: Puedes ajustar parámetros en tiempo real
3. **Completo**: Incluye análisis, visualizaciones y recomendaciones
4. **Exportable**: Gráficos se guardan automáticamente
5. **Documentado**: Cada sección tiene explicaciones claras

### **Flujo de Presentación Sugerido:**
1. **Mostrar objetivo** (primera celda markdown)
2. **Ejecutar análisis inicial** (celdas de configuración)
3. **Demostrar interactividad** (cambiar parámetros)
4. **Mostrar resultados** (gráficos y resumen ejecutivo)
5. **Discutir insights** (recomendaciones de negocio)

## 🔧 **Personalización:**

### **Cambiar Colores:**
```python
# En la celda de configuración, modificar:
chart_color = widgets.Dropdown(
    options=['skyblue', 'lightcoral', 'lightgreen', 'gold', 'plum', 'lightsteelblue'],
    value='skyblue',  # Color por defecto
    # ...
)
```

### **Cambiar Rango de Items:**
```python
# En la celda de configuración, modificar:
top_n_items = widgets.IntSlider(
    value=5,
    min=3,    # Mínimo
    max=10,   # Máximo
    # ...
)
```

### **Agregar Nuevos Colores:**
```python
# Agregar más opciones al dropdown:
options=['skyblue', 'lightcoral', 'lightgreen', 'gold', 'plum', 'lightsteelblue', 'orange', 'purple']
```

## 📁 **Archivos del Proyecto:**

```
cme-stretchai-grocery-api/
├── CME_StretchAI_Data_Analysis.ipynb    # Notebook principal
├── analyze_data.py                       # Script original
├── requirements.txt                      # Dependencias Python
├── JUPYTER_NOTEBOOK_GUIDE.md            # Esta guía
└── cme_stretchai_analysis.png           # Gráfico generado
```

## 🚨 **Solución de Problemas:**

### **Error de Conexión:**
- Verificar que PostgreSQL esté corriendo: `./docker-scripts.sh status`
- Verificar variables de entorno en `.env`

### **Widgets No Funcionan:**
- Instalar ipywidgets: `pip install ipywidgets`
- Habilitar extensión: `jupyter nbextension enable --py widgetsnbextension`

### **Gráficos No Se Muestran:**
- Verificar matplotlib: `pip install matplotlib seaborn`
- Reiniciar kernel del notebook

## 🎉 **¡Listo para Presentar!**

El notebook está optimizado para impresionar a tu jefe con:
- **Análisis profesional** con datos reales
- **Visualizaciones interactivas** de alta calidad
- **Insights de negocio** claros y accionables
- **Branding CME StretchAI** consistente

---

**¡Perfecto para presentaciones ejecutivas! 🎯**
