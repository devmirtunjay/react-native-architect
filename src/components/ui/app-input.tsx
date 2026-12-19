import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  TouchableOpacity,
  ViewStyle,
  TextStyle,
  StyleProp,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '@/store/theme-store';
import { useScreenScroll } from '@/components/layout/screen-container';

export interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isPassword?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
}

export type AppInputRef = React.ComponentRef<typeof TextInput>;

export const AppInput = forwardRef<AppInputRef, AppInputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      isPassword = false,
      containerStyle,
      inputStyle,
      secureTextEntry,
      onFocus,
      onBlur,
      ...rest
    },
    ref
  ) => {
    const colors = useThemeStore((state) => state.colors);
    const screenScroll = useScreenScroll();
    const internalRef = useRef<AppInputRef>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    useImperativeHandle(ref, () => internalRef.current as AppInputRef);

    const isSecured = (isPassword || Boolean(secureTextEntry)) && !isPasswordVisible;

    return (
      <View style={[styles.container, containerStyle]}>
        {label && (
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            {label}
          </Text>
        )}

        <View
          style={[
            styles.inputWrapper,
            {
              backgroundColor: colors.surface,
              borderColor: error ? colors.danger : isFocused ? colors.primary : colors.border,
            },
          ]}
        >
          {leftIcon && <View style={styles.iconContainer}>{leftIcon}</View>}

          <TextInput
            ref={internalRef}
            placeholderTextColor={colors.textMuted}
            style={[styles.input, { color: colors.text }, inputStyle]}
            secureTextEntry={isSecured}
            onFocus={(e) => {
              setIsFocused(true);
              screenScroll?.ensureInputVisible(internalRef.current);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            {...rest}
          />

          {isPassword ? (
            <TouchableOpacity
              style={styles.iconContainer}
              onPress={() => setIsPasswordVisible(!isPasswordVisible)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={isPasswordVisible ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color={colors.icon}
              />
            </TouchableOpacity>
          ) : (
            rightIcon && <View style={styles.iconContainer}>{rightIcon}</View>
          )}
        </View>

        {error ? (
          <Text style={[styles.helperText, { color: colors.danger }]}>{error}</Text>
        ) : helperText ? (
          <Text style={[styles.helperText, { color: colors.textSecondary }]}>
            {helperText}
          </Text>
        ) : null}
      </View>
    );
  }
);

AppInput.displayName = 'AppInput';

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    minHeight: 48,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 10,
  },
  iconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  helperText: {
    fontSize: 12,
    marginTop: 4,
    marginLeft: 2,
  },
});
