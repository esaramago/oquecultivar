import PocketBase from 'pocketbase'
import { writable } from 'svelte/store'

export const POCKETBASE_URL = import.meta.env.VITE_POCKETBASE_URL || 'http://127.0.0.1:8090'

export const pb = new PocketBase(POCKETBASE_URL)

// PocketBase rejects the whole request (even public collections) when a stale token is sent.
if (!pb.authStore.isValid) pb.authStore.clear()

pb.afterSend = (response, data) => {
	if (response.status === 401) pb.authStore.clear()
	return data
}

export const currentUser = writable(pb.authStore.record)

pb.authStore.onChange((_token, model) => {
	currentUser.set(model)
})
