import type { User } from "../types"
import { API_BASE_URL, apiFetch } from "./api"

export const fetchUsers = async (): Promise<User[]> => {
   try {
      const response = await apiFetch(`${API_BASE_URL}/v1/users`)

      if (!response.ok) {
         throw new Error(`Error fetching users: ${response.status}`)
      }

      return await response.json()
   } catch (error) {
      console.error("Failed to fetch users:", error)
      throw error
   }
}

