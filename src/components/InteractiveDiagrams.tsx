import React, { useState } from 'react';
import { DiagramLabel, DiagramModule } from '../types/curriculum';
import { CheckCircle2, Eye, HelpCircle, RotateCcw, SlidersHorizontal } from 'lucide-react';

interface InteractiveDiagramsProps {
  diagram: DiagramModule;
  onDiagramComplete?: () => void;
}

export const InteractiveDiagrams: React.FC<InteractiveDiagramsProps> = ({
  diagram,
  onDiagramComplete,
}) => {
  const [mode, setMode] = useState<'explore' | 'quiz'>('explore');
  const [selectedPin, setSelectedPin] = useState<number>(1);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string>>({});
  const [quizChecked, setQuizChecked] = useState(false);

  // Interactive simulator states
  const [switchOn, setSwitchOn] = useState(true);
  const [acidifiedWater, setAcidifiedWater] = useState(true);
  const [phValue, setPhValue] = useState(7);
  const [hardWater, setHardWater] = useState(false);
  const [heartLoop, setHeartLoop] = useState<'full' | 'pulmonary' | 'systemic'>('full');
  const [reflexStep, setReflexStep] = useState(5);
  const [flowerStage, setFlowerStage] = useState<'pollination' | 'tube' | 'seed'>('tube');
  const [geneticsMode, setGeneticsMode] = useState<'sex' | 'monohybrid'>('sex');

  // Ch 9 Optics simulator
  const [opticType, setOpticType] = useState<'concave-mirror' | 'convex-lens'>('concave-mirror');
  const [objectDistCm, setObjectDistCm] = useState(35);

  // Ch 10 Eye defect simulator
  const [eyeMode, setEyeMode] = useState<
    'normal' | 'myopia' | 'myopia-fixed' | 'hypermetropia' | 'hypermetropia-fixed'
  >('myopia');

  // Ch 11 Circuit simulator
  const [circuitMode, setCircuitMode] = useState<'series' | 'parallel'>('parallel');
  const [voltageV, setVoltageV] = useState(12);
  const [r1Ohm, setR1Ohm] = useState(4);
  const [r2Ohm, setR2Ohm] = useState(6);

  // Ch 12 Magnetic simulator
  const [polarityReversed, setPolarityReversed] = useState(false);
  const [lhrField, setLhrField] = useState<'North' | 'Downward'>('North');
  const [lhrCurrent, setLhrCurrent] = useState<'East' | 'West'>('East');

  // Ch 13 Trophic pyramid
  const [solarEnergyJ, setSolarEnergyJ] = useState(100000);

  const activeLabel: DiagramLabel | undefined = diagram.labels.find((l) => l.id === selectedPin);

  const handleQuizSelect = (pinId: number, name: string) => {
    setQuizAnswers((prev) => ({ ...prev, [pinId]: name }));
    setQuizChecked(false);
  };

  const handleCheckQuiz = () => {
    setQuizChecked(true);
    const allCorrect = diagram.labels.every((l) => quizAnswers[l.id] === l.name);
    if (allCorrect && onDiagramComplete) {
      onDiagramComplete();
    }
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizChecked(false);
  };

  const correctCount = diagram.labels.filter((l) => quizAnswers[l.id] === l.name).length;

  const renderPin = (id: number, x: number, y: number) => {
    const isSelected = selectedPin === id;
    const isQuizRight =
      quizChecked && quizAnswers[id] === diagram.labels.find((l) => l.id === id)?.name;
    const isQuizWrong =
      quizChecked && quizAnswers[id] !== diagram.labels.find((l) => l.id === id)?.name;

    let fill = isSelected ? 'var(--accent-primary)' : 'var(--text-primary)';
    if (mode === 'quiz' && quizChecked) {
      fill = isQuizRight ? 'var(--subj-chem)' : isQuizWrong ? 'var(--accent-primary)' : 'var(--text-primary)';
    }

    return (
      <g
        key={id}
        transform={`translate(${x}, ${y})`}
        onClick={() => setSelectedPin(id)}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        aria-label={`Diagram label ${id}`}
      >
        <circle r="12" fill={fill} stroke="var(--bg-surface)" strokeWidth="2" />
        <text
          textAnchor="middle"
          dy="4"
          fill="var(--bg-surface)"
          fontSize="11"
          fontWeight="700"
          fontFamily="IBM Plex Mono, monospace"
        >
          {mode === 'quiz' && !quizChecked && !quizAnswers[id] ? '?' : id}
        </text>
      </g>
    );
  };

  // Optics computation for Ch 9
  const focalMag = 20;
  const uSigned = -objectDistCm;
  let vSigned = 0;
  let mag = 0;
  let imageDesc = '';
  if (opticType === 'concave-mirror') {
    const f = -focalMag;
    if (Math.abs(uSigned - f) < 0.5) {
      vSigned = Infinity;
      mag = Infinity;
      imageDesc = 'At Infinity · Real, Inverted, Highly Magnified';
    } else {
      vSigned = (uSigned * f) / (uSigned - f);
      mag = -vSigned / uSigned;
      imageDesc =
        vSigned < 0
          ? `v = ${vSigned.toFixed(1)} cm · Real, Inverted (${Math.abs(mag).toFixed(2)}×)`
          : `v = +${vSigned.toFixed(1)} cm · Virtual, Erect (${Math.abs(mag).toFixed(2)}×)`;
    }
  } else {
    const f = focalMag;
    if (Math.abs(uSigned + f) < 0.5) {
      vSigned = Infinity;
      mag = Infinity;
      imageDesc = 'At Infinity · Real, Inverted, Highly Magnified';
    } else {
      vSigned = (uSigned * f) / (uSigned + f);
      mag = vSigned / uSigned;
      imageDesc =
        vSigned > 0
          ? `v = +${vSigned.toFixed(1)} cm · Real, Inverted (${Math.abs(mag).toFixed(2)}×)`
          : `v = ${vSigned.toFixed(1)} cm · Virtual, Erect (${Math.abs(mag).toFixed(2)}×)`;
    }
  }

  // Circuit computation for Ch 11
  const rEq =
    circuitMode === 'series' ? r1Ohm + r2Ohm : (r1Ohm * r2Ohm) / (r1Ohm + r2Ohm);
  const totalI = voltageV / rEq;
  const i1 = circuitMode === 'series' ? totalI : voltageV / r1Ohm;
  const i2 = circuitMode === 'series' ? totalI : voltageV / r2Ohm;
  const totalPower = voltageV * totalI;

  // LHR computation for Ch 12
  const lhrForce =
    lhrField === 'North' && lhrCurrent === 'East'
      ? 'Downward (into page)'
      : lhrField === 'North' && lhrCurrent === 'West'
      ? 'Upward (out of page)'
      : lhrField === 'Downward' && lhrCurrent === 'East'
      ? 'North'
      : 'South';

  const getPhSample = (ph: number) => {
    if (ph <= 2) return 'Gastric juice / Dil. HCl · Strong Acid (High [H⁺])';
    if (ph <= 5) return 'Lemon juice / Acid Rain (< 5.6) · Weak Acid';
    if (ph === 6) return 'Milk / Rainwater · Mildly Acidic';
    if (ph === 7) return 'Pure Distilled Water · Neutral ([H⁺] = [OH⁻])';
    if (ph <= 10) return 'Blood (~7.4) / Baking Soda / Milk of Magnesia · Mild Base';
    return 'Sodium Hydroxide (NaOH) · Strong Alkali (High [OH⁻])';
  };

  const svgContainerClass =
    'w-full h-auto bg-[#F7F6F1] dark:bg-[#202522] rounded-[2px] border border-[#D5D2C8] dark:border-[#444A44]';

  const renderSvgCanvas = () => {
    switch (diagram.id) {
      case 'electrolysis-water':
        return (
          <svg viewBox="0 0 640 330" className={svgContainerClass}>
            <rect x="140" y="60" width="240" height="190" rx="2" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="2" />
            <rect x="142" y="135" width="236" height="113" fill="var(--subj-chem)" fillOpacity={acidifiedWater ? 0.18 : 0.06} />
            <rect x="188" y="42" width="44" height="150" rx="2" fill="var(--bg-surface)" fillOpacity="0.85" stroke="var(--text-secondary)" strokeWidth="1.5" />
            <rect x="288" y="42" width="44" height="150" rx="2" fill="var(--bg-surface)" fillOpacity="0.85" stroke="var(--text-secondary)" strokeWidth="1.5" />
            {switchOn && acidifiedWater ? (
              <>
                <rect x="190" y="44" width="40" height="42" fill="var(--subj-phys)" fillOpacity="0.22" />
                <text x="210" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">O₂ (1V)</text>
                <rect x="290" y="44" width="40" height="84" fill="var(--subj-chem)" fillOpacity="0.24" />
                <text x="310" y="88" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">H₂ (2V)</text>
              </>
            ) : (
              <text x="260" y="31" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--accent-primary)" fontFamily="IBM Plex Mono">
                {!switchOn ? 'Circuit Open — No Gas Evolved' : 'Distilled Water — Negligible Ions / No Current'}
              </text>
            )}
            <rect x="204" y="145" width="12" height="105" fill="var(--text-primary)" />
            <rect x="304" y="145" width="12" height="105" fill="var(--text-primary)" />
            <rect x="198" y="236" width="24" height="14" fill="var(--text-secondary)" />
            <rect x="298" y="236" width="24" height="14" fill="var(--text-secondary)" />
            <polyline points="210,250 210,295 455,295 455,205" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
            <polyline points="310,250 310,280 510,280 510,205" fill="none" stroke="var(--text-primary)" strokeWidth="2" />
            <rect x="435" y="165" width="95" height="42" rx="2" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <text x="482" y="184" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">6V DC</text>
            <text x="482" y="199" textAnchor="middle" fontSize="10" fill="var(--text-secondary)" fontFamily="IBM Plex Mono">
              {switchOn ? 'CLOSED' : 'OPEN'}
            </text>
            <text x="210" y="314" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-primary)" fontFamily="IBM Plex Mono">Anode (+)</text>
            <text x="310" y="272" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">Cathode (−)</text>
            {renderPin(1, 140, 100)}
            {renderPin(2, 210, 175)}
            {renderPin(3, 310, 175)}
            {renderPin(4, 482, 150)}
            {renderPin(5, 260, 210)}
          </svg>
        );

      case 'ph-chlor-alkali':
        return (
          <svg viewBox="0 0 640 330" className={svgContainerClass}>
            <rect x="60" y="38" width="520" height="175" rx="2" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <line x1="320" y1="38" x2="320" y2="213" stroke="var(--subj-chem)" strokeWidth="3" strokeDasharray="7 4" />
            <text x="190" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)" fontFamily="Inter">Anode Chamber (+)</text>
            <text x="450" y="60" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)" fontFamily="Inter">Cathode Chamber (−)</text>
            <rect x="145" y="75" width="24" height="105" fill="var(--text-primary)" />
            <rect x="470" y="75" width="24" height="105" fill="var(--text-primary)" />
            <text x="157" y="132" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--bg-surface)">+</text>
            <text x="482" y="132" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--bg-surface)">−</text>
            <text x="235" y="92" fontSize="12" fontWeight="700" fill="var(--subj-chem)" fontFamily="IBM Plex Mono">Cl₂ (g) ↑</text>
            <text x="235" y="108" fontSize="10" fill="var(--text-secondary)">Disinfectants, Bleaching powder</text>
            <text x="365" y="92" fontSize="12" fontWeight="700" fill="var(--accent-primary)" fontFamily="IBM Plex Mono">H₂ (g) ↑</text>
            <text x="365" y="108" fontSize="10" fill="var(--text-secondary)">Fuels, Ammonia</text>
            <text x="82" y="150" fontSize="11" fontWeight="600" fill="var(--text-primary)" fontFamily="IBM Plex Mono">Brine (NaCl aq) →</text>
            <text x="365" y="175" fontSize="11" fontWeight="700" fill="var(--subj-chem)" fontFamily="IBM Plex Mono">→ NaOH (aq) + Brine</text>
            <text x="365" y="192" fontSize="10" fill="var(--text-secondary)">Soaps, Paper, Degreasing</text>

            <text x="60" y="242" fontSize="12" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">
              Universal Indicator Scale (Selected pH: {phValue})
            </text>
            {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14].map((v) => {
              const colors = ['#B43A32','#C44A3C','#D16546','#C6803B','#B59238','#8F963D','#5B8A49','#416C65','#3D7A7B','#426F8C','#465C8C','#534F82','#624976','#76566E','#5B4155'];
              const x = 60 + v * 34.5;
              return (
                <g key={v} onClick={() => setPhValue(v)} className="cursor-pointer">
                  <rect x={x} y="252" width="33" height="28" fill={colors[v]} stroke={phValue === v ? 'var(--text-primary)' : 'var(--bg-surface)'} strokeWidth={phValue === v ? '2.5' : '1'} />
                  <text x={x + 16.5} y="270" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF" fontFamily="IBM Plex Mono">{v}</text>
                </g>
              );
            })}
            <text x="60" y="302" fontSize="11" fontWeight="600" fill="var(--text-primary)" fontFamily="IBM Plex Sans">{getPhSample(phValue)}</text>
            {renderPin(1, 75, 130)}
            {renderPin(2, 157, 75)}
            {renderPin(3, 482, 75)}
            {renderPin(4, 320, 128)}
            {renderPin(5, 550, 175)}
          </svg>
        );

      case 'copper-refining':
        return (
          <svg viewBox="0 0 640 310" className={svgContainerClass}>
            <rect x="130" y="75" width="320" height="190" fill="var(--subj-chem)" fillOpacity="0.14" stroke="var(--text-primary)" strokeWidth="1.5" />
            <rect x="130" y="55" width="320" height="26" fill="var(--bg-surface)" />
            <line x1="130" y1="55" x2="130" y2="265" stroke="var(--text-primary)" strokeWidth="2.5" />
            <line x1="450" y1="55" x2="450" y2="265" stroke="var(--text-primary)" strokeWidth="2.5" />
            <line x1="130" y1="265" x2="450" y2="265" stroke="var(--text-primary)" strokeWidth="2.5" />
            <rect x="190" y="65" width="38" height="140" fill="var(--subj-phys)" fillOpacity="0.85" stroke="var(--text-primary)" strokeWidth="1.5" />
            <rect x="355" y="65" width="16" height="140" fill="var(--subj-phys)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <ellipse cx="209" cy="252" rx="34" ry="7" fill="var(--text-secondary)" />
            <text x="209" y="238" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">Anode Mud (Ag, Au)</text>
            {switchOn && (
              <>
                <line x1="234" y1="135" x2="346" y2="135" stroke="var(--subj-chem)" strokeWidth="2" strokeDasharray="5 4" />
                <polygon points="348,135 339,130 339,140" fill="var(--subj-chem)" />
                <text x="290" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--subj-chem)" fontFamily="IBM Plex Mono">Cu²⁺ ions</text>
              </>
            )}
            <text x="290" y="218" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-primary)" fontFamily="IBM Plex Mono">Acidified CuSO₄ Electrolyte</text>
            <polyline points="209,65 209,28 525,28 525,115" fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
            <polyline points="363,65 363,42 505,42 505,115" fill="none" stroke="var(--text-primary)" strokeWidth="2" />
            <rect x="480" y="115" width="80" height="44" rx="2" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <text x="520" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">DC Source</text>
            <text x="520" y="150" textAnchor="middle" fontSize="10" fill="var(--text-secondary)" fontFamily="IBM Plex Mono">{switchOn ? 'ON' : 'OFF'}</text>
            {renderPin(1, 209, 105)}
            {renderPin(2, 363, 105)}
            {renderPin(3, 290, 175)}
            {renderPin(4, 209, 255)}
            {renderPin(5, 520, 105)}
          </svg>
        );

      case 'soap-micelle':
        return (
          <svg viewBox="0 0 640 310" className={svgContainerClass}>
            <rect x="20" y="20" width="600" height="270" rx="2" fill="var(--bg-surface)" stroke="var(--border-rule)" />
            <text x="320" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill={hardWater ? 'var(--accent-primary)' : 'var(--text-primary)'} fontFamily="IBM Plex Mono">
              {hardWater ? 'Hard Water (Ca²⁺/Mg²⁺) → Insoluble Scum Precipitates' : 'Soft Water → Stable Soap Micelle Suspension'}
            </text>
            <circle cx="300" cy="165" r="46" fill="var(--subj-phys)" fillOpacity="0.85" stroke="var(--text-primary)" strokeWidth="1.5" />
            <text x="300" y="169" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF" fontFamily="IBM Plex Mono">Oil / Dirt</text>
            {Array.from({ length: 12 }).map((_, idx) => {
              const angle = (idx * Math.PI * 2) / 12;
              const x1 = 300 + Math.cos(angle) * 42;
              const y1 = 165 + Math.sin(angle) * 42;
              const x2 = 300 + Math.cos(angle) * 86;
              const y2 = 165 + Math.sin(angle) * 86;
              return (
                <g key={idx}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--text-primary)" strokeWidth="2" />
                  <circle cx={x2} cy={y2} r="7" fill={hardWater ? 'var(--text-secondary)' : 'var(--subj-chem)'} stroke="var(--bg-surface)" strokeWidth="1.5" />
                </g>
              );
            })}
            <text x="475" y="130" fontSize="11" fontWeight="600" fill="var(--text-primary)" fontFamily="IBM Plex Mono">Na⁺ ions (Water)</text>
            {hardWater && (
              <g>
                <rect x="435" y="210" width="160" height="54" rx="2" fill="var(--bg-elevated)" stroke="var(--accent-primary)" />
                <text x="515" y="233" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-primary)" fontFamily="IBM Plex Mono">Ca²⁺ + 2 RCOO⁻ →</text>
                <text x="515" y="250" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-primary)">Insoluble Scum</text>
              </g>
            )}
            {renderPin(1, 355, 130)}
            {renderPin(2, 386, 165)}
            {renderPin(3, 300, 140)}
            {renderPin(4, 135, 165)}
            {renderPin(5, 480, 150)}
          </svg>
        );

      case 'human-heart':
        return (
          <svg viewBox="0 0 640 320" className={svgContainerClass}>
            <rect x="245" y="18" width="150" height="44" rx="2" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <text x="320" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">LUNGS (Gas Exchange)</text>
            <rect x="235" y="264" width="170" height="40" rx="2" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <text x="320" y="289" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">BODY ORGANS & TISSUES</text>

            <rect x="195" y="95" width="115" height="65" rx="2" fill="var(--subj-chem)" fillOpacity="0.14" stroke="var(--subj-chem)" strokeWidth="2" />
            <text x="252" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Right Atrium</text>
            <text x="252" y="140" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">(Deoxygenated)</text>

            <rect x="195" y="168" width="115" height="72" rx="2" fill="var(--subj-chem)" fillOpacity="0.22" stroke="var(--subj-chem)" strokeWidth="2" />
            <text x="252" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Right Ventricle</text>
            <text x="252" y="216" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">(To Lungs)</text>

            <rect x="330" y="95" width="115" height="65" rx="2" fill="var(--accent-primary)" fillOpacity="0.14" stroke="var(--accent-primary)" strokeWidth="2" />
            <text x="387" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Left Atrium</text>
            <text x="387" y="140" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">(Oxygenated)</text>

            <rect x="330" y="168" width="115" height="72" rx="2" fill="var(--accent-primary)" fillOpacity="0.24" stroke="var(--accent-primary)" strokeWidth="4" />
            <text x="387" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Left Ventricle</text>
            <text x="387" y="216" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">(Thickest Wall)</text>

            <rect x="314" y="95" width="12" height="145" fill="var(--text-secondary)" />

            {(heartLoop === 'full' || heartLoop === 'pulmonary') && (
              <>
                <polyline points="195,205 110,205 110,40 245,40" fill="none" stroke="var(--subj-chem)" strokeWidth="2.5" />
                <text x="108" y="120" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--subj-chem)" transform="rotate(-90 108 120)" fontFamily="IBM Plex Mono">Pulmonary Artery</text>
                <polyline points="395,40 530,40 530,125 445,125" fill="none" stroke="var(--accent-primary)" strokeWidth="2.5" />
                <text x="546" y="88" fontSize="10" fontWeight="700" fill="var(--accent-primary)" fontFamily="IBM Plex Mono">Pulmonary Vein</text>
              </>
            )}

            {(heartLoop === 'full' || heartLoop === 'systemic') && (
              <>
                <polyline points="445,205 530,205 530,284 405,284" fill="none" stroke="var(--accent-primary)" strokeWidth="2.5" />
                <text x="546" y="245" fontSize="10" fontWeight="700" fill="var(--accent-primary)" fontFamily="IBM Plex Mono">Aorta (O₂)</text>
                <polyline points="235,284 110,284 110,125 195,125" fill="none" stroke="var(--subj-chem)" strokeWidth="2.5" />
                <text x="56" y="250" fontSize="10" fontWeight="700" fill="var(--subj-chem)" fontFamily="IBM Plex Mono">Vena Cava</text>
              </>
            )}

            {renderPin(1, 210, 108)}
            {renderPin(2, 210, 228)}
            {renderPin(3, 430, 108)}
            {renderPin(4, 430, 228)}
            {renderPin(5, 320, 168)}
          </svg>
        );

      case 'neuron-reflex': {
        const steps = [
          '1. Receptor detects hot stimulus',
          '2. Sensory neuron carries impulse to spinal cord',
          '3. Relay neuron processes reflex directly',
          '4. Motor neuron sends command outward',
          '5. Effector muscle contracts & withdraws hand',
        ];
        return (
          <svg viewBox="0 0 640 310" className={svgContainerClass}>
            <rect x="35" y="135" width="95" height="75" rx="2" fill="var(--subj-phys)" fillOpacity="0.18" stroke="var(--subj-phys)" strokeWidth="2" />
            <text x="82" y="168" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Skin Receptor</text>
            <text x="82" y="185" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">(Heat Stimulus)</text>

            <ellipse cx="500" cy="145" rx="95" ry="105" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="2" />
            <text x="500" y="65" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)">Spinal Cord (CNS)</text>
            <text x="500" y="232" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Message relayed to Brain</text>

            <polyline points="130,152 330,90 465,115" fill="none" stroke={reflexStep >= 2 ? 'var(--subj-bio)' : 'var(--border-rule)'} strokeWidth="3.5" />
            <text x="275" y="82" fontSize="11" fontWeight="700" fill="var(--subj-bio)" fontFamily="IBM Plex Mono">Sensory Neuron →</text>

            <line x1="465" y1="115" x2="465" y2="175" stroke={reflexStep >= 3 ? 'var(--accent-primary)' : 'var(--border-rule)'} strokeWidth="3.5" />
            <text x="520" y="148" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-primary)" fontFamily="IBM Plex Mono">Relay Neuron</text>

            <polyline points="465,175 330,220 205,220" fill="none" stroke={reflexStep >= 4 ? 'var(--subj-chem)' : 'var(--border-rule)'} strokeWidth="3.5" />
            <text x="315" y="242" fontSize="11" fontWeight="700" fill="var(--subj-chem)" fontFamily="IBM Plex Mono">← Motor Neuron</text>

            <rect x="95" y="220" width="110" height="55" rx="2" fill="var(--subj-chem)" fillOpacity={reflexStep >= 5 ? 0.2 : 0.05} stroke="var(--subj-chem)" strokeWidth="2" />
            <text x="150" y="245" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)">Effector Muscle</text>
            <text x="150" y="261" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">Hand Withdraws</text>

            <rect x="25" y="18" width="350" height="32" rx="2" fill="var(--bg-surface)" stroke="var(--border-rule)" />
            <text x="38" y="38" fontSize="11" fontWeight="600" fill="var(--text-primary)" fontFamily="IBM Plex Mono">{steps[Math.max(0, reflexStep - 1)]}</text>

            {renderPin(1, 82, 135)}
            {renderPin(2, 260, 110)}
            {renderPin(3, 465, 145)}
            {renderPin(4, 330, 220)}
            {renderPin(5, 150, 275)}
          </svg>
        );
      }

      case 'flower-reproduction':
        return (
          <svg viewBox="0 0 640 310" className={svgContainerClass}>
            <path d="M295,60 L345,60 L335,155 C385,175 385,255 320,260 C255,255 255,175 305,155 Z" fill={flowerStage === 'seed' ? 'var(--subj-phys)' : 'var(--subj-bio)'} fillOpacity="0.2" stroke="var(--subj-bio)" strokeWidth="2" />
            <ellipse cx="320" cy="212" rx="28" ry="22" fill={flowerStage === 'seed' ? 'var(--subj-phys)' : 'var(--bg-surface)'} stroke="var(--text-primary)" strokeWidth="1.5" />
            <text x="320" y="216" textAnchor="middle" fontSize="10" fontWeight="700" fill={flowerStage === 'seed' ? '#FFFFFF' : 'var(--text-primary)'} fontFamily="IBM Plex Mono">
              {flowerStage === 'seed' ? 'Seed' : 'Ovule (Egg)'}
            </text>
            <line x1="230" y1="220" x2="215" y2="105" stroke="var(--subj-chem)" strokeWidth="2.5" />
            <ellipse cx="215" cy="98" rx="18" ry="10" fill="var(--subj-phys)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <line x1="410" y1="220" x2="425" y2="105" stroke="var(--subj-chem)" strokeWidth="2.5" />
            <ellipse cx="425" cy="98" rx="18" ry="10" fill="var(--subj-phys)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <circle cx="320" cy="54" r="6" fill="var(--accent-primary)" />
            {flowerStage !== 'pollination' && (
              <path d="M320,61 L320,190" stroke="var(--accent-primary)" strokeWidth="2.5" strokeDasharray="5 3" />
            )}
            <text x="485" y="70" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">
              {flowerStage === 'pollination' ? 'Stage: Pollination' : flowerStage === 'tube' ? 'Stage: Pollen Tube' : 'Stage: Seed & Fruit'}
            </text>
            {renderPin(1, 215, 76)}
            {renderPin(2, 320, 42)}
            {renderPin(3, 336, 118)}
            {renderPin(4, 376, 205)}
            {renderPin(5, 320, 240)}
          </svg>
        );

      case 'mendel-sex-determination':
        return (
          <svg viewBox="0 0 640 310" className={svgContainerClass}>
            {geneticsMode === 'sex' ? (
              <>
                <rect x="95" y="28" width="160" height="48" rx="2" fill="var(--subj-bio)" fillOpacity="0.16" stroke="var(--subj-bio)" strokeWidth="1.5" />
                <text x="175" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">Mother (44 + XX)</text>
                <text x="175" y="66" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">100% Eggs carry X</text>

                <rect x="385" y="28" width="160" height="48" rx="2" fill="var(--subj-chem)" fillOpacity="0.16" stroke="var(--subj-chem)" strokeWidth="1.5" />
                <text x="465" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">Father (44 + XY)</text>
                <text x="465" y="66" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">50% X · 50% Y sperm</text>

                <circle cx="175" cy="126" r="22" fill="var(--bg-surface)" stroke="var(--subj-bio)" strokeWidth="2" />
                <text x="175" y="131" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">X</text>

                <circle cx="405" cy="126" r="22" fill="var(--bg-surface)" stroke="var(--subj-chem)" strokeWidth="2" />
                <text x="405" y="131" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">X</text>
                <circle cx="525" cy="126" r="22" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="2" />
                <text x="525" y="131" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">Y</text>

                <line x1="175" y1="148" x2="215" y2="212" stroke="var(--text-secondary)" strokeWidth="1.5" />
                <line x1="405" y1="148" x2="215" y2="212" stroke="var(--text-secondary)" strokeWidth="1.5" />
                <line x1="175" y1="148" x2="435" y2="212" stroke="var(--text-secondary)" strokeWidth="1.5" />
                <line x1="525" y1="148" x2="435" y2="212" stroke="var(--text-secondary)" strokeWidth="1.5" />

                <rect x="135" y="212" width="160" height="58" rx="2" fill="var(--bg-surface)" stroke="var(--subj-bio)" strokeWidth="2" />
                <text x="215" y="237" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">XX · Girl (50%)</text>
                <text x="215" y="255" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">X (egg) + X (sperm)</text>

                <rect x="355" y="212" width="160" height="58" rx="2" fill="var(--bg-surface)" stroke="var(--subj-chem)" strokeWidth="2" />
                <text x="435" y="237" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">XY · Boy (50%)</text>
                <text x="435" y="255" textAnchor="middle" fontSize="10" fill="var(--text-secondary)">X (egg) + Y (sperm)</text>
              </>
            ) : (
              <>
                <text x="320" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">
                  Mendel Monohybrid F2 Punnett Square (Tt × Tt)
                </text>
                <rect x="180" y="60" width="280" height="210" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
                <line x1="273" y1="60" x2="273" y2="270" stroke="var(--border-rule)" strokeWidth="1.5" />
                <line x1="366" y1="60" x2="366" y2="270" stroke="var(--border-rule)" strokeWidth="1.5" />
                <line x1="180" y1="120" x2="460" y2="120" stroke="var(--border-rule)" strokeWidth="1.5" />
                <line x1="180" y1="195" x2="460" y2="195" stroke="var(--border-rule)" strokeWidth="1.5" />
                <text x="320" y="95" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">T</text>
                <text x="413" y="95" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">t</text>
                <text x="226" y="162" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">T</text>
                <text x="226" y="238" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">t</text>
                <text x="320" y="162" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--subj-chem)" fontFamily="IBM Plex Mono">TT (Tall)</text>
                <text x="413" y="162" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--subj-chem)" fontFamily="IBM Plex Mono">Tt (Tall)</text>
                <text x="320" y="238" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--subj-chem)" fontFamily="IBM Plex Mono">Tt (Tall)</text>
                <text x="413" y="238" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-primary)" fontFamily="IBM Plex Mono">tt (Dwarf)</text>
                <text x="320" y="294" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-secondary)" fontFamily="IBM Plex Mono">
                  Phenotypic 3:1 · Genotypic 1 TT : 2 Tt : 1 tt
                </text>
              </>
            )}
            {renderPin(1, 95, 52)}
            {renderPin(2, 545, 52)}
            {renderPin(3, 135, 240)}
            {renderPin(4, 515, 240)}
            {renderPin(5, 320, 290)}
          </svg>
        );

      case 'ray-optics-simulator': {
        const scale = 3.8;
        const cx = 320;
        const cy = 160;
        const objX = cx - objectDistCm * scale;
        const fLeftX = cx - focalMag * scale;
        const cLeftX = cx - 2 * focalMag * scale;
        const fRightX = cx + focalMag * scale;
        const cRightX = cx + 2 * focalMag * scale;
        const objH = 44;

        const vClamped = Number.isFinite(vSigned) ? Math.max(-75, Math.min(75, vSigned)) : 75;
        const imgX = cx + vClamped * scale;
        const imgH = Number.isFinite(mag) ? Math.max(-85, Math.min(85, -mag * objH)) : -80;

        return (
          <svg viewBox="0 0 640 320" className={svgContainerClass}>
            <line x1="20" y1={cy} x2="620" y2={cy} stroke="var(--text-secondary)" strokeWidth="1.5" strokeDasharray="6 4" />
            {opticType === 'concave-mirror' ? (
              <path d={`M ${cx - 12} 45 Q ${cx + 18} ${cy} ${cx - 12} 275`} fill="none" stroke="var(--text-primary)" strokeWidth="3.5" />
            ) : (
              <path d={`M ${cx} 45 Q ${cx + 22} ${cy} ${cx} 275 Q ${cx - 22} ${cy} ${cx} 45 Z`} fill="var(--subj-chem)" fillOpacity="0.16" stroke="var(--subj-chem)" strokeWidth="2" />
            )}
            {[
              { x: cLeftX, lbl: opticType === 'concave-mirror' ? 'C' : '2F₁' },
              { x: fLeftX, lbl: opticType === 'concave-mirror' ? 'F' : 'F₁' },
              { x: fRightX, lbl: opticType === 'concave-mirror' ? '' : 'F₂' },
              { x: cRightX, lbl: opticType === 'concave-mirror' ? '' : '2F₂' },
            ].map(
              (pt, idx) =>
                pt.lbl && (
                  <g key={idx}>
                    <circle cx={pt.x} cy={cy} r="3.5" fill="var(--text-primary)" />
                    <text x={pt.x} y={cy + 18} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">
                      {pt.lbl}
                    </text>
                  </g>
                )
            )}
            <line x1={objX} y1={cy} x2={objX} y2={cy - objH} stroke="var(--text-primary)" strokeWidth="3" />
            <polygon points={`${objX},${cy - objH - 6} ${objX - 5},${cy - objH + 4} ${objX + 5},${cy - objH + 4}`} fill="var(--text-primary)" />
            <line x1={objX} y1={cy - objH} x2={cx} y2={cy - objH} stroke="var(--accent-primary)" strokeWidth="2" />
            {Number.isFinite(vSigned) && (
              <>
                <line x1={cx} y1={cy - objH} x2={imgX} y2={cy + imgH} stroke="var(--accent-primary)" strokeWidth="2" strokeDasharray={vSigned > 0 && opticType === 'concave-mirror' ? '5 4' : undefined} />
                <line x1={objX} y1={cy - objH} x2={imgX} y2={cy + imgH} stroke="var(--subj-chem)" strokeWidth="2" strokeDasharray={(vSigned > 0 && opticType === 'concave-mirror') || (vSigned < 0 && opticType === 'convex-lens') ? '5 4' : undefined} />
                <line x1={imgX} y1={cy} x2={imgX} y2={cy + imgH} stroke="var(--subj-phys)" strokeWidth="3" />
              </>
            )}
            <text x="320" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">
              {opticType === 'concave-mirror' ? 'Concave Mirror (f = −20 cm)' : 'Convex Lens (f = +20 cm)'} · u = −{objectDistCm} cm · {imageDesc}
            </text>
            {renderPin(1, cx, cy)}
            {renderPin(2, opticType === 'concave-mirror' ? fLeftX : fRightX, cy)}
            {renderPin(3, opticType === 'concave-mirror' ? cLeftX : cRightX, cy)}
            {renderPin(4, objX, cy - objH - 16)}
            {renderPin(5, imgX, cy + imgH + (imgH > 0 ? 16 : -16))}
          </svg>
        );
      }

      case 'human-eye-defects': {
        const focusX =
          eyeMode === 'myopia' ? 395 : eyeMode === 'hypermetropia' ? 505 : 455;
        return (
          <svg viewBox="0 0 640 310" className={svgContainerClass}>
            <circle cx="360" cy="155" r="98" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="2.5" />
            <path d="M 272 110 Q 242 155 272 200" fill="var(--subj-chem)" fillOpacity="0.16" stroke="var(--subj-chem)" strokeWidth="2.5" />
            <ellipse cx="300" cy="155" rx="12" ry="38" fill="var(--subj-phys)" fillOpacity="0.2" stroke="var(--subj-phys)" strokeWidth="2" />
            <path d="M 442 100 A 98 98 0 0 1 442 210" fill="none" stroke="var(--accent-primary)" strokeWidth="4.5" />
            <rect x="456" y="143" width="60" height="24" fill="var(--subj-phys)" fillOpacity="0.3" stroke="var(--subj-phys)" strokeWidth="1.5" />
            {eyeMode === 'myopia-fixed' && (
              <path d="M 190 95 Q 202 155 190 215 L 210 215 Q 198 155 210 95 Z" fill="var(--subj-chem)" fillOpacity="0.2" stroke="var(--subj-chem)" strokeWidth="2" />
            )}
            {eyeMode === 'hypermetropia-fixed' && (
              <ellipse cx="200" cy="155" rx="10" ry="60" fill="var(--subj-chem)" fillOpacity="0.2" stroke="var(--subj-chem)" strokeWidth="2" />
            )}
            <polyline points={`60,122 200,122 300,${eyeMode === 'myopia-fixed' ? 114 : eyeMode === 'hypermetropia-fixed' ? 128 : 122} ${focusX},155`} fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
            <polyline points={`60,188 200,188 300,${eyeMode === 'myopia-fixed' ? 196 : eyeMode === 'hypermetropia-fixed' ? 182 : 188} ${focusX},155`} fill="none" stroke="var(--accent-primary)" strokeWidth="2" />
            <circle cx={focusX} cy="155" r="5" fill={focusX === 455 ? 'var(--subj-chem)' : 'var(--accent-primary)'} />
            <text x="320" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">
              {eyeMode === 'normal' && 'Normal Eye: Sharp image formed directly on Retina'}
              {eyeMode === 'myopia' && 'Myopia (Uncorrected): Rays converge IN FRONT of Retina'}
              {eyeMode === 'myopia-fixed' && 'Myopia Corrected: Concave lens shifts focus ON Retina'}
              {eyeMode === 'hypermetropia' && 'Hypermetropia (Uncorrected): Rays converge BEHIND Retina'}
              {eyeMode === 'hypermetropia-fixed' && 'Hypermetropia Corrected: Convex lens focuses ON Retina'}
            </text>
            {renderPin(1, 255, 155)}
            {renderPin(2, 275, 118)}
            {renderPin(3, 300, 155)}
            {renderPin(4, 448, 120)}
            {renderPin(5, 500, 155)}
          </svg>
        );
      }

      case 'ohms-law-circuit':
        return (
          <svg viewBox="0 0 640 315" className={svgContainerClass}>
            <rect x="35" y="42" width="290" height="225" rx="2" fill="var(--bg-surface)" stroke="var(--border-rule)" strokeWidth="1.5" />
            <polyline points="60,225 60,90 120,90" fill="none" stroke="var(--text-primary)" strokeWidth="2" />
            <polyline points="260,90 300,90 300,225 60,225" fill="none" stroke="var(--text-primary)" strokeWidth="2" />
            {circuitMode === 'series' ? (
              <>
                <rect x="120" y="76" width="55" height="28" fill="var(--subj-phys)" fillOpacity="0.18" stroke="var(--subj-phys)" strokeWidth="1.5" />
                <text x="147" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">R₁ {r1Ohm}Ω</text>
                <line x1="175" y1="90" x2="205" y2="90" stroke="var(--text-primary)" strokeWidth="2" />
                <rect x="205" y="76" width="55" height="28" fill="var(--subj-chem)" fillOpacity="0.18" stroke="var(--subj-chem)" strokeWidth="1.5" />
                <text x="232" y="94" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">R₂ {r2Ohm}Ω</text>
              </>
            ) : (
              <>
                <polyline points="120,90 120,62 260,62 260,90" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" />
                <polyline points="120,90 120,122 260,122 260,90" fill="none" stroke="var(--text-primary)" strokeWidth="1.5" />
                <rect x="155" y="48" width="70" height="26" fill="var(--subj-phys)" fillOpacity="0.18" stroke="var(--subj-phys)" strokeWidth="1.5" />
                <text x="190" y="65" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">R₁ {r1Ohm}Ω</text>
                <rect x="155" y="109" width="70" height="26" fill="var(--subj-chem)" fillOpacity="0.18" stroke="var(--subj-chem)" strokeWidth="1.5" />
                <text x="190" y="126" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">R₂ {r2Ohm}Ω</text>
              </>
            )}
            <circle cx="88" cy="225" r="15" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            <text x="88" y="229" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">A</text>
            <polyline points="120,90 120,165 260,165 260,90" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" strokeDasharray="4 3" />
            <circle cx="190" cy="165" r="15" fill="var(--bg-surface)" stroke="var(--text-secondary)" strokeWidth="1.5" />
            <text x="190" y="169" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">V</text>
            <rect x="165" y="210" width="70" height="30" rx="2" fill="var(--bg-elevated)" stroke="var(--accent-primary)" strokeWidth="1.5" />
            <text x="200" y="229" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">{voltageV} V DC</text>

            <rect x="345" y="42" width="270" height="225" rx="2" fill="var(--bg-surface)" stroke="var(--border-rule)" strokeWidth="1.5" />
            <line x1="385" y1="230" x2="590" y2="230" stroke="var(--text-primary)" strokeWidth="1.5" />
            <line x1="385" y1="230" x2="385" y2="62" stroke="var(--text-primary)" strokeWidth="1.5" />
            <text x="488" y="252" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-secondary)" fontFamily="IBM Plex Mono">Current I (A) →</text>
            <text x="366" y="148" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-secondary)" transform="rotate(-90 366 148)" fontFamily="IBM Plex Mono">Voltage V (V) →</text>
            {(() => {
              const xEnd = Math.min(585, 385 + (totalI / 8) * 195);
              const yEnd = Math.max(68, 230 - (voltageV / 12) * 155);
              return (
                <>
                  <line x1="385" y1="230" x2={xEnd} y2={yEnd} stroke="var(--accent-primary)" strokeWidth="2.5" />
                  <circle cx={xEnd} cy={yEnd} r="4.5" fill="var(--accent-primary)" />
                </>
              );
            })()}
            <text x="400" y="76" fontSize="11" fontWeight="700" fill="var(--accent-primary)" fontFamily="IBM Plex Mono">
              R_eq = {rEq.toFixed(2)} Ω · I = {totalI.toFixed(2)} A
            </text>
            <text x="400" y="92" fontSize="10" fill="var(--text-secondary)" fontFamily="IBM Plex Mono">
              I₁ = {i1.toFixed(2)} A · I₂ = {i2.toFixed(2)} A · P = {totalPower.toFixed(1)} W
            </text>
            {renderPin(1, 88, 200)}
            {renderPin(2, 190, 185)}
            {renderPin(3, 240, 62)}
            {renderPin(4, 240, 225)}
            {renderPin(5, 495, 165)}
          </svg>
        );

      case 'magnetic-solenoid-lhr':
        return (
          <svg viewBox="0 0 640 315" className={svgContainerClass}>
            <rect x="115" y="100" width="250" height="80" rx="2" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
            {[0,1,2,3,4,5,6].map((i) => (
              <ellipse key={i} cx={142 + i * 32} cy="140" rx="10" ry="42" fill="none" stroke="var(--subj-phys)" strokeWidth="2.5" />
            ))}
            <line x1="80" y1="126" x2="405" y2="126" stroke="var(--subj-chem)" strokeWidth="2" />
            <line x1="80" y1="140" x2="405" y2="140" stroke="var(--subj-chem)" strokeWidth="2" />
            <line x1="80" y1="154" x2="405" y2="154" stroke="var(--subj-chem)" strokeWidth="2" />
            <rect x="75" y="122" width="32" height="36" rx="2" fill={polarityReversed ? 'var(--accent-primary)' : 'var(--subj-chem)'} />
            <text x="91" y="145" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF" fontFamily="IBM Plex Mono">
              {polarityReversed ? 'N' : 'S'}
            </text>
            <rect x="373" y="122" width="32" height="36" rx="2" fill={polarityReversed ? 'var(--subj-chem)' : 'var(--accent-primary)'} />
            <text x="389" y="145" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF" fontFamily="IBM Plex Mono">
              {polarityReversed ? 'S' : 'N'}
            </text>
            <rect x="435" y="45" width="185" height="225" rx="2" fill="var(--bg-surface)" stroke="var(--border-rule)" strokeWidth="1.5" />
            <text x="527" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">Fleming’s Left-Hand Rule</text>
            <text x="452" y="110" fontSize="11" fontWeight="600" fill="var(--subj-chem)" fontFamily="IBM Plex Mono">Forefinger (B): {lhrField}</text>
            <text x="452" y="138" fontSize="11" fontWeight="600" fill="var(--subj-phys)" fontFamily="IBM Plex Mono">Middle (I): {lhrCurrent}</text>
            <rect x="450" y="162" width="155" height="58" rx="2" fill="var(--bg-elevated)" stroke="var(--accent-primary)" />
            <text x="527" y="186" textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--text-secondary)">Thumb (Force / Motion):</text>
            <text x="527" y="206" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-primary)" fontFamily="IBM Plex Mono">{lhrForce}</text>

            <text x="240" y="242" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--text-secondary)" fontFamily="IBM Plex Mono">
              Uniform interior field ({polarityReversed ? 'N ← S inside' : 'S → N inside'})
            </text>
            {renderPin(1, 238, 92)}
            {renderPin(2, 238, 140)}
            {renderPin(3, polarityReversed ? 91 : 389, 108)}
            {renderPin(4, polarityReversed ? 389 : 91, 108)}
            {renderPin(5, 527, 250)}
          </svg>
        );

      case 'trophic-energy-pyramid': {
        const t1 = Math.round(solarEnergyJ * 0.01);
        const t2 = Math.round(t1 * 0.1);
        const t3 = Math.round(t2 * 0.1);
        const t4 = +(t3 * 0.1).toFixed(1);
        return (
          <svg viewBox="0 0 640 315" className={svgContainerClass}>
            <text x="320" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">
              Incident Sunlight: {solarEnergyJ.toLocaleString()} J → 1% Plant Capture ({t1.toLocaleString()} J) → 10% Law
            </text>
            <polygon points="270,55 370,55 395,105 245,105" fill="var(--accent-primary)" fillOpacity="0.2" stroke="var(--accent-primary)" strokeWidth="1.5" />
            <text x="320" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">T₄ Top Carnivore · {t4} J</text>

            <polygon points="240,110 400,110 430,160 210,160" fill="var(--subj-phys)" fillOpacity="0.2" stroke="var(--subj-phys)" strokeWidth="1.5" />
            <text x="320" y="139" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">T₃ Secondary · {t3} J</text>

            <polygon points="205,165 435,165 470,215 170,215" fill="var(--subj-bio)" fillOpacity="0.2" stroke="var(--subj-bio)" strokeWidth="1.5" />
            <text x="320" y="194" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">T₂ Herbivore · {t2.toLocaleString()} J</text>

            <polygon points="165,220 475,220 515,272 125,272" fill="var(--subj-chem)" fillOpacity="0.2" stroke="var(--subj-chem)" strokeWidth="1.5" />
            <text x="320" y="250" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-primary)" fontFamily="IBM Plex Mono">T₁ Producers (1% Solar) · {t1.toLocaleString()} J</text>

            <line x1="560" y1="265" x2="560" y2="62" stroke="var(--accent-primary)" strokeWidth="2.5" />
            <polygon points="560,55 554,68 566,68" fill="var(--accent-primary)" />
            <text x="580" y="165" fontSize="11" fontWeight="700" fill="var(--accent-primary)" transform="rotate(-90 580 165)" fontFamily="IBM Plex Mono">DDT Biomagnification ↑</text>

            <rect x="20" y="210" width="95" height="60" rx="2" fill="var(--bg-surface)" stroke="var(--border-rule)" strokeWidth="1.5" />
            <text x="67" y="236" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--text-primary)">Decomposers</text>
            <text x="67" y="252" textAnchor="middle" fontSize="9" fill="var(--text-secondary)">Recycle Nutrients</text>

            {renderPin(1, 495, 246)}
            {renderPin(2, 452, 190)}
            {renderPin(3, 415, 135)}
            {renderPin(4, 380, 80)}
            {renderPin(5, 67, 200)}
          </svg>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div className="bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px] p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D5D2C8] dark:border-[#444A44] pb-4">
        <div>
          <h3 className="text-lg font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
            {diagram.title}
          </h3>
          <p className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF] mt-0.5">
            {diagram.sourceRef}
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[3px]">
          <button
            type="button"
            onClick={() => setMode('explore')}
            className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
              mode === 'explore'
                ? 'bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522]'
                : 'text-[#77796C] dark:text-[#B6B9AF] hover:text-[#22231F] dark:hover:text-[#F0EFE8]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Explore Labels
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
              mode === 'quiz'
                ? 'bg-[#22231F] dark:bg-[#F0EFE8] text-[#FFFFFF] dark:text-[#202522]'
                : 'text-[#77796C] dark:text-[#B6B9AF] hover:text-[#22231F] dark:hover:text-[#F0EFE8]'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Missing-Label Activity
          </button>
        </div>
      </div>

      {/* Interactive Controls Deck */}
      <div className="bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-3.5 flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#22231F] dark:text-[#F0EFE8]">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#B43A32] dark:text-[#E18B79]" />
          Parameters:
        </div>

        {(diagram.id === 'electrolysis-water' || diagram.id === 'copper-refining') && (
          <>
            <button
              type="button"
              onClick={() => setSwitchOn((s) => !s)}
              className="px-3 py-1.5 text-xs font-medium rounded-[3px] bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] text-[#22231F] dark:text-[#F0EFE8] whitespace-nowrap cursor-pointer"
            >
              Power Switch: {switchOn ? 'ON (Closed)' : 'OFF (Open)'}
            </button>
            {diagram.id === 'electrolysis-water' && (
              <button
                type="button"
                onClick={() => setAcidifiedWater((a) => !a)}
                className="px-3 py-1.5 text-xs font-medium rounded-[3px] bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] text-[#22231F] dark:text-[#F0EFE8] whitespace-nowrap cursor-pointer"
              >
                Medium: {acidifiedWater ? 'Acidified Water (+H₂SO₄)' : 'Pure Distilled Water'}
              </button>
            )}
          </>
        )}

        {diagram.id === 'ph-chlor-alkali' && (
          <label className="flex items-center gap-3 text-xs font-medium text-[#22231F] dark:text-[#F0EFE8]">
            <span>
              Test pH Level: <strong className="font-mono tabular-nums">{phValue}</strong>
            </span>
            <input
              type="range"
              min={0}
              max={14}
              value={phValue}
              onChange={(e) => setPhValue(Number(e.target.value))}
              className="w-40 accent-[#B43A32] dark:accent-[#E18B79]"
            />
          </label>
        )}

        {diagram.id === 'soap-micelle' && (
          <button
            type="button"
            onClick={() => setHardWater((h) => !h)}
            className="px-3 py-1.5 text-xs font-medium rounded-[3px] bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] text-[#22231F] dark:text-[#F0EFE8] whitespace-nowrap cursor-pointer"
          >
            Water Type: {hardWater ? 'Hard Water (Ca²⁺ / Mg²⁺)' : 'Soft Distilled Water'}
          </button>
        )}

        {diagram.id === 'human-heart' && (
          <div className="flex flex-wrap gap-2">
            {(['full', 'pulmonary', 'systemic'] as const).map((loop) => (
              <button
                key={loop}
                type="button"
                onClick={() => setHeartLoop(loop)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[3px] border whitespace-nowrap cursor-pointer ${
                  heartLoop === loop
                    ? 'bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] border-[#B43A32] dark:border-[#E18B79]'
                    : 'bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] border-[#D5D2C8] dark:border-[#444A44]'
                }`}
              >
                {loop === 'full' ? 'Full Double Circulation' : loop === 'pulmonary' ? 'Pulmonary Loop' : 'Systemic Loop'}
              </button>
            ))}
          </div>
        )}

        {diagram.id === 'neuron-reflex' && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setReflexStep((s) => (s >= 5 ? 1 : s + 1))}
              className="px-3 py-1.5 text-xs font-medium rounded-[3px] bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] whitespace-nowrap cursor-pointer"
            >
              Step Impulse ({reflexStep}/5)
            </button>
            <button
              type="button"
              onClick={() => setReflexStep(5)}
              className="px-3 py-1.5 text-xs font-medium rounded-[3px] bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] text-[#22231F] dark:text-[#F0EFE8] whitespace-nowrap cursor-pointer"
            >
              Show Full Arc
            </button>
          </div>
        )}

        {diagram.id === 'flower-reproduction' && (
          <div className="flex flex-wrap gap-2">
            {([
              { id: 'pollination', label: '1. Pollination' },
              { id: 'tube', label: '2. Pollen Tube & Fertilisation' },
              { id: 'seed', label: '3. Seed & Fruit' },
            ] as const).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setFlowerStage(st.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-[3px] border whitespace-nowrap cursor-pointer ${
                  flowerStage === st.id
                    ? 'bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] border-[#B43A32] dark:border-[#E18B79]'
                    : 'bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] border-[#D5D2C8] dark:border-[#444A44]'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        )}

        {diagram.id === 'mendel-sex-determination' && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setGeneticsMode('sex')}
              className={`px-3 py-1.5 text-xs font-medium rounded-[3px] border whitespace-nowrap cursor-pointer ${
                geneticsMode === 'sex'
                  ? 'bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] border-[#B43A32] dark:border-[#E18B79]'
                  : 'bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] border-[#D5D2C8] dark:border-[#444A44]'
              }`}
            >
              Sex Determination (XX × XY)
            </button>
            <button
              type="button"
              onClick={() => setGeneticsMode('monohybrid')}
              className={`px-3 py-1.5 text-xs font-medium rounded-[3px] border whitespace-nowrap cursor-pointer ${
                geneticsMode === 'monohybrid'
                  ? 'bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] border-[#B43A32] dark:border-[#E18B79]'
                  : 'bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] border-[#D5D2C8] dark:border-[#444A44]'
              }`}
            >
              Monohybrid Punnett (Tt × Tt)
            </button>
          </div>
        )}

        {diagram.id === 'ray-optics-simulator' && (
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setOpticType('concave-mirror')}
                className={`px-3 py-1.5 text-xs font-medium rounded-[3px] border whitespace-nowrap cursor-pointer ${
                  opticType === 'concave-mirror'
                    ? 'bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] border-[#B43A32] dark:border-[#E18B79]'
                    : 'bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] border-[#D5D2C8] dark:border-[#444A44]'
                }`}
              >
                Concave Mirror
              </button>
              <button
                type="button"
                onClick={() => setOpticType('convex-lens')}
                className={`px-3 py-1.5 text-xs font-medium rounded-[3px] border whitespace-nowrap cursor-pointer ${
                  opticType === 'convex-lens'
                    ? 'bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] border-[#B43A32] dark:border-[#E18B79]'
                    : 'bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] border-[#D5D2C8] dark:border-[#444A44]'
                }`}
              >
                Convex Lens
              </button>
            </div>
            <label className="flex items-center gap-2 text-xs font-medium text-[#22231F] dark:text-[#F0EFE8]">
              <span>
                Object Distance |u|: <strong className="font-mono tabular-nums">{objectDistCm} cm</strong> (f = 20 cm)
              </span>
              <input
                type="range"
                min={10}
                max={60}
                step={5}
                value={objectDistCm}
                onChange={(e) => setObjectDistCm(Number(e.target.value))}
                className="w-36 accent-[#B43A32] dark:accent-[#E18B79]"
              />
            </label>
          </div>
        )}

        {diagram.id === 'human-eye-defects' && (
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'normal', label: 'Normal Eye' },
              { id: 'myopia', label: 'Myopia' },
              { id: 'myopia-fixed', label: 'Myopia + Concave' },
              { id: 'hypermetropia', label: 'Hypermetropia' },
              { id: 'hypermetropia-fixed', label: 'Hypermetropia + Convex' },
            ] as const).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setEyeMode(m.id)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-[3px] border whitespace-nowrap cursor-pointer ${
                  eyeMode === m.id
                    ? 'bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] border-[#B43A32] dark:border-[#E18B79]'
                    : 'bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] border-[#D5D2C8] dark:border-[#444A44]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}

        {diagram.id === 'ohms-law-circuit' && (
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex gap-1.5">
              {(['series', 'parallel'] as const).map((cm) => (
                <button
                  key={cm}
                  type="button"
                  onClick={() => setCircuitMode(cm)}
                  className={`px-3 py-1.5 font-medium rounded-[3px] border capitalize whitespace-nowrap cursor-pointer ${
                    circuitMode === cm
                      ? 'bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] border-[#B43A32] dark:border-[#E18B79]'
                      : 'bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] border-[#D5D2C8] dark:border-[#444A44]'
                  }`}
                >
                  {cm}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-1.5 font-medium text-[#22231F] dark:text-[#F0EFE8]">
              <span>V: <strong className="font-mono tabular-nums">{voltageV} V</strong></span>
              <input type="range" min={2} max={12} step={2} value={voltageV} onChange={(e) => setVoltageV(Number(e.target.value))} className="w-24 accent-[#B43A32] dark:accent-[#E18B79]" />
            </label>
            <label className="flex items-center gap-1.5 font-medium text-[#22231F] dark:text-[#F0EFE8]">
              <span>R₁: <strong className="font-mono tabular-nums">{r1Ohm} Ω</strong></span>
              <input type="range" min={2} max={12} step={1} value={r1Ohm} onChange={(e) => setR1Ohm(Number(e.target.value))} className="w-24 accent-[#B43A32] dark:accent-[#E18B79]" />
            </label>
            <label className="flex items-center gap-1.5 font-medium text-[#22231F] dark:text-[#F0EFE8]">
              <span>R₂: <strong className="font-mono tabular-nums">{r2Ohm} Ω</strong></span>
              <input type="range" min={2} max={12} step={1} value={r2Ohm} onChange={(e) => setR2Ohm(Number(e.target.value))} className="w-24 accent-[#B43A32] dark:accent-[#E18B79]" />
            </label>
          </div>
        )}

        {diagram.id === 'magnetic-solenoid-lhr' && (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => setPolarityReversed((p) => !p)}
              className="px-3 py-1.5 font-medium rounded-[3px] bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] text-[#22231F] dark:text-[#F0EFE8] whitespace-nowrap cursor-pointer"
            >
              Battery Polarity: {polarityReversed ? 'Reversed' : 'Standard'}
            </button>
            <button
              type="button"
              onClick={() => setLhrField((f) => (f === 'North' ? 'Downward' : 'North'))}
              className="px-3 py-1.5 font-medium rounded-[3px] bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] text-[#22231F] dark:text-[#F0EFE8] whitespace-nowrap cursor-pointer"
            >
              Field (B): {lhrField}
            </button>
            <button
              type="button"
              onClick={() => setLhrCurrent((c) => (c === 'East' ? 'West' : 'East'))}
              className="px-3 py-1.5 font-medium rounded-[3px] bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] text-[#22231F] dark:text-[#F0EFE8] whitespace-nowrap cursor-pointer"
            >
              Current (I): {lhrCurrent}
            </button>
          </div>
        )}

        {diagram.id === 'trophic-energy-pyramid' && (
          <label className="flex items-center gap-3 text-xs font-medium text-[#22231F] dark:text-[#F0EFE8]">
            <span>Incident Sunlight: <strong className="font-mono tabular-nums">{solarEnergyJ.toLocaleString()} J</strong></span>
            <input
              type="range"
              min={10000}
              max={200000}
              step={10000}
              value={solarEnergyJ}
              onChange={(e) => setSolarEnergyJ(Number(e.target.value))}
              className="w-44 accent-[#B43A32] dark:accent-[#E18B79]"
            />
          </label>
        )}
      </div>

      {/* Main Split: Diagram Canvas + Label Inspector / Quiz */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          {renderSvgCanvas()}
          <p className="font-reading text-sm text-[#77796C] dark:text-[#B6B9AF] leading-relaxed">
            {diagram.processExplanation}
          </p>
        </div>

        <div className="lg:col-span-5 space-y-4">
          {mode === 'explore' ? (
            <div className="space-y-2.5">
              <div className="text-xs font-mono font-semibold text-[#77796C] dark:text-[#B6B9AF]">
                Select numbered component (01–05)
              </div>
              <div className="space-y-2">
                {diagram.labels.map((lbl) => {
                  const active = lbl.id === selectedPin;
                  return (
                    <button
                      key={lbl.id}
                      type="button"
                      onClick={() => setSelectedPin(lbl.id)}
                      className={`w-full text-left p-3 rounded-[2px] border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F7F6F1] dark:bg-[#323934] border-[#B43A32] dark:border-[#E18B79] text-[#22231F] dark:text-[#F0EFE8]'
                          : 'bg-[#FFFFFF] dark:bg-[#292F2B] border-[#D5D2C8] dark:border-[#444A44] text-[#77796C] dark:text-[#B6B9AF] hover:border-[#77796C]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-5 h-5 rounded-[2px] text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                            active
                              ? 'bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522]'
                              : 'bg-[#22231F] dark:bg-[#444A44] text-[#FFFFFF] dark:text-[#F0EFE8]'
                          }`}
                        >
                          {lbl.id}
                        </span>
                        <span className="font-display font-semibold text-sm text-[#22231F] dark:text-[#F0EFE8]">
                          {lbl.name}
                        </span>
                      </div>
                      {active && (
                        <p className="mt-2 pl-7 font-reading text-xs text-[#22231F]/85 dark:text-[#F0EFE8]/85 leading-relaxed">
                          {lbl.role}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
              {activeLabel && (
                <div className="text-xs font-mono text-[#77796C] dark:text-[#B6B9AF] pt-1">
                  Active Component #{activeLabel.id} · {activeLabel.name}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3 bg-[#F7F6F1] dark:bg-[#323934] border border-[#D5D2C8] dark:border-[#444A44] rounded-[2px] p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-display font-semibold text-[#22231F] dark:text-[#F0EFE8]">
                  Identify All 5 Numbered Labels
                </span>
                {quizChecked && (
                  <span className="text-xs font-mono font-semibold text-[#B43A32] dark:text-[#E18B79] tabular-nums">
                    Score: {correctCount}/{diagram.labels.length}
                  </span>
                )}
              </div>

              <div className="space-y-2.5">
                {diagram.labels.map((lbl) => {
                  const chosen = quizAnswers[lbl.id] ?? '';
                  const isCorrect = quizChecked && chosen === lbl.name;
                  const isWrong = quizChecked && chosen !== lbl.name;
                  return (
                    <div key={lbl.id} className="space-y-1">
                      <label className="flex items-center justify-between gap-2 text-xs font-medium text-[#22231F] dark:text-[#F0EFE8]">
                        <span className="font-mono">Pin #{lbl.id}</span>
                        {quizChecked && (
                          <span
                            className={
                              isCorrect
                                ? 'text-[#416C65] dark:text-[#7BB5AB] font-semibold'
                                : 'text-[#B43A32] dark:text-[#E18B79] font-semibold'
                            }
                          >
                            {isCorrect ? 'Correct' : `Expected: ${lbl.name}`}
                          </span>
                        )}
                      </label>
                      <select
                        value={chosen}
                        onChange={(e) => handleQuizSelect(lbl.id, e.target.value)}
                        className={`w-full text-xs rounded-[2px] border px-2.5 py-2 bg-[#FFFFFF] dark:bg-[#292F2B] text-[#22231F] dark:text-[#F0EFE8] ${
                          isWrong
                            ? 'border-[#B43A32] dark:border-[#E18B79]'
                            : isCorrect
                            ? 'border-[#416C65] dark:border-[#7BB5AB]'
                            : 'border-[#D5D2C8] dark:border-[#444A44]'
                        }`}
                      >
                        <option value="">Select structure...</option>
                        {diagram.labels.map((opt) => (
                          <option key={opt.id} value={opt.name}>
                            {opt.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleCheckQuiz}
                  className="px-4 py-2 text-xs font-medium rounded-[3px] bg-[#B43A32] dark:bg-[#E18B79] text-[#FFFFFF] dark:text-[#202522] hover:bg-[#972F28] transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verify Labels
                </button>
                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="px-3 py-2 text-xs font-medium rounded-[3px] bg-[#FFFFFF] dark:bg-[#292F2B] border border-[#D5D2C8] dark:border-[#444A44] text-[#22231F] dark:text-[#F0EFE8] transition-colors flex items-center gap-1 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
