import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Star, 
  RotateCcw, 
  CheckCircle2, 
  ArrowLeft, 
  Volume2, 
  VolumeX, 
  Sparkles,
  ArrowUp,
  ArrowDown,
  Info,
  Check,
  ChevronRight,
  Smile,
  Lightbulb,
  Play,
  Heart,
  Scale
} from 'lucide-react';

// Confetti effect helper
const launchConfetti = () => {
  if (window.confetti) {
    window.confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 }
    });
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState('menu');
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Web Audio API Synthesizer for rich child-friendly sound effects
  const playSound = (type) => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'correct') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.exponentialRampToValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
        osc.frequency.exponentialRampToValueAtTime(783.99, audioCtx.currentTime + 0.2); // G5
        gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
      } else if (type === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(261.63, audioCtx.currentTime); // C4
        osc.frequency.exponentialRampToValueAtTime(196.00, audioCtx.currentTime + 0.2); // G3
        gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.35);
      } else if (type === 'pop') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.05);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.08);
      } else if (type === 'win') {
        const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
        notes.forEach((freq, idx) => {
          const oscN = audioCtx.createOscillator();
          const gainN = audioCtx.createGain();
          oscN.connect(gainN);
          gainN.connect(audioCtx.destination);
          oscN.type = 'triangle';
          oscN.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.1);
          gainN.gain.setValueAtTime(0.2, audioCtx.currentTime + idx * 0.1);
          gainN.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + idx * 0.1 + 0.25);
          oscN.start(audioCtx.currentTime + idx * 0.1);
          oscN.stop(audioCtx.currentTime + idx * 0.1 + 0.25);
        });
      }
    } catch (e) {
      // Audio context fallbacks
    }
  };

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-amber-50 to-orange-100 font-sans text-slate-800 pb-12 selection:bg-amber-200">
      {/* Navbar Header */}
      <header className="bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => { setActiveTab('menu'); playSound('pop'); }}
          >
            <div className="bg-white p-2 rounded-2xl shadow-md text-amber-500 transform group-hover:rotate-12 transition duration-300">
              <Scale className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-wide drop-shadow-md">Ayo Belajar Pengukuran!</h1>
              <p className="text-xs sm:text-sm font-bold text-amber-900/80">Unit 1: Bandingkan & Ukur Berat Benda ⚖️</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {activeTab !== 'menu' && (
              <button 
                onClick={() => { setActiveTab('menu'); playSound('pop'); }}
                className="bg-white/20 hover:bg-white/30 text-white px-3.5 py-1.5 rounded-2xl font-black flex items-center gap-1.5 text-xs sm:text-sm transition backdrop-blur-md shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Menu Utama</span>
              </button>
            )}
            <button 
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="bg-white/20 hover:bg-white/30 text-white p-2.5 rounded-2xl transition backdrop-blur-md shadow-sm"
              title={soundEnabled ? "Matikan Suara" : "Nyalakan Suara"}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Container Utam */}
      <main className="max-w-5xl mx-auto px-4 mt-6">
        {activeTab === 'menu' && <MainMenu setActiveTab={setActiveTab} playSound={playSound} />}
        {activeTab === 'game' && <BalanceGame playSound={playSound} onBack={() => setActiveTab('menu')} />}
        {activeTab === 'sort' && <SortingGame playSound={playSound} onBack={() => setActiveTab('menu')} />}
        {activeTab === 'quiz' && <QuizMode playSound={playSound} onBack={() => setActiveTab('menu')} />}
        {activeTab === 'summary' && <SummarySection playSound={playSound} onBack={() => setActiveTab('menu')} />}
        {activeTab === 'reflection' && <ReflectionSection playSound={playSound} onBack={() => setActiveTab('menu')} />}
      </main>
    </div>
  );
}

