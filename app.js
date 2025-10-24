// Observatorio Energético Andalucía - JavaScript Avanzado
// Análisis de dependencia, ML, y comparativas internacionales

// Configuración
const API_BASE = '/api/v1';
let globalData = [];
let currentLang = 'es';

// Translations
const translations = {
    es: {
        loading: 'Cargando datos...',
        error: 'Error al cargar datos',
        alertHigh: 'ALERTA: Concentración de mercado crítica detectada',
        alertAnomaly: 'Se detectaron anomalías que requieren investigación',
        reportSuccess: 'Reporte enviado correctamente. Gracias por tu participación.',
        noData: 'No hay datos disponibles para esta ciudad'
    },
    en: {
        loading: 'Loading data...',
        error: 'Error loading data',
        alertHigh: 'ALERT: Critical market concentration detected',
        alertAnomaly: 'Anomalies detected requiring investigation',
        reportSuccess: 'Report submitted successfully. Thank you for your participation.',
        noData: 'No data available for this city'
    }
};

// Datos de comparación internacional (simulados - en producción vendrían de la API)
const internationalBenchmarks = {
    'Amsterdam': { euroPorHab: 45, population: 873000, ledPercent: 80, renewable: 70 },
    'Copenhagen': { euroPorHab: 52, population: 638000, ledPercent: 75, renewable: 65 },
    'Barcelona': { euroPorHab: 68, population: 1636000, ledPercent: 60, renewable: 40 },
    'Lisbon': { euroPorHab: 58, population: 545000, ledPercent: 55, renewable: 45 },
    'Lyon': { euroPorHab: 63, population: 515000, ledPercent: 65, renewable: 50 },
    'Bologna': { euroPorHab: 61, population: 390000, ledPercent: 58, renewable: 42 }
};

// Inicialización
document.addEventListener('DOMContentLoaded', async () => {
    initializeEventListeners();
    await loadData();
    updateDashboard();
});

function initializeEventListeners() {
    // City selector
    document.getElementById('city-select').addEventListener('change', () => {
        updateDashboard();
    });

    // Language selector
    document.getElementById('lang').addEventListener('change', (e) => {
        currentLang = e.target.value;
        updateDashboard();
    });

    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

    // Export buttons
    document.getElementById('btn-export-json').addEventListener('click', exportJSON);
    document.getElementById('btn-export-csv').addEventListener('click', exportCSV);
    document.getElementById('btn-export-report').addEventListener('click', exportPDF);

    // Citizen report form
    document.getElementById('report-form').addEventListener('submit', handleReportSubmit);

    // Share button
    document.getElementById('btn-share').addEventListener('click', shareContent);
}

async function loadData() {
    try {
        // En producción, esto cargaría desde tu API backend
        // Por ahora, simularemos datos realistas
        globalData = generateMockData();
        
        // Update last update timestamp
        document.getElementById('last-update').textContent = new Date().toLocaleString('es-ES');
        
    } catch (error) {
        console.error('Error loading data:', error);
        showAlert(translations[currentLang].error, 'danger');
    }
}

