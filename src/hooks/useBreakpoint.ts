import type { ScreenValue } from '@/utils'
import { generateMediaQuery, getMediaQueryMatches, subscribeToMediaQuery } from '@/utils'
import { useCallback, useMemo, useSyncExternalStore } from 'react'

/**
 * Options for the `useBreakpoint` hook to customize behavior.
 */
export interface UseBreakpointOptions {
    /**
     * When `true`, reverses the logic of the breakpoint match.
     * Default is `false`.
     */
    reverse?: boolean
}

/**
 * React hook that checks if the current window size matches a specified breakpoint.
 *
 * @param breakpoint - The breakpoint to match, which can be a string or an object defining screen size.
 * @param options - Optional settings to reverse the matching logic.
 * @returns `true` if the breakpoint is matched, `false` otherwise. Reverses the value if `reverse` is enabled.
 * On the server — and as the snapshot used during hydration — the hook returns `false`.
 *
 * @example
 * ```typescript
 * const isMediumScreen = useBreakpoint("768px");
 * const isSmallScreen = useBreakpoint({ max: "480px" });
 * const isMobile = useBreakpoint("680px", { reverse: true });
 * const isXS = useBreakpointReverse("480px");
 * const isLandscape = useBreakpointReverse({ raw: "(orientation: landscape)" });
 * ```
 */
export function useBreakpoint(breakpoint: ScreenValue, options?: UseBreakpointOptions): boolean {
    const mediaQuery = useMemo(() => generateMediaQuery(breakpoint), [breakpoint])

    const subscribe = useCallback(
        (callback: () => void) => {
            const subscription = subscribeToMediaQuery(mediaQuery, callback)
            return () => subscription.release()
        },
        [mediaQuery]
    )

    const getSnapshot = useCallback(() => getMediaQueryMatches(mediaQuery), [mediaQuery])

    const matches = useSyncExternalStore(
        subscribe,
        getSnapshot,
        () => false // Server snapshot
    )

    return options?.reverse ? !matches : matches
}
