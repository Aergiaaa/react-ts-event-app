import { useState, useEffect } from "react"
import type { ChangeEvent, FormEvent } from "react"

export function useForm<T>({
   initialValues,
   validate,
   onSubmit,
}: {
   initialValues: T
   validate?: (values: T) => Partial<T>
   onSubmit: (values: T) => Promise<void> | void
}) {
   const [values, setValues] = useState<T>(initialValues)
   const [errorsForm, setErrorsForm] = useState<Partial<T>>({})
   const [isLoading, setIsLoading] = useState(false)
   const [errorApi, setErrorApi] = useState<Error | null>(null)

   useEffect(() => {
      setValues(initialValues)
   }, [initialValues])

   const handleChange = (
      e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
   ) => {
      const { name, value } = e.target
      setErrorsForm((prev) => ({ ...prev, [name]: null }))
      setValues((prev) => ({ ...prev, [name]: value }))
   }

   const handleSubmit = async (e: FormEvent) => {
      e.preventDefault()
      setErrorApi(null)

      if (validate) {
         const newErrors = validate(values)
         setErrorsForm(newErrors)

         if (Object.keys(newErrors).length) {
            return
         }

         setIsLoading(true)
         try {
            await onSubmit(values)
         } catch (error) {
            setErrorApi(error instanceof Error ?
               error :
               new Error("Something went wrong")
            )
         } finally {
            setIsLoading(false)
         }
      }
   }

   const resetForm = () => {
      setValues(initialValues)
      setErrorsForm({})
      setErrorApi(null)
   }

   return {
      values,
      errorsForm,
      errorApi,
      isLoading,
      handleChange,
      handleSubmit,
      resetForm,
   }
}