function generateMockData() {
    const cities = ['Almería', 'Cádiz', 'Córdoba', 'Granada', 'Huelva', 'Jaén', 'Málaga', 'Sevilla'];
    const companies = [
        'Endesa Energía',
        'Iberdrola',
        'Naturgy Energy',
        'Enel Green Power',
        'Viesgo',
        'Acciona Energía',
        'EDP España',
        'Repsol Electricidad'
    ];
    const populations = {
        'Almería': 201322,
        'Cádiz': 116027,
        'Córdoba': 326039,
        'Granada': 232770,
        'Huelva': 143837,
        'Jaén': 112999,
        'Málaga': 578460,
        'Sevilla': 688711
    };

    let data = [];
    let id = 1;

    cities.forEach(city => {
        const numContracts = Math.floor(Math.random() * 15) + 10;
        
        for (let i = 0; i < numContracts; i++) {
            const year = 2020 + Math.floor(Math.random() * 6);
            const company = companies[Math.floor(Math.random() * companies.length)];
            
            // Simular concentración realista (algunas empresas dominan)
            const isTopCompany = ['Endesa Energía', 'Iberdrola', 'Naturgy Energy'].includes(company);
            const baseAmount = populations[city] * (Math.random() * 30 + 40);
            const amount = isTopCompany ? baseAmount * 1.5 : baseAmount;
            
            // Crear algunas anomalías intencionadas
            const isAnomaly = Math.random() < 0.1;
            const finalAmount = isAnomaly ? amount * 2.5 : amount;

            data.push({
                id: id++,
                expediente: `EXP-${city.substring(0, 3).toUpperCase()}-${year}-${String(i + 1).padStart(4, '0')}`,
                ciudad: city,
                adjudicatario: company,
                importe: Math.round(finalAmount),
                anio: year,
                poblacion: populations[city],
                anomaly: isAnomaly ? -1 : 1,
                fecha: `${year}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-01`,
                objeto: `Suministro de energía eléctrica para alumbrado público`,
                hash: generateHash(`${city}-${year}-${company}-${finalAmount}`)
            });
        }
    });

    return data;
}

function generateHash(str) {
    // Simulación de hash - en producción usar crypto real
    return Array.from(str).reduce((hash, char) => {
        return ((hash << 5) - hash) + char.charCodeAt(0);
    }, 0).toString(16).substring(0, 8);
}

function updateDashboard() {
    const selectedCity = document.getElementById('city-select').value;
    const filteredData = selectedCity === 'all' 
        ? globalData 
        : globalData.filter(d => d.ciudad === selectedCity);

    if (filteredData.length === 0) {
        showAlert(translations[currentLang].noData, 'warning');
        return;
    }

    // Update metrics
    updateKeyMetrics(filteredData);
    
    // Update charts
    updateProviderConcentration(filteredData);
    updateHHIChart(filteredData);
    updateInternationalComparison(filteredData, selectedCity);
    updateAnomaliesChart(filteredData);
    updatePredictionsChart(filteredData);
    updateCO2Chart(filteredData);
    updateEfficiencyChart(filteredData);
    updateMap(filteredData, selectedCity);
    updateTimeline(filteredData);
    updateAnomalyTable(filteredData);
    
    // Check for critical alerts
    checkAlerts(filteredData);
}

function updateKeyMetrics(data) {
    // Total investment
    const totalInvestment = data.reduce((sum, d) => sum + d.importe, 0);
    document.getElementById('metric-total').textContent = formatCurrency(totalInvestment);

    // € per capita
    const uniqueCities = [...new Set(data.map(d => d.ciudad))];
    const totalPopulation = uniqueCities.reduce((sum, city) => {
        const cityData = data.find(d => d.ciudad === city);
        return sum + (cityData ? cityData.poblacion : 0);
    }, 0);
    const perCapita = totalInvestment / totalPopulation;
    document.getElementById('metric-capita').textContent = formatCurrency(perCapita);

    // Market concentration
    const concentration = calculateMarketConcentration(data);
    document.getElementById('metric-providers').textContent = `${concentration.toFixed(1)}%`;
    
    // Update badge based on concentration
    const badge = document.getElementById('metric-providers-badge');
    if (concentration > 70) {
        badge.className = 'metric-badge badge-danger alert-critical';
        badge.textContent = '! Crítico';
    } else if (concentration > 50) {
        badge.className = 'metric-badge badge-warning';
        badge.textContent = '⚠ Alto';
    } else {
        badge.className = 'metric-badge badge-success';
        badge.textContent = '✓ Normal';
    }

    // Anomalies
    const anomalies = data.filter(d => d.anomaly === -1).length;
    document.getElementById('metric-anomalies').textContent = anomalies;
}

