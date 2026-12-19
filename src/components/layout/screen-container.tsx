import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  ViewStyle,
  StyleProp,
  RefreshControl,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  TextInput,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '@/store/theme-store';

export interface MeasurableInput {
  measureInWindow: (
    callback: (x: number, y: number, width: number, height: number) => void
  ) => void;
}

interface ScreenScrollContextValue {
  ensureInputVisible: (input: MeasurableInput | null) => void;
}

const ScreenScrollContext = createContext<ScreenScrollContextValue | null>(null);

export function useScreenScroll() {
  return useContext(ScreenScrollContext);
}

export interface ScreenContainerProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  scrollable?: boolean;
  style?: StyleProp<ViewStyle>;
  contentContainerStyle?: StyleProp<ViewStyle>;
  maxContentWidth?: number;
  refreshing?: boolean;
  onRefresh?: () => void;
  withKeyboardAvoid?: boolean;
  keyboardVerticalOffset?: number;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  header,
  scrollable = false,
  style,
  contentContainerStyle,
  maxContentWidth,
  refreshing = false,
  onRefresh,
  withKeyboardAvoid = true,
  keyboardVerticalOffset,
  edges = ['top', 'bottom', 'left', 'right'],
}) => {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useThemeStore();

  const avoidWrapperRef = useRef<React.ComponentRef<typeof View>>(null);
  const scrollViewRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const scrollYRef = useRef(0);
  const keyboardScreenYRef = useRef<number | null>(null);
  const containerTopYRef = useRef(0);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [measuredOffset, setMeasuredOffset] = useState(0);

  const updateContainerMetrics = useCallback(() => {
    avoidWrapperRef.current?.measureInWindow((_x, y) => {
      if (typeof y === 'number' && !Number.isNaN(y)) {
        containerTopYRef.current = y;
        setMeasuredOffset((prev) => (Math.abs(prev - y) > 1 ? y : prev));
      }
    });
  }, []);

  const scrollInputIntoView = useCallback(
    (keyboardTopY: number, explicitTarget?: MeasurableInput | null) => {
      if (!scrollable || !scrollViewRef.current) return;

      const target = (explicitTarget ??
        TextInput.State.currentlyFocusedInput()) as unknown as MeasurableInput | null | undefined;
      if (!target || typeof target.measureInWindow !== 'function') return;

      target.measureInWindow((_x, inputY, _width, inputHeight) => {
        if (typeof inputY !== 'number' || typeof inputHeight !== 'number') return;

        const bottomBuffer = 24;
        const desiredBottom = inputY + inputHeight + bottomBuffer;
        const visibleTop = containerTopYRef.current + 12;

        if (desiredBottom > keyboardTopY) {
          const delta = desiredBottom - keyboardTopY;
          scrollViewRef.current?.scrollTo({
            y: Math.max(0, scrollYRef.current + delta),
            animated: true,
          });
        } else if (inputY < visibleTop) {
          const delta = visibleTop - inputY;
          scrollViewRef.current?.scrollTo({
            y: Math.max(0, scrollYRef.current - delta),
            animated: true,
          });
        }
      });
    },
    [scrollable]
  );

  const scheduleScrollIntoView = useCallback(
    (keyboardTopY: number, explicitTarget?: MeasurableInput | null, delayMs: number = 60) => {
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = setTimeout(() => {
        scrollInputIntoView(keyboardTopY, explicitTarget);
      }, delayMs);
    },
    [scrollInputIntoView]
  );

  const ensureInputVisible = useCallback(
    (input: MeasurableInput | null) => {
      if (keyboardScreenYRef.current != null && scrollable && withKeyboardAvoid) {
        scheduleScrollIntoView(keyboardScreenYRef.current, input, 50);
      }
    },
    [scrollable, withKeyboardAvoid, scheduleScrollIntoView]
  );

  useEffect(() => {
    if (!withKeyboardAvoid || Platform.OS === 'web') return;

    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow';
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide';

    const showSub = Keyboard.addListener(showEvent, (event) => {
      const screenY = event.endCoordinates?.screenY;
      if (typeof screenY === 'number') {
        keyboardScreenYRef.current = screenY;
        if (scrollable) {
          scheduleScrollIntoView(screenY, null, Platform.OS === 'android' ? 90 : 30);
        }
      }
    });

    const hideSub = Keyboard.addListener(hideEvent, () => {
      keyboardScreenYRef.current = null;
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
    });

    return () => {
      showSub.remove();
      hideSub.remove();
      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
    };
  }, [withKeyboardAvoid, scrollable, scheduleScrollIntoView]);

  const handleScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    scrollYRef.current = e.nativeEvent.contentOffset.y;
  }, []);

  const containerPadding: ViewStyle = {
    paddingTop: edges.includes('top') ? insets.top : 0,
    paddingBottom: edges.includes('bottom') ? insets.bottom : 0,
    paddingLeft: edges.includes('left') ? insets.left : 0,
    paddingRight: edges.includes('right') ? insets.right : 0,
  };

  const constrainedChildren = maxContentWidth ? (
    <View
      style={[
        scrollable ? styles.constrainedScrollInner : styles.constrainedStaticInner,
        { maxWidth: maxContentWidth },
      ]}
    >
      {children}
    </View>
  ) : (
    children
  );

  const body = scrollable ? (
    <ScrollView
      ref={scrollViewRef}
      style={styles.flex}
      contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
      showsVerticalScrollIndicator={false}
      onScroll={handleScroll}
      scrollEventThrottle={16}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        ) : undefined
      }
    >
      {constrainedChildren}
    </ScrollView>
  ) : (
    <View style={[styles.flex, contentContainerStyle]}>{constrainedChildren}</View>
  );

  const wrapper = withKeyboardAvoid ? (
    <View ref={avoidWrapperRef} style={styles.flex} onLayout={updateContainerMetrics}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'web' ? undefined : 'padding'}
        keyboardVerticalOffset={keyboardVerticalOffset ?? measuredOffset}
        style={styles.flex}
      >
        {body}
      </KeyboardAvoidingView>
    </View>
  ) : (
    body
  );

  return (
    <ScreenScrollContext.Provider value={{ ensureInputVisible }}>
      <View style={[styles.flex, { backgroundColor: colors.background }, containerPadding, style]}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        {header}
        {wrapper}
      </View>
    </ScreenScrollContext.Provider>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  constrainedScrollInner: {
    width: '100%',
    alignSelf: 'center',
    flexGrow: 1,
  },
  constrainedStaticInner: {
    width: '100%',
    alignSelf: 'center',
    flex: 1,
  },
});
