import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop, Text as SvgText } from 'react-native-svg';
import { useTheme } from '@/theme/ThemeProvider';

export interface BarChartProps {
  data: { label: string; value: number }[];
  height?: number;
  width?: number;
  colorA?: string;
  colorB?: string;
  style?: StyleProp<ViewStyle>;
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  height = 140,
  width = 320,
  colorA,
  colorB,
  style,
}) => {
  const { palette } = useTheme();
  const max = Math.max(1, ...data.map((d) => d.value));
  const barWidth = (width / data.length) * 0.62;
  const gap = (width / data.length) * 0.38;
  return (
    <View style={[{ height, width: '100%' }, style]}>
      <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        <Defs>
          <LinearGradient id="barFill" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colorA ?? palette.primary} stopOpacity="1" />
            <Stop offset="1" stopColor={colorB ?? palette.primaryDark} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        {data.map((d, idx) => {
          const h = Math.max(4, (d.value / max) * (height - 36));
          const x = idx * (barWidth + gap) + gap / 2;
          const y = height - h - 20;
          return (
            <React.Fragment key={idx}>
              <Rect x={x} y={y} width={barWidth} height={h} rx={6} ry={6} fill="url(#barFill)" />
              <SvgText
                x={x + barWidth / 2}
                y={height - 6}
                fontSize={10}
                textAnchor="middle"
                fill={palette.textMuted}
              >
                {d.label}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
};

export default BarChart;
