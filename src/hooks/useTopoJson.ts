import { useMemo } from 'react';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { FeatureCollection, Geometry } from 'geojson';
import worldData from 'world-atlas/countries-110m.json';
import { apacNumericCodes } from '../data/asiaPacificCountries';

const world = worldData as unknown as Topology;

export interface TopoJsonResult {
  features: FeatureCollection<Geometry>;
  borders: ReturnType<typeof mesh>;
  land: ReturnType<typeof mesh>;
}

export function useTopoJson(): TopoJsonResult {
  return useMemo(() => {
    const countriesGeo = world.objects.countries as GeometryCollection;

    const allFeatures = feature(world, countriesGeo) as FeatureCollection<Geometry>;

    const apacFeatures: FeatureCollection<Geometry> = {
      type: 'FeatureCollection',
      features: allFeatures.features.filter((f) =>
        apacNumericCodes.has(String(f.id))
      ),
    };

    const borders = mesh(world, countriesGeo, (a, b) => a !== b);
    const land = mesh(world, countriesGeo);

    return { features: apacFeatures, borders, land };
  }, []);
}
