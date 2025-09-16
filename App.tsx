import React, { useEffect, useRef, useState } from 'react';

// Assuming Chart.js is loaded via script tag in index.html
declare const Chart: any;

const ReportsScreen: React.FC = () => {
    const eggProductionChartRef = useRef<HTMLCanvasElement>(null);
    const foodConsumptionChartRef = useRef<HTMLCanvasElement>(null);
    const eggChartInstance = useRef<any>(null);
    const foodChartInstance = useRef<any>(null);

    useEffect(() => {
        if (eggProductionChartRef.current) {
            if (eggChartInstance.current) {
                eggChartInstance.current.destroy();
            }
            const eggProductionCtx = eggProductionChartRef.current.getContext('2d');
            if (eggProductionCtx) {
                eggChartInstance.current = new Chart(eggProductionCtx, {
                    type: 'line',
                    data: {
                        labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
                        datasets: [{
                            label: 'Huevos',
                            data: [450, 470, 460, 480, 475, 485, 490],
                            borderColor: 'var(--primary-color)',
                            backgroundColor: 'rgba(236, 164, 19, 0.1)',
                            fill: true,
                            tension: 0.4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: { y: { beginAtZero: true } },
                        plugins: { legend: { display: false } }
                    }
                });
            }
        }

        if (foodConsumptionChartRef.current) {
            if (foodChartInstance.current) {
                foodChartInstance.current.destroy();
            }
            const foodConsumptionCtx = foodConsumptionChartRef.current.getContext('2d');
            if (foodConsumptionCtx) {
                foodChartInstance.current = new Chart(foodConsumptionCtx, {
                    type: 'bar',
                    data: {
                        labels: ['Lote 1', 'Lote 2', 'Lote 3'],
                        datasets: [{
                            label: 'Consumo (kg)',
                            data: [120, 115, 125],
                            backgroundColor: [
                                'rgba(236, 164, 19, 0.7)',
                                'rgba(245, 185, 40, 0.7)',
                                'rgba(251, 206, 81, 0.7)'
                            ],
                            borderColor: ['#eca413', '#f5b928', '#fbce51'],
                            borderWidth: 1
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        indexAxis: 'y',
                        scales: { x: { beginAtZero: true } },
                        plugins: { legend: { display: false } }
                    }
                });
            }
        }
        
        return () => {
            if (eggChartInstance.current) eggChartInstance.current.destroy();
            if (foodChartInstance.current) foodChartInstance.current.destroy();
        };

    }, []);

    return (
      <main className="flex-1 p-4 md:p-6 bg-stone-50">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-stone-800">Análisis General</h2>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[var(--primary-color)] rounded-full shadow-sm hover:bg-amber-500 transition-colors">
            <span className="material-symbols-outlined text-base">download</span>
            Exportar
          </button>
        </div>
        <div className="space-y-6">
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-stone-800 mb-2">Producción de Huevos</h3>
            <div className="flex justify-center mb-4">
              <div className="flex items-center p-1 space-x-1 bg-stone-100 rounded-full">
                <button className="px-3 py-1 text-sm font-medium text-white bg-[var(--primary-color)] rounded-full">Diario</button>
                <button className="px-3 py-1 text-sm font-medium text-stone-600 rounded-full hover:bg-stone-200">Semanal</button>
                <button className="px-3 py-1 text-sm font-medium text-stone-600 rounded-full hover:bg-stone-200">Mensual</button>
              </div>
            </div>
            <div className="h-64">
              <canvas ref={eggProductionChartRef}></canvas>
            </div>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-stone-800 mb-2">Consumo de Alimento por Lote</h3>
            <div className="h-64">
              <canvas ref={foodConsumptionChartRef}></canvas>
            </div>
          </div>
          <div className="p-4 bg-white rounded-xl shadow-sm">
            <h3 className="text-lg font-semibold text-stone-800 mb-4">Salud General</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-2/5 text-sm font-medium text-stone-600">Mortalidad</div>
                <div className="w-3/5">
                  <div className="w-full bg-stone-200 rounded-full h-2.5" role="progressbar" aria-valuenow={15} aria-valuemin={0} aria-valuemax={100}>
                    <div className="bg-red-500 h-2.5 rounded-full" style={{width: '15%'}}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-2/5 text-sm font-medium text-stone-600">Vacunación</div>
                <div className="w-3/5">
                  <div className="w-full bg-stone-200 rounded-full h-2.5" role="progressbar" aria-valuenow={85} aria-valuemin={0} aria-valuemax={100}>
                    <div className="bg-blue-500 h-2.5 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-2/5 text-sm font-medium text-stone-600">Enfermedades</div>
                <div className="w-3/5">
                  <div className="w-full bg-stone-200 rounded-full h-2.5" role="progressbar" aria-valuenow={5} aria-valuemin={0} aria-valuemax={100}>
                    <div className="bg-yellow-500 h-2.5 rounded-full" style={{width: '5%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
};

const HealthScreen: React.FC = () => {
  return (
    <main className="p-4 space-y-6 bg-stone-50">
      <div className="space-y-4">
        <a className="flex items-center gap-4 rounded-xl border border-gray-200 bg-[var(--bg-light)] p-4" href="#">
          <div className="flex size-12 items-center justify-center rounded-full bg-white">
            <span className="material-symbols-outlined text-3xl text-[var(--primary-color)]">database</span>
          </div>
          <div className="flex-grow">
            <h3 className="text-base font-bold text-[var(--text-primary)]">Base de Datos de Enfermedades</h3>
            <p className="text-sm text-[var(--text-secondary)]">Consultar información actualizada</p>
          </div>
          <span className="material-symbols-outlined text-[var(--text-secondary)]">chevron_right</span>
        </a>
        <a className="flex items-center gap-4 rounded-xl border border-gray-200 bg-[var(--bg-light)] p-4" href="#">
          <div className="flex size-12 items-center justify-center rounded-full bg-white">
            <span className="material-symbols-outlined text-3xl text-[var(--primary-color)]">smart_toy</span>
          </div>
          <div className="flex-grow">
            <h3 className="text-base font-bold text-[var(--text-primary)]">Asistente IA</h3>
            <p className="text-sm text-[var(--text-secondary)]">Buscar soluciones en tiempo real</p>
          </div>
          <span className="material-symbols-outlined text-[var(--text-secondary)]">chevron_right</span>
        </a>
      </div>
      <div>
        <h2 className="text-[var(--text-primary)] text-lg font-bold leading-tight tracking-[-0.015em] mb-3">Registro de Enfermedades</h2>
        <div className="space-y-4">
          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-base font-bold text-[var(--text-primary)]">Newcastle</p>
              <p className="text-sm text-[var(--text-secondary)]">15/06/24</p>
            </div>
            <div className="space-y-3">
              <div className="flex">
                <p className="w-28 shrink-0 text-sm font-medium text-[var(--text-secondary)]">Lote afectado:</p>
                <p className="text-sm text-[var(--text-primary)]">Lote 03</p>
              </div>
              <div className="flex">
                <p className="w-28 shrink-0 text-sm font-medium text-[var(--text-secondary)]">Síntomas:</p>
                <p className="text-sm text-[var(--text-primary)]">Tos, estornudos, descarga nasal</p>
              </div>
              <div className="flex">
                <p className="w-28 shrink-0 text-sm font-medium text-[var(--text-secondary)]">Tratamiento:</p>
                <p className="text-sm text-[var(--text-primary)]">Vacunación de emergencia</p>
              </div>
              <div className="flex">
                <p className="w-28 shrink-0 text-sm font-medium text-[var(--text-secondary)]">Resultado:</p>
                <p className="text-sm text-green-600">Recuperado</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-base font-bold text-[var(--text-primary)]">Coccidiosis</p>
              <p className="text-sm text-[var(--text-secondary)]">20/05/24</p>
            </div>
            <div className="space-y-3">
              <div className="flex">
                <p className="w-28 shrink-0 text-sm font-medium text-[var(--text-secondary)]">Lote afectado:</p>
                <p className="text-sm text-[var(--text-primary)]">Lote 01</p>
              </div>
              <div className="flex">
                <p className="w-28 shrink-0 text-sm font-medium text-[var(--text-secondary)]">Síntomas:</p>
                <p className="text-sm text-[var(--text-primary)]">Diarrea sanguinolenta, apatía</p>
              </div>
              <div className="flex">
                <p className="w-28 shrink-0 text-sm font-medium text-[var(--text-secondary)]">Tratamiento:</p>
                <p className="text-sm text-[var(--text-primary)]">Amprolio en el agua</p>
              </div>
              <div className="flex">
                <p className="w-28 shrink-0 text-sm font-medium text-[var(--text-secondary)]">Resultado:</p>
                <p className="text-sm text-yellow-600">En tratamiento</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-base font-bold text-[var(--text-primary)]">Coriza Infecciosa</p>
              <p className="text-sm text-[var(--text-secondary)]">05/05/24</p>
            </div>
            <div className="space-y-3">
              <div className="flex">
                <p className="w-28 shrink-0 text-sm font-medium text-[var(--text-secondary)]">Lote afectado:</p>
                <p className="text-sm text-[var(--text-primary)]">Lote 02</p>
              </div>
              <div className="flex">
                <p className="w-28 shrink-0 text-sm font-medium text-[var(--text-secondary)]">Síntomas:</p>
                <p className="text-sm text-[var(--text-primary)]">Hinchazón facial, secreción ocular</p>
              </div>
              <div className="flex">
                <p className="w-28 shrink-0 text-sm font-medium text-[var(--text-secondary)]">Tratamiento:</p>
                <p className="text-sm text-[var(--text-primary)]">Antibióticos (Eritromicina)</p>
              </div>
              <div className="flex">
                <p className="w-28 shrink-0 text-sm font-medium text-[var(--text-secondary)]">Resultado:</p>
                <p className="text-sm text-red-600">No recuperado</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

const LotsScreen: React.FC = () => {
    return (
        <div className="flex flex-col bg-stone-50 flex-grow">
            <main className="flex-1 p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-stone-800">Mis Lotes</h2>
                    <button className="flex items-center justify-center w-10 h-10 text-stone-500">
                        <span className="material-symbols-outlined">filter_list</span>
                    </button>
                </div>
                <div className="space-y-4">
                    <div className="p-4 bg-white rounded-xl shadow-sm">
                        <div className="flex items-start gap-4">
                            <div className="flex items-center justify-center rounded-full bg-amber-100 shrink-0 size-12">
                                <span className="text-xl font-bold text-amber-500">1</span>
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <p className="text-base font-semibold text-stone-800">Lote 1 - Hy-Line Brown</p>
                                    <span className="material-symbols-outlined text-green-500">verified</span>
                                </div>
                                <div className="flex items-center gap-4 mt-1 text-xs text-stone-500">
                                    <span><span className="font-medium text-stone-600">Aves:</span> 500</span>
                                    <span><span className="font-medium text-stone-600">Edad:</span> 20 sem.</span>
                                </div>
                            </div>
                            <button className="flex items-center justify-center w-8 h-8 text-stone-500">
                                <span className="material-symbols-outlined">more_vert</span>
                            </button>
                        </div>
                        <div className="mt-4">
                            <h3 className="text-sm font-semibold text-stone-700 mb-2">Calendario de Vacunación</h3>
                            <div className="bg-stone-100 p-3 rounded-lg">
                                <div className="flex justify-between items-center mb-2">
                                    <button className="text-stone-600">
                                        <span className="material-symbols-outlined">chevron_left</span>
                                    </button>
                                    <p className="text-sm font-medium text-stone-800">Abril 2024</p>
                                    <button className="text-stone-600">
                                        <span className="material-symbols-outlined">chevron_right</span>
                                    </button>
                                </div>
                                <div className="grid grid-cols-7 gap-1 text-center text-xs text-stone-500">
                                    <span>Lu</span><span>Ma</span><span>Mi</span><span>Ju</span><span>Vi</span><span>Sa</span><span>Do</span>
                                    <span className="text-stone-400">25</span><span className="text-stone-400">26</span><span className="text-stone-400">27</span><span className="text-stone-400">28</span><span className="text-stone-400">29</span><span className="text-stone-400">30</span><span className="text-stone-400">31</span>
                                    <span>1</span><span>2</span><span>3</span><span>4</span><span className="relative"><span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-blue-500"></span>5</span><span>6</span><span>7</span>
                                    <span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span>
                                    <span className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center mx-auto">15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span><span>21</span>
                                    <span>22</span><span>23</span><span>24</span><span>25</span><span>26</span><span>27</span><span>28</span>
                                    <span>29</span><span>30</span><span className="text-stone-400">1</span><span className="text-stone-400">2</span><span className="text-stone-400">3</span><span className="text-stone-400">4</span><span className="text-stone-400">5</span>
                                </div>
                            </div>
                            <div className="mt-3">
                                <div className="flex items-start gap-3">
                                    <div className="w-1.5 h-1.5 mt-1.5 rounded-full bg-blue-500 shrink-0"></div>
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-stone-700">15 de Abril - Vacuna Newcastle</p>
                                        <p className="text-xs text-stone-500 mt-0.5">Refuerzo anual. Todo el lote vacunado sin incidencias.</p>
                                    </div>
                                    <button className="text-stone-500 text-xs">Editar</button>
                                </div>
                            </div>
                        </div>
                        <button className="flex items-center justify-center w-full mt-4 text-sm font-medium text-blue-600 h-10 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors">
                            <span className="material-symbols-outlined mr-2 text-base">add</span>
                            <span>Añadir Vacunación/Nota</span>
                        </button>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                        <div className="flex items-center justify-center rounded-full bg-amber-100 shrink-0 size-12">
                            <span className="text-xl font-bold text-amber-500">2</span>
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <p className="text-base font-semibold text-stone-800">Lote 2 - Lohmann Brown</p>
                                <span className="material-symbols-outlined text-green-500">verified</span>
                            </div>
                            <div className="flex items-center gap-4 mt-1 text-xs text-stone-500">
                                <span><span className="font-medium text-stone-600">Aves:</span> 480</span>
                                <span><span className="font-medium text-stone-600">Edad:</span> 22 sem.</span>
                            </div>
                        </div>
                        <button className="flex items-center justify-center w-8 h-8 text-stone-500">
                            <span className="material-symbols-outlined">more_vert</span>
                        </button>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                        <div className="flex items-center justify-center rounded-full bg-amber-100 shrink-0 size-12">
                            <span className="text-xl font-bold text-amber-500">3</span>
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <p className="text-base font-semibold text-stone-800">Lote 3 - Bovans Brown</p>
                                <span className="material-symbols-outlined text-orange-400">pending</span>
                            </div>
                            <div className="flex items-center gap-4 mt-1 text-xs text-stone-500">
                                <span><span className="font-medium text-stone-600">Aves:</span> 520</span>
                                <span><span className="font-medium text-stone-600">Edad:</span> 19 sem.</span>
                            </div>
                        </div>
                        <button className="flex items-center justify-center w-8 h-8 text-stone-500">
                            <span className="material-symbols-outlined">more_vert</span>
                        </button>
                    </div>
                </div>
            </main>
            <footer className="p-6 bg-white border-t border-stone-200">
                <button className="flex w-full items-center justify-center rounded-full h-14 px-8 bg-[#eca413] text-stone-900 text-base font-bold leading-normal tracking-wide shadow-lg hover:bg-amber-400 transition-colors">
                    <span className="material-symbols-outlined mr-2">add</span>
                    <span>Añadir Lote</span>
                </button>
            </footer>
        </div>
    );
};

const FeedingScreen: React.FC = () => {
  const [consumptionPerBird, setConsumptionPerBird] = useState(110);
  const [totalBirds, setTotalBirds] = useState(5000);
  const [pricePerQuintal, setPricePerQuintal] = useState(25.50);

  const totalKg = (consumptionPerBird * totalBirds) / 1000;
  const totalQq = totalKg > 0 ? totalKg / 46 : 0;
  const dailyCost = totalQq * pricePerQuintal;
  const weeklyCost = dailyCost * 7;
  const monthlyCost = dailyCost * 30;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  return (
    <main className="flex-1 overflow-y-auto p-4 bg-white">
      <section className="mb-6">
        <h2 className="text-[#181611] text-[22px] font-bold leading-tight tracking-[-0.015em] mb-4">Control de Consumo Diario</h2>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <label className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-gray-500" htmlFor="consumo_ave">Consumo/ave (g)</label>
              <input 
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-gray-300 bg-white text-[#181611] focus:outline-0 focus:ring-2 focus:ring-[var(--primary-color)] h-14 placeholder:text-gray-400 p-4 text-base font-normal leading-normal" 
                id="consumo_ave" 
                placeholder="110" 
                type="number" 
                value={consumptionPerBird}
                onChange={(e) => setConsumptionPerBird(e.target.valueAsNumber || 0)}
              />
            </div>
            <div className="relative">
              <label className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-gray-500" htmlFor="cantidad_aves">Total de aves</label>
              <input 
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-gray-300 bg-white text-[#181611] focus:outline-0 focus:ring-2 focus:ring-[var(--primary-color)] h-14 placeholder:text-gray-400 p-4 text-base font-normal leading-normal" 
                id="cantidad_aves" 
                placeholder="5000" 
                type="number" 
                value={totalBirds}
                onChange={(e) => setTotalBirds(e.target.valueAsNumber || 0)}
              />
            </div>
          </div>
        </form>
      </section>
      <section className="mb-6">
        <h2 className="text-[#181611] text-[22px] font-bold leading-tight tracking-[-0.015em] mb-4">Consumo Total Diario</h2>
        <div className="rounded-xl bg-gray-50 p-6 space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-gray-200">
            <p className="text-gray-600 text-base font-medium">En Kilogramos (kg)</p>
            <p className="text-[#181611] text-2xl font-bold">{totalKg.toFixed(2)} kg</p>
          </div>
          <div className="flex justify-between items-center pt-4">
            <p className="text-gray-600 text-base font-medium">En Quintales (qq)</p>
            <p className="text-[#181611] text-2xl font-bold">{totalQq.toFixed(2)} qq</p>
          </div>
          <p className="text-xs text-gray-400 text-right pt-2">*1 quintal (qq) = 46 kg</p>
        </div>
      </section>
      <section className="mb-6">
        <h2 className="text-[#181611] text-[22px] font-bold leading-tight tracking-[-0.015em] mb-4">Análisis de Costos</h2>
        <form className="space-y-4">
          <div className="relative">
            <label className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-gray-500" htmlFor="precio_quintal">Precio por quintal (USD)</label>
            <input 
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg border-gray-300 bg-white text-[#181611] focus:outline-0 focus:ring-2 focus:ring-[var(--primary-color)] h-14 placeholder:text-gray-400 p-4 text-base font-normal leading-normal" 
              id="precio_quintal" 
              placeholder="Ej: 25.50" 
              step="0.01" 
              type="number" 
              value={pricePerQuintal}
              onChange={(e) => setPricePerQuintal(e.target.valueAsNumber || 0)}
            />
          </div>
        </form>
        <div className="rounded-xl bg-gray-50 p-4 mt-4 space-y-3">
          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-base font-medium">Gasto diario:</p>
            <p className="text-[#181611] text-lg font-bold">{formatCurrency(dailyCost)}</p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-base font-medium">Gasto semanal:</p>
            <p className="text-[#181611] text-lg font-bold">{formatCurrency(weeklyCost)}</p>
          </div>
          <div className="flex justify-between items-center">
            <p className="text-gray-600 text-base font-medium">Gasto mensual (aprox):</p>
            <p className="text-[#181611] text-lg font-bold">{formatCurrency(monthlyCost)}</p>
          </div>
        </div>
        <div className="flex justify-end pt-4">
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-6 bg-[var(--primary-color)] text-[#181611] text-base font-bold leading-normal tracking-[0.015em] shadow-md hover:opacity-90 transition-opacity" type="submit">
            <span className="material-symbols-outlined mr-2"> save </span>
            <span className="truncate">Guardar Registro</span>
          </button>
        </div>
      </section>
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[#181611] text-[22px] font-bold leading-tight tracking-[-0.015em]">Historial de Registros</h2>
          <button className="text-[var(--primary-color)] flex items-center text-sm font-bold">
            <span>Ver todo</span>
            <span className="material-symbols-outlined text-lg">chevron_right</span>
          </button>
        </div>
        <div className="space-y-3">
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-bold text-[#181611]">25 de Marzo, 2024</p>
                <p className="text-sm text-gray-500">110g/ave - 5000 aves</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-[#181611]">550 kg</p>
                <p className="text-sm text-green-600 font-bold">$305.00</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-bold text-[#181611]">24 de Marzo, 2024</p>
                <p className="text-sm text-gray-500">109.6g/ave - 5000 aves</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-[#181611]">548 kg</p>
                <p className="text-sm text-green-600 font-bold">$303.80</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-bold text-[#181611]">23 de Marzo, 2024</p>
                <p className="text-sm text-gray-500">100g/ave - 5000 aves</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-[#181611]">500 kg</p>
                <p className="text-sm text-green-600 font-bold">$275.00</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

const HomeScreen: React.FC<{ onRegister: () => void }> = ({ onRegister }) => {
  return (
    <main className="p-4 bg-stone-50">
      <section className="rounded-2xl bg-white p-4 shadow-sm mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-stone-800 text-lg font-bold leading-tight tracking-[-0.015em]">Producción de Huevos</h2>
          <button onClick={onRegister} className="text-sm font-medium py-2 px-4 rounded-lg bg-[var(--primary-color)] text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-base">add</span>
            <span>Registrar</span>
          </button>
        </div>
        <div className="flex justify-around mb-4">
          <button className="text-sm font-medium py-2 px-4 rounded-full bg-stone-100 text-stone-800">Diario</button>
          <button className="text-sm font-medium py-2 px-4 rounded-full text-stone-500">Semanal</button>
          <button className="text-sm font-medium py-2 px-4 rounded-full text-stone-500">Mensual</button>
        </div>
        <div className="mb-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-stone-600 text-sm font-medium leading-normal">Producción Diaria Total</p>
              <div className="flex items-baseline gap-2">
                <p className="text-stone-800 tracking-tight text-4xl font-bold leading-tight">11,875</p>
                <p className="text-green-600 text-base font-medium leading-normal">+3% vs ayer</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-stone-600 text-sm font-medium leading-normal">Porcentaje de Producción</p>
              <div className="flex items-baseline gap-2 justify-end">
                <p className="text-green-600 tracking-tight text-2xl font-bold leading-tight">95%</p>
              </div>
              <p className="text-green-600 text-xs font-bold leading-normal">Promedio Excelente</p>
            </div>
          </div>
        </div>
        <div>
          <p className="text-stone-600 text-sm font-medium leading-normal mb-2">Historial de Producción Diaria</p>
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center bg-stone-50 p-3 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="flex flex-col">
                  <p className="text-stone-800 text-sm font-medium">Hoy, 15 de Mayo</p>
                  <p className="text-stone-500 text-xs">11,875 huevos</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-green-600 text-sm font-bold">95%</p>
                <p className="text-green-600 text-xs font-medium">Excelente</p>
              </div>
            </div>
            <div className="flex justify-between items-center bg-stone-50 p-3 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="flex flex-col">
                  <p className="text-stone-800 text-sm font-medium">Ayer, 14 de Mayo</p>
                  <p className="text-stone-500 text-xs">11,525 huevos</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-orange-500 text-sm font-bold">92.2%</p>
              </div>
            </div>
            <div className="flex justify-between items-center bg-stone-50 p-3 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="flex flex-col">
                  <p className="text-stone-800 text-sm font-medium">13 de Mayo</p>
                  <p className="text-stone-500 text-xs">11,750 huevos</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-green-600 text-sm font-bold">94%</p>
              </div>
            </div>
          </div>
          <button className="w-full text-center text-sm font-medium text-stone-800 mt-4 py-2 bg-stone-100 rounded-lg">Ver historial completo</button>
        </div>
      </section>
      <section className="rounded-2xl bg-white p-4 shadow-sm mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-stone-800 text-lg font-bold leading-tight tracking-[-0.015em]">Clima Actual</h2>
          <div className="flex items-center gap-1 text-stone-500">
            <span className="material-symbols-outlined text-base">location_on</span>
            <span className="text-sm font-medium">Ubicación Actual</span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-5xl text-yellow-400">light_mode</span>
            <div>
              <p className="text-stone-800 text-4xl font-bold">25°C</p>
              <p className="text-stone-500 text-sm">Soleado</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-stone-500 text-sm">Máx: 28°C</p>
            <p className="text-stone-500 text-sm">Mín: 15°C</p>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-2 text-center mb-4">
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs text-stone-500">Ahora</p>
            <span className="material-symbols-outlined text-2xl text-yellow-400">light_mode</span>
            <p className="text-sm font-bold text-stone-800">25°</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs text-stone-500">15:00</p>
            <span className="material-symbols-outlined text-2xl text-yellow-400">light_mode</span>
            <p className="text-sm font-bold text-stone-800">28°</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs text-stone-500">18:00</p>
            <span className="material-symbols-outlined text-2xl text-sky-400">cloud</span>
            <p className="text-sm font-bold text-stone-800">24°</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs text-stone-500">21:00</p>
            <span className="material-symbols-outlined text-2xl text-blue-400">water_drop</span>
            <p className="text-sm font-bold text-stone-800">20°</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <p className="text-xs text-stone-500">00:00</p>
            <span className="material-symbols-outlined text-2xl text-sky-400">cloud</span>
            <p className="text-sm font-bold text-stone-800">18°</p>
          </div>
        </div>
        <div className="flex justify-between gap-2">
          <button className="flex-1 text-sm font-medium py-2 px-4 rounded-lg bg-stone-100 text-stone-800">Pronóstico Extendido</button>
          <button className="flex-1 text-sm font-medium py-2 px-4 rounded-lg bg-stone-100 text-stone-800">Registro Histórico</button>
        </div>
      </section>
      <section className="mb-6">
        <h2 className="text-stone-800 text-lg font-bold leading-tight tracking-[-0.015em] mb-4">Resumen de la Granja</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-white p-4 shadow-sm">
            <span className="material-symbols-outlined text-4xl text-[var(--primary-color)]">egg</span>
            <p className="text-stone-600 text-sm font-medium leading-normal">Total de Gallinas</p>
            <p className="text-stone-800 tracking-tight text-2xl font-bold leading-tight">12,500</p>
          </div>
          <div className="flex flex-col items-center justify-center gap-2 rounded-2xl bg-white p-4 shadow-sm">
            <span className="material-symbols-outlined text-4xl text-[var(--primary-color)]">local_dining</span>
            <p className="text-stone-600 text-sm font-medium leading-normal">Consumo Alimento</p>
            <p className="text-stone-800 tracking-tight text-2xl font-bold leading-tight">1.5T</p>
          </div>
        </div>
      </section>
      <section>
        <h2 className="text-stone-800 text-lg font-bold leading-tight tracking-[-0.015em] mb-4">Alertas Sanitarias</h2>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex items-center justify-center rounded-full bg-red-100 shrink-0 size-12">
              <span className="material-symbols-outlined text-red-500">warning</span>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-stone-800 text-base font-medium leading-normal line-clamp-1">Alerta de Enfermedad</p>
              <p className="text-stone-500 text-sm font-normal leading-normal line-clamp-2">Posible brote de bronquitis infecciosa</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex items-center justify-center rounded-full bg-orange-100 shrink-0 size-12">
              <span className="material-symbols-outlined text-orange-500">air</span>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-stone-800 text-base font-medium leading-normal line-clamp-1">Calidad del Aire</p>
              <p className="text-stone-500 text-sm font-normal leading-normal line-clamp-2">Niveles de amoníaco elevados en el galpón 3</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

const EggRegistrationScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  useEffect(() => {
    const dateInput = document.getElementById('date') as HTMLInputElement;
    if (dateInput) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      dateInput.value = `${yyyy}-${mm}-${dd}`;
    }
  }, []);

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col justify-between group/design-root overflow-x-hidden bg-gray-50" style={{fontFamily: '"Work Sans", "Noto Sans", sans-serif'}}>
      <div className="flex-grow">
        <header className="sticky top-0 z-10 bg-white shadow-sm">
          <div className="flex items-center p-4">
            <button onClick={onBack} className="text-[#181611] flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-gray-100" aria-label="Volver">
              <span className="material-symbols-outlined"> arrow_back </span>
            </button>
            <h1 className="text-[#181611] text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-10">Registro de Huevos</h1>
          </div>
        </header>
        <main className="p-4 sm:p-6">
          <div className="mx-auto max-w-lg space-y-6">
            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 pb-2" htmlFor="date">Fecha</label>
                  <div className="relative">
                    <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#181611] focus:outline-0 focus:ring-2 focus:ring-[#eca413] focus:ring-offset-2 border border-[#e6e2db] bg-white h-14 p-[15px] text-base font-normal leading-normal" id="date" type="date"/>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 pb-2" htmlFor="egg-count">Número de Huevos Recolectados</label>
                  <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#181611] focus:outline-0 focus:ring-2 focus:ring-[#eca413] focus:ring-offset-2 border border-[#e6e2db] bg-white h-14 placeholder:text-[#897c61] p-[15px] text-base font-normal leading-normal" id="egg-count" placeholder="Ej: 150" type="number"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 pb-2" htmlFor="notes">Notas Adicionales</label>
                  <textarea className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#181611] focus:outline-0 focus:ring-2 focus:ring-[#eca413] focus:ring-offset-2 border border-[#e6e2db] bg-white min-h-32 placeholder:text-[#897c61] p-[15px] text-base font-normal leading-normal" id="notes" placeholder="Cualquier observación relevante..."></textarea>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-[#181611] text-xl font-bold leading-tight tracking-[-0.015em] px-2 pb-3 pt-5">Historial de Registros</h2>
              <div className="mb-4 rounded-lg bg-gray-100 p-1 flex justify-stretch">
                <button className="flex-1 rounded-md bg-[#eca413] py-2 px-4 text-sm font-medium text-[#181611] shadow-sm">Día</button>
                <button className="flex-1 rounded-md py-2 px-4 text-sm font-medium text-gray-600 hover:bg-gray-200">Semana</button>
                <button className="flex-1 rounded-md py-2 px-4 text-sm font-medium text-gray-600 hover:bg-gray-200">Mes</button>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm border border-gray-200">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
                    <span className="material-symbols-outlined text-amber-600"> egg </span>
                  </div>
                  <div className="flex-grow">
                    <p className="text-[#181611] text-base font-medium leading-normal">150 huevos</p>
                    <p className="text-[#897c61] text-sm font-normal leading-normal">2024-07-25</p>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600" aria-label="Ver detalle">
                    <span className="material-symbols-outlined"> chevron_right </span>
                  </button>
                </div>
                <div className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm border border-gray-200">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
                    <span className="material-symbols-outlined text-amber-600"> egg </span>
                  </div>
                  <div className="flex-grow">
                    <p className="text-[#181611] text-base font-medium leading-normal">145 huevos</p>
                    <p className="text-[#897c61] text-sm font-normal leading-normal">2024-07-24</p>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600" aria-label="Ver detalle">
                    <span className="material-symbols-outlined"> chevron_right </span>
                  </button>
                </div>
                <div className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm border border-gray-200">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
                    <span className="material-symbols-outlined text-amber-600"> egg </span>
                  </div>
                  <div className="flex-grow">
                    <p className="text-[#181611] text-base font-medium leading-normal">160 huevos</p>
                    <p className="text-[#897c61] text-sm font-normal leading-normal">2024-07-23</p>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600" aria-label="Ver detalle">
                    <span className="material-symbols-outlined"> chevron_right </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <footer className="sticky bottom-0 bg-white/80 backdrop-blur-sm p-4 border-t border-gray-200">
        <div className="mx-auto max-w-lg">
          <button className="flex w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-5 bg-[#eca413] text-[#181611] text-base font-bold leading-normal tracking-[0.015em] shadow-lg shadow-amber-500/20 hover:bg-amber-500 active:scale-95 transition-transform">
            <span className="truncate">Guardar Registro</span>
          </button>
        </div>
      </footer>
    </div>
  );
};

type Screen = 'home' | 'production' | 'lots' | 'health' | 'feeding';

const App: React.FC = () => {
    const [activeScreen, setActiveScreen] = useState<Screen>('home');
    const [showEggRegistration, setShowEggRegistration] = useState(false);

    const screenTitles: { [key in Screen]: string } = {
        home: 'Panel Principal',
        production: 'Análisis de Producción',
        lots: 'Gestión de Lotes',
        health: 'Control de Enfermedades',
        feeding: 'Alimentación y Nutrición'
    };

    const renderScreen = () => {
        switch (activeScreen) {
            case 'home':
                return <HomeScreen onRegister={() => setShowEggRegistration(true)} />;
            case 'health':
                return <HealthScreen />;
            case 'production':
                return <ReportsScreen />;
            case 'lots':
                return <LotsScreen />;
            case 'feeding':
                return <FeedingScreen />;
            default:
                return <HomeScreen onRegister={() => setShowEggRegistration(true)} />;
        }
    };
    
    const navItems: { id: Screen; icon: string; label: string }[] = [
        { id: 'home', icon: 'home', label: 'Inicio' },
        { id: 'production', icon: 'egg', label: 'Producción' },
        { id: 'lots', icon: 'inventory_2', label: 'Lotes' },
        { id: 'health', icon: 'favorite', label: 'Salud' },
        { id: 'feeding', icon: 'restaurant', label: 'Alimentación' }
    ];

    if (showEggRegistration) {
      return <EggRegistrationScreen onBack={() => setShowEggRegistration(false)} />;
    }

    return (
      <div className="relative flex h-auto min-h-screen w-full flex-col justify-between" style={{fontFamily: '"Work Sans", "Noto Sans", sans-serif'}}>
        <div className="flex-grow flex flex-col">
          <header className="sticky top-0 z-10 flex items-center bg-white p-4 pb-3 justify-between border-b border-gray-200 shadow-sm">
            {activeScreen === 'home' ? (
              <button className="text-stone-800 flex size-10 shrink-0 items-center justify-center rounded-full" aria-label="Menu">
                <span className="material-symbols-outlined">menu</span>
              </button>
            ) : (
              <button onClick={() => setActiveScreen('home')} className="text-[var(--text-primary)] w-10 h-10 flex items-center justify-center" aria-label="Go back">
                <span className="material-symbols-outlined">arrow_back_ios_new</span>
              </button>
            )}
            <h1 className="text-[var(--text-primary)] text-xl font-bold leading-tight tracking-[-0.015em] absolute left-1/2 -translate-x-1/2 whitespace-nowrap">{screenTitles[activeScreen]}</h1>
            <div className="w-10 h-10"></div>
          </header>
          <div className="flex-1 overflow-y-auto">
            {renderScreen()}
          </div>
        </div>
        <div className="sticky bottom-0 z-10 bg-white">
          {activeScreen === 'health' && (
            <div className="flex justify-end p-4">
              <button className="flex items-center justify-center rounded-full h-14 w-14 bg-[var(--primary-color)] text-white shadow-lg hover:bg-[var(--primary-bg-hover)] transition-colors" aria-label="Añadir registro">
                <span className="material-symbols-outlined text-3xl">add</span>
              </button>
            </div>
          )}
          <nav className="flex justify-around border-t border-[var(--bg-light)] bg-white py-2">
            {navItems.map(item => (
              <button key={item.id} onClick={() => setActiveScreen(item.id)} className={`flex flex-col items-center justify-end gap-1 w-1/5 ${activeScreen === item.id ? 'text-[var(--primary-color)]' : 'text-[var(--text-secondary)]'}`} aria-current={activeScreen === item.id ? 'page' : undefined}>
                <span className="material-symbols-outlined text-2xl" style={activeScreen === item.id ? { fontVariationSettings: "'FILL' 1" } : {}}>
                  {item.icon}
                </span>
                <p className={`text-xs ${activeScreen === item.id ? 'font-bold' : 'font-medium'}`}>{item.label}</p>
              </button>
            ))}
          </nav>
        </div>
      </div>
    );
};

export default App;
