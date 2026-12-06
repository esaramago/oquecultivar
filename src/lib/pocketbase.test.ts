import { describe, expect, it } from 'vitest'
import { pb } from './pocketbase'

describe('pocketbase client', () => {
	it('drops the stored token when the server answers 401', () => {
		pb.authStore.save('stale.token.value', null)

		pb.afterSend!(new Response(null, { status: 401 }), {}, {})

		expect(pb.authStore.token).toBe('')
	})
})
