import { StyleSheet, Platform } from 'react-native';

const COLORS = {
  // Primary palette
  primary: '#059669',        // Emerald 600
  primaryLight: '#10B981',   // Emerald 500
  primaryDark: '#047857',    // Emerald 700
  primaryLighter: '#D1FAE5', // Emerald 100
  
  // Background colors
  background: '#F9FAFB',     // Gray 50
  backgroundDark: '#F3F4F6', // Gray 100
  cardBackground: '#FFFFFF',
  inputBackground: '#FFFFFF',
  
  // Accent colors
  accent: '#0EA5E9',         // Sky 500
  accentBlue: '#3B82F6',     // Blue 500
  accentRed: '#EF4444',      // Red 500
  accentOrange: '#F59E0B',   // Amber 500
  accentPurple: '#8B5CF6',   // Violet 500
  
  // Text colors
  textPrimary: '#111827',    // Gray 900
  textSecondary: '#6B7280',  // Gray 500
  textTertiary: '#9CA3AF',   // Gray 400
  textLight: '#D1D5DB',      // Gray 300
  
  // Border colors
  border: '#E5E7EB',         // Gray 200
  borderDark: '#D1D5DB',     // Gray 300
  borderLight: '#F3F4F6',    // Gray 100
  
  // Pillar-specific colors
  pillarBg: '#ECFDF5',       // Emerald 50
  pillarBorder: '#6EE7B7',   // Emerald 300
  pillarText: '#047857',     // Emerald 700
  
  // Status colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
};

const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  xxxxl: 40,
};

const TYPOGRAPHY = {
  // Headings
  h1: 32,
  h2: 28,
  h3: 24,
  h4: 20,
  h5: 18,
  
  // Body
  body: 16,
  bodyLarge: 18,
  bodySmall: 14,
  
  // Utility
  caption: 13,
  tiny: 12,
};

const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 9999,
};

const SHADOWS = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
};

