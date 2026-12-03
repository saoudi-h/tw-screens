import {
    getMediaQueryMatches,
    resetMediaQueryStore,
    subscribeToMediaQuery,
} from '@/utils/mediaQueryStore'
import { beforeEach, describe, expect, it } from 'vitest'

describe('mediaQueryStore', () => {
    beforeEach(() => {
        resetMediaQueryStore()
        ;(globalThis as any).mediaQueryLists?.clear()
    })

    const getListeners = (query: string) => {
        const mql = (globalThis as any).mediaQueryLists?.get(query)
        return mql ? (mql.listeners as unknown[]) : []
    }

    it('shares one listener between subscribers of the same query', () => {
        const query = '(min-width: 640px)'
        const first = subscribeToMediaQuery(query, () => {})
        const second = subscribeToMediaQuery(query, () => {})

        expect(getListeners(query)).toHaveLength(1)
        expect(first.matches).toBe(second.matches)

        second.release()
        expect(getListeners(query)).toHaveLength(1)

        first.release()
        expect(getListeners(query)).toHaveLength(0)
    })

    it('re-observes a query after the last subscription was released', () => {
        const query = '(min-width: 640px)'
        const first = subscribeToMediaQuery(query, () => {})
        first.release()
        expect(getListeners(query)).toHaveLength(0)

        const second = subscribeToMediaQuery(query, () => {})
        expect(getListeners(query)).toHaveLength(1)
        expect(second.matches).toBe(getMediaQueryMatches(query))
        second.release()
    })

    it('notifies every subscriber when the match state changes', () => {
        const query = '(min-width: 640px)'
        const calls: boolean[] = []
        const otherCalls: boolean[] = []

        setScreenWidth(500)
        const subscription = subscribeToMediaQuery(query, matches => calls.push(matches))
        subscribeToMediaQuery(query, matches => otherCalls.push(matches))

        setScreenWidth(1200)
        expect(calls).toEqual([true])
        expect(otherCalls).toEqual([true])
        expect(subscription.matches).toBe(true)

        setScreenWidth(500)
        expect(calls).toEqual([true, false])
        expect(subscription.matches).toBe(false)

        subscription.release()
    })

    it('reads live matches through getMediaQueryMatches', () => {
        setScreenWidth(800)
        expect(getMediaQueryMatches('(min-width: 640px)')).toBe(true)
        expect(getMediaQueryMatches('(min-width: 1024px)')).toBe(false)

        setScreenWidth(1200)
        expect(getMediaQueryMatches('(min-width: 1024px)')).toBe(true)
    })
})
