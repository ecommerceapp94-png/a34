import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Polyline, Stop, Circle, Line, Rect } from 'react-native-svg';
import { useTheme } from '@/theme/ThemeProvider';

export interface MiniChartProps {
  data: number[];
  height?: number;
  width?: number;
  stroke?: string;
  fill?: string;
  showDots?: boolean;
  showBaseline?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const MiniChart: React.FC<MiniChartProps> = ({
  data,
  height = 120,
  width = 300,
  stroke,
  fill,
  showDots,
  showBaseline = true,
  style,
}) => {
  const { palette } = useTheme();
  const strokeColor = stroke ?? palette.primary;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = Math.max(1, max - min);
  const step = data.length > 1 ? width / (data.length - 1) : width;
  const points = data
    .map((value, idx) => `${(idx * step).toFixed(1)},${(height - ((value - min) / range) * (height - 20) - 10).toFixed(1)}`)
    .join(' ');
  return (
    <View style={[{ height, width: '100%' }, style]}>
      <Svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`}>
        <Defs>
          <LinearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={fill ?? strokeColor} stopOpacity="0.4" />
            <Stop offset="1" stopColor={fill ?? strokeColor} stopOpacity="0" />
          </LinearGradient>
        </Defs>
        {showBaseline ? (
          <Line x1="0" y1={height - 10} x2={width} y2={height - 10} stroke={palette.border} strokeDasharray="3 4" />
        ) : null}
        <Polyline points={`${points} ${width},${height} 0,${height}`} fill="url(#chartFill)" stroke="none" />
        <Polyline points={points} fill="none" stroke={strokeColor} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
        {showDots
          ? data.map((value, idx) => (
              <Circle
                key={idx}
                cx={idx * step}
                cy={height - ((value - min) / range) * (height - 20) - 10}
                r={3.5}
                fill={strokeColor}
              />
            ))
          : null}
      </Svg>
    </View>
  );
};

export default MiniChart;