function calculateMarketConcentration(data) {
    const companyTotals = {};
    data.forEach(d => {
        companyTotals[d.adjudicatario] = (companyTotals[d.adjudicatario] || 0) + d.importe;
    });
    
    const total = Object.values(companyTotals).reduce((a, b) => a + b, 0);
    const topThree = Object.values(companyTotals)
        .sort((a, b) => b - a)
        .slice(0, 3)
        .reduce((a, b) => a + b, 0);
    
    return (topThree / total) * 100;
}

function calculateHHI(data) {
    const companyTotals = {};
    data.forEach(d => {
        companyTotals[d.adjudicatario] = (companyTotals[d.adjudicatario] || 0) + d.importe;
    });
    
    const total = Object.values(companyTotals).reduce((a, b) => a + b, 0);
    
    const hhi = Object.values(companyTotals).reduce((sum, amount) => {
        const marketShare = (amount / total) * 100;
        return sum + (marketShare ** 2);
    }, 0);
    
    return Math.round(hhi);
}

function updateProviderConcentration(data) {
    const companyTotals = {};
    data.forEach(d => {
        companyTotals[d.adjudicatario] = (companyTotals[d.adjudicatario] || 0) + d.importe;
    });
    
    const sorted = Object.entries(companyTotals)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8);
    
    const trace = {
        x: sorted.map(([company]) => company),
        y: sorted.map(([, amount]) => amount),
        type: 'bar',
        marker: {
            color: sorted.map((_, i) => i < 3 ? '#DC2626' : '#667eea'),
            opacity: 0.8
        }
    };
    
    const layout = {
        margin: { t: 20, b: 100, l: 80, r: 20 },
        xaxis: { tickangle: -45 },
        yaxis: { title: 'Importe Total (€)' },
        font: { family: 'Inter' }
    };
    
    Plotly.newPlot('chart-provider-concentration', [trace], layout, { responsive: true });
}

function updateHHIChart(data) {
    const cities = [...new Set(data.map(d => d.ciudad))];
    const hhiValues = cities.map(city => {
        const cityData = data.filter(d => d.ciudad === city);
        return calculateHHI(cityData);
    });
    
    const colors = hhiValues.map(hhi => {
        if (hhi > 2500) return '#DC2626'; // Red
        if (hhi > 1500) return '#F59E0B'; // Yellow
        return '#10B981'; // Green
    });
    
    const trace = {
        x: cities,
        y: hhiValues,
        type: 'bar',
        marker: { color: colors },
        text: hhiValues.map(v => v.toString()),
        textposition: 'outside'
    };
    
    const layout = {
        margin: { t: 40, b: 100, l: 60, r: 20 },
        shapes: [
            {
                type: 'line',
                x0: -0.5,
                x1: cities.length - 0.5,
                y0: 2500,
                y1: 2500,
                line: { color: '#DC2626', width: 2, dash: 'dash' }
            },
            {
                type: 'line',
                x0: -0.5,
                x1: cities.length - 0.5,
                y0: 1500,
                y1: 1500,
                line: { color: '#F59E0B', width: 2, dash: 'dash' }
            }
        ],
        annotations: [
            {
                x: cities.length - 1,
                y: 2500,
                text: 'Alta concentración',
                showarrow: false,
                xanchor: 'right',
                yanchor: 'bottom'
            }
        ],
        xaxis: { tickangle: -45 },
        yaxis: { title: 'Índice HHI' },
        font: { family: 'Inter' }
    };
    
    Plotly.newPlot('chart-hhi', [trace], layout, { responsive: true });
}

