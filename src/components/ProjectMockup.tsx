interface ProjectMockupProps {
  variant: 'alice' | 'soundvault' | 'servigest' | 'flowdesk';
}

export function ProjectMockup({ variant }: ProjectMockupProps) {
  if (variant === 'alice') {
    return (
      <svg viewBox="0 0 800 480" width="100%" style={{ display: 'block' }} role="img" aria-label="Alice Enterprise Platform UI preview">
        <defs>
          <linearGradient id="aliceBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#071d5c" />
            <stop offset="100%" stopColor="#0d339e" />
          </linearGradient>
        </defs>
        <rect width="800" height="480" fill="url(#aliceBg)" />
        <circle cx="720" cy="70" r="140" fill="#00b8ff" fillOpacity="0.14" />
        <circle cx="90" cy="430" r="130" fill="#ff8000" fillOpacity="0.12" />

        {/* Browser Window */}
        <rect x="48" y="42" width="704" height="396" rx="18" fill="#f8fafc" />
        <rect x="48" y="42" width="704" height="42" rx="18" fill="#0f172a" />
        <rect x="48" y="66" width="704" height="18" fill="#0f172a" />
        <circle cx="74" cy="63" r="5" fill="#ef4444" />
        <circle cx="92" cy="63" r="5" fill="#f59e0b" />
        <circle cx="110" cy="63" r="5" fill="#22c55e" />
        <text x="140" y="67" fill="#cbd5e1" fontFamily="monospace" fontSize="12" fontWeight="700">
          ALICE 2.0 · CRM VENTAS · AUDITORÍA · BIOMÉTRICO
        </text>

        {/* Left Sidebar */}
        <rect x="48" y="84" width="144" height="354" fill="#1e293b" />
        <rect x="64" y="108" width="112" height="32" rx="8" fill="#0d339e" />
        <text x="76" y="128" fill="#ffffff" fontFamily="monospace" fontSize="11" fontWeight="700">
          PANEL VENTAS
        </text>
        {['AUDITORÍAS', 'COMISIONES', 'BIOMÉTRICO', 'REPORTES', 'ECS STATUS'].map((item, idx) => (
          <g key={item} transform={`translate(64, ${156 + idx * 36})`}>
            <rect width="112" height="26" rx="6" fill="#334155" fillOpacity="0.5" />
            <text x="10" y="17" fill="#94a3b8" fontFamily="monospace" fontSize="10">
              {item}
            </text>
          </g>
        ))}

        {/* KPI Cards */}
        {[
          { label: 'API VENTAS', value: '99.9%', color: '#0d339e' },
          { label: 'BIOMÉTRICO', value: 'SYNC OK', color: '#0f766e' },
          { label: 'QA PIPELINE', value: 'PASS', color: '#ff8000' },
        ].map((card, i) => (
          <g key={card.label} transform={`translate(${214 + i * 176}, 106)`}>
            <rect width="160" height="82" rx="12" fill="#ffffff" stroke="#e2e8f0" />
            <rect x="0" y="0" width="160" height="5" rx="2.5" fill={card.color} />
            <text x="14" y="28" fill="#64748b" fontFamily="monospace" fontSize="10" fontWeight="700">
              {card.label}
            </text>
            <text x="14" y="60" fill="#0f172a" fontFamily="sans-serif" fontSize="22" fontWeight="900">
              {card.value}
            </text>
          </g>
        ))}

        {/* Architecture Layer Strip */}
        <rect x="214" y="206" width="512" height="94" rx="14" fill="#ffffff" stroke="#e2e8f0" />
        <text x="232" y="230" fill="#0d339e" fontFamily="monospace" fontSize="11" fontWeight="700">
          ARQUITECTURA POR CAPAS · FLASK API + ANGULAR 18
        </text>
        {['Controllers', 'Services', 'Repository', 'Models'].map((layer, i) => (
          <g key={layer} transform={`translate(${232 + i * 122}, 244)`}>
            <rect width="106" height="38" rx="8" fill={i === 1 ? '#0d339e' : '#ebf0fa'} />
            <text
              x="53"
              y="23"
              textAnchor="middle"
              fill={i === 1 ? '#ffffff' : '#0d339e'}
              fontFamily="monospace"
              fontSize="11"
              fontWeight="700"
            >
              {layer}
            </text>
          </g>
        ))}

        {/* Table preview */}
        <rect x="214" y="316" width="512" height="102" rx="14" fill="#ffffff" stroke="#e2e8f0" />
        {[0, 1, 2].map((row) => (
          <g key={row} transform={`translate(232, ${336 + row * 26})`}>
            <rect width="92" height="10" rx="5" fill="#cbd5e1" />
            <rect x="116" width="160" height="10" rx="5" fill="#94a3b8" />
            <rect x="300" width="84" height="14" rx="7" fill={row === 0 ? '#dcfce7' : '#e0f2fe'} />
            <rect x="404" width="68" height="10" rx="5" fill="#0d339e" fillOpacity="0.4" />
          </g>
        ))}
      </svg>
    );
  }

  if (variant === 'soundvault') {
    return (
      <svg viewBox="0 0 800 480" width="100%" style={{ display: 'block' }} role="img" aria-label="SoundVault Music PWA preview">
        <defs>
          <linearGradient id="svBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#14110f" />
            <stop offset="100%" stopColor="#291d16" />
          </linearGradient>
          <linearGradient id="svAccent" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff8000" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        <rect width="800" height="480" fill="url(#svBg)" />
        <circle cx="640" cy="110" r="150" fill="#ff8000" fillOpacity="0.16" />

        {/* App Frame */}
        <rect x="48" y="42" width="704" height="396" rx="20" fill="#1c1917" stroke="#3f3630" />

        {/* Album Cover + Audio Engine */}
        <rect x="82" y="76" width="212" height="212" rx="18" fill="url(#svAccent)" />
        <circle cx="188" cy="182" r="64" fill="#1c1917" fillOpacity="0.22" />
        <circle cx="188" cy="182" r="22" fill="#faf5eb" />
        <text x="188" y="268" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontSize="12" fontWeight="700">
          SOUNDVAULT · PWA
        </text>

        {/* Right Info + Waveform */}
        <text x="328" y="106" fill="#ff8000" fontFamily="monospace" fontSize="11" fontWeight="700">
          HTTP 206 RANGE STREAM · OFFLINE READY
        </text>
        <text x="328" y="142" fill="#faf5eb" fontFamily="sans-serif" fontSize="30" fontWeight="900">
          AudioEngine Singleton
        </text>
        <text x="328" y="170" fill="#a8a29e" fontFamily="sans-serif" fontSize="14">
          Catálogo autorizado · CSRF Upload · PostgreSQL + Prisma
        </text>

        {/* Animated-look Waveform Bars */}
        {Array.from({ length: 28 }).map((_, idx) => {
          const h = 16 + ((idx * 19) % 52);
          return (
            <rect
              key={idx}
              x={328 + idx * 14}
              y={248 - h / 2}
              width="8"
              height={h}
              rx="4"
              fill={idx < 16 ? '#ff8000' : '#44403c'}
            />
          );
        })}

        {/* Status pills */}
        <g transform="translate(328, 296)">
          <rect width="128" height="30" rx="15" fill="#292524" stroke="#57534e" />
          <text x="64" y="19" textAnchor="middle" fill="#faf5eb" fontFamily="monospace" fontSize="11">
            OFFLINE CACHE
          </text>
          <rect x="140" width="136" height="30" rx="15" fill="#292524" stroke="#ff8000" />
          <text x="208" y="19" textAnchor="middle" fill="#ff8000" fontFamily="monospace" fontSize="11">
            NO ADS · CC0
          </text>
          <rect x="288" width="104" height="30" rx="15" fill="#292524" stroke="#57534e" />
          <text x="340" y="19" textAnchor="middle" fill="#38bdf8" fontFamily="monospace" fontSize="11">
            CAPACITOR
          </text>
        </g>

        {/* Bottom Player Bar */}
        <rect x="82" y="352" width="636" height="58" rx="16" fill="#292524" />
        <circle cx="118" cy="381" r="16" fill="#ff8000" />
        <polygon points="114,373 114,389 126,381" fill="#ffffff" />
        <rect x="152" y="377" width="410" height="8" rx="4" fill="#44403c" />
        <rect x="152" y="377" width="248" height="8" rx="4" fill="#ff8000" />
        <text x="582" y="385" fill="#a8a29e" fontFamily="monospace" fontSize="12">
          02:14 / 03:48
        </text>
      </svg>
    );
  }

  if (variant === 'servigest') {
    return (
      <svg viewBox="0 0 800 480" width="100%" style={{ display: 'block' }} role="img" aria-label="ServiGest SLA Service Desk preview">
        <defs>
          <linearGradient id="sgBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0b4f4a" />
            <stop offset="100%" stopColor="#0f766e" />
          </linearGradient>
        </defs>
        <rect width="800" height="480" fill="url(#sgBg)" />
        <rect x="46" y="42" width="708" height="396" rx="18" fill="#f8fafc" />

        {/* Header Bar */}
        <rect x="46" y="42" width="708" height="54" rx="18" fill="#ffffff" />
        <text x="72" y="75" fill="#0f172a" fontFamily="sans-serif" fontSize="18" fontWeight="900">
          ServiGest
        </text>
        <rect x="176" y="57" width="132" height="24" rx="12" fill="#ccfbf1" />
        <text x="242" y="73" textAnchor="middle" fill="#0f766e" fontFamily="monospace" fontSize="10.5" fontWeight="700">
          LIVE SSE · SLA
        </text>
        <rect x="614" y="56" width="116" height="26" rx="13" fill="#0f766e" />
        <text x="672" y="73" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontSize="10.5" fontWeight="700">
          COORDINADOR
        </text>

        {/* State Machine Strip */}
        {['REGISTRADA', 'APROBADA', 'ASIGNADA', 'EN PROCESO', 'RESUELTA'].map((st, idx) => (
          <g key={st} transform={`translate(${70 + idx * 134}, 114)`}>
            <rect
              width="120"
              height="32"
              rx="10"
              fill={idx === 3 ? '#0f766e' : '#e2e8f0'}
            />
            <text
              x="60"
              y="20"
              textAnchor="middle"
              fill={idx === 3 ? '#ffffff' : '#334155'}
              fontFamily="monospace"
              fontSize="10"
              fontWeight="700"
            >
              {st}
            </text>
          </g>
        ))}

        {/* Ticket Rows */}
        {[
          { code: 'SOL-2026-000126', prio: 'CRÍTICA · 4h', badgeBg: '#fee2e2', badgeFg: '#b91c1c', state: 'EN PROCESO' },
          { code: 'SOL-2026-000127', prio: 'ALTA · 8h', badgeBg: '#ffedd5', badgeFg: '#c2410c', state: 'ASIGNADA' },
          { code: 'SOL-2026-000128', prio: 'MEDIA · 24h', badgeBg: '#e0f2fe', badgeFg: '#0369a1', state: 'APROBADA' },
          { code: 'SOL-2026-000129', prio: 'BAJA · 72h', badgeBg: '#dcfce7', badgeFg: '#15803d', state: 'RESUELTA' },
        ].map((t, i) => (
          <g key={t.code} transform={`translate(70, ${170 + i * 62})`}>
            <rect width="660" height="50" rx="12" fill="#ffffff" stroke="#e2e8f0" />
            <text x="18" y="30" fill="#0f172a" fontFamily="monospace" fontSize="13" fontWeight="700">
              {t.code}
            </text>
            <rect x="200" y="13" width="124" height="24" rx="12" fill={t.badgeBg} />
            <text x="262" y="29" textAnchor="middle" fill={t.badgeFg} fontFamily="monospace" fontSize="10.5" fontWeight="700">
              {t.prio}
            </text>
            <rect x="352" y="21" width="144" height="8" rx="4" fill="#cbd5e1" />
            <rect x="352" y="21" width={110 - i * 18} height="8" rx="4" fill="#0f766e" />
            <text x="580" y="30" textAnchor="middle" fill="#0f766e" fontFamily="monospace" fontSize="11" fontWeight="700">
              {t.state}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  // FlowDesk
  return (
    <svg viewBox="0 0 800 480" width="100%" style={{ display: 'block' }} role="img" aria-label="FlowDesk Kanban & Pomodoro preview">
      <defs>
        <linearGradient id="fdBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b0764" />
          <stop offset="100%" stopColor="#5b21b6" />
        </linearGradient>
      </defs>
      <rect width="800" height="480" fill="url(#fdBg)" />
      <rect x="46" y="42" width="708" height="396" rx="18" fill="#faf5eb" />

      {/* Top Bar */}
      <text x="72" y="80" fill="#1e2022" fontFamily="sans-serif" fontSize="20" fontWeight="900">
        FlowDesk
      </text>
      <rect x="180" y="61" width="164" height="24" rx="12" fill="#ede9fe" />
      <text x="262" y="77" textAnchor="middle" fill="#5b21b6" fontFamily="monospace" fontSize="10.5" fontWeight="700">
        ANGULAR SIGNALS · CDK
      </text>

      {/* Pomodoro Pill */}
      <rect x="572" y="56" width="156" height="34" rx="17" fill="#1e2022" />
      <circle cx="592" cy="73" r="5" fill="#ff8000" />
      <text x="656" y="78" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontSize="13" fontWeight="700">
        FOCUS 24:18
      </text>

      {/* 3 Kanban Columns */}
      {[
        { title: 'POR HACER', count: '03', color: '#64748b', cards: 3 },
        { title: 'EN PROGRESO', count: '02', color: '#ff8000', cards: 2 },
        { title: 'COMPLETADO', count: '04', color: '#5b21b6', cards: 3 },
      ].map((col, idx) => (
        <g key={col.title} transform={`translate(${72 + idx * 224}, 112)`}>
          <rect width="208" height="304" rx="16" fill="#efe4d2" />
          <text x="16" y="28" fill="#1e2022" fontFamily="monospace" fontSize="11" fontWeight="700">
            {col.title}
          </text>
          <rect x="162" y="14" width="30" height="20" rx="10" fill={col.color} />
          <text x="177" y="28" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontSize="10" fontWeight="700">
            {col.count}
          </text>

          {Array.from({ length: col.cards }).map((_, c) => (
            <g key={c} transform={`translate(14, ${48 + c * 82})`}>
              <rect width="180" height="70" rx="12" fill="#ffffff" stroke="#e2d9cb" />
              <rect x="12" y="14" width="54" height="6" rx="3" fill={col.color} />
              <rect x="12" y="28" width="146" height="8" rx="4" fill="#1e2022" fillOpacity="0.78" />
              <rect x="12" y="44" width="102" height="7" rx="3.5" fill="#94a3b8" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
