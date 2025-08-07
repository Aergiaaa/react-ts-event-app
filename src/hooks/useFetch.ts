import { useState, useEffect, useCallback } from "react"

interface useFetchResult<T> {
   data: T | null
   error: Error | null
   loading: boolean
   refetch: () => void
}

export function useFetch<T>(
   fetcher: () => Promise<T>
): useFetchResult<T> {
   const [data, setData] = useState<T | null>(null)
   const [error, setError] = useState<Error | null>(null)
   const [loading, setLoading] = useState<boolean>(false)

   const fetchData = useCallback(async () => {
      setLoading(true)
      setError(null)
      try {
         const result = await fetcher()
         setData(result)
      } catch (error) {
         setError(error as Error)
      } finally {
         setLoading(false)
      }
   }, [fetcher])

   useEffect(() => {
      fetchData()
   }, [fetchData])

   return {
      data,
      error,
      loading,
      refetch: fetchData
   }
}