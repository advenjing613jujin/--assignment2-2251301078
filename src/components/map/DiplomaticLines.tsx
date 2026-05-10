import { useMemo } from 'react';
import type { GeoProjection } from 'd3-geo';
import { diplomaticRoutes, routeTypeConfig, type DiplomaticRoute } from '../../data/diplomaticRoutes';

interface DiplomaticLinesProps {
  projection: GeoProjection;
  visible: boolean;
}

function routeToCurvePath(
  route: DiplomaticRoute,
  projection: GeoProjection
): string | null {
  const from = projection(route.from);
  const to = projection(route.to);
  if (!from || !to) return null;

  const midX = (from[0] + to[0]) / 2;
  const midY = (from[1] + to[1]) / 2;
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const dist = Math.sqrt(dx * dx + dy * dy);
  const offset = dist * 0.2;

  // Perpendicular offset for the control point (arc upward)
  const nx = -dy / dist;
  const ny = dx / dist;
  const cx = midX + nx * offset;
  const cy = midY + ny * offset;

  return `M ${from[0]} ${from[1]} Q ${cx} ${cy} ${to[0]} ${to[1]}`;
}

export function DiplomaticLines({ projection, visible }: DiplomaticLinesProps) {
  const routes = useMemo(() => {
    return diplomaticRoutes.map((route) => {
      const path = routeToCurvePath(route, projection);
      const from = projection(route.from);
      const to = projection(route.to);
      const config = routeTypeConfig[route.type];
      return { route, path, from, to, config };
    }).filter((r) => r.path !== null);
  }, [projection]);

  if (!visible) return null;

  return (
    <g className="diplomatic-lines" style={{ pointerEvents: 'none' }}>
      {routes.map(({ route, path, from, to, config }) => (
        <g key={route.id}>
          {/* Route line */}
          <path
            d={path!}
            fill="none"
            stroke={config.color}
            strokeWidth={0.8}
            strokeOpacity={config.opacity}
            strokeDasharray="4 8"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-24"
              dur="20s"
              repeatCount="indefinite"
            />
          </path>

          {/* Endpoint markers */}
          {from && (
            <circle
              cx={from[0]}
              cy={from[1]}
              r={2}
              fill={config.color}
              fillOpacity={0.3}
            >
              <animate
                attributeName="r"
                values="1.5;2.5;1.5"
                dur="4s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="fill-opacity"
                values="0.2;0.4;0.2"
                dur="4s"
                repeatCount="indefinite"
              />
            </circle>
          )}
          {to && (
            <circle
              cx={to[0]}
              cy={to[1]}
              r={2}
              fill={config.color}
              fillOpacity={0.3}
            >
              <animate
                attributeName="r"
                values="1.5;2.5;1.5"
                dur="4s"
                repeatCount="indefinite"
                begin="2s"
              />
              <animate
                attributeName="fill-opacity"
                values="0.2;0.4;0.2"
                dur="4s"
                repeatCount="indefinite"
                begin="2s"
              />
            </circle>
          )}
        </g>
      ))}
    </g>
  );
}
