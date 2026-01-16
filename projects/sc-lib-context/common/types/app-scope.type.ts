/**
 * Defines the scope/role of an application in the microfrontend ecosystem
 */
export type AppScope = 'shell' | 'mfe' | 'unknown';

/**
 * Extended scope information for debugging and logging
 */
export interface AppScopeInfo {
  scope: AppScope;
  name: string;
  version?: string;
}
