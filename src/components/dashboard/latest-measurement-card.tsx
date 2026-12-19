import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/ui/text';
import type { Measurement } from '@/domain/entities/measurement';
import { useTheme } from '@/hooks/use-theme';
import { useTranslation } from '@/hooks/use-translation';
import { formatDate, formatNumber } from '@/lib/format';
import { radius, spacing, tabularNums } from '@/theme';

type Props = {
  measurement: Measurement;
  editTarget: Measurement | null;
  onEdit: (measurement: Measurement) => void;
  onQuickAdd: () => void;
  onOpen?: (measurement: Measurement) => void;
};

const CHEVRON: SymbolViewProps['name'] = {
  ios: 'chevron.right',
  android: 'chevron_right',
  web: 'chevron_right',
};

const ALERT: SymbolViewProps['name'] = {
  ios: 'questionmark.circle.fill',
  android: 'help',
  web: 'help',
};

const MEASUREMENT_ICON: SymbolViewProps['name'] = {
  ios: 'list.bullet.rectangle',
  android: 'description',
  web: 'description',
};

/**
 * Compact card with the latest measurement values, the edit warning when the
 * same criterion as the dashboard edit action matches, and the quick-add
 * action for a new measurement.
 */
export function LatestMeasurementCard({
  measurement,
  editTarget,
  onEdit,
  onQuickAdd,
  onOpen,
}: Props) {
  const { colors } = useTheme();
  const { t, locale } = useTranslation();

  const hasAlert = Boolean(editTarget);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: hasAlert ? colors.warning : colors.border,
        },
      ]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('dashboard.lastMeasurement')}
        onPress={() => onOpen?.(measurement)}
        style={({ pressed }) => [
          styles.header,
          { opacity: pressed ? 0.85 : 1 },
        ]}>
        <View
          style={[
            styles.iconBox,
            { backgroundColor: hasAlert ? colors.accentSoft : colors.primarySoft },
          ]}>
          <SymbolView
            name={MEASUREMENT_ICON}
            size={18}
            tintColor={hasAlert ? colors.warning : colors.primary}
          />
        </View>

        <View style={styles.headerText}>
          <Text variant="caption" color="textTertiary">
            {t('dashboard.lastMeasurement')}
          </Text>
          <View style={styles.titleRow}>
            <Text variant="bodyStrong">
              {formatDate(measurement.measuredAt, locale)}
            </Text>
            {hasAlert ? (
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor: colors.accentSoft,
                    borderColor: colors.warning,
                  },
                ]}>
                <Text variant="caption" color="warning">
                  {t('dashboard.noVariation')}
                </Text>
              </View>
            ) : null}
          </View>
        </View>

        <SymbolView name={CHEVRON} size={16} tintColor={colors.textTertiary} />
      </Pressable>

      <View style={styles.metrics}>
        <View style={styles.metric}>
          <View style={styles.metricLabel}>
            <View style={[styles.dot, { backgroundColor: colors.primary }]} />
            <Text variant="caption" color="textSecondary" numberOfLines={1}>
              {t('dashboard.consumption')}
            </Text>
          </View>
          <Text
            variant="bodyStrong"
            numberOfLines={1}
            style={[tabularNums, { color: colors.primary }]}>
            {`${formatNumber(measurement.consumption, locale, 0)} kWh`}
          </Text>
        </View>

        <View style={styles.metric}>
          <View style={styles.metricLabel}>
            <View style={[styles.dot, { backgroundColor: colors.accent }]} />
            <Text variant="caption" color="textSecondary" numberOfLines={1}>
              {t('dashboard.production')}
            </Text>
          </View>
          <Text
            variant="bodyStrong"
            numberOfLines={1}
            style={[tabularNums, { color: colors.accent }]}>
            {`${formatNumber(measurement.production, locale, 0)} kWh`}
          </Text>
        </View>
      </View>

      {editTarget ? (
        <View
          style={[
            styles.alert,
            {
              backgroundColor: colors.accentSoft,
              borderColor: colors.warning,
            },
          ]}>
          <View style={styles.alertText}>
            <View style={styles.alertTitleRow}>
              <SymbolView name={ALERT} size={16} tintColor={colors.warning} />
              <Text variant="bodyStrong" color="warning" style={styles.alertTitle}>
                {t('dashboard.editLastMeasurement')}
              </Text>
            </View>
            <Text variant="caption" color="warning">
              {t('dashboard.editLastMeasurementHint')}
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('dashboard.editLastMeasurement')}
            onPress={() => onEdit(editTarget)}
            style={({ pressed }) => [
              styles.alertAction,
              {
                borderTopColor: colors.warning,
                opacity: pressed ? 0.85 : 1,
              },
            ]}>
            <Text variant="label" color="warning" style={styles.alertActionLabel}>
              {t('dashboard.editLastMeasurement')}
            </Text>
            <SymbolView name={CHEVRON} size={16} tintColor={colors.warning} />
          </Pressable>
        </View>
      ) : null}

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t('measurements.quick.add')}
        onPress={onQuickAdd}
        style={({ pressed }) => [
          styles.action,
          { opacity: pressed ? 0.85 : 1 },
        ]}>
        <View style={[styles.actionIcon, { backgroundColor: colors.primarySoft }]}>
          <SymbolView
            name={{ ios: 'plus', android: 'add', web: 'add' }}
            size={18}
            tintColor={colors.primary}
          />
        </View>
        <View style={styles.actionText}>
          <Text variant="bodyStrong">{t('measurements.quick.add')}</Text>
          <Text variant="caption" color="textTertiary">
            {t('measurements.quick.addHint')}
          </Text>
        </View>
        <SymbolView name={CHEVRON} size={16} tintColor={colors.textTertiary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 44,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    gap: spacing.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  badge: {
    borderRadius: radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  metrics: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  metric: {
    flex: 1,
    minWidth: 0,
    gap: spacing.xs,
  },
  metricLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
  },
  alert: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.sm,
  },
  alertText: {
    gap: spacing.xs,
  },
  alertTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  alertTitle: {
    flex: 1,
  },
  alertAction: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: spacing.sm,
    minHeight: 44,
  },
  alertActionLabel: {
    flex: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: 44,
  },
  actionIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    flex: 1,
    gap: 2,
  },
});
