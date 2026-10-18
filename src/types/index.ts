export * from './api';
export * from './navigation';

export type Nullable<T> = T | null;
export type AsyncState<T> = {
  data: Nullable<T>;
  isLoading: boolean;
  error: Nullable<string>;
};
