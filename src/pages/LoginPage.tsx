import { Link, useNavigate, useLocation } from "react-router-dom"
import { login } from "../api/auth"
import { useAuth } from "../contexts/AuthContext"
import { InputGroup } from "../components/InputGroup"
import { useForm } from "../hooks/useForm"
import { Button } from "../components/Button"
import { ErrorMessage } from "../components/ErrorMessage"

interface LoginFormData {
   email: string
   password: string
}

const initialFormState: LoginFormData = {
   email: "",
   password: ""
}

export function LoginPage() {
   const { login: authLogin } = useAuth()
   const navigate = useNavigate()
   const location = useLocation()
   const from = location.state?.from?.pathname || "/"

   const validate = (values: LoginFormData) => {
      const errors: Partial<LoginFormData> = {}

      if (!values.email) errors.email = "Email is required"
      if (!values.password) errors.password = "Password is required"

      return errors
   }

   const {
      values: formData,
      errorsForm,
      errorApi,
      isLoading,
      handleChange,
      handleSubmit
   } = useForm<LoginFormData>({
      initialValues: initialFormState,
      validate,
      onSubmit: async values => {
         const user = await login(values.email, values.password)

         if (user) {
            authLogin(user)
            navigate(from, { replace: true })
         } else {
            throw new Error("Invalid email or password")
         }
      }
   })

   return (
      <div className="mx-auto max-w-md">
         <div className="rounded-lg bg-white p-6 shadow-md">
            <h2 className="mb-6 text-2xl font-semibold text-gray-800">
               Login
            </h2>

            {errorApi && <ErrorMessage error={errorApi} />}

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
               <InputGroup
                  error={errorsForm.email}
                  label="Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
               />
               <InputGroup
                  error={errorsForm.password}
                  label="Password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
               />

               <div className="flex flex-col space-y-3">
                  <Button disabled={isLoading}>
                     {isLoading ? "Logging in..." : "Login"}
                  </Button>

                  <div className="text-center text-sm text-gray-600">
                     Don't Have an Account?{" "}
                     <Link to="/register"
                        className="text-blue-600 hover:text-blue-800">
                        Register
                     </Link>
                  </div>
               </div>
            </form>
         </div>
      </div>
   )
}