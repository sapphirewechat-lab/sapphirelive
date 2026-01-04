/**
 * 🔤 TYPOGRAPHY COMPONENTS - BARREL EXPORT
 * Easy imports for responsive typography system
 */

export {
  ResponsiveHeading,
  ResponsiveBodyText,
  ResponsiveLabel,
  ResponsiveCaption,
  ResponsiveDisplayText,
  GradientText,
  TruncatedText,
  AutoFitText,
  ReadingWidth,
  CounterText,
  HighlightText
} from './ResponsiveText';

export {
  useTypography,
  useOptimalFontSize,
  useTruncate,
  useFitText,
  useHeadingStyle,
  useBodyStyle,
  useTextAlign,
  useTextOverflow,
  useReadingWidth,
  useDynamicFontSize,
  calculateFluidFont
} from '../../hooks/useTypography';

export type { TypographyScale, TypographyConfig } from '../../hooks/useTypography';
