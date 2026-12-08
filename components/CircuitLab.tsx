'use client'

import { useState } from 'react'

const traces = [
  'M58 68H140L166 94H238',
  'M58 229H178V142L202 118H238',
  'M140 68V184L159 203H228',
  'M178 229H228',
  'M320 105H379L410 74H466',
  'M320 215H379L410 246H466',
]

export default function CircuitLab() {
  const [a, setA] = useState(true)
  const [b, setB] = useState(false)
  const sum = a !== b
  const carry = a && b
  const live = [a, b, a, b, sum, carry]

  return <figure className="circuit-lab" aria-labelledby="lab-title">
    <figcaption className="lab-top"><span id="lab-title">SIGNAL LAB <b>01</b></span><span><i /> LIVE SIMULATION</span></figcaption>
    <div className="lab-stage">
      <svg className="circuit-svg" viewBox="0 0 524 309" aria-hidden="true" focusable="false">
        <g fill="none" stroke="currentColor">
          <path className="board-trim" d="M21 47V22H46M478 22H503V47M503 262V287H478M46 287H21V262M30 134H117M407 138H495M181 37H342M181 273H342" />
          {traces.map((path, i) => <g key={path}>
            <path className={live[i] ? 'trace trace-on' : 'trace'} d={path} />
            {live[i] && <path className={i >= 4 ? 'trace-pulse trace-result' : 'trace-pulse'} d={path} pathLength="1" />}
          </g>)}
          <path className="gate" d="M227 73H263C286 73 307 86 321 105C307 124 286 137 263 137H227C241 117 241 93 227 73Z" />
          <path className="gate" d="M228 183H279C302 183 320 197 320 215C320 233 302 247 279 247H228Z" />
          <path className="gate-line" d="M220 78C231 96 231 114 220 132" />
        </g>
        <g className="gate-label" textAnchor="middle"><text x="271" y="110">XOR</text><text x="271" y="220">AND</text></g>
        <g className="pin" textAnchor="middle">
          {[[58, 68, 'A', a], [58, 229, 'B', b], [466, 74, 'Σ', sum], [466, 246, 'C', carry]].map(([x,y,label,on]) => <g key={String(label)} className={on ? 'pin-on' : ''}>
            <rect x={Number(x)-24} y={Number(y)-18} width="48" height="36" rx="5" /><text x={Number(x)} y={Number(y)+5}>{label}</text>
          </g>)}
        </g>
      </svg>
      <div className="diagram-foot"><span>FIG. 01 / HALF ADDER</span><span>COMBINATIONAL LOGIC</span></div>
    </div>
    <div className="lab-controls">
      <div className="switches" aria-label="Circuit inputs" role="group">
        <button type="button" aria-label="Input A" aria-pressed={a} onClick={() => setA(!a)}><span>Input A</span><b aria-hidden="true">{Number(a)}</b></button>
        <button type="button" aria-label="Input B" aria-pressed={b} onClick={() => setB(!b)}><span>Input B</span><b aria-hidden="true">{Number(b)}</b></button>
      </div>
      <output className="lab-output" aria-label="Circuit outputs"><span>SUM <b>{Number(sum)}</b></span><span>CARRY <b>{Number(carry)}</b></span></output>
    </div>
    <p className="lab-help">Flip either input to see how the circuit adds two bits.</p>
  </figure>
}
