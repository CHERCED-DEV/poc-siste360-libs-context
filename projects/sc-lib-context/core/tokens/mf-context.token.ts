import { InjectionToken } from '@angular/core';
import { AppScope } from '../../common';

/**
 * Configuration for a microfrontend context
 */
export interface MfContextConfig {
  mfeName: string;
  scope: AppScope;
  version?: string;
  basePath?: string;
  metadata?: Record<string, unknown>;
}

/**
 * Injection token for providing microfrontend context configuration
 * Used to identify and configure each MFE in the ecosystem
 */
export const MF_CONTEXT_CONFIG = new InjectionToken<MfContextConfig>(
  'MF_CONTEXT_CONFIG'
);
