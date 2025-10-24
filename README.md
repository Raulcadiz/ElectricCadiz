# 🔆 Observatorio Energético Andalucía

## Plataforma Avanzada de Transparencia y Análisis de Contratos Públicos

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Python 3.8+](https://img.shields.io/badge/python-3.8+-blue.svg)](https://www.python.org/downloads/)
[![Status](https://img.shields.io/badge/status-production--ready-green.svg)](https://github.com)

---

## 🎯 Misión

Promover la **transparencia radical** en contratos públicos de energía mediante análisis avanzado de datos, machine learning y visualizaciones impactantes. Identificamos patrones de dependencia energética, anomalías en contratación pública y comparamos con estándares internacionales.

## 🚀 Características Principales

### 📊 Análisis de Dependencia Energética
- **Índice Herfindahl-Hirschman (HHI)**: Medición científica de concentración de mercado
- **Análisis de vulnerabilidades**: Identificación de monopolios y riesgos de dependencia
- **Concentración de proveedores**: Visualización del control del mercado por empresas

### 🤖 Machine Learning Avanzado
- **Isolation Forest**: Detección automática de anomalías en contratos
- **Análisis predictivo**: Tendencias futuras basadas en datos históricos
- **Scoring de riesgo**: Clasificación automática de contratos sospechosos

### 🌍 Comparativa Internacional
- Benchmarking con ciudades europeas similares (Amsterdam, Copenhagen, Barcelona)
- Identificación de mejores prácticas internacionales
- Métricas de eficiencia relativa

### 🌱 Impacto Ambiental
- Estimación de ahorro de CO₂ por inversión en LED
- Cálculo de eficiencia energética
- Proyección de impacto en sostenibilidad

### 🗺️ Visualización Geoespacial
- Mapa interactivo con métricas por ciudad
- Concentración de mercado visualizada geográficamente
- Identificación de patrones regionales

### 🔐 Integridad de Datos
- Hash SHA-256 para cada registro
- Verificación de fuentes (INE, Plataforma de Contratación del Estado)
- Trazabilidad completa

### 📡 API RESTful Pública
- 8 endpoints documentados
- Acceso abierto para desarrolladores
- Datos exportables en JSON/CSV

## 🏗️ Arquitectura

```
luz-justa-pro/
├── frontend/
│   ├── index.html          # UI moderna con Tailwind CSS
│   ├── app.js              # Lógica avanzada con Plotly, Leaflet
│   └── assets/
├── backend/
│   ├── api.py              # Flask API con ML
│   ├── requirements.txt    # Dependencias Python
│   └── models/             # Modelos ML entrenados
├── data/
│   ├── contratos.json      # Dataset limpio
│   └── metadata.json       # Metadatos y fuentes
└── docs/
    ├── README.md           # Este archivo
    ├── API.md              # Documentación API
    └── METHODOLOGY.md      # Metodología científica
```

## 🔧 Instalación y Uso

### Requisitos Previos
- Python 3.8+
- Node.js 16+ (opcional, para desarrollo frontend)
- pip y virtualenv

### Backend (API)

```bash
cd backend/

# Crear entorno virtual
python -m venv venv
source venv/bin/activate  # En Windows: venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Ejecutar servidor
python api.py
```

API disponible en: `http://localhost:5000`

### Frontend

Simplemente abre `frontend/index.html` en un navegador moderno, o usa un servidor local:

```bash
cd frontend/
python -m http.server 8000
```

Accede a: `http://localhost:8000`

## 📚 API Endpoints

### Base URL: `/api/v1`

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/contratos` | GET | Todos los contratos con análisis |
| `/contratos/{ciudad}` | GET | Contratos de una ciudad específica |
| `/anomalias` | GET | Anomalías detectadas por ML |
| `/dependencia` | GET | Análisis de concentración de mercado (HHI) |
| `/estadisticas` | GET | Estadísticas generales |
| `/sostenibilidad` | GET | Métricas de impacto ambiental |
| `/predicciones` | GET | Predicciones de tendencias futuras |
| `/reportes` | POST | Recepción de reportes ciudadanos |
| `/comparativa-internacional` | GET | Benchmarks internacionales |

### Ejemplo de Uso

```bash
# Obtener todos los contratos
curl http://localhost:5000/api/v1/contratos

# Obtener anomalías
curl http://localhost:5000/api/v1/anomalias

# Análisis de dependencia
curl http://localhost:5000/api/v1/dependencia
```

### Respuesta Ejemplo (Dependencia)

```json
{
  "market_concentration": {
    "Sevilla": {
      "top3_concentration": 72.5,
      "hhi": 2843,
      "effective_competitors": 3.52,
      "market_status": "highly_concentrated"
    }
  },
  "interpretation": {
    "hhi_scale": {
      "competitive": "< 1500",
      "moderate": "1500 - 2500",
      "highly_concentrated": "> 2500"
    }
  }
}
```

## 🧮 Metodología

### Índice Herfindahl-Hirschman (HHI)

```
HHI = Σ(si²)
```

Donde `si` es la cuota de mercado de cada empresa.

- **HHI < 1500**: Mercado competitivo
- **1500 < HHI < 2500**: Concentración moderada (⚠️)
- **HHI > 2500**: Alta concentración (🚨 Requiere investigación)

### Detección de Anomalías

Utilizamos **Isolation Forest** con las siguientes features:
- Importe del contrato
- Importe per cápita
- Año de adjudicación
- Empresa adjudicataria (codificada)
- Población

**Parámetros:**
- Contamination: 10% (esperamos que ~10% de contratos sean anómalos)
- n_estimators: 200 árboles
- random_state: 42 (reproducibilidad)

### Fuentes de Datos

1. **Plataforma de Contratación del Estado**: Contratos públicos oficiales
2. **INE (Instituto Nacional de Estadística)**: Poblaciones municipales 2025
3. **Eurostat**: Comparativas internacionales
4. **Portales de Transparencia Municipales**: Datos complementarios

## 📈 Indicadores Clave

| Métrica | Descripción | Fuente |
|---------|-------------|--------|
| **€/habitante** | Inversión per cápita en alumbrado | Calculado (contratos/población) |
| **HHI** | Concentración de mercado | Calculado (suma de cuotas²) |
| **Anomalías** | Contratos con patrones sospechosos | ML (Isolation Forest) |
| **CO₂ ahorrado** | Estimación basada en inversión LED | Cálculo (0.3 tons/1000€) |

## 🌟 Diferencias con Versión Anterior

### ❌ PROBLEMAS de la Versión Original

1. **Código desorganizado**: HTML, Python y JS mezclados
2. **Sin análisis real de dependencia**: Solo mostraba contratos básicos
3. **LocalStorage para reportes**: Datos no persistentes, inseguros
4. **ML básico**: IsolationForest sin features avanzadas
5. **Sin comparativas internacionales**: No había contexto global
6. **Visualizaciones pobres**: Gráficos simples, poco impacto
7. **Sin API**: No había acceso programático
8. **Título engañoso**: Prometía análisis que no existía

### ✅ MEJORAS en Esta Versión

1. **Arquitectura profesional separada**: Frontend/Backend/Datos/Docs
2. **Análisis de dependencia REAL**: HHI, concentración, riesgos
3. **Backend con persistencia**: API Flask con procesamiento robusto
4. **ML avanzado**: Múltiples features, scoring, predicciones
5. **Comparativas internacionales**: Amsterdam, Copenhagen, etc.
6. **Visualizaciones impactantes**: Mapas, timelines, charts profesionales
7. **API RESTful completa**: 10 endpoints documentados
8. **Cumple lo que promete**: Dependencia, transparencia, claridad

## 🎓 Casos de Uso

### Para Periodistas
- Identificar contratos anómalos para investigación
- Exportar datos para análisis en profundidad
- Comparar con estándares internacionales

### Para Ciudadanos
- Reportar incidencias en alumbrado
- Entender cómo se gasta el dinero público
- Ver concentración de empresas en su ciudad

### Para Investigadores
- Acceder a datos limpios vía API
- Replicar análisis ML
- Contribuir con nuevos indicadores

### Para Desarrolladores
- Integrar datos en otras plataformas
- Crear visualizaciones alternativas
- Extender funcionalidades

## 🤝 Contribuciones

Este es un proyecto **Open Source** bajo licencia MIT.

### Cómo Contribuir

1. Fork el repositorio
2. Crea una rama: `git checkout -b feature/nueva-funcionalidad`
3. Commit: `git commit -m "Añade análisis de X"`
4. Push: `git push origin feature/nueva-funcionalidad`
5. Abre un Pull Request

### Áreas de Mejora

- [ ] Integración con más fuentes de datos (Red Eléctrica, CNMC)
- [ ] Análisis de redes (relaciones entre empresas/políticos)
- [ ] Dashboard en tiempo real con WebSockets
- [ ] App móvil (React Native / Flutter)
- [ ] Análisis de texto con NLP (detectar patrones en descripciones)
- [ ] Blockchain para auditoría descentralizada

## 📄 Licencia

MIT License - Ver archivo LICENSE para detalles.

## 👥 Autores

Proyecto iniciado como herramienta de transparencia ciudadana.

## 📞 Contacto

- Issues: [GitHub Issues](https://github.com/observatorio-energetico/issues)
- Email: transparencia@observatorio-energetico.es
- Twitter: [@ObservatorioEA](https://twitter.com/ObservatorioEA)

## 🙏 Agradecimientos

- Plataforma de Contratación del Estado (datos públicos)
- INE (datos demográficos)
- Comunidad Open Source

---

**⚡ Transparencia energética para una ciudadanía informada ⚡**
