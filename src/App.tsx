/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Car, 
  Plane, 
  Leaf, 
  Zap, 
  Utensils, 
  TrendingUp, 
  Info,
  ChevronRight,
  RotateCcw,
  Globe
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip as RechartsTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ReferenceLine
} from 'recharts';
import { cn } from './lib/utils';

// Emission factors (t CO2e per unit per year)
const FACTORS = {
  transport: {
    car: 0.00021, // per km
    busTrain: 0.00004, // per km
    flight: 0.00015, // per km
  },
  diet: {
    'meat-heavy': 3.3,
    'meat-medium': 2.5,
    'vegetarian': 1.7,
    'vegan': 1.5,
  },
  energy: {
    electricity: 0.00045, // per kWh
    heating: 0.2, // rough multiplier for intensity
  }
};

const GLOBAL_AVERAGE = 4.0; // tons per person
const GLOBAL_TARGET = 2.0;

type DietType = 'meat-heavy' | 'meat-medium' | 'vegetarian' | 'vegan';

export default function App() {
  const [carKm, setCarKm] = useState<number>(5000);
  const [publicKm, setPublicKm] = useState<number>(2000);
  const [flightHours, setFlightHours] = useState<number>(10);
  const [diet, setDiet] = useState<DietType>('meat-medium');
  const [electricity, setElectricity] = useState<number>(3000); // kWh/year
  const [showResults, setShowResults] = useState(false);

  const results = useMemo(() => {
    const transportCar = carKm * FACTORS.transport.car;
    const transportPublic = publicKm * FACTORS.transport.busTrain;
    const transportAir = flightHours * 800 * FACTORS.transport.flight;
    const transportTotal = transportCar + transportPublic + transportAir;

    const food = FACTORS.diet[diet];
    const energy = (electricity * FACTORS.energy.electricity);
    
    const total = transportTotal + food + energy;

    // Generate personalized tips
    const tips = [];
    
    if (transportCar > 2) {
      tips.push({
        title: "Electrify your commute",
        description: "With your car usage, an EV could save you approx. 1.8 tons of emissions annually.",
        category: "Transport",
      });
    }
    
    if (transportAir > 1.2) {
      tips.push({
        title: "Prioritize Rail travel",
        description: "Frequent flights are your top impact factor. Consider high-speed rail for regional trips.",
        category: "Transport",
      });
    }

    if (diet === 'meat-heavy' || diet === 'meat-medium') {
      tips.push({
        title: "Embrace Plant-based",
        description: "Switching from meat-heavy to vegetarian could reduce your dietary footprint by 45%.",
        category: "Diet",
      });
    }

    if (energy > 1.2) {
      tips.push({
        title: "Smart Energy audit",
        description: "Your home energy is higher than average. Better insulation could cut heat loss by 25%.",
        category: "Energy",
      });
    }

    if (tips.length === 0) {
      tips.push({
        title: "Sustainable advocacy",
        description: "You're already highly efficient. Consider volunteering for local green initiatives.",
        category: "Community",
      });
    }

    return {
      total: Number(total.toFixed(2)),
      breakdown: [
        { name: 'Transport', value: Number(transportTotal.toFixed(2)), color: '#4A6741' },
        { name: 'Diet', value: Number(food.toFixed(2)), color: '#917B58' },
        { name: 'Home Energy', value: Number(energy.toFixed(2)), color: '#C1A87D' },
      ],
      tips: tips.slice(0, 3)
    };
  }, [carKm, publicKm, flightHours, diet, electricity]);

  const reset = () => {
    setCarKm(5000);
    setPublicKm(2000);
    setFlightHours(10);
    setDiet('meat-medium');
    setElectricity(3000);
    setShowResults(false);
  };

  return (
    <div className="min-h-screen bg-natural-bg text-natural-text font-sans selection:bg-natural-primary/20">
      {/* Navbar */}
      <nav className="border-b border-natural-border bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-2xl font-serif text-natural-heading leading-none">
              Aether <span className="italic font-normal opacity-70">Footprint</span>
            </h1>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-natural-accent mt-1">Annual Emission Estimator</span>
          </div>
          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-6 text-xs font-bold uppercase tracking-widest text-natural-muted">
              <span className="hover:text-natural-primary cursor-pointer transition-colors">Methodology</span>
              <span className="hover:text-natural-primary cursor-pointer transition-colors">Action Guide</span>
            </div>
            <button 
              onClick={reset}
              className="bg-natural-primary text-white text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded-full hover:bg-natural-heading transition-all shadow-sm active:scale-[0.98]"
            >
              Reset Data
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
        {/* Sidebar Context */}
        <section className="lg:w-[420px] p-8 md:p-10 bg-white border-r border-natural-border space-y-10 flex flex-col">
          <header className="space-y-2">
            <h2 className="text-2xl font-serif text-natural-heading">Your Lifestyle</h2>
            <p className="text-sm text-natural-accent">Complete the segments below to visualize your annual carbon impact on the earth.</p>
          </header>

          <div className="space-y-10 flex-1">
            {/* Transportation */}
            <Section title="Transportation">
              <div className="space-y-6">
                <InputGroup 
                  label="Private Car" 
                  value={carKm} 
                  unit="KM" 
                  onChange={(v) => setCarKm(Number(v))} 
                  min={0}
                  max={50000}
                />
                <InputGroup 
                  label="Public Transit" 
                  value={publicKm} 
                  unit="KM" 
                  onChange={(v) => setPublicKm(Number(v))} 
                  min={0}
                  max={50000}
                />
                <InputGroup 
                  label="Air Travel" 
                  value={flightHours} 
                  unit="HRS" 
                  onChange={(v) => setFlightHours(Number(v))} 
                  min={0}
                  max={500}
                />
              </div>
            </Section>

            {/* Diet */}
            <Section title="Dietary Habits">
              <div className="grid grid-cols-2 gap-2">
                {(['vegan', 'vegetarian', 'meat-medium', 'meat-heavy'] as DietType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => setDiet(type)}
                    className={cn(
                      "py-2.5 px-4 border rounded-md text-xs font-medium transition-all text-left capitalize",
                      diet === type 
                        ? "bg-natural-primary/5 border-natural-primary text-natural-primary font-bold" 
                        : "bg-[#FDFBF7] border-natural-border text-natural-muted hover:border-natural-primary"
                    )}
                  >
                    {type.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </Section>

            {/* Energy */}
            <Section title="Home Energy Use">
              <InputGroup 
                label="Electricity" 
                value={electricity} 
                unit="kWh" 
                onChange={(v) => setElectricity(Number(v))} 
                min={0}
                max={15000}
              />
            </Section>
          </div>

          <p className="text-[10px] text-natural-accent leading-relaxed italic border-t border-natural-secondary pt-6 mt-6">
            Calculations based on 2023 Global Carbon Budget standards. Figures are estimates based on regional averages.
          </p>
        </section>

        {/* Results Main Section */}
        <section className="flex-1 p-8 md:p-12 flex flex-col">
          <AnimatePresence mode="wait">
            {showResults ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1 flex flex-col justify-between space-y-12"
              >
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">
                  <div className="xl:col-span-7 space-y-10">
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-natural-muted">Total Annual Output</h3>
                      <div className="flex items-baseline gap-3">
                        <span className="text-8xl font-serif text-natural-heading">{results.total}</span>
                        <span className="text-3xl font-serif text-natural-muted italic">tons CO2e</span>
                      </div>
                    </div>

                    {/* Tiered Progress Bars */}
                    <div className="space-y-6 pt-6 max-w-md">
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest">
                          <span>Global Target</span>
                          <span className="font-mono text-natural-primary">{GLOBAL_TARGET}t</span>
                        </div>
                        <div className="w-full h-2.5 bg-natural-secondary rounded-full overflow-hidden">
                          <div className="h-full bg-natural-primary" style={{ width: `${Math.min((GLOBAL_TARGET / results.total) * 100, 100)}%` }} />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-natural-brown">
                          <span>Global Average</span>
                          <span className="font-mono">{GLOBAL_AVERAGE}t</span>
                        </div>
                        <div className="w-full h-2.5 bg-natural-secondary rounded-full overflow-hidden">
                          <div className="h-full bg-natural-brown" style={{ width: `${Math.min((GLOBAL_AVERAGE / results.total) * 100, 100)}%` }} />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-natural-rust">
                          <span>Your Estimate</span>
                          <span className="font-mono">{results.total}t</span>
                        </div>
                        <div className="w-full h-2.5 bg-natural-secondary rounded-full overflow-hidden">
                          <div className="h-full bg-natural-rust w-full" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Circular Breakdown */}
                  <div className="xl:col-span-5 flex flex-col items-center justify-center p-10 bg-white rounded-[3rem] shadow-sm border border-natural-border/40">
                    <div className="h-[240px] w-full relative">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={results.breakdown}
                            innerRadius={75}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                            startAngle={90}
                            endAngle={450}
                          >
                            {results.breakdown.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                         <span className="text-4xl font-serif text-natural-heading">{results.total}</span>
                         <span className="text-[10px] uppercase font-bold text-natural-accent tracking-widest">Total Tons</span>
                      </div>
                    </div>
                    
                    <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-3 text-[10px] uppercase tracking-[0.15em] font-bold">
                        {results.breakdown.map(b => (
                          <div key={b.name} className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: b.color }} />
                            <span className="text-natural-muted">{b.name}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Personalized Tips Section */}
                <div className="space-y-6">
                  <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-natural-muted">Personalized Action Plan</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {results.tips.map((tip, idx) => (
                      <div key={idx} className="bg-white border border-natural-border/60 p-6 rounded-[2rem] shadow-sm hover:border-natural-primary transition-colors group">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="bg-natural-bg px-2 py-1 rounded text-[8px] font-bold uppercase tracking-widest text-natural-muted group-hover:bg-natural-primary/10 group-hover:text-natural-primary transition-colors">
                            {tip.category}
                          </span>
                        </div>
                        <h5 className="text-sm font-serif font-bold text-natural-heading mb-2">{tip.title}</h5>
                        <p className="text-xs text-natural-accent leading-relaxed">{tip.description}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-natural-heading text-natural-bg p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between shadow-xl mt-8">
                    <div className="max-w-md mb-6 md:mb-0">
                      <h4 className="text-xl font-serif mb-2">Total Savings Potential: ~{(results.total - GLOBAL_TARGET).toFixed(1)} tons</h4>
                      <p className="text-sm opacity-80 leading-relaxed font-sans">
                        Implementing the suggestions above could bring your footprint significantly closer to the sustainable global target of 2.0t.
                      </p>
                    </div>
                    <button className="bg-white text-natural-heading px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-natural-bg transition-colors shadow-lg">
                      Download Full Plan
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-white/30 rounded-[3rem] border-2 border-dashed border-natural-border">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm border border-natural-border mb-8">
                  <Leaf size={32} className="text-natural-primary" />
                </div>
                <h3 className="text-2xl font-serif text-natural-heading mb-4 italic">Begin your calculation</h3>
                <p className="text-natural-accent text-sm max-w-sm leading-relaxed">
                  Enter your lifestyle metrics in the sidebar to see your personalized carbon impact visualization.
                </p>
                <button
                  onClick={() => setShowResults(true)}
                  className="mt-10 bg-natural-primary text-white px-10 py-4 rounded-full font-bold text-xs uppercase tracking-[0.2em] hover:bg-natural-heading transition-all shadow-lg"
                >
                  Project Impact
                </button>
              </div>
            )}
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
}

function Section({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-natural-text/80">{title}</h3>
      {children}
    </div>
  );
}

function InputGroup({ label, value, unit, onChange, min, max }: { label: string, value: number, unit: string, onChange: (v: string) => void, min: number, max: number }) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-end">
        <label className="text-xs font-bold text-natural-muted uppercase tracking-wider">{label}</label>
        <div className="flex items-baseline gap-1.5 font-mono text-natural-primary text-xs font-medium">
          <span>{value.toLocaleString()}</span>
          <span>{unit} / Year</span>
        </div>
      </div>
      <input 
        type="range" 
        min={min} 
        max={max} 
        value={value} 
        onChange={(e) => onChange(e.target.value)}
        className="w-full accent-natural-primary h-1 bg-natural-secondary rounded-lg appearance-none cursor-pointer"
      />
      <div className="flex justify-between text-[9px] text-natural-accent uppercase tracking-tighter font-bold opacity-60">
        <span>Low Impact</span>
        <span>High Impact</span>
      </div>
    </div>
  );
}
