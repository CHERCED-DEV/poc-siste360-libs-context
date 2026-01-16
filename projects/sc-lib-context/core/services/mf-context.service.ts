import { Injectable, Optional, Inject, signal, computed } from '@angular/core';
import { AppScope } from '../../common';
import { MF_CONTEXT_CONFIG, MfContextConfig } from '../tokens/mf-context.token';

/**
 * Runtime context information for the current microfrontend
 */
export interface MfRuntimeContext {
  mfeName: string;
  scope: AppScope;
  version: string;
  basePath: string;
  initializedAt: Date;
  metadata: Record<string, unknown>;
}

/**
 * Service that manages microfrontend context and metadata
 * Provides runtime information about the current MFE
 */
@Injectable({ providedIn: 'root' })
export class MfContextService {
  private readonly _context = signal<MfRuntimeContext>(this.buildContext());

  /** Current MFE context as a readonly signal */
  readonly context = this._context.asReadonly();

  /** Computed: name of the current MFE */
  readonly mfeName = computed(() => this._context().mfeName);

  /** Computed: scope of the current MFE */
  readonly scope = computed(() => this._context().scope);

  /** Computed: whether this is the shell application */
  readonly isShell = computed(() => this._context().scope === 'shell');

  /** Computed: whether this is a microfrontend */
  readonly isMfe = computed(() => this._context().scope === 'mfe');

  constructor(
    @Optional() @Inject(MF_CONTEXT_CONFIG) private readonly config: MfContextConfig | null
  ) {}

  private buildContext(): MfRuntimeContext {
    return {
      mfeName: this.config?.mfeName ?? 'unknown',
      scope: this.config?.scope ?? 'unknown',
      version: this.config?.version ?? '0.0.0',
      basePath: this.config?.basePath ?? '/',
      initializedAt: new Date(),
      metadata: this.config?.metadata ?? {}
    };
  }

  /**
   * Updates metadata in the current context
   */
  updateMetadata(key: string, value: unknown): void {
    this._context.update(ctx => ({
      ...ctx,
      metadata: { ...ctx.metadata, [key]: value }
    }));
  }

  /**
   * Gets a specific metadata value
   */
  getMetadata<T>(key: string): T | undefined {
    return this._context().metadata[key] as T | undefined;
  }
}