function updateInternationalComparison(data, selectedCity) {
    const andalusianCities = {};
    
    if (selectedCity === 'all') {
        const cities = [...new Set(data.map(d => d.ciudad))];
        cities.forEach(city => {
            const cityData = data.filter(d => d.ciudad === city);
            const total = cityData.reduce((sum, d) => sum + d.importe, 0);
            const population = cityData[0]?.poblacion || 1;
            andalusianCities[city] = total / population;
        });
    } else {
        const cityData = data.filter(d => d.ciudad === selectedCity);
        const total = cityData.reduce((sum, d) => sum + d.importe, 0);
        const population = cityData[0]?.poblacion || 1;
        andalusianCities[selectedCity] = total / population;
    }
    
    // Combine with international benchmarks
    const allCities = { ...andalusianCities };
    Object.keys(internationalBenchmarks).forEach(city => {
        allCities[city] = internationalBenchmarks[city].euroPorHab;
    });
    
    const cities = Object.keys(allCities);
    const values = Object.values(allCities);
    const colors = cities.map(city => 
        Object.keys(andalusianCities).includes(city) ? '#667eea' : '#94a3b8'
    );
    
    const trace = {
        x: cities,
        y: values,
        type: 'bar',
        marker: { color: colors },
        text: values.map(v => v.toFixed(1)),
        textposition: 'outside'
    };
    
    const layout = {
        margin: { t: 20, b: 120, l: 60, r: 20 },
        xaxis: { tickangle: -45 },
        yaxis: { title: '€ por Habitante' },
        font: { family: 'Inter' },
        shapes: [
            {
                type: 'line',
                x0: -0.5,
                x1: cities.length - 0.5,
                y0: 65,
                y1: 65,
                line: { color: '#10B981', width: 2, dash: 'dash' }
            }
        ],
        annotations: [
            {
                x: cities.length - 1,
                y: 65,
                text: 'Promedio EU',
                showarrow: false,
                xanchor: 'right',
                yanchor: 'bottom'
            }
        ]
    };
    
    Plotly.newPlot('chart-international', [trace], layout, { responsive: true });
}

function updateAnomaliesChart(data) {
    const years = [...new Set(data.map(d => d.anio))].sort();
    
    const normalData = years.map(year => {
        return data.filter(d => d.anio === year && d.anomaly === 1).length;
    });
    
    const anomaliesData = years.map(year => {
        return data.filter(d => d.anio === year && d.anomaly === -1).length;
    });
    
    const trace1 = {
        x: years,
        y: normalData,
        name: 'Contratos Normales',
        type: 'bar',
        marker: { color: '#10B981' }
    };
    
    const trace2 = {
        x: years,
        y: anomaliesData,
        name: 'Anomalías Detectadas',
        type: 'bar',
        marker: { color: '#DC2626' }
    };
    
    const layout = {
        barmode: 'stack',
        margin: { t: 20, b: 60, l: 60, r: 20 },
        xaxis: { title: 'Año' },
        yaxis: { title: 'Número de Contratos' },
        font: { family: 'Inter' },
        legend: { orientation: 'h', y: -0.2 }
    };
    
    Plotly.newPlot('chart-anomalies', [trace1, trace2], layout, { responsive: true });
}

function updatePredictionsChart(data) {
    const years = [...new Set(data.map(d => d.anio))].sort();
    const totals = years.map(year => {
        return data.filter(d => d.anio === year).reduce((sum, d) => sum + d.importe, 0);
    });
    
    // Simple linear prediction for next 2 years
    const n = totals.length;
    const sumX = years.reduce((a, b) => a + b, 0);
    const sumY = totals.reduce((a, b) => a + b, 0);
    const sumXY = years.reduce((sum, year, i) => sum + year * totals[i], 0);
    const sumX2 = years.reduce((sum, year) => sum + year * year, 0);
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    
    const predictedYears = [years[years.length - 1] + 1, years[years.length - 1] + 2];
    const predictions = predictedYears.map(year => slope * year + intercept);
    
    const trace1 = {
        x: years,
        y: totals,
        name: 'Datos Históricos',
        type: 'scatter',
        mode: 'lines+markers',
        line: { color: '#667eea', width: 3 },
        marker: { size: 8 }
    };
    
    const trace2 = {
        x: predictedYears,
        y: predictions,
        name: 'Predicción',
        type: 'scatter',
        mode: 'lines+markers',
        line: { color: '#F59E0B', width: 3, dash: 'dash' },
        marker: { size: 8 }
    };
    
    const layout = {
        margin: { t: 20, b: 60, l: 80, r: 20 },
        xaxis: { title: 'Año' },
        yaxis: { title: 'Inversión Total (€)' },
        font: { family: 'Inter' },
        legend: { orientation: 'h', y: -0.2 }
    };
    
    Plotly.newPlot('chart-predictions', [trace1, trace2], layout, { responsive: true });
}

