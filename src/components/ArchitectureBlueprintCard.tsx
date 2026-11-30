import React from 'react'
import { Server, Database, Cpu, CheckCircle } from 'lucide-react'

export const ArchitectureBlueprintCard: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#060B19] via-[#09152e] to-[#041c2c] p-5 flex flex-col justify-between border border-cyan-500/30 relative overflow-hidden group select-none">
      {/* Background Matrix/Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d40a_1px,transparent_1px),linear-gradient(to_bottom,#06b6d40a_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

      {/* Blueprint Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-cyan-500/20 pb-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-[11px] font-mono tracking-wider text-cyan-400 font-semibold uppercase">
            ML Pipeline & REST Microservice
          </span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
          Latency &lt; 45ms
        </span>
      </div>

      {/* Pipeline Architecture Flowchart */}
      <div className="relative z-10 py-3 grid grid-cols-4 gap-2 items-center">
        {/* Node 1: Order Input */}
        <div className="flex flex-col items-center text-center p-2 rounded-lg bg-slate-900/80 border border-slate-700/80 shadow-md">
          <Database className="w-5 h-5 text-emerald-400 mb-1" />
          <span className="text-[10px] font-mono font-bold text-slate-200">Order Input</span>
          <span className="text-[8px] text-slate-400 font-mono">Payload JSON</span>
        </div>

        {/* Node 2: Scikit-Learn Pipeline */}
        <div className="flex flex-col items-center text-center p-2 rounded-lg bg-slate-900/80 border border-cyan-500/40 shadow-md relative">
          <Cpu className="w-5 h-5 text-cyan-400 mb-1" />
          <span className="text-[10px] font-mono font-bold text-cyan-200">Scikit-Learn</span>
          <span className="text-[8px] text-slate-400 font-mono">Joblib Preproc</span>
        </div>

        {/* Node 3: FastAPI /predict */}
        <div className="flex flex-col items-center text-center p-2 rounded-lg bg-slate-900/80 border border-blue-500/40 shadow-md relative">
          <Server className="w-5 h-5 text-blue-400 mb-1" />
          <span className="text-[10px] font-mono font-bold text-blue-200">FastAPI</span>
          <span className="text-[8px] text-slate-400 font-mono">POST /predict</span>
        </div>

        {/* Node 4: Forecast Result */}
        <div className="flex flex-col items-center text-center p-2 rounded-lg bg-emerald-950/50 border border-emerald-500/50 shadow-md">
          <CheckCircle className="w-5 h-5 text-emerald-400 mb-1" />
          <span className="text-[10px] font-mono font-bold text-emerald-300">Net Sales</span>
          <span className="text-[8px] text-emerald-400/80 font-mono">Real-Time</span>
        </div>
      </div>

      {/* Pipeline Footer Spec */}
      <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-slate-400 bg-slate-950/60 px-3 py-1.5 rounded border border-slate-800">
        <span className="text-cyan-400">Endpoint: /api/v1/predict</span>
        <span className="text-emerald-400">Status: 200 OK</span>
      </div>
    </div>
  )
}
