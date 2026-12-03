type ChangeCallback = (matches: boolean) => void

/**
 * Internal record for one media query currently observed by the store.
 * A query is observed (one `MediaQueryList` + one `change` listener) only
 * while at least one subscription holds it.
 */
interface SharedQuery {
    mql: MediaQueryList
    listener: (event: MediaQueryListEvent) => void
    callbacks: Set<ChangeCallback>
}

const sharedQueries = new Map<string, SharedQuery>()

/**
 * Handle returned by {@link subscribeToMediaQuery}. Exposes the live match
 * state and releases the underlying resources when no longer needed.
 */
export interface MediaQuerySubscription {
    /** Current match state of the query, read live from the `MediaQueryList`. */
    readonly matches: boolean
    /** Removes this subscription; underlying resources are freed at zero refs. */
    release(): void
}

/**
 * Returns the live match state for a media query without subscribing.
 * Safe on the server: returns `false` when `window` is unavailable.
 *
 * This is the single SSR contract of the package: any breakpoint read made
 * outside a browser yields `false`, and hooks use it as their server snapshot.
 *
 * @param query - A CSS media query string.
 * @returns `true` if the query currently matches, `false` otherwise.
 */
export function getMediaQueryMatches(query: string): boolean {
    if (typeof window === 'undefined') return false
    const shared = sharedQueries.get(query)
    if (shared) return shared.mql.matches
    return window.matchMedia(query).matches
}

/**
 * Subscribes to the match state of a media query, sharing one
 * `MediaQueryList` and one `change` listener across all subscribers of the
 * same query string. Resources are reference-counted: the underlying
 * listener is removed when the last subscription is released.
 *
 * Safe on the server: the returned subscription is inert and reports
 * `matches: false`, and `release()` is a no-op.
 *
 * @param query - A CSS media query string.
 * @param onChange - Called with the new match state on every change.
 * @returns A subscription handle with the current `matches` state.
 */
export function subscribeToMediaQuery(
    query: string,
    onChange: ChangeCallback
): MediaQuerySubscription {
    if (typeof window === 'undefined') {
        return { matches: false, release: () => {} }
    }

    let shared = sharedQueries.get(query)

    if (!shared) {
        const mql = window.matchMedia(query)
        const callbacks = new Set<ChangeCallback>()
        const listener = (event: MediaQueryListEvent) => {
            callbacks.forEach(callback => callback(event.matches))
        }
        mql.addEventListener('change', listener)
        shared = { mql, listener, callbacks }
        sharedQueries.set(query, shared)
    }

    shared.callbacks.add(onChange)

    return {
        get matches() {
            return shared!.mql.matches
        },
        release: () => {
            const current = sharedQueries.get(query)
            if (!current) return
            current.callbacks.delete(onChange)
            if (current.callbacks.size === 0) {
                current.mql.removeEventListener('change', current.listener)
                sharedQueries.delete(query)
            }
        },
    }
}

/**
 * Detaches every shared media query subscription. Intended for tests that
 * swap the `window.matchMedia` implementation between cases.
 */
export function resetMediaQueryStore(): void {
    sharedQueries.forEach(shared => {
        shared.mql.removeEventListener('change', shared.listener)
    })
    sharedQueries.clear()
}
