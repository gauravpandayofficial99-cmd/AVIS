'use client';

import { useState, useRef, useMemo } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Calculator, Building2, Ruler, Layers, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { costRates } from '@/lib/data/site-data';

const projectTypes = Object.keys(costRates) as Array<
  keyof typeof costRates
>;
const qualityLevels = ['Standard', 'Premium', 'Luxury'] as const;

/** Format number in Nepali style (lakhs/crores) */
function formatNepaliCurrency(amount: number): string {
  const npr = new Intl.NumberFormat('en-NP', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `NPR ${npr}`;
}

/** Get a readable Nepali unit label */
function getNepaliLabel(amount: number): string {
  if (amount >= 10000000) {
    const crores = amount / 10000000;
    return `NPR ${crores % 1 === 0 ? crores.toFixed(0) : crores.toFixed(2)} Crore${crores !== 1 ? 's' : ''}`;
  }
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `NPR ${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(2)} Lakh${lakhs !== 1 ? 's' : ''}`;
  }
  return formatNepaliCurrency(amount);
}

interface CostBreakdown {
  total: number;
  structure: number;
  finishing: number;
  mep: number;
  miscellaneous: number;
}

function calculateCost(
  projectType: string,
  landArea: number,
  floors: number,
  quality: string
): CostBreakdown | null {
  const rates = costRates[projectType];
  if (!rates) return null;
  const rate = rates[quality];
  if (!rate) return null;

  const total = landArea * floors * rate;
  return {
    total,
    structure: Math.round(total * 0.45),
    finishing: Math.round(total * 0.30),
    mep: Math.round(total * 0.15),
    miscellaneous: Math.round(total * 0.10),
  };
}

const breakdownItems = [
  { key: 'structure' as const, label: 'Structure & Foundation', color: 'bg-gold' },
  { key: 'finishing' as const, label: 'Interior & Exterior Finishing', color: 'bg-gold-light' },
  { key: 'mep' as const, label: 'MEP (Mechanical, Electrical, Plumbing)', color: 'bg-gold-dark' },
  { key: 'miscellaneous' as const, label: 'Miscellaneous & Contingency', color: 'bg-white/30' },
];

