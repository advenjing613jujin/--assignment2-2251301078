import { useMemo } from 'react';
import {
  geoNaturalEarth1,
  geoPath,
  geoGraticule,
  type GeoProjection,
  type GeoPath,
} from 'd3-geo';
import type { FeatureCollection, Geometry } from 'geojson';

export interface MapProjectionResult {
  projection: GeoProjection;
  pathGenerator: GeoPath;
  graticulePath: string;
}

export function useMapProjection(
  width: number,
  height: number,
  features: FeatureCollection<Geometry>
): MapProjectionResult {
  return useMemo(() => {
    if (!features || features.features.length === 0) {
      const projection = geoNaturalEarth1()
        .rotate([-110, 0, 0])
        .fitSize([width, height], {
          type: 'FeatureCollection',
          features: []
        } as FeatureCollection<Geometry>)
        .precision(0.1);

      const pathGenerator = geoPath().projection(projection);
      const graticule = geoGraticule().step([15, 15]);
      const graticulePath = pathGenerator(graticule()) || '';

      return { projection, pathGenerator, graticulePath };
    }

    const projection = geoNaturalEarth1()
      .rotate([-110, 0, 0])
      .fitSize([width, height], features)
      .precision(0.1);

    const pathGenerator = geoPath().projection(projection);

    const graticule = geoGraticule().step([15, 15]);
    const graticulePath = pathGenerator(graticule()) || '';

    return { projection, pathGenerator, graticulePath };
  }, [width, height, features]);
}
