import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '@/components/layout/screen-container';
import { AppInput } from '@/components/ui/app-input';
import { useDebounce } from '@/hooks/use-debounce';
import { useThemeStore } from '@/store/theme-store';
import { useResponsive } from '@/hooks/use-responsive';

interface TemplateModule {
  id: string;
  name: string;
  category: 'Navigation' | 'State' | 'Networking' | 'UI';
  description: string;
  files: string;
}

const TEMPLATE_MODULES: TemplateModule[] = [
  {
    id: 'm1',
    name: 'Auth Stack',
    category: 'Navigation',
    description: 'Clean login & signup flow with token persistence.',
    files: 'src/app/(auth)/*',
  },
  {
    id: 'm2',
    name: 'Drawer Navigation',
    category: 'Navigation',
    description: 'Custom drawer sidebar with user header & shortcuts.',
    files: 'src/app/(drawer)/*',
  },
  {
    id: 'm3',
    name: 'Bottom Tabs',
    category: 'Navigation',
    description: 'Smooth bottom navigation with unread badge indicators.',
    files: 'src/app/(tab)/*',
  },
  {
    id: 'm4',
    name: 'Axios API Client',
    category: 'Networking',
    description: 'Configured instance with bearer auth & error interceptor.',
    files: 'src/services/api-client.ts',
  },
  {
    id: 'm5',
    name: 'WebSocket Service',
    category: 'Networking',
    description: 'Real-time WebSocket connection manager with auto-reconnect.',
    files: 'src/services/socket.ts',
  },
  {
    id: 'm6',
    name: 'Zustand Stores',
    category: 'State',
    description: 'Lightweight reactive stores with AsyncStorage persistence.',
    files: 'src/store/*',
  },
  {
    id: 'm7',
    name: 'Core UI Kit',
    category: 'UI',
    description: 'Accessible AppButton, AppInput, and AppLoader components.',
    files: 'src/components/ui/*',
  },
];

export default function TabExploreScreen() {
  const colors = useThemeStore((state) => state.colors);
  const { horizontalPadding, contentMaxWidth } = useResponsive();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const debouncedSearch = useDebounce(search, 250);

  const categories = ['All', 'Navigation', 'Networking', 'State', 'UI'];

  const filteredModules = useMemo(() => {
    return TEMPLATE_MODULES.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        item.description.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        item.files.toLowerCase().includes(debouncedSearch.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, debouncedSearch]);

  return (
    <ScreenContainer edges={['left', 'right', 'bottom']} maxContentWidth={contentMaxWidth} style={styles.container}>
      <View style={[styles.header, { paddingHorizontal: horizontalPadding }]}>
        <AppInput
          placeholder="Search modules, files, or patterns..."
          value={search}
          onChangeText={setSearch}
          leftIcon={<Ionicons name="search-outline" size={20} color={colors.textSecondary} />}
          containerStyle={styles.searchBar}
        />

        <View style={styles.categoriesRow}>
          {categories.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryChip,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.surfaceVariant,
                    borderColor: isSelected ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setActiveCategory(cat)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.categoryText,
                    { color: isSelected ? '#FFFFFF' : colors.text },
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <FlatList
        data={filteredModules}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContent, { paddingHorizontal: horizontalPadding }]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={[styles.moduleCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.moduleHeader}>
              <Text style={[styles.moduleName, { color: colors.text }]}>{item.name}</Text>
              <View style={[styles.categoryBadge, { backgroundColor: colors.surfaceVariant }]}>
                <Text style={[styles.categoryBadgeText, { color: colors.primary }]}>{item.category}</Text>
              </View>
            </View>
            <Text style={[styles.moduleDesc, { color: colors.textSecondary }]}>{item.description}</Text>
            <View style={[styles.fileBadge, { backgroundColor: colors.surfaceVariant }]}>
              <Ionicons name="code-slash-outline" size={14} color={colors.textMuted} />
              <Text style={[styles.filePath, { color: colors.textMuted }]}>{item.files}</Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search" size={48} color={colors.textMuted} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              No modules found matching "{debouncedSearch}"
            </Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingBottom: 8,
  },
  searchBar: {
    marginBottom: 12,
  },
  categoriesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  moduleCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  moduleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  moduleName: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  categoryBadgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  moduleDesc: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 10,
  },
  fileBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
    gap: 6,
  },
  filePath: {
    fontSize: 12,
    fontFamily: 'SpaceMono',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    marginTop: 12,
  },
});
