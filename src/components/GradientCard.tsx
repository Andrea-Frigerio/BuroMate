import React from 'react';
import { View, ViewStyle, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from './ThemeProvider';

interface GradientCardProps {
  children: React.ReactNode;
  gradient?: string[];
  style?: ViewStyle;
  padding?: 'sm' | 'md' | 'lg';
  borderRadius?: 'sm' | 'md' | 'lg' | 'xl';
  shadow?: 'sm' | 'md' | 'lg';
  onPress?: () => void;
}

export const GradientCard: React.FC<GradientCardProps> = ({
  children,
  gradient,
  style,
  padding = 'md',
  borderRadius = 'md',
  shadow = 'sm',
  onPress,
}) => {
  const theme = useTheme();
  
  const paddingValue = theme.spacing[padding];
  const borderRadiusValue = theme.borderRadius[borderRadius];
  const shadowStyle = theme.shadows[shadow];
  
  const cardGradient = gradient || theme.gradients.card;

  const CardContent = () => (
    <LinearGradient
      colors={cardGradient}
      style={[
        styles.gradient,
        {
          padding: paddingValue,
          borderRadius: borderRadiusValue,
        },
      ]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {children}
    </LinearGradient>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        style={[styles.container, shadowStyle, style]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <CardContent />
      </TouchableOpacity>
    );
  }

  return (
    <View style={[styles.container, shadowStyle, style]}>
      <CardContent />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
  },
});

