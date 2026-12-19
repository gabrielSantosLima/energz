import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { LatestMeasurementCard } from '@/components/dashboard/latest-measurement-card';
import {
  useLatestMeasurementMock,
  type LatestMeasurementScenario,
} from '@/components/latest-record/use-latest-record-mock';
import { PrototypeStage } from '@/components/quick-measurement/prototype-stage';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { useDevMode } from '@/hooks/use-dev-mode';
import { useTheme } from '@/hooks/use-theme';
import { useTranslation } from '@/hooks/use-translation';
import { radius, spacing } from '@/theme';

const SCENARIOS: { value: LatestMeasurementScenario; labelKey: string }[] = [
  { value: 'normal', labelKey: 'dev.latestRecord.scenarios.normal' },
  {
    value: 'no-consumption',
    labelKey: 'dev.latestRecord.scenarios.noConsumption',
  },
  {
    value: 'no-production',
    labelKey: 'dev.latestRecord.scenarios.noProduction',
  },
  {
    value: 'no-variation',
    labelKey: 'dev.latestRecord.scenarios.noVariation',
  },
  {
    value: 'previous-flagged',
    labelKey: 'dev.latestRecord.scenarios.previousFlagged',
  },
  { value: 'single', labelKey: 'dev.latestRecord.scenarios.single' },
  { value: 'empty', labelKey: 'dev.latestRecord.scenarios.empty' },
];

export default function DevLatestRecordScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { devMode } = useDevMode();
  const [scenario, setScenario] = useState<LatestMeasurementScenario>('normal');
  const { measurement, editTarget } = useLatestMeasurementMock(scenario);

  if (!devMode) {
    return (
      <Screen>
        <Text variant="body" color="textSecondary">
          {t('dev.off')}
        </Text>
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('common.back')}
          onPress={() => router.back()}
          style={[styles.back, { backgroundColor: colors.surfaceMuted }]}>
          <SymbolView
            name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
            size={20}
            tintColor={colors.textPrimary}
          />
        </Pressable>
        <View style={styles.headerText}>
          <Text variant="title">{t('dev.latestRecord.title')}</Text>
          <Text variant="caption" color="textSecondary">
            {t('dev.latestRecord.subtitle')}
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.badge,
          { backgroundColor: colors.accentSoft, borderColor: colors.border },
        ]}>
        <Text variant="caption" color="accent">
          {t('dev.latestRecord.prototypeBadge')}
        </Text>
      </View>

      <Text variant="label" color="textSecondary">
        {t('dev.latestRecord.scenarioControl')}
      </Text>

      <View style={styles.picker}>
        {SCENARIOS.map((option) => {
          const active = option.value === scenario;

          return (
            <Pressable
              key={option.value}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => setScenario(option.value)}
              style={[
                styles.chip,
                {
                  backgroundColor: active ? colors.primarySoft : colors.surface,
                  borderColor: active ? colors.primary : colors.border,
                },
              ]}>
              <Text
                variant="caption"
                color={active ? 'primary' : 'textSecondary'}>
                {t(option.labelKey)}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text variant="caption" color="textTertiary">
        {t(`dev.latestRecord.scenariosHint.${scenario}`)}
      </Text>

      <PrototypeStage>
        {measurement ? (
          <LatestMeasurementCard
            measurement={measurement}
            editTarget={editTarget}
            onEdit={() => {}}
            onQuickAdd={() => {}}
          />
        ) : (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}>
            <Text variant="caption" color="textTertiary">
              {t('dev.latestRecord.emptyCard')}
            </Text>
          </View>
        )}
      </PrototypeStage>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  back: {
    width: 44,
    height: 44,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: { flex: 1, gap: spacing.xs },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  picker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    minHeight: 44,
    borderRadius: radius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyCard: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.lg,
  },
});