const styles = StyleSheet.create({
  // ==================== HOME SCREEN ====================
  homeContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  homeScrollContent: {
    paddingBottom: SPACING.xxxxl,
  },
  homeHero: {
    backgroundColor: COLORS.primary,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: SPACING.xxxxl,
    paddingHorizontal: SPACING.xl,
    borderBottomLeftRadius: BORDER_RADIUS.xxl,
    borderBottomRightRadius: BORDER_RADIUS.xxl,
  },
  homeHeroContent: {
    alignItems: 'center',
  },
  homeIconContainer: {
    width: 80,
    height: 80,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  homeTitle: {
    fontSize: TYPOGRAPHY.h1,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: SPACING.sm,
    letterSpacing: -0.5,
  },
  homeSubtitle: {
    fontSize: TYPOGRAPHY.bodyLarge,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    fontWeight: '500',
  },
  homeStatsCard: {
    backgroundColor: COLORS.cardBackground,
    marginHorizontal: SPACING.xl,
    marginTop: -SPACING.xxxl,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    ...SHADOWS.lg,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  homeStatItem: {
    alignItems: 'center',
  },
  homeStatNumber: {
    fontSize: TYPOGRAPHY.h2,
    fontWeight: '800',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  homeStatLabel: {
    fontSize: TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  homePillarsSection: {
    marginTop: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
  },
  homeSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  homeSectionTitle: {
    fontSize: TYPOGRAPHY.h3,
    fontWeight: '700',
    color: COLORS.textPrimary,
    letterSpacing: -0.3,
  },
  homePillarGrid: {
    gap: SPACING.md,
  },
  homePillarCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    ...SHADOWS.sm,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  homePillarIconContainer: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.pillarBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  homePillarTextContainer: {
    flex: 1,
  },
  homePillarText: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontWeight: '600',
    marginBottom: SPACING.xs / 2,
  },
  homePillarSubtext: {
    fontSize: TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  homeActionsSection: {
    marginTop: SPACING.xxxl,
    paddingHorizontal: SPACING.xl,
    gap: SPACING.md,
  },
  homeActionButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.md,
    minHeight: 60,
  },
  homeActionButtonSecondary: {
    backgroundColor: COLORS.cardBackground,
    borderWidth: 2,
    borderColor: COLORS.primary,
    ...SHADOWS.sm,
  },
  homeActionButtonIcon: {
    marginRight: SPACING.md,
  },
  homeActionButtonText: {
    color: '#FFFFFF',
    fontSize: TYPOGRAPHY.h5,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  homeActionButtonTextSecondary: {
    color: COLORS.primary,
  },

  // ==================== LIST SCREEN ====================
  listContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  
  // Compact Header Design
  listCompactHeader: {
    backgroundColor: COLORS.primary,
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingBottom: SPACING.md,
    paddingHorizontal: SPACING.lg,
    ...SHADOWS.md,
  },
  listHeaderTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  listHeaderTitleRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  listCompactTitle: {
    fontSize: TYPOGRAPHY.h2,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  listCompactCount: {
    fontSize: TYPOGRAPHY.h4,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
    marginLeft: SPACING.sm,
  },
  listHeaderAddButton: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listCompactSearchContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  listCompactSearchInput: {
    flex: 1,
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    paddingVertical: SPACING.xs,
  },
  listContentExpanded: {
    flex: 1,
    padding: SPACING.lg,
  },

  // Legacy header styles (kept for backwards compatibility)
  listHeader: {
    backgroundColor: COLORS.cardBackground,
    paddingTop: Platform.OS === 'ios' ? 60 : 20,
    paddingBottom: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  listTitleContainer: {
    marginBottom: SPACING.lg,
  },
  listTitle: {
    fontSize: TYPOGRAPHY.h2,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
    letterSpacing: -0.5,
  },
  listSubtitle: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  listSearchContainer: {
    backgroundColor: COLORS.backgroundDark,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  listSearchIcon: {
    marginRight: SPACING.sm,
  },
  listSearchInput: {
    flex: 1,
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    paddingVertical: SPACING.sm,
  },
  listContent: {
    padding: SPACING.xl,
  },
  listAddButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
    ...SHADOWS.md,
    minHeight: 56,
  },
  listAddButtonText: {
    color: '#FFFFFF',
    fontSize: TYPOGRAPHY.h5,
    fontWeight: '700',
    marginLeft: SPACING.sm,
  },
  listCard: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: BORDER_RADIUS.lg,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    ...SHADOWS.md,
  },
  listCardImage: {
    width: '100%',
    height: 140,
    backgroundColor: COLORS.borderLight,
  },
  listCardContent: {
    padding: SPACING.md,
  },
  listCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.md,
  },
  listCardTitleContainer: {
    flex: 1,
    marginRight: SPACING.md,
  },
  listCardTitle: {
    fontSize: TYPOGRAPHY.h4,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs / 2,
    letterSpacing: -0.2,
  },
  listCardDate: {
    fontSize: TYPOGRAPHY.caption,
    color: COLORS.textTertiary,
    flexDirection: 'row',
    alignItems: 'center',
  },
  listCardPillarsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.md,
  },
  listCardPillar: {
    backgroundColor: COLORS.pillarBg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.pillarBorder,
  },
  listCardPillarText: {
    fontSize: TYPOGRAPHY.tiny,
    color: COLORS.pillarText,
    fontWeight: '600',
  },
  listCardFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  listViewButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  listViewButtonText: {
    color: '#FFFFFF',
    fontSize: TYPOGRAPHY.bodySmall,
    fontWeight: '700',
    marginLeft: SPACING.xs,
  },
  listEmptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxxxl,
  },
  listEmptyIcon: {
    marginBottom: SPACING.lg,
    opacity: 0.3,
  },
  listEmptyTitle: {
    fontSize: TYPOGRAPHY.h4,
    fontWeight: '700',
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  listEmptyText: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textTertiary,
    textAlign: 'center',
  },

  // ==================== DETAIL SCREEN ====================
  detailContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  detailScrollContent: {
    paddingBottom: SPACING.xxl,
  },
  detailImageCompact: {
    width: '100%',
    height: 220,
    backgroundColor: COLORS.borderLight,
  },
  detailContentCard: {
    backgroundColor: COLORS.cardBackground,
    marginTop: -SPACING.lg,
    marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    ...SHADOWS.lg,
  },
  detailHeaderCompact: {
    marginBottom: SPACING.lg,
  },
  detailTitleCompact: {
    fontSize: TYPOGRAPHY.h3,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    letterSpacing: -0.3,
  },
  detailMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  detailMetaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundDark,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
  },
  detailMetaBadgeText: {
    fontSize: TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
    fontWeight: '600',
  },
  detailPillarsCompact: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
    paddingBottom: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderLight,
  },
  detailPillarChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.pillarBg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.pillarBorder,
    gap: SPACING.xs,
  },
  detailPillarChipText: {
    fontSize: TYPOGRAPHY.tiny,
    color: COLORS.pillarText,
    fontWeight: '700',
  },
  detailDescriptionSection: {
    marginBottom: SPACING.lg,
  },
  detailDescriptionText: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    lineHeight: 24,
    letterSpacing: 0.2,
  },
  detailActionsCompact: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.md,
  },
  detailActionButtonCompact: {
    flex: 1,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.sm,
    minHeight: 48,
  },
  detailEditButtonCompact: {
    backgroundColor: COLORS.primary,
  },
  detailDeleteButtonCompact: {
    backgroundColor: COLORS.error,
  },
  detailActionButtonTextCompact: {
    color: '#FFFFFF',
    fontSize: TYPOGRAPHY.bodySmall,
    fontWeight: '700',
    marginLeft: SPACING.xs,
  },

  detailImageContainer: {
    position: 'relative',
  },
  detailImage: {
    width: '100%',
    height: 320,
    backgroundColor: COLORS.borderLight,
  },
  detailImageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.6))',
  },
  detailContent: {
    backgroundColor: COLORS.cardBackground,
    borderTopLeftRadius: BORDER_RADIUS.xxl,
    borderTopRightRadius: BORDER_RADIUS.xxl,
    marginTop: -SPACING.xxxl,
    paddingTop: SPACING.xl,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxxxl,
  },
  detailHeader: {
    marginBottom: SPACING.xl,
  },
  detailTitle: {
    fontSize: TYPOGRAPHY.h1,
    fontWeight: '800',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    letterSpacing: -0.5,
  },
  detailMetaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  detailMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailMetaText: {
    fontSize: TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
    marginLeft: SPACING.xs,
    fontWeight: '500',
  },
  detailSection: {
    marginBottom: SPACING.xxl,
  },
  detailSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  detailSectionTitle: {
    fontSize: TYPOGRAPHY.h4,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
    letterSpacing: -0.2,
  },
  detailDescription: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    lineHeight: 26,
    letterSpacing: 0.2,
  },
  detailPillarsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  detailPillarCard: {
    backgroundColor: COLORS.pillarBg,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.pillarBorder,
    minWidth: '45%',
  },
  detailPillarIcon: {
    marginRight: SPACING.sm,
  },
  detailPillarText: {
    fontSize: TYPOGRAPHY.bodySmall,
    color: COLORS.pillarText,
    fontWeight: '600',
    flex: 1,
  },
  detailActionsContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.xl,
  },
  detailActionButton: {
    flex: 1,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.md,
    minHeight: 56,
  },
  detailEditButton: {
    backgroundColor: COLORS.primary,
  },
  detailDeleteButton: {
    backgroundColor: COLORS.error,
  },
  detailActionButtonText: {
    color: '#FFFFFF',
    fontSize: TYPOGRAPHY.h5,
    fontWeight: '700',
    marginLeft: SPACING.sm,
  },

  // ==================== ADD/EDIT SCREEN ====================
  formContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  formScrollContent: {
    paddingBottom: SPACING.xxxxl,
  },
  formHeader: {
    backgroundColor: COLORS.primary,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
  },
  formHeaderTitle: {
    fontSize: TYPOGRAPHY.h2,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  formHeaderSubtitle: {
    fontSize: TYPOGRAPHY.body,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: SPACING.xs,
  },
  formContent: {
    backgroundColor: COLORS.cardBackground,
    marginTop: -SPACING.xl,
    marginHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.xl,
    ...SHADOWS.lg,
  },
  formSection: {
    marginBottom: SPACING.xxl,
  },
  formInputGroup: {
    marginBottom: SPACING.xl,
  },
  formLabel: {
    fontSize: TYPOGRAPHY.bodySmall,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  formRequired: {
    color: COLORS.error,
  },
  formInput: {
    backgroundColor: COLORS.backgroundDark,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  formInputFocused: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.cardBackground,
  },
  formTextArea: {
    minHeight: 120,
    textAlignVertical: 'top',
    paddingTop: SPACING.md,
  },
  formHelperText: {
    fontSize: TYPOGRAPHY.caption,
    color: COLORS.textTertiary,
    marginTop: SPACING.xs,
    fontStyle: 'italic',
  },
  formPillarSectionTitle: {
    fontSize: TYPOGRAPHY.bodySmall,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  formPillarsGrid: {
    gap: SPACING.md,
  },
  formPillarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundDark,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.lg,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  formPillarButtonSelected: {
    backgroundColor: COLORS.primaryLighter,
    borderColor: COLORS.primary,
  },
  formPillarIcon: {
    marginRight: SPACING.md,
  },
  formPillarTextContainer: {
    flex: 1,
  },
  formPillarName: {
    fontSize: TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  formPillarNameSelected: {
    color: COLORS.primary,
  },
  formActionsContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.xxl,
    paddingHorizontal: SPACING.xl,
  },
  formActionButton: {
    flex: 1,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  formCancelButton: {
    backgroundColor: COLORS.cardBackground,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  formSubmitButton: {
    backgroundColor: COLORS.primary,
    ...SHADOWS.md,
  },
  formActionButtonText: {
    fontSize: TYPOGRAPHY.h5,
    fontWeight: '700',
    marginLeft: SPACING.sm,
  },
  formCancelButtonText: {
    color: COLORS.textSecondary,
  },
  formSubmitButtonText: {
    color: '#FFFFFF',
  },

  addContainer: { flex: 1, backgroundColor: COLORS.background },
  editContainer: { flex: 1, backgroundColor: COLORS.background },
  addContent: { padding: SPACING.xl },
  editContent: { padding: SPACING.xl },
  addInputGroup: { marginBottom: SPACING.xl },
  editInputGroup: { marginBottom: SPACING.xl },
  addLabel: { fontSize: TYPOGRAPHY.bodySmall, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  editLabel: { fontSize: TYPOGRAPHY.bodySmall, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.sm },
  addInput: {
    backgroundColor: COLORS.backgroundDark,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    fontSize: TYPOGRAPHY.body,
    borderWidth: 2,
    borderColor: 'transparent',
    color: COLORS.textPrimary,
  },
  editInput: {
    backgroundColor: COLORS.backgroundDark,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    fontSize: TYPOGRAPHY.body,
    borderWidth: 2,
    borderColor: 'transparent',
    color: COLORS.textPrimary,
  },
  addTextArea: { height: 120, textAlignVertical: 'top' },
  editTextArea: { height: 120, textAlignVertical: 'top' },
  addPillarsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  editPillarsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  addPillarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundDark,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  editPillarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.backgroundDark,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  addPillarButtonSelected: { backgroundColor: COLORS.primaryLighter, borderColor: COLORS.primary },
  editPillarButtonSelected: { backgroundColor: COLORS.primaryLighter, borderColor: COLORS.primary },
  addPillarButtonText: { fontSize: TYPOGRAPHY.bodySmall, color: COLORS.textSecondary, fontWeight: '600', marginLeft: SPACING.xs },
  editPillarButtonText: { fontSize: TYPOGRAPHY.bodySmall, color: COLORS.textSecondary, fontWeight: '600', marginLeft: SPACING.xs },
  addPillarButtonTextSelected: { color: COLORS.primary },
  editPillarButtonTextSelected: { color: COLORS.primary },
  addButtonContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: SPACING.xxl, gap: SPACING.md },
  editButtonContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: SPACING.xxl, gap: SPACING.md },
  addCancelButton: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    minHeight: 56,
  },
  editCancelButton: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    minHeight: 56,
  },
  addCancelButtonText: { color: COLORS.textSecondary, fontSize: TYPOGRAPHY.h5, fontWeight: '700' },
  editCancelButtonText: { color: COLORS.textSecondary, fontSize: TYPOGRAPHY.h5, fontWeight: '700' },
  addSubmitButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.md,
    minHeight: 56,
  },
  editSubmitButton: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.md,
    minHeight: 56,
  },
  addSubmitButtonText: { color: '#FFFFFF', fontSize: TYPOGRAPHY.h5, fontWeight: '700', marginLeft: SPACING.sm },
  editSubmitButtonText: { color: '#FFFFFF', fontSize: TYPOGRAPHY.h5, fontWeight: '700', marginLeft: SPACING.sm },

  // ==================== MILESTONE TRACKER ====================
  milestoneContainer: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
  },
  milestoneHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  milestoneIconContainer: {
    width: 36,
    height: 36,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.primaryLighter,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  milestoneTitle: {
    fontSize: TYPOGRAPHY.bodySmall,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs / 2,
  },
  milestoneProgressBarContainer: {
    height: 8,
    backgroundColor: COLORS.backgroundDark,
    borderRadius: BORDER_RADIUS.full,
    overflow: 'hidden',
  },
  milestoneProgressBar: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.full,
  },
  milestoneProgressText: {
    fontSize: TYPOGRAPHY.tiny,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
});

export default styles;