function updateCO2Chart(data) {
    const cities = [...new Set(data.map(d => d.ciudad))];
    
    // Estimate CO2 savings based on investment (simplified)
    const co2Savings = cities.map(city => {
        const cityData = data.filter(d => d.ciudad === city);
        const total = cityData.reduce((sum, d) => sum + d.importe, 0);
        // Assume 0.3 tons CO2 saved per 1000€ invested in LED (approximation)
        return (total / 1000) * 0.3;
    });
    
    const trace = {
        x: cities,
        y: co2Savings,
        type: 'bar',
        marker: {
            color: co2Savings,
            colorscale: 'Greens',
            showscale: true,
            colorbar: { title: 'Tons CO₂' }
        }
    };
    
    const layout = {
        margin: { t: 20, b: 100, l: 60, r: 80 },
        xaxis: { tickangle: -45 },
        yaxis: { title: 'Toneladas CO₂ Ahorradas (estimado)' },
        font: { family: 'Inter' }
    };
    
    Plotly.newPlot('chart-co2', [trace], layout, { responsive: true });
}

function updateEfficiencyChart(data) {
    const cities = [...new Set(data.map(d => d.ciudad))];
    
    // Calculate efficiency score (lower €/habitante with higher investment = better)
    const efficiencyScores = cities.map(city => {
        const cityData = data.filter(d => d.ciudad === city);
        const total = cityData.reduce((sum, d) => sum + d.importe, 0);
        const population = cityData[0]?.poblacion || 1;
        const perCapita = total / population;
        
        // Normalize to 0-100 scale (lower perCapita = higher score)
        const maxPerCapita = 150;
        const score = Math.max(0, 100 - (perCapita / maxPerCapita * 100));
        return score;
    });
    
    const trace = {
        type: 'scatterpolar',
        r: efficiencyScores,
        theta: cities,
        fill: 'toself',
        marker: { color: '#667eea' }
    };
    
    const layout = {
        polar: {
            radialaxis: {
                visible: true,
                range: [0, 100]
            }
        },
        margin: { t: 40, b: 40, l: 80, r: 80 },
        font: { family: 'Inter' }
    };
    
    Plotly.newPlot('chart-efficiency', [trace], layout, { responsive: true });
}

