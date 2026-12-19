import { useMemo } from 'react';

import {
  findMeasurementsWithoutVariation,
  type Measurement,
} from '@/domain/entities/measurement';

export type LatestMeasurementScenario =
  | 'normal'
  | 'no-consumption'
  | 'no-production'
  | 'no-variation'
  | 'previous-flagged'
  | 'single'
  | 'empty';

export type LatestMeasurementMock = {
  measurement: Measurement | null;
  editTarget: Measurement | null;
};

function mockMeasurement(
  id: string,
  day: number,
  consumption: number,
  production: number,
): Measurement {
  const measuredAt = new Date(2026, 11, day);

  return {
    id,
    measuredAt,
    consumption,
    production,
    endsCycle: false,
    restart: false,
    createdAt: measuredAt,
    updatedAt: measuredAt,
    origin: null,
  };
}

const MOCK_MEASUREMENTS: Record<
  Exclude<LatestMeasurementScenario, 'empty'>,
  Measurement[]
> = {
  normal: [
    mockMeasurement('m1', 10, 24800, 17200),
    mockMeasurement('m2', 18, 25110, 17433),
  ],
  'no-consumption': [
    mockMeasurement('m1', 10, 24800, 17200),
    mockMeasurement('m2', 18, 24800, 17433),
  ],
  'no-production': [
    mockMeasurement('m1', 10, 24800, 17200),
    mockMeasurement('m2', 18, 25110, 17200),
  ],
  'no-variation': [
    mockMeasurement('m1', 10, 24800, 17200),
    mockMeasurement('m2', 18, 24800, 17200),
  ],
  'previous-flagged': [
    mockMeasurement('m1', 8, 24000, 16000),
    mockMeasurement('m2', 14, 24000, 16300),
    mockMeasurement('m3', 18, 25110, 17433),
  ],
  single: [mockMeasurement('m1', 18, 25110, 17433)],
};

/**
 * Mock data for the latest-measurement prototype. It runs the same
 * `findMeasurementsWithoutVariation` check used by the dashboard edit action,
 * so the preview validates the real alert criterion.
 */
export function useLatestMeasurementMock(
  scenario: LatestMeasurementScenario,
): LatestMeasurementMock {
  return useMemo<LatestMeasurementMock>(() => {
    const measurements = scenario === 'empty' ? [] : MOCK_MEASUREMENTS[scenario];
    const flagged = findMeasurementsWithoutVariation(measurements);

    return {
      measurement:
        measurements.length > 0 ? measurements[measurements.length - 1] : null,
      editTarget: flagged.length > 0 ? flagged[flagged.length - 1] : null,
    };
  }, [scenario]);
}
