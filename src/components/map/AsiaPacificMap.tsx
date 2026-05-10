import { useRef, useEffect, useState, useCallback, forwardRef, useImperativeHandle } from 'react';
import { zoom, zoomIdentity, type ZoomBehavior } from 'd3-zoom';
import { select as d3Select } from 'd3-selection';
import { useTopoJson } from '../../hooks/useTopoJson';
import { useMapProjection } from '../../hooks/useMapProjection';
import { asiaPacificCountries, regionColors } from '../../data/asiaPacificCountries';
import { DiplomaticLines } from './DiplomaticLines';

interface AsiaPacificMapProps {
  activeLayer: string;
  onCountrySelect?: (id: string | null) => void;
  onCountryHover?: (id: string | null) => void;
}

export const AsiaPacificMap = forwardRef<SVGSVGElement, AsiaPacificMapProps>(function AsiaPacificMap({
  activeLayer,
  onCountrySelect,
  onCountryHover,
}, forwardedRef) {
  const svgRef = useRef<SVGSVGElement>(null);
  const gRef = useRef<SVGGElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const zoomBehaviorRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  const { features, borders, land } = useTopoJson();
  const hasFeatures = features && features.features && features.features.length > 0;
  const { projection, pathGenerator, graticulePath } = useMapProjection(
    dimensions.width,
    dimensions.height,
    features
  );

  // Set forwarded ref
  useImperativeHandle(forwardedRef, () => svgRef.current!);

  // Measure container
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      setDimensions({ width, height });
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);

  // D3 zoom
  useEffect(() => {
    const svg = svgRef.current;
    const g = gRef.current;
    if (!svg || !g || dimensions.width === 0) return;

    const zoomBehavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 8])
      .on('zoom', (event) => {
        d3Select(g).attr('transform', event.transform.toString());
      });

    d3Select(svg).call(zoomBehavior);
    zoomBehaviorRef.current = zoomBehavior;

    return () => {
      d3Select(svg).on('.zoom', null);
    };
  }, [dimensions]);

  const handleZoomIn = useCallback(() => {
    const svg = svgRef.current;
    if (!svg || !zoomBehaviorRef.current) return;
    d3Select(svg)
      .call(zoomBehaviorRef.current.scaleBy as any, 1.5);
  }, []);

  const handleZoomOut = useCallback(() => {
    const svg = svgRef.current;
    if (!svg || !zoomBehaviorRef.current) return;
    d3Select(svg)
      .call(zoomBehaviorRef.current.scaleBy as any, 0.67);
  }, []);

  const handleReset = useCallback(() => {
    const svg = svgRef.current;
    if (!svg || !zoomBehaviorRef.current) return;
    d3Select(svg)
      .call(zoomBehaviorRef.current.transform as any, zoomIdentity);
  }, []);

  // Expose zoom methods via DOM
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    (svg as SVGSVGElement & {
      __zoomIn?: () => void;
      __zoomOut?: () => void;
      __zoomReset?: () => void;
    }).__zoomIn = handleZoomIn;
    (svg as SVGSVGElement & {
      __zoomIn?: () => void;
      __zoomOut?: () => void;
      __zoomReset?: () => void;
    }).__zoomOut = handleZoomOut;
    (svg as SVGSVGElement & {
      __zoomIn?: () => void;
      __zoomOut?: () => void;
      __zoomReset?: () => void;
    }).__zoomReset = handleReset;
  }, [handleZoomIn, handleZoomOut, handleReset]);

  const getCountryFill = useCallback(
    (id: string) => {
      const info = asiaPacificCountries.get(id);
      if (!info) return 'rgba(255,255,255,0.02)';

      if (activeLayer === 'elections') {
        return info.region === 'east-asia' || info.region === 'southeast-asia'
          ? 'rgba(94, 231, 223, 0.08)'
          : 'rgba(255,255,255,0.03)';
      }
      if (activeLayer === 'economy') {
        return info.region === 'east-asia' || info.region === 'oceania'
          ? 'rgba(251, 191, 154, 0.08)'
          : 'rgba(255,255,255,0.03)';
      }
      if (activeLayer === 'diplomacy') {
        return regionColors[info.region].fill;
      }

      return regionColors[info.region].fill;
    },
    [activeLayer]
  );

  const getCountryStroke = useCallback(
    (id: string) => {
      const info = asiaPacificCountries.get(id);
      if (!info) return 'rgba(255,255,255,0.04)';
      if (hoveredId === id) return regionColors[info.region].stroke;
      if (selectedId === id) return regionColors[info.region].stroke;
      return 'rgba(255,255,255,0.08)';
    },
    [hoveredId, selectedId]
  );

  const handleMouseEnter = useCallback(
    (id: string) => {
      setHoveredId(id);
      onCountryHover?.(id);
    },
    [onCountryHover]
  );

  const handleMouseLeave = useCallback(() => {
    setHoveredId(null);
    onCountryHover?.(null);
  }, [onCountryHover]);

  const handleClick = useCallback(
    (id: string) => {
      const newSelected = selectedId === id ? null : id;
      setSelectedId(newSelected);
      onCountrySelect?.(newSelected);
    },
    [selectedId, onCountrySelect]
  );

  if (dimensions.width === 0) {
    return (
      <svg ref={svgRef} className="absolute inset-0 w-full h-full" />
    );
  }

  if (!hasFeatures) {
    return (
      <svg ref={svgRef} className="absolute inset-0 w-full h-full">
        {/* Loading placeholder */}
        <rect className="absolute inset-0 bg-gradient-to-br from-[#000510] to-[#02081a]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white/40 text-[14px]">Loading map data...</div>
        </div>
      </svg>
    );
  }

  const landPath = features ? pathGenerator(land) || '' : '';
  const bordersPath = features ? pathGenerator(borders) || '' : '';

  return (
    <svg
      ref={svgRef}
      className="absolute inset-0 w-full h-full"
      viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {/* Ocean gradient */}
        <radialGradient id="oceanGradient" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#0a1628" />
          <stop offset="50%" stopColor="#050d1e" />
          <stop offset="100%" stopColor="#000510" />
        </radialGradient>

        {/* Glow filter for hover/selected */}
        <filter id="countryGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Subtle inner glow for depth */}
        <filter id="innerGlow" x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <g ref={gRef}>
        {/* Ocean background */}
        <rect
          x={-dimensions.width}
          y={-dimensions.height}
          width={dimensions.width * 3}
          height={dimensions.height * 3}
          fill="url(#oceanGradient)"
        />

        {/* Graticule */}
        <path
          d={graticulePath}
          fill="none"
          stroke="rgba(255,255,255,0.025)"
          strokeWidth={0.5}
        />

        {/* Land mass silhouette (all land, dim) */}
        <path
          d={landPath}
          fill="rgba(255,255,255,0.015)"
          stroke="none"
        />

        {/* APAC country fills */}
        {hasFeatures && features.features.map((f) => {
          const id = String(f.id);
          const d = pathGenerator(f);
          if (!d) return null;
          const isHovered = hoveredId === id;
          const isSelected = selectedId === id;

          return (
            <path
              key={id}
              d={d}
              fill={getCountryFill(id)}
              stroke={getCountryStroke(id)}
              strokeWidth={isHovered || isSelected ? 1 : 0.5}
              filter={isHovered || isSelected ? 'url(#countryGlow)' : undefined}
              style={{
                cursor: 'pointer',
                transition: 'fill 0.3s ease, stroke 0.3s ease, stroke-width 0.2s ease',
              }}
              fillOpacity={isHovered ? 1.5 : isSelected ? 1.3 : 1}
              onMouseEnter={() => handleMouseEnter(id)}
              onMouseLeave={handleMouseLeave}
              onClick={() => handleClick(id)}
            />
          );
        })}

        {/* APAC borders (brighter) */}
        <path
          d={bordersPath}
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={0.3}
        />

        {/* Diplomatic lines layer */}
        <DiplomaticLines
          projection={projection}
          visible={activeLayer === 'diplomacy' || activeLayer === 'default'}
        />

        {/* Country labels at overview level */}
        {features && features.features.map((f) => {
          const id = String(f.id);
          const info = asiaPacificCountries.get(id);
          if (!info) return null;
          const centroid = projection(info.centroid);
          if (!centroid) return null;
          // Only label major countries
          const majorCountries = ['156', '392', '410', '356', '036', '554', '360', '764', '704', '608', '104', '496', '586', '398'];
          if (!majorCountries.includes(id)) return null;

          return (
            <text
              key={`label-${id}`}
              x={centroid[0]}
              y={centroid[1]}
              fill="rgba(255,255,255,0.2)"
              fontSize={9}
              fontWeight={300}
              letterSpacing={0.5}
              textAnchor="middle"
              style={{ pointerEvents: 'none', userSelect: 'none' }}
            >
              {info.name}
            </text>
          );
        })}
      </g>
    </svg>
  );
});