function updateMap(data, selectedCity) {
    // Clear existing map
    const mapContainer = document.getElementById('map-interactive');
    mapContainer.innerHTML = '';
    
    const map = L.map('map-interactive').setView([37.25, -5.5], 7);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    const coords = {
        'Almería': [36.84, -2.46],
        'Cádiz': [36.53, -6.29],
        'Córdoba': [37.89, -4.78],
        'Granada': [37.18, -3.60],
        'Huelva': [37.26, -6.95],
        'Jaén': [37.77, -3.79],
        'Málaga': [36.72, -4.42],
        'Sevilla': [37.39, -5.98]
    };
    
    Object.keys(coords).forEach(city => {
        if (selectedCity === 'all' || selectedCity === city) {
            const cityData = data.filter(d => d.ciudad === city);
            if (cityData.length > 0) {
                const total = cityData.reduce((sum, d) => sum + d.importe, 0);
                const population = cityData[0].poblacion;
                const perCapita = (total / population).toFixed(2);
                const hhi = calculateHHI(cityData);
                const anomalies = cityData.filter(d => d.anomaly === -1).length;
                
                const icon = L.divIcon({
                    className: 'custom-marker',
                    html: `<div style="background: ${hhi > 2500 ? '#DC2626' : hhi > 1500 ? '#F59E0B' : '#10B981'}; 
                            width: 30px; height: 30px; border-radius: 50%; 
                            display: flex; align-items: center; justify-content: center;
                            color: white; font-weight: bold; border: 3px solid white;
                            box-shadow: 0 2px 8px rgba(0,0,0,0.3);">
                            ${city.substring(0, 1)}
                        </div>`
                });
                
                const marker = L.marker(coords[city], { icon }).addTo(map);
                
                marker.bindPopup(`
                    <div style="font-family: Inter; min-width: 200px;">
                        <h3 style="margin: 0 0 10px 0; font-size: 16px; font-weight: bold; color: #667eea;">
                            ${city}
                        </h3>
                        <div style="font-size: 14px; line-height: 1.6;">
                            <p><strong>€/hab:</strong> ${perCapita}€</p>
                            <p><strong>Población:</strong> ${population.toLocaleString()}</p>
                            <p><strong>HHI:</strong> ${hhi}</p>
                            <p><strong>Anomalías:</strong> <span style="color: ${anomalies > 0 ? '#DC2626' : '#10B981'};">${anomalies}</span></p>
                        </div>
                    </div>
                `);
            }
        }
    });
}

function updateTimeline(data) {
    const timeline = document.getElementById('timeline-content');
    
    // Find significant events
    const events = [];
    
    // Major contracts
    const majorContracts = data
        .filter(d => d.importe > 1000000)
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
        .slice(0, 5);
    
    majorContracts.forEach(contract => {
        events.push({
            date: new Date(contract.fecha),
            title: `Contrato Mayor: ${contract.ciudad}`,
            description: `${contract.adjudicatario} - ${formatCurrency(contract.importe)}`,
            type: 'contract'
        });
    });
    
    // Anomalies
    const recentAnomalies = data
        .filter(d => d.anomaly === -1)
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
        .slice(0, 3);
    
    recentAnomalies.forEach(anomaly => {
        events.push({
            date: new Date(anomaly.fecha),
            title: `Anomalía Detectada: ${anomaly.ciudad}`,
            description: `Importe atípico de ${formatCurrency(anomaly.importe)}`,
            type: 'anomaly'
        });
    });
    
    // Sort by date
    events.sort((a, b) => b.date - a.date);
    
    timeline.innerHTML = events.map((event, index) => `
        <div class="timeline-item">
            <div class="timeline-dot ${event.type === 'anomaly' ? 'bg-red-600' : 'bg-purple-600'}"></div>
            <div class="bg-gray-50 p-4 rounded-lg">
                <div class="flex items-start justify-between mb-2">
                    <h4 class="font-bold text-gray-800">${event.title}</h4>
                    <span class="text-sm text-gray-500">${event.date.toLocaleDateString('es-ES')}</span>
                </div>
                <p class="text-gray-600 text-sm">${event.description}</p>
            </div>
        </div>
    `).join('');
}

function updateAnomalyTable(data) {
    const anomalies = data.filter(d => d.anomaly === -1).slice(0, 10);
    
    if (anomalies.length === 0) {
        document.getElementById('anomaly-table').innerHTML = '<p class="text-gray-500">No se detectaron anomalías en este conjunto de datos.</p>';
        return;
    }
    
    const table = `
        <table class="w-full">
            <thead class="bg-gray-100">
                <tr>
                    <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">Expediente</th>
                    <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">Ciudad</th>
                    <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">Empresa</th>
                    <th class="px-4 py-3 text-right text-sm font-semibold text-gray-700">Importe</th>
                    <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">Motivo</th>
                </tr>
            </thead>
            <tbody>
                ${anomalies.map((a, i) => `
                    <tr class="${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}">
                        <td class="px-4 py-3 text-sm text-gray-800">${a.expediente}</td>
                        <td class="px-4 py-3 text-sm text-gray-800">${a.ciudad}</td>
                        <td class="px-4 py-3 text-sm text-gray-800">${a.adjudicatario}</td>
                        <td class="px-4 py-3 text-sm text-right font-semibold text-red-600">${formatCurrency(a.importe)}</td>
                        <td class="px-4 py-3 text-sm text-gray-600">Importe significativamente superior al promedio</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
    
    document.getElementById('anomaly-table').innerHTML = table;
}