// ---------------------------------------------------------
// 1. MAIN MENU
// ---------------------------------------------------------
function MainMenu({ setActiveTab, playSound }) {
  const menuItems = [
    {
      id: 'game',
      title: '1. Lab Timbangan Interaktif',
      desc: 'Cobalah menimbang boneka & buku memakai kelereng atau bola!',
      color: 'from-emerald-400 to-teal-500',
      badge: 'Simulasi Seru',
      icon: '⚖️',
      bgGlow: 'bg-emerald-100'
    },
    {
      id: 'sort',
      title: '2. Permainan Urutkan Berat',
      desc: 'Susun benda dari yang paling ringan sampai yang paling berat!',
      color: 'from-purple-400 to-indigo-500',
      badge: 'Tangan & Urutan',
      icon: '🧺',
      bgGlow: 'bg-purple-100'
    },
    {
      id: 'quiz',
      title: '3. Kuis Formatif (10 Soal)',
      desc: 'Jawab soal-soal interaktif bergambar dan kumpulkan bintangmu!',
      color: 'from-amber-400 to-orange-500',
      badge: 'Uji Kemampuan',
      icon: '⭐',
      bgGlow: 'bg-amber-100'
    },
    {
      id: 'summary',
      title: '4. Kartu Rangkuman Materi',
      desc: 'Pelajari ringkasan materi pengukuran berat benda yang mudah!',
      color: 'from-sky-400 to-blue-500',
      badge: 'Rangkuman Singkat',
      icon: '💡',
      bgGlow: 'bg-sky-100'
    },
    {
      id: 'reflection',
      title: '5. Ceklis Refleksi Diri',
      desc: 'Periksa sejauh mana kamu sudah paham materi Unit 1!',
      color: 'from-rose-400 to-pink-500',
      badge: 'Evaluasi Diri',
      icon: '🌟',
      bgGlow: 'bg-rose-100'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Intro Hero Banner */}
      <div className="bg-gradient-to-r from-yellow-300 via-amber-300 to-orange-400 rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <span className="bg-white/90 backdrop-blur-sm text-amber-950 font-black text-xs px-3.5 py-1.5 rounded-full inline-block mb-3 shadow-sm border border-amber-200">
            Matematika Kelas II SD (Fase A)
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight mb-2 drop-shadow-sm">
            Halo Teman-Teman! 👋
          </h2>
          <p className="text-amber-950 text-sm sm:text-base font-bold mb-4 leading-relaxed">
            Mari belajar membandingkan berat benda bersama Wayan, Ayu, dan Made! Kamu bisa mencoba timbangan interaktif, bermain game urutkan benda, dan menjawab kuis seru!
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-black text-amber-900">
            <span className="bg-white/70 px-3 py-1 rounded-xl shadow-xs">⚖️ Lebih Berat / Ringan</span>
            <span className="bg-white/70 px-3 py-1 rounded-xl shadow-xs">🔮 Satuan Tidak Baku</span>
            <span className="bg-white/70 px-3 py-1 rounded-xl shadow-xs">🎈 Paling Ringan & Berat</span>
          </div>
        </div>
        <div className="absolute right-4 bottom-2 hidden md:block opacity-90 select-none pointer-events-none">
          <span className="text-8xl">🐘⚖️🎈</span>
        </div>
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {menuItems.map((item) => (
          <div
            key={item.id}
            onClick={() => {
              playSound('pop');
              setActiveTab(item.id);
            }}
            className="bg-white rounded-3xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer border-2 border-slate-100 relative overflow-hidden group flex flex-col justify-between"
          >
            <div className="flex items-start space-x-4">
              <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-3xl sm:text-4xl shadow-md group-hover:scale-110 transition duration-300 flex-shrink-0 text-white`}>
                {item.icon}
              </div>
              <div className="flex-1">
                <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                  {item.badge}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-800 group-hover:text-amber-600 transition">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-slate-500 mt-1 leading-snug">
                  {item.desc}
                </p>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <span className="inline-flex items-center gap-1 text-xs font-black text-amber-600 group-hover:translate-x-1.5 transition">
                Mulai Main <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// 2. LAB TIMBANGAN INTERAKTIF (SIMULASI JUNGKAT-JUNGKIT)
// ---------------------------------------------------------
function BalanceGame({ playSound, onBack }) {
  const targetObjects = [
    { id: 'doll', name: 'Boneka 🧸', weightInMarbles: 4, weightInTennis: 2, desc: 'Boneka empuk' },
    { id: 'book', name: 'Buku Tulis 📘', weightInMarbles: 8, weightInTennis: 4, desc: 'Buku tebal' },
    { id: 'pencilBox', name: 'Kotak Pensil ✏️', weightInMarbles: 6, weightInTennis: 3, desc: 'Kotak pensil plastik' },
    { id: 'melon', name: 'Semangka 🍉', weightInMarbles: 12, weightInTennis: 6, desc: 'Semangka segar' }
  ];

  const units = [
    { id: 'marble', name: 'Kelereng 🔮', weightRatio: 1 },
    { id: 'tennis', name: 'Bola Tenis 🎾', weightRatio: 2 }
  ];

  const [selectedObj, setSelectedObj] = useState(targetObjects[0]);
  const [selectedUnit, setSelectedUnit] = useState(units[0]);
  const [unitCount, setUnitCount] = useState(0);
  const [isBalanced, setIsBalanced] = useState(false);

  // Target count calculation
  const targetNeeded = selectedUnit.id === 'marble' 
    ? selectedObj.weightInMarbles 
    : selectedObj.weightInTennis;

  useEffect(() => {
    setUnitCount(0);
    setIsBalanced(false);
  }, [selectedObj, selectedUnit]);

  const handleAdd = () => {
    if (isBalanced) return;
    playSound('pop');
    const nextCount = unitCount + 1;
    setUnitCount(nextCount);

    if (nextCount === targetNeeded) {
      setIsBalanced(true);
      playSound('correct');
      launchConfetti();
    }
  };

  const handleRemove = () => {
    if (unitCount <= 0 || isBalanced) return;
    playSound('pop');
    setUnitCount((prev) => prev - 1);
  };

  // Determine balance angle
  let angle = 12; // left heavier initially
  if (unitCount === targetNeeded) angle = 0; // balanced
  if (unitCount > targetNeeded) angle = -12; // right heavier

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 flex flex-wrap justify-between items-center gap-3">
        <div>
          <span className="bg-emerald-100 text-emerald-800 font-extrabold px-3 py-1 rounded-xl text-xs">
            Aktivitas 1: Praktik Menimbang
          </span>
          <h2 className="text-xl font-black text-slate-800 mt-1">Lab Timbangan Jungkat-Jungkit ⚖️</h2>
        </div>
        <button
          onClick={() => { setUnitCount(0); setIsBalanced(false); playSound('pop'); }}
          className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-3.5 py-2 rounded-2xl text-xs flex items-center gap-1.5 transition"
        >
          <RotateCcw className="w-4 h-4" /> Reset Timbangan
        </button>
      </div>

      {/* Target & Unit Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-200">
          <label className="text-xs font-black uppercase text-slate-400 block mb-2">Pilih Benda Di Kiri:</label>
          <div className="grid grid-cols-2 gap-2">
            {targetObjects.map((obj) => (
              <button
                key={obj.id}
                onClick={() => { setSelectedObj(obj); playSound('pop'); }}
                className={`p-2.5 rounded-2xl font-bold text-xs sm:text-sm border-2 transition ${
                  selectedObj.id === obj.id
                    ? 'bg-amber-100 border-amber-500 text-amber-950 font-black shadow-inner'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-amber-300'
                }`}
              >
                {obj.name}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-200">
          <label className="text-xs font-black uppercase text-slate-400 block mb-2">Pilih Satuan Di Kanan:</label>
          <div className="grid grid-cols-2 gap-2">
            {units.map((unit) => (
              <button
                key={unit.id}
                onClick={() => { setSelectedUnit(unit); playSound('pop'); }}
                className={`p-2.5 rounded-2xl font-bold text-xs sm:text-sm border-2 transition ${
                  selectedUnit.id === unit.id
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-950 font-black shadow-inner'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-300'
                }`}
              >
                {unit.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Interactive Seesaw Board */}
      <div className="bg-gradient-to-b from-sky-100 via-white to-amber-50 rounded-3xl p-6 sm:p-10 shadow-lg border-2 border-slate-200 text-center space-y-6">
        <p className="text-sm sm:text-base font-extrabold text-slate-800">
          Ukur berat <span className="text-amber-600">{selectedObj.name}</span> menggunakan <span className="text-emerald-600">{selectedUnit.name}</span> sampai timbangan seimbang!
        </p>

        {/* Dynamic Seesaw Graphic */}
        <div className="relative py-10 flex flex-col items-center justify-center min-h-[240px]">
          <div className="w-full max-w-xl relative flex items-center justify-center">
            {/* Base Stand */}
            <div className="w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[50px] border-b-slate-700 absolute bottom-[-24px] z-0 shadow-md" />

            {/* Plank Seesaw Beam */}
            <div 
              className="w-full h-4 bg-slate-800 rounded-full transition-transform duration-500 ease-out flex justify-between items-center px-4 relative z-10 origin-center shadow-lg"
              style={{ transform: `rotate(${angle}deg)` }}
            >
              {/* Left Basket (Target Item) */}
              <div className="transform -translate-y-14 flex flex-col items-center">
                <div className="bg-white border-2 border-amber-400 p-3 sm:p-4 rounded-3xl shadow-xl flex flex-col items-center min-w-[100px]">
                  <span className="text-4xl sm:text-5xl animate-bounce">{selectedObj.name.split(' ').pop()}</span>
                  <span className="text-xs font-black text-slate-800 mt-1">{selectedObj.name.split(' ')[0]}</span>
                </div>
                <div className="w-1 h-8 bg-slate-400"></div>
                <div className="w-20 h-2 bg-slate-700 rounded-full"></div>
              </div>

              {/* Center Pivot */}
              <div className="w-6 h-6 bg-amber-400 border-2 border-slate-900 rounded-full z-20 shadow-md"></div>

              {/* Right Basket (Units Added) */}
              <div className="transform -translate-y-14 flex flex-col items-center">
                <div className="bg-white border-2 border-emerald-400 p-3 sm:p-4 rounded-3xl shadow-xl flex flex-wrap items-center justify-center gap-1.5 min-w-[110px] max-w-[160px] min-h-[85px]">
                  {unitCount === 0 ? (
                    <span className="text-xs font-bold text-slate-300">Belum Ada</span>
                  ) : (
                    Array.from({ length: unitCount }).map((_, idx) => (
                      <span key={idx} className="text-2xl sm:text-3xl animate-pop">{selectedUnit.name.split(' ').pop()}</span>
                    ))
                  )}
                </div>
                <div className="w-1 h-8 bg-slate-400"></div>
                <div className="w-20 h-2 bg-slate-700 rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Feedback Label */}
          <div className="mt-10">
            {unitCount === 0 && (
              <span className="bg-slate-200 text-slate-700 px-4 py-2 rounded-full text-xs font-extrabold">
                👈 Tekan tombol + di bawah untuk menambah {selectedUnit.name}!
              </span>
            )}
            {unitCount > 0 && unitCount < targetNeeded && (
              <span className="bg-amber-100 text-amber-900 px-4 py-2 rounded-full text-xs font-extrabold border border-amber-300">
                ⚠️ Benda di kiri masih LEBIH BERAT! (Kurang {targetNeeded - unitCount} lagi)
              </span>
            )}
            {unitCount > targetNeeded && (
              <span className="bg-rose-100 text-rose-900 px-4 py-2 rounded-full text-xs font-extrabold border border-rose-300">
                ⚠️ Sisi kanan jadi LEBIH BERAT! Tekan tombol - untuk mengurangi.
              </span>
            )}
            {isBalanced && (
              <div className="bg-emerald-100 border-2 border-emerald-400 text-emerald-950 p-4 rounded-3xl shadow-md inline-block animate-bounce">
                <h4 className="text-base font-black">🎉 Hore! Timbangan Seimbang!</h4>
                <p className="text-xs font-extrabold mt-0.5">
                  Berat 1 {selectedObj.name.split(' ')[0]} = <span className="underline">{unitCount} {selectedUnit.name}</span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Counter Add/Remove Controls */}
        <div className="flex items-center justify-center gap-6 bg-white p-4 rounded-3xl border border-slate-200 shadow-sm max-w-sm mx-auto">
          <button
            onClick={handleRemove}
            disabled={unitCount <= 0 || isBalanced}
            className="w-14 h-14 rounded-2xl bg-rose-100 text-rose-700 hover:bg-rose-200 disabled:opacity-40 font-black text-3xl flex items-center justify-center transition shadow-xs"
          >
            -
          </button>
          
          <div className="text-center">
            <span className="text-3xl font-black text-slate-800">{unitCount}</span>
            <span className="block text-xs font-bold text-slate-400">{selectedUnit.name.split(' ')[0]}</span>
          </div>

          <button
            onClick={handleAdd}
            disabled={isBalanced}
            className="w-14 h-14 rounded-2xl bg-emerald-500 text-white hover:bg-emerald-600 disabled:opacity-40 font-black text-3xl flex items-center justify-center shadow-md transition"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// 3. GAME URUTKAN BERAT BENDA
// ---------------------------------------------------------
function SortingGame({ playSound, onBack }) {
  const initialData = [
    { id: '1', name: 'Bulu Ayam 🪶', weight: 1 },
    { id: '2', name: 'Apel Merah 🍎', weight: 3 },
    { id: '3', name: 'Buku Tebal 📘', weight: 6 },
    { id: '4', name: 'Semangka Besar 🍉', weight: 10 }
  ];

  const [items, setItems] = useState([
    initialData[2],
    initialData[0],
    initialData[3],
    initialData[1]
  ]);

  const [isSuccess, setIsSuccess] = useState(false);

  const moveUp = (idx) => {
    if (idx === 0) return;
    playSound('pop');
    const next = [...items];
    const temp = next[idx];
    next[idx] = next[idx - 1];
    next[idx - 1] = temp;
    setItems(next);
    setIsSuccess(false);
  };

  const moveDown = (idx) => {
    if (idx === items.length - 1) return;
    playSound('pop');
    const next = [...items];
    const temp = next[idx];
    next[idx] = next[idx + 1];
    next[idx + 1] = temp;
    setItems(next);
    setIsSuccess(false);
  };

  const handleCheck = () => {
    let ok = true;
    for (let i = 0; i < items.length - 1; i++) {
      if (items[i].weight > items[i + 1].weight) {
        ok = false;
        break;
      }
    }

    if (ok) {
      setIsSuccess(true);
      playSound('win');
      launchConfetti();
    } else {
      setIsSuccess(false);
      playSound('wrong');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 flex justify-between items-center">
        <div>
          <span className="bg-purple-100 text-purple-800 font-extrabold px-3 py-1 rounded-xl text-xs">
            Aktivitas 2: Permainan Urutan
          </span>
          <h2 className="text-xl font-black text-slate-800 mt-1">Urutkan dari Paling Ringan ➡️ Paling Berat! 🧺</h2>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border-2 border-purple-100 space-y-6">
        <p className="text-xs sm:text-sm font-extrabold text-purple-900 bg-purple-50 p-4 rounded-2xl border border-purple-200">
          💡 <strong>Petunjuk:</strong> Gunakan tombol panah ⬆️ / ⬇️ untuk memindahkan urutan benda. Susun dari benda <strong>PALING RINGAN (Atas)</strong> hingga <strong>PALING BERAT (Bawah)</strong>!
        </p>

        {/* List of Reordering Items */}
        <div className="space-y-3">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border-2 flex items-center justify-between transition-all duration-300 ${
                isSuccess 
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950' 
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-purple-300'
              }`}
            >
              <div className="flex items-center space-x-4">
                <span className="w-9 h-9 rounded-2xl bg-purple-200 text-purple-900 font-black flex items-center justify-center text-sm shadow-xs">
                  {idx + 1}
                </span>
                <div>
                  <h4 className="text-base sm:text-lg font-black">{item.name}</h4>
                  <span className="text-[11px] font-bold text-slate-400">
                    {idx === 0 ? 'Urutan Atas (Paling Ringan)' : idx === items.length - 1 ? 'Urutan Bawah (Paling Berat)' : 'Benda Sedang'}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => moveUp(idx)}
                  disabled={idx === 0 || isSuccess}
                  className="p-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 disabled:opacity-30 hover:bg-purple-100 transition shadow-xs"
                  title="Pindah ke atas"
                >
                  <ArrowUp className="w-5 h-5" />
                </button>
                <button
                  onClick={() => moveDown(idx)}
                  disabled={idx === items.length - 1 || isSuccess}
                  className="p-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 disabled:opacity-30 hover:bg-purple-100 transition shadow-xs"
                  title="Pindah ke bawah"
                >
                  <ArrowDown className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Success Banner */}
        {isSuccess && (
          <div className="bg-emerald-100 border-2 border-emerald-400 p-5 rounded-3xl text-center animate-bounce space-y-1">
            <h3 className="text-lg font-black text-emerald-950">🎉 Luar Biasa! Urutanmu Benar!</h3>
            <p className="text-xs font-bold text-emerald-800">
              Bulu Ayam (Paling Ringan) ➡️ Apel Merah ➡️ Buku Tebal ➡️ Semangka (Paling Berat).
            </p>
          </div>
        )}

        <div className="flex justify-end pt-2">
          {!isSuccess ? (
            <button
              onClick={handleCheck}
              className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-black px-6 py-3 rounded-2xl shadow-md transition"
            >
              Periksa Urutan
            </button>
          ) : (
            <button
              onClick={onBack}
              className="bg-slate-800 text-white font-black px-6 py-3 rounded-2xl shadow-md hover:bg-slate-900 transition"
            >
              Kembali ke Menu Utama
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// 4. KUIS FORMATIF 10 SOAL
// ---------------------------------------------------------
function QuizMode({ playSound, onBack }) {
  const quizQuestions = [
    {
      id: 1,
      question: "Pada timbangan jungkat-jungkit, sisi kiri turun dan sisi kanan naik. Benda di sisi kiri ....",
      options: [
        { id: 'A', text: "lebih ringan" },
        { id: 'B', text: "lebih berat" },
        { id: 'C', text: "sama berat" },
        { id: 'D', text: "lebih panjang" }
      ],
      correct: 'B',
      explanation: "Sisi timbangan yang TURUN (ke bawah) selalu berisi benda yang LEBIH BERAT.",
      leftItem: "Semangka 🍉",
      rightItem: "Jeruk 🍊",
      state: "left-down"
    },
    {
      id: 2,
      question: "Di antara benda-benda berikut, benda yang paling ringan adalah ....",
      options: [
        { id: 'A', text: "Batu besar" },
        { id: 'B', text: "Buku tebal" },
        { id: 'C', text: "Bulu ayam" },
        { id: 'D', text: "Kursi kayu" }
      ],
      correct: 'C',
      explanation: "Bulu ayam sangat ringan dibandingkan batu, buku, atau kursi.",
      leftItem: "Batu 🪨",
      rightItem: "Bulu 🪶",
      state: "left-down"
    },
    {
      id: 3,
      question: "Pensil lebih ringan dari buku. Buku lebih ringan dari tas. Benda yang paling berat adalah ....",
      options: [
        { id: 'A', text: "Pensil" },
        { id: 'B', text: "Buku" },
        { id: 'C', text: "Tas" },
        { id: 'D', text: "Semua sama berat" }
      ],
      correct: 'C',
      explanation: "Tas lebih berat dari buku, dan buku lebih berat dari pensil. Jadi Tas paling berat!",
      leftItem: "Pensil ✏️",
      rightItem: "Tas 🎒",
      state: "right-down"
    },
    {
      id: 4,
      question: "Sebuah mangga seimbang dengan 7 kelereng. Berat mangga adalah ....",
      options: [
        { id: 'A', text: "5 kelereng" },
        { id: 'B', text: "6 kelereng" },
        { id: 'C', text: "7 kelereng" },
        { id: 'D', text: "8 kelereng" }
      ],
      correct: 'C',
      explanation: "Timbangan seimbang artinya berat benda di kedua sisi sama persis (7 kelereng).",
      leftItem: "Mangga 🥭",
      rightItem: "7 Kelereng 🔮",
      state: "balanced"
    },
    {
      id: 5,
      question: "Berat buku 9 kelereng. Berat penghapus 4 kelereng. Pernyataan yang benar adalah ....",
      options: [
        { id: 'A', text: "Buku lebih ringan dari penghapus" },
        { id: 'B', text: "Buku lebih berat dari penghapus" },
        { id: 'C', text: "Buku dan penghapus sama berat" },
        { id: 'D', text: "Penghapus lebih berat dari buku" }
      ],
      correct: 'B',
      explanation: "9 kelereng lebih banyak dari 4 kelereng, jadi Buku LEBIH BERAT daripada penghapus.",
      leftItem: "Buku (9🔮)",
      rightItem: "Penghapus (4🔮)",
      state: "left-down"
    },
    {
      id: 6,
      question: "Labu lebih berat dari kol. Kol lebih berat dari wortel. Benda yang paling berat adalah ....",
      options: [
        { id: 'A', text: "Wortel" },
        { id: 'B', text: "Kol" },
        { id: 'C', text: "Labu" },
        { id: 'D', text: "Semua sama berat" }
      ],
      correct: 'C',
      explanation: "Urutan dari paling berat: Labu > Kol > Wortel. Jadi Labu paling berat!",
      leftItem: "Labu 🎃",
      rightItem: "Kol 🥬",
      state: "left-down"
    },
    {
      id: 7,
      question: "Boneka seimbang dengan 4 bola tenis. Topi seimbang dengan 2 bola tenis. Benda yang lebih ringan adalah ....",
      options: [
        { id: 'A', text: "Boneka" },
        { id: 'B', text: "Topi" },
        { id: 'C', text: "Keduanya sama berat" },
        { id: 'D', text: "Tidak dapat diketahui" }
      ],
      correct: 'B',
      explanation: "Topi hanya membutuhkan 2 bola tenis, sehingga Topi LEBIH RINGAN dari boneka.",
      leftItem: "Boneka (4🎾)",
      rightItem: "Topi (2🎾)",
      state: "left-down"
    },
    {
      id: 8,
      question: "Sebuah buku seimbang dengan 6 kelereng. Benda yang lebih berat dari buku seimbang dengan ....",
      options: [
        { id: 'A', text: "4 kelereng" },
        { id: 'B', text: "5 kelereng" },
        { id: 'C', text: "6 kelereng" },
        { id: 'D', text: "9 kelereng" }
      ],
      correct: 'D',
      explanation: "Benda yang lebih berat memerlukan jumlah kelereng yang LEBIH BANYAK dari 6, yaitu 9 kelereng.",
      leftItem: "Buku (6🔮)",
      rightItem: "Benda Berat (9🔮)",
      state: "right-down"
    },
    {
      id: 9,
      question: "Topi (3 kelereng), Botol (7 kelereng), Kotak Pensil (5 kelereng). Urutan dari yang paling ringan adalah ....",
      options: [
        { id: 'A', text: "Botol, Kotak Pensil, Topi" },
        { id: 'B', text: "Topi, Kotak Pensil, Botol" },
        { id: 'C', text: "Kotak Pensil, Topi, Botol" },
        { id: 'D', text: "Topi, Botol, Kotak Pensil" }
      ],
      correct: 'B',
      explanation: "Urutan kelereng dari sedikit ke banyak: 3 (Topi), 5 (Kotak Pensil), 7 (Botol).",
      leftItem: "Topi 🧢",
      rightItem: "Botol 🍾",
      state: "right-down"
    },
    {
      id: 10,
      question: "Buku diukur dengan 8 kelereng. Penghapus diukur dengan 4 koin. Agar bisa dibandingkan langsung, kedua benda harus diukur dengan ....",
      options: [
        { id: 'A', text: "Satuan yang sama" },
        { id: 'B', text: "Satuan yang berbeda" },
        { id: 'C', text: "Tangan kanan saja" },
        { id: 'D', text: "Mata saja" }
      ],
      correct: 'A',
      explanation: "Ingat! Pembandingan harus memakai SATUAN YANG SAMA agar hasilnya tepat.",
      leftItem: "Buku (Kelereng)",
      rightItem: "Penghapus (Koin)",
      state: "balanced"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const q = quizQuestions[currentIndex];

  const handleSelect = (id) => {
    if (isAnswered) return;
    playSound('pop');
    setSelectedOpt(id);
  };

  const handleCheck = () => {
    if (!selectedOpt || isAnswered) return;

    const correct = selectedOpt === q.correct;
    if (correct) {
      playSound('correct');
      setScore((prev) => prev + 10);
    } else {
      playSound('wrong');
    }
    setIsAnswered(true);
  };

  const handleNext = () => {
    playSound('pop');
    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
      playSound('win');
      launchConfetti();
    }
  };

  if (showResult) {
    const isPassed = score >= 70;
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-4 border-amber-200 max-w-xl mx-auto text-center space-y-6">
        <div className="inline-block bg-amber-100 p-4 rounded-full text-5xl mb-2 animate-bounce">
          {isPassed ? '🏆🌟' : '💪📚'}
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-800">
          {isPassed ? 'Selamat! Kamu Lulus Kuis!' : 'Yuk, Pelajari Lagi!'}
        </h2>
        
        {/* Score Card */}
        <div className="bg-gradient-to-r from-amber-400 to-orange-400 text-white p-6 rounded-3xl shadow-md">
          <span className="text-xs font-black uppercase text-amber-100 tracking-wider">Nilai Perolehan Kamu</span>
          <div className="text-5xl font-black my-1">{score} <span className="text-2xl font-bold">/ 100</span></div>
          <span className="text-xs font-bold text-amber-100 block mt-2">
            Target KKM Minimal: 70 Point
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => { setCurrentIndex(0); setSelectedOpt(null); setIsAnswered(false); setScore(0); setShowResult(false); playSound('pop'); }}
            className="bg-amber-500 text-white font-black px-6 py-3 rounded-2xl hover:bg-amber-600 transition flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" /> Ulangi Kuis
          </button>
          <button
            onClick={onBack}
            className="bg-slate-200 text-slate-800 font-black px-6 py-3 rounded-2xl hover:bg-slate-300 transition flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" /> Menu Utama
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Quiz Progress */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex justify-between items-center">
        <span className="bg-amber-100 text-amber-900 font-black px-3 py-1 rounded-xl text-xs">
          Soal {currentIndex + 1} dari {quizQuestions.length}
        </span>
        <div className="flex items-center gap-1.5 font-black text-slate-700 text-sm">
          <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
          <span>Skor: {score}</span>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border-2 border-amber-100 space-y-6">
        <h3 className="text-base sm:text-lg font-black text-slate-800 leading-snug">
          {q.question}
        </h3>

        {/* Seesaw Visual Display */}
        <SeesawVisual leftText={q.leftItem} rightText={q.rightItem} state={q.state} />

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options.map((opt) => {
            let style = "bg-slate-50 border-slate-200 text-slate-700 hover:border-amber-400 hover:bg-amber-50";

            if (selectedOpt === opt.id) {
              style = "bg-amber-100 border-amber-500 text-amber-950 font-black shadow-inner";
            }

            if (isAnswered) {
              if (opt.id === q.correct) {
                style = "bg-emerald-100 border-emerald-500 text-emerald-950 font-black";
              } else if (selectedOpt === opt.id && selectedOpt !== q.correct) {
                style = "bg-rose-100 border-rose-400 text-rose-950 font-bold";
              }
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id)}
                disabled={isAnswered}
                className={`p-4 rounded-2xl border-2 text-left text-xs sm:text-sm transition flex items-center justify-between font-bold ${style}`}
              >
                <div className="flex items-center space-x-3">
                  <span className="w-7 h-7 rounded-xl bg-white border border-slate-300 flex items-center justify-center font-black text-xs text-slate-700 shadow-xs">
                    {opt.id}
                  </span>
                  <span>{opt.text}</span>
                </div>
                {isAnswered && opt.id === q.correct && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {isAnswered && (
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl text-amber-950 text-xs sm:text-sm font-semibold flex items-start gap-2">
            <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block font-black text-amber-900 mb-0.5">Pembahasan:</strong>
              {q.explanation}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="flex justify-end pt-2">
          {!isAnswered ? (
            <button
              onClick={handleCheck}
              disabled={!selectedOpt}
              className={`px-6 py-3 rounded-2xl font-black text-xs sm:text-sm text-white transition ${
                selectedOpt 
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 shadow-md' 
                  : 'bg-slate-300 cursor-not-allowed'
              }`}
            >
              Periksa Jawaban
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-2xl font-black text-xs sm:text-sm shadow-md transition flex items-center gap-1.5"
            >
              <span>{currentIndex === quizQuestions.length - 1 ? 'Lihat Hasil Kuis' : 'Soal Berikutnya'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Seesaw Visual Widget Component for Quiz
function SeesawVisual({ leftText, rightText, state }) {
  let rot = "rotate-0";
  if (state === 'left-down') rot = "rotate-6";
  if (state === 'right-down') rot = "-rotate-6";

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 flex flex-col items-center justify-center min-h-[150px]">
      <span className="text-[10px] font-black uppercase text-slate-400 mb-2">Gambar Timbangan:</span>
      <div className="w-full max-w-sm relative flex items-center justify-center py-4">
        <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[28px] border-b-amber-700 absolute bottom-0 z-0" />
        <div className={`w-full h-2.5 bg-amber-900 rounded-full transition-transform duration-500 flex justify-between items-center px-2 relative z-10 ${rot}`}>
          <div className="transform -translate-y-5 bg-white border border-amber-400 px-2.5 py-1 rounded-xl shadow-xs text-xs font-black text-slate-800">
            {leftText}
          </div>
          <div className="w-3 h-3 bg-amber-400 rounded-full border border-slate-900"></div>
          <div className="transform -translate-y-5 bg-white border border-amber-400 px-2.5 py-1 rounded-xl shadow-xs text-xs font-black text-slate-800">
            {rightText}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// 5. SUMMARY SECTION
// ---------------------------------------------------------
function SummarySection({ playSound, onBack }) {
  const cards = [
    {
      title: "1. Berat dan Ringan",
      color: "from-amber-400 to-orange-400",
      content: "Benda berat sulit diangkat (contoh: meja, batu besar). Benda ringan mudah diangkat (contoh: kapas, bulu ayam)."
    },
    {
      title: "2. Membandingkan dengan Timbangan",
      color: "from-emerald-400 to-teal-400",
      content: "Sisi yang TURUN = Lebih Berat. Sisi yang NAIK = Lebih Ringan. Sisi SEJAGAR = Sama Berat (Seimbang)."
    },
    {
      title: "3. Paling Berat & Paling Ringan",
      color: "from-purple-400 to-indigo-400",
      content: "Paling Berat artinya lebih berat dari SEMUA benda lain. Paling Ringan artinya lebih ringan dari SEMUA benda lain."
    },
    {
      title: "4. Satuan Tidak Baku",
      color: "from-sky-400 to-blue-400",
      content: "Mengukur berat menggunakan kelereng, bola tenis, atau koin. Tulis hasilnya lengkap dengan satuannya (misal: 4 bola tenis)."
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 flex justify-between items-center">
        <div>
          <span className="bg-sky-100 text-sky-800 font-extrabold px-3 py-1 rounded-xl text-xs">
            Rangkuman
          </span>
          <h2 className="text-xl font-black text-slate-800 mt-1">Ringkasan Materi Berat Benda 💡</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((c, i) => (
          <div key={i} className="bg-white rounded-3xl p-6 shadow-md border border-slate-100 space-y-2">
            <span className={`text-white text-xs font-black px-3 py-1 rounded-xl bg-gradient-to-r ${c.color} inline-block shadow-xs`}>
              {c.title}
            </span>
            <p className="text-xs sm:text-sm font-bold text-slate-700 leading-relaxed pt-1">
              {c.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// 6. REFLECTION SECTION
// ---------------------------------------------------------
function ReflectionSection({ playSound, onBack }) {
  const [list, setList] = useState([
    { id: 1, text: "Aku bisa memakai kata lebih berat, lebih ringan, dan sama berat.", checked: false },
    { id: 2, text: "Aku bisa menentukan benda yang paling berat dan paling ringan.", checked: false },
    { id: 3, text: "Aku bisa membaca timbangan yang turun, naik, dan seimbang.", checked: false },
    { id: 4, text: "Aku bisa mengukur berat benda dengan kelereng atau bola tenis.", checked: false },
    { id: 5, text: "Aku tahu bahwa pembandingan harus menggunakan satuan yang sama.", checked: false }
  ]);

  const toggle = (id) => {
    playSound('pop');
    setList(list.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const total = list.filter(i => i.checked).length;

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 text-center">
        <span className="bg-rose-100 text-rose-800 font-extrabold px-3 py-1 rounded-xl text-xs">
          Refleksi Mandiri
        </span>
        <h2 className="text-xl font-black text-slate-800 mt-1">Ceklis Kemampuanku 🌟</h2>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border-2 border-rose-100 space-y-3">
        {list.map((item) => (
          <div
            key={item.id}
            onClick={() => toggle(item.id)}
            className={`p-4 rounded-2xl border-2 flex items-center space-x-3 cursor-pointer transition ${
              item.checked ? 'bg-rose-50 border-rose-400 text-rose-950 font-bold' : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition ${item.checked ? 'bg-rose-500 text-white' : 'bg-white border-2 border-slate-300'}`}>
              {item.checked && <Check className="w-4 h-4 stroke-[3]" />}
            </div>
            <span className="text-xs sm:text-sm font-bold">{item.text}</span>
          </div>
        ))}

        <div className="pt-4 border-t border-slate-100 text-center">
          <span className="text-xs font-black text-slate-400 uppercase tracking-wider block mb-1">Hasil Refleksi</span>
          <span className="text-2xl font-black text-rose-600">{total} / {list.length} Kemampuan Dikuasai</span>
        </div>
      </div>
    </div>
  );
}