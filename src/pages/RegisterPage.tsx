import { Link, useNavigate } from "react-router-dom"
import { register } from "../api/auth"
import { Button } from "../components/Button"
import { InputGroup } from "../components/InputGroup"
import { useForm } from "../hooks/useForm"
import { ErrorMessage } from "../components/ErrorMessage"

interface RegisterFormData {
   name: string
   email: string
   password: string
}

const initialFormData: RegisterFormData = {
   name: "",
   email: "",
   password: ""
}

export function RegisterPage() {
   const navigate = useNavigate()

   const validate = (values: RegisterFormData) => {
      const errors: Partial<RegisterFormData> = {}

      if (!values.name) errors.name = "Name is required"
      if (!values.email) errors.email = "Email is required"
      if (values.password.length < 8)
         errors.password = "Password must be at least 8 characters"

      return errors
   }

   const onSubmit = async ({ name, email, password }: RegisterFormData) => {
      await register(name, email, password)
      navigate("/login")
   }

   const {
      values,
      errorsForm,
      errorApi,
      isLoading,
      handleChange,
      handleSubmit
   } =
      useForm<RegisterFormData>({
         initialValues: initialFormData,
         validate,
         onSubmit
      })

   return (
      <div className="mx-auto max-w-md">
         <div className="rounded-lg bg-white p-6 shadow-md">
            <h2 className="mb-6 text-2xl font-semibold text-gray-800">
               Register
            </h2>

            {errorApi && <ErrorMessage error={errorApi} />}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
               <InputGroup
                  label="Name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  error={errorsForm.name}
               />
               <InputGroup
                  label="Email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  error={errorsForm.email}
               />
               <InputGroup
                  label="Password"
                  name="password"
                  type="password"
                  value={values.password}
                  onChange={handleChange}
                  error={errorsForm.password}
               />

               <div className="flex flex-col space-y-3">
                  <Button type="submit" disabled={isLoading}>
                     {isLoading ? "Registering..." : "Register"}
                  </Button>

                  <div className="text-center text-sm text-gray-600">
                     Already Have an Account?{" "}
                     <Link to="/login" className="text-blue-600 hover:text-blue-600">
                        Login
                     </Link>
                  </div>
               </div>
            </form>
         </div>
      </div>
   )
}