function checkAlerts(data) {
    const concentration = calculateMarketConcentration(data);
    const anomalies = data.filter(d => d.anomaly === -1).length;
    
    if (concentration > 70) {
        showAlert(translations[currentLang].alertHigh, 'danger');
    }
    
    if (anomalies > 5) {
        setTimeout(() => {
            showAlert(translations[currentLang].alertAnomaly, 'warning');
        }, 1000);
    }
}

function showAlert(message, type) {
    const banner = document.getElementById('alert-banner');
    const alertText = document.getElementById('alert-text');
    
    banner.className = type === 'danger' ? 'bg-red-600 text-white py-3 px-6' : 'bg-yellow-500 text-white py-3 px-6';
    alertText.textContent = message;
    banner.classList.remove('hidden');
    
    setTimeout(() => {
        banner.classList.add('hidden');
    }, 5000);
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    // Could implement full dark mode here
}

async function handleReportSubmit(e) {
    e.preventDefault();
    
    const report = {
        city: document.getElementById('report-city').value,
        location: document.getElementById('report-location').value,
        description: document.getElementById('report-description').value,
        category: document.getElementById('report-category').value,
        timestamp: new Date().toISOString()
    };
    
    try {
        // En producción, esto enviaría al backend
        // await fetch(`${API_BASE}/reportes`, {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(report)
        // });
        
        console.log('Report submitted:', report);
        alert(translations[currentLang].reportSuccess);
        e.target.reset();
    } catch (error) {
        console.error('Error submitting report:', error);
        alert('Error al enviar el reporte. Por favor, inténtalo de nuevo.');
    }
}

function exportJSON() {
    const selectedCity = document.getElementById('city-select').value;
    const data = selectedCity === 'all' 
        ? globalData 
        : globalData.filter(d => d.ciudad === selectedCity);
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    downloadFile(blob, `observatorio-energetico-${selectedCity}-${Date.now()}.json`);
}

function exportCSV() {
    const selectedCity = document.getElementById('city-select').value;
    const data = selectedCity === 'all' 
        ? globalData 
        : globalData.filter(d => d.ciudad === selectedCity);
    
    const headers = ['Expediente', 'Ciudad', 'Adjudicatario', 'Importe', 'Año', 'Población', 'Anomalía', 'Hash'];
    const rows = data.map(d => [
        d.expediente,
        d.ciudad,
        d.adjudicatario,
        d.importe,
        d.anio,
        d.poblacion,
        d.anomaly === -1 ? 'Sí' : 'No',
        d.hash
    ]);
    
    const csv = [
        headers.join(','),
        ...rows.map(row => row.join(','))
    ].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    downloadFile(blob, `observatorio-energetico-${selectedCity}-${Date.now()}.csv`);
}

function exportPDF() {
    alert('Generación de PDF en desarrollo. Usa las opciones JSON/CSV por ahora.');
    // Implementar con jsPDF + html2canvas
}

function shareContent() {
    const url = window.location.href;
    const text = 'Descubre el Observatorio Energético Andalucía - Transparencia en contratos públicos';
    
    if (navigator.share) {
        navigator.share({
            title: 'Observatorio Energético Andalucía',
            text: text,
            url: url
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(`${text}\n${url}`);
        alert('Enlace copiado al portapapeles');
    }
}

function downloadFile(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}