export default function CostEstimatorSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const [projectType, setProjectType] = useState('Residential');
  const [landArea, setLandArea] = useState(2000);
  const [floors, setFloors] = useState(3);
  const [quality, setQuality] = useState('Premium');
  const [result, setResult] = useState<CostBreakdown | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculate = () => {
    if (!projectType || landArea <= 0 || floors <= 0) return;

    setIsCalculating(true);
    // Brief delay for visual effect
    setTimeout(() => {
      const cost = calculateCost(projectType, landArea, floors, quality);
      setResult(cost);
      setIsCalculating(false);
    }, 600);
  };

  const totalArea = landArea * floors;

  return (
    <section
      id="cost-estimator"
      ref={ref}
      className="relative py-24 md:py-32 bg-background overflow-hidden"
    >
      {/* Subtle decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/[0.03] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground font-heading">
            Construction{' '}
            <span className="text-gold-gradient">Cost Estimator</span>
          </h2>
          <div className="flex justify-center mt-4">
            <div className="gold-underline after:left-1/2 after:-translate-x-1/2" />
          </div>
          <p className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto">
            Get an instant estimate for your project
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-6 md:p-8 border-border/50 shadow-lg">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold font-heading">
                    Project Details
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Fill in the details below
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Project Type */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-gold" />
                    Project Type
                  </Label>
                  <Select
                    value={projectType}
                    onValueChange={(val) => {
                      setProjectType(val);
                      setResult(null);
                    }}
                  >
                    <SelectTrigger className="w-full h-11">
                      <SelectValue placeholder="Select project type" />
                    </SelectTrigger>
                    <SelectContent>
                      {projectTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Land Area */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-gold" />
                    Land Area (sq ft)
                  </Label>
                  <Input
                    type="number"
                    min={100}
                    max={100000}
                    value={landArea}
                    onChange={(e) => {
                      setLandArea(Number(e.target.value) || 0);
                      setResult(null);
                    }}
                    className="h-11"
                    placeholder="e.g. 2000"
                  />
                </div>

                {/* Number of Floors */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Layers className="w-4 h-4 text-gold" />
                    Number of Floors
                  </Label>
                  <Input
                    type="number"
                    min={1}
                    max={30}
                    value={floors}
                    onChange={(e) => {
                      const v = Math.min(30, Math.max(1, Number(e.target.value) || 1));
                      setFloors(v);
                      setResult(null);
                    }}
                    className="h-11"
                    placeholder="1 - 30"
                  />
                </div>

                {/* Construction Quality */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Construction Quality</Label>
                  <RadioGroup
                    value={quality}
                    onValueChange={(val) => {
                      setQuality(val);
                      setResult(null);
                    }}
                    className="grid grid-cols-3 gap-3"
                  >
                    {qualityLevels.map((level) => (
                      <label
                        key={level}
                        className={`relative flex items-center justify-center gap-2 px-4 py-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                          quality === level
                            ? 'border-gold bg-gold/10 text-gold'
                            : 'border-border hover:border-gold/30 bg-muted/50'
                        }`}
                      >
                        <RadioGroupItem value={level} className="sr-only" />
                        <span className="text-sm font-medium">{level}</span>
                      </label>
                    ))}
                  </RadioGroup>
                </div>

                {/* Total Area Display */}
                <div className="p-3 rounded-lg bg-muted/50 border border-border">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Total Built-up Area</span>
                    <span className="font-semibold text-foreground">
                      {landArea.toLocaleString()} × {floors} ={' '}
                      <span className="text-gold">{totalArea.toLocaleString()} sq ft</span>
                    </span>
                  </div>
                </div>

                {/* Calculate Button */}
                <Button
                  onClick={handleCalculate}
                  disabled={!projectType || landArea <= 0 || isCalculating}
                  className="w-full h-12 bg-gold hover:bg-gold-dark text-avis-dark font-semibold text-base rounded-lg transition-all duration-300 shadow-lg shadow-gold/20 hover:shadow-gold/40 disabled:opacity-50"
                >
                  {isCalculating ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-avis-dark/30 border-t-avis-dark rounded-full"
                    />
                  ) : (
                    <>
                      <Calculator className="w-5 h-5 mr-2" />
                      Calculate Estimate
                    </>
                  )}
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Right Side - Result */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="lg:sticky lg:top-24"
          >
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                >
                  <Card className="p-6 md:p-8 border-gold/20 shadow-xl overflow-hidden relative">
                    {/* Gold gradient top border */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold" />

                    <div className="text-center mb-6 pt-2">
                      <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">
                        Estimated Cost
                      </p>
                      <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5, ease: 'easeOut' }}
                        className="mt-3"
                      >
                        <p className="text-3xl md:text-4xl font-bold text-gold font-heading">
                          {formatNepaliCurrency(result.total)}
                        </p>
                        <p className="text-lg text-muted-foreground mt-1">
                          ({getNepaliLabel(result.total)})
                        </p>
                      </motion.div>
                    </div>

                    {/* Cost Breakdown */}
                    <div className="space-y-4 mb-6">
                      <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                        Cost Breakdown
                      </h4>
                      {breakdownItems.map((item, idx) => {
                        const value = result[item.key];
                        const percentage = (value / result.total) * 100;
                        return (
                          <motion.div
                            key={item.key}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + idx * 0.1, duration: 0.4 }}
                          >
                            <div className="flex justify-between items-center mb-1.5">
                              <span className="text-sm text-muted-foreground">
                                {item.label}
                              </span>
                              <span className="text-sm font-semibold text-foreground">
                                {formatNepaliCurrency(value)}
                              </span>
                            </div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${percentage}%` }}
                                transition={{ delay: 0.5 + idx * 0.1, duration: 0.6, ease: 'easeOut' }}
                                className={`h-full rounded-full ${item.color}`}
                              />
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5 text-right">
                              {percentage.toFixed(0)}%
                            </p>
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* Rate Info */}
                    <div className="p-3 rounded-lg bg-muted/50 border border-border mb-6">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">Rate Applied</span>
                        <span className="font-semibold text-foreground">
                          NPR {costRates[projectType]?.[quality]?.toLocaleString() ?? '—'} / sq ft
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-sm mt-1">
                        <span className="text-muted-foreground">Total Area</span>
                        <span className="font-semibold text-foreground">
                          {totalArea.toLocaleString()} sq ft
                        </span>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <Button
                      className="w-full h-12 bg-avis-dark hover:bg-avis-dark-gray text-white font-semibold text-base rounded-lg transition-all duration-300"
                    >
                      Get Detailed Quote
                    </Button>

                    {/* Disclaimer */}
                    <div className="flex items-start gap-2 mt-4">
                      <Info className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        This is an approximate estimate based on standard rates. Actual costs may
                        vary depending on site conditions, design complexity, material choices, and
                        market fluctuations. Contact us for a detailed, customized quotation.
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Card className="p-6 md:p-8 border-border/50 border-dashed shadow-none flex flex-col items-center justify-center min-h-[400px] text-center">
                    <div className="w-20 h-20 rounded-full bg-gold/10 flex items-center justify-center mb-6">
                      <Calculator className="w-10 h-10 text-gold/50" />
                    </div>
                    <h3 className="text-xl font-semibold font-heading mb-2 text-foreground">
                      Your Estimate Awaits
                    </h3>
                    <p className="text-sm text-muted-foreground max-w-sm">
                      Fill in the project details on the left and click &quot;Calculate Estimate&quot;
                      to get an instant construction cost estimate.
                    </p>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}