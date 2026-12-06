
import { useEffect, useState } from 'react'

export default function useFetch(url) {
    const [result, setResult] = useState({
        url: null,
        data: null,
        loading: false,
        error: null,
    })

    useEffect(() => {
        if (!url) return

        const controller = new AbortController()

        const fetchData = async () => {
            try {
                const response = await fetch(url, {
                    signal: controller.signal,
                })

                if (!response.ok) {
                    throw new Error(`Request failed: ${response.status}`)
                }

                const data = await response.json()

                if (!controller.signal.aborted) {
                    setResult({
                        url,
                        data,
                        loading: false,
                        error: null,
                    })
                }
            } catch (error) {
                if (error.name !== 'AbortError' && !controller.signal.aborted) {
                    setResult({
                        url,
                        data: null,
                        loading: false,
                        error: error.message || 'Something went wrong.',
                    })
                }
            }
        }

        const startRequest = Promise.resolve().then(() => {
            if (!controller.signal.aborted) {
                setResult({
                    url,
                    data: null,
                    loading: true,
                    error: null,
                })

                fetchData()
            }
        })

        return () => {
            controller.abort()
            void startRequest
        }
    }, [url])

    if (!url || result.url !== url) {
        return {
            data: null,
            loading: Boolean(url),
            error: null,
        }
    }

    return {
        data: result.data,
        loading: result.loading,
        error: result.error,
    }
}
